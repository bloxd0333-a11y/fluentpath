import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u4";

const BLOG =
  "I've always loved travelling, but until last year I had never left Korea. In March I finally went abroad for the first time: I spent two weeks in Portugal. Since then, I've visited three more countries. I've learned that the best experiences are often unplanned. In Lisbon, I missed my train, so I stayed an extra night and met a family who invited me to dinner. I haven't been back yet, but we've kept in touch ever since.";

export const b1Unit4: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Life experiences", titleKo: "경험에 관한 어휘",
    objective: "경험과 성취를 말할 때 쓰는 핵심 어휘를 현재완료와 함께 자연스러운 연어로 사용합니다.",
    vocabIds: ["experience", "abroad", "already", "yet", "since", "achieve", "recently", "journey"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "correct", tags: ["vocab:abroad"], sentence: "I want to go to abroad next year.",
        answers: ["I want to go abroad next year"],
        feedback: fb("abroad는 '해외로'라는 뜻의 부사라서 앞에 to가 필요 없습니다. home(go home)과 같은 원리입니다.", "go abroad (to ✗)", "go home, go abroad, go downtown처럼 부사 앞에는 to를 쓰지 않습니다.", "She has lived abroad for years.", "그녀는 여러 해 동안 해외에서 살았다."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:experience"], prompt: "Which sentence is correct?",
        options: [
          { text: "She has many experiences in marketing.", why: "'경력' 의미의 experience는 셀 수 없습니다." },
          { text: "She has a lot of experience in marketing.", why: "정답. 경력·숙련은 셀 수 없는 명사." },
          { text: "She has an experience in marketing.", why: "경력 의미에서는 a/an을 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("experience는 '한 번의 사건'이면 셀 수 있고(an amazing experience), '쌓인 경력'이면 셀 수 없습니다.", "experience: 사건(가산) vs 경력(불가산)", "이력서에는 'three years of experience'처럼 씁니다.", "Travelling alone was a great experience.", "혼자 여행한 것은 멋진 경험이었다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:yet", "grammar:present-perfect"], sentence: "I haven't finished my homework ___.",
        answers: ["yet"], traps: { already: "already는 긍정문에서 씁니다. 부정문에는 yet." },
        feedback: fb("부정문의 '아직'은 yet이며 문장 끝에 둡니다.", "haven't … yet", "already(긍정) ↔ yet(부정·의문)", "Has the movie started yet?", "영화 벌써 시작했어?"),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:achieve"], prompt: "Choose the most natural collocation: 'achieve ___'",
        options: [
          { text: "a goal", why: "정답. achieve a goal(목표를 달성하다)." },
          { text: "a mistake", why: "실수는 make a mistake입니다." },
          { text: "a holiday", why: "휴가는 take/have a holiday입니다." },
        ],
        answer: 0,
        feedback: fb("achieve는 노력해서 얻는 결과와 어울립니다: a goal, success, results.", "achieve + goal/success/results", "새 동사를 배울 때 어울리는 명사 2~3개를 함께 외우세요.", "We achieved great results this quarter.", "우리는 이번 분기에 훌륭한 성과를 냈다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:journey"], prompt: "I'm going on a three-day business ___ to Tokyo.",
        options: [
          { text: "journey", why: "journey는 이동 과정 자체를 강조하며 'business journey'라고 하지 않습니다." },
          { text: "trip", why: "정답. business trip(출장)은 고정 표현입니다." },
          { text: "travel", why: "travel은 주로 동사나 불가산 명사로, a travel이라고 하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("출장·여행처럼 '다녀오는 일 전체'는 trip, '이동 과정'은 journey가 자연스럽습니다.", "trip vs journey vs travel", "travel은 동사로 쓰는 것이 가장 안전합니다: I love to travel.", "How was your trip?", "여행은 어땠어?"),
      },
      {
        id: `${U}-l1-e6`, type: "fill", tags: ["vocab:since", "grammar:since-for"], sentence: "We've been friends ___ 2018.", answers: ["since"],
        traps: { for: "for 뒤에는 기간(eight years)이 옵니다. 2018은 시작 시점입니다." },
        feedback: fb("2018은 시작 '시점'이므로 since를 씁니다.", "since + 시점 / for + 기간", "숫자가 연도인지 기간인지 먼저 확인하세요.", "I've worked here for six months.", "나는 여기서 6개월째 일하고 있다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present perfect", titleKo: "현재완료: 경험·완료·계속·결과",
    objective: "현재완료의 네 가지 용법을 구별하고 since/for, ever/never, already/yet을 정확히 사용합니다.",
    grammarTopicId: "present-perfect",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:present-perfect"], sentence: "She ___ (live) in Busan for ten years.", answers: ["has lived", "'s lived"],
        traps: { lives: "for ten years(지금까지)는 현재완료로 '계속'을 표현합니다.", lived: "lived는 끝난 과거를 뜻해 '지금은 안 산다'는 의미가 됩니다." },
        feedback: fb("10년 전에 시작해 지금도 살고 있으므로 계속 용법의 현재완료입니다.", "has + p.p. + for + 기간", "한국어 '~째 살고 있다'는 영어에서 현재완료입니다.", "I've had this phone for three years.", "나는 이 휴대폰을 3년째 쓰고 있다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:present-perfect", "grammar:been-gone"], prompt: "Tom isn't here. He ___ to the bank.",
        options: [
          { text: "has been", why: "has been to는 '다녀온 적이 있다'는 뜻이라 지금 없는 이유를 설명하지 못합니다." },
          { text: "has gone", why: "정답. 가 버려서 지금 여기 없습니다." },
          { text: "goes", why: "현재시제는 습관을 뜻합니다." },
        ],
        answer: 1,
        feedback: fb("isn't here(지금 없다)라는 결과를 설명하므로 has gone(가 버렸다)이 맞습니다.", "has gone to (결과) vs has been to (경험)", "been = 다녀옴, gone = 아직 안 돌아옴.", "Mom has gone shopping.", "엄마는 장 보러 가셨어."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:present-perfect", "grammar:past-participle"], sentence: "Have you ever ate sannakji?",
        answers: ["Have you ever eaten sannakji?", "Have you ever eaten sannakji"],
        feedback: fb("have 뒤에는 과거형(ate)이 아니라 과거분사(eaten)가 옵니다.", "have + p.p. (eat-ate-eaten)", "불규칙동사 3단 변화를 소리 내어 외우세요: go-went-gone, see-saw-seen.", "Have you ever seen snow?", "눈 본 적 있어?"),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:present-perfect"], instruction: "already를 넣어 현재완료로 바꾸세요.",
        source: "I finish the report.", answers: ["I have already finished the report", "I've already finished the report"],
        feedback: fb("already는 have와 과거분사 사이에 들어갑니다.", "have + already + p.p.", "just, already, ever, never는 모두 같은 위치입니다.", "They've just left.", "그들은 방금 떠났다."),
      },
      {
        id: `${U}-l2-e5`, type: "correct", tags: ["grammar:present-perfect", "grammar:since-for"], sentence: "I have studied English since five years.",
        answers: ["I have studied English for five years", "I've studied English for five years", "I have been studying English for five years", "I've been studying English for five years"],
        feedback: fb("five years는 기간이므로 for를 씁니다.", "for + 기간", "since를 쓰려면 시점이 필요합니다: since 2021.", "She's been here since Monday.", "그녀는 월요일부터 여기 있다."),
      },
      {
        id: `${U}-l2-e6`, type: "translate", direction: "ko-en", tags: ["grammar:present-perfect"], source: "나는 제주도에 두 번 가 봤다.",
        answers: ["I have been to Jeju twice", "I've been to Jeju twice", "I have been to Jeju Island twice", "I've been to Jeju Island twice", "I have visited Jeju twice", "I've visited Jeju twice", "I have visited Jeju Island twice", "I've visited Jeju Island twice"],
        feedback: fb("시점 없이 '지금까지의 경험'을 말하므로 현재완료 경험 용법입니다. '가 봤다'는 been to.", "have been to = 가 본 적 있다", "횟수(twice, three times)는 문장 끝에 둡니다.", "I've never been to Europe.", "나는 유럽에 가 본 적이 없다."),
      },
      {
        id: `${U}-l2-e7`, type: "order", tags: ["grammar:present-perfect"], ko: "너 벌써 숙제 끝냈어?",
        words: ["finished", "Have", "homework", "your", "yet", "you"], answers: ["Have you finished your homework yet"],
        feedback: fb("의문문: Have + 주어 + p.p. … yet? yet은 문장 끝.", "Have you + p.p. … yet?", "의문문의 yet은 '벌써'로 해석됩니다.", "Has the package arrived yet?", "택배 벌써 왔어?"),
      },
      {
        id: `${U}-l2-e8`, type: "mcq", tags: ["grammar:present-perfect", "grammar:finished-time"], prompt: "Which sentence is WRONG?",
        options: [
          { text: "I've seen him today.", why: "today는 아직 끝나지 않은 시간이라 현재완료가 가능합니다." },
          { text: "I've seen him yesterday.", why: "정답(틀린 문장). yesterday는 끝난 시점이라 과거시제를 써야 합니다." },
          { text: "I've seen him three times this week.", why: "this week는 아직 진행 중인 기간이라 가능합니다." },
        ],
        answer: 1,
        feedback: fb("현재완료는 yesterday, last week, ago처럼 끝난 과거 시점과 함께 쓸 수 없습니다.", "현재완료 ✗ + 끝난 과거 시점", "시점 표현이 '이미 끝났는지'를 확인하세요.", "I saw him yesterday.", "나는 어제 그를 봤다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Present perfect vs past simple", titleKo: "현재완료 vs 과거시제",
    objective: "시간 표현과 현재와의 관련성을 근거로 현재완료와 과거시제를 정확히 선택합니다.",
    grammarTopicId: "pp-vs-past",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:pp-vs-past"], prompt: "I ___ my keys. I can't get into my house!",
        options: [
          { text: "lost", why: "가능은 하지만, 지금 집에 못 들어간다는 현재 결과를 강조할 때는 현재완료가 더 자연스럽습니다(영국식 기준)." },
          { text: "have lost", why: "정답. 잃어버린 결과로 지금 열쇠가 없습니다." },
          { text: "was losing", why: "과거진행형은 '잃어버리는 중이었다'는 어색한 의미입니다." },
        ],
        answer: 1,
        feedback: fb("시점 없이, 과거 사건의 결과(지금 열쇠가 없음)를 전달하므로 현재완료입니다.", "현재 결과 → 현재완료", "미국 영어에서는 'I lost my keys'도 흔히 쓰지만, 현재완료가 더 정확한 선택입니다.", "Oh no, I've forgotten my wallet!", "이런, 지갑을 깜빡했어!"),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:pp-vs-past", "grammar:finished-time"], sentence: "We ___ (move) to Gwangju in 2019.", answers: ["moved"],
        traps: { "have moved": "in 2019는 끝난 과거 시점이므로 현재완료를 쓸 수 없습니다." },
        feedback: fb("in 2019라는 특정 과거 시점이 있으므로 과거시제입니다.", "끝난 시점 → 과거시제", "in + 연도, ago, last ~, yesterday가 보이면 과거시제.", "She graduated two years ago.", "그녀는 2년 전에 졸업했다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:pp-vs-past"], sentence: "When have you arrived in Seoul?",
        answers: ["When did you arrive in Seoul?", "When did you arrive in Seoul"],
        feedback: fb("When은 특정 시점을 묻기 때문에 과거시제와 씁니다.", "When + did + 주어 + 동사원형?", "How long, ever와는 현재완료, When과는 과거시제.", "When did you start this job?", "이 일은 언제 시작했어요?"),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:pp-vs-past"], prompt: "Which sentence means 'I still live in Daegu'?",
        options: [
          { text: "I lived in Daegu for five years.", why: "끝난 기간 → 지금은 대구에 살지 않습니다." },
          { text: "I have lived in Daegu for five years.", why: "정답. 5년 전부터 지금까지 계속 삽니다." },
          { text: "I was living in Daegu for five years.", why: "과거의 일시적 상황으로, 지금은 아닙니다." },
        ],
        answer: 1,
        feedback: fb("for와 함께 쓸 때, 현재완료는 '지금도 계속', 과거시제는 '이미 끝남'을 뜻합니다.", "have lived (계속) vs lived (종료)", "같은 for라도 시제가 의미를 결정합니다.", "I worked there for two years, then I quit.", "나는 거기서 2년 일하고 그만뒀다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:pp-vs-past"], instruction: "yesterday를 넣어 다시 쓰세요.",
        source: "I have finished the book.", answers: ["I finished the book yesterday", "Yesterday I finished the book", "Yesterday, I finished the book"],
        feedback: fb("yesterday가 들어가는 순간 시선이 과거로 이동하므로 과거시제로 바꿔야 합니다.", "+ 과거 시점 → 과거시제", "시간 표현을 추가할 때 시제도 함께 점검하세요.", "I called her this morning.", "오늘 아침에 그녀에게 전화했다. (오전이 끝난 뒤라면)"),
      },
      {
        id: `${U}-l10-e6`, type: "translate", direction: "ko-en", tags: ["grammar:pp-vs-past"], source: "나는 월요일 이후로 그를 보지 못했다.",
        answers: ["I haven't seen him since Monday", "I have not seen him since Monday"],
        feedback: fb("since Monday는 '월요일부터 지금까지'이므로 현재완료입니다. 과거시제(didn't see)는 쓸 수 없습니다.", "since + 시점 → 현재완료", "'~이후로 계속 ~하지 못했다'는 haven't + p.p. + since.", "It hasn't rained since June.", "6월 이후로 비가 오지 않았다."),
      },
      {
        id: `${U}-l10-e7`, type: "read", tags: ["reading", "grammar:pp-vs-past"], passage: BLOG,
        question: "Why does the writer use 'I've visited three more countries'?",
        options: [
          { text: "Because the visits happened at a specific time in March.", why: "3월은 포르투갈 여행이며, 이 문장에는 특정 시점이 없습니다." },
          { text: "Because the period 'since then' continues to now.", why: "정답. since then(그때부터 지금까지)은 현재까지 이어지는 기간입니다." },
          { text: "Because the writer doesn't travel anymore.", why: "현재완료는 오히려 지금까지 이어짐을 나타냅니다." },
        ],
        answer: 1,
        feedback: fb("'In March I went…'는 특정 시점이라 과거시제, 'Since then, I've visited…'는 지금까지의 기간이라 현재완료입니다.", "시점(과거) → 기간(현재완료)", "한 글 안에서 두 시제가 바뀌는 이유를 찾으면 시제 감각이 빨리 늡니다.", "I joined the club in May, and since then I've made many friends.", "5월에 동아리에 가입했고, 그 후로 많은 친구를 사귀었다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: th /θ/ /ð/", titleKo: "발음: th 소리",
    objective: "무성음 /θ/와 유성음 /ð/를 /s/, /d/와 구별해 듣고 정확히 발음합니다.",
    pronunciationId: "th-sounds",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:th", "listening"], audio: "think", options: ["think", "sink"], answers: ["think"],
        feedback: fb("/θ/는 /s/보다 소리가 부드럽고 바람이 넓게 퍼집니다.", "/θ/ vs /s/", "/s/는 '쉭' 하는 날카로운 소리, /θ/는 '흐' 하는 부드러운 소리입니다.", "I think so.", "그런 것 같아."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:th", "listening"], audio: "they", options: ["they", "day"], answers: ["they"],
        feedback: fb("/ð/는 혀를 이 사이에 두고 성대를 울리는 소리로, 터뜨리는 /d/와 다릅니다.", "/ð/ vs /d/", "they를 '데이'로 발음하면 day로 들립니다.", "They're here.", "그들이 왔어."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:th"], prompt: "Which word has the VOICED th /ð/?",
        options: [
          { text: "three", why: "three는 무성음 /θ/입니다." },
          { text: "month", why: "month는 무성음 /θ/입니다." },
          { text: "mother", why: "정답. /ˈmʌðər/" },
          { text: "think", why: "think는 무성음 /θ/입니다." },
        ],
        answer: 2,
        feedback: fb("모음 사이의 th(mother, father, other)와 기능어(the, this, they)는 대부분 유성음 /ð/입니다.", "/ð/ = 유성 th", "목에 손을 대고 떨림을 확인하세요.", "My father and mother", "우리 아버지와 어머니"),
      },
      {
        id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:th", "speaking"], target: "I think this is the third one.",
        feedback: fb("think(/θ/), this(/ð/), the(/ð/), third(/θ/)가 섞여 있어 무성·유성 전환을 연습할 수 있습니다.", "/θ/ ↔ /ð/", "처음에는 단어마다 끊어 말하고, 점차 이어서 말하세요.", "Thank you for the weather update.", "날씨 소식 알려 줘서 고마워."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:th", "speaking"], target: "breathe",
        feedback: fb("breath(명사, /θ/)와 breathe(동사, /ð/)는 th의 유·무성으로 구별됩니다.", "breath /breθ/ · breathe /briːð/", "동사 breathe는 모음도 더 깁니다.", "Take a deep breath.", "숨을 깊이 들이쉬세요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Reading & writing: a travel story", titleKo: "읽고 쓰기: 여행 이야기",
    objective: "현재완료와 과거시제가 섞인 글을 이해하고, 자신의 경험을 두 시제를 구별해 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "read", tags: ["reading"], passage: BLOG, question: "When did the writer first go abroad?",
        options: [
          { text: "Many years ago", why: "'until last year I had never left Korea'라고 했습니다." },
          { text: "In March last year", why: "정답." },
          { text: "They haven't gone abroad yet.", why: "포르투갈에 다녀왔습니다." },
        ],
        answer: 1,
        feedback: fb("'until last year I had never left Korea… In March I finally went abroad'에서 시점을 알 수 있습니다.", "특정 시점 질문 → 과거시제 문장에서 답 찾기", "When 질문의 답은 보통 과거시제 문장에 있습니다.", "I first went to Japan in 2015.", "나는 2015년에 처음 일본에 갔다."),
      },
      {
        id: `${U}-l9-e2`, type: "read", tags: ["reading", "grammar:present-perfect"], passage: BLOG, question: "What does 'we've kept in touch ever since' mean?",
        options: [
          { text: "They stopped talking after the dinner.", why: "keep in touch는 '계속 연락하다'입니다. 연락을 끊었다면 lost touch라고 합니다." },
          { text: "They have stayed in contact from then until now.", why: "정답. keep in touch = 연락을 유지하다, ever since = 그 이후로 계속." },
          { text: "They will meet again soon.", why: "미래 계획은 언급되지 않았습니다." },
        ],
        answer: 1,
        feedback: fb("현재완료 + ever since는 '그때부터 지금까지 계속'을 나타냅니다.", "have kept in touch (계속)", "keep in touch with someone을 하나의 표현으로 외우세요.", "Let's keep in touch!", "계속 연락하자!"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:pp-vs-past"],
        prompt: "Write a short paragraph (5–7 sentences) about a memorable experience.",
        promptKo: "기억에 남는 경험을 5~7문장으로 쓰세요. 현재완료로 경험을 소개하고(I've…), 과거시제로 구체적인 일을 묘사하세요(Last summer I…).",
        minWords: 50,
        requirements: [
          { pattern: "\\b(have|has|'ve|'s) (ever |never |already |just )?(been|gone|seen|done|visited|tried|had|made|met|learned|learnt|eaten|travelled|traveled|lived|worked|taken|felt|known|\\w+ed)\\b", label: "현재완료 문장 1개 이상" },
          { pattern: "\\b(last|ago|in (19|20)\\d\\d|yesterday|when i was)\\b", label: "과거 시점 표현 (last…, … ago, in 2020)" },
          { pattern: "\\b(went|saw|was|were|did|had|met|felt|took|made|ate|\\w+ed)\\b", label: "과거시제 동사" },
        ],
        sample: "I've been to many places, but my trip to Gangneung was special. Last winter, I went there alone for the first time. I watched the sunrise at Jeongdongjin and ate fresh seafood at a small market. On the second day, I got lost, but a kind old man showed me the way. Since then, I've travelled alone three more times. That trip has made me more confident.",
        feedback: fb("경험 전체를 소개할 때는 현재완료, 구체적인 시점의 사건은 과거시제를 쓰는 것이 영어 이야기의 전형적인 흐름입니다.", "현재완료로 열고 → 과거시제로 전개", "문장마다 '특정 시점이 있는가?'를 확인해 시제를 점검하세요.", "I've tried skiing once. I went to Pyeongchang in 2022.", "스키를 한 번 타 봤다. 2022년에 평창에 갔다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 4 exam", titleKo: "4단원 시험",
    objective: "현재완료, 현재완료 vs 과거시제, 경험 어휘, th 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:pp-vs-past"], sentence: "I ___ (not / see) her since we graduated.", answers: ["haven't seen", "have not seen"],
        traps: { "didn't see": "since(그 이후로 지금까지)는 현재완료와 씁니다." },
        feedback: fb("since + 과거 사건 → 지금까지 계속된 상태이므로 현재완료.", "haven't + p.p. + since", "since 뒤의 절(we graduated)은 과거시제, 주절은 현재완료.", "Things have changed since you left.", "네가 떠난 후로 많은 게 변했어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:pp-vs-past"], prompt: "\"___ you ever ___ to Australia?\" \"Yes, I ___ there in 2021.\"",
        options: [
          { text: "Did / go / have been", why: "경험을 묻는 질문은 Have you ever been, 2021년이라는 과거의 때가 있는 대답은 went입니다. 둘이 뒤바뀌었습니다." },
          { text: "Have / been / went", why: "정답. 경험 질문은 현재완료, 구체적 시점은 과거시제." },
          { text: "Have / gone / have gone", why: "in 2021과 현재완료는 함께 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("대화는 현재완료(경험)로 시작해 과거시제(구체적 시점)로 이어집니다.", "Have you ever…? → Yes, I + 과거형 + 시점", "답변에 시점을 넣는 순간 과거시제로 바꾸세요.", "Have you met Jisoo? — Yes, I met her last week.", "지수 만나 봤어? — 응, 지난주에 만났어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:present-perfect", "grammar:finished-time"], sentence: "She has bought a new laptop two days ago.",
        answers: ["She bought a new laptop two days ago"],
        feedback: fb("ago는 끝난 과거 시점이므로 현재완료와 함께 쓸 수 없습니다.", "ago → 과거시제", "ago, last, yesterday, in + 연도는 과거시제 신호.", "He started the job a month ago.", "그는 한 달 전에 그 일을 시작했다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["grammar:since-for"], sentence: "They've been married ___ twenty years.", answers: ["for"],
        feedback: fb("twenty years는 기간이므로 for.", "for + 기간", "for = 얼마 동안, since = 언제부터.", "I've waited for an hour.", "한 시간째 기다리고 있어."),
      },
      {
        id: `${U}-ex-e5`, type: "transform", tags: ["grammar:present-perfect"], instruction: "yet을 사용해 부정문으로 바꾸세요.",
        source: "The guests have arrived.", answers: ["The guests haven't arrived yet", "The guests have not arrived yet"],
        feedback: fb("부정문의 '아직'은 yet이며 문장 끝에 옵니다.", "haven't + p.p. + yet", "already는 긍정문, yet은 부정문·의문문.", "I haven't decided yet.", "아직 결정 못 했어."),
      },
      {
        id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["pron:th", "listening"], audio: "Thank you.", options: ["Thank you.", "Sank you."], answers: ["Thank you."],
        feedback: fb("/θ/는 혀가 이 사이에 있어 /s/보다 부드럽게 들립니다.", "/θ/ thank", "가장 자주 쓰는 표현부터 정확히 발음하세요.", "Thanks a lot!", "정말 고마워!"),
      },
      {
        id: `${U}-ex-e7`, type: "translate", direction: "en-ko", tags: ["grammar:present-perfect"], source: "He has gone to London.",
        answers: ["그는 런던에 가 버렸다", "그는 런던에 갔다", "그는 런던으로 떠났다", "그는 런던에 가고 없다", "그는 런던에 가버렸다", "그는 런던에 가 있다", "그는 런던으로 가 버렸다"],
        feedback: fb("has gone to는 '가 버려서 지금 여기 없다'는 결과를 나타냅니다.", "has gone to = 가 버렸다 (결과)", "has been to(가 본 적 있다)와 헷갈리지 마세요.", "She has been to London twice.", "그녀는 런던에 두 번 가 봤다."),
      },
      {
        id: `${U}-ex-e8`, type: "order", tags: ["grammar:present-perfect", "vocab:abroad"], ko: "나는 해외에서 일해 본 적이 한 번도 없다.",
        words: ["never", "abroad", "have", "I", "worked"], answers: ["I have never worked abroad"],
        feedback: fb("never는 have와 과거분사 사이, abroad는 동사 뒤에 옵니다.", "have + never + p.p.", "never 자체가 부정이므로 not을 함께 쓰지 않습니다.", "She has never driven a car.", "그녀는 차를 운전해 본 적이 없다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-perfect"],
        target: "Have you ever been to another country? Answer in 1–2 sentences.",
        promptKo: "다른 나라에 가 본 적이 있는지 1~2문장으로 답하세요.",
        requirements: [
          { pattern: "\\b(i have|i've|i haven't|i have never|i've never)\\b", label: "현재완료로 답하기 (I've… / I haven't…)" },
        ],
        feedback: fb("Have you ever…? 질문에는 현재완료로 답하고, 덧붙이는 구체적인 이야기는 과거시제로 말합니다.", "Yes, I have. / No, I haven't.", "한 문장 더 덧붙이면 대화가 자연스러워집니다: I went to Vietnam last year.", "Yes, I have. I went to Vietnam last year.", "네, 있어요. 작년에 베트남에 갔어요."),
      },
    ],
  },
];
