import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u9";

const INTERVIEW =
  "An interview summary: chef Park Ji-woo\nLast week, our reporter spoke to Park Ji-woo, the 34-year-old chef whose restaurant in Jeonju has just won its first Michelin star.\nPark said that she had always wanted to cook, but her parents had wanted her to become a lawyer. She admitted that she had studied law for two years before she finally told them the truth. \"They weren't happy at first,\" she explained, \"but now they come to the restaurant every Sunday.\"\nWhen our reporter asked her what made her food special, she said it was her grandmother's recipes. She mentioned that she still used the same clay pots that her grandmother had used.\nWe asked if she was planning to open a restaurant in Seoul. Park laughed and said she wasn't. She told us that she loved Jeonju and that she would never leave. However, she announced that she would publish a cookbook next spring.\nFinally, we asked whether she had any advice for young cooks. She told them not to give up, and to taste everything.";

export const b1Unit9: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Communication verbs", titleKo: "전달 동사",
    objective: "말한 내용을 생생하게 전달하는 동사(mention, complain, admit, announce, deny, whisper)를 익힙니다.",
    vocabIds: ["mention", "complain", "admit", "announce", "deny", "whisper"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:admit"], prompt: "\"OK, it was me. I broke the vase.\" He ___ that he had broken the vase.",
        options: [
          { text: "denied", why: "deny는 '아니라고 부인하다'입니다." },
          { text: "admitted", why: "정답. 잘못을 인정함." },
          { text: "whispered", why: "말하는 방식이지 내용(인정)이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("admit = 인정하다 ↔ deny = 부인하다.", "He admitted that he had broken it.", "admit + -ing / that절.", "She admitted lying.", "그녀는 거짓말한 것을 인정했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:complain"], sentence: "My neighbour ___ about the noise last night.",
        answers: ["complained"], traps: { complain: "last night = 과거.", complaint: "명사입니다. 동사가 필요합니다." },
        feedback: fb("complain about + 대상.", "complained about the noise", "complain to + 사람.", "He complained to the manager.", "그는 매니저에게 항의했다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:deny"], sentence: "The politician ___ taking the money.",
        answers: ["denied"], traps: { admitted: "문맥상 가능하지만 '부인하다'를 연습합니다. 정치인이 돈 받은 걸 '부인했다'.", denies: "과거 이야기라면 denied." },
        feedback: fb("deny + -ing = ~한 것을 부인하다.", "denied taking the money", "deny to ✗.", "He denies everything.", "그는 모든 걸 부인한다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:mention"], sentence: "She mentioned about her new job.",
        answers: ["She mentioned her new job", "She talked about her new job"],
        feedback: fb("mention + 목적어 (about ✗).", "She mentioned her new job.", "talk about은 about 필요.", "He didn't mention it.", "그는 그 얘기 안 했어."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:announce"], prompt: "Which sentence uses 'announce' naturally?",
        options: [
          { text: "The airline announced that the flight was delayed.", why: "정답. 공식적으로 알림." },
          { text: "I announced my friend a secret.", why: "비밀을 '발표'하지 않습니다. tell a secret." },
          { text: "She announced quietly in my ear.", why: "귀에 속삭이는 것은 whisper." },
        ],
        answer: 0,
        feedback: fb("announce = 공식적으로 알리다.", "announced that the flight was delayed", "announcement = 안내 방송.", "They announced the winner.", "그들은 우승자를 발표했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:whisper"], ko: "그녀는 내 귀에 무언가를 속삭였다.",
        words: ["She", "whispered", "something", "in", "my", "ear"], answers: ["She whispered something in my ear"],
        feedback: fb("whisper in someone's ear.", "whispered something in my ear", "wh [위].", "He whispered the answer.", "그는 답을 속삭였다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:mention"], source: "그가 회의 얘기를 했어?",
        answers: ["Did he mention the meeting", "Did he talk about the meeting", "Did he say anything about the meeting", "Did he mention anything about the meeting"],
        feedback: fb("mention + 목적어.", "Did he mention the meeting?", "about 없이.", "She mentioned your name.", "그녀가 네 이름을 언급했어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Reported statements", titleKo: "간접화법 평서문",
    objective: "said (that)로 남의 말을 전달하면서 시제를 한 단계 과거로, 대명사와 시간 표현을 전달자 기준으로 바꿉니다.",
    grammarTopicId: "reported-statements",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:reported-statements"], sentence: "\"I'm hungry.\" → She said she ___ hungry.",
        answers: ["was"], traps: { is: "said가 과거이므로 한 단계 과거로.", am: "대명사 she에 맞추고 시제도 바꿉니다." },
        feedback: fb("현재 → 과거.", "She said she was hungry.", "am / is → was.", "He said he was busy.", "그는 바쁘다고 했다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:reported-statements"], prompt: "\"I'll help you.\" → He said he ___ help me.",
        options: [
          { text: "will", why: "will → would로 바꿉니다." },
          { text: "would", why: "정답." },
          { text: "helps", why: "will이 있던 자리이므로 would help가 되어야 합니다. 현재형 helps로는 will의 뜻이 사라집니다." },
        ],
        answer: 1,
        feedback: fb("will → would.", "He said he would help me.", "can → could도 같음.", "She said she would call.", "그녀는 전화하겠다고 했다."),
      },
      {
        id: `${U}-l2-e3`, type: "transform", tags: ["grammar:reported-statements"], instruction: "Report Jin's words. Start with 'Jin said'.", source: "\"I have lost my wallet.\"",
        answers: ["Jin said he had lost his wallet", "Jin said that he had lost his wallet"],
        feedback: fb("현재완료 → 과거완료, my → his.", "Jin said he had lost his wallet.", "대명사를 꼭 바꾸세요.", "She said she had finished.", "그녀는 다 끝냈다고 했다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:reported-statements"], sentence: "Last week, Mina said she will come tomorrow.",
        answers: ["Last week, Mina said she would come the next day", "Last week Mina said she would come the next day", "Last week, Mina said she would come the following day", "Last week Mina said that she would come the next day"],
        feedback: fb("will → would, tomorrow → the next day.", "she would come the next day", "말한 날과 전하는 날이 다르면 시간 표현도 바꿈.", "He said he would leave the following week.", "그는 그다음 주에 떠나겠다고 했다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:reported-statements"], instruction: "Report this sentence. Start with 'She said'.", source: "\"I can't swim.\"",
        answers: ["She said she couldn't swim", "She said that she couldn't swim", "She said she could not swim"],
        feedback: fb("can't → couldn't.", "She said she couldn't swim.", "that은 생략 가능.", "He said he couldn't come.", "그는 올 수 없다고 했다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:reported-statements"], ko: "그는 실수했다고 인정했다.",
        words: ["He", "admitted", "that", "he", "had", "made", "a", "mistake"], answers: ["He admitted that he had made a mistake"],
        feedback: fb("전달 동사 + that + 과거완료.", "He admitted that he had made a mistake.", "make a mistake.", "She explained that she had been ill.", "그녀는 아팠었다고 설명했다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:reported-statements"], source: "그녀는 피곤하다고 했다.",
        answers: ["She said she was tired", "She said that she was tired", "She told me she was tired", "She told me that she was tired", "She said she felt tired"],
        feedback: fb("said + 과거시제.", "She said (that) she was tired.", "한국어 '~하다고'는 현재지만 영어는 과거로.", "He said he was cold.", "그는 춥다고 했다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: intonation in reported speech", titleKo: "발음: 전달 억양",
    objective: "간접 질문은 평서문처럼 끝을 내리고, said [세드], asked [애스크트], 약한 that [ðət]을 자연스럽게 연결해 말합니다.",
    pronunciationId: "reported-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:reported-intonation"], prompt: "'She asked if I was OK.' What happens at the end?",
        options: [
          { text: "The voice goes up, like a question.", why: "직접 질문(Are you OK? ↗)일 때만 올립니다." },
          { text: "The voice goes down, like a statement.", why: "정답. 간접 질문은 평서문입니다." },
          { text: "The voice stays flat.", why: "평서문처럼 내려야 자연스럽습니다." },
        ],
        answer: 1,
        feedback: fb("간접 질문 = 평서문 억양 ↘.", "she ASKED if i was oKAY ↘", "질문하는 게 아니라 전달하는 것.", "He asked where I LIVED ↘.", "그는 내가 어디 사는지 물었다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:reported-intonation"], prompt: "How is 'said' pronounced?",
        options: [
          { text: "/seɪd/ [세이드]", why: "철자 때문에 흔히 하는 실수입니다." },
          { text: "/sed/ [세드]", why: "정답. 짧은 모음." },
          { text: "/saɪd/ [사이드]", why: "side와 같은 발음이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("said = /sed/.", "she SED", "says도 /sez/ [세즈].", "He says he's fine.", "그는 괜찮대."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:reported-intonation", "listening"],
        audio: "He told me that he was moving to Canada.",
        answers: ["He told me that he was moving to Canada.", "He told me that he was moving to Canada", "He told me he was moving to Canada"],
        feedback: fb("told me [톨미], that [ðət]은 약하게.", "he TOLD me ðət he was MOVing to CANada", "핵심어 Canada에 강세.", "She told me she was leaving.", "그녀는 떠난다고 했다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:reported-intonation", "listening"],
        audio: "She asked where I lived.", options: ["She asked where I lived.", "She asked, \"Where do you live?\""], answers: ["She asked where I lived."],
        feedback: fb("간접 질문: lived ↘, do you가 없습니다.", "she ASKED where i LIVED ↘", "어순과 억양 모두 평서문.", "He asked what I wanted.", "그는 내가 뭘 원하는지 물었다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:reported-intonation", "speaking"],
        target: "She said she was getting married in June!",
        feedback: fb("놀라운 소식: MARRIED를 높게.", "she SED she was getting MARried in JUNE!", "said [세드].", "He said he got the job!", "그가 취직했대!"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:reported-intonation", "speaking"],
        target: "He asked me if I could help him.",
        feedback: fb("asked me [애스크미], 끝은 내립니다.", "he ASKED me if i could HELP him ↘", "질문처럼 올리지 마세요.", "She asked if I was free.", "그녀는 내가 시간 있는지 물었다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Pass on a message", titleKo: "말하기: 메시지 전달",
    objective: "다른 사람이 남긴 말과 부탁을 said / told me / asked me to로 정확히 전달합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:say-tell"],
        target: "Mr. Kim called. He said he would be late and told me to start the meeting.",
        feedback: fb("said + 내용 / told + 사람 + to.", "he SED he'd be LATE and TOLD me tə START the MEETing", "두 구조를 함께 연습.", "She called and said she was sick.", "그녀가 전화해서 아프다고 했어."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reported-statements"],
        target: "Your colleague said to you: \"I'm stuck in traffic and I'll be twenty minutes late.\" Tell your boss.", promptKo: "동료의 말을 상사에게 said / told me + 시제 후퇴(was, would)로 전달하세요.",
        requirements: [
          { pattern: "\\b(said|told me|told us|mentioned)\\b", label: "said / told me" },
          { pattern: "\\b(was|would|'d)\\b", label: "시제 후퇴 (was / would)" },
        ],
        feedback: fb("am → was, will → would.", "She said she was stuck in traffic and she would be twenty minutes late.", "대명사 I → she.", "He said he'd be late.", "그는 늦을 거라고 했어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:say-tell"],
        target: "Your mum said: \"Buy some milk on your way home.\" Tell your brother what she wants.", promptKo: "told me / asked me + to + 동사원형으로 엄마의 부탁을 전달하세요.",
        requirements: [
          { pattern: "\\b(told|asked) (me|us|you) (not )?to \\w+", label: "told / asked + 사람 + to" },
        ],
        feedback: fb("명령·부탁 전달 = tell / ask + 사람 + to.", "Mum told me to buy some milk on the way home.", "said me to ✗.", "She asked us to be quiet.", "그녀가 우리에게 조용히 하라고 했어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reported-questions"],
        target: "A customer asked you: \"Do you have this in a bigger size?\" Tell your manager.", promptKo: "asked if + 평서문 어순으로 손님의 질문을 전달하세요.",
        requirements: [
          { pattern: "\\basked (me |us |)(if|whether)\\b", label: "asked if / whether" },
          { pattern: "\\b(had|we had|they had)\\b", label: "시제 후퇴 (have → had)" },
        ],
        feedback: fb("Yes/No 질문 = asked if + 주어 + 동사.", "A customer asked if we had this in a bigger size.", "do you 삭제.", "He asked if we were open.", "영업 중인지 물으셨어요."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reported-statements"],
        target: "Think of something interesting a friend told you recently. Pass it on.", promptKo: "최근 친구가 한 흥미로운 말을 said / told me로 전달하고, 시제를 과거로 바꾸세요.",
        requirements: [
          { pattern: "\\b(said|told me|mentioned|explained)\\b", label: "전달 동사" },
          { pattern: "\\b(was|were|had|would|could)\\b", label: "과거 시제" },
        ],
        feedback: fb("전달 동사 + 시제 후퇴.", "My friend told me she had found a new job and she was really excited.", "말한 사람의 대명사로.", "He mentioned he was moving.", "그가 이사한다고 했어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Gossip and news", titleKo: "소식과 소문",
    objective: "주변 소식과 소문을 전할 때 쓰는 단어(rumour, gossip, apparently, engaged, split up, secret)를 익힙니다.",
    vocabIds: ["rumour", "gossip", "apparently", "engaged", "split-up", "secret"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:apparently"], prompt: "'___, the new manager is from London.' (I heard this from someone.)",
        options: [
          { text: "Apparently", why: "정답. '듣자 하니'." },
          { text: "Clearly", why: "clearly는 '분명히'로, 들은 이야기라는 뜻이 없습니다." },
          { text: "Secretly", why: "'몰래'라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("apparently = (들은 바로는) ~라던데.", "Apparently, the new manager is from London.", "소문·소식 전달.", "Apparently, it's going to snow.", "눈 온대."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:engaged"], sentence: "Guess what! Minji and Tom got ___ last weekend!",
        answers: ["engaged", "married"], traps: { engage: "get + 형용사 engaged.", engagement: "명사입니다." },
        feedback: fb("get engaged = 약혼하다.", "got engaged", "be engaged to + 사람.", "She's engaged to a doctor.", "그녀는 의사와 약혼했다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:secret"], sentence: "Don't tell anyone. Can you keep a ___?",
        answers: ["secret"], traps: { secretly: "a 뒤에는 명사.", rumour: "keep a rumour ✗. keep a secret." },
        feedback: fb("keep a secret = 비밀을 지키다.", "Can you keep a secret?", "tell a secret = 비밀을 말하다.", "It's our little secret.", "우리만의 비밀이야."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:split-up"], sentence: "I heard they splitted up last month.",
        answers: ["I heard they split up last month", "I heard that they split up last month", "I heard they broke up last month"],
        feedback: fb("split의 과거형은 split.", "they split up", "불규칙 동사.", "The band split up.", "그 밴드는 해체했다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:gossip"], prompt: "Which sentence is correct?",
        options: [
          { text: "Have you heard a gossip about Jin?", why: "gossip은 셀 수 없어 a를 쓰지 않습니다." },
          { text: "Have you heard the latest gossip about Jin?", why: "정답." },
          { text: "Have you heard gossips about Jin?", why: "gossip(소문)은 셀 수 없는 명사라 -s를 붙이지 않습니다." },
        ],
        answer: 1,
        feedback: fb("gossip (셀 수 없음).", "the latest gossip", "a gossip = 수다쟁이 (사람).", "Office gossip spreads fast.", "사내 소문은 빨리 퍼진다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:rumour"], ko: "사장님이 떠난다는 소문이 있어.",
        words: ["There's", "a", "rumour", "that", "the", "boss", "is", "leaving"], answers: ["There's a rumour that the boss is leaving"],
        feedback: fb("a rumour that + 문장.", "There's a rumour that …", "Rumour has it that … 도 가능.", "Rumour has it they're dating.", "소문에 그 둘이 사귄대."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:apparently", "vocab:split-up"], source: "듣자 하니 진이랑 미나 헤어졌대.",
        answers: ["Apparently, Jin and Mina split up", "Apparently Jin and Mina split up", "Apparently, Jin and Mina broke up", "Apparently Jin and Mina broke up", "Apparently, Jin and Mina have split up", "Apparently, Jin and Mina have broken up", "I heard Jin and Mina split up", "I heard that Jin and Mina broke up"],
        feedback: fb("apparently + 소식.", "Apparently, Jin and Mina split up.", "split up = break up.", "Apparently, he quit his job.", "그가 일 그만뒀대."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "say vs tell", titleKo: "say와 tell",
    objective: "say + 내용, tell + 사람 + 내용, tell + 사람 + to부정사를 구별하고 say / tell의 고정 표현을 익힙니다.",
    grammarTopicId: "say-tell",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:say-tell"], sentence: "She ___ me that she was moving to Busan.",
        answers: ["told"], traps: { said: "me(사람)가 바로 뒤에 있으므로 told.", says: "사람이 바로 오면 tell." },
        feedback: fb("tell + 사람 + that.", "She told me that …", "said me ✗.", "He told us the news.", "그는 우리에게 소식을 전했다."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:say-tell"], prompt: "Which sentence is correct?",
        options: [
          { text: "He said me to wait.", why: "명령 전달은 tell + 사람 + to." },
          { text: "He told to wait.", why: "tell 뒤에는 사람이 필요합니다." },
          { text: "He told me to wait.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("tell + 사람 + to.", "He told me to wait.", "부정: told me not to.", "She told me not to worry.", "그녀는 걱정하지 말라고 했다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:say-tell"], sentence: "Don't say lies to your parents.",
        answers: ["Don't tell lies to your parents", "Don't lie to your parents", "Don't tell your parents lies"],
        feedback: fb("tell a lie / tell lies.", "Don't tell lies.", "tell the truth도 함께.", "Always tell the truth.", "항상 진실을 말해."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:say-tell"], sentence: "She told that she was too busy.",
        answers: ["She said that she was too busy", "She said she was too busy", "She told me that she was too busy", "She told me she was too busy"],
        feedback: fb("사람이 없으면 said.", "She said (that) she was too busy.", "told 뒤에는 사람.", "He said he was sorry.", "그는 미안하다고 했다."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:say-tell"], prompt: "Choose the correct pair: 'He ___ goodbye and ___ us a funny story.'",
        options: [
          { text: "said / told", why: "정답. say goodbye, tell a story." },
          { text: "told / said", why: "goodbye처럼 말의 내용 앞에는 said, us처럼 듣는 사람 앞에는 told입니다. 둘을 바꿔 썼습니다." },
          { text: "said / said", why: "story는 tell과 짝입니다." },
        ],
        answer: 0,
        feedback: fb("say goodbye / tell a story.", "He said goodbye and told us a story.", "고정 표현은 통째로.", "Say thank you.", "고맙다고 해."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:say-tell"], ko: "의사가 나에게 좀 쉬라고 했다.",
        words: ["The", "doctor", "told", "me", "to", "get", "some", "rest"], answers: ["The doctor told me to get some rest"],
        feedback: fb("told + 사람 + to부정사.", "The doctor told me to get some rest.", "get some rest = 좀 쉬다.", "She told me to drink water.", "그녀가 물을 마시라고 했다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:say-tell"], source: "표지판에 뭐라고 쓰여 있어?",
        answers: ["What does the sign say", "What does that sign say", "What does the sign read"],
        feedback: fb("say = ~라고 쓰여 있다.", "What does the sign say?", "write를 쓰지 않습니다.", "The message says he's coming.", "메시지에 그가 온다고 쓰여 있어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: an interview summary", titleKo: "읽기: 인터뷰 요약",
    objective: "셰프 인터뷰를 간접화법으로 요약한 기사를 읽고, 전달 동사와 시제 변화를 통해 원래 한 말을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:reported-statements"], passage: INTERVIEW, question: "What did Park's parents want her to be?",
        options: [
          { text: "A chef", why: "그것은 박지우가 원한 것입니다." },
          { text: "A lawyer", why: "정답: 'her parents had wanted her to become a lawyer.'" },
          { text: "A reporter", why: "기자(reporter)는 인터뷰한 사람입니다. 부모가 바란 것은 wanted her to become a lawyer입니다." },
        ],
        answer: 1,
        feedback: fb("had wanted = 과거완료 (간접화법의 시제 후퇴).", "her parents had wanted her to become a lawyer", "want + 사람 + to.", "My parents wanted me to be a doctor.", "부모님은 내가 의사가 되길 원하셨다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:admit"], passage: INTERVIEW, question: "What did Park admit?",
        options: [
          { text: "She had studied law for two years.", why: "정답: 'She admitted that she had studied law for two years.'" },
          { text: "She didn't like cooking.", why: "had always wanted to cook이므로 요리를 늘 하고 싶어 했습니다. admitted 뒤의 법학 공부가 답입니다." },
          { text: "She wanted to move to Seoul.", why: "서울로 가지 않겠다고 했습니다." },
        ],
        answer: 0,
        feedback: fb("admit = 인정하다, 털어놓다.", "She admitted that she had studied law", "말하기 어려운 사실에 씁니다.", "He admitted he was nervous.", "그는 긴장했다고 털어놨다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:reported-questions"], passage: INTERVIEW, question: "What was the reporter's original question about Seoul?",
        options: [
          { text: "\"Are you planning to open a restaurant in Seoul?\"", why: "정답: 'We asked if she was planning to open a restaurant in Seoul.'" },
          { text: "\"Why did you leave Seoul?\"", why: "서울을 떠났다는 말은 없습니다. was planning to open을 직접 의문문으로 되돌리면 답이 됩니다." },
          { text: "\"Do you live in Seoul?\"", why: "서울에 사는지는 묻지 않았습니다. We asked if 뒤의 planning to open a restaurant를 보세요." },
        ],
        answer: 0,
        feedback: fb("asked if + was planning ← Are you planning?", "asked if she was planning", "if = Yes/No 질문.", "They asked if I was ready.", "그들은 내가 준비됐는지 물었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:announce"], passage: INTERVIEW, question: "What did Park announce?",
        options: [
          { text: "She would open a new restaurant.", why: "서울 개점 계획은 없다고 했습니다." },
          { text: "She would publish a cookbook next spring.", why: "정답: 'she announced that she would publish a cookbook next spring.'" },
          { text: "She would leave Jeonju.", why: "절대 떠나지 않겠다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("would publish ← will publish.", "she announced that she would publish a cookbook", "announce = 공식적으로 알리다.", "He announced that he would retire.", "그는 은퇴하겠다고 발표했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:say-tell"], passage: INTERVIEW, question: "What advice did Park give young cooks?",
        options: [
          { text: "To study law first", why: "법학은 자신의 과거 이야기입니다. She told them 뒤의 not to give up이 조언입니다." },
          { text: "Not to give up, and to taste everything", why: "정답: 'She told them not to give up, and to taste everything.'" },
          { text: "To move to Seoul", why: "서울로 가라는 말은 없습니다. 자신도 전주를 떠나지 않겠다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("told + 사람 + (not) to.", "She told them not to give up", "명령·조언 전달.", "He told us to practise more.", "그는 우리에게 더 연습하라고 했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:reported-statements"], source: "She told us that she loved Jeonju.",
        answers: ["그녀는 우리에게 전주를 사랑한다고 말했다", "그녀는 우리에게 전주를 아주 좋아한다고 말했다", "그녀는 전주를 사랑한다고 우리에게 말했다", "그녀는 우리에게 전주를 사랑한다고 했다", "그녀는 우리에게 전주가 정말 좋다고 말했다", "그녀는 우리에게 전주를 좋아한다고 했다"],
        feedback: fb("영어는 loved(과거)지만 한국어는 '사랑한다고'.", "told us that she loved Jeonju", "시제 후퇴는 영어만의 규칙.", "He told me he lived in Daegu.", "그는 대구에 산다고 나에게 말했다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: voicemail messages", titleKo: "듣기: 음성 메시지",
    objective: "여러 사람이 남긴 음성 메시지를 듣고 핵심 내용과 부탁을 파악한 뒤, 간접화법으로 전달합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:reported-statements"],
        audio: "Hi, it's Sora. I'm sorry, but I can't make it to dinner tonight.",
        answers: ["Hi, it's Sora. I'm sorry, but I can't make it to dinner tonight", "Hi it's Sora. I'm sorry but I can't make it to dinner tonight", "Hi, it's Sora. I'm sorry, but I can't make it to dinner tonight."],
        feedback: fb("can't make it = 못 가다 (약속).", "I can't make it to dinner tonight", "전달: She said she couldn't make it.", "I can't make it on Friday.", "금요일엔 못 가."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:reported-statements"],
        audio: "Hi, it's Sora. I'm sorry, but I can't make it to dinner tonight.", options: ["Sora said she couldn't come to dinner.", "Sora said she would be late for dinner.", "Sora asked where the dinner was."], answers: ["Sora said she couldn't come to dinner."],
        feedback: fb("can't → couldn't (전달).", "Sora said she couldn't come to dinner.", "대명사 I → she.", "He said he couldn't come.", "그는 못 온다고 했어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:say-tell"],
        audio: "This is Dr. Han's office. Please call us back to change your appointment.", options: ["The office asked me to call them back.", "The office said my appointment was cancelled.", "The office told me to come today."], answers: ["The office asked me to call them back."],
        feedback: fb("부탁 전달 = asked / told + 사람 + to.", "They asked me to call them back.", "call back = 다시 전화하다.", "She asked me to call her back.", "그녀가 다시 전화해 달라고 했어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:reported-questions"],
        audio: "Hey, it's Dad. Do you want me to pick you up from the station?",
        answers: ["Hey, it's Dad. Do you want me to pick you up from the station", "Hey it's Dad. Do you want me to pick you up from the station", "Hey, it's Dad. Do you want me to pick you up from the station?"],
        feedback: fb("pick someone up = 데리러 가다.", "Do you want me to pick you up?", "전달: Dad asked if I wanted him to pick me up.", "Can you pick me up?", "나 데리러 올 수 있어?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:reported-questions"],
        audio: "Hey, it's Dad. Do you want me to pick you up from the station?", options: ["Dad asked if I wanted him to pick me up.", "Dad asked where the station was.", "Dad said he was at the station."], answers: ["Dad asked if I wanted him to pick me up."],
        feedback: fb("Yes/No 질문 → asked if + 평서문 어순.", "Dad asked if I wanted him to pick me up.", "do you 삭제, want → wanted.", "She asked if I needed help.", "그녀는 내가 도움이 필요한지 물었다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reported-statements", "grammar:reported-questions"],
        target: "Your flatmate wasn't home. Tell them about two of today's messages.", promptKo: "들은 메시지 두 개를 said / told me / asked (if)로 룸메이트에게 전달하세요.",
        requirements: [
          { pattern: "\\b(said|told|asked)\\b", label: "전달 동사" },
          { pattern: "\\b(said|told|asked)\\b[\\s\\S]*\\b(said|told|asked)\\b", label: "메시지 두 개" },
        ],
        feedback: fb("said + 과거 / asked if + 평서문.", "Sora said she couldn't come to dinner, and your dad asked if you wanted him to pick you up.", "대명사를 듣는 사람 입장으로.", "Mina called and said she'd call back.", "미나가 전화해서 다시 걸겠다고 했어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: report a conversation", titleKo: "쓰기: 대화 전달",
    objective: "최근에 나눈 대화를 간접화법(said, told, asked if, asked me to)으로 전하는 글을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:reported-questions"], prompt: "Which reported question is correct?",
        options: [
          { text: "She asked me what was my name.", why: "평서문 어순이 필요합니다: what my name was." },
          { text: "She asked me what my name was.", why: "정답." },
          { text: "She asked me what is my name?", why: "어순, 시제, 물음표 모두 틀렸습니다." },
        ],
        answer: 1,
        feedback: fb("의문사 + 주어 + 동사.", "She asked me what my name was.", "물음표 없음.", "He asked where the toilet was.", "그는 화장실이 어디 있는지 물었다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:say-tell"], sentence: "My teacher said me that my essay was excellent.",
        answers: ["My teacher told me that my essay was excellent", "My teacher told me my essay was excellent", "My teacher said that my essay was excellent", "My teacher said my essay was excellent"],
        feedback: fb("said me ✗ → told me.", "My teacher told me that …", "사람이 오면 tell.", "She told me I did well.", "그녀는 내가 잘했다고 했다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:reported-statements", "grammar:reported-questions", "grammar:say-tell"],
        prompt: "Write about a conversation you had recently with a friend, family member or colleague (7–9 sentences).",
        promptKo: "최근 누군가와 나눈 대화를 7~9문장으로 전하세요. said (that) 한 번 이상, told me 한 번 이상, asked if / asked + 의문사 한 번, told / asked me to 한 번을 넣고, 시제를 과거로 바꾸세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\bsaid\\b", label: "said" },
          { pattern: "\\btold (me|us|him|her|them)\\b", label: "told + 사람" },
          { pattern: "\\basked (me |us |him |her |them |)(if|whether|what|where|when|why|how|who)\\b", label: "asked if / asked + 의문사" },
          { pattern: "\\b(told|asked) (me|us|him|her|them) (not )?to \\w+", label: "told / asked + 사람 + to" },
        ],
        sample: "Yesterday I had lunch with my old university friend, Hana. She said that she had just come back from a month in Vietnam. She told me that the food was amazing and that she had gained three kilos! Then she asked me if I was still working at the same company. I said I was, but I admitted that I was thinking about changing jobs. Hana asked me why I wanted to leave. I explained that I didn't have enough time for my hobbies. She told me not to quit before I found a new job. Finally, she asked me to visit her in Busan next month, and I promised that I would.",
        feedback: fb("said / told / asked if / told me to를 골고루, 시제는 과거로.", "She said … She told me … She asked me if … She told me not to …", "대명사와 시간 표현도 확인하세요.", "He asked me when I was free.", "그는 내가 언제 시간이 되는지 물었다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Reported questions", titleKo: "간접화법 의문문",
    objective: "질문을 asked + 의문사 / if + 평서문 어순으로 전달하고, do / did를 없애며 시제를 한 단계 과거로 바꿉니다.",
    grammarTopicId: "reported-questions",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:reported-questions"], prompt: "\"Where do you work?\" → He asked me ___.",
        options: [
          { text: "where did I work", why: "질문 어순과 did를 없애야 합니다." },
          { text: "where I worked", why: "정답. 평서문 어순 + 시제 후퇴." },
          { text: "where do I work", why: "간접의문문은 의문문 순서를 쓰지 않습니다. do를 빼고 주어 + 동사(과거)인 where I worked로 씁니다." },
        ],
        answer: 1,
        feedback: fb("asked + 의문사 + 주어 + 동사.", "He asked me where I worked.", "do 삭제, work → worked.", "She asked what I did.", "그녀는 내가 무슨 일을 하는지 물었다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:reported-questions"], sentence: "\"Are you free tonight?\" → She asked ___ I was free that night.",
        answers: ["if", "whether"], traps: { that: "Yes/No 질문은 if / whether.", are: "평서문 어순이 필요합니다." },
        feedback: fb("Yes/No 질문 → if / whether.", "She asked if I was free.", "tonight → that night.", "He asked if I was OK.", "그는 내가 괜찮은지 물었다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:reported-questions"], sentence: "The teacher asked why was I late.",
        answers: ["The teacher asked why I was late", "The teacher asked me why I was late"],
        feedback: fb("평서문 어순: I was.", "asked why I was late", "의문문 어순 ✗.", "She asked why I was crying.", "그녀는 내가 왜 우는지 물었다."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:reported-questions"], sentence: "He asked me did I like Korean food.",
        answers: ["He asked me if I liked Korean food", "He asked me whether I liked Korean food", "He asked if I liked Korean food"],
        feedback: fb("did 삭제 + if + 평서문.", "He asked me if I liked Korean food.", "Yes/No 질문은 if.", "She asked if I spoke Korean.", "그녀는 내가 한국어를 하는지 물었다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:reported-questions"], instruction: "Report the question. Start with 'She asked me'.", source: "\"What did you buy?\"",
        answers: ["She asked me what I had bought", "She asked me what I bought"],
        feedback: fb("did 삭제, 과거 → 과거완료.", "She asked me what I had bought.", "구어에서는 bought도 허용.", "He asked what I had eaten.", "그는 내가 뭘 먹었는지 물었다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:reported-questions"], ko: "선생님은 내가 왜 늦었는지 알고 싶어 하셨다.",
        words: ["The", "teacher", "wanted", "to", "know", "why", "I", "was", "late"], answers: ["The teacher wanted to know why I was late"],
        feedback: fb("wanted to know + 의문사 + 주어 + 동사.", "wanted to know why I was late", "asked 대신 쓸 수 있습니다.", "I wondered why she was sad.", "그녀가 왜 슬픈지 궁금했다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:reported-questions"], source: "그는 나에게 운전할 수 있는지 물었다.",
        answers: ["He asked me if I could drive", "He asked me whether I could drive", "He asked if I could drive", "He asked whether I could drive"],
        feedback: fb("can → could, if + 평서문.", "He asked me if I could drive.", "물음표 없음.", "She asked if I could swim.", "그녀는 내가 수영할 수 있는지 물었다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 9 exam", titleKo: "9단원 시험",
    objective: "B1 9단원의 전달 동사·소식 어휘, 간접화법 평서문, say와 tell, 간접화법 의문문, 전달 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:reported-statements"], sentence: "\"I've finished my homework.\" → He said he ___ finished his homework.",
        answers: ["had"], traps: { has: "현재완료 → 과거완료.", have: "주어 he + 과거완료 had." },
        feedback: fb("have / has → had.", "He said he had finished.", "현재완료 → 과거완료.", "She said she had eaten.", "그녀는 먹었다고 했다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:say-tell"], prompt: "My boss ___ us not to be late again.",
        options: [
          { text: "said", why: "사람(us) + to부정사 앞에는 told." },
          { text: "told", why: "정답." },
          { text: "spoke", why: "speak는 이 구조를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("tell + 사람 + not to.", "told us not to be late", "said us ✗.", "She told me not to tell anyone.", "그녀는 아무한테도 말하지 말라고 했다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:reported-questions"], sentence: "She asked me where was the post office.",
        answers: ["She asked me where the post office was"],
        feedback: fb("평서문 어순: the post office was.", "where the post office was", "주어가 길어도 동사는 뒤로.", "He asked where the bank was.", "그는 은행이 어디 있는지 물었다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:deny"], sentence: "He ___ that he had taken the last piece of cake, but there was cream on his face!",
        answers: ["denied"], traps: { admitted: "but 뒤의 증거와 대비되므로 '부인했다'.", deny: "과거 이야기." },
        feedback: fb("deny = 부인하다 ↔ admit.", "He denied that he had taken …", "deny + -ing / that절.", "She denied breaking it.", "그녀는 그걸 깨뜨린 것을 부인했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:apparently"], prompt: "'Apparently, the shop is closing.' The speaker …",
        options: [
          { text: "saw the shop close.", why: "직접 본 것이 아닙니다." },
          { text: "heard this from someone.", why: "정답. apparently = 들은 바로는." },
          { text: "is sure it's not true.", why: "apparently는 '듣자 하니'입니다. 사실이 아니라고 확신한다는 뜻은 없습니다." },
        ],
        answer: 1,
        feedback: fb("apparently = (들은 바로는) ~라던데.", "Apparently, the shop is closing.", "소문 전달의 신호.", "Apparently, he's moving abroad.", "그가 해외로 이사 간대."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:say-tell"], instruction: "Report the request. Start with 'She asked me'.", source: "\"Can you close the window, please?\"",
        answers: ["She asked me to close the window"],
        feedback: fb("부탁 = asked + 사람 + to.", "She asked me to close the window.", "if가 아니라 to (부탁이므로).", "He asked me to wait.", "그는 나에게 기다려 달라고 했다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:reported-intonation"],
        audio: "He asked if I was ready.", options: ["He asked if I was ready.", "He asked, \"Are you ready?\""], answers: ["He asked if I was ready."],
        feedback: fb("if와 평서문 억양 ↘.", "he ASKED if i was READy ↘", "직접 질문은 ↗.", "She asked if I was hungry.", "그녀는 내가 배고픈지 물었다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: INTERVIEW, question: "What made Park's food special, according to her?",
        options: [
          { text: "Her law studies", why: "법학은 요리사가 되기 전의 일입니다. 음식을 특별하게 한 것은 it was her grandmother's recipes입니다." },
          { text: "Her grandmother's recipes", why: "정답: 'she said it was her grandmother's recipes.'" },
          { text: "Ingredients from Seoul", why: "서울 재료는 나오지 않습니다. what made her food special의 답은 할머니의 요리법입니다." },
        ],
        answer: 1,
        feedback: fb("said it was ← \"It's …\"", "she said it was her grandmother's recipes", "is → was.", "He said it was his mum's idea.", "그는 그게 엄마의 아이디어였다고 했다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:reported-intonation", "speaking"],
        target: "She told me she'd call, and asked if I was free.",
        feedback: fb("told me [톨미], she'd [쉬드], 끝은 내림.", "she TOLD me she'd CALL, and ASKED if i was FREE ↘", "전달 문장은 평서문 억양.", "He said he'd come.", "그는 오겠다고 했다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:reported-statements", "grammar:say-tell"], source: "그는 나에게 일을 그만뒀다고 말했다.",
        answers: ["He told me he had quit his job", "He told me that he had quit his job", "He told me he quit his job", "He told me that he quit his job", "He told me he had left his job", "He told me that he had left his job", "He said he had quit his job"],
        feedback: fb("told me + 과거완료.", "He told me (that) he had quit his job.", "quit - quit - quit.", "She told me she had moved.", "그녀는 이사했다고 했다."),
      },
    ],
  },
];
