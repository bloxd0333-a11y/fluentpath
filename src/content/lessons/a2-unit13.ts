import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u13";

const BUCKET =
  "Three bucket lists\nDaniel, 34: I've lived in Seoul all my life, but I've never been abroad. Number one on my list is to see the northern lights in Norway. I've also never driven a car, so I want to get my licence this year.\nHana, 27: I've done a lot of exciting things. I went bungee jumping in New Zealand in 2021, and I've been scuba diving three times. But I've never run a marathon. I started training last month, and I'm running my first 10K in October.\nMr. Choi, 68: My grandchildren laughed when they saw my list. I've never flown in a plane! I've seen the sea many times, but I've never been on a boat, either. Last year, I finally learned to swim. Next spring, my family is taking me to Jeju by plane, and we're going on a boat trip. I can't wait!";

export const a2Unit13: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Experiences", titleKo: "경험 어휘",
    objective: "경험을 말할 때 쓰는 단어(skydiving, taste, once, twice, ever, bucket list)를 현재완료 문장과 함께 익힙니다.",
    vocabIds: ["skydiving", "taste", "once", "twice", "ever", "bucket-list"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "fill", tags: ["vocab:twice"], sentence: "I've been to Jeju ___. The first time was in 2015, and the second time was last year.",
        answers: ["twice", "two times"], traps: { once: "두 번 갔으므로 twice입니다.", second: "횟수는 twice / two times입니다." },
        feedback: fb("두 번은 twice, 한 번은 once, 세 번부터는 three times입니다.", "once / twice / three times", "횟수는 문장 끝에 둡니다.", "I've read this book twice.", "이 책을 두 번 읽었어."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:ever"], prompt: "A: Have you ever tried skydiving? B: ___",
        options: [
          { text: "Yes, I have ever.", why: "대답에는 ever를 붙이지 않습니다." },
          { text: "No, I haven't. It looks scary!", why: "정답." },
          { text: "No, I didn't ever.", why: "Have you ever …?에는 have / haven't로 답합니다." },
        ],
        answer: 1,
        feedback: fb("Have you ever …?에는 Yes, I have. / No, I haven't.로 답합니다.", "No, I haven't.", "이유나 감상을 덧붙이면 대화가 이어집니다.", "Yes, I have. It was amazing!", "응, 해 봤어. 끝내줬어!"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:taste"], sentence: "This kimchi tastes very well.",
        answers: ["This kimchi tastes very good", "This kimchi tastes really good", "This kimchi tastes great"],
        feedback: fb("taste 뒤에는 형용사가 옵니다(well은 부사).", "taste good / taste delicious", "smell, look, sound도 같습니다.", "It smells good.", "냄새 좋다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:bucket-list"], sentence: "Climbing Mount Everest is ___ my bucket list.",
        answers: ["on"], traps: { in: "목록에 있다는 on the list입니다.", at: "on my bucket list가 고정 표현입니다." },
        feedback: fb("목록에 있는 것은 on the list입니다.", "on my bucket list", "on the menu, on the agenda도 on.", "Paris is on my bucket list.", "파리는 내 버킷리스트에 있어."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:once"], prompt: "How do you pronounce 'once'?",
        options: [
          { text: "/oʊns/ [온스]", why: "o로 시작하지만 /w/ 소리가 납니다." },
          { text: "/wʌns/ [원스]", why: "정답. one과 같은 /w/ 소리로 시작합니다." },
          { text: "/ɒnsə/ [온세]", why: "끝에 모음이 없습니다." },
        ],
        answer: 1,
        feedback: fb("once는 one처럼 /w/로 시작합니다.", "once /wʌns/", "one /wʌn/ + s 소리.", "I've only done it once.", "딱 한 번 해 봤어."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:skydiving"], ko: "너 스카이다이빙 해 본 적 있어?",
        words: ["Have", "you", "ever", "been", "skydiving"], answers: ["Have you ever been skydiving"],
        feedback: fb("go + -ing 활동의 경험은 have been + -ing로 말합니다.", "Have you ever been skydiving / skiing / camping?", "gone 대신 been을 씁니다.", "Have you ever been camping?", "캠핑 가 본 적 있어?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ever", "vocab:taste"], source: "이건 내가 먹어 본 것 중에 제일 맛있는 케이크야.",
        answers: ["This is the most delicious cake I've ever eaten", "This is the best cake I've ever eaten", "This is the best cake I've ever had", "This is the most delicious cake I have ever eaten", "This is the best cake I have ever tasted", "This is the best cake I've ever tasted"],
        feedback: fb("최상급 + I've ever + 과거분사 = 내가 ~해 본 것 중 가장 ….", "the best … I've ever …", "칭찬할 때 아주 자주 씁니다.", "It's the best movie I've ever seen.", "내가 본 영화 중 최고야."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Present perfect: ever and never", titleKo: "현재완료 ever / never",
    objective: "Have you ever + 과거분사?로 경험을 묻고, Yes, I have / No, I haven't, I've never …로 답하며, 횟수를 덧붙입니다.",
    grammarTopicId: "pp-ever-never",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:pp-ever-never"], sentence: "___ you ever eaten sannakji?",
        answers: ["Have"], traps: { Did: "인생 경험은 현재완료 Have you ever …?입니다.", Do: "eaten(과거분사) 앞에는 have가 필요합니다." },
        feedback: fb("경험 질문은 Have / Has + 주어 + ever + 과거분사?입니다.", "Have you ever + 과거분사?", "3인칭은 Has she ever …?", "Have you ever ridden a horse?", "말 타 본 적 있어?"),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:pp-ever-never"], sentence: "I haven't never been to Europe.",
        answers: ["I've never been to Europe", "I have never been to Europe", "I haven't ever been to Europe"],
        feedback: fb("never는 이미 부정이라 not과 함께 쓰지 않습니다.", "I've never …", "haven't ever도 가능하지만 never가 더 자연스럽습니다.", "I've never seen snow.", "눈을 본 적이 없어."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:pp-ever-never"], sentence: "My brother ___ never driven a car.",
        answers: ["has"], traps: { have: "3인칭 단수(my brother)에는 has입니다.", is: "현재완료는 have / has + 과거분사입니다." },
        feedback: fb("he / she / it / 단수 명사에는 has를 씁니다.", "He has never …", "축약: He's never driven.", "My mom has never flown.", "엄마는 비행기를 타 본 적이 없다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:pp-ever-never"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Have you ever eat sushi?", why: "have 뒤에는 과거분사(eaten)가 옵니다." },
          { text: "Have you ever eaten sushi?", why: "정답." },
          { text: "Have you ever ate sushi?", why: "ate는 과거형이고, have 뒤에는 과거분사입니다." },
        ],
        answer: 1,
        feedback: fb("현재완료는 have + 과거분사입니다.", "eat – ate – eaten", "불규칙 과거분사는 따로 외워야 합니다.", "Have you ever seen a ghost?", "귀신 본 적 있어?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:pp-ever-never"], instruction: "Make it a question with 'ever'.", source: "You have climbed Hallasan.",
        answers: ["Have you ever climbed Hallasan?", "Have you ever climbed Hallasan"],
        feedback: fb("Have를 앞으로 보내고 ever를 과거분사 앞에 둡니다.", "Have you ever climbed …?", "climb – climbed – climbed (규칙).", "Have you ever visited Gyeongju?", "경주 가 본 적 있어?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:pp-ever-never"], ko: "그녀는 그 영화를 세 번 봤다.",
        words: ["She's", "seen", "that", "movie", "three", "times"], answers: ["She's seen that movie three times"],
        feedback: fb("횟수는 현재완료 문장 끝에 둡니다.", "She's seen … three times.", "she's = she has.", "I've been there five times.", "거기 다섯 번 가 봤어."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:pp-ever-never"], source: "나는 한 번도 해외에 가 본 적이 없어.",
        answers: ["I've never been abroad", "I have never been abroad", "I've never been overseas", "I've never traveled abroad", "I've never travelled abroad", "I have never been overseas", "I've never been to another country"],
        feedback: fb("'한 번도 ~한 적 없다'는 I've never + 과거분사입니다.", "I've never been abroad.", "abroad 앞에는 to를 쓰지 않습니다.", "I've never been to Africa.", "아프리카에 가 본 적이 없어."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: I've, she's, haven't", titleKo: "발음: 현재완료 축약형",
    objective: "I've, she's, we've의 끝소리 /v/, /z/를 살려 말하고, haven't와 never는 강하게, been은 약하게 [빈]으로 말합니다.",
    pronunciationId: "pp-contractions",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:pp-contractions", "listening"],
        audio: "I've been to London.", options: ["I've been to London.", "I been to London."], answers: ["I've been to London."],
        feedback: fb("I've의 /v/는 짧지만 분명히 들립니다.", "I've /aɪv/ been", "/v/가 빠지면 문법이 틀린 문장처럼 들립니다.", "We've been there.", "우리 거기 가 봤어."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:pp-contractions"], prompt: "In 'She's been to Paris', what does 'she's' mean?",
        options: [
          { text: "she is", why: "뒤에 been(과거분사)이 오면 is가 아니라 has입니다." },
          { text: "she has", why: "정답. she's + 과거분사 = she has." },
          { text: "she was", why: "was는 축약하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("she's 뒤에 과거분사가 오면 has, -ing나 형용사가 오면 is입니다.", "She's been … (has) / She's going … (is)", "뒤에 오는 단어로 판단하세요.", "He's eaten. / He's eating.", "그는 먹었다. / 그는 먹고 있다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:pp-contractions", "listening"],
        audio: "She hasn't seen it yet.",
        answers: ["She hasn't seen it yet", "She has not seen it yet"],
        feedback: fb("hasn't는 HAS에 강세, t는 거의 안 들립니다: [해즌].", "She HASn't SEEN it yet.", "seen_it은 [시닛]으로 이어집니다.", "I haven't done it yet.", "아직 안 했어."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:pp-contractions"], prompt: "Which word is usually STRESSED in 'I've never tried it'?",
        options: [
          { text: "I've", why: "축약형은 약하게 말합니다." },
          { text: "never", why: "정답. 부정어 never는 강하게 말합니다." },
          { text: "it", why: "대명사는 약하게 말합니다." },
        ],
        answer: 1,
        feedback: fb("never, haven't 같은 부정어는 강세를 받습니다.", "I've NEVer TRIED it.", "축약형과 대명사는 약하게.", "I've NEVer BEEN there.", "거기 가 본 적 없어."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:pp-contractions", "speaking"],
        target: "I've been to Japan, but I've never been to China.",
        feedback: fb("I've의 /v/를 살리고, been은 약하게 [빈], JAPan과 NEVer, CHIna에 강세를 두세요.", "I've been to JaPAN, but I've NEVer been to CHIna.", "Japan은 둘째 음절 PAN에 강세가 있습니다.", "I've seen it, but I haven't read it.", "그거 봤는데 읽진 않았어."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:pp-contractions", "speaking"],
        target: "Have you ever eaten Thai food? Yes, I have.",
        feedback: fb("질문은 끝을 올리고 ↗, Yes, I HAVE.의 have는 강형으로 내리세요 ↘.", "Have you EVer EATen THAI FOOD? ↗ Yes, I HAVE. ↘", "you ever는 [유에버]로 이어집니다.", "Has she ever been there? No, she hasn't.", "그녀는 거기 가 봤어? 아니, 안 가 봤어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Find someone who…", titleKo: "말하기: 경험 찾기 게임",
    objective: "'~해 본 사람 찾기' 게임처럼 Have you ever …?로 경험을 묻고 답하며, 구체적인 내용은 과거시제로 이어 갑니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:pp-ever-never"],
        target: "Have you ever met a famous person?",
        feedback: fb("Have you ever + 과거분사?는 경험 찾기 게임의 기본 질문입니다.", "Have you ever met …?", "끝을 올려 말하세요 ↗.", "Have you ever won a prize?", "상 받아 본 적 있어?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-ever-never"],
        target: "Have you ever met a famous person?", promptKo: "Yes, I have. 또는 No, I haven't. / No, never.로 답하고 한 문장을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i have|no,? i haven't|no,? i have not|no,? never|never)\\b", label: "Yes, I have / No, I haven't" },
        ],
        feedback: fb("Have you ever …?에는 have / haven't로 짧게 답한 뒤 정보를 덧붙입니다.", "No, I haven't. But I'd love to meet …", "Yes, I have.라면 누구를 만났는지 말하세요.", "No, I haven't, but I've seen a famous singer at the airport.", "아니, 근데 공항에서 유명한 가수를 본 적은 있어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-ever-never"],
        target: "Tell me something you've never done.", promptKo: "I've never + 과거분사로 해 본 적 없는 일을 말하세요.",
        requirements: [
          { pattern: "\\b(i've never|i have never|i haven't ever)\\b", label: "I've never …" },
        ],
        feedback: fb("I've never + 과거분사 = 한 번도 ~한 적 없다.", "I've never …", "과거분사 형태를 확인하세요: been, eaten, seen, ridden.", "I've never ridden a horse.", "말을 타 본 적이 없어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:experience-vs-past"],
        target: "Oh, you've been to Japan? When did you go?", promptKo: "When 질문에는 과거시제와 특정 시간 표현으로 답하세요.",
        requirements: [
          { pattern: "\\b(went|visited|was|traveled|travelled)\\b", label: "과거시제 (went …)" },
          { pattern: "\\b(ago|last (year|month|summer|winter|spring|week)|in (19|20)\\d\\d|when i was)\\b", label: "특정 시간 (… ago / last … / in 2020)" },
        ],
        feedback: fb("When 질문부터는 특정 과거라서 과거시제로 답합니다.", "I went there … ago / last … / in …", "I've been there last year ✗.", "I went there two years ago with my family.", "2년 전에 가족과 갔어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:experience-vs-past"],
        target: "How was it?", promptKo: "경험이 어땠는지 과거시제(It was … / I liked …)로 두 문장 말하세요.",
        requirements: [
          { pattern: "\\b(it was|they were|i was|i liked|i loved|i didn't|we had|the \\w+ was)\\b", label: "과거시제 감상" },
        ],
        feedback: fb("경험의 감상은 과거시제로 말합니다.", "It was … The food was …", "How was it?도 과거시제 질문입니다.", "It was amazing. The food was really good.", "끝내줬어. 음식이 정말 맛있었어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:pp-ever-never"],
        audio: "Has anyone here ever been on TV?",
        answers: ["Has anyone here ever been on TV?", "Has anyone here ever been on TV", "Has anyone here ever been on television?"],
        feedback: fb("anyone은 단수 취급이라 Has anyone …?입니다.", "Has anyone ever …?", "be on TV = TV에 나오다.", "Has anyone seen my bag?", "누구 내 가방 본 사람?"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Past participles", titleKo: "과거분사 익히기",
    objective: "현재완료에 꼭 필요한 불규칙 과거분사(been, done, seen, eaten, written, flown)를 과거형과 구별해 익힙니다.",
    vocabIds: ["been", "done", "seen", "eaten", "written", "flown"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:done"], sentence: "Have you ever ___ yoga?",
        answers: ["done", "tried"], traps: { did: "did는 과거형입니다. have 뒤에는 과거분사 done.", do: "have 뒤에는 과거분사가 옵니다." },
        feedback: fb("do – did – done.", "Have you ever done …?", "과거형과 과거분사가 다른 동사는 따로 외우세요.", "I've done it before.", "전에 해 본 적 있어."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:seen"], prompt: "Which is correct?",
        options: [
          { text: "I've saw this movie.", why: "saw는 과거형입니다." },
          { text: "I've seen this movie.", why: "정답. see – saw – seen." },
          { text: "I've see this movie.", why: "have 뒤에는 원형이 올 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("see – saw – seen.", "I've seen …", "seen은 [신]으로 길게.", "Have you seen my glasses?", "내 안경 봤어?"),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:eaten"], sentence: "I've never ate kimchi stew.",
        answers: ["I've never eaten kimchi stew", "I have never eaten kimchi stew", "I've never had kimchi stew", "I've never tried kimchi stew"],
        feedback: fb("eat – ate – eaten.", "I've never eaten …", "음식은 have / try도 자연스럽습니다.", "Have you eaten yet?", "밥 먹었어?"),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:written"], sentence: "She has ___ three novels.",
        answers: ["written"], traps: { wrote: "wrote는 과거형입니다.", writen: "t를 두 번 씁니다: written." },
        feedback: fb("write – wrote – written.", "has written", "w는 묵음: [리튼].", "I've written a letter to him.", "그에게 편지를 썼어."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:flown"], prompt: "Choose the past participle of 'fly'.",
        options: [
          { text: "flew", why: "flew는 과거형입니다." },
          { text: "flown", why: "정답. fly – flew – flown." },
          { text: "flied", why: "fly는 불규칙 동사입니다." },
        ],
        answer: 1,
        feedback: fb("fly – flew – flown.", "I've flown …", "flown은 [플론].", "Have you ever flown a kite?", "연 날려 본 적 있어?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:been"], ko: "우리는 그 식당에 여러 번 가 봤다.",
        words: ["We've", "been", "to", "that", "restaurant", "many", "times"], answers: ["We've been to that restaurant many times"],
        feedback: fb("경험의 '가 봤다'는 have been to입니다.", "We've been to … many times.", "gone이 아니라 been.", "They've been here before.", "그들은 전에 여기 와 봤어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:eaten", "vocab:seen"], source: "나는 그 영화를 봤지만 책은 안 읽었어.",
        answers: ["I've seen the movie, but I haven't read the book", "I've seen the movie but I haven't read the book", "I have seen the movie, but I have not read the book", "I've seen the film, but I haven't read the book", "I saw the movie, but I didn't read the book"],
        feedback: fb("see – seen, read – read(발음 [레드]).", "I've seen …, but I haven't read …", "read의 과거분사는 철자는 같고 발음만 [레드].", "I've read the book, but I haven't seen the movie.", "책은 읽었는데 영화는 안 봤어."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present perfect vs past simple", titleKo: "현재완료와 과거시제",
    objective: "경험 유무는 현재완료, 언제·어디서·어땠는지 구체적인 내용은 과거시제로 바꿔 말합니다.",
    grammarTopicId: "experience-vs-past",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:experience-vs-past"], sentence: "I have been to Jeju last summer.",
        answers: ["I went to Jeju last summer", "I visited Jeju last summer"],
        feedback: fb("last summer 같은 특정 시간은 과거시제와 씁니다.", "I went to … last summer.", "시간 표현이 시제를 정합니다.", "I saw her yesterday.", "어제 그녀를 봤어."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:experience-vs-past"], prompt: "A: Have you ever been to Vietnam? B: Yes, I have. A: ___",
        options: [
          { text: "When have you gone?", why: "When 질문은 과거시제입니다." },
          { text: "When did you go?", why: "정답. 구체적인 시점은 과거시제로 묻습니다." },
          { text: "When do you go?", why: "현재시제는 평소 습관을 묻습니다." },
        ],
        answer: 1,
        feedback: fb("경험이 확인된 뒤 구체적인 내용은 과거시제로 묻습니다.", "When / Where / How did you …?", "When have you …? ✗", "Where did you stay?", "어디서 묵었어?"),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:experience-vs-past"], sentence: "I ___ that movie two weeks ago. It was great.",
        answers: ["saw", "watched"], traps: { "have seen": "ago는 현재완료와 함께 쓸 수 없습니다.", seen: "seen은 과거분사라 have가 필요하고, ago와 쓰려면 과거형입니다." },
        feedback: fb("ago는 과거시제와만 씁니다.", "… ago → 과거시제", "I've seen it two weeks ago ✗.", "I met him three days ago.", "3일 전에 그를 만났어."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:experience-vs-past"], prompt: "Which sentence is correct?",
        options: [
          { text: "I've tried surfing in 2022.", why: "in 2022(특정 시간)는 과거시제와 씁니다." },
          { text: "I've tried surfing. I tried it in Yangyang.", why: "정답. 경험(현재완료) → 구체적 사건(과거)." },
          { text: "I tried surfing ever.", why: "ever는 과거시제 평서문과 어울리지 않습니다." },
        ],
        answer: 1,
        feedback: fb("경험은 현재완료, 구체적인 장소·시간은 과거시제입니다.", "I've tried … I tried it in …", "자연스러운 흐름을 익히세요.", "I've been to Busan. I went there in May.", "부산 가 봤어. 5월에 갔어."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:experience-vs-past"], instruction: "Add 'last year' and change the verb.", source: "I've visited Gyeongju.",
        answers: ["I visited Gyeongju last year", "Last year I visited Gyeongju", "Last year, I visited Gyeongju"],
        feedback: fb("특정 시간이 붙으면 과거시제로 바꿉니다.", "I've visited → I visited … last year", "시간 표현은 문장 끝이나 앞에.", "I visited my aunt last weekend.", "지난 주말에 이모 댁에 갔어."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:experience-vs-past"], ko: "어땠어? 정말 재미있었어.",
        words: ["How", "was", "it", "It", "was", "really", "fun"], answers: ["How was it It was really fun", "How was it? It was really fun"],
        feedback: fb("경험의 감상은 과거시제로 묻고 답합니다.", "How was it? It was …", "How has it been?은 다른 뜻(요즘 어때?)입니다.", "How was the trip? It was great.", "여행 어땠어? 좋았어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:experience-vs-past"], source: "나 뉴욕 가 봤어. 2019년에 친구랑 갔어.",
        answers: ["I've been to New York. I went there with my friend in 2019", "I've been to New York. I went with a friend in 2019", "I have been to New York. I went there with my friend in 2019", "I've been to New York. I went there with a friend in 2019", "I've been to New York. I went with my friend in 2019", "I've been to New York. In 2019, I went there with my friend"],
        feedback: fb("경험(I've been) → 구체적 사건(I went … in 2019).", "I've been to … I went there …", "두 번째 문장은 특정 연도가 있어 과거시제.", "I've tried it. I tried it last year.", "해 봤어. 작년에 해 봤어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: bucket lists", titleKo: "읽기: 세 사람의 버킷리스트",
    objective: "세 사람의 버킷리스트를 읽고 해 본 경험(현재완료), 구체적인 과거(과거시제), 앞으로의 계획을 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:pp-ever-never"], passage: BUCKET, question: "What has Daniel never done?",
        options: [
          { text: "Lived in Seoul", why: "그는 평생 서울에 살았습니다." },
          { text: "Been abroad", why: "정답: 'I've never been abroad.'" },
          { text: "Seen the sea", why: "바다 이야기는 최 선생님의 것입니다." },
        ],
        answer: 1,
        feedback: fb("I've never + 과거분사에서 해 보지 못한 일을 찾습니다.", "I've never been abroad.", "Daniel은 운전도 해 본 적이 없습니다.", "I've never been on a cruise.", "크루즈 타 본 적 없어."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:experience-vs-past"], passage: BUCKET, question: "When did Hana go bungee jumping?",
        options: [
          { text: "Last month", why: "지난달에는 마라톤 훈련을 시작했습니다." },
          { text: "In 2021", why: "정답: 'I went bungee jumping in New Zealand in 2021.'" },
          { text: "In October", why: "10월은 10K 달리기 예정입니다." },
        ],
        answer: 1,
        feedback: fb("특정 연도가 있는 경험은 과거시제(went)로 쓰였습니다.", "I went … in 2021.", "When 질문의 답은 과거시제 문장에서 찾으세요.", "I went skiing in 2020.", "2020년에 스키 타러 갔어."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:twice"], passage: BUCKET, question: "How many times has Hana been scuba diving?",
        options: [
          { text: "Once", why: "한 번 한 것은 번지점프입니다. scuba diving 뒤에는 three times라고 했습니다." },
          { text: "Twice", why: "두 번은 나오지 않습니다. three times가 횟수입니다." },
          { text: "Three times", why: "정답: 'I've been scuba diving three times.'" },
        ],
        answer: 2,
        feedback: fb("현재완료 + 횟수 = 지금까지 몇 번 해 봤는지.", "I've been … three times.", "How many times have you …?", "I've been there four times.", "거기 네 번 가 봤어."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: BUCKET, question: "Why did Mr. Choi's grandchildren laugh?",
        options: [
          { text: "Because he has never flown in a plane", why: "정답: 'My grandchildren laughed when they saw my list. I've never flown in a plane!'" },
          { text: "Because he can't swim", why: "그는 작년에 수영을 배웠습니다." },
          { text: "Because he wants to go to Norway", why: "노르웨이는 Daniel의 목표입니다." },
        ],
        answer: 0,
        feedback: fb("laughed when … 다음 문장이 이유를 설명합니다.", "… laughed when they saw my list. I've never flown …", "68세에 비행기를 타 본 적 없다는 점이 놀라운 것입니다.", "My friends laughed because I've never seen Star Wars.", "친구들이 내가 스타워즈를 한 번도 안 봤다고 웃었어."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:present-continuous-future"], passage: BUCKET, question: "What is Mr. Choi's family doing next spring?",
        options: [
          { text: "Taking him to Jeju by plane and going on a boat trip", why: "정답: 'Next spring, my family is taking me to Jeju by plane, and we're going on a boat trip.'" },
          { text: "Teaching him to swim", why: "수영은 작년에 배웠습니다." },
          { text: "Moving to Seoul", why: "서울로 이사한다는 말은 없습니다. Next spring 뒤의 taking me to Jeju by plane을 보세요." },
        ],
        answer: 0,
        feedback: fb("정해진 미래 계획이 현재진행형으로 쓰였습니다.", "Next spring, my family is taking me …", "11단원의 '약속의 현재진행형'입니다.", "We're going to Jeju next month.", "다음 달에 제주 가."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:pp-ever-never"], source: "I've seen the sea many times, but I've never been on a boat, either.",
        answers: ["바다는 여러 번 봤지만 배를 타 본 적도 없다", "바다는 여러 번 봤지만 배도 타 본 적이 없다", "바다는 많이 봤지만 배를 타 본 적도 없어요", "바다를 여러 번 봤지만 배도 한 번도 타 본 적이 없다", "바다는 여러 번 봤지만 배는 한 번도 타 본 적이 없다"],
        feedback: fb("부정문 끝의 either는 '~도 (또한) 아니다'입니다.", "I've never …, either.", "긍정문에서는 too, 부정문에서는 either.", "I haven't seen it, either.", "나도 그거 안 봤어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: unusual experiences", titleKo: "듣기: 특이한 경험",
    objective: "라디오 코너에서 청취자들의 특이한 경험담을 듣고 누가 무엇을 해 봤는지, 언제 했는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:pp-ever-never"],
        audio: "Today's question is: what's the strangest thing you've ever eaten?",
        answers: ["Today's question is: what's the strangest thing you've ever eaten?", "Today's question is what's the strangest thing you've ever eaten", "Today's question is, what's the strangest thing you've ever eaten?"],
        feedback: fb("최상급 + you've ever + 과거분사 = 지금까지 ~한 것 중 가장 ….", "the strangest thing you've ever eaten", "you've의 /v/를 들어 보세요.", "What's the best place you've ever visited?", "가 본 곳 중 최고는 어디야?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:experience-vs-past"],
        audio: "I've eaten silkworm pupae. I tried them at a market in Busan when I was ten.", options: ["She ate them last week.", "She ate them as a child.", "She has never eaten them."], answers: ["She ate them as a child."],
        feedback: fb("when I was ten = 열 살 때, 즉 어린 시절입니다.", "I've eaten … I tried them when I was ten.", "번데기 = silkworm pupae.", "I tried it when I was a kid.", "어릴 때 먹어 봤어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:pp-contractions"],
        audio: "My husband's never tried them. He says they look scary.", options: ["Her husband loves them.", "Her husband has never eaten them.", "Her husband ate them yesterday."], answers: ["Her husband has never eaten them."],
        feedback: fb("husband's never tried = husband has never tried.", "He's never … = He has never …", "축약 's 뒤에 never + 과거분사가 오면 has.", "She's never driven.", "그녀는 운전해 본 적이 없어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:pp-ever-never"],
        audio: "I've never eaten anything strange, but I've slept in an ice hotel.",
        answers: ["I've never eaten anything strange, but I've slept in an ice hotel", "I've never eaten anything strange but I've slept in an ice hotel", "I have never eaten anything strange, but I have slept in an ice hotel"],
        feedback: fb("never + anything = 아무것도 ~한 적 없다.", "I've never eaten anything …", "but 뒤에서 다른 경험으로 바뀝니다.", "I've never been anywhere cold.", "추운 곳에 가 본 적이 없어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:experience-vs-past"],
        audio: "It was in Sweden three years ago. The bed was made of ice, but I wasn't cold at all.", options: ["He felt very cold.", "He wasn't cold.", "He has never been to Sweden."], answers: ["He wasn't cold."],
        feedback: fb("not … at all = 전혀 ~하지 않다.", "I wasn't cold at all.", "구체적인 내용(Sweden, three years ago)은 과거시제입니다.", "I wasn't tired at all.", "전혀 안 피곤했어."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-ever-never"],
        target: "And you? What's the most unusual thing you've ever done?", promptKo: "I've + 과거분사로 특이한 경험을 말하고, 과거시제로 언제·어디서였는지 덧붙이세요.",
        requirements: [
          { pattern: "\\b(i've|i have) (\\w+ed|been|done|seen|eaten|tried|ridden|flown|slept|met|swum|climbed|taken|written)\\b", label: "현재완료 (I've + 과거분사)" },
          { pattern: "\\b(went|was|did|tried|ate|saw|met|visited|ago|last|in (19|20)\\d\\d|when i was)\\b", label: "과거시제 세부 정보" },
        ],
        feedback: fb("경험(현재완료) → 구체적 내용(과거시제) 흐름으로 말합니다.", "I've … It was … ago.", "감상을 It was …로 덧붙이세요.", "I've ridden a camel. I did it in Egypt last year.", "낙타를 타 봤어. 작년에 이집트에서 탔어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: things I've never done", titleKo: "쓰기: 해 보지 못한 일",
    objective: "해 본 일과 해 보지 못한 일, 그리고 꼭 해 보고 싶은 일을 현재완료와 과거시제로 정리해 짧은 글을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:experience-vs-past"], prompt: "Which pair of sentences flows best?",
        options: [
          { text: "I've been to Japan. I've gone there in 2020.", why: "in 2020은 과거시제와 쓰고, 경험은 been입니다." },
          { text: "I've been to Japan. I went there in 2020.", why: "정답. 경험 → 구체적 시점." },
          { text: "I went to Japan ever. I have been there in 2020.", why: "ever와 in 2020의 시제가 뒤바뀌었습니다." },
        ],
        answer: 1,
        feedback: fb("글에서도 현재완료 → 과거시제 흐름이 자연스럽습니다.", "I've been … I went …", "시간 표현을 보고 시제를 확인하세요.", "I've met him. I met him at a party.", "그를 만난 적 있어. 파티에서 만났어."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:been-gone"], sentence: "I've gone to Busan three times.",
        answers: ["I've been to Busan three times", "I have been to Busan three times"],
        feedback: fb("경험(횟수)은 been입니다.", "I've been to … three times.", "gone은 '가서 아직 거기 있다'입니다.", "She's been to Paris twice.", "그녀는 파리에 두 번 가 봤어."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:pp-ever-never", "grammar:experience-vs-past"],
        prompt: "Write about things you have done and things you have never done (6–8 sentences).",
        promptKo: "해 본 일 두 가지와 해 보지 못한 일 두 가지를 6~8문장으로 쓰세요. 현재완료(I've … / I've never …), 과거시제로 구체적인 내용(언제·어디서), 횟수 표현을 넣고, 꼭 해 보고 싶은 일로 마무리하세요.",
        minWords: 55,
        requirements: [
          { pattern: "\\b(i've|i have) (\\w+ed|been|done|seen|eaten|tried|ridden|flown|met|swum|climbed|taken|written|read|run)\\b", label: "I've + 과거분사" },
          { pattern: "\\b(i've never|i have never)\\b", label: "I've never …" },
          { pattern: "\\b(ago|last (year|month|summer|winter|week)|in (19|20)\\d\\d|when i was)\\b", label: "특정 과거 시간 (… ago / in 2020)" },
          { pattern: "\\b(once|twice|three times|many times|several times|\\w+ times)\\b", label: "횟수 (once / twice …)" },
        ],
        sample: "I've done some exciting things in my life. I've been to Japan twice, and I went to Osaka with my sister in 2023. I've also tried scuba diving once. I did it in Jeju last summer, and it was amazing. But there are many things I've never done. I've never seen snow in another country, and I've never run a marathon. Someday, I really want to see the northern lights in Canada.",
        feedback: fb("현재완료로 경험을 소개하고, 과거시제로 구체적인 내용을 더하고, never로 아직 못 한 일을 말한 뒤, 꿈으로 마무리하면 좋은 글이 됩니다.", "I've … I went … in … I've never … Someday, I want to …", "횟수 표현(twice, once)으로 정보를 풍부하게 하세요.", "Someday, I want to travel around the world.", "언젠가 세계 일주를 하고 싶다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "been vs gone", titleKo: "been과 gone",
    objective: "다녀온 경험은 been, 떠나서 아직 거기 있는 것은 gone으로 구별하고, home / abroad 앞에는 to를 쓰지 않습니다.",
    grammarTopicId: "been-gone",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:been-gone"], prompt: "'Minji has gone to Paris.' Where is Minji now?",
        options: [
          { text: "In Paris (or on the way)", why: "정답. gone은 가서 아직 거기 있다는 뜻입니다." },
          { text: "Back home", why: "돌아왔다면 has been to입니다." },
          { text: "She has never been to Paris.", why: "gone은 지금 파리에 갔다는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("gone = 가서 아직 돌아오지 않음, been = 다녀옴.", "She's gone to Paris. (지금 없음)", "왕복 been, 편도 gone.", "He's gone to lunch.", "그는 점심 먹으러 갔어요."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:been-gone"], sentence: "Have you ever ___ to Australia?",
        answers: ["been"], traps: { gone: "경험(ever)은 been입니다.", went: "have 뒤에는 과거분사가 옵니다." },
        feedback: fb("경험 질문은 Have you ever been to …?입니다.", "Have you ever been to …?", "ever / never / 횟수 → been.", "I've never been to Africa.", "아프리카에 가 본 적 없어."),
      },
      {
        id: `${U}-l10-e3`, type: "fill", tags: ["grammar:been-gone"], sentence: "Sorry, Mr. Lee isn't here. He's ___ to a meeting. He'll be back at 3.",
        answers: ["gone"], traps: { been: "아직 돌아오지 않았으니 gone입니다." },
        feedback: fb("지금 자리에 없으면 has gone입니다.", "He's gone to … He'll be back …", "전화 응대에서 자주 씁니다.", "She's gone home.", "그녀는 집에 갔어요."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:been-gone"], sentence: "She's gone to home already.",
        answers: ["She's gone home already", "She has gone home already", "She's already gone home"],
        feedback: fb("home 앞에는 to를 쓰지 않습니다.", "gone home / been abroad / been there", "here, there, abroad도 to 없음.", "Have you been there?", "거기 가 봤어?"),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:been-gone"], prompt: "Your friend comes back after two hours. You ask: ___",
        options: [
          { text: "Where have you been?", why: "정답. 돌아온 사람에게 '어디 갔다 왔어?'" },
          { text: "Where have you gone?", why: "상대가 앞에 있으니 gone은 어색합니다." },
          { text: "Where did you gone?", why: "did 뒤에는 원형(go)이 옵니다." },
        ],
        answer: 0,
        feedback: fb("돌아온 사람에게는 Where have you been?입니다.", "Where have you been?", "Where has he gone?은 없는 사람에 대해.", "Where have you been all day?", "하루 종일 어디 있었어?"),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:been-gone"], instruction: "She went to the bank and is back now. Rewrite with the present perfect.", source: "She went to the bank. (She's back now.)",
        answers: ["She's been to the bank", "She has been to the bank"],
        feedback: fb("다녀와서 지금 여기 있으면 been입니다.", "She's been to the bank.", "아직 은행에 있으면 She's gone to the bank.", "I've been to the supermarket.", "마트 다녀왔어."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:been-gone"], source: "엄마, 저 도서관 갔어요. 6시에 와요. (메모)",
        answers: ["Mom, I've gone to the library. Back at 6", "Mom, I've gone to the library. I'll be back at 6", "Mom, I've gone to the library. Back at six", "Mom, I've gone to the library. I'll be back at six", "Mum, I've gone to the library. Back at 6", "Mom, I have gone to the library. I'll be back at 6"],
        feedback: fb("메모를 읽는 순간 나는 없으므로 I've gone이 자연스럽습니다.", "I've gone to … Back at …", "대화에서는 I've gone을 거의 쓰지 않습니다.", "I've gone to the gym. Back at 8.", "헬스장 갔어. 8시에 와."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 13 exam", titleKo: "13단원 시험",
    objective: "A2 13단원의 경험 어휘, 과거분사, 현재완료 ever / never, 현재완료 vs 과거시제, been vs gone, 축약형 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:pp-ever-never"], sentence: "Has she ___ been to Canada?",
        answers: ["ever"], traps: { never: "의문문에서는 ever를 씁니다.", yet: "경험 질문은 ever입니다." },
        feedback: fb("경험 의문문은 Has / Have + 주어 + ever + 과거분사?입니다.", "Has she ever …?", "평서문 부정은 never.", "Have they ever met?", "그들은 만난 적 있어?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:experience-vs-past"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I've lost my phone yesterday.", why: "yesterday는 과거시제와 씁니다." },
          { text: "I lost my phone yesterday.", why: "정답." },
          { text: "I've lose my phone yesterday.", why: "형태와 시제 모두 틀렸습니다." },
        ],
        answer: 1,
        feedback: fb("yesterday, ago, last …는 과거시제와만 씁니다.", "I lost … yesterday.", "현재완료 + 특정 시간 ✗.", "I found it this morning.", "오늘 아침에 찾았어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:written"], sentence: "Have you ever wrote a love letter?",
        answers: ["Have you ever written a love letter?", "Have you ever written a love letter"],
        feedback: fb("write – wrote – written.", "Have you ever written …?", "과거형과 과거분사를 구별하세요.", "I've written many emails today.", "오늘 이메일을 많이 썼어."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["grammar:been-gone"], sentence: "Where's Tom? He's ___ to the shop. He'll be back soon.",
        answers: ["gone"], traps: { been: "아직 가게에 있으니 gone입니다." },
        feedback: fb("떠나서 아직 돌아오지 않았으면 gone입니다.", "He's gone to …", "돌아왔다면 He's been to the shop.", "She's gone out.", "그녀는 외출했어요."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:twice"], prompt: "Which is the most natural?",
        options: [
          { text: "I've been there two time.", why: "time에 -s가 필요하고, twice가 더 자연스럽습니다." },
          { text: "I've been there twice.", why: "정답." },
          { text: "I've been there second times.", why: "횟수에는 서수를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("두 번은 twice입니다.", "once / twice / three times", "횟수는 문장 끝에.", "I've called her twice.", "그녀에게 두 번 전화했어."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:pp-ever-never"], instruction: "Make it negative with 'never'.", source: "I have ridden a horse.",
        answers: ["I have never ridden a horse", "I've never ridden a horse"],
        feedback: fb("never는 have와 과거분사 사이에 둡니다.", "I've never ridden …", "ride – rode – ridden.", "I've never ridden a motorbike.", "오토바이를 타 본 적이 없어."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:pp-contractions"],
        audio: "She's been to India twice.", options: ["She is in India now.", "She has visited India two times."], answers: ["She has visited India two times."],
        feedback: fb("She's been = She has been, 다녀온 경험입니다.", "She's been to … twice.", "지금 인도에 있다면 She's gone to India.", "He's been to Brazil.", "그는 브라질에 가 봤어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: BUCKET, question: "What did Mr. Choi learn last year?",
        options: [
          { text: "To drive", why: "운전은 Daniel의 목표입니다." },
          { text: "To swim", why: "정답: 'Last year, I finally learned to swim.'" },
          { text: "To fly", why: "비행기는 타 본 적이 없다고 했을 뿐입니다. learned to 뒤의 swim이 배운 것입니다." },
        ],
        answer: 1,
        feedback: fb("Last year(특정 과거)라서 과거시제 learned입니다.", "Last year, I finally learned to …", "finally = 드디어.", "Last month, I learned to cook pasta.", "지난달에 파스타 만드는 법을 배웠어."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:pp-contractions", "speaking"],
        target: "We've never been there, but they've been there twice.",
        feedback: fb("We've, they've의 /v/를 살리고, NEVer와 TWICE에 강세를 두세요.", "We've NEVer been there, but THEY'VE been there TWICE.", "대조되는 they've에도 강세를 둘 수 있습니다.", "I've never tried it, but she has.", "난 안 해 봤는데 그녀는 해 봤어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:experience-vs-past", "grammar:pp-ever-never"], source: "번지점프 해 본 적 있어? 응, 작년에 호주에서 해 봤어.",
        answers: ["Have you ever been bungee jumping? Yes, I went bungee jumping in Australia last year", "Have you ever tried bungee jumping? Yes, I tried it in Australia last year", "Have you ever done bungee jumping? Yes, I did it in Australia last year", "Have you ever been bungee jumping? Yes, I did it in Australia last year", "Have you ever tried bungee jumping? Yes, I did it in Australia last year", "Have you ever gone bungee jumping? Yes, I went bungee jumping in Australia last year"],
        feedback: fb("질문은 현재완료, last year가 붙은 대답은 과거시제입니다.", "Have you ever …? Yes, I … last year.", "대답에서 Yes, I have. 뒤에 과거시제로 이어 갈 수도 있습니다.", "Have you ever been to Japan? Yes, I went there in May.", "일본 가 봤어? 응, 5월에 갔어."),
      },
    ],
  },
];
