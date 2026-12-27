import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u10";

const LOTTERY =
  "Lottery winners: happier or not?\nMost of us have dreamed about it. If I won the lottery, I would quit my job, buy a big house and travel the world. But would we really be happier?\nResearch from several countries gives a surprising answer. Many winners say they feel happier for the first year, but after that, their happiness returns to the same level as before. Some even become less happy. They lose old friends, argue with family members about money, or feel that their life has no purpose without work.\nTake the case of a British man who won £10 million in 2002. He spent the money on luxury cars and expensive parties, and within ten years he had nothing left. \"If I could go back,\" he said in an interview, \"I would keep my job and invest the money carefully.\"\nOther winners are much wiser. A nurse from Canada kept working at her hospital and donated half of her prize to charity. \"If I stopped working, I would miss my patients,\" she explained.\nSo what would you do? Experts say the answer is simple: if you were happy before, you would probably be happy after, too.";

export const b1Unit10: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Dreams and wishes", titleKo: "꿈과 소망 어휘",
    objective: "꿈과 상상을 이야기할 때 쓰는 단어(lottery, fortune, luxury, millionaire, donate, charity)를 익힙니다.",
    vocabIds: ["lottery", "fortune", "luxury", "millionaire", "donate", "charity"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:lottery"], prompt: "If I ___ the lottery, I'd buy a house by the sea.",
        options: [
          { text: "won", why: "정답. win the lottery (2차 조건문이므로 과거형)." },
          { text: "got", why: "get the lottery는 쓰지 않습니다." },
          { text: "earned", why: "earn은 일해서 버는 것입니다." },
        ],
        answer: 0,
        feedback: fb("win the lottery = 복권에 당첨되다.", "If I won the lottery …", "win - won - won.", "She won the lottery last year.", "그녀는 작년에 복권에 당첨됐다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:fortune"], sentence: "That designer bag must cost a ___!",
        answers: ["fortune", "lot"], traps: { fortunate: "명사가 필요합니다.", luxury: "cost a luxury ✗. cost a fortune." },
        feedback: fb("cost a fortune = 엄청 비싸다.", "must cost a fortune", "make a fortune = 큰돈을 벌다.", "He made a fortune in IT.", "그는 IT로 큰돈을 벌었다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:donate"], sentence: "I'm going to ___ my old clothes to a charity shop.",
        answers: ["donate", "give"], traps: { donation: "be going to 뒤에는 동사원형.", denote: "철자 주의: donate." },
        feedback: fb("donate + 물건 + to + 단체.", "donate my old clothes to …", "donation = 기부.", "He donated blood.", "그는 헌혈했다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:charity"], sentence: "She gives a lot of money for the charity.",
        answers: ["She gives a lot of money to charity", "She gives a lot of money to a charity", "She gives a lot of money to the charity"],
        feedback: fb("give to charity = 자선 단체에 기부하다.", "gives money to charity", "for charity = 자선 목적으로 (행사).", "They ran for charity.", "그들은 자선을 위해 달렸다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:luxury"], prompt: "Which is an example of a luxury?",
        options: [
          { text: "Drinking water", why: "필수품(necessity)입니다." },
          { text: "A private jet", why: "정답. 꼭 필요하지 않은 호화로운 것." },
          { text: "A winter coat", why: "추운 나라에서는 필수품입니다." },
        ],
        answer: 1,
        feedback: fb("luxury ↔ necessity.", "A private jet is a luxury.", "luxurious = 호화로운.", "We can't afford luxuries.", "우리는 사치를 부릴 여유가 없다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:millionaire"], ko: "그는 서른 살에 백만장자가 되었다.",
        words: ["He", "became", "a", "millionaire", "at", "thirty"], answers: ["He became a millionaire at thirty"],
        feedback: fb("become a millionaire.", "became a millionaire at thirty", "at + 나이.", "She retired at fifty.", "그녀는 쉰 살에 은퇴했다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:millionaire", "vocab:donate"], source: "내가 백만장자라면 돈의 절반을 기부할 텐데.",
        answers: ["If I were a millionaire, I would donate half of my money", "If I were a millionaire, I'd donate half of my money", "If I was a millionaire, I would donate half of my money", "If I were a millionaire, I would donate half my money", "If I were a millionaire, I'd donate half my money", "If I were a millionaire I would donate half of my money", "If I were a millionaire, I would give away half of my money"],
        feedback: fb("If I were + 명사, I would + 동사원형.", "If I were a millionaire, I'd donate half of my money.", "half of my money = half my money.", "If I were rich, I'd help people.", "내가 부자라면 사람들을 도울 텐데."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Second conditional", titleKo: "2차 조건문",
    objective: "If + 과거시제, would + 동사원형으로 현재·미래의 비현실적인 상황을 상상하고, could / might로 뉘앙스를 바꿉니다.",
    grammarTopicId: "second-conditional",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:second-conditional"], sentence: "If I ___ (have) more free time, I would learn to surf.",
        answers: ["had"], traps: { have: "2차 조건문의 if절은 과거시제.", "would have": "if절에 would ✗." },
        feedback: fb("If + 과거시제.", "If I had more free time, …", "과거형 = 현실과의 거리.", "If I had a dog, I'd walk it daily.", "개가 있다면 매일 산책시킬 텐데."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:second-conditional"], prompt: "If she lived closer, we ___ each other more often.",
        options: [
          { text: "will see", why: "2차 조건문의 결과절은 would." },
          { text: "would see", why: "정답." },
          { text: "saw", why: "결과절에는 would가 필요합니다." },
        ],
        answer: 1,
        feedback: fb("결과절 = would + 동사원형.", "we would see each other more often", "if절 과거 ↔ 결과절 would.", "If it were cheaper, I'd buy it.", "더 싸다면 살 텐데."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:second-conditional"], sentence: "If I would know the answer, I would tell you.",
        answers: ["If I knew the answer, I would tell you", "If I knew the answer, I'd tell you", "If I knew the answer I would tell you"],
        feedback: fb("if절에 would ✗.", "If I knew the answer, …", "know → knew.", "If I knew her number, I'd call her.", "그녀 번호를 알면 전화할 텐데."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:second-conditional"], sentence: "I would buy a house in Jeju, if I had enough money.",
        answers: ["I would buy a house in Jeju if I had enough money", "I'd buy a house in Jeju if I had enough money"],
        feedback: fb("if절이 뒤에 오면 쉼표 없음.", "I would buy a house in Jeju if I had enough money.", "앞에 오면 쉼표.", "I'd help if I could.", "할 수 있다면 도울 텐데."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:second-conditional"], instruction: "Write a second conditional sentence.", source: "I don't have a car, so I can't drive you home.",
        answers: ["If I had a car, I could drive you home", "If I had a car, I would drive you home", "If I had a car, I'd drive you home", "If I had a car I could drive you home"],
        feedback: fb("현실 반대 → If + 과거, could / would.", "If I had a car, I could drive you home.", "could = 할 수 있을 텐데.", "If I had time, I could help.", "시간이 있으면 도울 수 있을 텐데."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:second-conditional"], ko: "유령을 본다면 어떻게 할 거야?",
        words: ["What", "would", "you", "do", "if", "you", "saw", "a", "ghost"], answers: ["What would you do if you saw a ghost"],
        feedback: fb("가상 질문 = What would you do if + 과거?", "What would you do if you saw a ghost?", "would you = [우쥬].", "Where would you go if you could fly?", "날 수 있다면 어디 갈래?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:second-conditional"], source: "시간이 더 있다면 기타를 배울 텐데.",
        answers: ["If I had more time, I would learn the guitar", "If I had more time, I'd learn the guitar", "If I had more time, I would learn to play the guitar", "If I had more time, I'd learn to play the guitar", "If I had more time, I would learn guitar", "If I had more time, I'd learn guitar", "I would learn the guitar if I had more time", "I'd learn to play the guitar if I had more time"],
        feedback: fb("If + had, would + 동사원형.", "If I had more time, I'd learn the guitar.", "learn to play = 연주하는 법을 배우다.", "If I had more money, I'd travel.", "돈이 더 있으면 여행할 텐데."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: I'd", titleKo: "발음: I'd [아이드]",
    objective: "I'd, you'd, wouldn't를 자연스러운 축약형으로 말하고, 빠른 말속의 짧은 /d/를 듣고 2차 조건문을 알아차립니다.",
    pronunciationId: "id-contractions",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:id-contractions"], prompt: "How is 'would' pronounced?",
        options: [
          { text: "/wɔːld/ [월드]", why: "l은 소리 나지 않습니다. world와 다릅니다." },
          { text: "/wʊd/ [우드]", why: "정답." },
          { text: "/wuːld/ [울드]", why: "l이 묵음이고 모음도 짧습니다." },
        ],
        answer: 1,
        feedback: fb("would = /wʊd/, l 묵음.", "WOOD", "could, should도 l 묵음.", "I would go.", "나라면 갈 거야."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:id-contractions"], prompt: "'I'd gone' and 'I'd go' – what does I'd mean in each?",
        options: [
          { text: "I had gone / I would go", why: "정답. 과거분사 앞은 had, 동사원형 앞은 would." },
          { text: "I would gone / I had go", why: "문법적으로 맞지 않습니다." },
          { text: "Both mean I would.", why: "뒤의 동사 형태로 구별합니다." },
        ],
        answer: 0,
        feedback: fb("I'd + 원형 = would, I'd + p.p. = had.", "I'd go (would) / I'd gone (had)", "뒤의 동사를 보세요.", "I'd love that.", "그러면 정말 좋겠다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:id-contractions", "listening"],
        audio: "If I had more money, I'd travel to South America.",
        answers: ["If I had more money, I'd travel to South America.", "If I had more money, I'd travel to South America", "If I had more money, I would travel to South America", "If I had more money I'd travel to South America"],
        feedback: fb("I'd의 짧은 /d/ 뒤 travel.", "if i HAD more MONey ↗, I'd TRAvel to south aMERica ↘", "if절 끝을 살짝 올립니다.", "If I were rich, I'd retire.", "부자라면 은퇴할 텐데."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:id-contractions", "listening"],
        audio: "I'd ask her.", options: ["I'd ask her.", "I ask her."], answers: ["I'd ask her."],
        feedback: fb("I'd ask → [아이대스크]: /d/가 다음 모음과 이어집니다.", "I'D ASK her", "연음으로 /d/를 들으세요.", "I'd eat it.", "나라면 먹겠어."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:id-contractions", "speaking"],
        target: "What would you do if you were me?",
        feedback: fb("would you → [우쥬].", "WHAT would-ju DO if you were ME ↘", "의문사 질문은 끝을 내림.", "Where would you go?", "어디 갈래?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:id-contractions", "speaking"],
        target: "If I were you, I wouldn't worry about it.",
        feedback: fb("wouldn't [우든트], I'd 대신 I wouldn't.", "if i were YOU ↗, i WOULDn't WORry about it ↘", "부드러운 조언.", "I wouldn't do that.", "나라면 그거 안 해."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "What would you do?", titleKo: "말하기: 너라면 어떻게 할래?",
    objective: "가상의 상황 질문에 I would / I'd, I wouldn't, could로 대답하고 이유를 덧붙입니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:second-conditional"],
        target: "If I found a wallet in the street, I'd take it to the police.",
        feedback: fb("If + 과거, I'd + 동사원형.", "if i FOUND a WALlet in the STREET, i'd TAKE it to the poLICE", "find - found.", "If I saw an accident, I'd call 119.", "사고를 보면 119에 전화할 거야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:second-conditional"],
        target: "What would you do if you won the lottery?", promptKo: "복권에 당첨된다면 할 일 두 가지를 I'd / I would로 말하세요.",
        requirements: [
          { pattern: "\\b(I'd|I would) \\w+", label: "I'd / I would + 동사원형" },
          { pattern: "\\b(I'd|I would|would)\\b[\\s\\S]*\\b(and|also|then|'d|would)\\b", label: "두 가지 이상" },
        ],
        feedback: fb("I'd + 동사원형, and I'd …", "I'd buy my parents a house, and I'd travel around Europe.", "would를 반복하지 않고 'd로 축약.", "I'd quit my job and go to Spain.", "일 그만두고 스페인에 갈 거야."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:second-conditional"],
        target: "If you could live in any country, where would you live and why?", promptKo: "I'd live in …와 because로 살고 싶은 나라와 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(I'd|I would) live\\b", label: "I'd live in …" },
          { pattern: "\\b(because|as|since)\\b", label: "이유 (because)" },
        ],
        feedback: fb("I'd live in … because …", "I'd live in Canada because I love nature and the people are friendly.", "if절은 생략 가능.", "I'd live in Italy because of the food.", "음식 때문에 이탈리아에 살 거야."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:second-conditional"],
        target: "What wouldn't you do, even for a million dollars?", promptKo: "백만 달러를 줘도 하지 않을 일을 I wouldn't …로 말하세요.",
        requirements: [
          { pattern: "\\b(I wouldn't|I would not|I'd never|I would never)\\b", label: "I wouldn't / I'd never" },
        ],
        feedback: fb("부정 = I wouldn't / I'd never.", "I wouldn't eat a live octopus, even for a million dollars.", "even for = ~를 준다 해도.", "I'd never lie to my friends.", "친구에게는 절대 거짓말 안 할 거야."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:second-conditional"],
        target: "If you had one free day with no work and no responsibilities, how would you spend it?", promptKo: "If I had …로 시작해 그날 할 일을 would / could로 두 가지 이상 말하세요.",
        requirements: [
          { pattern: "\\bif I had\\b", label: "If I had …" },
          { pattern: "\\b(would|'d|could)\\b", label: "would / could" },
        ],
        feedback: fb("If I had …, I'd … and I could …", "If I had a free day, I'd sleep late and then I could go hiking with my dog.", "could = 할 수 있을 텐데.", "If I had a day off, I'd go to the beach.", "쉬는 날이 있으면 해변에 갈 거야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Money", titleKo: "돈 관련 어휘",
    objective: "돈 관리와 관련된 단어(savings, loan, debt, budget, invest, owe)를 익힙니다.",
    vocabIds: ["savings", "loan", "debt", "budget", "invest", "owe"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:owe"], prompt: "You paid for my lunch, so I ___ you 12,000 won.",
        options: [
          { text: "owe", why: "정답. 갚아야 할 돈이 있다." },
          { text: "lend", why: "lend는 빌려주는 것입니다." },
          { text: "borrow", why: "borrow는 빌리는 것입니다. 이미 빌린 결과는 owe." },
        ],
        answer: 0,
        feedback: fb("owe + 사람 + 돈.", "I owe you 12,000 won.", "I owe you one. = 신세 졌어.", "How much do I owe you?", "얼마 드리면 돼요?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:loan"], sentence: "They took out a ___ from the bank to buy their apartment.",
        answers: ["loan", "mortgage"], traps: { lend: "명사가 필요합니다.", debt: "take out a debt ✗. take out a loan." },
        feedback: fb("take out a loan = 대출받다.", "took out a loan", "mortgage = 주택 담보 대출.", "I'm paying back my student loan.", "학자금 대출을 갚는 중이다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:budget"], sentence: "We're on a tight ___, so let's cook at home.",
        answers: ["budget"], traps: { budge: "철자: budget.", money: "on a tight money ✗." },
        feedback: fb("on a tight budget = 예산이 빠듯한.", "on a tight budget", "over budget = 예산 초과.", "What's your budget?", "예산이 얼마예요?"),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:invest"], sentence: "My uncle invested to a small coffee company.",
        answers: ["My uncle invested in a small coffee company"],
        feedback: fb("invest in + 대상.", "invested in a small coffee company", "invest to ✗.", "Invest in yourself.", "자신에게 투자하라."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:debt"], prompt: "How do you pronounce 'debt'?",
        options: [
          { text: "[데브트]", why: "b는 소리 나지 않습니다." },
          { text: "[데트] /det/", why: "정답. b는 묵음." },
          { text: "[디브트]", why: "b는 소리 나지 않고 모음도 /e/ 하나입니다. '디브'가 아니라 /det/으로 읽습니다." },
        ],
        answer: 1,
        feedback: fb("debt /det/, b 묵음.", "in DET", "doubt도 b 묵음.", "He's in debt.", "그는 빚이 있다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:savings"], ko: "나는 여행에 모아 둔 돈을 다 썼다.",
        words: ["I", "spent", "all", "my", "savings", "on", "the", "trip"], answers: ["I spent all my savings on the trip"],
        feedback: fb("spend + 돈 + on + 대상.", "spent all my savings on the trip", "savings는 복수형.", "She spent her savings on a car.", "그녀는 모은 돈을 차에 썼다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:debt", "vocab:loan"], source: "그는 대출금을 갚느라 빚이 있다.",
        answers: ["He is in debt because he is paying back a loan", "He's in debt because he's paying back a loan", "He is in debt because of a loan", "He's in debt because of his loan", "He is in debt because he has to pay back a loan", "He's in debt because he has to pay back a loan", "He is in debt because he is paying off a loan", "He's in debt because he's paying off his loan"],
        feedback: fb("be in debt / pay back a loan.", "He's in debt because he's paying back a loan.", "pay off = 다 갚다.", "She paid off her loan.", "그녀는 대출을 다 갚았다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "If I were you", titleKo: "If I were you",
    objective: "If I were you, I'd / I wouldn't로 상대에게 공감하며 부드럽게 조언하고, 2차 조건문에서 were를 씁니다.",
    grammarTopicId: "if-i-were-you",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:if-i-were-you"], sentence: "If I ___ you, I'd apologize to her.",
        answers: ["were", "was"], traps: { am: "불가능한 가정은 과거형.", be: "If I were you." },
        feedback: fb("If I were you = 내가 너라면.", "If I were you, I'd apologize.", "were가 표준.", "If I were you, I'd rest.", "나라면 쉬겠어."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:if-i-were-you"], prompt: "Your friend wants to lend money to someone who never pays back. You say:",
        options: [
          { text: "If I were you, I'll lend it.", why: "If I were you 뒤에는 will이 아니라 would를 씁니다. 게다가 빌려주라는 조언이라 상황에도 맞지 않습니다." },
          { text: "If I were you, I wouldn't lend it.", why: "정답. 부드러운 부정 조언." },
          { text: "If I am you, I don't lend it.", why: "2차 조건문 형태가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("부정 조언 = I wouldn't.", "If I were you, I wouldn't lend it.", "Don't …보다 부드러움.", "I wouldn't trust him.", "나라면 그를 안 믿겠어."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:if-i-were-you"], sentence: "If I were you, I will talk to the teacher.",
        answers: ["If I were you, I would talk to the teacher", "If I were you, I'd talk to the teacher", "If I were you I would talk to the teacher"],
        feedback: fb("결과절 will → would.", "I would talk to the teacher", "짝: were + would.", "If I were you, I'd call him.", "나라면 그에게 전화하겠어."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:if-i-were-you"], sentence: "If I would be you, I'd see a doctor.",
        answers: ["If I were you, I'd see a doctor", "If I were you, I would see a doctor", "If I was you, I'd see a doctor"],
        feedback: fb("if절에 would ✗.", "If I were you, I'd see a doctor.", "고정 표현으로 외우기.", "I'd see a dentist if I were you.", "나라면 치과에 가겠어."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:if-i-were-you"], instruction: "Make this advice softer with 'If I were you'.", source: "You should take the job.",
        answers: ["If I were you, I'd take the job", "If I were you, I would take the job", "I'd take the job if I were you", "I would take the job if I were you"],
        feedback: fb("should → If I were you, I'd.", "If I were you, I'd take the job.", "공감하는 조언.", "If I were you, I'd wait.", "나라면 기다리겠어."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:if-i-were-you"], ko: "나라면 그거 걱정 안 할 거야.",
        words: ["I", "wouldn't", "worry", "about", "it", "if", "I", "were", "you"], answers: ["I wouldn't worry about it if I were you"],
        feedback: fb("if절을 뒤에 둔 조언.", "I wouldn't worry about it if I were you.", "쉼표 없음.", "I wouldn't go if I were you.", "나라면 안 가."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:if-i-were-you"], source: "네 입장이라면 나는 그 집을 사지 않을 거야.",
        answers: ["If I were in your shoes, I wouldn't buy that house", "If I were in your shoes, I wouldn't buy the house", "If I were you, I wouldn't buy that house", "If I were you, I wouldn't buy the house", "If I were in your position, I wouldn't buy that house", "If I were in your position, I wouldn't buy the house", "If I were in your shoes, I would not buy that house"],
        feedback: fb("in your shoes = 네 입장이라면.", "If I were in your shoes, I wouldn't buy that house.", "If I were you와 같은 뜻.", "If I were in your shoes, I'd say yes.", "네 입장이라면 승낙하겠어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: lottery winners", titleKo: "읽기: 복권 당첨자",
    objective: "복권 당첨자의 행복에 관한 기사를 읽고, 2차 조건문으로 표현된 상상과 실제 사례를 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:second-conditional"], passage: LOTTERY, question: "According to research, what happens to most winners' happiness?",
        options: [
          { text: "It stays high forever.", why: "첫해 이후 원래대로 돌아갑니다." },
          { text: "It goes up for about a year, then returns to the same level.", why: "정답: 'after that, their happiness returns to the same level as before.'" },
          { text: "It goes down immediately.", why: "처음엔 더 행복하다고 합니다." },
        ],
        answer: 1,
        feedback: fb("return to the same level = 원래 수준으로 돌아가다.", "returns to the same level as before", "the same … as.", "Prices returned to normal.", "물가가 정상으로 돌아왔다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: LOTTERY, question: "Which is NOT mentioned as a problem for some winners?",
        options: [
          { text: "Losing old friends", why: "They lose old friends로 본문에 나온 문제입니다. NOT mentioned는 나오지 않은 것을 고르라는 뜻입니다." },
          { text: "Arguing with family about money", why: "argue with family members about money로 본문에 나온 문제입니다. 나오지 않은 것을 골라야 합니다." },
          { text: "Getting sick", why: "정답. 본문에 없습니다." },
        ],
        answer: 2,
        feedback: fb("NOT 문제: 본문에 없는 것을 찾기.", "lose old friends, argue with family, feel no purpose", "하나씩 대조하세요.", "He lost touch with his friends.", "그는 친구들과 연락이 끊겼다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:luxury"], passage: LOTTERY, question: "What did the British man spend his money on?",
        options: [
          { text: "A hospital", why: "병원은 캐나다 간호사 이야기에 나옵니다. 영국 남자는 고급 차와 파티에 돈을 썼습니다." },
          { text: "Luxury cars and expensive parties", why: "정답." },
          { text: "Investments", why: "그는 투자했어야 했다고 후회합니다." },
        ],
        answer: 1,
        feedback: fb("spend money on + 대상.", "spent the money on luxury cars", "luxury = 사치품.", "She spent it on clothes.", "그녀는 그 돈을 옷에 썼다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:second-conditional"], passage: LOTTERY, question: "'If I could go back, I would keep my job.' This means he …",
        options: [
          { text: "kept his job.", why: "그는 일을 그만두었습니다. 현실과 반대인 상상입니다." },
          { text: "regrets leaving his job.", why: "정답. 2차 조건문으로 현실과 다른 상상을 표현." },
          { text: "is going back to his job tomorrow.", why: "실제 계획이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("If I could go back = 되돌아갈 수 있다면 (불가능).", "If I could go back, I would keep my job.", "현실과 반대 = 후회.", "If I could change one thing, I'd study more.", "하나를 바꿀 수 있다면 공부를 더 할 텐데."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:donate"], passage: LOTTERY, question: "What did the Canadian nurse do?",
        options: [
          { text: "She quit her job and travelled.", why: "그녀는 계속 일했습니다." },
          { text: "She kept working and donated half the money.", why: "정답." },
          { text: "She bought a hospital.", why: "병원을 산 것이 아니라 병원에서 계속 일했고, 상금의 절반을 기부했습니다." },
        ],
        answer: 1,
        feedback: fb("donate + 돈 + to charity.", "donated half of her prize to charity", "keep -ing = 계속 ~하다.", "He kept working after he retired.", "그는 은퇴 후에도 계속 일했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:second-conditional"], source: "If I stopped working, I would miss my patients.",
        answers: ["내가 일을 그만두면 환자들이 그리울 것이다", "일을 그만둔다면 환자들이 그리울 거예요", "내가 일을 그만둔다면 환자들이 보고 싶을 것이다", "일을 그만두면 환자들이 그리울 거예요", "일을 그만둔다면 환자들이 그리울 것이다", "내가 일을 그만둔다면 환자들이 그리울 거야", "일을 그만두면 내 환자들이 보고 싶을 거예요"],
        feedback: fb("2차 조건문 = ~한다면 ~할 텐데.", "If I stopped working, I would miss …", "stop + -ing = 그만두다.", "If I moved away, I'd miss my friends.", "이사 간다면 친구들이 그리울 거야."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: moral dilemmas", titleKo: "듣기: 도덕적 딜레마",
    objective: "도덕적 딜레마에 대한 두 사람의 대화를 듣고 각자 무엇을 하겠다고 하는지, 이유는 무엇인지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:second-conditional"],
        audio: "What would you do if a shop gave you too much change?",
        answers: ["What would you do if a shop gave you too much change", "What would you do if a shop gave you too much change?"],
        feedback: fb("가상 질문 = What would you do if + 과거?", "What would you do if a shop gave you too much change?", "change = 거스름돈.", "What would you do if you lost your phone?", "폰을 잃어버리면 어떻게 할 거야?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:second-conditional"],
        audio: "Honestly, if it was a big supermarket, I'd probably keep it. But if it was a small family shop, I'd give it back.", options: ["His answer depends on the type of shop.", "He would always keep the money.", "He would always give it back."], answers: ["His answer depends on the type of shop."],
        feedback: fb("두 개의 2차 조건문으로 대비.", "if it was a big supermarket … but if it was a small family shop …", "depend on = ~에 따라 다르다.", "It depends on the price.", "가격에 따라 달라."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:if-i-were-you"],
        audio: "Really? If I were you, I'd give it back anyway. It's not your money.", options: ["She thinks he should always return it.", "She agrees with him completely.", "She would keep the money too."], answers: ["She thinks he should always return it."],
        feedback: fb("If I were you, I'd … = 조언.", "If I were you, I'd give it back anyway.", "anyway = 어쨌든.", "If I were you, I'd tell the truth.", "나라면 사실대로 말하겠어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:second-conditional"],
        audio: "OK, what if you saw your best friend's partner on a date with someone else?",
        answers: ["OK, what if you saw your best friend's partner on a date with someone else", "OK what if you saw your best friend's partner on a date with someone else", "Okay, what if you saw your best friend's partner on a date with someone else"],
        feedback: fb("What if + 과거 = ~라면 어떡할래?", "what if you saw …", "What would you do if의 줄임.", "What if it rained?", "비가 오면 어떡하지?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:second-conditional"],
        audio: "That's hard. I wouldn't tell my friend straight away. I'd talk to the partner first.", options: ["He would speak to the partner before telling his friend.", "He would tell his friend immediately.", "He would do nothing."], answers: ["He would speak to the partner before telling his friend."],
        feedback: fb("I wouldn't … I'd … = 하지 않을 일과 할 일.", "I wouldn't tell my friend straight away. I'd talk to the partner first.", "straight away = 즉시.", "I'd ask him first.", "나라면 그에게 먼저 물어볼 거야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:second-conditional"],
        target: "Now you answer: what would you do if you saw your best friend's partner on a date with someone else?", promptKo: "같은 상황에서 내가 할 일과 하지 않을 일을 I'd / I wouldn't로 말하고, 이유(because)를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(I'd|I would)\\b", label: "I'd / I would" },
          { pattern: "\\b(I wouldn't|I would not|I'd never)\\b", label: "I wouldn't" },
          { pattern: "\\b(because|as|since|so)\\b", label: "이유" },
        ],
        feedback: fb("I'd … / I wouldn't … because …", "I'd tell my friend, because I wouldn't want to keep a secret from her.", "이유로 의견을 뒷받침하세요.", "I wouldn't say anything because I might be wrong.", "틀릴 수도 있으니까 아무 말도 안 할 거야."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: if I could change one thing", titleKo: "쓰기: 하나를 바꿀 수 있다면",
    objective: "세상이나 내 삶에서 하나를 바꿀 수 있다면 무엇을 바꿀지, 그 결과가 어떨지 2차 조건문으로 논리적인 글을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:second-conditional"], prompt: "Which is the best opening sentence?",
        options: [
          { text: "If I can change one thing, I will change the school system.", why: "현실과 반대되는 상상이므로 2차 조건문이 자연스럽습니다." },
          { text: "If I could change one thing about my country, I would make working hours shorter.", why: "정답. could + would, 구체적인 주제." },
          { text: "I change working hours.", why: "상상이 아니라 사실처럼 들립니다." },
        ],
        answer: 1,
        feedback: fb("If I could …, I would … = 하나를 바꿀 수 있다면.", "If I could change one thing …, I would …", "주제를 구체적으로.", "If I could live anywhere, I'd choose Jeju.", "어디든 살 수 있다면 제주를 고르겠다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:second-conditional"], sentence: "If people worked fewer hours, they will spend more time with their families.",
        answers: ["If people worked fewer hours, they would spend more time with their families", "If people worked fewer hours, they'd spend more time with their families"],
        feedback: fb("if절 과거 ↔ 결과절 would.", "they would spend more time …", "will과 섞지 마세요.", "If cities were greener, people would be healthier.", "도시가 더 푸르다면 사람들이 더 건강할 텐데."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:second-conditional", "grammar:first-vs-second"],
        prompt: "If you could change one thing about your city, country or life, what would it be? (7–9 sentences)",
        promptKo: "도시, 나라, 또는 내 삶에서 하나를 바꿀 수 있다면 무엇을 바꿀지 7~9문장으로 쓰세요. If I could …로 시작하고, would 결과 세 가지 이상(긍정 결과와 문제점 포함), could 또는 might 한 번, 마지막에 I think / In conclusion으로 마무리하세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\bif I could\\b", label: "If I could …" },
          { pattern: "\\b(would|'d) \\w+[\\s\\S]*\\b(would|'d) \\w+[\\s\\S]*\\b(would|'d) \\w+", label: "would 결과 세 가지 이상" },
          { pattern: "\\b(could|might)\\b[\\s\\S]*\\b(could|might)\\b", label: "could / might 추가 사용" },
          { pattern: "\\b(in conclusion|overall|I think|to sum up)\\b", label: "결론" },
        ],
        sample: "If I could change one thing about Korea, I would make working hours shorter. Many people in Seoul work until nine or ten at night, and they are always tired. If people worked fewer hours, they would have more time for their families and hobbies. Parents could eat dinner with their children every evening. People might also be healthier, because they would have time to exercise and sleep. Of course, some companies would worry about losing money. However, I believe tired workers make more mistakes, so shorter hours might actually help businesses. In conclusion, I think a shorter working day would make our country happier and more productive.",
        feedback: fb("주제(If I could) → 결과(would ×3) → 반론 → 결론.", "If I could …, I would … If people …, they would … could / might … In conclusion …", "would를 'd로 바꿔 리듬을 살리세요.", "Overall, I think it would be a positive change.", "전반적으로 긍정적인 변화일 것이라고 생각한다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "First vs second conditional", titleKo: "1차 vs 2차 조건문",
    objective: "실제 가능성이 있는 일은 1차(If + 현재, will), 가능성이 낮거나 현실과 반대인 일은 2차(If + 과거, would)로 구별해 씁니다.",
    grammarTopicId: "first-vs-second",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:first-vs-second"], prompt: "It's cloudy today. If it ___ this afternoon, we'll cancel the picnic.",
        options: [
          { text: "rains", why: "정답. 실제로 비가 올 수 있음 → 1차." },
          { text: "rained", why: "결과절이 will이므로 1차 조건문 (현재)." },
          { text: "would rain", why: "if절에 would ✗." },
        ],
        answer: 0,
        feedback: fb("현실적 가능성 = 1차.", "If it rains, we'll cancel …", "흐린 날 = 가능성 있음.", "If it snows, school will close.", "눈이 오면 학교가 휴교할 거야."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:first-vs-second"], prompt: "Which sentence is about something that is NOT true now?",
        options: [
          { text: "If I see him, I'll tell him.", why: "실제로 만날 수 있는 상황(1차)." },
          { text: "If I spoke Chinese, I'd work in Shanghai.", why: "정답. 지금 중국어를 못 함 → 2차." },
          { text: "If you heat ice, it melts.", why: "항상 사실 (0차 조건문)." },
        ],
        answer: 1,
        feedback: fb("현재 사실의 반대 = 2차.", "If I spoke Chinese, I'd …", "spoke = 지금 못 한다는 뜻.", "If I lived in Busan, I'd surf.", "부산에 산다면 서핑할 텐데."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:first-vs-second"], sentence: "If I have enough money next year, I would buy a car.",
        answers: ["If I have enough money next year, I will buy a car", "If I have enough money next year, I'll buy a car", "If I had enough money next year, I would buy a car", "If I had enough money next year, I'd buy a car"],
        feedback: fb("짝 맞추기: 현재 + will / 과거 + would.", "If I have …, I'll buy … / If I had …, I'd buy …", "섞지 마세요.", "If I pass, I'll celebrate.", "합격하면 축하할 거야."),
      },
      {
        id: `${U}-l10-e4`, type: "fill", tags: ["grammar:first-vs-second"], sentence: "I'm not tall. If I ___ taller, I'd play basketball.",
        answers: ["were", "was"], traps: { am: "현재 사실의 반대 → 과거형.", will: "if절에 will ✗." },
        feedback: fb("현실 반대 = 2차, be → were.", "If I were taller, I'd play basketball.", "were가 표준.", "If it were cheaper, I'd buy it.", "더 싸다면 살 텐데."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:first-vs-second"], instruction: "Change to a second conditional (you think it's unlikely).", source: "If I get the job, I'll move to Seoul.",
        answers: ["If I got the job, I would move to Seoul", "If I got the job, I'd move to Seoul"],
        feedback: fb("1차 → 2차: 가능성을 낮게 봄.", "If I got the job, I'd move to Seoul.", "get → got, will → would.", "If I won, I'd be shocked.", "이긴다면 충격받을 거야."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:first-vs-second"], ko: "내가 새라면 제주로 날아갈 텐데.",
        words: ["If", "I", "were", "a", "bird", "I", "would", "fly", "to", "Jeju"], answers: ["If I were a bird I would fly to Jeju", "If I were a bird, I would fly to Jeju"],
        feedback: fb("불가능한 상상 = 2차.", "If I were a bird, I would fly to Jeju.", "if절이 앞이면 쉼표.", "If I were invisible, I'd travel for free.", "투명 인간이라면 공짜로 여행할 텐데."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:first-vs-second"], source: "공부하면 합격할 거야. (실제 가능성)",
        answers: ["If you study, you will pass", "If you study, you'll pass", "You'll pass if you study", "You will pass if you study", "If you study you'll pass", "If you study hard, you'll pass", "If you study hard, you will pass"],
        feedback: fb("현실적 가능성 = 1차.", "If you study, you'll pass.", "if절 현재, 결과절 will.", "If you hurry, you'll catch the bus.", "서두르면 버스 탈 수 있을 거야."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 10 exam", titleKo: "10단원 시험",
    objective: "B1 10단원의 꿈·돈 어휘, 2차 조건문, If I were you, 1차 vs 2차 조건문, I'd 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:second-conditional"], sentence: "If we ___ (live) in the countryside, we'd have a big garden.",
        answers: ["lived"], traps: { live: "2차 조건문 if절은 과거.", "would live": "if절에 would ✗." },
        feedback: fb("If + 과거.", "If we lived in the countryside, …", "현실 반대.", "If we lived nearer, we'd visit more.", "더 가까이 산다면 더 자주 갈 텐데."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:if-i-were-you"], prompt: "Your friend has a bad toothache. You say: '___ go to the dentist.'",
        options: [
          { text: "If I were you, I'd", why: "정답. 부드러운 조언." },
          { text: "If I am you, I will", why: "불가능한 가정은 2차 조건문." },
          { text: "If I were you, I", why: "would / 'd가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("If I were you, I'd + 동사원형.", "If I were you, I'd go to the dentist.", "조언의 고정 표현.", "If I were you, I'd sleep.", "나라면 잘 거야."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:second-conditional"], sentence: "If he would study harder, he would get better grades.",
        answers: ["If he studied harder, he would get better grades", "If he studied harder, he'd get better grades"],
        feedback: fb("if절에 would ✗.", "If he studied harder, …", "study → studied.", "If she tried, she'd succeed.", "그녀가 노력한다면 성공할 텐데."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:owe"], sentence: "Thanks for helping me move. I ___ you one!",
        answers: ["owe"], traps: { own: "own = 소유하다. owe = 빚지다.", borrow: "I owe you one = 신세 졌어." },
        feedback: fb("I owe you one = 신세 졌어.", "I owe you one!", "owe + 사람 + 돈.", "I owe him 5,000 won.", "그에게 5천 원 줘야 해."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:budget"], prompt: "'We're travelling on a budget' means …",
        options: [
          { text: "We're spending a lot of money.", why: "on a budget은 '정해진 적은 돈으로'입니다. 돈을 많이 쓴다는 말과 반대입니다." },
          { text: "We're trying to spend little money.", why: "정답." },
          { text: "We're travelling for work.", why: "출장이라는 뜻이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("on a budget = 돈을 아껴서.", "travelling on a budget", "budget airline = 저가 항공사.", "I'm on a budget this month.", "이번 달은 아껴 쓰는 중이야."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:second-conditional"], instruction: "Write a second conditional sentence.", source: "I can't speak Spanish, so I can't work in Madrid.",
        answers: ["If I could speak Spanish, I could work in Madrid", "If I could speak Spanish, I would work in Madrid", "If I could speak Spanish, I'd work in Madrid", "If I spoke Spanish, I could work in Madrid", "If I spoke Spanish, I would work in Madrid", "If I spoke Spanish, I'd work in Madrid"],
        feedback: fb("can't → If I could / spoke, could / would.", "If I could speak Spanish, I could work in Madrid.", "능력의 가정.", "If I could cook, I'd open a café.", "요리할 줄 안다면 카페를 열 텐데."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:id-contractions"],
        audio: "I'd tell her the truth.", options: ["I'd tell her the truth.", "I tell her the truth."], answers: ["I'd tell her the truth."],
        feedback: fb("I'd의 짧은 /d/.", "I'D TELL her the TRUTH", "/d/ 다음 t가 붙어 짧게 끊깁니다.", "I'd take it.", "나라면 가져갈래."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: LOTTERY, question: "What do experts say at the end of the article?",
        options: [
          { text: "Winning makes everyone happy.", why: "기사 내용과 다릅니다." },
          { text: "If you were happy before, you'd probably be happy after.", why: "정답." },
          { text: "You should never play the lottery.", why: "복권을 사지 말라는 말은 없습니다. Experts say 뒤에 전에 행복했다면 그 뒤에도 그럴 것이라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("2차 조건문으로 결론.", "if you were happy before, you would probably be happy after", "probably = 아마.", "If you were kind, people would like you.", "네가 친절하다면 사람들이 좋아할 거야."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:id-contractions", "speaking"],
        target: "If I won the lottery, I'd buy a house, but I wouldn't quit my job.",
        feedback: fb("I'd [아이드], wouldn't [우든트].", "if i WON the LOTtery ↗, i'd BUY a HOUSE, but i WOULDn't QUIT my JOB ↘", "대비되는 두 결과.", "I'd travel, but I wouldn't move.", "여행은 하겠지만 이사는 안 할래."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:second-conditional", "vocab:invest"], source: "돈이 더 있다면 부동산에 투자할 텐데.",
        answers: ["If I had more money, I would invest in property", "If I had more money, I'd invest in property", "If I had more money, I would invest in real estate", "If I had more money, I'd invest in real estate", "I would invest in property if I had more money", "I'd invest in real estate if I had more money"],
        feedback: fb("If + had, would + invest in.", "If I had more money, I'd invest in property.", "invest in + 대상.", "If I had savings, I'd invest them.", "저축이 있다면 투자할 텐데."),
      },
    ],
  },
];
