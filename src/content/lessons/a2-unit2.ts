import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u2";

const RESOLUTIONS =
  "Every January, millions of people make New Year's resolutions. This year, three friends from Daejeon shared theirs.\nJunho, 24: \"I'm going to get fit. I've already joined a gym near my office, and I'm going to go three times a week. My friends think I'll probably stop in February, but I won't!\"\nHana, 31: \"I'm going to save money for a trip to Spain. I'm not going to buy coffee every day. I'll definitely miss my morning latte, but the trip is more important.\"\nMinseo, 19: \"I'm going to learn to cook. I'm starting a cooking class next Saturday. Perhaps I'll make dinner for my family by the summer.\"\nExperts say we keep resolutions more often when the goal is small and specific. \"I'll exercise more\" is easy to forget. \"I'm going to walk for thirty minutes after lunch\" is a real plan.";

export const a2Unit2: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Life goals", titleKo: "인생 목표",
    objective: "미래의 목표와 계획을 말할 때 쓰는 단어를 자연스러운 짝(set a goal, graduate from, save for)과 함께 익힙니다.",
    vocabIds: ["goal", "career", "graduate", "save", "dream", "retire"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:goal"], prompt: "My ___ is to speak English fluently in two years.",
        options: [
          { text: "goal", why: "정답. My goal is to + 동사원형 = 내 목표는 ~하는 것이다." },
          { text: "career", why: "career는 평생의 직업 경로입니다. '영어를 잘하는 것'은 직업이 아니라 목표입니다." },
          { text: "future", why: "'My future is to speak'는 어색합니다. future는 '미래' 그 자체를 뜻합니다." },
        ],
        answer: 0,
        feedback: fb("이루고 싶은 구체적인 결과는 goal입니다. 뒤에는 is to + 동사원형이 옵니다.", "My goal is to + 동사원형", "목표를 '세우다'는 set a goal, '이루다'는 reach / achieve a goal입니다.", "Her goal is to open her own bakery.", "그녀의 목표는 자기 빵집을 여는 것이다."),
      },
      {
        id: `${U}-l1-e2`, type: "correct", tags: ["vocab:graduate"], sentence: "I'm going to graduate the university next year.",
        answers: ["I'm going to graduate from the university next year", "I'm going to graduate from university next year"],
        feedback: fb("'~를 졸업하다'는 graduate from + 학교입니다. from이 빠지면 틀립니다.", "graduate from + 학교", "한국어 '을/를'에 끌려 전치사를 빼먹기 쉬운 동사입니다. listen to, wait for와 같이 묶어 외우세요.", "She graduated from high school in 2020.", "그녀는 2020년에 고등학교를 졸업했다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:save"], sentence: "I'm saving ___ a new laptop.",
        answers: ["for"], traps: { to: "save to + 동사원형도 가능하지만, 뒤에 명사(a new laptop)가 오면 for를 씁니다.", about: "save about은 쓰지 않습니다." },
        feedback: fb("'~를 사려고 돈을 모으다'는 save for + 명사입니다.", "save for + 명사 / save (money) to + 동사원형", "save는 '저장하다', '구하다'라는 뜻도 있어서 문맥으로 구별합니다.", "We're saving to buy a house.", "우리는 집을 사려고 저축하고 있다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:career"], prompt: "Which sentence uses 'career' correctly?",
        options: [
          { text: "I have a career at a café on weekends.", why: "주말 아르바이트는 job(일자리)입니다. career는 오랜 기간의 직업 경로입니다." },
          { text: "She wants a career in design.", why: "정답. a career in + 분야 = ~ 분야의 직업 경로." },
          { text: "My career is very tired today.", why: "career는 사람이 아니라서 tired일 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("career는 평생에 걸쳐 쌓는 직업의 길입니다. 분야는 in으로 붙입니다.", "a career in + 분야", "발음은 [커리어], 강세는 뒤(ca-REER)입니다. carrier [캐리어]와 다릅니다.", "He started his career as a nurse.", "그는 간호사로 경력을 시작했다."),
      },
      {
        id: `${U}-l1-e5`, type: "order", tags: ["vocab:dream"], ko: "내 꿈은 언젠가 아이슬란드에 가는 거야.",
        words: ["My", "dream", "is", "to", "visit", "Iceland", "one", "day"], answers: ["My dream is to visit Iceland one day"],
        feedback: fb("dream도 goal처럼 'is to + 동사원형'으로 꿈의 내용을 말합니다.", "My dream is to + 동사원형", "one day / someday는 '언젠가'라는 뜻으로 문장 끝에 둡니다.", "Her dream is to become a pilot.", "그녀의 꿈은 조종사가 되는 것이다."),
      },
      {
        id: `${U}-l1-e6`, type: "fill", tags: ["vocab:retire"], sentence: "My father is going to ___ next year. He's 65.",
        answers: ["retire"], traps: { retired: "is going to 뒤에는 동사원형이 와야 합니다.", graduate: "65세에 직장을 그만두는 것은 졸업(graduate)이 아니라 은퇴입니다." },
        feedback: fb("be going to 뒤에는 항상 동사원형이 옵니다. 일을 그만두고 쉬는 것은 retire입니다.", "be going to + retire", "'은퇴한 상태'는 형용사 retired: He's retired now.", "She retired from teaching last year.", "그녀는 작년에 교직에서 은퇴했다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:goal"], source: "목표를 세우는 건 쉬워.",
        answers: ["Setting a goal is easy", "It's easy to set a goal", "It's easy to set goals", "Setting goals is easy", "It is easy to set a goal"],
        feedback: fb("'목표를 세우다'는 set a goal입니다. make a goal보다 훨씬 자연스러운 짝입니다.", "set a goal", "'~하는 것은 쉽다'는 It's easy to + 동사원형 또는 -ing 주어로 말합니다.", "It's hard to reach a big goal quickly.", "큰 목표를 빨리 이루기는 어렵다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "be going to", titleKo: "be going to",
    objective: "be going to + 동사원형으로 이미 정한 계획과 눈앞의 근거가 있는 예측을 말하고, 부정문과 의문문을 만듭니다.",
    grammarTopicId: "be-going-to",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:be-going-to"], sentence: "We ___ going to visit our grandparents this weekend.",
        answers: ["are", "'re"], traps: { is: "주어 We에는 are를 씁니다.", will: "will going to처럼 will과 going to를 함께 쓰지 않습니다." },
        feedback: fb("be going to의 be는 주어에 맞게 am / is / are로 바뀝니다.", "I am / he·she·it is / we·you·they are + going to", "말할 때는 We're going to로 줄여 쓰는 것이 자연스럽습니다.", "They're going to move to Busan.", "그들은 부산으로 이사할 예정이다."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:be-going-to"], sentence: "She is going to studies in Canada.",
        answers: ["She is going to study in Canada", "She's going to study in Canada"],
        feedback: fb("going to 뒤에는 주어가 3인칭 단수여도 동사원형이 옵니다.", "be going to + 동사원형", "-s는 is가 이미 주어에 맞춰 줬으니 동사에는 붙이지 않습니다.", "He's going to start a new job.", "그는 새 일을 시작할 예정이다."),
      },
      {
        id: `${U}-l2-e3`, type: "transform", tags: ["grammar:be-going-to"], instruction: "Make it negative.", source: "I'm going to buy a car.",
        answers: ["I'm not going to buy a car", "I am not going to buy a car"],
        feedback: fb("부정문은 be 동사 뒤에 not을 넣습니다. don't를 쓰지 않습니다.", "be + not + going to + 동사원형", "I'm not going to는 '안 할 거야'라는 꽤 단호한 결정처럼 들립니다.", "We aren't going to stay long.", "우리는 오래 있지 않을 거야."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:be-going-to"], instruction: "Make a question.", source: "You are going to tell her.",
        answers: ["Are you going to tell her?", "Are you going to tell her"],
        feedback: fb("의문문은 be 동사를 주어 앞으로 보냅니다. 나머지 순서는 그대로입니다.", "Be + 주어 + going to + 동사원형?", "대답은 Yes, I am. / No, I'm not.처럼 be 동사로 짧게 합니다.", "Is he going to come to the party?", "그는 파티에 올 거야?"),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:be-going-to"], prompt: "Look at those black clouds! It ___.",
        options: [
          { text: "is going to rain", why: "정답. 눈앞에 보이는 근거(검은 구름)가 있는 예측입니다." },
          { text: "rains", why: "현재시제는 습관이나 사실에 씁니다. 곧 일어날 일을 예측하지 않습니다." },
          { text: "is raining tomorrow", why: "Look at those clouds!와 tomorrow는 어울리지 않고, 날씨 예측에 현재진행형은 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("지금 보이는 증거로 '곧 ~하겠다'고 예측할 때 be going to를 씁니다.", "증거 + be going to", "Be careful! You're going to fall!처럼 위험을 경고할 때도 씁니다.", "She's going to have a baby in May.", "그녀는 5월에 출산할 예정이다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:be-going-to"], ko: "너 오늘 밤에 뭐 할 거야?",
        words: ["What", "are", "you", "going", "to", "do", "tonight"], answers: ["What are you going to do tonight"],
        feedback: fb("의문사 의문문은 의문사 + be + 주어 + going to + 동사원형 순서입니다.", "What + are + you + going to + do?", "계획을 물을 때 가장 자주 쓰는 질문입니다. 통째로 외워 두세요.", "Where are you going to stay?", "어디에서 묵을 거야?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:be-going-to"], source: "나는 내년에 이사할 거야.",
        answers: ["I'm going to move next year", "I am going to move next year", "Next year I'm going to move", "I'm going to move house next year"],
        feedback: fb("이미 결정한 계획은 be going to로 말합니다.", "I'm going to + 동사원형 + 미래 시점", "'이사하다'는 move(또는 move house)입니다. move to + 장소로 어디로 가는지 덧붙일 수 있습니다.", "We're going to move to Incheon.", "우리는 인천으로 이사할 거야."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: gonna and wanna", titleKo: "발음: gonna와 wanna",
    objective: "빠른 말에서 going to가 gonna로, want to가 wanna로 줄어드는 소리를 알아듣고, 쓸 때는 원래 형태로 씁니다.",
    pronunciationId: "gonna-wanna",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:gonna-wanna", "listening"],
        audio: "I'm going to call you later.", options: ["I'm going to call you later.", "I'm going to the hall later."], answers: ["I'm going to call you later."],
        feedback: fb("going to 뒤에 동사(call)가 오면 '~할 거야'라는 계획이고, 빠르게 말하면 [고너]처럼 들립니다.", "going to + 동사 → gonna", "going to + 장소(the hall)는 '~에 가는 중'이라 gonna로 줄지 않습니다.", "I'm going to the gym. (gonna ✗)", "나 체육관 가는 중이야."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:gonna-wanna"], prompt: "In which sentence can 'going to' sound like 'gonna'?",
        options: [
          { text: "I'm going to Jeju tomorrow.", why: "going to 뒤가 장소(Jeju)입니다. 이때 going은 '가다'라서 줄지 않습니다." },
          { text: "I'm going to learn Spanish.", why: "정답. going to + 동사원형(learn)이라 gonna로 줄여 말할 수 있습니다." },
          { text: "She's going to school now.", why: "school은 장소입니다. '학교에 가는 중'이라 gonna로 말하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("gonna는 미래를 나타내는 going to + 동사원형에서만 생깁니다.", "going to + 동사 = gonna / going to + 장소 = 그대로", "구별 요령: to 뒤를 보세요. 동사면 gonna가 가능합니다.", "We're gonna be late! (말할 때)", "우리 늦겠어!"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:gonna-wanna", "listening"],
        audio: "Do you want to come with us?", options: ["Do you want to come with us?", "Do you want a cup of tea?"], answers: ["Do you want to come with us?"],
        feedback: fb("want to는 t 두 개가 합쳐지고 약해져 [워너]처럼 들립니다.", "want to → wanna /ˈwɑːnə/", "주어가 he/she면 wants to라서 wanna로 줄지 않습니다.", "Do you want to grab lunch?", "점심 먹으러 갈래?"),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:gonna-wanna", "writing"], prompt: "You are writing an email to your teacher. Which sentence should you write?",
        options: [
          { text: "I'm gonna send my homework tonight.", why: "gonna는 말할 때의 소리입니다. 선생님께 쓰는 글에는 쓰지 않습니다." },
          { text: "I'm going to send my homework tonight.", why: "정답. 글에서는 원래 형태 going to를 씁니다." },
          { text: "I gonna send my homework tonight.", why: "am이 빠졌습니다. 말할 때도 I'm gonna입니다." },
        ],
        answer: 1,
        feedback: fb("gonna와 wanna는 소리를 받아 적은 것이라 격식 있는 글에서는 going to, want to로 씁니다.", "말: gonna / 글: going to", "친구와의 문자에서는 gonna를 써도 괜찮지만, 시험·이메일에서는 쓰지 마세요.", "I want to apply for the job. (글)", "그 일자리에 지원하고 싶습니다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:gonna-wanna", "speaking"],
        target: "I'm going to take a break.",
        feedback: fb("I'm going to를 한 덩어리로 [아임고너]처럼 빠르게 말하고, 강세는 take와 break에 둡니다.", "I'm gonna TAKE a BREAK", "중요한 단어(동사, 명사)만 세게, 나머지는 약하게 말하면 자연스럽습니다.", "I'm going to get some sleep.", "나 잠 좀 잘래."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:gonna-wanna", "speaking"],
        target: "Do you want to watch a movie?",
        feedback: fb("Do you want to를 [쥬워너]처럼 이어서 말하고, watch와 movie를 강하게 말하세요.", "Do you wanna WATCH a MOVIE?", "Do you는 빠르게 [쥬]처럼 줄어듭니다.", "Do you want to go for a walk?", "산책 갈래?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Talk about next year", titleKo: "말하기: 내년 계획",
    objective: "내년 계획을 be going to로 말하고, 언제·왜를 덧붙여 계획에 관한 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:be-going-to"],
        target: "Next year, I'm going to take a big trip.",
        feedback: fb("시간 표현(Next year)을 먼저 말하고 쉼표에서 잠깐 쉬면 듣는 사람이 따라가기 쉽습니다.", "Next year, + I'm going to …", "big trip처럼 핵심 단어에 강세를 두세요.", "This summer, I'm going to learn to swim.", "이번 여름에 수영을 배울 거야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-going-to"],
        target: "What are you going to do next year?", promptKo: "내년 계획 하나를 be going to로 말하세요. 예: I'm going to start a new job.",
        requirements: [
          { pattern: "\\b(i'm|i am) going to\\b", label: "I'm going to …" },
        ],
        feedback: fb("What are you going to do? 질문에는 I'm going to + 동사원형으로 답합니다.", "I'm going to + 동사원형", "한 가지 계획을 말한 뒤 and로 하나 더 붙여 보세요.", "I'm going to learn Japanese and visit Osaka.", "일본어를 배우고 오사카에 갈 거야."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-going-to"],
        target: "Why are you going to do that?", promptKo: "계획의 이유를 because 또는 to + 동사원형으로 말하세요. 예: Because I want to work abroad.",
        requirements: [
          { pattern: "\\b(because|to [a-z]+|so)\\b", label: "이유 (because / to + 동사)" },
        ],
        feedback: fb("이유는 because + 문장 또는 to + 동사원형(목적)으로 말합니다.", "because + 문장 / to + 동사원형", "Because I want to … 는 이유와 희망을 함께 말하는 유용한 틀입니다.", "I'm going to save money to buy a car.", "차를 사려고 돈을 모을 거야."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-going-to"],
        target: "Are you going to stay in your city next year?", promptKo: "Yes, I am / No, I'm not으로 시작하고 한 문장을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i am|no,? i'm not|no,? i am not)\\b", label: "Yes, I am / No, I'm not" },
        ],
        feedback: fb("be going to 의문문에는 be 동사로 짧게 답합니다. Yes, I do로 답하지 않습니다.", "Are you going to …? → Yes, I am. / No, I'm not.", "짧은 대답 뒤에 계획을 덧붙이면 대화가 이어집니다.", "No, I'm not. I'm going to move to Seoul.", "아니. 서울로 이사할 거야."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-going-to"],
        target: "What aren't you going to do next year?", promptKo: "내년에 하지 않을 일을 I'm not going to로 말하세요. 예: I'm not going to eat so much fast food.",
        requirements: [
          { pattern: "\\b(i'm|i am) not going to\\b", label: "I'm not going to …" },
        ],
        feedback: fb("하지 않기로 결심한 일은 I'm not going to + 동사원형으로 말합니다.", "I'm not going to + 동사원형", "새해 결심을 말할 때 자주 쓰는 틀입니다.", "I'm not going to stay up late on weeknights.", "평일에는 늦게까지 안 깨어 있을 거야."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:be-going-to"],
        audio: "I'm going to work less and spend more time with my family.",
        answers: ["I'm going to work less and spend more time with my family", "I am going to work less and spend more time with my family"],
        feedback: fb("going to 뒤 동사 두 개(work, spend)가 and로 이어집니다. 두 번째 동사 앞에 going to를 반복하지 않습니다.", "going to + 동사1 + and + 동사2", "spend time with + 사람 = ~와 시간을 보내다.", "I'm going to read more and sleep earlier.", "책을 더 읽고 더 일찍 잘 거야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Predictions", titleKo: "예측 표현",
    objective: "probably, definitely, perhaps로 확신의 정도를 조절하고, hope와 predict로 미래에 대한 생각을 말합니다.",
    vocabIds: ["probably", "definitely", "perhaps", "future", "hope", "predict"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:probably"], prompt: "Where does 'probably' go? \"It ___ rain ___ tomorrow.\"",
        options: [
          { text: "It probably will rain tomorrow.", why: "긍정문에서는 will 뒤에 두는 것이 일반적입니다." },
          { text: "It will probably rain tomorrow.", why: "정답. 긍정문: will + probably + 동사원형." },
          { text: "It will rain probably tomorrow.", why: "동사와 시간 표현 사이에 끼우면 어색합니다." },
        ],
        answer: 1,
        feedback: fb("probably는 긍정문에서 will 뒤, 부정문에서는 won't 앞에 옵니다.", "will probably / probably won't", "부정문 예: It probably won't rain.", "She'll probably be late.", "그녀는 아마 늦을 거야."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:probably"], sentence: "He ___ won't come. He's very busy.",
        answers: ["probably"], traps: { perhaps: "perhaps는 보통 문장 맨 앞에 둡니다: Perhaps he won't come.", definitely: "바쁘다는 근거만 있으니 아주 확실하다기보다 '아마'가 자연스럽습니다." },
        feedback: fb("부정문에서는 probably를 won't 앞에 둡니다.", "probably won't", "확신 정도: definitely(100%) > probably(80%) > perhaps(50%).", "We probably won't finish today.", "오늘은 아마 못 끝낼 거야."),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:definitely"], prompt: "You are 100% sure. Which sentence fits?",
        options: [
          { text: "Perhaps I'll come.", why: "perhaps는 50% 정도의 가능성입니다." },
          { text: "I'll probably come.", why: "probably는 꽤 그럴 것 같지만 100%는 아닙니다." },
          { text: "I'll definitely come.", why: "정답. definitely는 확실하다는 뜻입니다." },
        ],
        answer: 2,
        feedback: fb("확실할 때는 definitely를 씁니다. 위치는 probably와 같아 will 뒤, won't 앞입니다.", "will definitely / definitely won't", "철자 주의: definitely (definately ✗). finite가 들어 있다고 기억하세요.", "I definitely won't forget your birthday.", "네 생일은 절대 안 잊을게."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:hope"], sentence: "I hope you ___ a great time in London.",
        answers: ["have", "'ll have", "will have"], traps: { to: "hope 뒤에 사람 주어가 오면 문장(you have)이 옵니다. hope you to ✗", having: "hope 뒤 문장의 동사는 -ing가 아닙니다." },
        feedback: fb("hope 뒤에 다른 사람이 주어인 문장이 오면 현재형이나 will로 미래를 말합니다.", "I hope (that) + 주어 + 현재형/will", "자기 일이면 hope to: I hope to see you soon.", "I hope it doesn't rain tomorrow.", "내일 비가 안 왔으면 좋겠어."),
      },
      {
        id: `${U}-l5-e5`, type: "correct", tags: ["vocab:predict"], sentence: "Scientists predict that the summers is going to get hotter.",
        answers: ["Scientists predict that the summers are going to get hotter", "Scientists predict that summers are going to get hotter"],
        feedback: fb("summers는 복수 주어라서 is가 아니라 are going to입니다.", "복수 주어 + are going to", "predict that + 문장 = ~라고 예측하다.", "Experts predict that prices will rise.", "전문가들은 가격이 오를 거라고 예측한다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:future"], ko: "앞으로 무슨 일이 일어날지 아무도 몰라.",
        words: ["Nobody", "knows", "what", "will", "happen", "in", "the", "future"], answers: ["Nobody knows what will happen in the future"],
        feedback: fb("'미래에, 앞으로'는 in the future로 the가 꼭 필요합니다.", "in the future", "nobody는 단수 취급이라 knows입니다.", "In the future, cars will drive themselves.", "미래에는 차가 스스로 운전할 것이다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:perhaps"], source: "어쩌면 내년에 다시 올게.",
        answers: ["Perhaps I'll come back next year", "Perhaps I will come back next year", "Maybe I'll come back next year", "Perhaps I'll come again next year", "Maybe I will come back next year"],
        feedback: fb("perhaps(= maybe)는 문장 맨 앞에 두는 것이 가장 자연스럽습니다.", "Perhaps + 주어 + will …", "perhaps는 조금 더 격식 있고, maybe는 일상 대화에서 더 흔합니다.", "Perhaps we'll meet again.", "어쩌면 우리 다시 만날지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "will vs be going to", titleKo: "will과 be going to",
    objective: "미리 정한 계획(be going to)과 말하는 순간의 결정·약속(will)을 구별하고, 근거 있는 예측과 의견에 따른 예측을 나눠 씁니다.",
    grammarTopicId: "will-going-to",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:will-going-to"], prompt: "\"The phone's ringing!\" — \"OK, I ___ it.\"",
        options: [
          { text: "'ll get", why: "정답. 지금 이 순간 결정한 일이라 will입니다." },
          { text: "'m going to get", why: "be going to는 미리 정해 둔 계획입니다. 전화가 울리는 걸 미리 알 수는 없습니다." },
          { text: "get", why: "현재시제로는 '받겠다'는 결정을 말할 수 없습니다." },
        ],
        answer: 0,
        feedback: fb("말하는 순간 즉석에서 결정한 일은 will로 말합니다.", "즉석 결정 → will", "I'll get it. / I'll have the pasta. / I'll help you.는 모두 즉석 결정입니다.", "It's cold. — I'll close the window.", "춥다. — 창문 닫을게."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:will-going-to"], prompt: "\"Why did you buy paint?\" — \"I ___ my room.\"",
        options: [
          { text: "'ll paint", why: "페인트를 이미 사 둔 상태라 즉석 결정이 아니라 계획입니다." },
          { text: "'m going to paint", why: "정답. 이미 정하고 준비까지 한 계획이라 be going to입니다." },
          { text: "paint", why: "현재시제는 습관을 말합니다. 방을 칠할 계획을 말하지 못합니다." },
        ],
        answer: 1,
        feedback: fb("이미 정하고 준비한 계획에는 be going to를 씁니다.", "계획(미리 결정) → be going to", "준비 행동(페인트 구입, 표 예매)이 있으면 going to의 신호입니다.", "I've got the tickets. We're going to see a musical.", "표 샀어. 우리 뮤지컬 볼 거야."),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:will-going-to"], sentence: "This bag looks heavy. I ___ help you.",
        answers: ["'ll", "will"], traps: { "am going to": "도와주겠다는 것은 지금 본 상황에 대한 즉석 제안이라 will이 자연스럽습니다.", "going to": "be 동사 없이 going to만 쓸 수 없습니다." },
        feedback: fb("도와주겠다는 제안(offer)도 즉석 결정이라 will을 씁니다.", "제안 → I'll …", "질문 형태 제안은 Shall I …?: Shall I carry it?", "You look tired. I'll make some tea.", "피곤해 보이네. 차 끓여 줄게."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:will-going-to"], prompt: "Which prediction is based on what you can SEE now?",
        options: [
          { text: "I think robots will do most jobs one day.", why: "개인적인 의견에 따른 예측이라 will이 자연스럽습니다." },
          { text: "Watch out! That glass is going to fall!", why: "정답. 눈앞의 근거(떨어지려는 유리잔)가 있는 예측입니다." },
          { text: "I'm sure you'll pass the test.", why: "I'm sure는 의견·믿음에 따른 예측입니다." },
        ],
        answer: 1,
        feedback: fb("근거가 지금 보이면 be going to, 생각·의견이면 will을 씁니다.", "증거 → going to / I think·I'm sure → will", "I think, I'm sure, probably와 함께라면 will이 기본입니다.", "I think it'll be a nice day.", "날씨가 좋을 것 같아."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:will-going-to"], sentence: "Don't worry, I will to call you tonight.",
        answers: ["Don't worry, I will call you tonight", "Don't worry, I'll call you tonight"],
        feedback: fb("will은 조동사라서 바로 뒤에 동사원형이 옵니다. to를 넣지 않습니다.", "will + 동사원형", "going to에 있는 to를 will에 섞어 쓰는 실수가 많습니다.", "I promise I'll be on time.", "제시간에 올게, 약속해."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:will-going-to"], instruction: "Make it negative using the short form.", source: "I will tell anyone.",
        answers: ["I won't tell anyone", "I will not tell anyone"],
        feedback: fb("will not의 줄임말은 won't입니다. willn't는 없습니다.", "will not = won't /woʊnt/", "won't [워운트]와 want [원트]는 모음이 달라 구별해서 발음해야 합니다.", "Don't worry, it won't take long.", "걱정 마, 오래 안 걸려."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:will-going-to"], source: "(식당에서 메뉴를 보다가) 나는 스테이크로 할게.",
        answers: ["I'll have the steak", "I will have the steak", "I'll have steak", "I'll get the steak"],
        feedback: fb("메뉴를 보고 바로 정하는 주문은 즉석 결정이라 I'll have …입니다.", "주문 → I'll have …", "I'm going to have the steak도 들리지만, 고르는 순간에는 I'll have가 가장 자연스럽습니다.", "I'll have a glass of water, please.", "물 한 잔 주세요."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: New Year resolutions", titleKo: "읽기: 새해 결심",
    objective: "세 사람의 새해 결심을 읽고 각자의 계획과 이유를 찾으며, 글 속 going to와 will의 쓰임을 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: RESOLUTIONS, question: "What has Junho already done?",
        options: [
          { text: "He has joined a gym.", why: "정답: 'I've already joined a gym near my office.'" },
          { text: "He has stopped going to the gym.", why: "친구들이 2월에 그만둘 거라고 예측할 뿐, 아직 그만두지 않았습니다." },
          { text: "He has bought a bike.", why: "자전거 이야기는 없습니다." },
        ],
        answer: 0,
        feedback: fb("already joined는 이미 준비를 마쳤다는 뜻입니다. 그래서 그의 결심은 be going to로 말하는 계획입니다.", "준비 완료 + be going to", "already, just가 보이면 '이미 한 일'을 찾는 질문의 단서입니다.", "I've already booked the hotel.", "호텔은 벌써 예약했어."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: RESOLUTIONS, question: "Why is Hana going to stop buying coffee every day?",
        options: [
          { text: "Because coffee is bad for her health.", why: "건강 이야기는 나오지 않습니다." },
          { text: "To save money for a trip to Spain.", why: "정답: 'I'm going to save money for a trip to Spain.'" },
          { text: "Because she doesn't like lattes.", why: "오히려 'I'll definitely miss my morning latte'라고 말합니다." },
        ],
        answer: 1,
        feedback: fb("커피를 줄이는 것은 스페인 여행을 위한 저축의 방법입니다.", "save money for + 목적", "목적과 방법을 연결해서 읽으세요: save money → not buy coffee.", "I'm walking to work to save money.", "돈을 아끼려고 걸어서 출근해."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: RESOLUTIONS, question: "When does Minseo's cooking class start?",
        options: [
          { text: "In the summer", why: "여름은 가족에게 저녁을 만들어 줄 수도 있는 시점입니다." },
          { text: "Next Saturday", why: "정답: 'I'm starting a cooking class next Saturday.'" },
          { text: "In February", why: "2월은 Junho 이야기에 나옵니다." },
        ],
        answer: 1,
        feedback: fb("I'm starting …처럼 현재진행형도 날짜가 정해진 가까운 일정을 말할 수 있습니다.", "현재진행형 + 미래 시점 = 확정된 일정", "be going to와 비슷하지만 날짜·시간이 정해진 약속에 더 잘 어울립니다.", "We're meeting at six tomorrow.", "우리 내일 6시에 만나."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:probably"], passage: RESOLUTIONS, question: "What do Junho's friends predict?",
        options: [
          { text: "He will go to the gym every day.", why: "그가 계획한 횟수는 일주일에 세 번입니다." },
          { text: "He will probably stop in February.", why: "정답: 'My friends think I'll probably stop in February.'" },
          { text: "He will get fit by the summer.", why: "친구들의 예측은 부정적입니다." },
        ],
        answer: 1,
        feedback: fb("think + will + probably는 의견에 따른 예측입니다. 그래서 going to가 아니라 will입니다.", "I think … will probably …", "Junho의 대답 'but I won't!'는 will not의 줄임말로 강한 의지를 보여 줍니다.", "I think she'll probably say yes.", "그녀가 아마 승낙할 것 같아."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:goal"], passage: RESOLUTIONS, question: "According to experts, which resolution is easier to keep?",
        options: [
          { text: "\"I'll exercise more.\"", why: "전문가들은 이 표현이 잊기 쉽다고 말합니다." },
          { text: "\"I'm going to walk for thirty minutes after lunch.\"", why: "정답. 작고 구체적인 목표라서 지키기 쉽습니다." },
          { text: "\"I'm going to be healthy.\"", why: "본문에 없는 표현이고, 구체적이지 않습니다." },
        ],
        answer: 1,
        feedback: fb("본문의 핵심: 목표가 작고 구체적일 때(small and specific) 더 잘 지킨다.", "small and specific goal = real plan", "글의 마지막 문단에 필자의 결론이 자주 나옵니다.", "My goal is to read ten pages a day.", "내 목표는 하루에 10쪽씩 읽는 것이다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:definitely"], source: "I'll definitely miss my morning latte.",
        answers: ["아침 라테가 분명히 그리울 거야", "아침에 마시는 라테가 확실히 그리울 거야", "나는 아침 라테가 분명 그리울 것이다", "아침 라테가 정말 그리울 거야", "아침 라떼가 분명히 그리울 거야"],
        feedback: fb("miss는 '놓치다' 외에 '그리워하다, 아쉬워하다'라는 뜻이 있습니다. definitely는 확신을 더합니다.", "miss + 대상 = ~이 그립다", "I miss you.(보고 싶어)도 같은 miss입니다.", "I'll miss this city.", "이 도시가 그리울 거야."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: summer plans", titleKo: "듣기: 여름 계획",
    objective: "여름 계획에 대한 짧은 대화를 듣고 누가 무엇을 언제 할지 파악하며, going to와 will 문장을 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:be-going-to"],
        audio: "We're going to drive along the east coast in July.",
        answers: ["We're going to drive along the east coast in July", "We are going to drive along the east coast in July"],
        feedback: fb("We're going to는 빠르게 [위어고너]처럼 들립니다. 달 이름 앞에는 in을 씁니다.", "in + 달 (in July)", "along은 '~을 따라'라는 뜻입니다: drive along the coast.", "We're going to walk along the river.", "우리는 강을 따라 걸을 거야."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "My sister isn't going to come with us. She's going to work at a summer camp.", options: ["The sister is going to travel with them.", "The sister is going to work at a camp.", "The sister is going to study."], answers: ["The sister is going to work at a camp."],
        feedback: fb("isn't going to come(오지 않을 것)과 is going to work(일할 것)를 구별해 들어야 합니다.", "isn't going to / is going to", "부정의 n't는 약하게 들리니 문장 전체 의미로 확인하세요.", "He isn't going to join us. He's busy.", "그는 우리랑 안 갈 거야. 바빠."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:will-going-to"],
        audio: "I don't have a plan yet. I think I'll just relax at home.",
        answers: ["I don't have a plan yet. I think I'll just relax at home", "I do not have a plan yet. I think I will just relax at home", "I don't have a plan yet I think I'll just relax at home"],
        feedback: fb("계획이 아직 없으니 going to가 아니라 I think I'll …로 말합니다.", "계획 없음 + I think I'll …", "I'll은 [아일]로 짧게 들립니다. 놓치기 쉬우니 주의하세요.", "I think I'll stay in tonight.", "오늘 밤엔 그냥 집에 있을까 봐."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "vocab:probably"],
        audio: "We'll probably go camping, but it depends on the weather.", options: ["They will definitely go camping.", "They might go camping if the weather is good.", "They are not going to go camping."], answers: ["They might go camping if the weather is good."],
        feedback: fb("probably와 it depends on은 아직 확실하지 않다는 신호입니다.", "probably + it depends on … = 미확정", "확신의 정도를 나타내는 단어(probably, definitely, perhaps)에 귀를 기울이세요.", "It depends on the price.", "가격에 따라 달라."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:will-going-to"],
        audio: "Don't worry. I won't forget.",
        answers: ["Don't worry. I won't forget", "Do not worry. I will not forget", "Don't worry I won't forget"],
        feedback: fb("won't는 [워운트]로 모음이 '오우'입니다. want [원트]와 헷갈리지 마세요.", "won't /woʊnt/ ≠ want /wɑːnt/", "약속할 때는 I won't …로 말합니다.", "I won't be late again.", "다시는 안 늦을게."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-going-to"],
        target: "What are you going to do this summer?", promptKo: "이번 여름 계획을 2문장 이상 말하세요. 확실하지 않은 일은 probably나 perhaps를 써 보세요.",
        requirements: [
          { pattern: "\\b(going to|'ll|will)\\b", label: "미래 표현 (going to / will)" },
          { pattern: "\\b(summer|july|august|june|vacation|holiday)\\b", label: "여름 시기 언급" },
        ],
        feedback: fb("정한 계획은 going to, 아직 확실하지 않은 일은 will probably / perhaps로 나눠 말해 보세요.", "계획: going to / 미정: will probably", "대화에서 들은 표현을 그대로 빌려 써도 좋습니다.", "This summer I'm going to visit Jeju, and I'll probably go hiking.", "이번 여름에 제주에 갈 거고, 아마 등산도 할 거야."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: my five-year plan", titleKo: "쓰기: 5년 계획",
    objective: "앞으로 5년의 계획과 희망을 going to(정한 계획)와 will/hope(예측·희망)를 구별해 한 문단으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:will-going-to"], prompt: "Which sentence is best for a plan you have already made?",
        options: [
          { text: "I'll study in Australia, I think.", why: "I think + will은 아직 정하지 않은 생각처럼 들립니다." },
          { text: "I'm going to study in Australia next year.", why: "정답. 이미 정한 계획에는 be going to가 알맞습니다." },
          { text: "I study in Australia next year.", why: "현재시제로는 개인의 계획을 말하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("계획 글에서는 확실한 계획은 going to, 희망은 hope to, 예측은 will probably로 구별하면 글이 정확해집니다.", "계획 going to / 희망 hope to / 예측 will", "같은 표현만 반복하지 말고 세 가지를 섞어 쓰세요.", "I hope to get a job in design.", "디자인 분야에서 일자리를 얻고 싶다."),
      },
      {
        id: `${U}-l9-e2`, type: "mcq", tags: ["writing"], prompt: "Which time expression best starts the LAST step of a five-year plan?",
        options: [
          { text: "First,", why: "첫 단계를 시작할 때 씁니다." },
          { text: "In five years,", why: "정답. In five years는 '5년 후에'라는 뜻으로 마지막 단계에 어울립니다." },
          { text: "Five years ago,", why: "ago는 과거입니다. 계획에는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("미래의 '~ 후에'는 in + 기간입니다. after five years보다 자연스럽습니다.", "in + 기간 = ~ 후에", "순서 표현: First, → Then, → After that, → In five years,", "I'll call you back in ten minutes.", "10분 후에 다시 전화할게."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:be-going-to", "grammar:will-going-to"],
        prompt: "Write about your plans for the next five years (5–7 sentences).",
        promptKo: "앞으로 5년 계획을 5~7문장으로 쓰세요. 정한 계획은 be going to, 희망은 hope, 예측은 will(probably)로 쓰고, 순서 표현을 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(am|'m|is|are) going to\\b", label: "be going to (정한 계획)" },
          { pattern: "\\b(will|'ll|won't)\\b", label: "will (예측·결심)" },
          { pattern: "\\bhope\\b", label: "hope (희망)" },
          { pattern: "\\b(first|then|after that|in (two|three|four|five|\\d) years)\\b", label: "순서 표현 (First / Then / In … years)" },
        ],
        sample: "I have three big goals for the next five years. First, I'm going to graduate from university next February. Then I'm going to look for a job in marketing. I'm also going to save money every month. After that, I hope to work abroad for a year. In five years, I'll probably live in my own apartment. I think it will be hard, but I won't give up.",
        feedback: fb("계획 글은 순서 표현으로 시간 흐름을 보여 주고, 확신의 정도에 따라 going to / hope / will probably를 나눠 쓰면 설득력이 생깁니다.", "First → Then → After that → In five years", "쓰고 나서 going to 뒤가 모두 동사원형인지 확인하세요.", "Then I'm going to take an English test.", "그다음에 영어 시험을 볼 거야."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 2 exam", titleKo: "2단원 시험",
    objective: "A2 2단원의 목표·예측 어휘, be going to, will과 going to의 구별, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:be-going-to"], sentence: "Minji ___ going to start a new job in March.",
        answers: ["is", "'s"], traps: { are: "Minji는 3인칭 단수라서 is입니다.", will: "will과 going to를 함께 쓰지 않습니다." },
        feedback: fb("3인칭 단수 주어에는 is going to입니다.", "he/she/이름 + is going to", "Minji's going to처럼 줄여 말할 수도 있습니다.", "My brother is going to get married.", "형이 결혼할 예정이다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:will-going-to"], prompt: "\"I'm thirsty.\" — \"Wait here. I ___ you some water.\"",
        options: [
          { text: "'m going to get", why: "목마르다는 말을 듣고 즉석에서 결정했으므로 going to가 아닙니다." },
          { text: "'ll get", why: "정답. 즉석 결정과 제안에는 will을 씁니다." },
          { text: "get", why: "현재시제로는 제안을 말할 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("상대의 말을 듣고 그 자리에서 하겠다고 하면 will입니다.", "즉석 결정 → I'll", "I'll + 동사원형은 도움 제안의 기본 틀입니다.", "I'll open the door for you.", "문 열어 줄게."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:be-going-to"], sentence: "Are you going to visiting Jeju this summer?",
        answers: ["Are you going to visit Jeju this summer?", "Are you going to visit Jeju this summer"],
        feedback: fb("going to 뒤에는 -ing가 아니라 동사원형이 옵니다.", "be going to + 동사원형", "현재진행형(Are you visiting …?)과 섞지 않도록 주의하세요.", "Is she going to drive?", "그녀가 운전할 거야?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:graduate"], sentence: "He's going to graduate ___ college in June.",
        answers: ["from"], traps: { at: "졸업하는 학교 앞에는 from을 씁니다.", in: "in June의 in과 헷갈리지 마세요. 학교 앞은 from입니다." },
        feedback: fb("graduate from + 학교는 꼭 짝으로 외우세요.", "graduate from", "졸업식은 graduation입니다.", "I graduated from high school ten years ago.", "나는 10년 전에 고등학교를 졸업했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:definitely", "vocab:perhaps"], prompt: "Order from MOST sure to LEAST sure.",
        options: [
          { text: "perhaps → probably → definitely", why: "perhaps가 가장 약한 추측입니다. 확실한 것부터 약한 것 순서인데 거꾸로 놓았습니다." },
          { text: "definitely → probably → perhaps", why: "정답. 100% → 약 80% → 약 50%." },
          { text: "probably → definitely → perhaps", why: "definitely가 가장 확실합니다." },
        ],
        answer: 1,
        feedback: fb("확신의 정도는 definitely > probably > perhaps 순입니다.", "definitely > probably > perhaps / maybe", "부정 확신: definitely won't = 절대 안 할 것.", "I definitely won't eat there again.", "거기서 다시는 절대 안 먹어."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:be-going-to"], instruction: "Make a question.", source: "They are going to sell their house.",
        answers: ["Are they going to sell their house?", "Are they going to sell their house"],
        feedback: fb("be 동사(Are)를 주어 앞으로 옮겨 의문문을 만듭니다.", "Are + they + going to + 동사원형?", "대답: Yes, they are. / No, they aren't.", "Is your sister going to come?", "언니가 올 거야?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:be-going-to"],
        audio: "I'm not going to eat out this month. I'm saving money.",
        answers: ["I'm not going to eat out this month. I'm saving money", "I am not going to eat out this month. I am saving money", "I'm not going to eat out this month I'm saving money"],
        feedback: fb("I'm not going to의 not을 놓치면 뜻이 반대가 됩니다. eat out은 '외식하다'입니다.", "I'm not going to + 동사원형", "이유 문장(I'm saving money)이 부정 계획을 뒷받침합니다.", "We're not going to buy a new car this year.", "올해는 새 차를 안 살 거야."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: RESOLUTIONS, question: "Which person's resolution is about food?",
        options: [
          { text: "Junho", why: "Junho의 결심은 운동(get fit)입니다." },
          { text: "Hana", why: "Hana는 커피를 줄이지만, 결심의 핵심은 저축입니다." },
          { text: "Minseo", why: "정답. 'I'm going to learn to cook.'" },
        ],
        answer: 2,
        feedback: fb("learn to cook은 요리를 배운다는 결심입니다. 결심의 '목표'를 찾아야 합니다.", "learn to + 동사원형", "세부 내용(coffee)과 핵심 목표(save money)를 구별하세요.", "I want to learn to drive.", "운전을 배우고 싶어."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:gonna-wanna", "speaking"],
        target: "Are you going to come with us?",
        feedback: fb("Are you going to를 이어서 [아유고너]처럼 말하고, come과 us를 분명하게 말하세요.", "Are you gonna COME with US?", "의문문은 끝을 올려 말하면 자연스럽습니다.", "Are you going to stay long?", "오래 있을 거야?"),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:will-going-to"],
        prompt: "Write 3–4 sentences: one plan you have made, and one prediction about your future.",
        promptKo: "이미 정한 계획 하나(be going to)와 미래에 대한 예측 하나(will probably)를 넣어 3~4문장을 쓰세요.",
        minWords: 20,
        requirements: [
          { pattern: "\\b(am|'m|is|are) going to\\b", label: "be going to (계획)" },
          { pattern: "\\b(will|'ll) probably\\b|\\bprobably won't\\b", label: "will probably (예측)" },
        ],
        sample: "Next month I'm going to start a cooking class. I want to make healthy food at home. I think I'll probably enjoy it, and I'll probably cook for my friends.",
        feedback: fb("계획은 going to, 예측은 will probably로 쓰면 두 가지 미래 표현을 정확하게 구별했음을 보여 줄 수 있습니다.", "계획 going to + 예측 will probably", "probably의 위치(will 뒤, won't 앞)를 다시 확인하세요.", "I'm going to move next year, and I'll probably miss my neighbors.", "내년에 이사할 건데, 아마 이웃들이 그리울 거야."),
      },
    ],
  },
];
