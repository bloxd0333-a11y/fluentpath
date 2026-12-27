import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u11";

const BLOG =
  "A volunteer's blog: Week 6 in Chiang Mai\nHi everyone! Sorry I haven't posted for a while. I've been incredibly busy since I arrived at the elephant sanctuary six weeks ago.\nEvery morning, we get up at 5:30. For the past month, I've been helping the team prepare food for the elephants. It's harder than it sounds: each elephant eats about 150 kilos a day! I've also been teaching English to the children of the local staff in the afternoons. They've been making amazing progress, and yesterday a little girl called Ploy read a whole story to me.\nThe work is exhausting. My back has been hurting since last week, and I've been going to bed at nine o'clock like a grandmother. But I've never felt so energetic and happy.\nSo far, I've learned about thirty words of Thai, I've made friends from eight different countries, and I've washed more elephants than I can count. My mum keeps asking when I'm coming home. Honestly, I've been thinking about staying for another three months.";

export const b1Unit11: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Projects and progress", titleKo: "프로젝트와 진척",
    objective: "진행 중인 일과 활동을 말하는 단어(project, task, complete, renovate, volunteer, organize)를 익힙니다.",
    vocabIds: ["project", "task", "complete", "renovate", "volunteer", "organize"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:renovate"], prompt: "We're ___ our bathroom, so we can't use the shower this week.",
        options: [
          { text: "renovating", why: "정답. 리모델링하다." },
          { text: "volunteering", why: "자원봉사와 관계없습니다." },
          { text: "organizing", why: "정리하다는 뜻이라 공사와 다릅니다." },
        ],
        answer: 0,
        feedback: fb("renovate = 개조·보수하다.", "We're renovating our bathroom.", "명사 renovation.", "The hotel was renovated.", "호텔이 리모델링되었다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:project"], sentence: "Our team has been working ___ this project for six months.",
        answers: ["on"], traps: { at: "work on a project.", in: "work on a project." },
        feedback: fb("work on + 프로젝트.", "working on this project", "do a project보다 자연스러움.", "What are you working on?", "요즘 무슨 일 하고 있어?"),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:volunteer"], sentence: "She ___ at a children's hospital every Saturday.",
        answers: ["volunteers", "works", "helps"], traps: { volunteer: "주어 she → volunteers.", volunteering: "동사가 필요합니다." },
        feedback: fb("volunteer at + 장소.", "She volunteers at a hospital.", "강세 vol-un-TEER.", "I volunteer for a charity.", "나는 자선 단체에서 봉사한다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:complete"], sentence: "Please complete this from before you see the doctor.",
        answers: ["Please complete this form before you see the doctor"],
        feedback: fb("complete a form = 서류를 작성하다.", "complete this form", "from ↔ form 철자 주의.", "Please complete the form in English.", "영어로 양식을 작성해 주세요."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:task"], prompt: "Which word is closest in meaning to 'task'?",
        options: [
          { text: "job", why: "정답. 해야 할 일." },
          { text: "rest", why: "rest는 '휴식'입니다. task는 해야 할 일이므로 job과 가깝습니다." },
          { text: "gift", why: "gift는 '선물'로 관계가 없습니다. task는 해야 할 일입니다." },
        ],
        answer: 0,
        feedback: fb("task = job, piece of work.", "a difficult task", "daily tasks = 일과.", "I've completed all my tasks.", "할 일을 다 끝냈다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:organize"], ko: "나는 엄마를 위한 깜짝 파티를 준비하고 있다.",
        words: ["I'm", "organizing", "a", "surprise", "party", "for", "my", "mum"], answers: ["I'm organizing a surprise party for my mum"],
        feedback: fb("organize an event = 행사를 준비하다.", "organizing a surprise party", "영국식 organising.", "Who organized the trip?", "여행은 누가 준비했어?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:complete", "vocab:task"], source: "우리는 할 일의 절반을 끝냈다.",
        answers: ["We have completed half of the tasks", "We've completed half of the tasks", "We've completed half the tasks", "We have finished half of the tasks", "We've finished half of the tasks", "We've finished half the tasks", "We've done half of the tasks", "We completed half of the tasks"],
        feedback: fb("complete = finish (격식).", "We've completed half of the tasks.", "half of the = half the.", "I've completed the course.", "그 과정을 수료했다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present perfect continuous", titleKo: "현재완료진행형",
    objective: "have / has been + -ing로 과거부터 지금까지 계속되는 동작과 방금까지 하던 일의 흔적을 말합니다.",
    grammarTopicId: "pp-continuous",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:pp-continuous"], sentence: "I've been ___ (wait) for you for forty minutes!",
        answers: ["waiting"], traps: { wait: "been 뒤에는 -ing.", waited: "현재완료진행형은 been + -ing." },
        feedback: fb("have been + -ing.", "I've been waiting for forty minutes.", "for + 기간.", "I've been looking for you!", "너 찾고 있었어!"),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:pp-continuous"], prompt: "Your eyes are red. ___ crying?",
        options: [
          { text: "Are you been", why: "Have + 주어 + been." },
          { text: "Have you been", why: "정답. 흔적 → 직전까지 계속된 동작." },
          { text: "Did you been", why: "did와 been은 함께 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("흔적을 보고 질문 = Have you been -ing?", "Have you been crying?", "기간 없이도 씁니다.", "Have you been running?", "뛰고 있었어?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:pp-continuous"], sentence: "I'm studying English since 2020.",
        answers: ["I've been studying English since 2020", "I have been studying English since 2020"],
        feedback: fb("since + 시점 → 현재완료진행형.", "I've been studying English since 2020.", "현재진행형 ✗.", "She's been living here since May.", "그녀는 5월부터 여기 살고 있다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:pp-continuous"], sentence: "I've been knowing Minji since primary school.",
        answers: ["I've known Minji since primary school", "I have known Minji since primary school", "I've known Minji since elementary school"],
        feedback: fb("know는 상태 동사 → 현재완료.", "I've known Minji since …", "진행형 ✗.", "I've had this car for years.", "이 차를 몇 년째 갖고 있다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:pp-continuous"], instruction: "Combine into one sentence with 'for'.", source: "It started raining three hours ago. It's still raining.",
        answers: ["It has been raining for three hours", "It's been raining for three hours", "It has been raining for 3 hours", "It's been raining for 3 hours"],
        feedback: fb("과거 시작 + 지금도 계속 = have been -ing.", "It's been raining for three hours.", "ago → for.", "We've been driving for two hours.", "두 시간째 운전 중이다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:pp-continuous"], ko: "요즘 잠을 잘 못 자고 있다.",
        words: ["I", "haven't", "been", "sleeping", "well", "lately"], answers: ["I haven't been sleeping well lately"],
        feedback: fb("부정: haven't been + -ing.", "I haven't been sleeping well lately.", "lately = 요즘.", "She hasn't been feeling well.", "그녀는 몸이 계속 안 좋다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:pp-continuous"], source: "그녀는 2021년부터 여기서 일하고 있다.",
        answers: ["She has been working here since 2021", "She's been working here since 2021", "She has worked here since 2021", "She's worked here since 2021"],
        feedback: fb("since + 연도.", "She's been working here since 2021.", "work는 두 형태 모두 가능.", "He's been teaching since 2015.", "그는 2015년부터 가르치고 있다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: weak been", titleKo: "발음: been 약형 [빈]",
    objective: "I've been, she's been, it's been을 [아이빈], [쉬즈빈], [잇츠빈]처럼 약하게 이어 말하고, 빠른 말속의 have를 놓치지 않고 듣습니다.",
    pronunciationId: "been-weak",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:been-weak"], prompt: "In fast speech, how does 'I've been' usually sound?",
        options: [
          { text: "[아이 해브 비인]", why: "축약과 약형을 쓰지 않은 발음입니다." },
          { text: "[아이빈]", why: "정답. 've와 been이 약하게 붙습니다." },
          { text: "[아이 빈즈]", why: "been 끝에는 s 소리가 없습니다. I've의 v가 약해지고 been이 짧아져 이어집니다." },
        ],
        answer: 1,
        feedback: fb("I've been → /aɪv bɪn/ → [아이빈].", "i've-bin WAITing", "have는 거의 들리지 않습니다.", "I've been busy.", "바빴어."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:been-weak"], prompt: "Which word has a LONG vowel /iː/?",
        options: [
          { text: "been (weak form)", why: "약하게 읽는 been은 짧은 /bɪn/입니다. 긴 /iː/는 bean입니다." },
          { text: "bean (콩)", why: "정답. /biːn/." },
          { text: "bin (쓰레기통)", why: "bin은 짧은 /ɪ/입니다. ea로 쓴 bean이 긴 /iː/입니다." },
        ],
        answer: 1,
        feedback: fb("bean /iː/ vs been(약형) /ɪ/.", "BEAN vs bin", "모음 길이 구별.", "I've been eating beans.", "콩을 먹고 있었어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:been-weak", "listening"],
        audio: "It's been raining all morning.",
        answers: ["It's been raining all morning.", "It's been raining all morning", "It has been raining all morning"],
        feedback: fb("It's been → [잇츠빈].", "its-bin RAINing all MORNing", "'s = has.", "It's been snowing.", "눈이 오고 있다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:been-weak", "listening"],
        audio: "We've been working here for years.", options: ["We've been working here for years.", "We were working here for years."], answers: ["We've been working here for years."],
        feedback: fb("we've been [위빈] vs were [워].", "wee-bin WORKing here for YEARS", "/b/ 소리를 들으세요.", "We've been friends for years.", "우리는 오래된 친구다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:been-weak", "speaking"],
        target: "I've been waiting for an hour!",
        feedback: fb("I've been 약하게, HOUR에 강세로 불만 표현.", "i've-bin WAITing for an HOUR ↘!", "an hour → [어나워].", "I've been calling you all day!", "하루 종일 전화했잖아!"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:been-weak", "speaking"],
        target: "How long have you been learning Korean?",
        feedback: fb("have you been → [해뷰빈], 끝은 내림.", "how LONG have-yə-bin LEARNing koREan ↘", "의문사 질문.", "How long have you been here?", "여기 온 지 얼마나 됐어?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Catch up with a friend", titleKo: "말하기: 근황 나누기",
    objective: "오랜만에 만난 친구에게 I've been -ing, lately, since로 최근에 계속해 온 일과 변화를 이야기합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:pp-continuous"],
        target: "It's been ages! What have you been up to?",
        feedback: fb("What have you been up to? = 요즘 어떻게 지냈어?", "its-bin AGes! WHAT have-yə-bin UP to?", "up to = (무엇을) 하며 지내다.", "Not much. I've been working a lot.", "별거 없어. 일을 많이 했어."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-continuous"],
        target: "What have you been doing lately?", promptKo: "최근에 계속해 온 일 두 가지를 I've been + -ing로 말하세요.",
        requirements: [
          { pattern: "\\b(I've|I have) been \\w+ing\\b", label: "I've been + -ing" },
          { pattern: "\\bbeen \\w+ing\\b[\\s\\S]*\\b(been \\w+ing|and \\w+ing)\\b", label: "두 가지 활동" },
        ],
        feedback: fb("I've been -ing, and I've been -ing.", "I've been working a lot, and I've been going to the gym three times a week.", "두 번째 been은 생략 가능.", "I've been travelling and taking photos.", "여행하고 사진 찍으며 지냈어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:how-long-questions"],
        target: "How long have you been living in your current home?", promptKo: "지금 집에 산 지 얼마나 됐는지 for 또는 since로 대답하세요.",
        requirements: [
          { pattern: "\\b(for|since)\\b", label: "for / since" },
          { pattern: "\\b(I've|I have) (been living|lived)\\b", label: "I've been living / I've lived" },
        ],
        feedback: fb("I've been living here for / since …", "I've been living in my apartment since 2022.", "since + 시점, for + 기간.", "I've lived here for five years.", "여기 산 지 5년 됐어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:stressed"],
        target: "You look a bit tired. Is everything OK?", promptKo: "왜 피곤한지 I've been + -ing로 이유를 설명하세요 (stressed, exhausted 등 사용).",
        requirements: [
          { pattern: "\\bbeen \\w+ing\\b", label: "have been + -ing" },
          { pattern: "\\b(tired|exhausted|stressed|worn out|busy)\\b", label: "피곤·스트레스 형용사" },
        ],
        feedback: fb("결과(지침) + 원인(have been -ing).", "I'm exhausted because I've been studying for my exams every night.", "흔적을 설명하는 용법.", "I've been working late, so I'm worn out.", "늦게까지 일해서 지쳤어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-simple-vs-continuous"],
        target: "Tell me about something you've been doing recently AND something you've finished.", promptKo: "계속해 온 일(I've been -ing)과 끝낸 일(I've + p.p.)을 하나씩 말하세요.",
        requirements: [
          { pattern: "\\bbeen \\w+ing\\b", label: "have been + -ing (과정)" },
          { pattern: "\\b(I've|I have) (finished|completed|done|read|written|made|bought|started|learned|learnt|passed|got|watched|visited)\\b", label: "I've + p.p. (결과)" },
        ],
        feedback: fb("과정 vs 결과.", "I've been learning to cook, and I've finished a cooking course.", "두 형태의 초점 차이.", "I've been reading a lot, and I've read three novels.", "책을 많이 읽고 있는데 소설을 세 권 읽었어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Tiredness and effort", titleKo: "피곤과 노력 표현",
    objective: "피로와 노력을 표현하는 단어(exhausted, worn out, stressed, struggle, energetic, catch up)를 익힙니다.",
    vocabIds: ["exhausted", "worn-out", "stressed", "struggle", "energetic", "catch-up"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:exhausted"], prompt: "After the 10 km run, I was completely ___.",
        options: [
          { text: "exhausted", why: "정답. 기진맥진한." },
          { text: "energetic", why: "energetic은 '기운 넘치는'입니다. 10km를 달린 뒤에는 exhausted(지친)가 맞습니다." },
          { text: "exhausting", why: "exhausting은 '지치게 하는'(일, 상황)." },
        ],
        answer: 0,
        feedback: fb("사람 = exhausted, 일 = exhausting.", "I was completely exhausted.", "-ed / -ing 형용사 구별.", "The trip was exhausting.", "여행이 피곤했다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:catch-up"], sentence: "I missed three classes, so I need to catch ___ on my homework.",
        answers: ["up"], traps: { out: "catch up on = 밀린 것을 처리하다.", in: "catch up on." },
        feedback: fb("catch up on + 밀린 일.", "catch up on my homework", "catch up with + 사람.", "Let's catch up soon!", "조만간 만나서 얘기하자!"),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:struggle"], sentence: "Many students ___ with English pronunciation at first.",
        answers: ["struggle"], traps: { struggles: "주어 students(복수).", struggling: "현재시제 동사가 필요합니다." },
        feedback: fb("struggle with + 명사.", "struggle with pronunciation", "struggle to + 동사원형.", "I struggled to understand him.", "그의 말을 알아듣느라 애먹었다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:stressed"], sentence: "I get a lot of stressed at work.",
        answers: ["I get very stressed at work", "I get really stressed at work", "I get stressed at work", "I get a lot of stress at work", "I'm very stressed at work"],
        feedback: fb("stressed는 형용사 → very / really.", "I get very stressed at work.", "a lot of stress (명사)도 가능.", "Don't get stressed.", "스트레스 받지 마."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:worn-out"], prompt: "'These trainers are worn out.' What does it mean?",
        options: [
          { text: "They're new.", why: "worn out은 오래 써서 닳은 상태입니다. 새것이라는 말과 반대입니다." },
          { text: "They're old and damaged from use.", why: "정답." },
          { text: "They're too small.", why: "크기를 말하는 표현이 아닙니다. wear(신다)에서 온 말로 '신어서 다 닳은'이라는 뜻입니다." },
        ],
        answer: 1,
        feedback: fb("물건에 쓰면 '닳은'.", "worn-out trainers", "사람에게 쓰면 '지친'.", "I'm worn out.", "난 지쳤어."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:energetic"], ko: "달리기를 시작한 후로 더 활기차다.",
        words: ["I've", "felt", "more", "energetic", "since", "I", "started", "running"], answers: ["I've felt more energetic since I started running"],
        feedback: fb("since + 과거시제 문장.", "since I started running", "feel + 형용사.", "I've felt better since I quit coffee.", "커피를 끊은 후로 몸이 더 좋다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:exhausted"], source: "밤새 일해서 녹초가 됐다.",
        answers: ["I'm exhausted because I've been working all night", "I am exhausted because I have been working all night", "I've been working all night, so I'm exhausted", "I have been working all night, so I am exhausted", "I worked all night, so I'm exhausted", "I'm exhausted because I worked all night", "I'm worn out because I've been working all night"],
        feedback: fb("결과(exhausted) + 원인(have been -ing).", "I've been working all night, so I'm exhausted.", "so / because로 연결.", "I've been cleaning, so I'm tired.", "청소해서 피곤해."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Simple vs continuous perfect", titleKo: "현재완료 vs 현재완료진행형",
    objective: "결과·횟수·양은 현재완료, 과정·지속 시간·흔적은 현재완료진행형으로 구별해 씁니다.",
    grammarTopicId: "pp-simple-vs-continuous",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:pp-simple-vs-continuous"], prompt: "I ___ three emails this morning.",
        options: [
          { text: "have been writing", why: "숫자(양)가 나오면 현재완료." },
          { text: "have written", why: "정답. 결과·양." },
          { text: "am writing", why: "이미 쓴 결과를 말하므로 현재완료." },
        ],
        answer: 1,
        feedback: fb("양·횟수 → 현재완료.", "I've written three emails.", "숫자 + 진행형 ✗.", "She's called me five times.", "그녀가 다섯 번이나 전화했어."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:pp-simple-vs-continuous"], prompt: "Why are your clothes covered in paint? – I ___ the fence.",
        options: [
          { text: "have been painting", why: "정답. 흔적 → 과정." },
          { text: "have painted", why: "결과를 말할 때. 옷의 페인트(흔적)는 과정을 설명합니다." },
          { text: "paint", why: "현재시제는 습관입니다." },
        ],
        answer: 0,
        feedback: fb("흔적의 이유 → have been -ing.", "I've been painting the fence.", "과정 강조.", "I've been cooking, so the kitchen's a mess.", "요리하느라 부엌이 엉망이야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:pp-simple-vs-continuous"], sentence: "Look! I've been finishing the puzzle!",
        answers: ["Look! I've finished the puzzle", "Look, I've finished the puzzle", "I've finished the puzzle"],
        feedback: fb("완성 결과 → 현재완료.", "I've finished the puzzle!", "finish는 결과 동사.", "I've found my keys!", "열쇠 찾았다!"),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:pp-simple-vs-continuous"], prompt: "She's ___ for two hours, and she's ___ 100 pages.",
        options: [
          { text: "been reading / read", why: "정답. 시간 → 진행형, 양 → 현재완료." },
          { text: "read / been reading", why: "순서가 바뀌었습니다. 100 pages(양)에는 현재완료." },
          { text: "been reading / been reading", why: "양(100 pages)에는 진행형을 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("시간 → been reading / 양 → read.", "She's been reading for two hours, and she's read 100 pages.", "한 문장에 두 형태.", "I've been running for an hour and I've done 10 km.", "한 시간 뛰어서 10킬로를 달렸다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:pp-simple-vs-continuous"], instruction: "Change to the present perfect continuous to focus on the activity.", source: "I've cleaned the house.",
        answers: ["I've been cleaning the house", "I have been cleaning the house"],
        feedback: fb("결과 → 과정.", "I've been cleaning the house.", "다 끝났는지는 불분명.", "I've been tidying my room.", "방 정리하고 있었어."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:pp-simple-vs-continuous"], ko: "누가 내 케이크를 먹고 있었어! (조금 줄었다)",
        words: ["Someone", "has", "been", "eating", "my", "cake"], answers: ["Someone has been eating my cake"],
        feedback: fb("흔적 → 진행형 (다 먹진 않음).", "Someone has been eating my cake!", "has eaten = 다 먹었다.", "Someone's been using my phone.", "누가 내 폰을 쓰고 있었어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:pp-simple-vs-continuous"], source: "나는 이번 달에 책을 네 권 읽었다.",
        answers: ["I have read four books this month", "I've read four books this month", "I have read 4 books this month", "I've read 4 books this month"],
        feedback: fb("양 + this month → 현재완료.", "I've read four books this month.", "this month는 아직 안 끝남.", "We've had three meetings this week.", "이번 주에 회의를 세 번 했다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: a volunteer's blog", titleKo: "읽기: 봉사자 블로그",
    objective: "태국 코끼리 보호소 봉사자의 블로그를 읽고 현재완료진행형(계속된 활동)과 현재완료(결과)를 구별하며 내용을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:how-long-questions"], passage: BLOG, question: "How long has the writer been at the sanctuary?",
        options: [
          { text: "Six weeks", why: "정답: 'since I arrived … six weeks ago.'" },
          { text: "Three months", why: "3개월 더 머물까 생각 중입니다." },
          { text: "One month", why: "음식 준비를 한 기간입니다." },
        ],
        answer: 0,
        feedback: fb("since I arrived six weeks ago = 6주 전부터.", "I've been incredibly busy since I arrived …", "since + 과거시제.", "I've been here since Monday.", "월요일부터 여기 있었어."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:pp-continuous"], passage: BLOG, question: "What has the writer been doing in the afternoons?",
        options: [
          { text: "Washing elephants", why: "본문에 있지만 오후 일로 언급되지 않았습니다." },
          { text: "Teaching English to staff children", why: "정답: 'I've also been teaching English … in the afternoons.'" },
          { text: "Learning Thai", why: "태국어 30단어를 배웠지만 오후 일로 언급되지 않았습니다." },
        ],
        answer: 1,
        feedback: fb("I've been teaching = 계속해 오는 활동.", "I've also been teaching English", "in the afternoons = 오후마다.", "She's been teaching yoga.", "그녀는 요가를 가르치고 있다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:pp-continuous"], passage: BLOG, question: "What problem has the writer had since last week?",
        options: [
          { text: "Her back has been hurting.", why: "정답: 'My back has been hurting since last week.'" },
          { text: "She has lost her phone.", why: "휴대폰을 잃어버렸다는 말은 없습니다. since last week가 붙은 문장의 주어는 My back입니다." },
          { text: "She can't sleep.", why: "오히려 9시에 잠든다고 했습니다." },
        ],
        answer: 0,
        feedback: fb("has been hurting = 계속 아프다.", "My back has been hurting since last week.", "신체 통증에도 진행형.", "My head has been aching all day.", "하루 종일 머리가 아프다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:pp-simple-vs-continuous"], passage: BLOG, question: "Which sentence describes a RESULT, not an ongoing activity?",
        options: [
          { text: "I've been helping the team prepare food.", why: "진행 중인 활동입니다." },
          { text: "I've made friends from eight different countries.", why: "정답. 현재완료 = 결과·양." },
          { text: "I've been thinking about staying.", why: "계속되는 생각(과정)입니다." },
        ],
        answer: 1,
        feedback: fb("숫자·결과 → 현재완료.", "I've made friends from eight countries.", "So far = 지금까지.", "So far, I've visited ten cities.", "지금까지 열 개 도시를 방문했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: BLOG, question: "What is the writer thinking about?",
        options: [
          { text: "Going home early", why: "엄마가 언제 오냐고 묻지만 본인은 다릅니다." },
          { text: "Staying for another three months", why: "정답: 'I've been thinking about staying for another three months.'" },
          { text: "Moving to Bangkok", why: "방콕은 나오지 않습니다. thinking about 뒤의 staying for another three months가 답입니다." },
        ],
        answer: 1,
        feedback: fb("think about + -ing.", "I've been thinking about staying", "계속 고민 중.", "I've been thinking about quitting.", "그만둘까 계속 생각 중이야."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:pp-continuous"], source: "They've been making amazing progress.",
        answers: ["그들은 놀라운 발전을 하고 있다", "그들은 놀랍게 발전하고 있다", "그들은 엄청난 발전을 이루고 있다", "그들은 놀라운 진전을 보이고 있다", "아이들은 놀랍게 발전하고 있다", "그들은 굉장한 발전을 하고 있다", "그들은 놀라울 만큼 발전하고 있다"],
        feedback: fb("have been making progress = 계속 발전해 왔다.", "They've been making amazing progress.", "make progress = 발전하다.", "You've been making good progress.", "넌 잘 발전하고 있어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: long time no see", titleKo: "듣기: 오랜만이야",
    objective: "오랜만에 만난 두 친구의 대화를 듣고 각자 최근에 해 온 일, 기간, 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:pp-continuous"],
        audio: "Minho! Long time no see! What have you been up to?",
        answers: ["Minho! Long time no see! What have you been up to?", "Minho! Long time no see! What have you been up to", "Minho, long time no see! What have you been up to?", "Minho. Long time no see. What have you been up to"],
        feedback: fb("What have you been up to? = 요즘 뭐 하고 지냈어?", "Long time no see!", "근황 질문의 고정 표현.", "What have you been doing?", "뭐 하고 지냈어?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:pp-continuous"],
        audio: "I've been working at a startup since last spring. It's been crazy busy.", options: ["He started a new job about a year ago.", "He has just finished his job.", "He doesn't work."], answers: ["He started a new job about a year ago."],
        feedback: fb("since last spring = 작년 봄부터.", "I've been working at a startup since last spring.", "crazy busy = 엄청 바쁜.", "It's been really busy.", "정말 바빴어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:how-long-questions"],
        audio: "How long have you been doing yoga? You look so healthy!", options: ["She is asking how long he has done yoga.", "She is asking when he will start yoga.", "She is asking where he does yoga."], answers: ["She is asking how long he has done yoga."],
        feedback: fb("How long have you been -ing? = ~한 지 얼마나 됐어?", "How long have you been doing yoga?", "지금도 하고 있음.", "How long have you been running?", "달리기한 지 얼마나 됐어?"),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:pp-simple-vs-continuous"],
        audio: "About eight months. I've lost six kilos, and I've been sleeping much better.",
        answers: ["About eight months. I've lost six kilos, and I've been sleeping much better", "About eight months. I've lost six kilos and I've been sleeping much better", "About 8 months. I've lost 6 kilos, and I've been sleeping much better"],
        feedback: fb("결과(lost six kilos) + 계속(been sleeping).", "I've lost six kilos, and I've been sleeping much better.", "두 형태의 초점 차이.", "I've lost weight and I've been feeling great.", "살도 빠지고 컨디션도 좋아."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:catch-up"],
        audio: "We should catch up properly. Are you free for dinner next week?", options: ["She wants to meet again to talk more.", "She wants to run faster.", "She's too busy to meet."], answers: ["She wants to meet again to talk more."],
        feedback: fb("catch up = 밀린 근황을 나누다.", "We should catch up properly.", "properly = 제대로.", "Let's catch up over coffee.", "커피 마시면서 얘기하자."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-continuous", "grammar:pp-simple-vs-continuous"],
        target: "Now imagine you met Minho. Tell him what you've been doing and one thing you've achieved.", promptKo: "민호에게 최근에 해 온 일(I've been -ing)과 이룬 일(I've + p.p.)을 하나씩 말하세요.",
        requirements: [
          { pattern: "\\bbeen \\w+ing\\b", label: "have been + -ing" },
          { pattern: "\\b(I've|I have) (?!been)\\w+(ed|en|t|wn|ne|ght|un|ost|ade|ot|id)\\b", label: "I've + p.p. (결과)" },
        ],
        feedback: fb("과정 + 결과.", "I've been studying English every day, and I've passed my B1 exam.", "근황 대화의 기본 패턴.", "I've been saving money, and I've bought a car.", "돈을 모아서 차를 샀어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: an update email", titleKo: "쓰기: 근황 이메일",
    objective: "오랜 친구에게 사과 → 최근 계속해 온 일(have been -ing) → 이룬 일(have + p.p.) → 만남 제안으로 구성된 근황 이메일을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:pp-continuous"], prompt: "Which is the most natural first line for an update email to an old friend?",
        options: [
          { text: "Dear Sir, I am writing to inform you …", why: "친구에게는 너무 격식 있습니다." },
          { text: "Hi Jisu! Sorry I haven't been in touch for so long.", why: "정답. 친근한 인사 + 연락 못 한 사과." },
          { text: "Jisu. Answer me.", why: "이름만 부르고 명령하는 말이라 무례하게 들립니다. 오랜만이면 인사와 사과로 시작하세요." },
        ],
        answer: 1,
        feedback: fb("근황 이메일 = 인사 + 연락 못 한 사과.", "Sorry I haven't been in touch for so long.", "be in touch = 연락하다.", "It's been ages since we talked!", "얘기한 지 정말 오래됐다!"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:pp-continuous"], sentence: "I'm working at a new company since March.",
        answers: ["I've been working at a new company since March", "I have been working at a new company since March", "I've worked at a new company since March"],
        feedback: fb("since + 시점 → 현재완료(진행)형.", "I've been working at a new company since March.", "현재진행형 ✗.", "I've been living in Daejeon since June.", "6월부터 대전에 살고 있어."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:pp-continuous", "grammar:pp-simple-vs-continuous"],
        prompt: "Write an email to a friend you haven't seen for a long time (7–9 sentences).",
        promptKo: "오랫동안 못 본 친구에게 근황 이메일을 7~9문장으로 쓰세요. 연락 못 한 사과, I've been + -ing 두 번 이상, for 또는 since 한 번, I've + p.p.(결과) 한 번, 만나자는 제안(catch up)을 넣으세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\b(sorry|apologi[sz]e)\\b", label: "사과 (Sorry …)" },
          { pattern: "\\bbeen \\w+ing\\b[\\s\\S]*\\bbeen \\w+ing\\b", label: "have been + -ing 두 번 이상" },
          { pattern: "\\b(for|since)\\b", label: "for / since" },
          { pattern: "\\b(I've|I have|we've|we have) (?!been)\\w+", label: "I've + p.p." },
          { pattern: "\\b(catch up|meet|get together|see you)\\b", label: "만남 제안" },
        ],
        sample: "Hi Jisu! Sorry I haven't been in touch for so long. Life has been really busy since I moved to Busan last spring. I've been working at a small design studio near the beach, and I love it. In the evenings, I've been taking surfing lessons, although I'm still terrible at it! I've also been learning to cook, and I've made kimchi for the first time. My parents have been visiting me every month, so I haven't been lonely. How have you been? Are you still working at the bank? If you come to Busan this summer, let's meet and catch up properly.",
        feedback: fb("사과 → 계속해 온 일 → 결과 → 상대 안부 → 만남 제안.", "Sorry I haven't … I've been -ing … I've made … How have you been? Let's catch up.", "상대에게 질문도 하세요.", "How have you been?", "어떻게 지냈어?"),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "How long …?", titleKo: "How long 질문",
    objective: "지금도 계속되는 일은 How long have you been -ing / have you + p.p., 끝난 일은 How long did you로 묻고 for / since로 대답합니다.",
    grammarTopicId: "how-long-questions",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:how-long-questions"], prompt: "You still live in Daegu. Your friend asks: '___ in Daegu?'",
        options: [
          { text: "How long did you live", why: "did you live는 이제 그곳에 살지 않는다는 뜻이 됩니다. 지금도 살고 있으면 현재완료진행을 씁니다." },
          { text: "How long have you been living", why: "정답. 지금도 계속." },
          { text: "How long are you living", why: "현재진행형으로 기간을 묻지 않습니다." },
        ],
        answer: 1,
        feedback: fb("지금도 계속 → have been -ing.", "How long have you been living in Daegu?", "did = 끝난 일.", "How long have you been working there?", "거기서 일한 지 얼마나 됐어?"),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:how-long-questions"], sentence: "I've been playing the piano ___ I was seven.",
        answers: ["since"], traps: { for: "뒤에 시점(I was seven)이 오므로 since.", from: "현재완료에서는 since." },
        feedback: fb("since + 시점 / 문장.", "since I was seven", "for + 기간.", "I've known her since we were kids.", "어릴 때부터 그녀를 알았다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:how-long-questions"], sentence: "How long do you know your best friend?",
        answers: ["How long have you known your best friend"],
        feedback: fb("상태 동사 know → have known.", "How long have you known …?", "진행형 ✗, 현재 ✗.", "How long have you had your phone?", "그 폰 산 지 얼마나 됐어?"),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:how-long-questions"], sentence: "We've been waiting here since twenty minutes.",
        answers: ["We've been waiting here for twenty minutes", "We have been waiting here for twenty minutes", "We've been waiting here for 20 minutes"],
        feedback: fb("기간 → for.", "for twenty minutes", "since + 시점.", "I've been here for an hour.", "여기 온 지 한 시간 됐어."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:how-long-questions"], instruction: "Rewrite using 'It's been … since'.", source: "I last saw you three years ago.",
        answers: ["It's been three years since I saw you", "It's been three years since I last saw you", "It has been three years since I saw you", "It has been three years since I last saw you"],
        feedback: fb("It's been + 기간 + since + 과거.", "It's been three years since I last saw you.", "오랜만일 때 쓰는 표현.", "It's been ages since we met.", "만난 지 정말 오래됐다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:how-long-questions"], ko: "일본에 얼마나 살았어? (지금은 안 산다)",
        words: ["How", "long", "did", "you", "live", "in", "Japan"], answers: ["How long did you live in Japan"],
        feedback: fb("끝난 일 → How long did you …?", "How long did you live in Japan?", "지금도 살면 have been living.", "How long did you stay there?", "거기 얼마나 머물렀어?"),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:how-long-questions"], source: "결혼한 지 얼마나 되셨어요?",
        answers: ["How long have you been married", "How long have you two been married"],
        feedback: fb("be married → have been married.", "How long have you been married?", "상태 = 현재완료.", "How long have you been in Korea?", "한국에 오신 지 얼마나 되셨어요?"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 11 exam", titleKo: "11단원 시험",
    objective: "B1 11단원의 프로젝트·피로 어휘, 현재완료진행형, 현재완료와의 차이, How long 질문, been 약형 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:pp-continuous"], sentence: "She ___ been studying since 8 a.m.",
        answers: ["has", "'s"], traps: { have: "주어 she → has.", is: "현재완료진행형은 has been + -ing." },
        feedback: fb("she has been + -ing.", "She has been studying since 8 a.m.", "축약 she's been.", "He's been sleeping all day.", "그는 하루 종일 자고 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:pp-simple-vs-continuous"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I've been drinking five coffees today.", why: "양(five) → 현재완료." },
          { text: "I've drunk five coffees today.", why: "정답." },
          { text: "I'm drinking five coffees today.", why: "이미 마신 양을 말하므로 현재완료." },
        ],
        answer: 1,
        feedback: fb("숫자 → 현재완료.", "I've drunk five coffees today.", "drink - drank - drunk.", "I've eaten three apples.", "사과를 세 개 먹었다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:how-long-questions"], sentence: "How long are you learning Korean?",
        answers: ["How long have you been learning Korean"],
        feedback: fb("How long + have been -ing.", "How long have you been learning Korean?", "현재진행형 ✗.", "How long have you been driving?", "운전한 지 얼마나 됐어?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:struggle"], sentence: "I've been ___ to finish this report on time.",
        answers: ["struggling", "trying"], traps: { struggle: "been 뒤에는 -ing.", struggled: "현재완료진행형." },
        feedback: fb("struggle to + 동사원형.", "I've been struggling to finish …", "애먹고 있다.", "She's been struggling with stress.", "그녀는 스트레스로 힘들어하고 있다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:exhausted"], prompt: "Which sentence is correct?",
        options: [
          { text: "The marathon was exhausted.", why: "일·상황은 exhausting." },
          { text: "I was exhausted after the marathon.", why: "정답. 사람 = exhausted." },
          { text: "I was exhausting after the marathon.", why: "'내가 남을 지치게 했다'는 뜻이 됩니다." },
        ],
        answer: 1,
        feedback: fb("사람 = -ed, 원인 = -ing.", "I was exhausted.", "The marathon was exhausting.", "The day was exhausting.", "피곤한 하루였다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:pp-continuous"], instruction: "Combine into one sentence with 'since'.", source: "I started waiting at 2 p.m. I'm still waiting.",
        answers: ["I've been waiting since 2 p.m", "I have been waiting since 2 p.m", "I've been waiting since 2 pm", "I have been waiting since 2 pm", "I've been waiting since 2"],
        feedback: fb("since + 시작 시점.", "I've been waiting since 2 p.m.", "지금도 기다리는 중.", "It's been snowing since Monday.", "월요일부터 눈이 오고 있다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:been-weak"],
        audio: "She's been working late.", options: ["She's been working late.", "She was working late."], answers: ["She's been working late."],
        feedback: fb("she's been [쉬즈빈].", "shez-bin WORKing LATE", "/z/와 /b/를 들으세요.", "He's been working hard.", "그는 열심히 일하고 있다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: BLOG, question: "How much does each elephant eat per day?",
        options: [
          { text: "About 30 kilos", why: "30은 태국어 단어 수입니다." },
          { text: "About 150 kilos", why: "정답." },
          { text: "About 8 kilos", why: "8은 친구들의 나라 수(eight different countries)입니다. 먹는 양은 about 150 kilos입니다." },
        ],
        answer: 1,
        feedback: fb("숫자 정보를 정확히 연결.", "each elephant eats about 150 kilos a day", "a day = 하루에.", "I drink two litres of water a day.", "하루에 물 2리터를 마신다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:been-weak", "speaking"],
        target: "It's been ages! I've been meaning to call you.",
        feedback: fb("It's been [잇츠빈], I've been [아이빈].", "its-bin AGes! i've-bin MEANing tə CALL you", "mean to = ~하려고 마음먹다.", "I've been meaning to ask you.", "너한테 물어보려고 했었어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:pp-continuous", "vocab:volunteer"], source: "그녀는 2년째 동물 보호소에서 봉사하고 있다.",
        answers: ["She has been volunteering at an animal shelter for two years", "She's been volunteering at an animal shelter for two years", "She has been volunteering at an animal shelter for 2 years", "She's been volunteering at an animal shelter for 2 years", "She has volunteered at an animal shelter for two years", "She's volunteered at an animal shelter for two years"],
        feedback: fb("for + 기간, volunteer at.", "She's been volunteering at an animal shelter for two years.", "'2년째' = for two years.", "I've been volunteering here for a year.", "여기서 1년째 봉사하고 있다."),
      },
    ],
  },
];
