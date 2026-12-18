import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u2";

const ROUTINE =
  "Minho is 24 years old. He lives in Daejeon and works at a design company. He usually gets up at 6:30. He doesn't have breakfast at home. He buys a sandwich near the office. After work, he goes to the gym three times a week. On Sundays, he sleeps late and calls his parents in Busan.";

export const a1Unit2: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Daily routines", titleKo: "하루 일과 어휘",
    objective: "하루 일과를 말할 때 쓰는 동사와 시간 표현을 자연스러운 짝(연어)으로 익힙니다.",
    vocabIds: ["live", "work", "morning", "usually", "get-up", "breakfast"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:breakfast"], prompt: "Which is the most natural?",
        options: [
          { text: "I have a breakfast at 8.", why: "식사 이름 앞에는 보통 관사를 쓰지 않습니다." },
          { text: "I have breakfast at 8.", why: "정답. have breakfast가 자연스러운 연어입니다." },
          { text: "I do breakfast at 8.", why: "do breakfast는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("breakfast, lunch, dinner 앞에는 a/the를 쓰지 않는 것이 일반적입니다.", "have + 식사 (관사 없음)", "'a big breakfast'처럼 형용사가 붙을 때만 a를 씁니다.", "We have dinner together on Fridays.", "우리는 금요일마다 함께 저녁을 먹는다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:live"], sentence: "I live ___ Seoul.", answers: ["in"],
        traps: { at: "도시·나라 앞에는 at이 아니라 in을 씁니다.", on: "on은 거리 이름(on Main Street) 앞에 씁니다." },
        feedback: fb("도시·나라처럼 넓은 장소 앞에는 in을 씁니다.", "live in + 도시/나라", "주소 단위: in Seoul → on Gangnam-daero → at 123 Gangnam-daero.", "My cousin lives in Canada.", "내 사촌은 캐나다에 산다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:get-up"], prompt: "'Wake up' and 'get up' — which sentence is logical?",
        options: [
          { text: "I wake up at 7, but I get up at 7:20.", why: "정답. 깨는 것(wake up)과 침대에서 나오는 것(get up)은 다른 동작입니다." },
          { text: "I get up at 7, but I wake up at 7:20.", why: "일어나서 침대에서 나온 뒤에 잠에서 깰 수는 없습니다." },
          { text: "I wake up from bed at 7.", why: "'침대에서 나오다'는 get up / get out of bed입니다." },
        ],
        answer: 0,
        feedback: fb("wake up = 잠에서 깨다, get up = 침대에서 일어나다. 한국어의 '일어나다'는 둘 다를 뜻해서 헷갈리기 쉽습니다.", "wake up ≠ get up", "알람이 울렸지만 누워 있다면 'I'm awake, but I'm not up yet.'", "I woke up early but didn't get up until nine.", "일찍 깼지만 9시가 되어서야 일어났다."),
      },
      {
        id: `${U}-l1-e4`, type: "order", tags: ["vocab:usually", "grammar:present-simple"], ko: "나는 보통 지하철로 출근한다.",
        words: ["work", "usually", "I", "to", "by", "go", "subway"], answers: ["I usually go to work by subway"],
        feedback: fb("빈도부사 usually는 일반동사 go 앞에 옵니다. 교통수단은 'by + 교통수단'(관사 없음).", "주어 + 빈도부사 + 동사", "by subway / by bus / on foot(걸어서)를 함께 외우세요.", "She usually goes to school by bus.", "그녀는 보통 버스로 학교에 간다."),
      },
      {
        id: `${U}-l1-e5`, type: "correct", tags: ["vocab:work"], sentence: "I have a lot of works today.",
        answers: ["I have a lot of work today"],
        feedback: fb("'일, 업무'라는 뜻의 work는 셀 수 없는 명사라서 -s를 붙이지 않습니다.", "work (셀 수 없음) / job (셀 수 있음)", "works는 '작품'(works of art)이라는 다른 뜻입니다.", "I have two jobs.", "나는 일을 두 개 한다."),
      },
      {
        id: `${U}-l1-e6`, type: "translate", direction: "ko-en", tags: ["vocab:morning"], source: "나는 아침에 공부해.",
        answers: ["I study in the morning", "I study in the mornings"],
        feedback: fb("하루 중 시간대는 in the morning / in the afternoon / in the evening으로 말합니다. 단, 밤은 at night.", "in the morning", "this morning, every morning 앞에는 in을 쓰지 않습니다.", "I go jogging every morning.", "나는 매일 아침 조깅을 한다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Present simple", titleKo: "현재시제와 3인칭 단수 -s",
    objective: "습관과 사실을 현재시제로 말하고, 3인칭 단수 -s와 do/does 부정·의문문을 정확히 씁니다.",
    grammarTopicId: "present-simple",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:present-simple", "grammar:3rd-person-s"], sentence: "My father ___ (watch) the news every night.",
        answers: ["watches"], traps: { watch: "주어 My father는 3인칭 단수이므로 -es가 필요합니다.", watchs: "-ch로 끝나는 동사는 -es를 붙입니다." },
        feedback: fb("3인칭 단수 주어 + -ch로 끝나는 동사 → watches.", "-s, -sh, -ch, -x, -o + es", "발음도 /ɪz/가 붙어 [워치즈]가 됩니다.", "She washes her car on Sundays.", "그녀는 일요일마다 세차를 한다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:present-simple", "grammar:3rd-person-s"], sentence: "Jimin ___ (study) English after work.",
        answers: ["studies"], traps: { studys: "'자음 + y'는 y를 i로 바꾸고 -es를 붙입니다.", study: "3인칭 단수 주어입니다." },
        feedback: fb("study는 '자음(d) + y'로 끝나므로 y → i + es.", "자음 + y → -ies", "'모음 + y'는 그대로 -s: play → plays.", "He tries his best.", "그는 최선을 다한다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:present-simple", "grammar:do-does"], sentence: "She doesn't likes spicy food.",
        answers: ["She doesn't like spicy food", "She does not like spicy food"],
        feedback: fb("does가 이미 3인칭 단수 표시를 했으므로 뒤의 동사는 원형 like입니다.", "does + 동사원형", "-s는 한 문장에 한 번만: does에 있으면 동사에는 없습니다.", "He doesn't drink coffee.", "그는 커피를 마시지 않는다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:present-simple", "grammar:do-does"], prompt: "___ your brother play the guitar?",
        options: [
          { text: "Do", why: "your brother는 3인칭 단수이므로 Does입니다." },
          { text: "Does", why: "정답." },
          { text: "Is", why: "play는 일반동사이므로 be동사 의문문을 쓰지 않습니다." },
          { text: "Are", why: "일반동사 의문문이고, 주어도 단수입니다." },
        ],
        answer: 1,
        feedback: fb("일반동사 의문문 + 3인칭 단수 주어 → Does + 주어 + 동사원형.", "Does + he/she/it + 동사원형?", "동사가 일반동사인지 be동사인지 먼저 확인하세요.", "Does this bus go to Gangnam?", "이 버스 강남 가요?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:present-simple", "grammar:do-does"], instruction: "부정문으로 바꾸세요.",
        source: "He works on weekends.", answers: ["He doesn't work on weekends", "He does not work on weekends"],
        feedback: fb("works → doesn't work. -s가 does로 옮겨 가고 동사는 원형이 됩니다.", "주어 + doesn't + 동사원형", "'He not works'처럼 not만 넣으면 틀립니다.", "My phone doesn't work.", "내 휴대폰이 작동하지 않는다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:present-simple", "grammar:simple-vs-continuous"], prompt: "Choose the best sentence for a habit.",
        options: [
          { text: "I'm drinking green tea every day.", why: "every day는 습관이므로 진행형보다 현재시제가 자연스럽습니다." },
          { text: "I drink green tea every day.", why: "정답. 반복되는 습관 → 현재시제." },
          { text: "I am drink green tea every day.", why: "be동사와 일반동사를 함께 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("every day, usually, always처럼 반복을 나타내는 말과는 현재시제를 씁니다.", "습관 = 현재시제", "now, at the moment가 보이면 현재진행형을 생각하세요.", "I usually walk, but today I'm taking a taxi.", "평소엔 걷지만 오늘은 택시를 타고 있다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-simple"], source: "그녀는 매일 아침 7시에 일어난다.",
        answers: ["She gets up at 7 every morning", "She gets up at seven every morning", "She wakes up at 7 every morning", "She wakes up at seven every morning", "Every morning she gets up at 7", "Every morning she gets up at seven", "She gets up at 7 o'clock every morning", "She gets up at seven o'clock every morning"],
        feedback: fb("주어 she → gets up(-s는 get에 붙음). 시각은 at.", "she + gets up / at + 시각", "구동사(get up)의 -s는 첫 단어에 붙습니다: gets up ✓ get ups ✗", "He goes to bed at midnight.", "그는 자정에 잔다."),
      },
      {
        id: `${U}-l2-e8`, type: "order", tags: ["grammar:present-simple", "grammar:do-does"], ko: "너는 어디에서 일하니?",
        words: ["do", "work", "Where", "you"], answers: ["Where do you work"],
        feedback: fb("의문사 + do/does + 주어 + 동사원형 순서입니다.", "Wh- + do + 주어 + 동사?", "의문사는 언제나 맨 앞에 둡니다.", "What time does the class start?", "수업은 몇 시에 시작해요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: /f/ and /p/", titleKo: "발음: /f/ 와 /p/",
    objective: "윗니와 아랫입술로 내는 /f/를 'ㅍ'과 구별하여 듣고 말할 수 있습니다.",
    pronunciationId: "f-vs-p",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:f-p", "listening"], audio: "fork", options: ["fork", "pork"], answers: ["fork"],
        feedback: fb("/f/는 터지지 않고 바람이 '흘러나오는' 소리입니다.", "/f/ = 마찰, /p/ = 파열", "소리의 시작이 '부드러운지(f) 터지는지(p)'를 들어 보세요.", "Can I have a fork, please?", "포크 좀 주시겠어요?"),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:f-p", "listening"], audio: "pan", options: ["fan", "pan"], answers: ["pan"],
        feedback: fb("/p/는 입술을 닫았다 터뜨려서 짧고 강한 바람이 나옵니다.", "/p/ 기식음", "입 앞에 휴지를 대고 말하면 /p/에서 휴지가 크게 움직입니다.", "Heat the pan first.", "먼저 팬을 달구세요."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:f-p", "listening"], audio: "The coffee is very hot.", options: ["The copy is very hot.", "The coffee is very hot."], answers: ["The coffee is very hot."],
        feedback: fb("coffee의 /f/와 very의 /v/는 모두 윗니가 아랫입술에 닿는 소리입니다.", "coffee /ˈkɔːfi/", "문맥도 중요합니다: 뜨거운 것은 커피죠.", "Would you like some coffee?", "커피 좀 드릴까요?"),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:f-p"], prompt: "Which sound uses the top teeth and the lower lip?",
        options: [
          { text: "/p/", why: "/p/는 두 입술로 냅니다." },
          { text: "/f/", why: "정답." },
          { text: "/b/", why: "/b/도 두 입술로 내는 소리입니다." },
        ],
        answer: 1,
        feedback: fb("/f/와 /v/는 윗니 + 아랫입술, /p/와 /b/는 두 입술로 냅니다.", "순치음 /f, v/ vs 양순음 /p, b/", "거울로 입 모양을 확인하는 것이 가장 빠른 교정법입니다.", "five, very, fifty", "5, 매우, 50"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:f-p", "speaking"], target: "coffee",
        feedback: fb("'커피'처럼 입술을 닫지 말고 윗니를 아랫입술에 대세요.", "/ˈkɔːfi/", "'fff' 소리를 1초 정도 늘려 말해 보세요.", "Two coffees, please.", "커피 두 잔 주세요."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:f-p", "speaking"], target: "I feel fine.",
        feedback: fb("feel과 fine 두 단어 모두 /f/로 시작합니다.", "/f/ 연속", "첫 단어부터 입술을 닫지 않고 시작하세요.", "My family is fine.", "우리 가족은 잘 지내."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: Minho's day", titleKo: "읽기: 민호의 하루",
    objective: "현재시제로 쓴 짧은 글을 읽고 세부 정보와 빈도를 정확히 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ROUTINE, question: "Where does Minho have breakfast?",
        options: [
          { text: "At home", why: "'He doesn't have breakfast at home'이라고 했습니다." },
          { text: "He buys a sandwich near the office.", why: "정답. 회사 근처에서 샌드위치를 삽니다." },
          { text: "At the gym", why: "헬스장은 퇴근 후에 갑니다." },
        ],
        answer: 1,
        feedback: fb("doesn't have breakfast at home(집에서 먹지 않는다) 다음 문장에 실제 장소가 나옵니다.", "부정문 다음의 대안 정보", "부정문(doesn't)을 놓치면 정반대로 이해하게 됩니다.", "I don't cook. I eat out.", "나는 요리하지 않아. 외식해."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: ROUTINE, question: "How often does Minho go to the gym?",
        options: [
          { text: "Every day", why: "글에 every day는 없습니다." },
          { text: "Three times a week", why: "정답." },
          { text: "On Sundays", why: "일요일에는 늦잠을 자고 부모님께 전화합니다." },
        ],
        answer: 1,
        feedback: fb("'three times a week'는 '일주일에 세 번'이라는 빈도 표현입니다.", "숫자 + times + a + 기간", "once(1번), twice(2번), three times(3번)…", "I visit my grandmother once a month.", "나는 한 달에 한 번 할머니 댁에 간다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:present-simple"], passage: ROUTINE, question: "Which sentence is TRUE?",
        options: [
          { text: "Minho lives in Busan.", why: "부산에는 부모님이 사십니다. 민호는 대전에 삽니다." },
          { text: "Minho gets up late on Sundays.", why: "정답. 'On Sundays, he sleeps late.'" },
          { text: "Minho works at a bank.", why: "디자인 회사에서 일합니다." },
        ],
        answer: 1,
        feedback: fb("sleep late = 늦잠을 자다 → 일요일에는 늦게 일어난다는 뜻입니다.", "sleep late = 늦잠 자다", "같은 의미를 다른 단어로 바꿔 말한 선택지(paraphrase)를 찾는 연습을 하세요.", "I sleep in on weekends.", "나는 주말에 늦잠을 잔다."),
      },
      {
        id: `${U}-l7-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:present-simple"], audio: "He goes to the gym after work.",
        answers: ["He goes to the gym after work"],
        feedback: fb("goes의 /z/ 소리와 after work의 연결을 들어 보세요.", "go → goes", "3인칭 단수 -s/-es는 듣기에서도 중요한 단서입니다.", "She goes to bed early.", "그녀는 일찍 잔다."),
      },
      {
        id: `${U}-l7-e5`, type: "transform", tags: ["grammar:present-simple", "grammar:do-does"], instruction: "질문을 만드세요: Minho / call / his parents?",
        source: "Minho calls his parents on Sundays.", answers: ["Does Minho call his parents on Sundays?", "Does Minho call his parents on Sundays", "Does Minho call his parents?", "Does Minho call his parents"],
        feedback: fb("Does + 주어 + 동사원형: calls → call.", "Does + 주어 + 동사원형?", "의문문에서 동사의 -s를 지우는 것을 잊지 마세요.", "Does she live alone?", "그녀는 혼자 사니?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: my daily routine", titleKo: "쓰기: 나의 하루 일과",
    objective: "현재시제와 빈도부사를 사용해 자신의 하루 일과를 4~5문장으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "order", tags: ["grammar:present-simple", "vocab:usually"], ko: "그녀는 항상 수업에 늦는다.",
        words: ["is", "for", "always", "She", "class", "late"], answers: ["She is always late for class"],
        feedback: fb("빈도부사는 be동사 뒤에 옵니다: is always.", "be + 빈도부사", "일반동사 앞 / be동사 뒤를 기억하세요.", "He is never angry.", "그는 절대 화를 내지 않는다."),
      },
      {
        id: `${U}-l9-e2`, type: "write", tags: ["writing", "grammar:present-simple"],
        prompt: "Describe your typical weekday in 4–5 sentences.",
        promptKo: "평일 하루를 4~5문장으로 써 보세요. 일어나는 시간, 아침 식사, 일·공부, 저녁 활동을 포함하세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\b(get up|wake up|gets up|wakes up)\\b", label: "일어나는 시간 (get up / wake up)" },
          { pattern: "\\b(always|usually|often|sometimes|never|rarely)\\b", label: "빈도부사 1개 이상" },
          { pattern: "\\bat \\d|\\bat (six|seven|eight|nine|ten|eleven|noon|night)", label: "at + 시각" },
        ],
        sample: "I usually get up at 7:00. I have toast and coffee for breakfast. I go to work by bus, and I work at a small company in Seoul. In the evening, I often study English or watch a drama. I go to bed at midnight.",
        feedback: fb("현재시제로 습관을 쓰고, 빈도부사로 얼마나 자주 하는지 표현하면 글이 훨씬 자연스러워집니다.", "현재시제 + 빈도부사 + 시간 표현", "다 쓴 후 동사마다 주어와 맞는지(-s), 빈도부사 위치가 맞는지 점검하세요.", "On weekends, I sometimes go hiking with my friends.", "주말에 나는 가끔 친구들과 등산을 간다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:3rd-person-s"],
        prompt: "Write 3 sentences about a family member's routine.",
        promptKo: "가족 한 명의 일과를 3문장으로 써 보세요. 3인칭 단수 -s를 정확히 쓰는 것이 목표입니다.",
        minWords: 15,
        requirements: [
          { pattern: "\\b(he|she|my (mother|father|mom|dad|sister|brother|grandmother|grandfather))\\b", label: "3인칭 주어 (He/She/My mom…)" },
          { pattern: "\\b(he|she|my \\w+)\\s+(always\\s+|usually\\s+|often\\s+|sometimes\\s+|never\\s+)?\\w+s\\b", label: "주어 뒤 동사에 -s (She walks…)" },
        ],
        sample: "My mother gets up at six. She walks to the market every morning. In the evening, she watches the news.",
        feedback: fb("3인칭 단수 주어에서는 모든 일반동사에 -s/-es를 붙여야 합니다.", "He/She + 동사-s", "동사마다 밑줄을 그어 -s가 있는지 확인하는 습관을 들이세요.", "My brother plays soccer on Saturdays.", "우리 형은 토요일마다 축구를 한다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 2 exam", titleKo: "2단원 시험",
    objective: "현재시제, 일과 어휘, /f/·/p/ 발음을 종합적으로 확인합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:3rd-person-s"], sentence: "The shop ___ (close) at 10 p.m.", answers: ["closes"],
        feedback: fb("The shop은 3인칭 단수 → closes. 정해진 시간표는 현재시제로 말합니다.", "3인칭 단수 + -s", "사물 주어도 3인칭 단수입니다.", "The museum opens at nine.", "박물관은 9시에 연다."),
      },
      {
        id: `${U}-ex-e2`, type: "correct", tags: ["grammar:do-does"], sentence: "Does she lives near here?", answers: ["Does she live near here?", "Does she live near here"],
        feedback: fb("Does 뒤에는 동사원형 live.", "Does + 주어 + 동사원형", "-s는 does가 가져갑니다.", "Does he know you?", "그가 너를 알아?"),
      },
      {
        id: `${U}-ex-e3`, type: "mcq", tags: ["vocab:usually"], prompt: "Where does 'often' go? — I ___ eat ___ out ___.",
        options: [
          { text: "I often eat out.", why: "정답. 빈도부사는 일반동사 앞." },
          { text: "I eat often out.", why: "빈도부사가 동사와 부사 사이에 들어갈 수 없습니다." },
          { text: "Often I eat out often.", why: "빈도부사를 두 번 쓸 필요가 없습니다." },
        ],
        answer: 0,
        feedback: fb("often, usually, always 같은 빈도부사는 일반동사 앞에 둡니다.", "주어 + 빈도부사 + 일반동사", "sometimes는 문장 맨 앞에도 올 수 있는 예외입니다.", "We often go camping in autumn.", "우리는 가을에 자주 캠핑을 간다."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["pron:f-p", "listening"], audio: "fine", options: ["fine", "pine"], answers: ["fine"],
        feedback: fb("부드럽게 흐르는 /f/로 시작합니다.", "/f/ vs /p/", "fine, five, fish처럼 /f/ 단어를 모아 연습하세요.", "I'm fine, thanks.", "잘 지내요, 고마워요."),
      },
      {
        id: `${U}-ex-e5`, type: "translate", direction: "ko-en", tags: ["grammar:do-does"], source: "그는 주말에 일하지 않는다.",
        answers: ["He doesn't work on weekends", "He does not work on weekends", "He doesn't work at weekends", "He does not work at weekends", "He doesn't work on the weekend", "He does not work on the weekend"],
        feedback: fb("3인칭 단수 부정 → doesn't + 동사원형. 주말은 on weekends(미국) / at weekends(영국).", "doesn't + 동사원형", "on Sunday, on weekends처럼 요일·주말에는 on.", "She doesn't eat after 8 p.m.", "그녀는 저녁 8시 이후에 먹지 않는다."),
      },
      {
        id: `${U}-ex-e6`, type: "order", tags: ["grammar:present-simple"], ko: "우리 엄마는 매일 밤 책을 읽으신다.",
        words: ["reads", "night", "mom", "a", "every", "My", "book"], answers: ["My mom reads a book every night"],
        feedback: fb("주어 My mom → reads, 시간 표현 every night은 문장 끝.", "주어 + 동사 + 목적어 + 시간", "시간 표현은 보통 문장 맨 끝에 둡니다.", "My dad cooks dinner every Friday.", "아빠는 매주 금요일 저녁을 하신다."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: ROUTINE, question: "What does Minho do on Sundays?",
        options: [
          { text: "He goes to the gym.", why: "헬스장은 퇴근 후 일주일에 세 번 갑니다." },
          { text: "He sleeps late and calls his parents.", why: "정답." },
          { text: "He buys a sandwich.", why: "샌드위치는 평일 아침입니다." },
        ],
        answer: 1,
        feedback: fb("'On Sundays, he sleeps late and calls his parents in Busan.'", "On + 요일s = 매주 ~요일에", "요일에 -s를 붙이면 '매주'라는 습관이 됩니다.", "On Fridays, we eat out.", "금요일마다 우리는 외식한다."),
      },
      {
        id: `${U}-ex-e8`, type: "mcq", tags: ["grammar:simple-vs-continuous"], prompt: "Look! The baby ___.",
        options: [
          { text: "sleeps", why: "Look!은 지금 눈앞의 일을 가리키므로 진행형이 자연스럽습니다." },
          { text: "is sleeping", why: "정답. 지금 일어나는 일 → 현재진행형." },
          { text: "sleep", why: "주어가 3인칭 단수이며, 시제도 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("Look!, Listen!, now는 '지금 이 순간'의 신호이므로 현재진행형을 씁니다.", "지금 진행 = be + -ing", "현재시제는 '평소', 진행형은 '지금'입니다.", "Listen! Someone is knocking.", "들어 봐! 누가 노크하고 있어."),
      },
    ],
  },
];
