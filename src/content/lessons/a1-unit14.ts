import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u14";

const DIARY =
  "Friday, 14 June\nWhat a day! The weather was terrible this morning, and the buses were very late, so I wasn't on time for my first class. My teacher wasn't angry, but I was embarrassed.\nAt lunchtime I was nervous because there was a maths test in the afternoon. In the end, it wasn't difficult at all!\nIn the evening my cousins were at our house for dinner. There were nine people at the table, and it was really noisy. I was tired, but I was happy. It was a good day after all.";

export const a1Unit14: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Past time expressions", titleKo: "과거 시간 표현",
    objective: "yesterday, ago, last night, then 같은 과거 시간 표현과 born, busy를 익히고 전치사 없이 쓰는 규칙을 확인합니다.",
    vocabIds: ["yesterday", "ago", "last-night", "then", "born", "busy"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:ago"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I was in Japan ago two years.", why: "ago는 기간 뒤에 옵니다." },
          { text: "I was in Japan two years ago.", why: "정답." },
          { text: "I was in Japan before two years.", why: "'~전에'를 before로 옮기는 흔한 실수입니다." },
        ],
        answer: 1,
        feedback: fb("기간 + ago = 지금부터 ~ 전에.", "two years ago", "ago 문장은 항상 과거시제.", "I saw her a week ago.", "일주일 전에 그녀를 봤다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:last-night"], sentence: "I was at home ___ night.",
        answers: ["last"], traps: { yesterday: "'어젯밤'은 last night이 자연스럽습니다.", "in last": "전치사를 쓰지 않습니다." },
        feedback: fb("어젯밤 = last night. 어제 아침/오후/저녁은 yesterday morning/afternoon/evening.", "last night / yesterday evening", "night만 예외로 last를 씁니다.", "Where were you last night?", "어젯밤에 어디 있었어?"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:born"], sentence: "I born in Daegu.",
        answers: ["I was born in Daegu"],
        feedback: fb("'태어났다'는 was/were born.", "I was born in …", "be동사를 빠뜨리지 마세요.", "My son was born in May.", "아들은 5월에 태어났다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:then"], prompt: "\"I was ten years old ___.\" (그때)",
        options: [
          { text: "than", why: "than은 비교(~보다)입니다." },
          { text: "then", why: "정답." },
          { text: "there", why: "there는 장소(거기)입니다." },
        ],
        answer: 1,
        feedback: fb("then = 그때 / 그 다음에. than = ~보다.", "then vs than", "철자 한 글자 차이로 뜻이 바뀝니다.", "Back then, we were poor.", "그때는 우리가 가난했다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:busy"], sentence: "Sorry, I can't talk now. I'm ___ with work.",
        answers: ["busy"], traps: { bussy: "철자는 busy(s 하나)입니다.", tired: "일 때문에 지금 이야기할 수 없는 상태 → busy." },
        feedback: fb("be busy with + 명사 = ~로 바쁘다.", "busy with work", "발음은 [비지].", "She was busy with her homework.", "그녀는 숙제로 바빴다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:yesterday"], ko: "어제는 일요일이었어.",
        words: ["Yesterday", "was", "Sunday"], answers: ["Yesterday was Sunday"],
        feedback: fb("yesterday가 주어로 쓰였습니다. 요일 앞에는 관사가 없습니다.", "Yesterday was Sunday.", "'오늘은 월요일'은 Today is Monday.", "Yesterday was my birthday.", "어제는 내 생일이었어."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ago"], source: "그는 10분 전에 여기 있었어.",
        answers: ["He was here ten minutes ago", "He was here 10 minutes ago"],
        feedback: fb("장소 here + 시간 ten minutes ago.", "He was here … ago.", "장소 → 시간 순서.", "She was here an hour ago.", "그녀는 한 시간 전에 여기 있었어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "was and were", titleKo: "was와 were",
    objective: "주어에 따라 was와 were를 고르고, 부정문(wasn't/weren't)과 There was/were를 바르게 씁니다.",
    grammarTopicId: "was-were",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:was-were"], sentence: "My grandparents ___ farmers.",
        answers: ["were"], traps: { was: "my grandparents는 복수 → were." },
        feedback: fb("복수 주어 → were.", "They were farmers.", "are → were.", "My parents were teachers.", "부모님은 선생님이셨다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:was-were"], sentence: "You ___ right, and I was wrong.",
        answers: ["were"], traps: { was: "you는 한 사람이어도 were." },
        feedback: fb("you는 단수·복수 모두 were.", "You were right.", "You was ✗", "You were amazing!", "너 정말 멋졌어!"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:was-were"], sentence: "The film were very long.",
        answers: ["The film was very long"],
        feedback: fb("단수 명사 → was.", "The film was …", "is → was.", "The concert was great.", "콘서트 정말 좋았어."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:was-were"], instruction: "과거형으로 바꾸세요.",
        source: "We are at the beach.", answers: ["We were at the beach"],
        feedback: fb("are → were.", "We were at the beach.", "시간 표현을 붙이면 더 자연스럽습니다: … last summer.", "They were at the park.", "그들은 공원에 있었다."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:was-were"], prompt: "Choose the correct sentence.",
        options: [
          { text: "There was a lot of people at the concert.", why: "people은 복수 → There were." },
          { text: "There were a lot of people at the concert.", why: "정답." },
          { text: "It were a lot of people at the concert.", why: "'있었다'는 There was/were." },
        ],
        answer: 1,
        feedback: fb("There + was(단수·불가산) / were(복수).", "There were a lot of people.", "people은 복수 명사입니다.", "There was a lot of food.", "음식이 많았다."),
      },
      {
        id: `${U}-l2-e6`, type: "transform", tags: ["grammar:was-were"], instruction: "부정문으로 바꾸세요.",
        source: "The questions were easy.", answers: ["The questions weren't easy", "The questions were not easy"],
        feedback: fb("were + not = weren't.", "weren't easy", "부정형은 강하게 발음합니다.", "The tickets weren't expensive.", "표는 비싸지 않았다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:was-were"], source: "어제 날씨가 아주 추웠어.",
        answers: ["It was very cold yesterday", "Yesterday it was very cold", "The weather was very cold yesterday", "It was really cold yesterday"],
        feedback: fb("날씨 it + was.", "It was cold yesterday.", "It's → It was.", "It was sunny last weekend.", "지난 주말엔 화창했어."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: weak forms of was and were", titleKo: "발음: was·were 약형",
    objective: "문장 속 was /wəz/, were /wər/의 약한 발음과 짧은 대답·부정의 강한 발음을 구별합니다.",
    pronunciationId: "weak-was-were",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:weak-was-were"], prompt: "In 'I was at home', how is 'was' usually pronounced?",
        options: [
          { text: "/wəz/ — weak and short", why: "정답." },
          { text: "/wɑːz/ — strong and long", why: "문장 중간에서는 약하게 발음합니다." },
        ],
        answer: 0,
        feedback: fb("평서문 중간의 was는 약한 /wəz/.", "I wəz at HOME.", "강세는 내용어 home에.", "It wəz GREAT.", "정말 좋았어."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:weak-was-were"], prompt: "Where is 'was' strong?",
        options: [
          { text: "It was cold.", why: "문장 중간의 was는 /wəz/로 약하게 발음합니다. 짧은 대답의 끝에 올 때만 강해집니다." },
          { text: "Yes, it was.", why: "정답. 짧은 대답 끝 → 강형." },
          { text: "Was it fun?", why: "의문문 처음 → 보통 약형." },
        ],
        answer: 1,
        feedback: fb("문장 끝 짧은 대답에서는 강형 /wɑːz/.", "Yes, it WAS.", "부정 wasn't도 항상 강형.", "No, it WASN'T.", "아니, 안 그랬어."),
      },
      {
        id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:weak-was-were", "speaking"],
        target: "We were late, but it was fine.",
        feedback: fb("were /wər/, was /wəz/ 모두 짧게. LATE와 FINE에 강세.", "we wər LATE, but it wəz FINE", "were를 [웨어]로 말하지 마세요.", "They were tired, but it was fun.", "그들은 피곤했지만 재미있었어."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:weak-was-were", "listening"],
        audio: "Where were you last night?", answers: ["Where were you last night?", "Where were you last night"],
        feedback: fb("Where were you는 [웨어워류]처럼 were가 약하게 이어집니다.", "Where wər you LAST NIGHT?", "where /wer/와 were /wər/를 구별하세요.", "Where was she?", "그녀는 어디 있었어?"),
      },
      {
        id: `${U}-l3-e5`, type: "listen", mode: "choose", tags: ["pron:weak-was-were", "listening"],
        audio: "It wasn't my fault.", options: ["It was my fault.", "It wasn't my fault."], answers: ["It wasn't my fault."],
        feedback: fb("wasn't는 강하고 길게 [워즌]. t는 거의 안 들립니다.", "It WASN'T my fault.", "부정형은 강세로 구별하세요.", "It wasn't me!", "나 아니었어!"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:weak-was-were", "speaking"],
        target: "Were you at the party? Yes, I was.",
        feedback: fb("질문의 Were는 약하게 /wər/, 대답 끝 was는 강하게 /wɑːz/.", "wər you at the PAR-ty? ↗ — Yes, I WAS.", "짧은 대답은 또렷하게.", "Was it good? — Yes, it was.", "좋았어? — 응."),
      },
      {
        id: `${U}-l3-e7`, type: "listen", mode: "choose", tags: ["pron:weak-was-were", "listening"],
        audio: "They were happy.", options: ["They were happy.", "They where happy.", "They are happy."], answers: ["They were happy."],
        feedback: fb("약한 were /wər/는 [워]처럼 짧게 들립니다. are /ər/와 /w/ 유무로 구별하세요.", "they wər HAP-py", "입술이 둥글게 시작하면 were.", "We were hungry.", "우리는 배고팠다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: where were you?", titleKo: "말하기: 어디 있었어?",
    objective: "어제와 지난 주말에 어디에 있었는지, 기분이 어땠는지 was/were로 묻고 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:was-were"],
        target: "How was your weekend?",
        feedback: fb("소감을 묻는 대표 질문. was는 약하게, WEEK-end에서 내림.", "How wəz your WEEK-end? ↘", "대답: It was great / OK / boring.", "How was the trip?", "여행 어땠어?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:was-were"],
        target: "Where were you yesterday afternoon?", promptKo: "어제 오후에 있던 장소를 I was at/in …으로 말하세요.",
        requirements: [
          { pattern: "\\bi was (at|in|on)\\b", label: "I was at/in …" },
        ],
        feedback: fb("장소: I was at work / at home / in the library.", "I was at …", "at home, at work에는 관사가 없습니다.", "I was in the library.", "도서관에 있었어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:tired"],
        target: "How did you feel after work or school yesterday?", promptKo: "어제 기분을 I was + 감정 형용사로 말하고, because로 이유를 덧붙이세요.",
        requirements: [
          { pattern: "\\bi was (\\w+ )?(tired|bored|excited|nervous|angry|worried|happy|sad|hungry|busy|sleepy|relaxed|stressed|great|fine|ok)\\b", label: "I was + 감정 형용사" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("감정 + 이유: I was tired because I worked late.", "I was … because …", "-ed 형용사(bored, excited)를 쓰세요.", "I was happy because I passed the test.", "시험에 붙어서 기뻤어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:was-were"],
        target: "I was at a concert last night.", promptKo: "콘서트가 어땠는지 Was it …? 또는 How was it?으로 물어보세요.",
        requirements: [
          { pattern: "^\\s*(was it|how was it|how was the concert|was the concert|were there)\\b", label: "Was it …? / How was it?" },
        ],
        feedback: fb("Was it good? ↗ / How was it? ↘", "Was it good? / How was it?", "Did it good? ✗", "Were there many people?", "사람 많았어?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:born"],
        target: "Where and when were you born?", promptKo: "태어난 곳과 해를 I was born in …으로 말하세요.",
        requirements: [
          { pattern: "\\bi was born\\b", label: "I was born …" },
          { pattern: "\\b(19|20)\\d\\d\\b|\\b(nineteen|two thousand)\\b", label: "태어난 해" },
        ],
        feedback: fb("I was born in + 장소 + in + 연도.", "I was born in Busan in 2001.", "연도는 two thousand and one / twenty oh one.", "I was born in Seoul in 1998.", "1998년에 서울에서 태어났어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:was-were"],
        audio: "Were you at the gym this morning? No, I wasn't. I was at the hospital.", options: ["The speaker was at the gym.", "The speaker was at the hospital.", "The speaker was at home."], answers: ["The speaker was at the hospital."],
        feedback: fb("No, I wasn't. → 헬스장이 아니라 I was at the hospital.", "No, I wasn't. I was at …", "부정 뒤 정정 정보를 들으세요.", "No, we weren't. We were at home.", "아니, 우리는 집에 있었어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Feelings", titleKo: "감정 형용사",
    objective: "tired, bored, excited, nervous, angry, worried 같은 감정 형용사와 짝이 되는 전치사, -ed와 -ing의 차이를 익힙니다.",
    vocabIds: ["tired", "bored", "excited", "nervous", "angry", "worried"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:bored"], prompt: "The lesson was long and slow. You were…",
        options: [
          { text: "boring", why: "boring은 수업(원인)을 설명합니다. 사람의 감정은 bored." },
          { text: "bored", why: "정답." },
          { text: "bore", why: "bore는 동사/명사입니다." },
        ],
        answer: 1,
        feedback: fb("사람의 감정은 -ed, 원인은 -ing: The lesson was boring. I was bored.", "bored (사람) / boring (대상)", "I was boring = 내가 재미없는 사람이었다.", "The film was exciting. We were excited.", "영화가 흥미진진해서 우리는 신났다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:worried"], sentence: "My parents were ___ about me because I didn't call.",
        answers: ["worried"], traps: { worry: "be동사 뒤에는 형용사 worried.", worrying: "부모님이 느낀 감정 → worried." },
        feedback: fb("be worried about + 사람/일 = ~를 걱정하다.", "worried about", "동사로는 worry about.", "Don't worry about it.", "그거 걱정하지 마."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:angry"], sentence: "She was angry to me.",
        answers: ["She was angry with me", "She was angry at me"],
        feedback: fb("사람에게 화난 것은 angry with/at + 사람.", "angry with me", "일에 화난 것은 angry about.", "He was angry about the noise.", "그는 소음 때문에 화났다."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:nervous"], prompt: "Before a job interview, most people feel…",
        options: [
          { text: "nervous", why: "정답." },
          { text: "bored", why: "면접 전에는 지루하기보다 긴장합니다." },
          { text: "angry", why: "화날 이유가 없습니다." },
        ],
        answer: 0,
        feedback: fb("nervous = 긴장한, 불안한.", "feel nervous before …", "'신경질적인'이 아닙니다.", "I always get nervous before exams.", "시험 전엔 늘 긴장돼."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:excited"], sentence: "The children were very ___ about the school trip.",
        answers: ["excited"], traps: { exciting: "아이들이 느끼는 감정 → excited." },
        feedback: fb("be excited about + 명사.", "excited about the trip", "excited to + 동사도 가능: excited to go.", "I'm excited about my new job.", "새 직장이 기대돼."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:tired"], ko: "어제 너무 피곤해서 일찍 잤어.",
        words: ["I", "was", "so", "tired", "that", "I", "went", "to", "bed", "early"], answers: ["I was so tired that I went to bed early"],
        feedback: fb("so + 형용사 + that … = 너무 ~해서 …했다.", "so tired that …", "that은 생략할 수 있습니다.", "It was so cold that we stayed inside.", "너무 추워서 안에 있었어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:nervous"], source: "발표 전에 정말 긴장했지만 괜찮았어.",
        answers: ["I was really nervous before the presentation, but it was fine", "I was very nervous before the presentation, but it was OK", "I was really nervous before the presentation but it was fine", "I was really nervous before the presentation, but it was okay", "I was very nervous before the presentation, but it was fine", "I was really nervous before the presentation, but it went well"],
        feedback: fb("I was nervous + but it was fine.", "I was nervous …, but it was fine.", "before + 명사 = ~ 전에.", "I was worried, but it was OK.", "걱정했는데 괜찮았어."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "was/were questions", titleKo: "was·were 의문문",
    objective: "Was/Were로 시작하는 질문과 짧은 대답, Where/How/Why + was/were 질문을 만들고, did와 섞지 않습니다.",
    grammarTopicId: "was-were",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:was-were"], sentence: "Did you tired yesterday?",
        answers: ["Were you tired yesterday", "Were you tired yesterday?"],
        feedback: fb("형용사(tired) 질문은 be동사: Were you …?", "Were you tired?", "did는 동작 동사와 함께.", "Was she happy?", "그녀는 행복했어?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:was-were"], sentence: "___ your brother at the wedding?",
        answers: ["Was"], traps: { Were: "your brother는 단수 → Was.", Did: "장소(at the wedding) 질문은 be동사." },
        feedback: fb("단수 주어 질문 → Was …?", "Was your brother there?", "주어의 수를 먼저 보세요.", "Was the shop open?", "가게 열려 있었어?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:was-were"], prompt: "\"Were your friends at the party?\" — \"Yes, ___.\"",
        options: [
          { text: "they were", why: "정답." },
          { text: "they was", why: "they → were." },
          { text: "they did", why: "be동사 질문에는 be동사로 답합니다." },
        ],
        answer: 0,
        feedback: fb("Were …? — Yes, they were. / No, they weren't.", "Yes, they were.", "짧은 대답의 were는 강하게.", "Was it hot? — No, it wasn't.", "더웠어? — 아니."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:was-were"], instruction: "의문문으로 바꾸세요.",
        source: "The museum was closed.", answers: ["Was the museum closed?", "Was the museum closed"],
        feedback: fb("was를 주어 앞으로.", "Was the museum closed?", "closed는 형용사처럼 쓰였습니다.", "Were the shops open?", "가게들 열려 있었어?"),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:was-were", "grammar:wh-questions"], sentence: "Why ___ you late this morning?",
        answers: ["were"], traps: { was: "you → were.", did: "late는 형용사라 be동사." },
        feedback: fb("Wh- + was/were + 주어?", "Why were you late?", "대답: Because the bus was late.", "Where were they?", "그들은 어디 있었어?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:was-were"], prompt: "Which question is correct?",
        options: [
          { text: "Where did you were?", why: "did와 were를 함께 쓰지 않습니다." },
          { text: "Where was you?", why: "주어가 you이면 한 사람이어도 was가 아니라 were를 씁니다." },
          { text: "Where were you?", why: "정답." },
        ],
        answer: 2,
        feedback: fb("장소 질문은 Where + was/were + 주어?", "Where were you?", "동작을 물으면 Where did you go?", "Where were you born?", "어디서 태어났어?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:was-were"], source: "시험 어려웠어?",
        answers: ["Was the test difficult?", "Was the exam difficult?", "Was the test hard?", "Was the exam hard?", "Was the test difficult", "Was the exam difficult"],
        feedback: fb("Was + 주어 + 형용사?", "Was the test difficult?", "Did the test difficult? ✗", "Was the food good?", "음식 맛있었어?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a diary entry", titleKo: "읽기: 일기",
    objective: "학생의 일기를 읽고 하루 동안의 일과 기분의 변화를 was/were 문장에서 찾습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:was-were"], passage: DIARY, question: "Why was the writer late?",
        options: [
          { text: "The buses were late.", why: "정답." },
          { text: "The writer was sick.", why: "아팠다는 말은 없습니다. the buses were very late, so의 so 앞이 이유입니다." },
          { text: "The teacher was late.", why: "선생님은 늦지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("the buses were very late, so I wasn't on time.", "…, so … (그래서)", "so 앞이 원인입니다.", "It was raining, so we stayed home.", "비가 와서 집에 있었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:nervous"], passage: DIARY, question: "How did the writer feel at lunchtime?",
        options: [
          { text: "Bored", why: "지루함은 언급되지 않았습니다." },
          { text: "Nervous", why: "정답: I was nervous because there was a maths test." },
          { text: "Angry", why: "화난 사람은 없었습니다." },
        ],
        answer: 1,
        feedback: fb("At lunchtime I was nervous because ….", "I was nervous because …", "because 뒤가 이유.", "I was worried because it was late.", "늦어서 걱정했어."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: DIARY, question: "What was the maths test like?",
        options: [
          { text: "Very difficult", why: "it wasn't difficult at all이라고 했습니다." },
          { text: "Easy", why: "정답: not difficult at all." },
          { text: "Long and boring", why: "길거나 지루했다는 말은 없습니다. it wasn't difficult at all은 '전혀 어렵지 않았다'입니다." },
        ],
        answer: 1,
        feedback: fb("not … at all = 전혀 ~않다 → 쉬웠다.", "It wasn't difficult at all.", "부정 + at all은 강조.", "It wasn't expensive at all.", "전혀 비싸지 않았어."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:was-were"], passage: DIARY, question: "How many people were at dinner?",
        options: [
          { text: "Five", why: "숫자를 다시 확인하세요." },
          { text: "Nine", why: "정답: There were nine people at the table." },
          { text: "Ninety", why: "nine(9)과 ninety(90)를 혼동했습니다. 본문은 nine people입니다." },
        ],
        answer: 1,
        feedback: fb("There were + 숫자 + people.", "There were nine people.", "There was/were로 수를 말합니다.", "There were thirty students in the class.", "반에 학생이 서른 명 있었다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:tired"], source: "I was tired, but I was happy.",
        answers: ["나는 피곤했지만 행복했다", "피곤했지만 행복했어", "피곤했지만 기뻤다", "나는 피곤했지만 기분이 좋았다", "피곤했지만 행복했다"],
        feedback: fb("was tired = 피곤했다, but = 하지만, was happy = 행복했다.", "I was …, but I was …", "대조되는 감정을 but으로.", "I was nervous, but I was ready.", "긴장했지만 준비가 되어 있었어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: last night", titleKo: "듣기: 어젯밤",
    objective: "어젯밤 있었던 일에 관한 대화를 듣고, 약하게 발음되는 was/were와 감정 형용사를 알아듣습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:was-were"],
        audio: "The restaurant was full.", answers: ["The restaurant was full", "The restaurant was full."],
        feedback: fb("was가 약하게 [워즈]로 지나갑니다.", "The RES-tau-rant wəz FULL.", "full = 꽉 찬.", "The bus was full.", "버스가 꽉 찼다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:bored"],
        audio: "The film was so boring that I fell asleep.", options: ["The speaker loved the film.", "The speaker slept during the film.", "The film was exciting."], answers: ["The speaker slept during the film."],
        feedback: fb("so boring that I fell asleep = 너무 지루해서 잠들었다.", "so … that …", "fall asleep = 잠들다.", "It was so funny that we cried.", "너무 웃겨서 눈물이 났어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:was-were"],
        audio: "Were your neighbours noisy again? Yes, they were. Until two in the morning!", options: ["The neighbours were quiet.", "The neighbours were noisy until 2 a.m.", "The speaker was noisy."], answers: ["The neighbours were noisy until 2 a.m."],
        feedback: fb("Yes, they were. = 응, 시끄러웠어. until two in the morning = 새벽 2시까지.", "Yes, they were.", "until = ~까지.", "We were awake until midnight.", "우리는 자정까지 깨어 있었어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:worried"],
        audio: "We were worried about you.", answers: ["We were worried about you", "We were worried about you."],
        feedback: fb("were worried about은 [워워리더바웃]처럼 이어집니다.", "We wər WOR-ried a-BOUT you.", "about의 a도 약한 /ə/.", "I was worried about the test.", "시험이 걱정됐어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:was-were"],
        audio: "There wasn't any milk, so I had black coffee.", options: ["There was no milk.", "There was a lot of milk.", "The speaker doesn't drink coffee."], answers: ["There was no milk."],
        feedback: fb("There wasn't any + 불가산 = ~이 하나도 없었다.", "There wasn't any milk.", "any는 부정문에서 '전혀'.", "There weren't any taxis.", "택시가 한 대도 없었다."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "vocab:excited"],
        audio: "How was the game? It was amazing! We were so excited.", options: ["The game was boring.", "They were very excited about the game.", "They didn't watch the game."], answers: ["They were very excited about the game."],
        feedback: fb("It was amazing! We were so excited. = 정말 멋졌고 신났다.", "It was amazing!", "How was …? 질문에 대한 감정 대답.", "It was great! I was so happy.", "최고였어! 정말 기뻤어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: yesterday", titleKo: "쓰기: 어제",
    objective: "어제 있었던 장소와 기분을 was/were, There was/were, 감정 형용사를 써서 짧은 일기로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:was-were"], sentence: "Yesterday I was very busy and my friends was busy too.",
        answers: ["Yesterday I was very busy and my friends were busy too", "Yesterday I was very busy, and my friends were busy too"],
        feedback: fb("my friends(복수) → were.", "my friends were", "한 문장 안에서도 주어마다 확인하세요.", "I was at home, but my parents were at work.", "나는 집에 있었지만 부모님은 회사에 계셨어."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:was-were"], ko: "공원에 사람이 많았어.",
        words: ["There", "were", "a", "lot", "of", "people", "in", "the", "park"], answers: ["There were a lot of people in the park"],
        feedback: fb("a lot of people(복수) → There were.", "There were a lot of people …", "a lot of 뒤 명사로 was/were를 결정.", "There was a lot of traffic.", "차가 많이 막혔어."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:was-were"],
        prompt: "Write a diary entry about yesterday (5–7 sentences).",
        promptKo: "어제에 대한 일기를 5~7문장으로 쓰세요. 어제 있었던 장소 2곳 이상(I was at/in …), were를 쓴 문장 1개, There was/were 1개, 감정 형용사 2개 이상, 부정문(wasn't/weren't) 1개를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(i was|we were) (at|in)\\b[\\s\\S]*\\b(was|were) (at|in)\\b", label: "장소 2곳 (was/were at/in)" },
          { pattern: "\\bwere\\b", label: "were 문장" },
          { pattern: "\\bthere (was|were|wasn't|weren't)\\b", label: "There was/were" },
          { pattern: "\\b(tired|bored|excited|nervous|angry|worried|happy|sad|hungry|busy|relaxed|surprised|embarrassed)\\b[\\s\\S]*\\b(tired|bored|excited|nervous|angry|worried|happy|sad|hungry|busy|relaxed|surprised|embarrassed)\\b", label: "감정 형용사 2개" },
          { pattern: "\\b(wasn't|weren't|was not|were not)\\b", label: "부정문 (wasn't/weren't)" },
        ],
        sample: "Yesterday was a long day. In the morning I was at the office, and I was very busy. There were three meetings before lunch! My boss wasn't happy because our report was late. In the evening I was at my friend's house. My friends were all there, and the food was delicious. I was tired, but I was relaxed at the end of the day.",
        feedback: fb("일기는 시간 순서(In the morning → In the evening)로 장소와 기분을 was/were로 쓰면 자연스럽습니다.", "In the morning I was at … / There were … / I was tired, but …", "주어마다 was/were가 맞는지 마지막에 확인하세요.", "In the afternoon we were at the park.", "오후에 우리는 공원에 있었어."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 14 exam", titleKo: "14단원 시험",
    objective: "과거 시간 표현, 감정 형용사, was/were 평서문·부정문·의문문, 약형 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:was-were"], sentence: "The shops ___ closed because it was a holiday.",
        answers: ["were"], traps: { was: "the shops는 복수 → were." },
        feedback: fb("복수 주어 → were.", "The shops were closed.", "뒤의 it was와 구별하세요.", "The streets were empty.", "거리가 텅 비어 있었다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:was-were"], prompt: "Choose the correct question.",
        options: [
          { text: "Did the hotel nice?", why: "형용사 질문에는 be동사." },
          { text: "Was the hotel nice?", why: "정답." },
          { text: "Were the hotel nice?", why: "the hotel은 단수 → Was." },
        ],
        answer: 1,
        feedback: fb("단수 주어 + 형용사 → Was …?", "Was the hotel nice?", "be동사와 did를 구별하세요.", "Was the room clean?", "방이 깨끗했어?"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:ago"], sentence: "We met before three months.",
        answers: ["We met three months ago"],
        feedback: fb("'~ 전에'는 기간 + ago.", "three months ago", "before는 다른 사건 앞: before lunch.", "I started a year ago.", "1년 전에 시작했어."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:weak-was-were"],
        audio: "No, it wasn't.", options: ["Yes, it was.", "No, it wasn't."], answers: ["No, it wasn't."],
        feedback: fb("wasn't는 강하고 길게 들립니다.", "No, it WASN'T.", "No로 시작하면 부정 대답.", "No, they weren't.", "아니, 그렇지 않았어."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:bored"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I was boring in the meeting.", why: "'내가 지루한 사람이었다'라는 뜻이 됩니다." },
          { text: "I was bored in the meeting.", why: "정답." },
          { text: "The meeting was bored.", why: "회의가 지루함을 느끼지 않습니다 → boring." },
        ],
        answer: 1,
        feedback: fb("사람의 감정 -ed, 원인 -ing.", "I was bored. / The meeting was boring.", "excited/exciting, tired/tiring도 같은 규칙.", "The trip was tiring.", "여행이 피곤했어."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["grammar:was-were"], sentence: "There ___ a big tree in front of my old house.",
        answers: ["was"], traps: { were: "a big tree는 단수 → was." },
        feedback: fb("단수 → There was.", "There was a big tree.", "There is → There was.", "There was a park near my school.", "학교 근처에 공원이 있었어."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: DIARY, question: "How did the writer feel when they were late?",
        options: [
          { text: "Embarrassed", why: "정답: I was embarrassed." },
          { text: "Excited", why: "늦어서 신나지는 않았습니다." },
          { text: "Angry", why: "선생님도 글쓴이도 화나지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("embarrassed = 창피한, 당황한.", "I was embarrassed.", "선생님은 화나지 않았다(wasn't angry).", "I was so embarrassed!", "너무 창피했어!"),
      },
      {
        id: `${U}-ex-e8`, type: "transform", tags: ["grammar:was-were"], instruction: "부정문으로 바꾸세요.",
        source: "I was at school yesterday.", answers: ["I wasn't at school yesterday", "I was not at school yesterday"],
        feedback: fb("was + not = wasn't.", "I wasn't at school.", "did를 쓰지 않습니다.", "We weren't at home.", "우리는 집에 없었어."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:weak-was-were"],
        target: "It was cold, and we were hungry.",
        feedback: fb("was /wəz/, were /wər/ 약하게, COLD와 HUN-gry에 강세.", "it wəz COLD, and we wər HUN-gry", "and도 /ən/으로 약해집니다.", "It was late, and they were tired.", "늦었고 그들은 피곤했어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:was-were", "vocab:last-night"], source: "어젯밤에 어디 있었어? 너 걱정했잖아.",
        answers: ["Where were you last night? I was worried about you", "Where were you last night? I was worried", "Where were you last night? We were worried about you", "Where were you last night? I was so worried about you", "Where were you last night? I was really worried about you"],
        feedback: fb("Where were you + last night(전치사 없음) / I was worried about you.", "Where were you last night?", "worried about + 사람.", "Where were you this morning?", "오늘 아침에 어디 있었어?"),
      },
    ],
  },
];
