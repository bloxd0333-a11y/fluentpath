import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u13";

const CONF =
  "Asia Digital Marketing Conference 2027 – Programme\nVenue: Grand Convention Centre, Singapore\nThe conference runs from Tuesday 14 to Thursday 16 September. Registration opens at 8 a.m. on the first day, and the opening speech starts at 9.30.\nTuesday 14: After the opening speech, Dr Maria Lopez is giving a talk on social media trends. In the afternoon, delegates will be working in small groups on real client projects.\nWednesday 15: This is the busiest day. There are three workshops in the morning, and the conference dinner begins at 7 p.m. at the Marina Hotel. Please note: the panel discussion on online advertising has been postponed to Thursday because one of the speakers is arriving late.\nThursday 16: The panel discussion takes place at 10 a.m., and the conference closes at 3 p.m.\nAccommodation: Delegates are staying at the Marina Hotel, which is a ten-minute walk from the venue. A free shuttle bus leaves the hotel every morning at 8.15.\nImportant: If you need to cancel your place, please let us know by 1 September. We are sending all delegates a detailed itinerary next week, so please check your email.";

export const b1Unit13: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Schedules", titleKo: "일정 어휘",
    objective: "약속과 회의 일정을 말할 때 쓰는 단어(schedule, postpone, cancel, confirm, agenda, reschedule)를 익힙니다.",
    vocabIds: ["schedule", "postpone", "cancel", "confirm", "agenda", "reschedule"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:postpone"], prompt: "It's raining heavily, so the match has been ___ until next Saturday.",
        options: [
          { text: "postponed", why: "정답. 날짜를 뒤로 미룬 것입니다." },
          { text: "cancelled", why: "cancel은 아예 취소하는 것이라 until next Saturday와 맞지 않습니다." },
          { text: "confirmed", why: "confirm은 확정하다는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("postpone = 나중으로 미루다.", "postponed until next Saturday", "postpone + until / to + 날짜.", "They postponed the meeting to Friday.", "그들은 회의를 금요일로 미뤘다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:confirm"], sentence: "Could you ___ the time of the meeting by email?",
        answers: ["confirm"], traps: { cancel: "취소가 아니라 시간을 확인해 달라는 부탁입니다.", conform: "conform은 따르다라는 뜻입니다." },
        feedback: fb("confirm = 확정하다, 확인해 주다.", "Could you confirm the time?", "confirmation = 확인(명사).", "Please confirm your booking.", "예약을 확정해 주세요."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:agenda"], sentence: "The first item on the ___ is the new budget.",
        answers: ["agenda"], traps: { schedule: "회의에서 다룰 안건 목록은 agenda.", diary: "diary는 개인 일기장이나 수첩입니다." },
        feedback: fb("agenda = 회의 안건.", "the first item on the agenda", "on the agenda = 안건에 있는.", "What's on the agenda today?", "오늘 안건이 뭐예요?"),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:cancel"], sentence: "The flight was cancel because of the snow.",
        answers: ["The flight was cancelled because of the snow", "The flight was canceled because of the snow"],
        feedback: fb("수동태 = was + 과거분사 cancelled.", "The flight was cancelled.", "영국식 cancelled, 미국식 canceled.", "The concert was cancelled.", "콘서트가 취소됐다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:reschedule"], prompt: "'Can we reschedule our call?' What does the speaker want?",
        options: [
          { text: "To have the call at a different time", why: "정답. 다른 시간으로 다시 잡자는 뜻입니다." },
          { text: "To have a longer call", why: "길이에 대한 이야기가 아닙니다." },
          { text: "To never have the call", why: "그것은 cancel입니다." },
        ],
        answer: 0,
        feedback: fb("reschedule = 일정을 다시 잡다.", "Can we reschedule our call?", "re- = 다시.", "Let's reschedule for next week.", "다음 주로 다시 잡읍시다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:schedule"], ko: "이번 주 일정이 꽉 차 있어요.",
        words: ["I", "have", "a", "busy", "schedule", "this", "week"], answers: ["I have a busy schedule this week"],
        feedback: fb("a busy / full schedule = 바쁜 일정.", "I have a busy schedule this week.", "on schedule = 예정대로.", "We're on schedule.", "우리는 예정대로 진행 중이다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:postpone", "vocab:confirm"], source: "회의가 연기됐어요. 새 날짜를 확인해 주시겠어요?",
        answers: ["The meeting has been postponed. Could you confirm the new date", "The meeting was postponed. Could you confirm the new date", "The meeting has been postponed. Can you confirm the new date", "The meeting was postponed. Can you confirm the new date", "The meeting has been put off. Could you confirm the new date", "The meeting has been postponed. Could you please confirm the new date"],
        feedback: fb("has been postponed + Could you confirm …?", "The meeting has been postponed. Could you confirm the new date?", "put off도 같은 뜻.", "The trip was postponed.", "여행이 연기됐다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present tenses for the future", titleKo: "미래를 나타내는 현재시제",
    objective: "정해진 약속은 현재진행형(I'm meeting …), 시간표·일정표는 현재단순형(The train leaves …)으로 미래를 말합니다.",
    grammarTopicId: "present-tenses-future",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:present-tenses-future"], prompt: "I've booked a table. I ___ Minji for dinner tomorrow.",
        options: [
          { text: "meet", why: "개인 약속은 현재단순형보다 현재진행형을 씁니다." },
          { text: "am meeting", why: "정답. 이미 정해진 개인 약속." },
          { text: "met", why: "met은 이미 만났다는 뜻입니다. 예약까지 해 둔 내일의 약속은 am meeting으로 말합니다." },
        ],
        answer: 1,
        feedback: fb("정해진 약속 = be + -ing.", "I'm meeting Minji for dinner tomorrow.", "예약·약속이 이미 있으면 진행형.", "We're flying to Jeju on Friday.", "우리는 금요일에 제주로 간다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:present-tenses-future"], sentence: "Hurry up! The train ___ (leave) at 7.10.",
        answers: ["leaves"], traps: { "is leaving": "시간표에 나온 일정은 보통 현재단순형 leaves.", leave: "주어가 the train이므로 -s가 필요합니다." },
        feedback: fb("시간표 = 현재단순형.", "The train leaves at 7.10.", "start, open, close, leave, arrive가 자주 쓰입니다.", "The film starts at eight.", "영화는 8시에 시작한다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:present-tenses-future"], sentence: "What time does the meeting starts tomorrow?",
        answers: ["What time does the meeting start tomorrow"],
        feedback: fb("does 뒤에는 동사원형.", "What time does the meeting start?", "starts ✗ → start.", "When does the shop open?", "가게는 언제 열어요?"),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:present-tenses-future"], sentence: "I see the dentist at 4 tomorrow. I made the appointment yesterday.",
        answers: ["I'm seeing the dentist at 4 tomorrow. I made the appointment yesterday", "I am seeing the dentist at 4 tomorrow. I made the appointment yesterday"],
        feedback: fb("개인 약속은 현재진행형.", "I'm seeing the dentist at 4 tomorrow.", "see는 여기서 만나다(진료받다)라는 동작.", "I'm seeing a friend tonight.", "오늘 밤에 친구를 만나."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:present-tenses-future"], instruction: "Use the present continuous for this arrangement.", source: "I / have / lunch with a client / on Friday",
        answers: ["I'm having lunch with a client on Friday", "I am having lunch with a client on Friday", "On Friday I'm having lunch with a client"],
        feedback: fb("주어 + be + -ing + 시간 표현.", "I'm having lunch with a client on Friday.", "미래 시간 표현을 꼭 넣으세요.", "She's having a party on Saturday.", "그녀는 토요일에 파티를 한다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:present-tenses-future"], ko: "다음 주 월요일 학회는 9시에 시작한다.",
        words: ["The", "conference", "starts", "at", "9", "next", "Monday"], answers: ["The conference starts at 9 next Monday", "Next Monday the conference starts at 9"],
        feedback: fb("공식 일정 = 현재단순형.", "The conference starts at 9 next Monday.", "starts는 -s를 붙이세요.", "The course begins in March.", "그 강좌는 3월에 시작한다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-tenses-future"], source: "이번 주말에 뭐 해?",
        answers: ["What are you doing this weekend", "What are you doing at the weekend", "What are you doing on the weekend", "What are you up to this weekend"],
        feedback: fb("계획·약속을 물을 때 현재진행형.", "What are you doing this weekend?", "What do you do?는 직업을 묻는 말.", "What are you doing tonight?", "오늘 밤에 뭐 해?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: stress in dates and times", titleKo: "발음: 날짜·시간 강세",
    objective: "thirTEEN과 THIRty를 구별하고, the fourTEENTH of MAY처럼 날짜와 시간에서 정보가 되는 단어에 강세를 둡니다.",
    pronunciationId: "dates-times-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:dates-times-stress"], prompt: "Where is the stress in 'fifteen' when you say it alone?",
        options: [
          { text: "FIFteen", why: "그렇게 말하면 fifty처럼 들릴 수 있습니다." },
          { text: "fifTEEN", why: "정답. -teen에 강세가 있고 /t/가 분명합니다." },
          { text: "No stress", why: "모든 단어에는 강세가 있습니다." },
        ],
        answer: 1,
        feedback: fb("-teen은 뒤 강세, -ty는 앞 강세.", "fifTEEN vs FIFty", "fifty의 t는 약하게 [d]처럼 들리기도 합니다.", "The meeting is at three fifteen.", "회의는 3시 15분이다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:dates-times-stress"], prompt: "How do people usually say the date 14 May?",
        options: [
          { text: "fourteen May", why: "날짜는 서수로 읽습니다." },
          { text: "the fourteenth of May", why: "정답. 영국식 일반적 표현." },
          { text: "May the fourteen", why: "날짜는 순서를 나타내는 서수로 읽습니다. fourteen이 아니라 fourteenth입니다." },
        ],
        answer: 1,
        feedback: fb("날짜 = 서수 (the fourteenth).", "the fourTEENTH of MAY", "미국식: May fourteenth.", "My birthday is on the third of June.", "내 생일은 6월 3일이다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:dates-times-stress", "listening"],
        audio: "The meeting starts at half past three.", options: ["3:30", "2:30", "3:15"], answers: ["3:30"],
        feedback: fb("half past three = 3시 30분.", "at HALF past THREE", "quarter past = 15분.", "It's quarter past ten.", "10시 15분이다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:dates-times-stress", "listening"],
        audio: "My flight leaves on the thirteenth.", options: ["the thirteenth", "the thirtieth"], answers: ["the thirteenth"],
        feedback: fb("thirTEENTH vs THIRtieth.", "on the thirTEENTH", "끝의 -tieth는 [티어쓰].", "We're leaving on the thirtieth.", "우리는 30일에 떠난다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:dates-times-stress", "speaking"],
        target: "The conference is from the fourteenth to the sixteenth of September.",
        feedback: fb("숫자와 월에 강세.", "the CONference is from the fourTEENTH to the sixTEENTH of sepTEMber", "th[θ] 발음을 분명히.", "The course runs from the first to the fifth.", "강좌는 1일부터 5일까지 한다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:dates-times-stress", "speaking"],
        target: "Not at fifty, at fifteen. The bus leaves at four fifteen.",
        feedback: fb("대조할 때 강세가 더 분명해집니다.", "not at FIFty, at fifTEEN. the BUS leaves at four fifTEEN", "-teen의 /t/와 긴 /iː/.", "Not thirty, thirteen!", "30이 아니라 13이요!"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Arrange a meeting", titleKo: "말하기: 회의 일정 잡기",
    objective: "현재진행형으로 이미 정해진 일정을 말하고, How about / Are you free로 새 시간을 제안하며 일정을 확정합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-tenses-future"],
        target: "I'm afraid I'm meeting a client on Tuesday. Are you free on Wednesday morning?",
        feedback: fb("거절 → 이유(진행형) → 대안.", "i'm aFRAID i'm MEETing a CLIent on TUESday. are you FREE on WEDnesday MORning ↗", "Are you free …? = 시간 있어요?", "I'm busy on Monday. How about Tuesday?", "월요일은 바빠요. 화요일은 어때요?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-tenses-future"],
        target: "Colleague: Can we meet on Thursday afternoon to talk about the project?", promptKo: "목요일 오후에는 이미 다른 약속이 있다고 현재진행형으로 말하세요.",
        requirements: [
          { pattern: "\\b(I'm|I am|we're|we are) \\w+ing\\b", label: "현재진행형 약속" },
          { pattern: "\\b(sorry|afraid|unfortunately|can't|cannot)\\b", label: "정중한 거절" },
        ],
        feedback: fb("미안함 + 현재진행형 약속.", "Sorry, I can't. I'm visiting a client on Thursday afternoon.", "I'm afraid …로 부드럽게.", "I'm afraid I'm working late on Thursday.", "죄송하지만 목요일엔 늦게까지 일해요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:schedule"],
        target: "Colleague: OK. When are you free, then?", promptKo: "How about / What about / Are you free 등으로 다른 요일과 시간을 제안하세요.",
        requirements: [
          { pattern: "\\b(how about|what about|are you free|would .* suit|does .* suit|is .* ok|is .* okay|could we|can we)\\b", label: "제안 표현" },
          { pattern: "\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|morning|afternoon|\\d)", label: "요일 / 시간" },
        ],
        feedback: fb("제안 + 구체적인 요일·시간.", "How about Friday at ten? Does that suit you?", "Does that suit you? = 괜찮으세요?", "What about Monday at two?", "월요일 2시는 어때요?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-tenses-future"],
        target: "Colleague: Friday is fine. What time does your train leave in the evening?", promptKo: "기차 시간을 현재단순형(The train leaves at …)으로 말하세요.",
        requirements: [
          { pattern: "\\b(leaves|departs|goes)\\b", label: "현재단순형 (leaves)" },
          { pattern: "\\bat\\b", label: "at + 시간" },
        ],
        feedback: fb("시간표 = 현재단순형.", "My train leaves at 6.30, so we need to finish by five.", "by five = 5시까지는.", "My bus leaves at seven.", "내 버스는 7시에 출발해."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:confirm"],
        target: "Colleague: Great. So, Friday at ten in meeting room 2?", promptKo: "일정을 확정하고, 초대장이나 안건을 보내겠다고 말하세요.",
        requirements: [
          { pattern: "\\b(perfect|great|fine|sounds good|that works|confirm|see you|ok|okay)\\b", label: "확정" },
          { pattern: "\\b(I'll|I will|I'm going to)\\b", label: "I'll …" },
        ],
        feedback: fb("확정 + 다음 행동.", "Perfect. I'll send you the agenda this afternoon.", "I'll = 지금 결정한 일.", "Great, I'll book the room.", "좋아요, 제가 회의실 예약할게요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Business travel", titleKo: "출장 어휘",
    objective: "출장과 관련된 단어(conference, itinerary, accommodation, client, business trip, jet lag)를 익힙니다.",
    vocabIds: ["conference", "itinerary", "accommodation", "client", "business-trip", "jet-lag"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:itinerary"], prompt: "The travel agent emailed me my ___: flights, hotel and meeting times.",
        options: [
          { text: "itinerary", why: "정답. 여행 일정표." },
          { text: "agenda", why: "agenda는 회의 안건입니다." },
          { text: "receipt", why: "receipt는 영수증입니다. 항공편, 호텔, 일정이 적힌 여행 일정표는 itinerary입니다." },
        ],
        answer: 0,
        feedback: fb("itinerary = 여행 일정표.", "my itinerary", "[아이티너러리].", "Have you checked the itinerary?", "일정표 확인했어요?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:accommodation"], sentence: "The company pays for flights and ___ during the trip.",
        answers: ["accommodation", "accommodations"], traps: { accomodation: "철자 주의: c와 m이 모두 두 개 (accommodation).", hotels: "문맥상 가능하지만, 숙박 전체를 말하는 단어 accommodation을 연습해 봅시다." },
        feedback: fb("accommodation = 숙소 (영국식은 셀 수 없음).", "flights and accommodation", "cc, mm 두 번.", "Accommodation is included.", "숙박이 포함되어 있다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:jet-lag"], sentence: "I flew back from New York yesterday, and I still have terrible jet ___.",
        answers: ["lag"], traps: { leg: "leg는 다리. jet lag.", lack: "lack은 부족." },
        feedback: fb("jet lag = 시차증.", "I have terrible jet lag.", "get over jet lag = 시차에 적응하다.", "It took a week to get over jet lag.", "시차 적응에 일주일 걸렸다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:business-trip"], sentence: "My boss is on business travel in Tokyo this week.",
        answers: ["My boss is on a business trip in Tokyo this week", "My boss is on a business trip to Tokyo this week", "My boss is away on a business trip in Tokyo this week"],
        feedback: fb("출장 중 = on a business trip.", "My boss is on a business trip.", "business travel은 일반적인 출장(셀 수 없음).", "I'm going on a business trip next week.", "다음 주에 출장 가요."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:client"], prompt: "A lawyer or a design company works for a ___.",
        options: [
          { text: "client", why: "정답. 전문 서비스를 받는 고객." },
          { text: "guest", why: "guest는 호텔·집의 손님." },
          { text: "colleague", why: "colleague는 동료입니다." },
        ],
        answer: 0,
        feedback: fb("client = 전문 서비스의 고객.", "works for a client", "customer는 가게 손님.", "I'm meeting a client at three.", "3시에 고객을 만나요."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:conference"], ko: "우리는 매년 런던 학회에 참석한다.",
        words: ["We", "attend", "a", "conference", "in", "London", "every", "year"], answers: ["We attend a conference in London every year", "Every year we attend a conference in London"],
        feedback: fb("attend a conference = 학회에 참석하다.", "We attend a conference in London every year.", "attend 뒤에 to ✗.", "She's speaking at a conference.", "그녀는 학회에서 발표한다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:business-trip", "vocab:client"], source: "다음 주에 고객을 만나러 부산으로 출장을 가요.",
        answers: ["I'm going on a business trip to Busan next week to meet a client", "I'm going to Busan on a business trip next week to meet a client", "Next week I'm going on a business trip to Busan to meet a client", "I'm going on a business trip to Busan to meet a client next week", "I'm going on a business trip to Busan next week to meet a customer", "I am going on a business trip to Busan next week to meet a client"],
        feedback: fb("go on a business trip + 목적 to 부정사.", "I'm going on a business trip to Busan next week to meet a client.", "정해진 계획이라 현재진행형.", "I'm flying to Osaka for a conference.", "학회 때문에 오사카에 가요."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Future continuous basics", titleKo: "미래진행형 기초",
    objective: "will be -ing로 미래의 특정 시점에 진행 중일 일을 말하고, Will you be -ing?로 상대의 계획을 정중하게 묻습니다.",
    grammarTopicId: "future-continuous-basics",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:future-continuous-basics"], prompt: "Don't call me at 3 tomorrow. I ___ a presentation then.",
        options: [
          { text: "will give", why: "그 시각에 진행 중인 동작이므로 will be giving이 자연스럽습니다." },
          { text: "will be giving", why: "정답. 내일 3시에 진행 중." },
          { text: "give", why: "현재단순형은 습관이나 시간표입니다." },
        ],
        answer: 1,
        feedback: fb("미래 특정 시점 + 진행 = will be -ing.", "I'll be giving a presentation at 3.", "this time tomorrow와 잘 어울립니다.", "This time tomorrow I'll be flying to Paris.", "내일 이맘때 나는 파리로 날아가고 있을 거야."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:future-continuous-basics"], sentence: "This time next week, we'll be ___ (lie) on a beach in Bali.",
        answers: ["lying"], traps: { lieing: "lie의 -ing는 lying (ie → y).", lie: "will be 뒤에는 -ing." },
        feedback: fb("will be + -ing, lie → lying.", "we'll be lying on a beach", "die → dying, tie → tying.", "We'll be relaxing by the pool.", "우리는 수영장 옆에서 쉬고 있을 거야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:future-continuous-basics"], sentence: "At 8 tonight I will be watch the final.",
        answers: ["At 8 tonight I will be watching the final", "At 8 tonight I'll be watching the final"],
        feedback: fb("will be + -ing.", "I'll be watching the final.", "be 뒤에 원형 ✗.", "I'll be waiting for you.", "기다리고 있을게."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:future-continuous-basics"], prompt: "Which question politely asks about someone's plans?",
        options: [
          { text: "Will you be using the car tonight?", why: "정답. 부탁하기 전에 계획을 부드럽게 묻습니다." },
          { text: "Will you use the car tonight?", why: "요청처럼 들릴 수 있습니다." },
          { text: "Do you use the car tonight?", why: "현재단순형은 어색합니다." },
        ],
        answer: 0,
        feedback: fb("Will you be -ing? = 계획을 정중히 물음.", "Will you be using the car tonight?", "부탁하기 전 사전 확인.", "Will you be coming to the party?", "파티에 오실 건가요?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:future-continuous-basics"], instruction: "Rewrite using the future continuous (will be -ing).", source: "Tomorrow at 10, I / work / in the new office.",
        answers: ["Tomorrow at 10, I'll be working in the new office", "Tomorrow at 10 I'll be working in the new office", "Tomorrow at 10, I will be working in the new office", "Tomorrow at 10 I will be working in the new office", "I'll be working in the new office tomorrow at 10"],
        feedback: fb("will be + -ing.", "Tomorrow at 10, I'll be working in the new office.", "시점 표현이 필수.", "At noon I'll be having lunch.", "정오에는 점심을 먹고 있을 거야."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:future-continuous-basics"], ko: "네가 도착할 때 나는 저녁을 요리하고 있을 거야.",
        words: ["I'll", "be", "cooking", "dinner", "when", "you", "arrive"], answers: ["I'll be cooking dinner when you arrive", "When you arrive I'll be cooking dinner"],
        feedback: fb("when절은 현재형, 주절은 will be -ing.", "I'll be cooking dinner when you arrive.", "when you will arrive ✗.", "I'll be sleeping when you get home.", "네가 집에 올 때 나는 자고 있을 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:future-continuous-basics"], source: "내일 이맘때 나는 런던으로 날아가고 있을 거야.",
        answers: ["This time tomorrow I'll be flying to London", "This time tomorrow, I'll be flying to London", "This time tomorrow I will be flying to London", "I'll be flying to London this time tomorrow", "At this time tomorrow I'll be flying to London"],
        feedback: fb("this time tomorrow + will be -ing.", "This time tomorrow I'll be flying to London.", "fly to + 장소.", "This time next year I'll be living in Canada.", "내년 이맘때 나는 캐나다에 살고 있을 거야."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: a conference programme", titleKo: "읽기: 학회 프로그램",
    objective: "학회 프로그램을 읽고 날짜와 시간, 바뀐 일정, 숙소와 교통, 참가자가 해야 할 일을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:present-tenses-future"], passage: CONF, question: "What time does the opening speech start?",
        options: [
          { text: "8 a.m.", why: "8시는 등록 시작 시각입니다." },
          { text: "9.30 a.m.", why: "정답: 'the opening speech starts at 9.30.'" },
          { text: "8.15 a.m.", why: "셔틀버스 출발 시각입니다." },
        ],
        answer: 1,
        feedback: fb("공식 일정 = 현재단순형 starts.", "the opening speech starts at 9.30", "registration = 등록.", "Registration opens at eight.", "등록은 8시에 시작한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:future-continuous-basics", "vocab:client"], passage: CONF, question: "What will delegates be doing on Tuesday afternoon?",
        options: [
          { text: "Listening to a panel discussion", why: "패널 토론은 목요일로 연기됐습니다." },
          { text: "Working in groups on client projects", why: "정답: 'delegates will be working in small groups on real client projects.'" },
          { text: "Having dinner at the hotel", why: "저녁 행사는 수요일입니다." },
        ],
        answer: 1,
        feedback: fb("will be working = 그 시간에 하고 있을 일.", "delegates will be working in small groups", "delegate = 참가자, 대표.", "We'll be working all afternoon.", "우리는 오후 내내 일하고 있을 거야."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:postpone"], passage: CONF, question: "Why has the panel discussion moved to Thursday?",
        options: [
          { text: "A speaker is arriving late.", why: "정답: 'because one of the speakers is arriving late.'" },
          { text: "The room is too small.", why: "방 크기는 나오지 않습니다. because 뒤의 one of the speakers is arriving late가 이유입니다." },
          { text: "Nobody registered for it.", why: "신청자가 없다는 말은 없습니다. 발표자 한 명이 늦게 도착해서 미뤘습니다." },
        ],
        answer: 0,
        feedback: fb("has been postponed + because …", "has been postponed to Thursday because one of the speakers is arriving late", "is arriving = 정해진 일정.", "The talk has been moved to Friday.", "강연이 금요일로 옮겨졌다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:accommodation"], passage: CONF, question: "Which sentence about accommodation is true?",
        options: [
          { text: "Delegates must find their own hotel.", why: "Marina Hotel에 묵는다고 했습니다." },
          { text: "The hotel is a short walk from the venue, and there is a free shuttle.", why: "정답." },
          { text: "The shuttle costs extra.", why: "free shuttle bus입니다." },
        ],
        answer: 1,
        feedback: fb("a ten-minute walk = 걸어서 10분.", "a ten-minute walk from the venue. A free shuttle bus leaves …", "venue = 행사장.", "The venue is near the station.", "행사장은 역 근처다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:cancel", "vocab:itinerary"], passage: CONF, question: "What do the organisers ask delegates to do?",
        options: [
          { text: "Book their own flights by 1 September", why: "1일은 취소 통보 마감입니다." },
          { text: "Tell them by 1 September if they cancel, and check their email for the itinerary", why: "정답." },
          { text: "Arrive on Monday", why: "행사는 화요일에 시작하고 월요일 도착은 나오지 않습니다. please 뒤의 부탁 두 가지를 찾으세요." },
        ],
        answer: 1,
        feedback: fb("let us know by … = ~까지 알려주세요.", "please let us know by 1 September … please check your email", "by = ~까지(마감).", "Please reply by Friday.", "금요일까지 답장 주세요."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:itinerary"], source: "We are sending all delegates a detailed itinerary next week.",
        answers: ["다음 주에 모든 참가자에게 자세한 일정표를 보낼 예정입니다", "다음 주에 모든 참가자들에게 상세한 일정표를 보낼 것입니다", "저희는 다음 주에 모든 참가자에게 자세한 일정표를 보내드릴 예정입니다", "다음 주에 모든 참석자에게 자세한 일정표를 보냅니다", "우리는 다음 주에 모든 참가자에게 상세한 일정표를 보낼 예정이다", "다음 주에 모든 참가자에게 자세한 여행 일정표를 보내 드립니다"],
        feedback: fb("are sending = 정해진 계획 (보낼 예정).", "We are sending … next week", "detailed = 상세한.", "We're sending the tickets tomorrow.", "내일 티켓을 보내 드립니다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: changing plans", titleKo: "듣기: 계획 변경",
    objective: "계획이 바뀌는 전화 통화를 듣고 원래 계획(was going to), 바뀐 이유, 새로운 일정을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:was-going-to"],
        audio: "Hi Tom, I was going to call you yesterday, but I didn't have time.",
        answers: ["Hi Tom, I was going to call you yesterday, but I didn't have time", "Hi Tom. I was going to call you yesterday, but I didn't have time", "Hi Tom, I was going to call you yesterday but I didn't have time"],
        feedback: fb("was going to = ~하려고 했는데 (안 함).", "I was going to call you, but …", "[워즈거너].", "I was going to tell you, but I forgot.", "말하려고 했는데 잊었어."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:postpone"],
        audio: "The client meeting on Monday has been postponed. Their manager is still on a business trip in China.", options: ["The meeting is now later because the client's manager is away.", "The meeting is cancelled forever.", "The meeting is now earlier."], answers: ["The meeting is now later because the client's manager is away."],
        feedback: fb("postponed = 나중으로 미뤄짐.", "has been postponed … still on a business trip", "still = 아직.", "He's still on holiday.", "그는 아직 휴가 중이다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:dates-times-stress"],
        audio: "They've asked if we can reschedule it for the thirteenth at two thirty.", options: ["13th at 2:30", "30th at 2:13", "13th at 3:30"], answers: ["13th at 2:30"],
        feedback: fb("thirTEENTH + two THIRty.", "the thirTEENTH at two THIRty", "숫자 강세를 들으세요.", "Let's meet on the fifteenth at four.", "15일 4시에 만나요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:future-continuous-basics"],
        audio: "That's a problem. I'll be flying back from Jeju that afternoon.",
        answers: ["That's a problem. I'll be flying back from Jeju that afternoon", "That is a problem. I will be flying back from Jeju that afternoon", "That's a problem, I'll be flying back from Jeju that afternoon"],
        feedback: fb("will be flying = 그 시각에 비행 중.", "I'll be flying back from Jeju that afternoon.", "fly back = 돌아오다(비행기로).", "I'll be driving at that time.", "그때 나는 운전 중일 거야."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:confirm"],
        audio: "OK, then let's suggest the fourteenth in the morning. I'll confirm with them by email today.", options: ["Tom will email the client today to agree the new date.", "Tom will visit the client today.", "The meeting is on the thirteenth."], answers: ["Tom will email the client today to agree the new date."],
        feedback: fb("confirm by email = 이메일로 확정하다.", "I'll confirm with them by email today", "suggest = 제안하다.", "I'll confirm the time later.", "시간은 나중에 확정할게."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:was-going-to", "grammar:present-tenses-future"],
        target: "A friend asks: 'Weren't you going to visit your parents this weekend?' Explain your change of plan.", promptKo: "was going to로 원래 계획을 말하고, 바뀐 새 계획을 현재진행형으로 말하세요.",
        requirements: [
          { pattern: "\\b(was|were) going to\\b", label: "was going to" },
          { pattern: "\\b(I'm|I am|we're|we are|they're|they are|he's|she's) \\w+ing\\b", label: "새 계획 (현재진행형)" },
        ],
        feedback: fb("원래 계획(was going to) + but + 새 계획(진행형).", "I was going to visit them, but my mum is busy, so I'm going next weekend instead.", "instead = 대신에.", "I was going to stay home, but I'm meeting friends now.", "집에 있으려고 했는데 지금은 친구들을 만나기로 했어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a schedule email", titleKo: "쓰기: 일정 안내 이메일",
    objective: "동료나 고객에게 출장 또는 회의 일정을 안내하는 이메일을 시간표(현재단순형), 약속(현재진행형), 진행 중일 일(will be -ing)을 구별해서 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:present-tenses-future"], prompt: "Which sentence fits a schedule email best?",
        options: [
          { text: "My flight lands at 9.40 on Monday, and I'm meeting the sales team at 11.", why: "정답. 시간표는 현재단순형, 약속은 현재진행형." },
          { text: "My flight will be land at 9.40.", why: "will be 뒤에 원형은 틀립니다." },
          { text: "I meet maybe the team sometime.", why: "모호하고 문법도 어색합니다." },
        ],
        answer: 0,
        feedback: fb("시간표 + 약속을 구체적으로.", "My flight lands at 9.40, and I'm meeting the team at 11.", "시간과 장소를 분명히.", "The train arrives at noon.", "기차는 정오에 도착한다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:future-continuous-basics"], sentence: "I will be stay at the Lotte Hotel from Monday to Wednesday.",
        answers: ["I will be staying at the Lotte Hotel from Monday to Wednesday", "I'll be staying at the Lotte Hotel from Monday to Wednesday", "I'm staying at the Lotte Hotel from Monday to Wednesday", "I am staying at the Lotte Hotel from Monday to Wednesday"],
        feedback: fb("will be + -ing.", "I'll be staying at the Lotte Hotel.", "from … to … = ~부터 ~까지.", "I'll be staying with friends.", "친구 집에 머물 거야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:present-tenses-future", "grammar:future-continuous-basics"],
        prompt: "Write an email to a colleague abroad about your business trip next week (7–9 sentences).",
        promptKo: "해외 동료에게 다음 주 출장 일정을 안내하는 이메일을 7~9문장으로 쓰세요. Hi / Dear로 시작하고, 시간표 현재단순형(arrives / leaves / starts) 한 번, 약속 현재진행형(I'm meeting …) 한 번, will be -ing 한 번, 요일이나 시간 정보, 확인 요청(Could you confirm / let me know), 맺음말을 넣으세요.",
        minWords: 70,
        requirements: [
          { pattern: "\\b(hi|dear|hello)\\b", label: "인사" },
          { pattern: "\\b(arrives|leaves|lands|departs|starts|begins|finishes|ends|opens|closes)\\b", label: "현재단순형 시간표" },
          { pattern: "\\b(I'm|I am|we're|we are) \\w+ing\\b", label: "현재진행형 약속" },
          { pattern: "\\b(will be|'ll be) \\w+ing\\b", label: "will be -ing" },
          { pattern: "\\b(could you confirm|please confirm|let me know|could you let me know)\\b", label: "확인 요청" },
          { pattern: "\\b(best|regards|thanks|see you|cheers)\\b", label: "맺음말" },
        ],
        sample: "Hi Sarah,\nHere is my schedule for next week. My flight arrives in Singapore at 7.40 on Monday morning, and I'm staying at the Marina Hotel. On Monday afternoon I'm meeting our new client at their office. On Tuesday I'll be attending the conference all day, so I won't be able to answer calls. The conference dinner starts at 7 p.m. if you would like to join us. My return flight leaves at 10 on Wednesday night. Could you confirm whether you are free for lunch on Wednesday?\nBest regards,\nMinho",
        feedback: fb("시간표(현재단순) · 약속(현재진행) · 진행 중(will be -ing).", "My flight arrives … I'm meeting … I'll be attending … Could you confirm …?", "요일과 시간을 구체적으로.", "Let me know if that works for you.", "괜찮은지 알려주세요."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "was going to", titleKo: "was going to (~하려고 했는데)",
    objective: "was/were going to로 과거에 세웠지만 실현되지 않은 계획을 말하고, but 뒤에 바뀐 이유를 덧붙입니다.",
    grammarTopicId: "was-going-to",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:was-going-to"], sentence: "We ___ going to drive to Gangneung, but the car broke down.",
        answers: ["were"], traps: { was: "주어가 we이므로 were.", are: "과거의 계획이므로 were." },
        feedback: fb("we / you / they + were going to.", "We were going to drive, but …", "I / he / she + was.", "They were going to come, but they got sick.", "그들은 오려고 했는데 아팠다."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:was-going-to"], prompt: "'I was going to study last night.' What does this usually mean?",
        options: [
          { text: "I studied a lot.", why: "was going to는 보통 계획이 실현되지 않았음을 뜻합니다." },
          { text: "I planned to study, but I didn't.", why: "정답." },
          { text: "I'm going to study tonight.", why: "과거의 계획에 대한 말입니다." },
        ],
        answer: 1,
        feedback: fb("was going to = 계획했지만 안 한 일.", "I was going to study, but I fell asleep.", "보통 but이 따라옵니다.", "I was going to cook, but we ordered pizza.", "요리하려 했는데 피자를 시켰다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:was-going-to"], sentence: "I was going to called you, but my phone died.",
        answers: ["I was going to call you, but my phone died", "I was going to call you but my phone died"],
        feedback: fb("going to + 동사원형.", "I was going to call you.", "called ✗ → call.", "I was going to email you.", "이메일 보내려고 했어."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:was-going-to"], sentence: "She is going to visit us last weekend, but she cancelled.",
        answers: ["She was going to visit us last weekend, but she cancelled", "She was going to visit us last weekend but she cancelled", "She was going to visit us last weekend, but she canceled"],
        feedback: fb("과거의 계획 = was going to.", "She was going to visit us last weekend.", "last weekend가 과거 신호.", "He was going to come yesterday.", "그는 어제 오려고 했다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:was-going-to"], instruction: "Combine with 'was going to … but'.", source: "I planned to go jogging. It started to rain.",
        answers: ["I was going to go jogging, but it started to rain", "I was going to go jogging but it started to rain", "I was going to go jogging, but it started raining", "I was going to go jogging but it started raining"],
        feedback: fb("was going to + 원형, but + 이유.", "I was going to go jogging, but it started to rain.", "go jogging에서 go는 그대로.", "I was going to go out, but I was too tired.", "나가려 했는데 너무 피곤했다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:was-going-to"], ko: "우리는 회의를 취소하려고 했는데, 대신 연기했다.",
        words: ["We", "were", "going", "to", "cancel", "the", "meeting", "but", "we", "postponed", "it", "instead"], answers: ["We were going to cancel the meeting but we postponed it instead", "We were going to cancel the meeting, but we postponed it instead"],
        feedback: fb("원래 계획 + but + 실제 한 일 + instead.", "We were going to cancel the meeting, but we postponed it instead.", "instead는 문장 끝.", "I was going to take the bus, but I walked instead.", "버스를 타려다가 대신 걸었다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:was-going-to"], source: "너한테 말하려고 했는데 깜빡했어.",
        answers: ["I was going to tell you, but I forgot", "I was going to tell you but I forgot", "I was going to tell you, but I forgot to", "I was gonna tell you, but I forgot"],
        feedback: fb("was going to + but I forgot.", "I was going to tell you, but I forgot.", "forget → forgot.", "I was going to buy milk, but I forgot.", "우유 사려고 했는데 깜빡했어."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 13 exam", titleKo: "13단원 시험",
    objective: "B1 13단원의 일정·출장 어휘, 미래를 나타내는 현재시제, 미래진행형, was going to, 날짜·시간 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:present-tenses-future"], sentence: "The museum ___ (close) at 6 p.m. tomorrow, so let's go early.",
        answers: ["closes"], traps: { "is closing": "공식 운영 시간은 현재단순형 closes가 자연스럽습니다.", close: "주어가 the museum이므로 -s." },
        feedback: fb("시간표 = 현재단순형.", "The museum closes at 6 tomorrow.", "-s를 잊지 마세요.", "The bank opens at nine.", "은행은 9시에 연다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:present-tenses-future"], prompt: "I can't come to football on Saturday. I ___ my cousin's wedding.",
        options: [
          { text: "go to", why: "정해진 개인 일정은 현재진행형." },
          { text: "am going to", why: "정답. 이미 정해진 약속(be going to the wedding)." },
          { text: "went to", why: "went to는 이미 다녀왔다는 뜻입니다. 정해진 토요일 계획이므로 am going to입니다." },
        ],
        answer: 1,
        feedback: fb("I'm going to + 장소/행사 = 정해진 일정.", "I'm going to my cousin's wedding.", "여기서 going to는 '가다'의 진행형.", "I'm going to a concert tonight.", "오늘 밤 콘서트에 가."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:future-continuous-basics"], sentence: "Don't phone at nine. We will having dinner.",
        answers: ["Don't phone at nine. We will be having dinner", "Don't phone at nine. We'll be having dinner"],
        feedback: fb("will be + -ing.", "We'll be having dinner.", "be를 빠뜨리지 마세요.", "I'll be sleeping at midnight.", "자정에는 자고 있을 거야."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:itinerary"], sentence: "Please check the ___ for your flight times and hotel details.",
        answers: ["itinerary"], traps: { agenda: "회의 안건은 agenda, 여행 일정표는 itinerary.", receipt: "영수증입니다." },
        feedback: fb("itinerary = 여행 일정표.", "check the itinerary", "[아이티너러리].", "Here's your itinerary.", "여기 일정표입니다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:postpone", "vocab:cancel"], prompt: "The concert will now happen next month instead of tonight. It has been ___.",
        options: [
          { text: "cancelled", why: "취소되면 다음 달에도 열리지 않습니다." },
          { text: "postponed", why: "정답. 나중으로 미뤄진 것." },
          { text: "confirmed", why: "confirmed는 '확정된'입니다. 날짜를 뒤로 미뤘으므로 postponed입니다." },
        ],
        answer: 1,
        feedback: fb("postpone ↔ cancel.", "It has been postponed until next month.", "put off = postpone.", "The game was put off.", "경기가 연기됐다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:was-going-to"], instruction: "Combine with 'was going to … but'.", source: "He planned to take a taxi. There weren't any.",
        answers: ["He was going to take a taxi, but there weren't any", "He was going to take a taxi but there weren't any", "He was going to take a taxi, but there were none"],
        feedback: fb("was going to + 원형, but + 이유.", "He was going to take a taxi, but there weren't any.", "계획이 실현되지 않음.", "She was going to drive, but the roads were icy.", "그녀는 운전하려 했지만 길이 얼어 있었다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:dates-times-stress"],
        audio: "The deadline is the fifteenth of March.", options: ["15 March", "50 March", "5 March"], answers: ["15 March"],
        feedback: fb("fifTEENTH = 15일.", "the fifTEENTH of MARCH", "-teenth에 강세.", "The meeting is on the sixteenth.", "회의는 16일이다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CONF, question: "When is the panel discussion now?",
        options: [
          { text: "Wednesday morning", why: "원래 수요일이었지만 연기됐습니다." },
          { text: "Thursday at 10 a.m.", why: "정답: 'The panel discussion takes place at 10 a.m.' (Thursday)." },
          { text: "Tuesday afternoon", why: "화요일 오후는 그룹 작업입니다." },
        ],
        answer: 1,
        feedback: fb("takes place = 열리다 (일정표의 현재단순형).", "Thursday 16: The panel discussion takes place at 10 a.m.", "take place = 개최되다.", "The festival takes place in May.", "축제는 5월에 열린다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:dates-times-stress", "speaking"],
        target: "I'm meeting the client on the thirteenth at half past two.",
        feedback: fb("thirTEENTH와 숫자 강세.", "i'm MEETing the CLIent on the thirTEENTH at HALF past TWO", "th[θ]를 분명히.", "Let's meet on the fourteenth at ten.", "14일 10시에 만나요."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:was-going-to", "vocab:jet-lag"], source: "어젯밤 일찍 자려고 했는데 시차 때문에 잠을 못 잤어.",
        answers: ["I was going to go to bed early last night, but I couldn't sleep because of jet lag", "I was going to sleep early last night, but I couldn't sleep because of jet lag", "I was going to go to bed early last night, but I couldn't sleep because of the jet lag", "I was going to go to bed early last night but I couldn't sleep because of jet lag", "Last night I was going to go to bed early, but I couldn't sleep because of jet lag", "I was going to go to bed early last night, but jet lag kept me awake"],
        feedback: fb("was going to + but + because of 명사.", "I was going to go to bed early, but I couldn't sleep because of jet lag.", "because of + 명사.", "I couldn't sleep because of the noise.", "소음 때문에 잠을 못 잤다."),
      },
    ],
  },
];
