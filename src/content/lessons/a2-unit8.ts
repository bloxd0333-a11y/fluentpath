import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u8";

const NIGHT =
  "A strange night\nLast Friday, I was working late at the office. It was raining heavily, and everyone else was already at home. At about 11 p.m., I was packing my bag when suddenly all the lights went out. I couldn't see anything, so I used the light on my phone.\nWhile I was walking down the stairs, I heard a strange noise. Someone was knocking on a door on the third floor. My heart was beating fast. I called the security guard, but he wasn't answering his phone.\nI slowly opened the door. It was the security guard! He was trying to fix the electricity, and the door closed behind him. He was laughing when he saw my face. Ten minutes later, the lights came back on, and we drank hot coffee together in the lobby.";

export const a2Unit8: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Accidents and surprises", titleKo: "사고와 뜻밖의 일 어휘",
    objective: "사고와 갑작스러운 일을 말하는 단어(accident, crash, slip, drop, injured, suddenly)를 자주 쓰는 표현과 함께 익힙니다.",
    vocabIds: ["accident", "crash", "slip", "drop", "injured", "suddenly"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:accident"], prompt: "Sorry, I didn't mean to break it. I did it by ___.",
        options: [
          { text: "accident", why: "정답. by accident = 실수로, 우연히." },
          { text: "purpose", why: "on purpose는 '일부러'라서 반대 뜻이고, by와 함께 쓰지 않습니다." },
          { text: "crash", why: "by crash라는 표현은 없습니다." },
        ],
        answer: 0,
        feedback: fb("by accident는 '실수로, 우연히'라는 고정 표현입니다.", "by accident ↔ on purpose", "사과할 때 It was an accident.(실수였어)도 자주 씁니다.", "I deleted the file by accident.", "실수로 파일을 지웠어."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:crash"], sentence: "The car crashed ___ a wall.",
        answers: ["into"], traps: { to: "충돌한 대상 앞에는 into를 씁니다.", on: "crash on이 아니라 crash into입니다." },
        feedback: fb("무언가에 부딪히는 것은 crash into입니다.", "crash into + 대상", "run into, bump into도 '부딪히다'라는 뜻으로 into를 씁니다.", "A bike crashed into my car.", "자전거가 내 차에 부딪혔다."),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:slip"], sentence: "I sliped on the ice yesterday.",
        answers: ["I slipped on the ice yesterday"],
        feedback: fb("slip의 과거형은 끝 자음을 겹쳐 slipped입니다.", "slip → slipped", "단모음 + 단자음으로 끝나는 짧은 동사는 자음을 겹칩니다: stop → stopped.", "She slipped on the wet floor.", "그녀는 젖은 바닥에서 미끄러졌다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:drop"], prompt: "Your phone fell out of your hand. What do you say?",
        options: [
          { text: "I fell my phone.", why: "fall은 목적어를 받지 않습니다. 사람이 물건을 떨어뜨리면 drop입니다." },
          { text: "I dropped my phone.", why: "정답. 손에서 놓쳐 떨어뜨리는 것은 drop입니다." },
          { text: "My phone dropped me.", why: "주어와 목적어가 뒤바뀌었습니다." },
        ],
        answer: 1,
        feedback: fb("내가 물건을 떨어뜨리면 drop, 물건이 스스로 떨어지면 fall입니다.", "I dropped it. / It fell.", "My phone fell on the floor.도 맞습니다.", "Don't drop the glasses!", "유리잔 떨어뜨리지 마!"),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:injured"], sentence: "Nobody was ___ in the accident. Everyone was fine.",
        answers: ["injured", "hurt"], traps: { injury: "injury는 명사(부상)입니다. be 뒤에는 형용사 injured.", injure: "be 뒤에는 injured 형태를 씁니다." },
        feedback: fb("사고로 다친 상태는 be injured / be hurt입니다.", "be injured (in an accident)", "badly injured = 심하게 다친.", "Was anyone injured?", "다친 사람 있었어요?"),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:suddenly"], ko: "갑자기 개 한 마리가 도로로 뛰어들었다.",
        words: ["Suddenly", "a", "dog", "ran", "into", "the", "road"], answers: ["Suddenly a dog ran into the road", "Suddenly, a dog ran into the road"],
        feedback: fb("Suddenly를 문장 맨 앞에 두면 놀라운 사건이 시작된다는 신호가 됩니다.", "Suddenly, + 과거형 문장", "말할 때 Suddenly 뒤에서 잠깐 멈추면 긴장감이 생깁니다.", "Suddenly, the door opened.", "갑자기 문이 열렸다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:accident", "vocab:injured"], source: "어제 교통사고가 났는데 다친 사람은 없었어.",
        answers: ["There was a car accident yesterday, but nobody was injured", "There was a car accident yesterday but nobody was hurt", "There was a car accident yesterday, but no one was injured", "There was a car accident yesterday, but no one was hurt", "There was a traffic accident yesterday, but nobody was injured", "There was an accident yesterday, but nobody was injured", "There was a car accident yesterday but nobody was injured"],
        feedback: fb("'사고가 났다'는 There was an accident, '다친 사람이 없었다'는 nobody was injured입니다.", "There was an accident. / Nobody was injured.", "no one = nobody.", "There was a fire, but nobody was hurt.", "불이 났지만 아무도 다치지 않았다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Past continuous", titleKo: "과거진행형",
    objective: "was / were + -ing로 과거의 어느 순간에 진행 중이던 일을 말하고, 부정문·의문문·짧은 대답을 만듭니다.",
    grammarTopicId: "past-continuous",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:past-continuous"], sentence: "At 8 p.m. yesterday, my parents ___ watching the news.",
        answers: ["were"], traps: { was: "주어가 복수(my parents)이므로 were입니다.", are: "yesterday는 과거라 were입니다." },
        feedback: fb("복수 주어에는 were + -ing를 씁니다.", "They / We / You + were + -ing", "I / He / She / It + was + -ing.", "My friends were waiting outside.", "친구들이 밖에서 기다리고 있었다."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:past-continuous"], sentence: "I was watch TV when you called.",
        answers: ["I was watching TV when you called"],
        feedback: fb("과거진행형은 was + 동사-ing입니다. -ing를 빠뜨리면 안 됩니다.", "was / were + 동사-ing", "be동사와 -ing, 두 조각이 모두 필요합니다.", "I was sleeping when you called.", "네가 전화했을 때 나는 자고 있었어."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:past-continuous"], prompt: "A: What were you doing at midnight? B: ___",
        options: [
          { text: "I slept.", why: "질문이 진행 중이던 일을 묻고 있으므로 과거진행형으로 답합니다." },
          { text: "I was sleeping.", why: "정답. 자정이라는 순간에 진행 중이던 일입니다." },
          { text: "I am sleeping.", why: "현재진행형이라 과거의 질문과 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("What were you doing?에는 I was + -ing로 답합니다.", "What were you doing? → I was …ing.", "질문의 시제를 그대로 따라가세요.", "What were you doing at 3? I was studying.", "3시에 뭐 하고 있었어? 공부하고 있었어."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:past-continuous"], instruction: "Make it negative.", source: "She was listening to the teacher.",
        answers: ["She wasn't listening to the teacher", "She was not listening to the teacher"],
        feedback: fb("부정은 was 뒤에 not을 붙여 wasn't + -ing입니다.", "wasn't / weren't + -ing", "didn't + -ing ✗ (She didn't listening).", "They weren't paying attention.", "그들은 집중하고 있지 않았다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:past-continuous"], instruction: "Make a question.", source: "They were playing football.",
        answers: ["Were they playing football?", "Were they playing football"],
        feedback: fb("의문문은 Were/Was를 주어 앞으로 보냅니다.", "Were + 주어 + -ing?", "짧은 대답: Yes, they were. / No, they weren't.", "Was it raining?", "비 오고 있었어?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:past-continuous"], ko: "사고가 났을 때 그는 너무 빨리 운전하고 있었다.",
        words: ["He", "was", "driving", "too", "fast", "when", "the", "accident", "happened"], answers: ["He was driving too fast when the accident happened"],
        feedback: fb("진행 중이던 배경은 과거진행형, 사고는 과거형입니다.", "was + -ing … when + 과거형", "too fast = 너무 빨리.", "She was talking on the phone when she fell.", "그녀는 통화하다가 넘어졌다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-continuous"], source: "어젯밤 9시에 나는 저녁을 요리하고 있었다.",
        answers: ["At 9 last night, I was cooking dinner", "I was cooking dinner at 9 last night", "At nine last night, I was cooking dinner", "I was cooking dinner at nine last night", "At 9 p.m. last night, I was cooking dinner", "I was making dinner at 9 last night", "At 9 last night I was cooking dinner"],
        feedback: fb("특정 시각에 진행 중이던 일은 was + -ing입니다.", "At + 시각, I was …ing.", "last night 앞에 시각을 두면 순간이 분명해집니다.", "At 6 this morning, I was running.", "오늘 아침 6시에 나는 달리고 있었다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: was + -ing rhythm", titleKo: "발음: 과거진행형 리듬",
    objective: "문장 가운데의 was / were를 약하게 /wəz/, /wər/로 말하고, -ing를 [그] 없이 이어 말하며, 짧은 대답에서는 강형을 씁니다.",
    pronunciationId: "past-continuous-rhythm",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:past-continuous-rhythm"], prompt: "In 'I was WALKing home', how is 'was' usually said?",
        options: [
          { text: "Weak and short: /wəz/", why: "정답. 문장 가운데의 was는 약하게 말합니다." },
          { text: "Strong and long: /wʌz/", why: "강형은 짧은 대답이나 강조할 때만 씁니다." },
          { text: "It is silent.", why: "약하게 말하지만 소리가 사라지지는 않습니다." },
        ],
        answer: 0,
        feedback: fb("과거진행형의 was는 동사를 돕는 기능어라 약형 /wəz/로 말합니다.", "I was WALKing → /aɪ wəz ˈwɔːkɪŋ/", "강세는 walking의 WALK에 둡니다.", "It was RAINing.", "비가 오고 있었다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:past-continuous-rhythm"], prompt: "A: Were you sleeping? B: Yes, I ___. How is the last word said?",
        options: [
          { text: "Weak: /wəz/", why: "문장 끝 짧은 대답에서는 약형을 쓰지 않습니다." },
          { text: "Strong: /wʌz/", why: "정답. 짧은 대답의 was는 강형입니다." },
          { text: "Yes, I wasing.", why: "짧은 대답에는 -ing를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("문장 끝에 오는 was는 강형 /wʌz/로 말합니다.", "Yes, I WAS. / No, I WASn't.", "문장 끝 기능어는 약해지지 않습니다.", "Were they there? Yes, they WERE.", "그들이 거기 있었어? 응, 있었어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:past-continuous-rhythm", "listening"],
        audio: "She was eating lunch.", options: ["She was eating lunch.", "She is eating lunch."], answers: ["She was eating lunch."],
        feedback: fb("was_eating은 /z/가 이어져 [워지팅]처럼 들립니다.", "was_eating → [워지팅]", "약형 was를 놓치면 현재형으로 착각하기 쉽습니다.", "He was opening the door.", "그는 문을 열고 있었다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:past-continuous-rhythm", "listening"],
        audio: "They were waiting outside.",
        answers: ["They were waiting outside"],
        feedback: fb("약형 were /wər/는 [워]처럼 짧게 들립니다.", "they were WAITing → [데이워웨이팅]", "듣기에서 동사의 -ing가 들리면 앞의 was/were를 떠올리세요.", "We were walking home.", "우리는 집으로 걷고 있었다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:past-continuous-rhythm", "speaking"],
        target: "I was walking home when it started to rain.",
        feedback: fb("was는 약하게, WALK와 HOME, RAIN에 강세를 두세요. home 뒤에서 살짝 올렸다가 rain에서 내립니다.", "I was WALKing HOME ↗ when it STARTed to RAIN ↘", "walking의 -ing 뒤에 [그]를 붙이지 마세요.", "I was cooking when you called.", "네가 전화했을 때 요리하고 있었어."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:past-continuous-rhythm", "speaking"],
        target: "What were you doing at midnight?",
        feedback: fb("what were you는 [와러뤼유]처럼 빠르게 이어 말하고 DOing과 MIDnight에 강세를 둡니다.", "what were you DOing at MIDnight ↘", "Wh-의문문은 끝을 내립니다.", "Where were you going?", "어디 가는 중이었어?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "What were you doing?", titleKo: "말하기: 그때 뭐 하고 있었어?",
    objective: "과거의 특정 시각이나 사건이 일어났을 때 무엇을 하고 있었는지 과거진행형으로 말하고, 짧은 대답으로 응답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:past-continuous"],
        target: "What were you doing at eight o'clock last night?",
        feedback: fb("특정 시각에 무엇을 하고 있었는지 묻는 기본 질문입니다.", "What were you doing at …?", "were you는 [워유]처럼 약하게 이어 말합니다.", "What were you doing this time yesterday?", "어제 이 시간에 뭐 하고 있었어?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-continuous"],
        target: "What were you doing at eight o'clock last night?", promptKo: "어젯밤 8시에 하고 있던 일을 I was + -ing로 말하세요.",
        requirements: [
          { pattern: "\\b(i was|i wasn't|we were)\\b", label: "I was / We were" },
          { pattern: "\\b\\w+ing\\b", label: "동사-ing" },
        ],
        feedback: fb("I was + 동사-ing로 그 순간 진행 중이던 일을 말합니다.", "I was …ing.", "누구와, 어디서를 덧붙이면 대화가 이어집니다.", "I was watching a drama with my sister.", "동생이랑 드라마 보고 있었어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-continuous"],
        target: "Were you sleeping when I called you this morning?", promptKo: "Yes, I was. 또는 No, I wasn't.로 답하고, 실제로 하던 일을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i was|no,? i wasn't|no,? i was not)\\b", label: "Yes, I was / No, I wasn't" },
        ],
        feedback: fb("Was/Were 질문에는 Yes, I was. / No, I wasn't.로 짧게 답합니다.", "No, I wasn't. I was …ing.", "짧은 대답의 was는 강형으로 말하세요.", "No, I wasn't. I was taking a shower.", "아니, 샤워하고 있었어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:when-while"],
        target: "Where were you when you heard the big news?", promptKo: "그때 하고 있던 일을 과거진행형으로, 소식을 들은 순간을 when + 과거형으로 말하세요.",
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형 (was / were + -ing)" },
          { pattern: "\\b(when|while)\\b", label: "when / while" },
        ],
        feedback: fb("배경은 과거진행형, 순간의 사건은 when + 과거형으로 말합니다.", "I was …ing when I heard …", "where 질문이라 장소(at work, on the bus)를 넣으면 더 좋습니다.", "I was sitting on the bus when I read the news.", "버스에 앉아 있다가 그 소식을 읽었어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-continuous"],
        target: "What was everyone doing when you got home yesterday?", promptKo: "가족이나 룸메이트가 각자 하고 있던 일을 was / were + -ing로 두 가지 말하세요.",
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형" },
          { pattern: "\\b(and|while)\\b", label: "두 가지 연결 (and / while)" },
        ],
        feedback: fb("여러 사람이 동시에 하던 일은 과거진행형 두 개를 and나 while로 연결합니다.", "My mom was …ing and my dad was …ing.", "주어마다 was / were를 맞추세요.", "My dad was cooking and my brother was sleeping.", "아빠는 요리하고 계셨고 동생은 자고 있었어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:past-continuous"],
        audio: "I wasn't sleeping. I was reading a book.",
        answers: ["I wasn't sleeping. I was reading a book", "I wasn't sleeping I was reading a book", "I was not sleeping. I was reading a book"],
        feedback: fb("wasn't는 강하게, 두 번째 문장의 was는 약하게 들립니다.", "I WASn't SLEEPing. I was READing.", "부정과 정정을 대조 강세로 구별하세요.", "I wasn't working. I was resting.", "일하던 게 아니라 쉬고 있었어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Emergencies", titleKo: "응급 상황 어휘",
    objective: "응급 상황에서 필요한 단어(emergency, ambulance, fire, police, witness, rescue)와 신고할 때 쓰는 표현을 익힙니다.",
    vocabIds: ["emergency", "ambulance", "fire", "police", "witness", "rescue"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:police"], prompt: "Choose the correct sentence.",
        options: [
          { text: "The police is coming.", why: "police는 항상 복수 취급이라 is가 아니라 are입니다." },
          { text: "The police are coming.", why: "정답. police는 복수 동사를 씁니다." },
          { text: "A police is coming.", why: "한 명은 a police officer라고 합니다." },
        ],
        answer: 1,
        feedback: fb("police는 집단을 가리키는 복수 명사입니다.", "The police are … / a police officer", "강세는 po-LICE.", "The police are asking questions.", "경찰이 질문을 하고 있다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:ambulance"], sentence: "He's badly hurt. Call an ___!",
        answers: ["ambulance"], traps: { police: "다친 사람에게는 구급차가 필요합니다. 그리고 경찰은 the police입니다.", taxi: "응급 상황에는 구급차를 부릅니다." },
        feedback: fb("다친 사람이 있으면 Call an ambulance!", "Call an ambulance!", "ambulance는 모음으로 시작해서 an을 씁니다.", "The ambulance took her to hospital.", "구급차가 그녀를 병원에 데려갔다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:fire"], sentence: "Last night fire happened in my building.",
        answers: ["Last night there was a fire in my building", "There was a fire in my building last night", "Last night, there was a fire in my building", "Last night a fire broke out in my building"],
        feedback: fb("'불이 났다'는 There was a fire 또는 A fire broke out입니다.", "There was a fire …", "fire happened는 영어에서 쓰지 않는 표현입니다.", "There was a fire at the school.", "학교에 불이 났다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:emergency"], sentence: "In an ___, use the stairs, not the elevator.",
        answers: ["emergency"], traps: { accident: "'비상시에'는 in an emergency입니다.", danger: "in danger는 '위험에 처한'이라는 다른 표현입니다." },
        feedback: fb("'비상시에'는 in an emergency입니다.", "in an emergency", "emergency exit = 비상구.", "In an emergency, break the glass.", "비상시에는 유리를 깨세요."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:witness"], prompt: "A witness is a person who…",
        options: [
          { text: "saw something happen, for example an accident.", why: "정답. 목격자는 사건을 직접 본 사람입니다." },
          { text: "helps doctors in a hospital.", why: "그것은 nurse에 가깝습니다." },
          { text: "drives an ambulance.", why: "그것은 ambulance driver / paramedic입니다." },
        ],
        answer: 0,
        feedback: fb("witness는 사건을 직접 본 사람(목격자), 또는 '목격하다'라는 동사입니다.", "a witness / witness an accident", "경찰이 목격자에게 묻는 질문: What did you see?", "Did anyone witness the crash?", "충돌을 본 사람 있어요?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:rescue"], ko: "소방관들이 불타는 집에서 아이를 구조했다.",
        words: ["Firefighters", "rescued", "a", "child", "from", "the", "burning", "house"], answers: ["Firefighters rescued a child from the burning house"],
        feedback: fb("rescue A from B = B에서 A를 구조하다.", "rescue someone from …", "burning = 불타고 있는.", "They rescued a man from the river.", "그들은 강에서 남자를 구조했다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:police", "vocab:emergency"], source: "경찰에 신고했어요?",
        answers: ["Did you call the police?", "Have you called the police?", "Did you call the police", "Did you report it to the police?"],
        feedback: fb("'경찰에 신고하다'는 call the police입니다.", "call the police / call an ambulance", "report it to the police는 조금 더 격식 있는 표현입니다.", "I called the police right away.", "바로 경찰에 신고했어요."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "when vs while", titleKo: "when과 while",
    objective: "while + 과거진행형(긴 배경)과 when + 과거형(짧은 사건)을 구별해 두 가지 일을 한 문장으로 연결합니다.",
    grammarTopicId: "when-while",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:when-while"], sentence: "___ I was jogging in the park, I saw a famous actor.",
        answers: ["While", "As"], traps: { When: "When 뒤에 과거진행형도 가능하지만, 긴 배경에는 While이 가장 자연스럽습니다.", During: "during 뒤에는 명사가 옵니다: during my run." },
        feedback: fb("길게 이어지던 일(jogging) 앞에는 while을 씁니다.", "While + 과거진행형, 과거형", "during + 명사 / while + 주어 + 동사.", "While I was waiting, I read a book.", "기다리는 동안 책을 읽었다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:when-while"], sentence: "I was having a shower ___ the doorbell rang.",
        answers: ["when"], traps: { while: "짧게 일어난 사건(rang) 앞에는 when입니다.", during: "during 뒤에는 명사가 옵니다." },
        feedback: fb("진행 중인 일 뒤에 끼어든 짧은 사건은 when + 과거형입니다.", "과거진행형 + when + 과거형", "'~하고 있는데 (갑자기)'로 해석됩니다.", "We were eating when the lights went out.", "밥을 먹고 있는데 불이 나갔다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:when-while"], sentence: "While I was cooking, the phone was ringing.",
        answers: ["While I was cooking, the phone rang", "While I was cooking the phone rang", "The phone rang while I was cooking"],
        feedback: fb("요리는 긴 배경, 전화가 울린 것은 짧은 사건이라 과거형(rang)입니다.", "While + 과거진행형, 과거형", "사건 쪽을 진행형으로 쓰면 동시 진행처럼 들립니다.", "While I was driving, a cat ran across the road.", "운전하는데 고양이가 길을 건너 뛰어갔다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:when-while"], prompt: "Which sentence means the two actions happened at the same time, for a long time?",
        options: [
          { text: "While I was studying, my sister was playing the piano.", why: "정답. 두 동작이 모두 과거진행형으로 동시에 이어졌습니다." },
          { text: "I was studying when my sister started playing the piano.", why: "피아노는 공부 도중에 시작된 사건입니다." },
          { text: "When I finished studying, my sister played the piano.", why: "공부가 끝난 뒤 차례로 일어난 일입니다." },
        ],
        answer: 0,
        feedback: fb("두 가지 일이 같은 시간 동안 이어졌다면 둘 다 과거진행형 + while입니다.", "While A was …ing, B was …ing.", "한쪽만 진행형이면 배경 + 사건 구조입니다.", "While he was talking, I was taking notes.", "그가 말하는 동안 나는 메모하고 있었다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:when-while"], instruction: "Join the sentences with 'while'.", source: "I was walking to school. I found a wallet.",
        answers: ["While I was walking to school, I found a wallet", "While I was walking to school I found a wallet", "I found a wallet while I was walking to school"],
        feedback: fb("긴 배경(walking) 쪽에 while을 붙입니다.", "While I was …ing, I + 과거형.", "While 절이 앞에 오면 쉼표를 찍습니다.", "While I was shopping, I lost my bag.", "쇼핑하다가 가방을 잃어버렸다."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:when-while"], instruction: "Join the sentences with 'when'.", source: "We were playing tennis. It started to rain.",
        answers: ["We were playing tennis when it started to rain", "When it started to rain, we were playing tennis", "We were playing tennis when it started raining"],
        feedback: fb("짧은 사건(started) 쪽에 when을 붙입니다.", "과거진행형 + when + 과거형", "start to rain = start raining.", "They were swimming when the storm came.", "그들이 수영하고 있는데 폭풍이 왔다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:when-while"], source: "나는 영화를 보다가 잠들었다.",
        answers: ["I fell asleep while I was watching a movie", "I fell asleep while I was watching the movie", "While I was watching a movie, I fell asleep", "While I was watching the movie, I fell asleep", "I fell asleep while watching a movie", "I fell asleep while watching the movie", "I fell asleep while I was watching a film"],
        feedback: fb("'~하다가'는 while + 과거진행형으로 옮깁니다.", "I fell asleep while I was …ing.", "fall asleep = 잠들다 (과거형 fell).", "I fell asleep while I was reading.", "책을 읽다가 잠들었다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a strange night", titleKo: "읽기: 이상한 밤",
    objective: "야근하던 밤에 일어난 짧은 이야기를 읽고, 과거진행형(배경)과 과거형(사건)으로 이야기의 흐름을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: NIGHT, question: "What was the weather like that night?",
        options: [
          { text: "It was snowing.", why: "눈(snow)이 아니라 비입니다. It was raining heavily가 단서입니다." },
          { text: "It was raining heavily.", why: "정답: 'It was raining heavily.'" },
          { text: "It was hot and sunny.", why: "밤 11시였고 비가 오고 있었습니다." },
        ],
        answer: 1,
        feedback: fb("이야기의 첫 부분은 과거진행형으로 배경(날씨, 상황)을 보여 줍니다.", "It was raining heavily.", "heavily = (비가) 세차게.", "It was snowing when we left.", "우리가 나갈 때 눈이 오고 있었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:when-while"], passage: NIGHT, question: "What was the writer doing when the lights went out?",
        options: [
          { text: "Packing a bag", why: "정답: 'I was packing my bag when suddenly all the lights went out.'" },
          { text: "Walking down the stairs", why: "계단을 내려간 것은 불이 나간 다음입니다." },
          { text: "Drinking coffee", why: "커피는 이야기 마지막에 마셨습니다." },
        ],
        answer: 0,
        feedback: fb("when 앞의 과거진행형이 사건이 일어난 순간 하던 일입니다.", "I was packing … when the lights went out.", "Suddenly가 사건의 시작을 알립니다.", "I was typing when my computer crashed.", "타자를 치고 있는데 컴퓨터가 멈췄다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:when-while"], passage: NIGHT, question: "When did the writer hear the strange noise?",
        options: [
          { text: "While they were walking down the stairs", why: "정답: 'While I was walking down the stairs, I heard a strange noise.'" },
          { text: "While they were sleeping", why: "작가는 사무실에서 일하고 있었습니다." },
          { text: "When they arrived at the office", why: "사무실에서는 이미 일하고 있었습니다. While I was walking down the stairs가 소리를 들은 때입니다." },
        ],
        answer: 0,
        feedback: fb("while 뒤가 배경, 콤마 뒤가 그 도중에 일어난 사건입니다.", "While I was …ing, I heard …", "hear(들리다) 같은 순간 동작은 과거형입니다.", "While I was walking, I heard music.", "걷다가 음악 소리를 들었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: NIGHT, question: "Why didn't the security guard answer his phone?",
        options: [
          { text: "He was sleeping at home.", why: "그는 건물 안 3층에 있었습니다." },
          { text: "He was stuck behind a closed door, trying to fix the electricity.", why: "정답: 'He was trying to fix the electricity, and the door closed behind him.'" },
          { text: "He was angry with the writer.", why: "그는 웃고 있었습니다." },
        ],
        answer: 1,
        feedback: fb("이야기의 반전은 뒷부분에 나옵니다. 문을 두드리던 사람이 경비원이었습니다.", "He was trying to …, and the door closed behind him.", "질문의 답이 한 문장에 바로 없으면 앞뒤 문장을 합쳐 보세요.", "He was trying to call me, but my phone was off.", "그가 전화하려 했지만 내 폰이 꺼져 있었다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: NIGHT, question: "How did the story end?",
        options: [
          { text: "The writer called the police.", why: "경찰은 나오지 않습니다." },
          { text: "The lights came back on and they had coffee together.", why: "정답: 'the lights came back on, and we drank hot coffee together in the lobby.'" },
          { text: "The writer stayed in the office all night.", why: "밤새 있었다는 말은 없습니다. 10분 뒤 불이 들어오고 로비에서 커피를 마셨습니다." },
        ],
        answer: 1,
        feedback: fb("이야기의 마지막 사건들은 과거형으로 이어집니다.", "came back on / drank", "come back on = (전기가) 다시 들어오다.", "The power came back on after an hour.", "한 시간 뒤에 전기가 다시 들어왔다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:past-continuous"], source: "My heart was beating fast.",
        answers: ["내 심장이 빠르게 뛰고 있었다", "심장이 빠르게 뛰고 있었다", "가슴이 빨리 뛰고 있었다", "심장이 빨리 뛰고 있었다", "내 심장이 빨리 뛰고 있었다", "가슴이 두근거리고 있었다", "심장이 두근거리고 있었다"],
        feedback: fb("was beating은 '뛰고 있었다'라는 진행 중인 상태입니다.", "was + -ing = ~하고 있었다", "긴장되는 장면을 묘사할 때 자주 쓰는 문장입니다.", "My hands were shaking.", "손이 떨리고 있었다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a witness report", titleKo: "듣기: 목격자 진술",
    objective: "경찰에게 사고를 설명하는 목격자의 진술을 듣고, 누가 무엇을 하고 있었는지와 무슨 일이 일어났는지를 구별합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:past-continuous"],
        audio: "I was standing at the bus stop at about five o'clock.",
        answers: ["I was standing at the bus stop at about five o'clock", "I was standing at the bus stop at about 5 o'clock", "I was standing at the bus stop at about five oclock"],
        feedback: fb("목격자 진술은 '그때 나는 어디서 무엇을 하고 있었다'로 시작합니다.", "I was standing at … at about …", "at about = 대략 ~시쯤.", "I was sitting in a café at about noon.", "나는 정오쯤 카페에 앉아 있었다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:when-while"],
        audio: "A young man was crossing the road when a red car came around the corner.", options: ["The man was driving the red car.", "The man was crossing the road.", "The man was waiting at the bus stop."], answers: ["The man was crossing the road."],
        feedback: fb("when 앞이 진행 중이던 일(길을 건너던 중), 뒤가 끼어든 사건(차가 나타남)입니다.", "was crossing … when … came", "come around the corner = 모퉁이를 돌아 나타나다.", "I was crossing the street when the light changed.", "길을 건너는데 신호가 바뀌었다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:suddenly"],
        audio: "The driver was looking at his phone. He wasn't watching the road.", options: ["The driver was careful.", "The driver wasn't paying attention.", "The driver was talking to a passenger."], answers: ["The driver wasn't paying attention."],
        feedback: fb("looking at his phone, wasn't watching the road = 주의를 기울이지 않았다.", "wasn't watching = wasn't paying attention", "부정 wasn't는 강하게 들립니다.", "She wasn't looking where she was going.", "그녀는 앞을 보지 않고 가고 있었다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:injured"],
        audio: "Luckily, the man wasn't badly injured.",
        answers: ["Luckily, the man wasn't badly injured", "Luckily the man wasn't badly injured", "Luckily, the man was not badly injured"],
        feedback: fb("badly injured = 심하게 다친. wasn't와 함께 '크게 다치지 않았다'입니다.", "wasn't badly injured", "Luckily = 다행히.", "Luckily, nobody was hurt.", "다행히 아무도 다치지 않았다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:ambulance"],
        audio: "I called an ambulance, and another woman called the police.", options: ["The speaker called the police.", "The speaker called an ambulance.", "Nobody called for help."], answers: ["The speaker called an ambulance."],
        feedback: fb("I called an ambulance가 말하는 사람이 한 일입니다.", "call an ambulance / call the police", "누가(I / another woman) 무엇을 했는지 주어를 잘 들으세요.", "I called the police and waited.", "경찰에 신고하고 기다렸다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-continuous"],
        target: "Thank you. And what were you doing when the accident happened?", promptKo: "경찰관에게 사고가 났을 때 내가 하고 있던 일을 과거진행형으로 말하세요.",
        requirements: [
          { pattern: "\\b(i was|i wasn't) \\w+ing\\b", label: "I was + -ing" },
        ],
        feedback: fb("목격자 진술은 I was + -ing로 그 순간의 내 상황을 먼저 말합니다.", "I was …ing when …", "장소와 시각을 함께 말하면 더 정확한 진술이 됩니다.", "I was waiting for the bus when I saw it.", "버스를 기다리다가 그걸 봤어요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: an unexpected moment", titleKo: "쓰기: 뜻밖의 순간",
    objective: "뜻밖의 일이 일어났던 순간을 과거진행형(배경)과 과거형(사건), when / while, suddenly로 짧은 이야기로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:past-continuous"], prompt: "Which sentence is the best opening for a story?",
        options: [
          { text: "It was a cold Saturday morning, and I was walking my dog in the park.", why: "정답. 시간·날씨·하던 일로 배경을 깔아 줍니다." },
          { text: "I walked my dog.", why: "정보가 적어 장면이 그려지지 않습니다." },
          { text: "The end.", why: "이야기의 끝맺음입니다." },
        ],
        answer: 0,
        feedback: fb("좋은 이야기의 첫 문장은 언제, 어디서, 무엇을 하고 있었는지 보여 줍니다.", "It was … and I was …ing …", "과거진행형은 독자를 장면 안으로 데려가는 역할을 합니다.", "It was late, and everyone was sleeping.", "늦은 시간이었고 모두가 자고 있었다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:when-while"], sentence: "While I was waiting for the train I was seeing my old teacher.",
        answers: ["While I was waiting for the train, I saw my old teacher", "While I was waiting for the train I saw my old teacher", "I saw my old teacher while I was waiting for the train"],
        feedback: fb("본 것은 짧은 사건이라 과거형(saw)이고, While 절 뒤에 쉼표를 찍습니다.", "While I was …ing, I saw …", "see는 진행형으로 잘 쓰지 않는 동사입니다.", "While I was waiting, I saw a friend.", "기다리다가 친구를 봤다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:past-continuous", "grammar:when-while"],
        prompt: "Write a short story (5–8 sentences) about an unexpected moment in your life.",
        promptKo: "살면서 겪은 뜻밖의 순간을 5~8문장으로 쓰세요. 과거진행형으로 배경을 깔고, when 또는 while과 suddenly로 사건을 넣고, 마지막에 어떻게 끝났는지 쓰세요.",
        minWords: 50,
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형 (was / were + -ing)" },
          { pattern: "\\b(when|while)\\b", label: "when / while" },
          { pattern: "\\b(suddenly|all of a sudden)\\b", label: "suddenly" },
          { pattern: "\\b(in the end|finally|later|after that)\\b", label: "결말 표현 (In the end / Finally)" },
        ],
        sample: "It was a hot day last August, and I was sitting on a crowded subway train. I was listening to music and reading the news on my phone. Suddenly, the train stopped between two stations and the lights went out. While everyone was looking around nervously, a little girl started to sing a song. Soon, all the passengers were laughing and clapping. In the end, the train started again after ten minutes, and I got off with a big smile.",
        feedback: fb("과거진행형으로 장면을 깔고, Suddenly와 when / while로 사건을 넣고, In the end로 마무리하면 생생한 짧은 이야기가 됩니다.", "배경(was …ing) → Suddenly, 사건(과거형) → In the end, …", "감정(I was so surprised)을 한 문장 넣으면 더 좋습니다.", "In the end, it was the best day of the trip.", "결국 그날이 여행에서 가장 좋은 날이었다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 8 exam", titleKo: "8단원 시험",
    objective: "A2 8단원의 사고·응급 상황 어휘, 과거진행형, when / while, 과거진행형 리듬, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:past-continuous"], sentence: "My brother ___ playing games at midnight.",
        answers: ["was"], traps: { were: "단수 주어(my brother)에는 was입니다.", is: "at midnight(어젯밤)은 과거입니다." },
        feedback: fb("단수 주어에는 was + -ing입니다.", "He / She / It + was + -ing", "my brother = he.", "My sister was studying all night.", "누나는 밤새 공부하고 있었다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:when-while"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I was cooking when I burned my hand.", why: "정답. 요리는 배경, 손을 덴 것은 짧은 사건입니다." },
          { text: "I cooked when I was burning my hand.", why: "배경과 사건의 시제가 뒤바뀌었습니다." },
          { text: "While I burned my hand, I was cooking.", why: "while 뒤에는 긴 배경(과거진행형)이 와야 합니다." },
        ],
        answer: 0,
        feedback: fb("긴 배경은 과거진행형, 끼어든 사건은 when + 과거형입니다.", "was …ing when + 과거형", "while을 쓰려면: While I was cooking, I burned my hand.", "I was running when I fell.", "달리다가 넘어졌다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:past-continuous"], sentence: "They was waiting for the ambulance.",
        answers: ["They were waiting for the ambulance"],
        feedback: fb("they에는 were를 씁니다.", "They were …ing.", "주어를 먼저 보고 was / were를 고르세요.", "We were waiting for the police.", "우리는 경찰을 기다리고 있었다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:drop"], sentence: "Be careful! Don't ___ the glasses.",
        answers: ["drop"], traps: { fall: "fall은 목적어를 받지 않습니다. 물건을 떨어뜨리는 것은 drop.", slip: "slip은 사람이 미끄러지는 것입니다." },
        feedback: fb("물건을 떨어뜨리는 것은 drop입니다.", "drop something", "과거형 dropped.", "I dropped my keys.", "열쇠를 떨어뜨렸다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:police"], prompt: "Which is correct?",
        options: [
          { text: "The police was here.", why: "police는 복수 취급이라 were를 씁니다." },
          { text: "The police were here.", why: "정답." },
          { text: "A police were here.", why: "한 명은 a police officer입니다." },
        ],
        answer: 1,
        feedback: fb("police는 항상 복수 동사를 씁니다.", "The police are / were …", "한 명: a police officer.", "The police were very helpful.", "경찰이 아주 도움이 됐다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:when-while"], instruction: "Join with 'while'.", source: "She was talking on the phone. She missed her stop.",
        answers: ["While she was talking on the phone, she missed her stop", "While she was talking on the phone she missed her stop", "She missed her stop while she was talking on the phone"],
        feedback: fb("긴 배경(talking) 쪽에 while을 붙입니다.", "While + 과거진행형, 과거형", "miss one's stop = 내릴 정류장을 놓치다.", "While I was sleeping, I missed my stop.", "자다가 내릴 역을 지나쳤다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "pron:past-continuous-rhythm"],
        audio: "What were you doing when the fire started?",
        answers: ["What were you doing when the fire started?", "What were you doing when the fire started"],
        feedback: fb("what were you는 약하게 이어져 [와러뤼유]처럼 들립니다.", "What were you doing when …?", "목격자에게 묻는 대표 질문입니다.", "What were you doing when I called?", "내가 전화했을 때 뭐 하고 있었어?"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: NIGHT, question: "Who was knocking on the door?",
        options: [
          { text: "A police officer", why: "경찰은 나오지 않습니다." },
          { text: "The security guard", why: "정답: 'It was the security guard!'" },
          { text: "The writer's friend", why: "친구는 나오지 않습니다. 문을 열자 It was the security guard!라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("It was …! 문장이 수수께끼의 답을 알려 줍니다.", "It was the security guard!", "이야기의 반전은 짧은 문장으로 강조하는 경우가 많습니다.", "It was my mom on the phone.", "전화한 사람은 엄마였다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:past-continuous-rhythm", "speaking"],
        target: "While I was crossing the road, I saw the accident.",
        feedback: fb("was는 약하게, CROSS·ROAD·SAW·ACcident에 강세를 두세요. road 뒤에서 살짝 올렸다가 끝에서 내립니다.", "While I was CROSSing the ROAD ↗, I SAW the ACcident ↘", "-ing 뒤에 [그]를 붙이지 마세요.", "While I was walking, I saw a friend.", "걷다가 친구를 봤다."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:past-continuous"],
        prompt: "Describe what three people were doing at 7 p.m. yesterday.",
        promptKo: "어제 저녁 7시에 세 사람(나, 가족, 친구 등)이 각각 무엇을 하고 있었는지 과거진행형으로 쓰세요.",
        minWords: 20,
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형" },
          { pattern: "\\b(and|while)\\b", label: "and / while 연결" },
        ],
        sample: "At 7 p.m. yesterday, I was cooking pasta in the kitchen. My mom was watching the news, and my brother was talking to his friend on the phone.",
        feedback: fb("특정 시각에 각자 하던 일을 과거진행형으로 나열합니다.", "At 7 p.m., A was …ing, and B was …ing.", "주어마다 was / were를 맞추세요.", "At 7, my dad was working and my cat was sleeping.", "7시에 아빠는 일하고 계셨고 고양이는 자고 있었다."),
      },
    ],
  },
];
