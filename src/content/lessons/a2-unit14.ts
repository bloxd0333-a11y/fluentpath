import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u14";

const TEACHER =
  "The teacher I never forgot\nWhen I was fourteen, I was very shy. I hardly spoke in class, and I hated reading aloud. Then Ms. Han became our English teacher.\nMs. Han was small and spoke quietly, but everyone listened to her carefully. She was incredibly patient. When I made a mistake, she never laughed. She smiled kindly and said, \"Good try. Let's do it again together.\"\nOne day, she asked me to read a poem to the class. My hands were shaking, and I read very slowly. When I finished, the class was silent. Then Ms. Han said, \"That was beautiful. You read it so well.\" I felt proud for the first time.\nAfter that, I worked hard in her class, and my English improved quickly. Today, I'm an English teacher myself. I try to speak to my students gently and patiently, just like Ms. Han.";

export const a2Unit14: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Personality", titleKo: "성격 어휘",
    objective: "사람의 성격을 묘사하는 형용사(patient, polite, confident, shy, generous, lazy)와 반대말을 익힙니다.",
    vocabIds: ["patient", "polite", "confident", "shy", "generous", "lazy"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:patient"], prompt: "Which is the opposite of 'patient'?",
        options: [
          { text: "unpatient", why: "patient의 반대말은 im-을 붙입니다." },
          { text: "impatient", why: "정답." },
          { text: "dispatient", why: "dispatient라는 단어는 없습니다. p로 시작하는 patient에는 im-을 붙여 impatient로 씁니다." },
        ],
        answer: 1,
        feedback: fb("patient ↔ impatient. p 앞에서는 un-이 아니라 im-을 씁니다.", "patient ↔ impatient / polite ↔ impolite", "possible ↔ impossible도 같은 규칙.", "Don't be so impatient!", "그렇게 조급해하지 마!"),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:shy"], sentence: "My son is a bit ___. He doesn't talk much to new people.",
        answers: ["shy", "quiet"], traps: { confident: "새로운 사람과 말을 잘 안 하니 반대 뜻입니다.", lazy: "lazy는 게으른 것입니다." },
        feedback: fb("낯선 사람 앞에서 말을 잘 못 하는 성격은 shy입니다.", "a bit shy", "a bit = 조금 (부정적인 말을 부드럽게).", "She's shy at first, but she's very funny.", "처음엔 수줍어하는데 아주 재밌어."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:generous"], sentence: "Thank you for the gift! That's very ___ of you.",
        answers: ["generous", "kind", "nice"], traps: { polite: "선물에 대한 감사는 generous / kind of you입니다.", generously: "of you 앞에는 형용사가 옵니다." },
        feedback: fb("That's very generous / kind of you.는 감사의 표현입니다.", "That's very kind / generous of you.", "형용사 + of + 사람.", "That's so nice of you.", "정말 친절하시네요."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:confident"], sentence: "She has a lot of confident.",
        answers: ["She has a lot of confidence", "She is very confident", "She's very confident"],
        feedback: fb("a lot of 뒤에는 명사 confidence가 옵니다.", "confident (형용사) / confidence (명사)", "She's confident. = She has confidence.", "Practice gives you confidence.", "연습하면 자신감이 생겨."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:polite"], prompt: "A polite person usually…",
        options: [
          { text: "says 'please' and 'thank you'.", why: "정답." },
          { text: "interrupts people.", why: "그것은 rude한 행동입니다." },
          { text: "never helps anyone.", why: "그것은 selfish / unkind입니다." },
        ],
        answer: 0,
        feedback: fb("polite = 예의 바른, 반대는 rude / impolite.", "It's polite to say thank you.", "강세: po-LITE.", "He's always polite to customers.", "그는 늘 손님에게 공손하다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:lazy"], ko: "그는 게으른 게 아니라 그냥 피곤한 거야.",
        words: ["He's", "not", "lazy", "He's", "just", "tired"], answers: ["He's not lazy He's just tired", "He's not lazy. He's just tired"],
        feedback: fb("성격(lazy)과 상태(tired)를 구별하는 문장입니다.", "He's not …, he's just …", "just = 그냥, 단지.", "She's not rude. She's just shy.", "무례한 게 아니라 그냥 수줍은 거야."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:patient", "vocab:generous"], source: "우리 할머니는 참을성이 많고 인심이 좋으셔.",
        answers: ["My grandmother is patient and generous", "My grandma is patient and generous", "My grandmother is very patient and generous", "My grandma is very patient and generous", "My grandmother is patient and very generous"],
        feedback: fb("be + 형용사 and 형용사로 성격을 묘사합니다.", "She's patient and generous.", "형용사 두 개는 and로 연결.", "My dad is funny and kind.", "아빠는 웃기고 친절하셔."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Adverbs of manner", titleKo: "방법 부사",
    objective: "형용사에 -ly를 붙여 방법 부사를 만들고(철자 규칙 포함), 동사나 목적어 뒤에 놓아 동작을 묘사합니다.",
    grammarTopicId: "adverbs-of-manner",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:adverbs-of-manner"], sentence: "Please speak ___. The baby is sleeping.",
        answers: ["quietly", "softly"], traps: { quiet: "동사(speak)를 꾸미므로 부사입니다.", quite: "quite는 '꽤'라는 다른 단어입니다." },
        feedback: fb("동사를 꾸미는 것은 부사(-ly)입니다.", "speak quietly", "quiet(조용한)와 quite(꽤)의 철자를 구별하세요.", "Close the door quietly.", "문을 조용히 닫아."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:adverbs-of-manner"], sentence: "She drives very careful.",
        answers: ["She drives very carefully"],
        feedback: fb("동사 drives를 꾸미므로 carefully입니다.", "drive carefully", "careful → carefully (l 두 개).", "Drive safely!", "안전 운전해!"),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:adverbs-of-manner"], prompt: "What is the adverb of 'easy'?",
        options: [
          { text: "easyly", why: "자음 + y는 y를 i로 바꿉니다." },
          { text: "easily", why: "정답." },
          { text: "easly", why: "y를 i로 바꾸고 -ly를 붙여야 하는데 i가 빠졌습니다: easy → easily." },
        ],
        answer: 1,
        feedback: fb("자음 + y로 끝나는 형용사는 y → i + ly.", "easy → easily, happy → happily", "angry → angrily, lucky → luckily.", "She won easily.", "그녀가 쉽게 이겼다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:adverbs-of-manner"], prompt: "Choose the correct word order.",
        options: [
          { text: "He speaks fluently English.", why: "부사는 목적어(English) 뒤에 둡니다." },
          { text: "He speaks English fluently.", why: "정답." },
          { text: "He fluently English speaks.", why: "영어 어순이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("동사 + 목적어 + 방법 부사 순서입니다.", "speak English fluently", "동사와 목적어 사이에 부사를 넣지 않습니다.", "She plays the piano beautifully.", "그녀는 피아노를 아름답게 친다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:adverbs-of-manner"], instruction: "Rewrite with an adverb.", source: "He is a slow eater.",
        answers: ["He eats slowly"],
        feedback: fb("형용사 + 명사(a slow eater)를 동사 + 부사(eats slowly)로 바꿉니다.", "a slow eater → eats slowly", "의미는 같고 구조만 다릅니다.", "She's a good cook. → She cooks well.", "그녀는 요리를 잘한다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:adverbs-of-manner"], ko: "아기를 살살 안아 주세요.",
        words: ["Please", "hold", "the", "baby", "gently"], answers: ["Please hold the baby gently"],
        feedback: fb("gentle → gently (-le → -ly).", "hold … gently", "simple → simply도 같은 규칙.", "Touch it gently.", "살살 만져."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:adverbs-of-manner"], source: "그는 질문에 공손하게 대답했다.",
        answers: ["He answered the question politely", "He answered the questions politely", "He politely answered the question", "He replied to the question politely"],
        feedback: fb("동사 + 목적어 + 부사 순서가 기본입니다.", "answer … politely", "polite → politely.", "She asked me politely.", "그녀는 나에게 공손하게 물었다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: -ly adverbs", titleKo: "발음: -ly 부사의 강세",
    objective: "-ly를 붙여도 형용사의 강세 위치를 유지하고, -ful·-ly는 약하게 붙여 긴 부사를 자연스러운 리듬으로 말합니다.",
    pronunciationId: "ly-adverb-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:ly-adverb-stress"], prompt: "Where is the stress in 'carefully'?",
        options: [
          { text: "CARE-ful-ly", why: "정답. careful과 같은 첫 음절에 강세가 남습니다." },
          { text: "care-FUL-ly", why: "-ful은 약하게 [펄]로 말합니다." },
          { text: "care-ful-LY", why: "-ly는 항상 약합니다." },
        ],
        answer: 0,
        feedback: fb("-ly를 붙여도 강세는 형용사 때와 같은 자리입니다.", "CAREful → CAREfully", "-fully는 [펄리]로 짧게.", "BEAUtiful → BEAUtifully", "아름다운 → 아름답게"),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:ly-adverb-stress"], prompt: "Which adverb is stressed on the SECOND syllable?",
        options: [
          { text: "quietly", why: "QUIetly, 첫 음절입니다." },
          { text: "politely", why: "정답. poLITE → poLITEly." },
          { text: "happily", why: "HAPpily, 첫 음절입니다." },
        ],
        answer: 1,
        feedback: fb("polite는 둘째 음절 강세이므로 politely도 같습니다.", "poLITEly, comPLETEly", "형용사의 강세를 먼저 확인하세요.", "Answer poLITEly.", "공손하게 대답해."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:ly-adverb-stress", "listening"],
        audio: "Could you speak more slowly, please?",
        answers: ["Could you speak more slowly, please?", "Could you speak more slowly please", "Could you speak more slowly, please"],
        feedback: fb("SLOWly에 강세, could you는 [쿠쥬]로 이어집니다.", "Could you speak more SLOWly, please?", "영어 공부할 때 꼭 필요한 문장입니다.", "Could you say that again?", "다시 말씀해 주시겠어요?"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:ly-adverb-stress", "listening"],
        audio: "She sang beautifully.", options: ["She sang beautiful.", "She sang beautifully."], answers: ["She sang beautifully."],
        feedback: fb("약한 -ly [리]를 끝까지 들어야 부사인지 알 수 있습니다.", "BEAUtifully [뷰러플리]", "약한 어미도 놓치지 마세요.", "He played wonderfully.", "그는 훌륭하게 연주했다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:ly-adverb-stress", "speaking"],
        target: "Please drive carefully. The roads are icy.",
        feedback: fb("CAREfully의 첫 음절만 강하게, -fully는 [펄리]로 짧게 말하세요.", "Please DRIVE CAREfully. The ROADS are Icy.", "icy는 [아이시].", "Please walk carefully.", "조심해서 걸으세요."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:ly-adverb-stress", "speaking"],
        target: "He listened patiently and answered politely.",
        feedback: fb("PAtiently와 poLITEly의 강세 위치가 다릅니다.", "he LIStened PAtiently and ANswered poLITEly", "listened의 t는 묵음: [리슨드].", "She waited patiently.", "그녀는 참을성 있게 기다렸다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Describe a person you admire", titleKo: "말하기: 존경하는 사람",
    objective: "존경하는 사람을 성격 형용사로 묘사하고, 그 사람이 어떻게 행동하는지 방법 부사로 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:adverbs-of-manner"],
        target: "Who do you admire the most, and why?",
        feedback: fb("존경하는 사람을 묻는 대표 질문입니다.", "Who do you admire …?", "admire = 존경하다, 감탄하다.", "I really admire my mom.", "나는 엄마를 정말 존경해."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:patient"],
        target: "Who do you admire the most?", promptKo: "존경하는 사람을 말하고 성격 형용사 두 개로 묘사하세요.",
        requirements: [
          { pattern: "\\b(admire|respect)\\b", label: "admire / respect" },
          { pattern: "\\b(patient|polite|confident|generous|kind|honest|hard-working|brave|funny|smart|careful|calm|friendly)\\b", label: "성격 형용사" },
        ],
        feedback: fb("I admire + 사람. He/She is + 형용사 and 형용사.", "I admire my … She's … and …", "왜 존경하는지 이유를 덧붙이세요.", "I admire my dad. He's honest and hard-working.", "아빠를 존경해. 정직하고 부지런하셔."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:adverbs-of-manner"],
        target: "How does that person do things?", promptKo: "그 사람이 어떻게 행동하는지 방법 부사(-ly) 두 개 이상으로 말하세요.",
        requirements: [
          { pattern: "\\b\\w+ly\\b", label: "방법 부사 (-ly)" },
          { pattern: "\\b(and|also|always)\\b", label: "연결 (and / also / always)" },
        ],
        feedback: fb("동사 + 방법 부사로 행동의 방식을 묘사합니다.", "She speaks calmly and works carefully.", "well, hard 같은 불규칙 부사도 쓸 수 있습니다.", "He always listens patiently and speaks kindly.", "그는 항상 참을성 있게 듣고 친절하게 말해."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:good-well-hard-hardly"],
        target: "What is that person good at?", promptKo: "그 사람이 잘하는 것을 good at 또는 동사 + well로 말하세요.",
        requirements: [
          { pattern: "\\b(good at|well|very good)\\b", label: "good at / … well" },
        ],
        feedback: fb("잘하는 것은 be good at + 명사/-ing 또는 동사 + well로 말합니다.", "She's good at … / She … well.", "He speaks good ✗ → He speaks well.", "She's good at cooking. She cooks really well.", "그녀는 요리를 잘해. 정말 잘 만들어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:adjective-or-adverb"],
        target: "How do you feel when you're with that person?", promptKo: "feel + 형용사로 기분을 말하세요. (feel happily ✗ → feel happy)",
        requirements: [
          { pattern: "\\bfeel (\\w+ )?(happy|safe|calm|relaxed|confident|comfortable|good|great|proud|special|loved|free)\\b", label: "feel + 형용사" },
        ],
        feedback: fb("feel 뒤에는 형용사가 옵니다.", "I feel happy / safe / relaxed.", "feel happily ✗.", "I always feel relaxed with her.", "그녀와 있으면 늘 편안해."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:adverbs-of-manner"],
        audio: "My grandfather always speaks calmly, even when he's angry.",
        answers: ["My grandfather always speaks calmly, even when he's angry", "My grandfather always speaks calmly even when he's angry", "My grandfather always speaks calmly, even when he is angry"],
        feedback: fb("calmly는 [캄리]로, l이 거의 들리지 않습니다.", "speaks calmly", "even when = ~할 때조차.", "She smiles even when she's tired.", "그녀는 피곤할 때도 웃는다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Habits and behaviour", titleKo: "습관과 행동 어휘",
    objective: "행동을 묘사하는 단어(careful, careless, rude, honest, hard-working, behave)를 부사형과 함께 익힙니다.",
    vocabIds: ["careful", "careless", "rude", "honest", "hard-working", "behave"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:careless"], prompt: "You knew the answer but wrote the wrong number. It was a ___ mistake.",
        options: [
          { text: "careful", why: "careful은 조심하는 것이라 반대입니다." },
          { text: "careless", why: "정답. 부주의한 실수." },
          { text: "honest", why: "honest는 정직한 것입니다." },
        ],
        answer: 1,
        feedback: fb("알면서 틀린 실수는 a careless mistake입니다.", "a careless mistake", "-less = ~이 없는.", "Don't make careless mistakes.", "부주의한 실수를 하지 마."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:honest"], sentence: "He's an ___ man. He never lies.",
        answers: ["honest"], traps: { rude: "거짓말을 안 하는 것은 honest입니다.", careful: "거짓말과 관련된 성격은 honest입니다." },
        feedback: fb("h가 묵음이라 an honest입니다.", "an honest person", "hour, honour도 an.", "To be honest, I'm tired.", "솔직히 말하면 피곤해."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:behave"], sentence: "The children behaved very good today.",
        answers: ["The children behaved very well today"],
        feedback: fb("behave 뒤에는 부사가 옵니다. good의 부사는 well.", "behave well / badly", "Behave yourself!(얌전히 있어!)", "The dog behaved badly.", "개가 말썽을 부렸다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:rude"], sentence: "It's ___ to look at your phone when someone is talking to you.",
        answers: ["rude", "impolite"], traps: { polite: "상대의 말을 무시하는 행동은 rude입니다.", rudely: "It's 뒤에는 형용사가 옵니다." },
        feedback: fb("It's rude to + 동사 = ~하는 것은 무례하다.", "It's rude to … / It's polite to …", "rude ↔ polite.", "It's rude to be late.", "늦는 건 무례한 거야."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:hard-working"], prompt: "Which sentence is correct?",
        options: [
          { text: "She's a hard-working nurse.", why: "정답. 명사 앞 형용사는 하이픈." },
          { text: "She's a working hard nurse.", why: "명사를 꾸미는 합성 형용사는 hard-working 순서로 굳어 있습니다." },
          { text: "She hard-works every day.", why: "동사로는 work hard입니다." },
        ],
        answer: 0,
        feedback: fb("형용사 hard-working은 명사 앞, 동사로는 work hard입니다.", "a hard-working nurse / She works hard.", "lazy ↔ hard-working.", "They're hard-working students.", "그들은 열심히 하는 학생들이다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:careful"], ko: "그 칼 조심해. 아주 날카로워.",
        words: ["Be", "careful", "with", "that", "knife", "It's", "very", "sharp"], answers: ["Be careful with that knife It's very sharp", "Be careful with that knife. It's very sharp"],
        feedback: fb("Be careful with + 물건 = ~을 조심해.", "Be careful with …", "명령문 Be + 형용사.", "Be careful with the glass.", "유리 조심해."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:honest"], source: "솔직히 말하면, 그 음식 별로였어.",
        answers: ["To be honest, I didn't like the food", "To be honest, the food wasn't very good", "Honestly, I didn't like the food", "To be honest, the food wasn't good", "Honestly, the food wasn't very good", "To be honest, I didn't really like the food"],
        feedback: fb("To be honest, / Honestly, = 솔직히 말하면.", "To be honest, …", "부정적인 의견을 부드럽게 시작합니다.", "To be honest, I'm a bit tired.", "솔직히 좀 피곤해."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Adjective or adverb?", titleKo: "형용사 vs 부사",
    objective: "be동사와 look / feel / sound / taste 뒤에는 형용사, 일반동사의 방식에는 부사를 쓰고, really / very로 정도를 나타냅니다.",
    grammarTopicId: "adjective-or-adverb",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:adjective-or-adverb"], sentence: "You look ___. Did you sleep well?",
        answers: ["tired"], traps: { tiredly: "look(~해 보이다) 뒤에는 형용사입니다." },
        feedback: fb("look, feel, sound, smell, taste 뒤에는 형용사가 옵니다.", "You look tired.", "You look tiredly ✗.", "She looks happy today.", "그녀는 오늘 행복해 보여."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:adjective-or-adverb"], prompt: "Choose the correct sentence.",
        options: [
          { text: "The exam was easily.", why: "be동사 뒤에는 형용사입니다." },
          { text: "The exam was easy, and I passed it easily.", why: "정답. be + 형용사 / 동사 + 부사." },
          { text: "The exam was easy, and I passed it easy.", why: "passed(동사)를 꾸미므로 부사가 필요합니다." },
        ],
        answer: 1,
        feedback: fb("be동사 뒤는 형용사, 일반동사 뒤는 부사입니다.", "was easy / passed easily", "문장의 동사를 먼저 확인하세요.", "He is quiet. He speaks quietly.", "그는 조용하다. 조용히 말한다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:adjective-or-adverb"], sentence: "This soup smells deliciously.",
        answers: ["This soup smells delicious", "This soup smells really delicious", "This soup smells good"],
        feedback: fb("smell(~한 냄새가 나다) 뒤에는 형용사입니다.", "It smells delicious.", "taste, sound도 같습니다.", "That sounds great!", "좋은 생각이야!"),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:adjective-or-adverb"], prompt: "'She looked at me ___.' (an action)",
        options: [
          { text: "angry", why: "look at은 '쳐다보다'라는 동작이라 부사가 필요합니다." },
          { text: "angrily", why: "정답. 동작의 방식입니다." },
          { text: "anger", why: "명사는 이 자리에 올 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("look(~해 보이다)은 형용사, look at(쳐다보다)은 부사입니다.", "She looked angry. / She looked at me angrily.", "동사가 상태인지 동작인지 확인하세요.", "He looked at the picture carefully.", "그는 그림을 자세히 보았다."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:adjective-or-adverb"], sentence: "I very like your new haircut.",
        answers: ["I really like your new haircut", "I like your new haircut very much", "I really like your haircut"],
        feedback: fb("very는 동사를 직접 꾸미지 않습니다.", "I really like … / I like … very much.", "very는 형용사·부사 앞에.", "I really love this song.", "이 노래 정말 좋아."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:adjective-or-adverb"], instruction: "Rewrite with 'feel'.", source: "I am nervous.",
        answers: ["I feel nervous"],
        feedback: fb("be 대신 feel을 써도 뒤에는 형용사가 그대로 옵니다.", "I feel nervous.", "I feel nervously ✗.", "I feel great today.", "오늘 기분 최고야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:adjective-or-adverb"], source: "그 음악은 좋게 들리지만 너무 시끄럽게 틀었어.",
        answers: ["The music sounds good, but you played it too loudly", "The music sounds good, but you're playing it too loudly", "The music sounds good, but it's too loud", "The music sounds nice, but you played it too loudly", "The music sounds good but you played it too loudly"],
        feedback: fb("sound + 형용사(good), play + 부사(loudly).", "sounds good / play it loudly", "한 문장에서 둘을 구별해 쓰는 연습입니다.", "It looks easy, but you have to do it carefully.", "쉬워 보이지만 조심히 해야 해."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a teacher remembered", titleKo: "읽기: 기억 속 선생님",
    objective: "인생을 바꾼 선생님에 대한 회상을 읽고, 인물의 성격(형용사)과 행동 방식(부사), 글쓴이의 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:shy"], passage: TEACHER, question: "What was the writer like at fourteen?",
        options: [
          { text: "Very confident", why: "자신감은 나중에 생겼습니다. 열네 살 때는 I was very shy라고 했습니다." },
          { text: "Very shy", why: "정답: 'When I was fourteen, I was very shy.'" },
          { text: "Lazy and rude", why: "게으르거나 무례했다는 말은 없습니다. 수줍어서 말을 거의 안 했을 뿐입니다." },
        ],
        answer: 1,
        feedback: fb("글의 시작에서 글쓴이의 성격이 소개됩니다.", "I was very shy. I hardly spoke in class.", "hardly = 거의 ~않다.", "I was shy as a child.", "나는 어릴 때 수줍었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:adverbs-of-manner"], passage: TEACHER, question: "How did Ms. Han speak?",
        options: [
          { text: "Loudly", why: "quietly는 '조용히'로 loudly와 반대입니다. 조용히 말해도 모두 귀 기울였다고 했습니다." },
          { text: "Quietly", why: "정답: 'Ms. Han was small and spoke quietly.'" },
          { text: "Angrily", why: "화를 냈다는 말은 없습니다. 매우 참을성 있는(patient) 선생님이었습니다." },
        ],
        answer: 1,
        feedback: fb("동사 spoke 뒤의 부사가 말하는 방식을 알려 줍니다.", "spoke quietly", "그런데도 모두 carefully(주의 깊게) 들었습니다.", "She spoke softly.", "그녀는 부드럽게 말했다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:patient"], passage: TEACHER, question: "What did Ms. Han do when the writer made a mistake?",
        options: [
          { text: "She laughed.", why: "'she never laughed'라고 했습니다." },
          { text: "She smiled kindly and encouraged the writer to try again.", why: "정답: 'She smiled kindly and said, \"Good try. Let's do it again together.\"'" },
          { text: "She asked another student.", why: "다른 학생에게 넘기지 않았습니다. 웃으며 Let's do it again together라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("incredibly patient한 성격이 구체적인 행동으로 드러납니다.", "She was patient. She smiled kindly …", "성격(형용사) → 행동(부사)의 연결을 보세요.", "He explained it patiently.", "그는 참을성 있게 설명했다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:good-well-hard-hardly"], passage: TEACHER, question: "What did Ms. Han say after the poem?",
        options: [
          { text: "That the writer read it so well", why: "정답: '\"That was beautiful. You read it so well.\"'" },
          { text: "That the writer read too slowly", why: "천천히 읽었지만 선생님은 칭찬했습니다." },
          { text: "That the writer should practice more", why: "더 연습하라는 말은 없습니다. You read it so well이라고 칭찬했습니다." },
        ],
        answer: 0,
        feedback: fb("read(동사)를 꾸미는 부사 well이 쓰였습니다.", "You read it so well.", "good이 아니라 well.", "You did it so well!", "정말 잘했어!"),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:good-well-hard-hardly"], passage: TEACHER, question: "What happened after that day?",
        options: [
          { text: "The writer hardly studied English.", why: "hardly는 '거의 안 했다'로 반대 뜻입니다." },
          { text: "The writer worked hard and improved quickly.", why: "정답: 'I worked hard in her class, and my English improved quickly.'" },
          { text: "The writer changed schools.", why: "전학은 나오지 않습니다. After that 뒤에 열심히 공부해 영어가 늘었다고 나옵니다." },
        ],
        answer: 1,
        feedback: fb("worked hard(열심히)와 hardly(거의 안)를 구별하세요.", "worked hard / improved quickly", "hard에 -ly를 붙이면 뜻이 바뀝니다.", "She studied hard and passed.", "그녀는 열심히 공부해서 합격했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:adverbs-of-manner"], source: "I try to speak to my students gently and patiently.",
        answers: ["나는 학생들에게 부드럽고 참을성 있게 말하려고 노력한다", "학생들에게 부드럽고 참을성 있게 말하려고 노력해요", "나는 학생들에게 다정하고 인내심 있게 말하려고 한다", "학생들에게 부드럽게 그리고 참을성 있게 말하려고 노력한다", "나는 학생들에게 친절하고 참을성 있게 말하려고 노력한다"],
        feedback: fb("try to + 동사 = ~하려고 노력하다. 부사 두 개가 and로 연결되었습니다.", "speak gently and patiently", "gentle → gently, patient → patiently.", "I try to listen carefully.", "주의 깊게 들으려고 노력해."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: driving lessons", titleKo: "듣기: 운전 연수",
    objective: "운전 연수 강사와 학생의 대화를 듣고 지시 사항과 행동 방식(부사), 실수를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:adverbs-of-manner"],
        audio: "OK, start the engine and drive slowly out of the parking lot.",
        answers: ["OK, start the engine and drive slowly out of the parking lot", "OK start the engine and drive slowly out of the parking lot", "Okay, start the engine and drive slowly out of the parking lot"],
        feedback: fb("drive slowly = 천천히 운전하다.", "drive slowly out of …", "parking lot(미) = car park(영).", "Drive slowly near the school.", "학교 근처에서는 천천히 운전하세요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:adjective-or-adverb"],
        audio: "You look nervous. Just relax and breathe deeply.", options: ["The student looks calm.", "The student looks nervous.", "The student looks angry."], answers: ["The student looks nervous."],
        feedback: fb("look + 형용사(nervous)로 상태를, breathe + 부사(deeply)로 방식을 말합니다.", "You look nervous. / breathe deeply", "Just relax.(긴장 풀어)", "You look worried.", "걱정스러워 보여."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:good-well-hard-hardly"],
        audio: "Careful! You turned too fast. Turn more slowly next time.", options: ["The student turned well.", "The student turned too quickly.", "The student didn't turn."], answers: ["The student turned too quickly."],
        feedback: fb("fast는 -ly 없이 부사로 씁니다(fastly ✗).", "You turned too fast.", "too = 너무 (부정적).", "Don't eat too fast.", "너무 빨리 먹지 마."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:good-well-hard-hardly"],
        audio: "I can hardly see the road. It's raining so hard.",
        answers: ["I can hardly see the road. It's raining so hard", "I can hardly see the road It's raining so hard", "I can hardly see the road. It is raining so hard"],
        feedback: fb("hardly(거의 ~않다)와 hard(세게)가 한 문장 안에 있습니다.", "can hardly see / raining hard", "두 단어의 뜻 차이를 확인하세요.", "It's snowing hard.", "눈이 펑펑 오고 있어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:good-well-hard-hardly"],
        audio: "Well done! You parked really well. You're a careful driver.", options: ["The instructor is unhappy.", "The instructor thinks the student did well.", "The student parked badly."], answers: ["The instructor thinks the student did well."],
        feedback: fb("Well done!과 parked really well은 칭찬입니다.", "Well done! / You … well.", "a careful driver(형용사) = drives carefully(부사).", "You did really well today.", "오늘 정말 잘했어."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:adverbs-of-manner"],
        target: "What advice would you give a new driver?", promptKo: "초보 운전자에게 명령문 + 방법 부사로 조언 두 가지를 하세요. 예: Drive slowly.",
        requirements: [
          { pattern: "\\b(drive|check|look|turn|stop|park|listen|use|wait|stay|always)\\b", label: "명령문 동사" },
          { pattern: "\\b\\w+ly\\b|\\b(well|fast|hard)\\b", label: "방법 부사" },
        ],
        feedback: fb("명령문 + 방법 부사로 짧고 분명하게 조언합니다.", "Drive slowly and check your mirrors carefully.", "Don't drive too fast.도 좋습니다.", "Always drive carefully and stop completely at stop signs.", "항상 조심해서 운전하고 정지 표지판에서 완전히 멈춰."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a character description", titleKo: "쓰기: 인물 묘사",
    objective: "주변 사람 한 명을 외모·성격(형용사)·행동 방식(부사)·구체적인 예로 묘사하는 짧은 글을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:adverbs-of-manner"], prompt: "Which sentence gives the best EXAMPLE of 'She's very patient'?",
        options: [
          { text: "She is patient.", why: "같은 말을 반복할 뿐입니다." },
          { text: "When my little brother cries, she always talks to him calmly.", why: "정답. 구체적인 상황과 행동 방식을 보여 줍니다." },
          { text: "She has long hair.", why: "외모 묘사라 성격의 예가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("성격을 말한 뒤에는 구체적인 행동 예시로 보여 줍니다.", "She's patient. For example, she always …", "부사가 행동을 생생하게 만듭니다.", "He's generous. He always shares his food.", "그는 인심이 좋아. 늘 음식을 나눠 줘."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:good-well-hard-hardly"], sentence: "He speaks English very good and works very hardly.",
        answers: ["He speaks English very well and works very hard"],
        feedback: fb("동작을 꾸미는 부사는 well, '열심히'는 hard입니다.", "speaks well / works hard", "hardly = 거의 ~않다.", "She plays tennis well.", "그녀는 테니스를 잘 친다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:adverbs-of-manner", "grammar:adjective-or-adverb"],
        prompt: "Describe a person you know well (6–8 sentences).",
        promptKo: "잘 아는 사람 한 명을 6~8문장으로 묘사하세요. 성격 형용사 두 개 이상, 방법 부사(-ly) 두 개 이상, look / seem + 형용사, 구체적인 예(For example / When …)를 넣으세요.",
        minWords: 55,
        requirements: [
          { pattern: "\\b(patient|polite|confident|shy|generous|lazy|honest|hard-working|kind|funny|careful|calm|friendly|rude|smart)\\b", label: "성격 형용사" },
          { pattern: "\\b\\w+ly\\b", label: "방법 부사 (-ly)" },
          { pattern: "\\b(looks?|seems?|sounds?|feels?) (\\w+ )?(happy|tired|calm|serious|strict|young|kind|friendly|shy|confident|relaxed|nervous|cool)\\b", label: "look / seem + 형용사" },
          { pattern: "\\b(for example|for instance|when)\\b", label: "구체적인 예" },
        ],
        sample: "My best friend Jiwon is one of the kindest people I know. She looks serious at first, but she's actually very funny and generous. She always listens patiently when I have a problem. For example, last month I failed an important test, and she talked to me calmly for hours. She also works hard at her job and speaks English really well. When we go out, she always pays quickly before I can open my wallet! I feel lucky to have her as a friend.",
        feedback: fb("성격(형용사) → 행동 방식(부사) → 구체적인 예 순서로 쓰면 생생한 인물 묘사가 됩니다.", "She looks … She's … She always …ly. For example, …", "good / well, hard / hardly를 다시 확인하세요.", "He seems quiet, but he laughs loudly with his friends.", "그는 조용해 보이지만 친구들과는 크게 웃는다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "good vs well, hard vs hardly", titleKo: "good과 well, hard와 hardly",
    objective: "good / well, hard / hardly, fast, late / lately처럼 -ly 규칙을 따르지 않거나 뜻이 바뀌는 단어를 정확히 씁니다.",
    grammarTopicId: "good-well-hard-hardly",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:good-well-hard-hardly"], sentence: "She's a good singer. She sings really ___.",
        answers: ["well"], traps: { good: "동사(sings)를 꾸미므로 부사 well입니다.", goodly: "goodly라는 부사는 쓰지 않습니다." },
        feedback: fb("good의 부사는 well입니다.", "a good singer → sings well", "Well done!도 같은 well.", "He cooks well.", "그는 요리를 잘한다."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:good-well-hard-hardly"], prompt: "'I hardly studied for the test.' What does this mean?",
        options: [
          { text: "I studied very hard.", why: "hardly는 '거의 ~않다'입니다." },
          { text: "I almost didn't study.", why: "정답." },
          { text: "I studied for a long time.", why: "hardly는 '거의 ~ 않다'입니다. hard(열심히)와 혼동하면 뜻이 반대가 됩니다." },
        ],
        answer: 1,
        feedback: fb("hardly = 거의 ~않다 (부정).", "I hardly studied. = 거의 공부 안 했다", "열심히는 hard.", "I hardly know him.", "그를 거의 몰라."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:good-well-hard-hardly"], sentence: "He runs very fastly.",
        answers: ["He runs very fast"],
        feedback: fb("fast는 형용사와 부사가 같습니다.", "run fast", "fastly라는 단어는 없습니다.", "She types fast.", "그녀는 타자가 빠르다."),
      },
      {
        id: `${U}-l10-e4`, type: "fill", tags: ["grammar:good-well-hard-hardly"], sentence: "I'm so tired. I can ___ keep my eyes open.",
        answers: ["hardly", "barely"], traps: { hard: "'거의 ~할 수 없다'는 can hardly입니다.", "not hardly": "hardly는 not과 함께 쓰지 않습니다." },
        feedback: fb("can hardly + 동사 = 거의 ~할 수 없다.", "I can hardly …", "barely도 같은 뜻.", "I could hardly breathe.", "숨을 거의 쉴 수 없었어."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:good-well-hard-hardly"], prompt: "'Have you seen Minho ___?' (recently)",
        options: [
          { text: "late", why: "late는 '늦게'입니다." },
          { text: "lately", why: "정답. lately = 최근에." },
          { text: "lastly", why: "lastly는 '마지막으로'입니다." },
        ],
        answer: 1,
        feedback: fb("lately = 최근에 (현재완료와 자주 씀).", "Have you … lately?", "late(늦게)와 뜻이 다릅니다.", "I've been busy lately.", "요즘 바빴어."),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:good-well-hard-hardly"], instruction: "Rewrite with an adverb.", source: "He is a hard worker.",
        answers: ["He works hard"],
        feedback: fb("hard worker → works hard (hardly ✗).", "a hard worker → works hard", "형용사와 부사의 형태가 같습니다.", "She's a fast runner. → She runs fast.", "그녀는 빨리 달린다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:good-well-hard-hardly"], source: "나는 패스트푸드를 거의 안 먹어.",
        answers: ["I hardly ever eat fast food", "I hardly eat fast food", "I rarely eat fast food", "I almost never eat fast food", "I barely eat fast food"],
        feedback: fb("빈도의 '거의 안'은 hardly ever입니다.", "I hardly ever …", "never와 sometimes 사이의 빈도입니다.", "I hardly ever watch TV.", "TV를 거의 안 봐."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 14 exam", titleKo: "14단원 시험",
    objective: "A2 14단원의 성격·행동 어휘, 방법 부사, 형용사 vs 부사, good / well · hard / hardly, -ly 부사 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:adverbs-of-manner"], sentence: "The children played ___ in the garden.",
        answers: ["happily", "quietly", "nicely"], traps: { happy: "played(동사)를 꾸미므로 부사입니다.", happyly: "y → i: happily." },
        feedback: fb("동사를 꾸미는 부사, y → i + ly.", "play happily", "happy → happily.", "They laughed happily.", "그들은 행복하게 웃었다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:adjective-or-adverb"], prompt: "Choose the correct sentence.",
        options: [
          { text: "That sounds greatly!", why: "sound 뒤에는 형용사입니다." },
          { text: "That sounds great!", why: "정답." },
          { text: "That sounds very greatly!", why: "sound 뒤에서는 주어의 상태를 말하므로 부사 greatly가 아니라 형용사 great를 씁니다." },
        ],
        answer: 1,
        feedback: fb("sound, look, feel, smell, taste 뒤에는 형용사입니다.", "That sounds great!", "제안에 대한 대답으로 자주 씁니다.", "That looks delicious!", "맛있어 보여!"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:good-well-hard-hardly"], sentence: "You did very good on your test!",
        answers: ["You did very well on your test!", "You did very well on your test", "You did really well on your test!"],
        feedback: fb("do well = 잘하다 (good ✗).", "You did well!", "Well done!", "You did well today.", "오늘 잘했어."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:honest"], sentence: "He's ___ honest man. He always tells the truth.",
        answers: ["an"], traps: { a: "honest의 h는 묵음이라 모음 소리로 시작합니다." },
        feedback: fb("h가 묵음인 단어 앞에는 an을 씁니다.", "an honest man / an hour", "철자가 아니라 소리를 기준으로 합니다.", "It takes an hour.", "한 시간 걸려."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:rude"], prompt: "Which is the opposite of 'polite'?",
        options: [
          { text: "rude", why: "정답." },
          { text: "patient", why: "patient의 반대는 impatient입니다." },
          { text: "shy", why: "shy의 반대는 confident입니다." },
        ],
        answer: 0,
        feedback: fb("polite ↔ rude / impolite.", "It's rude to … / It's polite to …", "형용사 짝을 함께 외우세요.", "Don't be rude to the waiter.", "웨이터에게 무례하게 굴지 마."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:adverbs-of-manner"], instruction: "Rewrite with an adverb.", source: "She is a careful driver.",
        answers: ["She drives carefully"],
        feedback: fb("형용사 + 명사 → 동사 + 부사.", "a careful driver → drives carefully", "careful → carefully (l 두 개).", "He's a quick learner. → He learns quickly.", "그는 빨리 배운다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:ly-adverb-stress"],
        audio: "He answered the question completely.", options: ["complete", "completely"], answers: ["completely"],
        feedback: fb("comPLETEly: 강세는 형용사 complete와 같은 자리, -ly는 약하게.", "comPLETE → comPLETEly", "약한 -ly를 끝까지 들으세요.", "I completely forgot!", "완전히 잊어버렸어!"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: TEACHER, question: "What is the writer's job today?",
        options: [
          { text: "A poet", why: "시(poem)는 수업에서 읽은 것입니다. 지금 직업은 I'm an English teacher myself에 있습니다." },
          { text: "An English teacher", why: "정답: 'Today, I'm an English teacher myself.'" },
          { text: "A doctor", why: "의사는 나오지 않습니다. Today로 시작하는 문장에서 직업을 찾으세요." },
        ],
        answer: 1,
        feedback: fb("글의 마지막이 현재의 모습을 알려 줍니다.", "Today, I'm … myself.", "myself = 나 자신도 (강조).", "Now I'm a teacher myself.", "이제 나도 선생님이야."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:ly-adverb-stress", "speaking"],
        target: "She sings beautifully and dances really well.",
        feedback: fb("BEAUtifully의 첫 음절만 강하게, -fully는 [펄리]로 짧게 말하세요.", "she SINGS BEAUtifully and DANCes REALly WELL", "well은 -ly 없이 부사.", "He plays the guitar beautifully.", "그는 기타를 아름답게 친다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:good-well-hard-hardly", "grammar:adjective-or-adverb"], source: "그는 열심히 일하지만 오늘은 피곤해 보여.",
        answers: ["He works hard, but he looks tired today", "He works hard but he looks tired today", "He works hard, but today he looks tired", "He works hard, but he seems tired today", "He is hard-working, but he looks tired today"],
        feedback: fb("works hard(부사) / looks tired(형용사)를 구별합니다.", "works hard / looks tired", "hardly, tiredly ✗.", "She studies hard, but she looks happy.", "그녀는 열심히 공부하지만 행복해 보여."),
      },
    ],
  },
];
