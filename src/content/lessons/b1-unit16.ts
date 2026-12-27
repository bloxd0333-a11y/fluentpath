import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u16";

const COLUMN =
  "Life Advice with Dr Kim\nDear Dr Kim,\nI'm 34, and I work as an accountant in Incheon. I have a good salary, a mortgage and a comfortable life, but I'm not happy. When I was at university, I wanted to be a chef. My parents said it was a risky job, so I chose accounting instead. Now I wish I had followed my dream. Every day I sit at my desk and think, 'If only I could cook for a living!' I wish I were brave enough to quit, but I'm worried about money. Is it too late for me?\nSeojun\n\nDear Seojun,\nFirst of all, don't blame yourself or your parents. You made the best decision you could at the time. Looking back is useful only if it helps you move forward.\nSecondly, it is not too late. Many people make a career change in their thirties or forties. You don't have to quit your job tomorrow. Why not take an evening cooking course and see if you still love it? Some cooking schools let students retrain part-time. You could also ask a local restaurant if you can work there at weekends.\nFinally, think about what you will regret more when you are 60: trying and failing, or never trying at all. Most people say their biggest regrets are the opportunities they missed out on, not the mistakes they made.\nGood luck!\nDr Kim";

export const b1Unit16: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Regrets", titleKo: "후회 어휘",
    objective: "후회와 아쉬움을 말할 때 쓰는 단어(regret, opportunity, miss out, blame, forgive, look back)를 익힙니다.",
    vocabIds: ["regret", "opportunity", "miss-out", "blame", "forgive", "look-back"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:regret"], prompt: "I really ___ not learning to swim when I was a child.",
        options: [
          { text: "regret", why: "정답. regret + -ing = 한 일/안 한 일을 후회하다." },
          { text: "blame", why: "blame은 남 탓을 하는 것입니다." },
          { text: "forgive", why: "용서하다라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("regret + (not) -ing.", "I regret not learning to swim.", "No regrets! = 후회 없어!", "I regret saying that.", "그 말 한 걸 후회해."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:miss-out"], sentence: "Come to the festival with us! You don't want to miss ___.",
        answers: ["out"], traps: { up: "기회를 놓치다 = miss out.", off: "miss out." },
        feedback: fb("miss out (on) = 좋은 기회를 놓치다.", "You don't want to miss out.", "목적어가 있으면 miss out on.", "I missed out on the sale.", "세일을 놓쳤어."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:opportunity"], sentence: "Studying in Canada was a great ___, but I said no.",
        answers: ["opportunity", "chance"], traps: { regret: "기회를 거절했다는 문장이므로 opportunity.", option: "문맥상 기회 = opportunity." },
        feedback: fb("opportunity = 기회.", "a great opportunity", "oppor-TU-nity 강세.", "Don't miss this opportunity.", "이 기회를 놓치지 마."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:blame"], sentence: "Don't blame me to the mistake!",
        answers: ["Don't blame me for the mistake", "Don't blame the mistake on me"],
        feedback: fb("blame sb for sth / blame sth on sb.", "Don't blame me for the mistake!", "to ✗.", "He blamed the weather for the delay.", "그는 지연을 날씨 탓으로 돌렸다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:look-back"], prompt: "'Looking back, I'm glad I moved to Seoul.' What does 'looking back' mean?",
        options: [
          { text: "Thinking about the past now", why: "정답. 돌이켜 보면." },
          { text: "Turning around", why: "물리적으로 뒤를 보는 뜻이 아닙니다." },
          { text: "Planning the future", why: "look back은 지난 일을 돌아보는 것입니다. 미래를 계획하는 것과 방향이 반대입니다." },
        ],
        answer: 0,
        feedback: fb("Looking back, … = 돌이켜 보면.", "Looking back, I'm glad I moved.", "look back on + 명사.", "I look back on those days fondly.", "그 시절을 즐겁게 회상한다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:forgive"], ko: "그 일로 나는 나 자신을 절대 용서하지 못할 거야.",
        words: ["I'll", "never", "forgive", "myself", "for", "that"], answers: ["I'll never forgive myself for that"],
        feedback: fb("forgive sb for sth.", "I'll never forgive myself for that.", "forgive – forgave – forgiven.", "Please forgive me.", "용서해 줘."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:regret", "vocab:opportunity"], source: "그 기회를 잡지 않은 게 후회돼.",
        answers: ["I regret not taking that opportunity", "I regret not taking the opportunity", "I regret that I didn't take that opportunity", "I regret that I didn't take the opportunity", "I regret not taking that chance", "I regret missing that opportunity"],
        feedback: fb("regret not + -ing / take an opportunity.", "I regret not taking that opportunity.", "take = (기회를) 잡다.", "Take the opportunity!", "기회를 잡아!"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "I wish + past simple", titleKo: "I wish + 과거형",
    objective: "I wish + 과거형으로 지금의 현실과 다른 상황을 바라고, could(능력)와 would(상대의 행동)를 구별하며, hope와 wish를 구별합니다.",
    grammarTopicId: "wish-past-simple",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:wish-past-simple"], prompt: "My flat is really small. I wish it ___ bigger.",
        options: [
          { text: "is", why: "wish 뒤에는 현재형을 쓰지 않습니다." },
          { text: "were", why: "정답. 현재와 반대 → 과거형 were." },
          { text: "will be", why: "will은 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("wish + 과거형 = 현재에 대한 아쉬움.", "I wish it were bigger.", "구어체에서는 was도 흔함.", "I wish I were taller.", "키가 더 크면 좋을 텐데."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:wish-past-simple"], sentence: "I wish I ___ speak Japanese. I'd love to watch anime without subtitles.",
        answers: ["could"], traps: { can: "wish 뒤에서는 can → could.", would: "자기 자신의 능력은 could." },
        feedback: fb("능력 = I wish I could.", "I wish I could speak Japanese.", "can ✗.", "I wish I could come!", "가고 싶은데 못 가!"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:wish-past-simple"], sentence: "I wish I have more free time.",
        answers: ["I wish I had more free time"],
        feedback: fb("have → had.", "I wish I had more free time.", "형태는 과거, 뜻은 현재.", "I wish I had a dog.", "강아지가 있으면 좋을 텐데."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:wish-past-simple"], prompt: "Your exam is tomorrow. Your friend says: 'I ___ you pass!'",
        options: [
          { text: "wish", why: "가능한 일에는 hope." },
          { text: "hope", why: "정답. 실제로 일어날 수 있는 일." },
          { text: "regret", why: "regret은 이미 한 일을 후회할 때 씁니다. 앞으로의 합격을 바라면 hope입니다." },
        ],
        answer: 1,
        feedback: fb("가능한 일 = hope + 현재형.", "I hope you pass!", "wish는 현실과 반대.", "I hope it's sunny tomorrow.", "내일 맑았으면 좋겠다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:wish-past-simple"], instruction: "Write a wish about the present. Start with 'I wish'.", source: "I don't live near the sea.",
        answers: ["I wish I lived near the sea"],
        feedback: fb("현실의 반대 + 과거형.", "I wish I lived near the sea.", "don't live → lived.", "I wish I lived in Busan.", "부산에 살면 좋을 텐데."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:wish-past-simple"], ko: "네가 수업 중에 휴대폰 좀 그만 봤으면 좋겠어.",
        words: ["I", "wish", "you", "would", "stop", "checking", "your", "phone", "in", "class"], answers: ["I wish you would stop checking your phone in class"],
        feedback: fb("상대의 행동에 대한 불만 = wish + would.", "I wish you would stop checking your phone.", "stop + -ing.", "I wish it would stop raining.", "비가 좀 그쳤으면 좋겠다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:wish-past-simple"], source: "오늘이 금요일이면 좋겠다.",
        answers: ["I wish it were Friday today", "I wish it was Friday today", "I wish today were Friday", "I wish today was Friday", "I wish it were Friday", "I wish it was Friday"],
        feedback: fb("wish + were (구어 was).", "I wish it were Friday.", "is ✗.", "I wish it were summer.", "여름이면 좋겠다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: emotional intonation", titleKo: "발음: 감정 억양",
    objective: "후회는 긴 하강 ↘, 간절한 바람은 높이 올렸다 내리는 ↗↘ 억양으로 말하고, I'd(= I had)와 wish_I'd 연음을 익힙니다.",
    pronunciationId: "emotional-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:emotional-intonation"], prompt: "How should you say 'I wish I'd known' to sound truly sorry?",
        options: [
          { text: "Fast and flat", why: "감정이 없거나 비꼬는 것처럼 들릴 수 있습니다." },
          { text: "Slowly, with a long fall at the end ↘", why: "정답. 후회는 천천히 길게 내림." },
          { text: "With a rise at the end ↗", why: "끝을 올리면 질문처럼 들립니다. 아쉬움은 천천히 말하며 끝을 길게 내립니다." },
        ],
        answer: 1,
        feedback: fb("후회 = 느리게, 긴 하강.", "i WISH i'd KNOWN ↘", "강세 단어의 모음을 길게.", "I'm so sorry ↘.", "정말 미안해."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:emotional-intonation"], prompt: "In 'I wish I'd told her', what does 'I'd' mean?",
        options: [
          { text: "I would", why: "뒤에 과거분사 told가 오므로 had." },
          { text: "I had", why: "정답." },
          { text: "I did", why: "'d는 did의 축약이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("'d + 과거분사 = had.", "I wish I'd (= I had) told her.", "'d + 동사원형 = would.", "I'd love to. (= would)", "그러고 싶어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:emotional-intonation", "listening"],
        audio: "If only I'd listened to you!",
        answers: ["If only I'd listened to you!", "If only I had listened to you!", "If only I'd listened to you"],
        feedback: fb("if_only [이포운리] + I'd.", "if ONly i'd LIStened to you ↗↘!", "강한 감정 = 넓은 음폭.", "If only you were here!", "네가 여기 있다면!"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:emotional-intonation", "listening"],
        audio: "I wish I hadn't said that.", options: ["I wish I hadn't said that.", "I wish I had said that."], answers: ["I wish I hadn't said that."],
        feedback: fb("hadn't [해든]은 강세를 받습니다.", "i wish i HADN'T SAID that ↘", "부정 후회.", "I wish I hadn't gone.", "가지 말걸."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:emotional-intonation", "speaking"],
        target: "I wish I'd spent more time with my grandparents.",
        feedback: fb("wish_I'd [위샤이드] + 끝을 길게 내림.", "i WISH i'd SPENT more TIME with my GRANDparents ↘", "진심이 담긴 억양.", "I wish I'd called her.", "그녀에게 전화할걸."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:emotional-intonation", "speaking"],
        target: "Oh, what a shame! If only you could stay longer.",
        feedback: fb("공감(낮은 하강) + 바람(↗↘).", "oh, what a SHAME ↘! if ONly you could STAY LONGer ↗↘", "shame을 길게.", "That's a pity.", "아쉽다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Talk about wishes", titleKo: "말하기: 바람과 후회 이야기하기",
    objective: "현재에 대한 바람(I wish + 과거형), 과거에 대한 후회(I wish I had + p.p.), 공감 표현(What a shame / I know how you feel)으로 대화합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:wish-past-simple"],
        target: "I wish I had more time to read, but I'm always so busy.",
        feedback: fb("바람 + but + 현실.", "i WISH i had more TIME to READ, but i'm ALways so BUSy", "현실을 but으로.", "I wish I could travel more, but it's expensive.", "여행을 더 하고 싶은데 비싸."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wish-past-simple"],
        target: "Friend: If you could change one thing about your life right now, what would it be?", promptKo: "I wish + 과거형(또는 could)으로 지금 바라는 것 하나를 말하세요.",
        requirements: [
          { pattern: "\\bI wish (I|my|it|we|there) (\\w+ )?(had|were|was|lived|could|didn't|knew|spoke|earned|worked|got|did)\\b", label: "I wish + 과거형 / could" },
        ],
        feedback: fb("I wish + 과거형.", "I wish I lived closer to my office. I spend two hours on the subway every day.", "이유를 덧붙이세요.", "I wish I could cook better.", "요리를 더 잘하면 좋을 텐데."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wish-past-perfect"],
        target: "Friend: Do you have any regrets about your school days?", promptKo: "I wish I had / hadn't + 과거분사로 학창 시절의 후회를 말하세요.",
        requirements: [
          { pattern: "\\bI wish I('d| had|'d not| hadn't| had not) \\w+", label: "I wish I had / hadn't + p.p." },
        ],
        feedback: fb("과거의 후회 = had + p.p.", "I wish I had studied English harder. I wish I hadn't wasted so much time on games.", "hadn't = 하지 말걸.", "I wish I'd joined more clubs.", "동아리에 더 들었더라면."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "pron:emotional-intonation"],
        target: "Friend: I couldn't go to my best friend's wedding because I was sick.", promptKo: "공감하는 표현(What a shame / That's a pity / Oh no)을 하고 위로의 말을 한 문장 덧붙이세요.",
        requirements: [
          { pattern: "\\b(what a shame|that's a shame|what a pity|that's a pity|oh no|I'm sorry|that's too bad)\\b", label: "공감 표현" },
        ],
        feedback: fb("공감 + 위로.", "Oh no, what a shame! But I'm sure she understood.", "낮은 하강 억양.", "That's a pity. Don't blame yourself.", "안타깝다. 자책하지 마."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:if-only"],
        target: "Friend: What's one thing you really wish for this year?", promptKo: "If only …로 간절한 바람을 하나 말하세요.",
        requirements: [
          { pattern: "\\bif only\\b", label: "If only" },
          { pattern: "\\bif only (I|my|we|it|you|there|the|he|she|they) (\\w+ )?(had|were|was|could|would|knew|lived|didn't)\\b", label: "과거형 / could / would" },
        ],
        feedback: fb("If only + 과거형 / could / would.", "If only I could find a job I really love!", "강한 감정을 억양으로.", "If only my parents lived closer!", "부모님이 더 가까이 사시면 좋을 텐데!"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Life changes", titleKo: "인생의 변화 어휘",
    objective: "인생의 큰 변화를 말하는 단어(emigrate, career change, quit, retrain, independent, mortgage)를 익힙니다.",
    vocabIds: ["emigrate", "career-change", "quit", "retrain", "independent", "mortgage"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:emigrate"], prompt: "My aunt left Korea and went to live in New Zealand. She ___.",
        options: [
          { text: "emigrated", why: "정답. 다른 나라로 이민 갔다." },
          { text: "immigrated from New Zealand", why: "뉴질랜드에서 떠나온 것이 아니라 그곳으로 갔습니다. 자기 나라를 떠나는 것은 emigrate입니다." },
          { text: "retired", why: "은퇴는 일을 그만두는 것입니다." },
        ],
        answer: 0,
        feedback: fb("떠나는 입장 = emigrate.", "She emigrated to New Zealand.", "들어오는 입장 = immigrate.", "Many people emigrated in the 1970s.", "1970년대에 많은 사람이 이민을 갔다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:quit"], sentence: "He ___ his job at the bank to become a photographer.",
        answers: ["quit", "left"], traps: { quitted: "과거형도 quit.", stopped: "stop his job은 어색합니다. 일을 그만두다 = quit / leave." },
        feedback: fb("quit – quit – quit.", "He quit his job.", "격식 = resign.", "I quit smoking last year.", "작년에 담배를 끊었다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:retrain"], sentence: "After 15 years in sales, she decided to ___ as a nurse.",
        answers: ["retrain"], traps: { return: "return은 돌아가다.", train: "새 직업을 위해 '다시' 교육받는 것이므로 retrain이 더 정확합니다." },
        feedback: fb("retrain as + 직업.", "She decided to retrain as a nurse.", "re- = 다시.", "He retrained as a chef.", "그는 요리사가 되려고 다시 배웠다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:mortgage"], sentence: "We took a mortgage out to buy the flat, and we pay it back for 20 years.",
        answers: ["We took out a mortgage to buy the flat, and we will pay it back over 20 years", "We took out a mortgage to buy the flat, and we'll pay it back over 20 years", "We took a mortgage out to buy the flat, and we will pay it back over 20 years", "We took a mortgage out to buy the flat, and we'll pay it back over 20 years", "We took out a mortgage to buy the flat, and we will be paying it back for 20 years", "We took out a mortgage to buy the flat, and we will pay it back for 20 years"],
        feedback: fb("앞으로 갚을 일 = will pay back (over 20 years).", "We'll pay it back over 20 years.", "over + 기간 = ~에 걸쳐.", "We paid off the mortgage last year.", "작년에 대출을 다 갚았다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:independent"], prompt: "'She's been financially independent since she was 20.' What does it mean?",
        options: [
          { text: "Her parents pay for everything.", why: "independent는 남에게 기대지 않는다는 뜻입니다. 부모가 다 내준다는 말과 반대입니다." },
          { text: "She pays for her own life.", why: "정답. 경제적으로 독립했다." },
          { text: "She has no job.", why: "직업이 없다는 뜻이 아닙니다. financially independent는 자기 생활비를 스스로 낸다는 말입니다." },
        ],
        answer: 1,
        feedback: fb("financially independent = 경제적으로 독립한.", "She's been financially independent since 20.", "dependent ↔ independent.", "Living alone made me independent.", "혼자 살면서 독립적이 됐다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:career-change"], ko: "그는 마흔 살에 직업을 바꿨다.",
        words: ["He", "made", "a", "career", "change", "at", "forty"], answers: ["He made a career change at forty", "At forty he made a career change"],
        feedback: fb("make a career change.", "He made a career change at forty.", "career [커리어r].", "She's thinking about a career change.", "그녀는 진로 전환을 고민 중이다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:quit", "vocab:retrain"], source: "나는 일을 그만두고 프로그래머가 되기 위해 다시 공부했다.",
        answers: ["I quit my job and retrained as a programmer", "I left my job and retrained as a programmer", "I quit my job and retrained to become a programmer", "I quit my job and studied again to become a programmer", "I quit my job and retrained as a developer", "I quit my job and I retrained as a programmer"],
        feedback: fb("quit + retrain as.", "I quit my job and retrained as a programmer.", "retrain as + 직업.", "She retrained as a teacher.", "그녀는 교사가 되려고 다시 배웠다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "If only", titleKo: "If only",
    objective: "If only + 과거형(현재 바람), had + p.p.(과거 후회), would(변화를 바람)로 I wish보다 강한 감정을 표현하고, Only if와 구별합니다.",
    grammarTopicId: "if-only",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:if-only"], prompt: "I missed the last bus. If only I ___ earlier!",
        options: [
          { text: "leave", why: "과거 후회는 과거완료." },
          { text: "had left", why: "정답." },
          { text: "would leave", why: "자기 자신의 과거 행동 → had left." },
        ],
        answer: 1,
        feedback: fb("과거 후회 = If only + had + p.p.", "If only I had left earlier!", "'d left로 축약 가능.", "If only I had known!", "알았더라면!"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:if-only"], sentence: "If only I ___ (have) a car! The buses here are terrible.",
        answers: ["had"], traps: { have: "현재의 바람 → 과거형 had.", "had had": "지금 차가 없는 상황 → had." },
        feedback: fb("현재 바람 = If only + 과거형.", "If only I had a car!", "현재와 반대.", "If only I knew her number!", "그녀 번호를 알면 좋을 텐데!"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:if-only"], sentence: "If only it stops raining!",
        answers: ["If only it would stop raining", "If only it would stop raining!"],
        feedback: fb("상황이 바뀌기를 바람 = would.", "If only it would stop raining!", "stops ✗.", "If only the bus would come!", "버스가 좀 왔으면!"),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:if-only"], prompt: "Which sentence is a CONDITION, not a wish?",
        options: [
          { text: "If only I were rich!", why: "If only I were rich!는 '부자라면 좋을 텐데'라는 바람입니다. 조건은 only if(~할 때만)입니다." },
          { text: "You can come only if you finish your homework.", why: "정답. only if = ~한 경우에만." },
          { text: "If only you were here!", why: "If only you were here!는 '네가 여기 있다면'이라는 바람입니다. 조건은 only if(~할 때만)입니다." },
        ],
        answer: 1,
        feedback: fb("If only(바람) vs only if(조건).", "You can come only if you finish your homework.", "단어 순서가 뜻을 바꿉니다.", "I'll go only if you come too.", "너도 가는 경우에만 갈게."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:if-only"], instruction: "Write a regret with 'If only'.", source: "I didn't take any photos at the concert.",
        answers: ["If only I had taken some photos at the concert", "If only I'd taken some photos at the concert", "If only I had taken photos at the concert", "If only I'd taken photos at the concert", "If only I had taken some photos", "If only I had taken a photo at the concert"],
        feedback: fb("didn't take → had taken.", "If only I had taken some photos!", "부정 → 긍정으로 반대.", "If only I had brought my camera!", "카메라를 가져왔더라면!"),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:if-only"], ko: "네가 더 가까이 살기만 하면 매주 볼 수 있을 텐데.",
        words: ["If", "only", "you", "lived", "closer", "I", "could", "see", "you", "every", "week"], answers: ["If only you lived closer I could see you every week", "If only you lived closer, I could see you every week"],
        feedback: fb("If only + 과거형, 주어 + could.", "If only you lived closer, I could see you every week.", "결과절을 붙일 수 있습니다.", "If only I had time, I would help.", "시간만 있으면 도울 텐데."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:if-only"], source: "부모님 말씀을 들었더라면!",
        answers: ["If only I had listened to my parents", "If only I'd listened to my parents", "If only I had listened to my parents!", "I wish I had listened to my parents", "I wish I'd listened to my parents"],
        feedback: fb("If only + had + p.p.", "If only I had listened to my parents!", "listen to + 사람.", "If only I'd listened!", "들었더라면!"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: an advice column", titleKo: "읽기: 인생 상담 칼럼",
    objective: "꿈을 포기한 회계사의 고민과 상담가의 조언을 읽고 wish / if only로 표현된 후회, 조언의 단계, 핵심 메시지를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:wish-past-perfect"], passage: COLUMN, question: "What does Seojun regret?",
        options: [
          { text: "Buying a flat in Incheon", why: "대출(mortgage)은 있지만 집을 산 것을 후회한다는 말은 없습니다. I wish I had followed my dream이 후회입니다." },
          { text: "Not following his dream of becoming a chef", why: "정답: 'Now I wish I had followed my dream.'" },
          { text: "Studying cooking at university", why: "요리가 아니라 회계를 선택했습니다." },
        ],
        answer: 1,
        feedback: fb("wish + had + p.p. = 과거 후회.", "Now I wish I had followed my dream.", "follow your dream = 꿈을 좇다.", "Follow your dream!", "꿈을 좇아!"),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:wish-past-simple", "vocab:quit"], passage: COLUMN, question: "Why hasn't Seojun quit his job?",
        options: [
          { text: "He loves accounting.", why: "행복하지 않다고 했습니다." },
          { text: "He is worried about money and doesn't feel brave enough.", why: "정답: 'I wish I were brave enough to quit, but I'm worried about money.'" },
          { text: "His boss won't let him.", why: "상사가 막는다는 말은 없습니다. I'm worried about money와 brave enough가 이유입니다." },
        ],
        answer: 1,
        feedback: fb("I wish I were … = 지금 그렇지 않다.", "I wish I were brave enough to quit, but I'm worried about money.", "brave enough to = ~할 만큼 용감한.", "I'm not brave enough to try.", "시도할 만큼 용감하지 않아."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:blame"], passage: COLUMN, question: "What is Dr Kim's first piece of advice?",
        options: [
          { text: "Don't blame yourself or your parents.", why: "정답." },
          { text: "Quit your job tomorrow.", why: "그렇게 할 필요는 없다고 했습니다." },
          { text: "Talk to your parents.", why: "부모와 이야기하라는 말은 없습니다. First of all 뒤의 don't blame yourself or your parents가 첫 조언입니다." },
        ],
        answer: 0,
        feedback: fb("First of all = 우선.", "First of all, don't blame yourself or your parents.", "조언의 순서: First, Secondly, Finally.", "Don't blame yourself.", "자책하지 마."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:retrain", "vocab:career-change"], passage: COLUMN, question: "What practical steps does Dr Kim suggest?",
        options: [
          { text: "Take an evening course and try working in a restaurant at weekends", why: "정답." },
          { text: "Move abroad to study cooking", why: "해외 유학은 나오지 않습니다. 저녁 요리 수업과 주말 식당 일이 구체적인 제안입니다." },
          { text: "Wait until he is 60", why: "60세는 무엇을 더 후회할지 상상해 보라고 든 나이입니다. 그때까지 기다리라는 말과 반대입니다." },
        ],
        answer: 0,
        feedback: fb("Why not + 동사원형? = ~해 보는 건 어때?", "Why not take an evening cooking course?", "제안 표현.", "Why not try it?", "한번 해 보는 건 어때?"),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:regret", "vocab:miss-out"], passage: COLUMN, question: "According to Dr Kim, what do most people regret most?",
        options: [
          { text: "Their mistakes", why: "실수가 아니라고 했습니다." },
          { text: "The opportunities they missed", why: "정답: 'their biggest regrets are the opportunities they missed out on, not the mistakes they made.'" },
          { text: "Their jobs", why: "직업 자체를 가장 후회한다는 말은 없습니다. their biggest regrets are 뒤의 놓친 기회가 답입니다." },
        ],
        answer: 1,
        feedback: fb("missed out on + opportunities.", "the opportunities they missed out on, not the mistakes they made", "A, not B = B가 아니라 A.", "I don't want to miss out.", "놓치고 싶지 않아."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:look-back"], source: "Looking back is useful only if it helps you move forward.",
        answers: ["되돌아보는 것은 앞으로 나아가는 데 도움이 될 때만 유용하다", "과거를 돌아보는 것은 앞으로 나아가는 데 도움이 될 때에만 유용하다", "뒤돌아보는 것은 앞으로 나아가도록 도와줄 때만 쓸모가 있다", "돌이켜 보는 것은 앞으로 나아가는 데 도움이 되는 경우에만 유용하다", "과거를 되돌아보는 건 앞으로 나아가게 도와줄 때만 의미가 있다", "되돌아보는 것은 앞으로 나아가는 데 도움이 될 때에만 유익하다"],
        feedback: fb("only if = ~한 경우에만 (조건).", "useful only if it helps you move forward", "move forward = 앞으로 나아가다.", "Let's move forward.", "앞으로 나아가자."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: looking back", titleKo: "듣기: 인생을 돌아보며",
    objective: "할머니가 자신의 인생을 돌아보는 인터뷰를 듣고 후회, 만족, 젊은 세대에게 주는 조언을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:look-back"],
        audio: "When I look back on my life, I feel very lucky.",
        answers: ["When I look back on my life, I feel very lucky", "When I look back on my life I feel very lucky"],
        feedback: fb("look back on = 되돌아보다.", "When I look back on my life, I feel very lucky.", "look back on + 명사.", "I look back on it with a smile.", "웃으며 그때를 돌아본다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:wish-past-perfect"],
        audio: "But I wish I had travelled more when I was young. I only went abroad for the first time at sixty.", options: ["She regrets not travelling when she was young.", "She travelled a lot as a young woman.", "She has never been abroad."], answers: ["She regrets not travelling when she was young."],
        feedback: fb("wish + had travelled = 하지 않은 것을 후회.", "I wish I had travelled more", "for the first time = 처음으로.", "I wish I'd seen more of the world.", "세상을 더 많이 봤더라면."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:emigrate"],
        audio: "My brother emigrated to Brazil in 1970, and I didn't see him for twenty years.", options: ["Her brother moved to another country.", "Her brother visited Brazil on holiday.", "Her brother came to Korea from Brazil."], answers: ["Her brother moved to another country."],
        feedback: fb("emigrate to = ~로 이민 가다.", "My brother emigrated to Brazil.", "[에미그레잇].", "They emigrated to the US.", "그들은 미국으로 이민 갔다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:if-only"],
        audio: "If only we'd had mobile phones back then!",
        answers: ["If only we'd had mobile phones back then!", "If only we had had mobile phones back then!", "If only we'd had mobile phones back then"],
        feedback: fb("If only + had had (과거의 소유).", "If only we'd had mobile phones back then!", "had had = 과거완료 + have.", "If only I'd had more time!", "시간이 더 있었더라면!"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:opportunity"],
        audio: "My advice to young people? Don't be afraid of change. Take every opportunity you get.", options: ["Accept new chances and don't fear change.", "Stay in one place all your life.", "Be careful and avoid risks."], answers: ["Accept new chances and don't fear change."],
        feedback: fb("take every opportunity = 모든 기회를 잡다.", "Take every opportunity you get.", "be afraid of + 명사.", "Don't be afraid to ask.", "묻는 걸 두려워하지 마."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wish-past-perfect", "grammar:wish-past-simple"],
        target: "Interviewer: Looking back on your life so far, what do you regret, and what do you wish were different now?", promptKo: "I wish I had / hadn't + 과거분사로 과거의 후회 하나, I wish + 과거형(또는 could)으로 현재의 바람 하나를 말하세요.",
        requirements: [
          { pattern: "\\bI wish I('d| had|'d not| hadn't| had not) \\w+", label: "과거 후회 (had + p.p.)" },
          { pattern: "\\bI wish (I|my|it|we) (\\w+ )?(had|were|was|lived|could|didn't|knew|spoke|earned|worked)\\b(?! (been|gone|done|studied|taken|spent|learned|learnt|travelled|traveled|listened|known|told|said|tried|saved|started|chosen|joined|stayed))", label: "현재 바람 (과거형 / could)" },
        ],
        feedback: fb("과거 후회(had + p.p.) + 현재 바람(과거형).", "I wish I had learned a musical instrument as a child. Now I wish I could play the guitar at parties.", "두 시제를 구별하세요.", "I wish I hadn't quit piano. I wish I could still play.", "피아노를 그만두지 말걸. 지금도 칠 수 있으면 좋을 텐데."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a letter to my younger self", titleKo: "쓰기: 어린 나에게 쓰는 편지",
    objective: "10년 전의 나에게 편지를 쓰면서 과거에 대한 후회(I wish I had), 현재에 대한 바람(I wish + 과거형), 조언(Don't … / Try to …)을 담습니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:wish-past-perfect"], prompt: "Which sentence correctly expresses a regret about the past?",
        options: [
          { text: "I wish I spent less time worrying.", why: "과거 후회는 과거완료." },
          { text: "I wish I had spent less time worrying.", why: "정답." },
          { text: "I wish I will spend less time worrying.", why: "will은 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("과거 후회 = had + p.p.", "I wish I had spent less time worrying.", "spend time -ing.", "I wish I'd worried less.", "걱정을 덜 했더라면."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:wish-past-perfect"], sentence: "I wish I didn't stop playing the piano when I was twelve.",
        answers: ["I wish I hadn't stopped playing the piano when I was twelve", "I wish I had not stopped playing the piano when I was twelve", "I wish I hadn't given up playing the piano when I was twelve"],
        feedback: fb("과거에 한 일 후회 = hadn't + p.p.", "I wish I hadn't stopped playing the piano.", "when I was twelve = 과거.", "I wish I hadn't quit.", "그만두지 말걸."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:wish-past-perfect", "grammar:wish-past-simple", "grammar:if-only"],
        prompt: "Write a letter to yourself ten years ago (8–10 sentences).",
        promptKo: "10년 전의 나에게 편지를 8~10문장으로 쓰세요. Dear … (younger) me로 시작하고, I wish I had / hadn't + 과거분사 한 번 이상, I wish + 과거형 또는 could(현재) 한 번, If only 한 번, 조언(Don't … / Try to … / You should …), 맺음말(Love / With love / Take care)을 넣으세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\bdear\\b", label: "Dear …" },
          { pattern: "\\bI wish I('d| had|'d not| hadn't| had not) \\w+", label: "I wish I had / hadn't + p.p." },
          { pattern: "\\bI wish (I|my|it|we) (\\w+ )?(could|were|was|lived|knew|spoke|didn't|had more|had a)\\b", label: "I wish + 과거형 / could" },
          { pattern: "\\bif only\\b", label: "If only" },
          { pattern: "\\b(don't|try to|you should|remember to|never)\\b", label: "조언" },
          { pattern: "\\b(love|take care|with love|best wishes)\\b", label: "맺음말" },
        ],
        sample: "Dear younger me,\nI'm writing to you from 2036. Life is good, but there are a few things I want to tell you. First, I wish I had studied English more seriously at school. I always said it was boring, but now I use it every day at work. I also wish I hadn't spent so much money on clothes instead of saving it. If only I had started saving at twenty, I could buy a flat now! Today I wish I could play the guitar, so please don't quit your lessons. Try to call Grandma more often, because she won't be here forever. Most importantly, don't be afraid of making mistakes.\nWith love,\nOlder you",
        feedback: fb("과거 후회 · 현재 바람 · If only · 조언.", "I wish I had … I wish I could … If only … Don't …", "시제를 구별하세요.", "Be kind to yourself.", "자신에게 친절하렴."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "I wish + past perfect", titleKo: "I wish + 과거완료",
    objective: "I wish + had / hadn't + 과거분사로 과거에 대한 후회를 말하고, I wish + 과거형(현재 아쉬움)과 구별하며, 'd(had / would)를 구별합니다.",
    grammarTopicId: "wish-past-perfect",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:wish-past-perfect"], sentence: "I failed the test. I wish I had ___ (study) more.",
        answers: ["studied"], traps: { study: "had + 과거분사.", studying: "had + 과거분사." },
        feedback: fb("I wish I had + p.p.", "I wish I had studied more.", "y → ied.", "I wish I'd practised more.", "연습을 더 했더라면."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:wish-past-perfect"], prompt: "Which sentence is about the PRESENT?",
        options: [
          { text: "I wish I knew the answer.", why: "정답. 과거형 = 현재 아쉬움 (지금 모른다)." },
          { text: "I wish I had known the answer.", why: "과거완료 = 과거 후회 (그때 몰랐다)." },
          { text: "I wish I hadn't asked.", why: "wish + had + p.p.는 이미 지난 일을 아쉬워하는 말입니다. 현재의 바람은 wish + 과거형입니다." },
        ],
        answer: 0,
        feedback: fb("과거형 = 현재, 과거완료 = 과거.", "I wish I knew. / I wish I had known.", "한 단계 뒤로.", "I wish I'd known earlier.", "더 일찍 알았더라면."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:wish-past-perfect"], sentence: "I wish I had went to bed earlier last night.",
        answers: ["I wish I had gone to bed earlier last night", "I wish I'd gone to bed earlier last night"],
        feedback: fb("had + 과거분사 gone.", "I wish I had gone to bed earlier.", "went ✗.", "I wish I'd gone with you.", "너랑 같이 갈걸."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:wish-past-perfect"], sentence: "She wishes she didn't sell her old car last year.",
        answers: ["She wishes she hadn't sold her old car last year", "She wishes she had not sold her old car last year"],
        feedback: fb("과거에 한 일 → hadn't + p.p.", "She wishes she hadn't sold her old car.", "sell – sold – sold.", "He wishes he hadn't moved.", "그는 이사하지 말걸 하고 후회한다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:wish-past-perfect"], instruction: "Write a regret starting with 'I wish'.", source: "I ate too much cake at the party.",
        answers: ["I wish I hadn't eaten so much cake at the party", "I wish I hadn't eaten too much cake at the party", "I wish I had not eaten so much cake at the party", "I wish I hadn't eaten so much cake", "I wish I had eaten less cake at the party", "I wish I'd eaten less cake at the party"],
        feedback: fb("한 일 → hadn't + p.p.", "I wish I hadn't eaten so much cake.", "eat – ate – eaten.", "I wish I hadn't drunk so much coffee.", "커피를 그렇게 많이 마시지 말걸."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:wish-past-perfect"], ko: "좀 더 일찍 말해 줬으면 좋았을 텐데.",
        words: ["I", "wish", "you", "had", "told", "me", "earlier"], answers: ["I wish you had told me earlier"],
        feedback: fb("I wish + 사람 + had + p.p.", "I wish you had told me earlier.", "'d told로 축약 가능.", "I wish you'd called.", "전화해 줬으면 좋았을 텐데."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:wish-past-perfect"], source: "그 메시지를 보내지 말걸.",
        answers: ["I wish I hadn't sent that message", "I wish I had not sent that message", "I wish I hadn't sent the message", "I shouldn't have sent that message", "If only I hadn't sent that message", "I wish I hadn't sent that text"],
        feedback: fb("~하지 말걸 = I wish I hadn't + p.p.", "I wish I hadn't sent that message.", "send – sent – sent.", "I wish I hadn't said that.", "그 말 하지 말걸."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 16 exam", titleKo: "16단원 시험",
    objective: "B1 16단원의 후회·인생 변화 어휘, I wish + 과거형, If only, I wish + 과거완료, 감정 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:wish-past-simple"], sentence: "I wish I ___ (know) how to fix this computer.",
        answers: ["knew"], traps: { know: "현재 아쉬움 → 과거형 knew.", "had known": "지금 모르는 상황 → knew." },
        feedback: fb("wish + 과거형 = 현재.", "I wish I knew how to fix it.", "know → knew.", "I wish I knew her name.", "그녀 이름을 알면 좋을 텐데."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:wish-past-perfect"], prompt: "I didn't bring an umbrella, and now I'm wet. I wish I ___ one.",
        options: [
          { text: "brought", why: "과거의 일 → had brought." },
          { text: "had brought", why: "정답." },
          { text: "would bring", why: "자기 자신에 대해 would ✗." },
        ],
        answer: 1,
        feedback: fb("과거 후회 = had + p.p.", "I wish I had brought an umbrella.", "bring – brought – brought.", "I wish I'd brought a jacket.", "재킷을 가져올걸."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:wish-past-simple"], sentence: "I wish I can come to your party, but I'm working.",
        answers: ["I wish I could come to your party, but I'm working", "I wish I could come to your party but I'm working", "I wish I could come to your party, but I am working"],
        feedback: fb("can → could.", "I wish I could come.", "정중한 거절.", "I wish I could help.", "도와주고 싶은데."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:emigrate"], sentence: "My grandparents ___ to the USA in the 1980s.",
        answers: ["emigrated", "moved"], traps: { immigrated: "떠나는 입장에서는 emigrated to.", emigrate: "1980년대의 일 → 과거형." },
        feedback: fb("emigrate to = ~로 이민 가다.", "They emigrated to the USA.", "e-migrate (밖으로).", "She emigrated to Canada.", "그녀는 캐나다로 이민 갔다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:miss-out"], prompt: "'I don't want to miss out on this chance.' The speaker ___.",
        options: [
          { text: "wants to take the chance", why: "정답." },
          { text: "doesn't care about the chance", why: "miss out on은 '놓치다'입니다. 놓치고 싶지 않다고 했으니 관심이 많다는 뜻입니다." },
          { text: "missed the chance yesterday", why: "아직 놓치지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("miss out on = 놓치다.", "I don't want to miss out on this chance.", "on + 명사.", "Don't miss out!", "놓치지 마!"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:if-only"], instruction: "Write a wish with 'If only'.", source: "My neighbours are very noisy.",
        answers: ["If only my neighbours were quieter", "If only my neighbors were quieter", "If only my neighbours weren't so noisy", "If only my neighbors weren't so noisy", "If only my neighbours would be quiet", "If only my neighbours would be quieter", "If only my neighbours were quiet", "If only my neighbours weren't noisy"],
        feedback: fb("If only + 과거형 / would.", "If only my neighbours were quieter!", "현실의 반대.", "If only it were quieter here!", "여기가 좀 조용하면!"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:emotional-intonation"],
        audio: "I wish I'd known about it.", options: ["I wish I'd known about it.", "I wish I knew about it."], answers: ["I wish I'd known about it."],
        feedback: fb("I'd known [아이드노운].", "i WISH i'd KNOWN about it ↘", "'d + p.p. = had.", "I wish I'd known.", "알았더라면."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: COLUMN, question: "What does Dr Kim say about Seojun's age?",
        options: [
          { text: "He is too old to change careers.", why: "it is not too late라고 했습니다. 너무 늦었다는 말과 반대입니다." },
          { text: "It is not too late; many people change careers in their thirties or forties.", why: "정답." },
          { text: "He should wait until he is forty.", why: "40세까지 기다리라는 말은 없습니다. 30대나 40대에 직업을 바꾸는 사람이 많다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("it is not too late.", "It is not too late. Many people make a career change in their thirties or forties.", "in their thirties = 30대에.", "It's never too late to learn.", "배우기에 너무 늦은 때는 없다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:emotional-intonation", "speaking"],
        target: "If only I'd taken that opportunity! I wish I'd been braver.",
        feedback: fb("↗↘ + 긴 하강.", "if ONly i'd TAKen that opporTUnity ↗↘! i WISH i'd been BRAVer ↘", "감정을 담아.", "If only I'd tried!", "시도해 봤더라면!"),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:wish-past-perfect", "vocab:quit"], source: "그 일을 그만두지 말걸.",
        answers: ["I wish I hadn't quit that job", "I wish I had not quit that job", "I wish I hadn't quit the job", "I wish I hadn't left that job", "I shouldn't have quit that job", "If only I hadn't quit that job", "I wish I hadn't quit my job"],
        feedback: fb("I wish I hadn't + p.p. (quit – quit – quit).", "I wish I hadn't quit that job.", "quit의 과거분사도 quit.", "I wish I hadn't left.", "떠나지 말걸."),
      },
    ],
  },
];
