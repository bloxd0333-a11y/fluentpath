import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u2";

/** A1 Unit 2, slots l4, l5, l6, l8 (batch 1). */
export const a1Unit2More: Lesson[] = [
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Talk about your day", titleKo: "말하기: 나의 하루",
    objective: "현재시제와 시간 표현으로 자신의 하루를 3~4문장으로 말하고, 일과에 관한 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-simple"],
        target: "I get up at seven.",
        feedback: fb("get up at은 이어서 [게럽앳]처럼 발음됩니다. t가 모음 사이에서 부드러운 [ㄹ] 소리로 바뀌기 때문입니다(미국식).", "get up → [게럽]", "단어를 하나씩 끊지 말고 'getup at'을 한 덩어리로 말해 보세요.", "I wake up at six.", "나는 6시에 깬다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:3rd-person-s"],
        target: "She usually goes to work by bus.",
        feedback: fb("goes의 끝소리 /z/를 분명히 내야 3인칭 단수가 들립니다. -s를 빼면 문법 실수로 들립니다.", "goes /ɡoʊz/", "동사 끝 -s를 과장해서 [고우즈]로 연습한 뒤 자연스럽게 줄이세요.", "He watches TV after dinner.", "그는 저녁 식사 후에 TV를 본다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-simple"],
        target: "What time do you get up?", promptKo: "몇 시에 일어나는지 완전한 문장으로 답하세요. 예: I usually get up at 6:30.",
        requirements: [
          { pattern: "\\b(get up|wake up)\\b", label: "get up / wake up" },
          { pattern: "\\bat\\b", label: "at + 시각" },
        ],
        feedback: fb("What time…? 질문에는 'at + 시각'으로 답합니다. 질문의 동사(get up)를 그대로 쓰면 쉽습니다.", "I get up at + 시각", "빈도부사(usually)를 넣으면 더 자연스럽습니다.", "I usually get up at half past six.", "나는 보통 6시 반에 일어난다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-simple"],
        target: "What do you do in the evening?", promptKo: "저녁에 보통 하는 일을 1~2문장으로 말해 보세요. 빈도부사를 하나 넣으세요.",
        requirements: [
          { pattern: "\\b(always|usually|often|sometimes|never)\\b", label: "빈도부사 (usually, often…)" },
          { pattern: "\\b(i|we)\\s+(always\\s+|usually\\s+|often\\s+|sometimes\\s+|never\\s+)?(watch|cook|read|study|go|play|take|have|eat|walk|exercise|listen|meet|call|clean|do)\\b", label: "주어 + 일반동사" },
        ],
        feedback: fb("습관은 현재시제로, 빈도는 동사 앞 빈도부사로 표현합니다.", "I + 빈도부사 + 동사", "'I'm watching TV'(지금 보는 중)가 아니라 'I watch TV'(습관)입니다.", "I often cook dinner and watch a drama.", "나는 자주 저녁을 만들고 드라마를 본다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:do-does"],
        target: "Do you work on Saturdays?", promptKo: "Yes/No 짧은 대답으로 시작하고, 한 문장을 덧붙이세요. 예: No, I don't. I rest at home.",
        requirements: [
          { pattern: "\\b(yes, i do|no, i don't|yes i do|no i don't|no, i do not|no i do not)\\b", label: "Yes, I do / No, I don't" },
        ],
        feedback: fb("Do로 시작한 질문에는 do로 답합니다: Yes, I do. / No, I don't.", "Do you…? → Yes, I do / No, I don't", "'Yes, I work'보다 'Yes, I do'가 자연스러운 짧은 대답입니다.", "Does she drive? — Yes, she does.", "그녀는 운전해? — 응, 해."),
      },
      {
        id: `${U}-l4-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-simple"],
        target: "Tell me about your typical morning.", promptKo: "평소 아침을 3문장 정도로 말해 보세요. first, then, after that 같은 순서 표현을 쓰면 좋습니다.",
        requirements: [
          { pattern: "\\b(first|then|after that|next)\\b", label: "순서 표현 (first, then…)" },
          { pattern: "\\b(breakfast|coffee|shower|bus|subway|train|walk)\\b", label: "아침 일과 어휘" },
        ],
        feedback: fb("순서 표현을 쓰면 짧은 문장들이 하나의 이야기처럼 이어집니다.", "First, … Then, … After that, …", "문장마다 주어를 반복해도 괜찮습니다. 정확성이 먼저입니다.", "First, I take a shower. Then I have breakfast.", "먼저 샤워를 하고, 그다음 아침을 먹는다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Time and frequency", titleKo: "시간과 빈도 표현",
    objective: "always·often·sometimes·never로 얼마나 자주 하는지 말하고, o'clock과 weekend를 바른 전치사와 함께 씁니다.",
    vocabIds: ["always", "often", "sometimes", "never", "weekend", "oclock"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:always", "grammar:frequency-adverbs"], prompt: "Put the adverbs in order: 100% → 0%.",
        options: [
          { text: "always → often → sometimes → never", why: "정답. 빈도가 높은 순서입니다." },
          { text: "often → always → sometimes → never", why: "always(100%)가 often(약 70%)보다 높습니다." },
          { text: "always → sometimes → often → never", why: "often이 sometimes보다 빈도가 높습니다." },
        ],
        answer: 0,
        feedback: fb("빈도부사는 대략 always 100%, usually 90%, often 70%, sometimes 50%, rarely 10%, never 0%입니다.", "always > usually > often > sometimes > never", "자신의 생활을 빈도부사로 하나씩 말해 보면 오래 기억됩니다.", "I always brush my teeth, but I never floss.", "나는 양치는 항상 하지만 치실은 절대 안 한다."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:always", "grammar:frequency-adverbs"], sentence: "He is late always.",
        answers: ["He is always late", "He's always late"],
        feedback: fb("빈도부사는 be동사 뒤, 일반동사 앞에 옵니다. be동사 문장이므로 is 뒤입니다.", "be + 빈도부사 / 빈도부사 + 일반동사", "'BE 뒤, 동사 앞'을 주문처럼 외우세요.", "She always takes the subway.", "그녀는 항상 지하철을 탄다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:never"], sentence: "I don't never drink coffee.",
        answers: ["I never drink coffee", "I don't ever drink coffee"],
        feedback: fb("never는 그 자체로 부정이라 don't와 함께 쓰면 이중 부정이 됩니다.", "never + 긍정 동사", "'전혀 안 한다'를 말할 때 never 하나만 쓰세요.", "My dad never watches horror films.", "우리 아빠는 공포 영화를 절대 안 본다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:oclock", "grammar:time-prepositions"], sentence: "The class starts ___ nine o'clock.",
        answers: ["at"], traps: { in: "in은 월·연도·하루 중 시간대(in the morning)에 씁니다.", on: "on은 요일·날짜에 씁니다." },
        feedback: fb("정확한 시각 앞에는 at을 씁니다.", "at + 시각", "at(점) → on(하루) → in(기간)처럼 범위가 커지는 순서로 기억하세요.", "Let's meet at noon.", "정오에 만나자."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:weekend"], prompt: "Which is NOT correct?",
        options: [
          { text: "I relax on the weekend.", why: "이 문장은 맞습니다(미국식). 틀린 문장을 고르는 문제입니다." },
          { text: "I relax at the weekend.", why: "이 문장은 맞습니다(영국식). 틀린 문장을 고르는 문제입니다." },
          { text: "I'm busy on this weekend.", why: "정답. this/next/last 앞에는 전치사를 쓰지 않습니다." },
          { text: "I'm busy this weekend.", why: "이 문장은 맞습니다. 틀린 문장을 고르는 문제입니다." },
        ],
        answer: 2,
        feedback: fb("this, next, last, every가 붙은 시간 표현 앞에는 전치사를 쓰지 않습니다.", "this weekend (전치사 없음)", "on Monday ✓ / on this Monday ✗ — 같은 규칙입니다.", "See you next weekend!", "다음 주말에 봐!"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:sometimes", "grammar:frequency-adverbs"], ko: "나는 주말에 가끔 늦잠을 잔다.",
        words: ["I", "sometimes", "sleep", "late", "on", "weekends"], answers: ["I sometimes sleep late on weekends"],
        feedback: fb("sometimes는 일반동사(sleep) 앞에 옵니다. 'sleep late'는 '늦잠 자다'라는 연어입니다.", "주어 + sometimes + 동사", "sometimes는 문장 맨 앞에도 올 수 있습니다: Sometimes I sleep late.", "I sometimes skip lunch.", "나는 가끔 점심을 거른다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:often"], source: "얼마나 자주 운동해요?",
        answers: ["How often do you exercise?", "How often do you work out?", "How often do you exercise"],
        feedback: fb("빈도를 물을 때는 'How often + do/does + 주어 + 동사?'입니다.", "How often do you…?", "대답은 빈도부사나 'once a week, twice a week'로 합니다.", "How often does the bus come? — Every ten minutes.", "버스가 얼마나 자주 와요? — 10분마다요."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "do/does questions", titleKo: "do·does 의문문",
    objective: "Do/Does로 Yes/No 질문을 만들고, What·When·Where 의문사 질문까지 확장해 상대의 일과를 묻습니다.",
    grammarTopicId: "present-simple",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:do-does"], prompt: "___ Minho live near here?",
        options: [
          { text: "Do", why: "Minho는 3인칭 단수이므로 Does를 씁니다." },
          { text: "Does", why: "정답. 3인칭 단수 주어 의문문에는 Does." },
          { text: "Is", why: "live는 일반동사이므로 be동사로 질문하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("일반동사 의문문은 Do/Does로 시작하고, 3인칭 단수 주어(he, she, Minho)에는 Does를 씁니다.", "Does + 3인칭 단수 + 동사원형?", "주어를 먼저 보고 Do/Does를 고르세요.", "Does your sister work in Seoul?", "언니는 서울에서 일해?"),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:do-does"], sentence: "Does she works on Sundays?",
        answers: ["Does she work on Sundays"],
        feedback: fb("Does가 3인칭 단수 표시를 가져갔으므로 동사는 원형(work)입니다.", "Does + 주어 + 동사원형", "-s는 문장에 한 번만: Does에 있으면 동사에는 없습니다.", "Does he like spicy food?", "그는 매운 음식 좋아해?"),
      },
      {
        id: `${U}-l6-e3`, type: "transform", tags: ["grammar:do-does"], instruction: "의문문으로 바꾸세요.",
        source: "They play tennis on Fridays.", answers: ["Do they play tennis on Fridays?"],
        feedback: fb("일반동사 문장은 앞에 Do/Does를 붙여 의문문을 만듭니다. 주어가 They이므로 Do.", "Do + they + 동사원형?", "be동사처럼 동사를 앞으로 옮기지 않습니다: Play they…? ✗", "Do you play any sports?", "운동하는 거 있어?"),
      },
      {
        id: `${U}-l6-e4`, type: "order", tags: ["grammar:do-does", "grammar:wh-questions"], ko: "너희 아빠는 몇 시에 퇴근하셔?",
        words: ["What", "time", "does", "your", "dad", "finish", "work"], answers: ["What time does your dad finish work"],
        feedback: fb("의문사 질문은 '의문사 + do/does + 주어 + 동사원형' 순서입니다.", "What time + does + 주어 + 동사?", "Yes/No 질문 앞에 의문사를 붙인다고 생각하면 쉽습니다.", "Where does your brother study?", "네 동생은 어디서 공부해?"),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:do-does", "grammar:short-answers"], prompt: "\"Does your mother drive?\" — \"No, she ___.\"",
        options: [
          { text: "doesn't", why: "정답. Does 질문에는 does/doesn't로 짧게 답합니다." },
          { text: "don't", why: "she는 3인칭 단수이므로 doesn't입니다." },
          { text: "isn't", why: "질문이 Does로 시작했으니 does로 답해야 합니다." },
          { text: "doesn't drives", why: "doesn't 뒤에는 원형 drive를 씁니다. 짧은 대답에서는 보통 동사를 반복하지도 않습니다." },
        ],
        answer: 0,
        feedback: fb("짧은 대답은 질문의 조동사를 그대로 씁니다: Does → does / doesn't.", "No, she doesn't.", "질문의 첫 단어를 보고 대답 동사를 고르세요.", "Do your friends live nearby? — Yes, they do.", "친구들이 근처에 살아? — 응."),
      },
      {
        id: `${U}-l6-e6`, type: "fill", tags: ["grammar:do-does", "grammar:wh-questions"], sentence: "Where ___ you usually have lunch?",
        answers: ["do"], traps: { does: "주어 you에는 do를 씁니다.", are: "have는 일반동사이므로 be동사가 아니라 do가 필요합니다." },
        feedback: fb("you가 주어이므로 do, 동사 have는 원형으로 둡니다. 빈도부사 usually는 주어 뒤, 동사 앞입니다.", "Where + do + you + (usually) + 동사?", "의문문에서도 빈도부사는 동사 바로 앞에 둡니다.", "When do you usually go to bed?", "보통 몇 시에 자?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:do-does"], source: "그녀는 아침을 먹어요?",
        answers: ["Does she have breakfast?", "Does she eat breakfast?", "Does she have breakfast"],
        feedback: fb("3인칭 단수 주어 + 일반동사 질문이므로 Does she…? 그리고 '아침을 먹다'는 have breakfast(관사 없음)입니다.", "Does she + have breakfast?", "식사 이름 앞에는 a/the를 붙이지 않습니다.", "Do you have lunch at your desk?", "점심을 자리에서 먹어요?"),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: a weekday morning", titleKo: "듣기: 평일 아침",
    objective: "평일 아침 일과를 듣고 시각·빈도·3인칭 -s를 정확히 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:oclock"],
        audio: "I get up at six thirty.", options: ["6:13", "6:30", "6:03"], answers: ["6:30"],
        feedback: fb("thirty(30)는 첫 음절 THIR에 강세가 오고, thirteen(13)은 뒤 음절 TEEN에 강세가 옵니다.", "THIR-ty (30) vs thir-TEEN (13)", "숫자를 들을 때 강세 위치와 끝소리(-ty /ti/ vs -teen /tiːn/)에 집중하세요.", "The train leaves at seven fifteen.", "기차는 7시 15분에 떠난다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:3rd-person-s"],
        audio: "My wife makes coffee every morning.", answers: ["My wife makes coffee every morning"],
        feedback: fb("makes 끝의 /s/는 빠르게 지나가지만, 주어(My wife)가 3인칭 단수이니 -s가 있어야 합니다.", "3인칭 단수 → makes", "받아 적은 뒤 주어와 동사 형태가 맞는지 문법으로 한 번 더 점검하세요.", "My son takes the bus to school.", "우리 아들은 버스를 타고 학교에 간다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:frequency-adverbs"],
        audio: "I rarely eat breakfast at home.", options: ["Every day", "Almost never", "Sometimes"], answers: ["Almost never"],
        feedback: fb("rarely는 '좀처럼 ~하지 않는다'로 never에 가까운 빈도(약 10%)입니다.", "rarely ≈ almost never", "rarely, seldom, hardly ever는 모두 '거의 안 함'입니다.", "I rarely take taxis.", "나는 택시를 거의 안 탄다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:do-does"],
        audio: "Does he take the subway?", answers: ["Does he take the subway?", "Does he take the subway"],
        feedback: fb("Does he는 [더지]처럼 이어서 들립니다. h가 약해지기 때문입니다.", "Does he → [더지]", "의문문 첫 소리가 [더…]면 Does, [두…]면 Do입니다.", "Does she like it?", "그녀가 그거 좋아해?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:3rd-person-s"],
        audio: "She leaves home at eight and walks to the station.", options: ["She drives to the station.", "She walks to the station.", "She leaves at seven."], answers: ["She walks to the station."],
        feedback: fb("문장 후반의 walks to the station이 핵심입니다. 시각은 eight(8시)입니다.", "leave home + walk to", "긴 문장은 '언제 / 어떻게'처럼 질문 거리를 미리 정해 두고 들으세요.", "He leaves work at six and goes to the gym.", "그는 6시에 퇴근해서 헬스장에 간다."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:present-simple"],
        audio: "We don't have class on Fridays.", answers: ["We don't have class on Fridays", "We do not have class on Fridays"],
        feedback: fb("don't는 [돈]처럼 짧고 t가 거의 들리지 않습니다. 부정어를 놓치면 뜻이 정반대가 됩니다.", "don't = do not", "부정문은 강세가 don't에 오는 경우가 많아 오히려 크게 들립니다. 그 소리를 잡으세요.", "I don't work on Mondays.", "나는 월요일에 일하지 않는다."),
      },
    ],
  },
];
