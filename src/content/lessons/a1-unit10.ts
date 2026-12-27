import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u10";

const CALENDAR =
  "HANBIT HIGH SCHOOL — SPRING TERM CALENDAR\n• Term starts: Monday 3 March, at 8:40 a.m.\n• Sports day: Friday 28 March. Classes finish at noon.\n• Mid-term exams: 21–25 April. Exams start at 9 a.m. every day.\n• Children's Day holiday: 5 May (no school).\n• Parents' evening: Thursday 15 May, from 6 to 8 p.m. in the main hall.\n• Summer holiday starts on 18 July.\nPlease check this calendar every month. Dates can change.";

export const a1Unit10: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Days, months and dates", titleKo: "요일·월·날짜",
    objective: "월·날짜·생일·휴일을 말하는 단어를 익히고, 날짜를 서수로 읽고 쓰는 방법을 연습합니다.",
    vocabIds: ["month", "date", "birthday", "calendar", "holiday", "tomorrow"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:date"], prompt: "How do you say 25/12 (25 December)?",
        options: [
          { text: "the twenty-five of December", why: "날짜는 서수(twenty-fifth)로 읽습니다." },
          { text: "the twenty-fifth of December", why: "정답." },
          { text: "December the twenty-five", why: "서수가 아니어서 틀립니다." },
        ],
        answer: 1,
        feedback: fb("날짜는 서수로 읽습니다: the twenty-fifth of December 또는 December twenty-fifth.", "the + 서수 + of + 월", "쓸 때는 25 December / December 25.", "My birthday is the third of June.", "내 생일은 6월 3일이야."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:date"], sentence: "What's the ___ today? — It's the tenth.",
        answers: ["date"], traps: { day: "대답이 날짜(the tenth)이므로 date입니다. day는 요일을 물을 때." },
        feedback: fb("날짜 = date, 요일 = day: What day is it today? — It's Tuesday.", "What's the date? / What day is it?", "대답을 보고 질문 단어를 고르세요.", "What day is it? — It's Friday.", "무슨 요일이야? — 금요일이야."),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:tomorrow"], sentence: "I have an exam on tomorrow.",
        answers: ["I have an exam tomorrow"],
        feedback: fb("tomorrow, yesterday, today 앞에는 전치사를 쓰지 않습니다.", "tomorrow (전치사 없음)", "'내일에'의 '에'를 옮기지 마세요.", "I'm free today.", "나 오늘 한가해."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:month"], prompt: "Which month comes after June?",
        options: [
          { text: "July", why: "정답." },
          { text: "January", why: "January는 1월입니다." },
          { text: "May", why: "May는 June 앞입니다." },
        ],
        answer: 0,
        feedback: fb("June(6월) 다음은 July(7월). June과 July는 소리가 비슷하니 주의하세요.", "June /dʒuːn/ · July /dʒuˈlaɪ/", "July는 뒤 음절 강세: ju-LY.", "My holiday is in July.", "내 휴가는 7월이야."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:holiday"], sentence: "We're going ___ holiday to Jeju next week.",
        answers: ["on"], traps: { to: "go on holiday가 고정 표현입니다.", for: "go on holiday가 고정 표현입니다." },
        feedback: fb("휴가를 가다 = go on holiday (영) / go on vacation (미).", "go on holiday", "on business(출장으로)도 같은 on.", "They're on holiday this week.", "그들은 이번 주에 휴가 중이야."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:birthday"], ko: "네 생일이 언제야?",
        words: ["When", "is", "your", "birthday"], answers: ["When is your birthday", "When's your birthday"],
        feedback: fb("때를 물으니 When + is + 주어?", "When is your birthday?", "대답: It's on + 날짜.", "When is the party?", "파티가 언제야?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:calendar"], source: "제 일정 확인해 볼게요.",
        answers: ["Let me check my calendar", "I'll check my calendar", "Let me check my schedule", "I'll check my schedule", "Let me check my diary"],
        feedback: fb("Let me + 동사원형 = 제가 ~해 볼게요.", "Let me check …", "약속을 정할 때 자주 쓰는 표현입니다.", "Let me think.", "생각 좀 해 볼게."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Prepositions of time: in, on, at", titleKo: "시간 전치사",
    objective: "시각은 at, 요일·날짜는 on, 월·연도·계절은 in으로 구별해 씁니다.",
    grammarTopicId: "time-prepositions",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "The meeting is ___ Monday.",
        answers: ["on"], traps: { in: "요일 앞에는 on.", at: "at은 시각에 씁니다." },
        feedback: fb("요일 → on.", "on Monday", "요일 복수(on Mondays)는 '월요일마다'.", "I'm busy on Friday.", "나 금요일에 바빠."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "I was born ___ 2008.",
        answers: ["in"], traps: { on: "연도 앞에는 in.", at: "연도 앞에는 in." },
        feedback: fb("연도·월·계절 → in.", "in 2008", "연도는 two thousand and eight로 읽습니다.", "She started school in 2015.", "그녀는 2015년에 학교에 들어갔다."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "Let's meet ___ 6:30.",
        answers: ["at"], traps: { on: "시각 앞에는 at.", in: "in 6:30은 '6시간 30분 후'처럼 들립니다." },
        feedback: fb("정확한 시각 → at.", "at 6:30", "6:30은 six thirty 또는 half past six.", "The train leaves at noon.", "기차는 정오에 출발한다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:time-prepositions"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I sleep in night and work in the day.", why: "night는 at night." },
          { text: "I sleep at night and work in the day.", why: "정답." },
          { text: "I sleep on night and work on the day.", why: "on은 요일·날짜에 씁니다." },
        ],
        answer: 1,
        feedback: fb("하루의 부분은 in the morning/afternoon/evening, 단 night만 at night.", "at night / in the morning", "예외를 따로 외워 두세요.", "I can't sleep at night.", "밤에 잠이 안 와."),
      },
      {
        id: `${U}-l2-e5`, type: "correct", tags: ["grammar:time-prepositions"], sentence: "My birthday is in 14 July.",
        answers: ["My birthday is on 14 July", "My birthday is on July 14"],
        feedback: fb("월만 쓰면 in July, 날짜까지 쓰면 on 14 July.", "in July / on 14 July", "날짜가 붙으면 '하루'가 되므로 on.", "We got married on 2 May.", "우리는 5월 2일에 결혼했다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:time-prepositions"], prompt: "\"Let's go swimming ___ Saturday afternoon.\"",
        options: [
          { text: "in", why: "요일이 붙으면 on입니다." },
          { text: "on", why: "정답. 요일 + 하루의 부분 → on." },
          { text: "at", why: "at은 시각에 씁니다." },
        ],
        answer: 1,
        feedback: fb("in the afternoon이지만, 요일이 붙으면 on Saturday afternoon.", "on + 요일 + morning/afternoon", "요일이 기준을 정합니다.", "See you on Sunday morning.", "일요일 아침에 봐."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:time-prepositions"], source: "우리는 여름에 보통 바다에 가.",
        answers: ["We usually go to the beach in summer", "We usually go to the sea in summer", "We usually go to the beach in the summer", "In summer we usually go to the beach", "We usually go to the sea in the summer"],
        feedback: fb("계절 → in (in summer / in the summer). 빈도부사는 동사 앞.", "in summer", "계절 앞 the는 써도 되고 안 써도 됩니다.", "It snows a lot in winter.", "겨울에 눈이 많이 와."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: ordinal numbers and /θ/", titleKo: "발음: 서수와 /θ/",
    objective: "fourth, fifth, sixth처럼 /θ/로 끝나는 서수를 정확히 발음하고, four와 fourth를 구별해 듣습니다.",
    pronunciationId: "ordinal-th",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:ordinal-th", "listening"],
        audio: "the fourth floor", options: ["4층 (the fourth floor)", "4개 층 (four floors)"], answers: ["4층 (the fourth floor)"],
        feedback: fb("fourth는 끝에 혀를 이 사이에 둔 /θ/ 바람 소리가 납니다.", "four /fɔːr/ vs fourth /fɔːrθ/", "the가 앞에 오면 서수일 가능성이 큽니다.", "I live on the fourth floor.", "나는 4층에 산다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:ordinal-th"], prompt: "How do you write 'twelfth' as a number?",
        options: [
          { text: "12th", why: "정답." },
          { text: "20th", why: "20th는 twentieth입니다." },
          { text: "2nd", why: "2nd는 second입니다." },
        ],
        answer: 0,
        feedback: fb("twelve → twelfth: ve가 f로 바뀌고 th가 붙습니다.", "twelve → twelfth", "five → fifth도 같은 변화.", "It's the twelfth of March.", "3월 12일이야."),
      },
      {
        id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:ordinal-th", "speaking"],
        target: "the fourth, the fifth, the sixth",
        feedback: fb("세 단어 모두 혀끝을 이 사이에 두고 끝내세요. 모음을 넣지 않습니다.", "fourth · fifth · sixth", "sixth는 [식스θ]: s 뒤 바로 θ.", "the seventh, the eighth, the ninth", "7일, 8일, 9일"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:ordinal-th", "listening"],
        audio: "My birthday is on the third.", options: ["3rd", "13th", "30th"], answers: ["3rd"],
        feedback: fb("third는 /θ/로 시작하는 한 음절. -teenth, -tieth가 없습니다.", "third = 3rd", "thirteenth와 thirtieth는 더 깁니다.", "It's on the thirteenth.", "13일이야."),
      },
      {
        id: `${U}-l3-e5`, type: "listen", mode: "type", tags: ["pron:ordinal-th", "listening"],
        audio: "The fifth of May is Children's Day.", answers: ["The fifth of May is Children's Day", "The 5th of May is Children's Day"],
        feedback: fb("fifth of는 [피프θ어브]로 이어집니다.", "the fifth of May", "Children's Day의 's도 들어 보세요.", "The first of March is a holiday.", "3월 1일은 휴일이다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:ordinal-th", "speaking"],
        target: "My birthday is on the twelfth of April.",
        feedback: fb("twelfth의 /lfθ/ 세 자음을 모음 없이 이어 말하세요.", "TWELFTH of A-pril", "어려우면 천천히 l → f → θ로 나눠 연습하세요.", "It's on the eighth of August.", "8월 8일이야."),
      },
      {
        id: `${U}-l3-e7`, type: "mcq", tags: ["pron:ordinal-th"], prompt: "Which ordinal is spelled correctly?",
        options: [
          { text: "nineth", why: "nine → ninth: e가 빠집니다." },
          { text: "eighth", why: "정답. eight + h." },
          { text: "fiveth", why: "five → fifth." },
        ],
        answer: 1,
        feedback: fb("철자 예외: fifth, eighth, ninth, twelfth.", "fifth · eighth · ninth · twelfth", "발음과 함께 철자도 외우세요.", "the ninth of November", "11월 9일"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: make an appointment", titleKo: "말하기: 약속 잡기",
    objective: "요일·날짜·시각을 정확한 전치사로 말하며 약속이나 예약을 잡고 확인합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:appointment"],
        target: "I'd like to make an appointment, please.",
        feedback: fb("I'd like to는 [아이드라익투]로 이어 말하고 appointment는 ap-POINT-ment.", "I'd like to make an appointment.", "make an appointment가 짝입니다.", "I'd like to book a table.", "테이블을 예약하고 싶어요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:time-prepositions"],
        target: "When are you free this week?", promptKo: "가능한 요일과 시각을 on + 요일, at + 시각으로 말하세요.",
        requirements: [
          { pattern: "\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b", label: "on + 요일" },
          { pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|half|quarter)", label: "at + 시각" },
        ],
        feedback: fb("요일은 on, 시각은 at.", "I'm free on Thursday at three.", "this week, next week 앞에는 전치사가 없습니다.", "I'm free on Friday at two.", "금요일 2시에 시간 돼요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:date"],
        target: "What's the date of your next holiday?", promptKo: "다음 휴일 날짜를 서수로 말하세요. 예: It's on the fifth of May.",
        requirements: [
          { pattern: "\\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|twenty-\\w+|thirtieth|thirty-first|\\d+(st|nd|rd|th))\\b", label: "서수 날짜" },
          { pattern: "\\b(january|february|march|april|may|june|july|august|september|october|november|december)\\b", label: "월 이름" },
        ],
        feedback: fb("날짜는 the + 서수 + of + 월, 또는 월 + 서수.", "It's on the fifth of May.", "숫자 대신 서수를 써야 합니다.", "It's on the twenty-fifth of December.", "12월 25일이에요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:time-prepositions"],
        target: "Sorry, I'm busy on Tuesday. How about another day?", promptKo: "다른 날짜를 제안하세요. How about …? / Are you free …?를 사용해 보세요.",
        requirements: [
          { pattern: "\\b(how about|what about|are you free|is .* ok|can you (come|make it))\\b", label: "제안 표현" },
          { pattern: "\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|next week)\\b", label: "다른 날" },
        ],
        feedback: fb("How about + 요일? / Are you free on + 요일?", "How about Wednesday?", "How about 뒤에는 전치사를 빼도 자연스럽습니다.", "What about next Monday?", "다음 주 월요일은 어때?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:time-prepositions"],
        target: "OK, so what time shall we meet?", promptKo: "만날 시각을 at으로 정하고, 장소도 하나 덧붙이세요.",
        requirements: [
          { pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|half|quarter)", label: "at + 시각" },
          { pattern: "\\b(at|in|outside|near|in front of) (the|a|my|your)\\b", label: "만날 장소" },
        ],
        feedback: fb("장소 → 시간 순서가 자연스럽습니다: Let's meet at the café at four.", "Let's meet at … at …", "at이 두 번 나와도 괜찮습니다.", "Let's meet outside the station at seven.", "7시에 역 앞에서 만나자."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:time-prepositions"],
        audio: "Your appointment is on Thursday the ninth at quarter past ten.", options: ["Thursday 9th, 10:15", "Thursday 9th, 9:45", "Tuesday 10th, 10:15"], answers: ["Thursday 9th, 10:15"],
        feedback: fb("on Thursday the ninth(날짜) + at quarter past ten(10:15).", "quarter past ten = 10:15", "quarter to ten이면 9:45.", "It's at half past four.", "4시 반이에요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Telling the time", titleKo: "시각 말하기",
    objective: "half past, quarter past/to, minute 같은 시각 표현과 early, late, appointment를 익힙니다.",
    vocabIds: ["half-past", "quarter", "minute", "early", "late", "appointment"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:half-past"], prompt: "It's 7:30. What time is it?",
        options: [
          { text: "It's half past seven.", why: "정답." },
          { text: "It's seven half.", why: "한국어식 표현으로 영어에서는 쓰지 않습니다." },
          { text: "It's half to seven.", why: "half to는 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("30분은 half past + 시. 또는 숫자 그대로 seven thirty.", "half past seven = 7:30", "past = 지난, to = 전.", "It's half past two.", "2시 반이야."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:quarter"], prompt: "\"quarter to nine\" means…",
        options: [
          { text: "9:15", why: "9:15는 quarter past nine." },
          { text: "8:45", why: "정답. 9시 15분 전." },
          { text: "9:45", why: "9:45는 quarter to ten." },
        ],
        answer: 1,
        feedback: fb("to = ~분 전: quarter to nine = 9시 15분 전 = 8:45.", "quarter to / quarter past", "to가 나오면 시각에서 빼세요.", "It's ten to six.", "6시 10분 전이야(5:50)."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:late"], sentence: "Sorry I'm ___! The bus didn't come.",
        answers: ["late"], traps: { lately: "lately는 '최근에'입니다.", early: "늦어서 사과하는 상황입니다." },
        feedback: fb("늦었을 때: Sorry I'm late.", "be late (for …)", "'수업에 늦다'는 be late for class.", "Don't be late for the meeting.", "회의에 늦지 마."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:minute"], sentence: "The train leaves after ten minutes.",
        answers: ["The train leaves in ten minutes"],
        feedback: fb("'지금부터 ~후에'는 in + 시간. after는 다른 일 다음을 말할 때 씁니다.", "in ten minutes", "after lunch, after class처럼 after + 사건.", "I'll call you in an hour.", "한 시간 후에 전화할게."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:appointment"], sentence: "I have a doctor's ___ at 4 p.m., so I need to leave early.",
        answers: ["appointment"], traps: { promise: "promise는 '~하겠다는 다짐'입니다.", reservation: "병원은 appointment를 씁니다." },
        feedback: fb("병원·상담·미용실 예약 = appointment.", "a doctor's appointment", "약속(친구)은 plans, 다짐은 promise.", "I made an appointment with the dentist.", "치과 예약을 했다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:early"], ko: "나는 평일에 6시에 일찍 일어나.",
        words: ["I", "get", "up", "early", "at", "six", "on", "weekdays"], answers: ["I get up early at six on weekdays"],
        feedback: fb("부사 early는 동사(get up) 뒤에. 시각 at, 요일들 on.", "get up early at six on weekdays", "짧은 시간 → 긴 시간 순서(at six on weekdays).", "I go to bed late on Fridays.", "금요일엔 늦게 자."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:quarter"], source: "지금 3시 15분이야.",
        answers: ["It's quarter past three", "It's a quarter past three", "It's three fifteen", "It's 3:15", "It is quarter past three", "It is three fifteen"],
        feedback: fb("15분 = quarter past, 또는 숫자 그대로 three fifteen.", "quarter past three = 3:15", "시각 앞에 It's를 붙입니다.", "It's twenty past four.", "4시 20분이야."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Time expressions without prepositions", titleKo: "전치사 없는 시간 표현",
    objective: "next, last, this, every, today, tomorrow 앞에는 전치사를 쓰지 않는다는 규칙과 '~후에'의 in을 익힙니다.",
    grammarTopicId: "time-prepositions",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:time-prepositions"], sentence: "I'll see you on next Friday.",
        answers: ["I'll see you next Friday", "I will see you next Friday"],
        feedback: fb("next 앞에는 전치사를 쓰지 않습니다.", "next Friday (on 없음)", "last, this, every도 같은 규칙.", "We met last Sunday.", "우리는 지난 일요일에 만났다."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:time-prepositions"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I go jogging in every morning.", why: "every 앞에는 전치사가 없습니다." },
          { text: "I go jogging every morning.", why: "정답." },
          { text: "I go jogging at every morning.", why: "every 앞에는 전치사가 없습니다." },
        ],
        answer: 1,
        feedback: fb("every + 시간 = 전치사 없이.", "every morning / every day", "빈도는 every + 단수 명사.", "She calls her mum every evening.", "그녀는 매일 저녁 엄마에게 전화한다."),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "We moved to Busan ___ year. (작년에)",
        answers: ["last"], traps: { "in last": "last 앞에 in을 쓰지 않습니다.", past: "'작년'은 last year." },
        feedback: fb("작년 = last year, 올해 = this year, 내년 = next year.", "last year", "전치사 없이 씁니다.", "I started this job last month.", "지난달에 이 일을 시작했다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:time-prepositions"], prompt: "Which one needs a preposition?",
        options: [
          { text: "___ tomorrow", why: "tomorrow 앞에는 전치사가 없습니다." },
          { text: "___ Saturday", why: "정답. on Saturday." },
          { text: "___ this weekend", why: "this 앞에는 전치사가 없습니다." },
        ],
        answer: 1,
        feedback: fb("요일 단독은 on이 필요하지만, next/last/this가 붙으면 필요 없습니다.", "on Saturday / this Saturday", "앞에 꾸미는 말이 있는지 보세요.", "on Monday / next Monday", "월요일에 / 다음 주 월요일에"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:time-prepositions"], instruction: "밑줄 부분을 'next'를 사용해 바꾸세요: on Monday → 다음 주 월요일",
        source: "The exam is on Monday.", answers: ["The exam is next Monday"],
        feedback: fb("on Monday → next Monday: next가 오면 on을 뺍니다.", "next Monday", "next를 넣으면서 on도 함께 지우는 것이 핵심.", "The party is next Saturday.", "파티는 다음 주 토요일이야."),
      },
      {
        id: `${U}-l6-e6`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "Hurry! The film starts ___ five minutes.",
        answers: ["in"], traps: { after: "'지금부터 ~후에'는 in입니다.", for: "for는 기간(~동안)입니다." },
        feedback: fb("in + 기간 = 지금부터 ~후에.", "in five minutes", "for five minutes는 '5분 동안'.", "I'll be there in ten minutes.", "10분 후에 도착할게."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:time-prepositions"], source: "오늘 밤에 시간 있어?",
        answers: ["Are you free tonight?", "Are you free tonight", "Do you have time tonight?", "Do you have time tonight"],
        feedback: fb("tonight 앞에는 전치사가 없습니다(in tonight ✗).", "Are you free tonight?", "free = 한가한, 시간 있는.", "Are you free this afternoon?", "오늘 오후에 시간 있어?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a school calendar", titleKo: "읽기: 학사 일정",
    objective: "학교 학사 일정표를 읽고 날짜·요일·시각 정보를 정확히 찾습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:time-prepositions"], passage: CALENDAR, question: "When does the term start?",
        options: [
          { text: "On Monday 3 March at 8:40 a.m.", why: "정답." },
          { text: "On Friday 28 March", why: "이날은 체육대회입니다." },
          { text: "In April", why: "4월은 중간고사입니다." },
        ],
        answer: 0,
        feedback: fb("Term starts: Monday 3 March, at 8:40 a.m.", "on Monday 3 March at 8:40", "날짜와 시각에 각각 on, at.", "School starts on 2 March.", "학교는 3월 2일에 시작한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: CALENDAR, question: "What happens on sports day?",
        options: [
          { text: "There are exams.", why: "시험은 4월 21–25일입니다. 운동회 날에는 수업이 정오에 끝납니다." },
          { text: "Classes finish at noon.", why: "정답." },
          { text: "There is no school.", why: "no school은 어린이날입니다." },
        ],
        answer: 1,
        feedback: fb("noon = 정오(낮 12시).", "at noon", "midnight = 자정.", "The shop closes at noon on Sundays.", "그 가게는 일요일엔 정오에 닫는다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:holiday"], passage: CALENDAR, question: "Why is there no school on 5 May?",
        options: [
          { text: "It's a holiday.", why: "정답: Children's Day holiday." },
          { text: "It's exam day.", why: "시험은 4월 21~25일입니다." },
          { text: "It's parents' evening.", why: "학부모의 밤은 5월 15일입니다." },
        ],
        answer: 0,
        feedback: fb("holiday = 휴일.", "Children's Day holiday", "5 May는 'the fifth of May'로 읽습니다.", "Monday is a public holiday.", "월요일은 공휴일이다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:time-prepositions"], passage: CALENDAR, question: "What time does parents' evening finish?",
        options: [
          { text: "6 p.m.", why: "6시는 시작 시각입니다." },
          { text: "8 p.m.", why: "정답: from 6 to 8 p.m." },
          { text: "9 a.m.", why: "9 a.m.은 시험 시작 시각입니다." },
        ],
        answer: 1,
        feedback: fb("from A to B = A부터 B까지.", "from 6 to 8 p.m.", "a.m. = 오전, p.m. = 오후.", "The library is open from 9 to 5.", "도서관은 9시부터 5시까지 연다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:calendar"], source: "Please check this calendar every month. Dates can change.",
        answers: ["매달 이 달력을 확인해 주세요 날짜는 바뀔 수 있습니다", "이 일정표를 매달 확인해 주세요 날짜가 바뀔 수 있습니다", "매달 이 일정표를 확인하세요 날짜는 변경될 수 있습니다", "이 달력을 매월 확인해 주세요 날짜가 변경될 수 있습니다", "매월 이 일정표를 확인해 주세요 날짜는 바뀔 수 있어요"],
        feedback: fb("every month = 매달(전치사 없음), can change = 바뀔 수 있다(가능성).", "every month / can change", "can은 능력 외에 가능성도 나타냅니다.", "The plan can change.", "계획은 바뀔 수 있어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: birthday plans", titleKo: "듣기: 생일 계획",
    objective: "생일 파티 계획에 관한 대화를 듣고 날짜, 요일, 시각, 장소를 정확히 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:birthday"],
        audio: "When is your birthday?", answers: ["When is your birthday?", "When is your birthday", "When's your birthday?"],
        feedback: fb("When is는 [웬이즈] 또는 [웬즈]로 줄어듭니다.", "When's your birthday?", "birthday의 th /θ/를 놓치지 마세요.", "When's the party?", "파티 언제야?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "pron:ordinal-th"],
        audio: "It's on the twenty-first of September.", options: ["21 September", "20 September", "21 November"], answers: ["21 September"],
        feedback: fb("twenty-first = 21st. 끝이 -first이므로 21.", "twenty-first = 21st", "21, 22, 23은 -first, -second, -third.", "It's on the twenty-second.", "22일이야."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:time-prepositions"],
        audio: "The party is on Saturday evening at seven, at my house.", options: ["Saturday 7 p.m., at the speaker's house", "Sunday 7 a.m., at a restaurant", "Saturday 11 a.m., at the park"], answers: ["Saturday 7 p.m., at the speaker's house"],
        feedback: fb("on Saturday evening + at seven + at my house.", "on … evening at … at …", "at이 시각과 장소 모두에 쓰입니다.", "Dinner is on Friday at eight at Mina's.", "저녁은 금요일 8시에 미나네서야."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:time-prepositions"],
        audio: "Can you come next Saturday?", answers: ["Can you come next Saturday?", "Can you come next Saturday"],
        feedback: fb("next Saturday 앞에는 on이 없습니다.", "next Saturday", "next의 t는 다음 자음 앞에서 약해집니다: [넥쎄러데이].", "Can you come next week?", "다음 주에 올 수 있어?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:early"],
        audio: "I'm sorry, I have to leave early. I have work at nine the next morning.", options: ["The speaker will stay late.", "The speaker will leave early because of work.", "The speaker starts work at night."], answers: ["The speaker will leave early because of work."],
        feedback: fb("have to leave early = 일찍 가야 한다. 이유: 다음 날 아침 9시 출근.", "leave early", "the next morning = 다음 날 아침.", "I have to go early tonight.", "오늘 밤엔 일찍 가야 해."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "vocab:quarter"],
        audio: "Let's meet at the station at quarter to seven.", options: ["6:45", "7:15", "7:45"], answers: ["6:45"],
        feedback: fb("quarter to seven = 7시 15분 전 = 6:45.", "quarter to = 15분 전", "to를 들으면 시각에서 빼기.", "Meet me at quarter past eight.", "8시 15분에 만나."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my week", titleKo: "쓰기: 나의 일주일",
    objective: "이번 주 일정을 요일·시각·하루의 부분과 정확한 전치사를 써서 짧은 글로 정리합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:time-prepositions"], sentence: "On Monday I have English class in 10 a.m.",
        answers: ["On Monday I have English class at 10 a.m.", "On Monday I have an English class at 10 a.m.", "On Monday, I have English class at 10 a.m."],
        feedback: fb("시각 앞에는 at.", "at 10 a.m.", "on(요일) / at(시각)을 함께 쓰는 문장이 많습니다.", "On Tuesday I work at 2 p.m.", "화요일에는 오후 2시에 일한다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:time-prepositions"], ko: "수요일 저녁에 나는 친구와 저녁을 먹어.",
        words: ["On", "Wednesday", "evening", "I", "have", "dinner", "with", "a", "friend"], answers: ["On Wednesday evening I have dinner with a friend", "I have dinner with a friend on Wednesday evening"],
        feedback: fb("시간 표현을 문장 앞에 두면 일정표처럼 읽기 쉽습니다.", "On Wednesday evening, …", "have dinner(저녁을 먹다)에는 a를 쓰지 않습니다.", "On Friday night I go to the cinema.", "금요일 밤에 영화관에 간다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:time-prepositions"],
        prompt: "Write about your week (5–7 sentences).",
        promptKo: "이번 주 일정을 5~7문장으로 쓰세요. on + 요일 2번 이상, at + 시각 1번 이상, in the morning/afternoon/evening 1번 이상, 전치사 없는 시간 표현(next, every, this, tomorrow 등) 1번 이상을 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b[\\s\\S]*\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b", label: "on + 요일 (2번)" },
          { pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|half|quarter|midnight)", label: "at + 시각" },
          { pattern: "\\bin the (morning|afternoon|evening)\\b", label: "in the morning/afternoon/evening" },
          { pattern: "\\b(next|every|this|last) (week|weekend|day|morning|evening|night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|month)\\b|\\b(tomorrow|tonight)\\b", label: "전치사 없는 시간 표현" },
        ],
        sample: "This week is very busy for me. On Monday I have a meeting at nine o'clock. I go to the gym every evening after work. On Wednesday I have a dentist appointment in the afternoon. On Friday night I'm going to a concert with my sister. I usually sleep late on Saturday, and in the morning I clean my room. Next week will be easier, I hope!",
        feedback: fb("일주일 일정은 요일(on) → 시각(at) → 하루의 부분(in the …)으로 정리하고, next·every·this 앞에는 전치사를 빼면 됩니다.", "On Monday at nine … / in the afternoon / every evening", "on next Friday, in every morning 같은 실수를 마지막에 확인하세요.", "On Sunday I relax at home.", "일요일에는 집에서 쉰다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 10 exam", titleKo: "10단원 시험",
    objective: "요일·월·날짜·시각 어휘, in/on/at, 전치사 없는 시간 표현, 서수 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "Korean Thanksgiving is usually ___ September or October.",
        answers: ["in"], traps: { on: "월 앞에는 in.", at: "월 앞에는 in." },
        feedback: fb("월 → in.", "in September", "날짜가 붙으면 on.", "School starts in March.", "학교는 3월에 시작한다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:time-prepositions"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I'll call you at tomorrow morning.", why: "tomorrow 앞에는 전치사가 없습니다." },
          { text: "I'll call you tomorrow morning.", why: "정답." },
          { text: "I'll call you in tomorrow morning.", why: "tomorrow 앞에는 전치사가 없습니다." },
        ],
        answer: 1,
        feedback: fb("tomorrow, yesterday, next, last, this, every 앞에는 전치사 없음.", "tomorrow morning", "in the morning이지만 tomorrow morning.", "See you this evening.", "오늘 저녁에 봐."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:half-past"], sentence: "The class starts at nine half.",
        answers: ["The class starts at half past nine", "The class starts at nine thirty"],
        feedback: fb("9:30 = half past nine / nine thirty.", "half past nine", "한국어 '9시 반' 순서를 그대로 옮기지 마세요.", "Lunch is at half past twelve.", "점심은 12시 반이야."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:ordinal-th"],
        audio: "The meeting is on the fifth.", options: ["5th", "15th", "50th"], answers: ["5th"],
        feedback: fb("fifth = 5th. -teen이나 -ieth가 없습니다.", "fifth /fɪfθ/", "fifteenth는 15th.", "on the fifteenth", "15일에"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:quarter"], prompt: "It's 4:45. What time is it?",
        options: [
          { text: "It's quarter past four.", why: "quarter past four는 4:15." },
          { text: "It's quarter to five.", why: "정답." },
          { text: "It's quarter to four.", why: "quarter to four는 3:45." },
        ],
        answer: 1,
        feedback: fb("4:45 = 5시 15분 전 = quarter to five.", "quarter to five", "four forty-five라고 해도 됩니다.", "It's quarter to eight.", "8시 15분 전이야."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["grammar:time-prepositions"], sentence: "I'm going to the dentist ___ Thursday afternoon.",
        answers: ["on"], traps: { in: "요일이 붙으면 on.", at: "요일이 붙으면 on." },
        feedback: fb("요일 + 하루의 부분 → on.", "on Thursday afternoon", "요일이 기준이 됩니다.", "on Sunday evening", "일요일 저녁에"),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: CALENDAR, question: "How many days are the mid-term exams?",
        options: [
          { text: "Three days", why: "21일부터 25일까지입니다." },
          { text: "Five days", why: "정답. 21, 22, 23, 24, 25일." },
          { text: "One day", why: "기간(21–25)이 표시되어 있습니다." },
        ],
        answer: 1,
        feedback: fb("21–25 April = 21일부터 25일까지(5일).", "21–25 April", "범위 표시(–)는 from … to …로 읽습니다.", "The festival is from 1 to 3 June.", "축제는 6월 1일부터 3일까지다."),
      },
      {
        id: `${U}-ex-e8`, type: "transform", tags: ["grammar:time-prepositions"], instruction: "'지난주 금요일'로 바꾸세요.",
        source: "I saw her on Friday.", answers: ["I saw her last Friday"],
        feedback: fb("last Friday: last가 붙으면 on을 뺍니다.", "last Friday", "next/last/this/every 앞에는 전치사 없음.", "I visited Jeju last summer.", "지난여름에 제주에 갔다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:ordinal-th"],
        target: "My appointment is on the sixth of March at three.",
        feedback: fb("sixth의 /ksθ/, three의 /θ/ 두 곳 모두 혀끝을 이 사이에.", "SIXTH · THREE", "sixth of는 [식스θ어브]로 이어 말하세요.", "It's on the fourth at two.", "4일 2시예요."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:time-prepositions", "vocab:birthday"], source: "내 생일은 10월 3일이고, 파티는 다음 주 토요일이야.",
        answers: ["My birthday is on the third of October, and the party is next Saturday", "My birthday is on 3 October, and the party is next Saturday", "My birthday is on October 3rd, and the party is next Saturday", "My birthday is on October third, and the party is next Saturday", "My birthday is on the 3rd of October, and the party is next Saturday", "My birthday is on the third of October and the party is next Saturday"],
        feedback: fb("날짜 → on, next 앞에는 전치사 없음.", "on the third of October / next Saturday", "두 문장을 and로 이었습니다.", "The concert is on 5 June, and it starts at eight.", "콘서트는 6월 5일이고 8시에 시작해."),
      },
    ],
  },
];
