import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u9";

const DAY =
  "A day in the life of a night-shift nurse\nMy name is Yuna, and I'm a nurse at a big hospital in Daejeon. I usually work nights, so my day starts when most people are going home. I get to the hospital at 9 p.m. and talk to the day nurses about each patient. Then I check medicine, answer the phone and help patients who can't sleep.\nThe job is hard. I often don't have time for a proper meal, and I'm always tired on my days off. But I love my colleagues, and I really like helping people. The salary is good, and I get extra money for working at night.\nThis month is different, though. Our hospital is opening a new children's ward, so I'm working day shifts and I'm training three new nurses. I'm enjoying it, but I miss the quiet nights!";

export const a2Unit9: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Jobs and workplaces", titleKo: "직업과 일터 어휘",
    objective: "직업 이름(nurse, lawyer, chef, accountant)과 일터(factory, office)를 a / an, work in / at / as와 함께 익힙니다.",
    vocabIds: ["nurse", "lawyer", "chef", "accountant", "factory", "office"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "fill", tags: ["vocab:accountant"], sentence: "My mother is ___ accountant.",
        answers: ["an"], traps: { a: "accountant는 모음 소리로 시작해서 an입니다.", the: "직업을 말할 때는 a / an을 씁니다." },
        feedback: fb("직업 앞에는 a / an을 씁니다. 모음 소리 앞은 an.", "She is an accountant. / He is a lawyer.", "a / an을 빠뜨리는 것이 한국어 화자의 가장 흔한 실수입니다.", "He's an engineer.", "그는 엔지니어다."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:chef"], prompt: "Who works in a restaurant kitchen and plans the menu?",
        options: [
          { text: "a lawyer", why: "변호사는 법률 일을 합니다." },
          { text: "a chef", why: "정답. 식당 주방의 전문 요리사입니다." },
          { text: "a nurse", why: "간호사는 병원에서 일합니다." },
        ],
        answer: 1,
        feedback: fb("chef는 식당 주방에서 요리하고 메뉴를 정하는 전문 요리사입니다.", "chef /ʃef/ [셰프]", "head chef = 주방장.", "The chef made a special dessert.", "셰프가 특별한 디저트를 만들었다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:factory"], sentence: "He works ___ a factory that makes cars.",
        answers: ["in", "at"], traps: { on: "work on은 '(프로젝트를) 작업하다'입니다. 장소는 in / at.", for: "work for 뒤에는 회사 이름이 옵니다." },
        feedback: fb("일하는 장소 앞에는 in이나 at을 씁니다.", "work in / at a factory, work for + 회사", "work as + 직업: work as a nurse.", "She works for Samsung.", "그녀는 삼성에서 일한다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:lawyer"], sentence: "She is lawyer in Seoul.",
        answers: ["She is a lawyer in Seoul", "She's a lawyer in Seoul"],
        feedback: fb("직업 앞에 a를 빠뜨리지 마세요.", "She is a lawyer.", "복수일 때만 관사 없이: They are lawyers.", "My cousin is a lawyer.", "사촌은 변호사다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:office"], prompt: "Which phrase means 'not at your desk / away from work'?",
        options: [
          { text: "out of the office", why: "정답. 부재중 자동 응답에 자주 쓰입니다." },
          { text: "in the office", why: "사무실에 있다는 반대 뜻입니다." },
          { text: "office hours", why: "근무 시간(업무 시간)이라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("out of the office = 자리에 없음, 부재중.", "I'm out of the office until Monday.", "이메일 자동 응답을 out-of-office reply라고 합니다.", "She's in the office until 6.", "그녀는 6시까지 사무실에 있다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:nurse"], ko: "그녀는 어린이 병원에서 간호사로 일한다.",
        words: ["She", "works", "as", "a", "nurse", "in", "a", "children's", "hospital"], answers: ["She works as a nurse in a children's hospital"],
        feedback: fb("work as + 직업 = ~로 일하다.", "work as a + 직업", "work as 뒤에도 a / an을 씁니다.", "I work as a tour guide.", "나는 여행 가이드로 일한다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:office"], source: "저는 회사원이에요. 시청 근처 사무실에서 일해요.",
        answers: ["I'm an office worker. I work in an office near City Hall", "I am an office worker. I work in an office near City Hall", "I'm an office worker. I work at an office near City Hall", "I'm an office worker and I work in an office near City Hall", "I'm an office worker I work in an office near City Hall"],
        feedback: fb("'회사원'은 office worker, 사무실은 work in an office입니다.", "I'm an office worker.", "salaryman은 영어에서 거의 쓰지 않습니다.", "I work in an office in Pangyo.", "판교에 있는 사무실에서 일해요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Present simple vs continuous at work", titleKo: "현재시제 vs 현재진행형 (일)",
    objective: "직업과 평소 일과는 현재시제로, 지금이나 요즘 잠깐 하는 일은 현재진행형으로 구별해 말합니다.",
    grammarTopicId: "simple-vs-continuous",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:simple-vs-continuous"], prompt: "You meet someone at a party and want to know their job. What do you ask?",
        options: [
          { text: "What are you doing?", why: "'지금 뭐 하고 있어요?'라는 뜻입니다." },
          { text: "What do you do?", why: "정답. 직업을 묻는 질문입니다." },
          { text: "What did you do?", why: "과거에 한 일을 묻는 질문입니다." },
        ],
        answer: 1,
        feedback: fb("직업은 현재시제 What do you do?로 묻습니다.", "What do you do? → I'm a / an …", "What's your job?도 가능하지만 조금 직설적입니다.", "What does your brother do?", "형은 무슨 일 해?"),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:simple-vs-continuous"], sentence: "I usually work in the office, but this week I ___ from home.",
        answers: ["am working", "'m working"], traps: { work: "this week만의 일시적인 일은 현재진행형입니다.", worked: "this week는 지금 진행 중인 기간입니다." },
        feedback: fb("평소 일과는 현재시제, 이번 주만의 일은 현재진행형입니다.", "usually + 현재시제 / this week + 현재진행형", "시간 표현이 시제 선택의 힌트입니다.", "She usually drives, but today she's taking the bus.", "그녀는 보통 운전하는데 오늘은 버스를 탄다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:simple-vs-continuous"], sentence: "I am work in a bank.",
        answers: ["I work in a bank", "I'm working in a bank", "I am working in a bank"],
        feedback: fb("be동사와 일반동사 원형을 함께 쓰지 않습니다.", "I work in a bank. / I'm a bank clerk.", "직업은 현재시제가 기본입니다.", "I work in a hotel.", "나는 호텔에서 일한다."),
      },
      {
        id: `${U}-l2-e4`, type: "fill", tags: ["grammar:simple-vs-continuous"], sentence: "Sorry, Mr. Kim can't come to the phone. He ___ a client right now.",
        answers: ["is meeting", "'s meeting"], traps: { meets: "right now는 지금 이 순간이라 진행형입니다.", meeting: "be동사(is)가 필요합니다." },
        feedback: fb("right now 진행 중인 일은 is + -ing입니다.", "He is …ing right now.", "전화 응대에서 자주 쓰는 문장입니다.", "She's talking to a customer at the moment.", "그녀는 지금 고객과 통화 중입니다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:simple-vs-continuous"], instruction: "Change 'every day' to 'today' and change the verb.", source: "She takes the subway to work every day.",
        answers: ["She is taking the subway to work today", "She's taking the subway to work today", "Today she is taking the subway to work", "Today she's taking the subway to work"],
        feedback: fb("today만의 일로 바꾸면 현재진행형이 됩니다.", "every day → takes / today → is taking", "-e로 끝나는 동사는 e를 빼고 -ing: take → taking.", "He's working late today.", "그는 오늘 야근한다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:simple-vs-continuous"], ko: "요즘 어떤 프로젝트 하고 있어요?",
        words: ["What", "are", "you", "working", "on", "these", "days"], answers: ["What are you working on these days"],
        feedback: fb("요즘 진행 중인 일은 현재진행형으로 묻습니다.", "What are you working on?", "work on + 프로젝트 = ~을 작업하다.", "I'm working on a new website.", "새 웹사이트를 작업하고 있어요."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:simple-vs-continuous"], source: "그녀는 영어를 가르치는데, 지금은 휴가 중이야.",
        answers: ["She teaches English, but she's on vacation now", "She teaches English, but she is on vacation now", "She teaches English, but she's on holiday now", "She teaches English but she's on vacation at the moment", "She teaches English, but now she's on vacation", "She teaches English, but she's on vacation right now", "She teaches English but she is on holiday at the moment"],
        feedback: fb("직업(teaches)은 현재시제, 지금 상태는 be on vacation입니다.", "She teaches … but she's …", "on vacation(미국) = on holiday(영국).", "He's a chef, but he's not working today.", "그는 셰프인데 오늘은 일 안 해."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: stress in job words", titleKo: "발음: 직업 이름 강세",
    objective: "직업 이름의 강세 음절을 정확히 찾아 말하고, -ian / -eer 같은 끝말로 강세 위치를 예측합니다.",
    pronunciationId: "job-word-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:job-word-stress"], prompt: "Where is the stress in 'engineer'?",
        options: [
          { text: "EN-gi-neer", why: "외래어 [엔지니어] 습관입니다. 영어는 끝 음절에 강세가 옵니다." },
          { text: "en-GI-neer", why: "가운데 음절은 약하게 /dʒɪ/로 말합니다." },
          { text: "en-gi-NEER", why: "정답. -eer로 끝나는 단어는 끝 음절에 강세가 옵니다." },
        ],
        answer: 2,
        feedback: fb("-eer, -ee로 끝나는 단어는 끝 음절에 강세를 둡니다.", "engiNEER, voluNTEER, employEE", "강세 음절은 더 크고 길고 높게.", "She's a software engiNEER.", "그녀는 소프트웨어 엔지니어다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:job-word-stress"], prompt: "Where is the stress in 'manager'?",
        options: [
          { text: "MAN-a-ger", why: "정답. 첫 음절에 강세가 있습니다." },
          { text: "man-A-ger", why: "가운데 음절은 약한 /ɪ/입니다." },
          { text: "man-a-GER", why: "외래어처럼 끝을 강하게 말하면 알아듣기 어렵습니다." },
        ],
        answer: 0,
        feedback: fb("manager는 첫 음절 MAN에 강세가 있습니다.", "MANager /ˈmænɪdʒər/", "-er로 끝나는 직업은 대부분 앞쪽 강세입니다.", "Ask the MANager.", "매니저에게 물어보세요."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:job-word-stress"], prompt: "Which word has the stress on the 'TRI' syllable?",
        options: [
          { text: "electrician", why: "정답. elecTRIcian: -cian 바로 앞 음절에 강세." },
          { text: "accountant", why: "acCOUNTant입니다." },
          { text: "dentist", why: "dentist는 첫 음절 DEN에 강세가 있고 TRI 음절도 없습니다. elecTRIcian을 찾아야 합니다." },
        ],
        answer: 0,
        feedback: fb("-ian, -cian, -tion으로 끝나는 단어는 바로 앞 음절에 강세가 옵니다.", "elecTRIcian, muSIcian, poliTIcian", "끝말을 보고 강세를 예측할 수 있습니다.", "Call an elecTRIcian.", "전기 기사를 부르세요."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:job-word-stress", "listening"],
        audio: "My brother is a photographer.", options: ["photographer", "photograph"], answers: ["photographer"],
        feedback: fb("photograph는 PHOto-, photographer는 phoTOg-로 강세가 이동합니다.", "PHOtograph → phoTOgrapher", "-er이 붙으면 강세가 뒤로 이동합니다.", "She's a fashion phoTOgrapher.", "그녀는 패션 사진작가다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:job-word-stress", "speaking"],
        target: "I'm an accountant, and my wife is an engineer.",
        feedback: fb("acCOUNTant와 engiNEER의 강세 음절만 크게, 나머지는 약하게 말하세요.", "I'm an acCOUNTant, and my WIFE is an engiNEER.", "I'm_an_accountant는 [아이머너카운턴트]처럼 이어집니다.", "He's a teacher, and she's a lawyer.", "그는 교사이고 그녀는 변호사다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:job-word-stress", "speaking"],
        target: "She works as a receptionist at a hotel.",
        feedback: fb("reCEPtionist는 둘째 음절에 강세가 있고, works_as_a는 [워크서저]처럼 이어집니다.", "She WORKS as a reCEPtionist at a hoTEL.", "hotel도 끝 음절 hoTEL에 강세가 있습니다.", "He works as a waiter.", "그는 웨이터로 일한다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Describe your job", titleKo: "말하기: 내 일 소개하기",
    objective: "직업과 일터, 평소 하는 일(현재시제), 요즘 하는 일(현재진행형), 일에 대한 생각을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:simple-vs-continuous"],
        target: "So, what do you do?",
        feedback: fb("처음 만난 사람에게 직업을 묻는 가장 자연스러운 질문입니다.", "What do you do?", "끝을 내려 말합니다 ↘.", "What do you do for a living?", "생계를 위해 무슨 일을 하세요?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:simple-vs-continuous"],
        target: "So, what do you do?", promptKo: "직업을 I'm a / an …으로 말하고, 일하는 곳을 work in / at / for로 말하세요. (학생이라면 I'm a student. I study … at …)",
        requirements: [
          { pattern: "\\b(i'm an?|i am an?)\\b", label: "I'm a / an …" },
          { pattern: "\\b(work|study) (in|at|for|as)\\b", label: "work in / at / for (study at)" },
        ],
        feedback: fb("직업 + 일터를 함께 말하면 좋은 자기소개가 됩니다.", "I'm a / an … I work in / at / for …", "회사 이름 앞에는 for: I work for Naver.", "I'm a designer. I work for a small game company.", "디자이너예요. 작은 게임 회사에서 일해요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:simple-vs-continuous"],
        target: "What do you usually do at work?", promptKo: "평소 하는 일 두 가지를 현재시제로 말하세요. 예: I answer emails and I have meetings.",
        requirements: [
          { pattern: "\\b(i|we) (usually |often |always |sometimes )?(answer|write|check|have|make|help|talk|meet|teach|cook|design|sell|call|work|study|go|read|take)\\b", label: "현재시제 동사" },
          { pattern: "\\b(and|also|then)\\b", label: "두 가지 연결" },
        ],
        feedback: fb("평소 업무는 현재시제로, and로 두 가지를 이어 말합니다.", "I usually … and I …", "빈도부사(usually, often)를 넣으면 더 자연스럽습니다.", "I usually check emails and then I meet clients.", "보통 이메일을 확인하고 고객을 만나요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:simple-vs-continuous"],
        target: "Are you working on anything interesting at the moment?", promptKo: "요즘 하고 있는 일을 I'm …ing으로 말하세요.",
        requirements: [
          { pattern: "\\b(i'm|i am|we're|we are) \\w+ing\\b", label: "I'm …ing" },
        ],
        feedback: fb("요즘 진행 중인 일은 현재진행형으로 말합니다.", "At the moment, I'm …ing …", "these days, this month를 덧붙이세요.", "Yes, I'm planning a big event for next month.", "네, 다음 달 큰 행사를 준비하고 있어요."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:stative-verbs"],
        target: "Do you like your job?", promptKo: "like / love / don't like 등 상태 동사를 현재시제로 쓰고, because로 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(like|love|enjoy|hate|prefer)\\b", label: "like / love / enjoy …" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("like, love 같은 상태 동사는 진행형이 아니라 현재시제로 씁니다.", "I like my job because …", "I'm liking ✗ / I like ✓.", "I love my job because my colleagues are kind.", "동료들이 친절해서 내 일이 정말 좋아요."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:simple-vs-continuous"],
        audio: "I usually work in Seoul, but this month I'm working in Busan.",
        answers: ["I usually work in Seoul, but this month I'm working in Busan", "I usually work in Seoul but this month I'm working in Busan", "I usually work in Seoul, but this month I am working in Busan"],
        feedback: fb("usually + 현재시제와 this month + 현재진행형이 대비됩니다.", "usually work / this month I'm working", "but 앞뒤로 시제가 바뀌는 것을 들어 보세요.", "I usually work alone, but today I'm working with a team.", "보통 혼자 일하는데 오늘은 팀과 일해요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Office life", titleKo: "직장 생활 어휘",
    objective: "직장 생활 단어(colleague, manager, meeting, salary, overtime, customer)를 회사에서 쓰는 표현과 함께 익힙니다.",
    vocabIds: ["colleague", "manager", "meeting", "salary", "overtime", "customer"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:meeting"], sentence: "Sorry, she can't talk now. She's ___ a meeting.",
        answers: ["in"], traps: { at: "'회의 중'은 in a meeting이 가장 자연스럽습니다.", on: "on a meeting이라는 표현은 쓰지 않습니다." },
        feedback: fb("'회의 중이다'는 be in a meeting입니다.", "be in a meeting", "have a meeting = 회의가 있다.", "I'm in a meeting until 3.", "3시까지 회의 중이에요."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:colleague"], prompt: "A colleague is…",
        options: [
          { text: "a person you work with.", why: "정답. 같은 직장에서 일하는 동료입니다." },
          { text: "a person who buys from your shop.", why: "그것은 customer입니다." },
          { text: "your boss.", why: "상사는 manager / boss입니다." },
        ],
        answer: 0,
        feedback: fb("colleague는 같은 직장에서 함께 일하는 사람입니다.", "colleague = co-worker", "발음은 [칼리그], 첫 음절 강세.", "My colleagues gave me a birthday cake.", "동료들이 생일 케이크를 줬다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:overtime"], sentence: "I did night work yesterday until 11.",
        answers: ["I worked overtime yesterday until 11", "I worked late yesterday until 11", "I worked overtime until 11 yesterday", "I worked late until 11 yesterday"],
        feedback: fb("'야근하다'는 work overtime 또는 work late입니다.", "work overtime / work late", "night work는 원래 밤 근무(교대)를 말합니다.", "I have to work late tonight.", "오늘 밤 야근해야 해."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:salary"], sentence: "The job has a high ___, but the hours are very long.",
        answers: ["salary"], traps: { money: "a high money는 쓰지 않습니다. 월급은 salary.", price: "price는 물건의 가격입니다." },
        feedback: fb("월급·연봉은 salary, 높고 낮음은 high / low입니다.", "a high / low salary", "wage는 시급·주급입니다.", "She earns a good salary.", "그녀는 월급을 많이 받는다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:customer"], prompt: "A woman comes into your shop and buys a coat. She is a ___.",
        options: [
          { text: "guest", why: "guest는 집이나 호텔, 행사에 초대된 손님입니다." },
          { text: "customer", why: "정답. 가게에서 물건을 사는 손님입니다." },
          { text: "colleague", why: "colleague는 직장 동료입니다." },
        ],
        answer: 1,
        feedback: fb("가게·식당의 손님은 customer입니다.", "customer (가게) / guest (초대·호텔) / client (전문 서비스)", "customer service = 고객 서비스.", "We have many regular customers.", "단골손님이 많아요."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:manager"], ko: "먼저 팀장님께 여쭤볼게요.",
        words: ["I'll", "ask", "my", "manager", "first"], answers: ["I'll ask my manager first"],
        feedback: fb("결정을 미룰 때 회사에서 자주 쓰는 문장입니다.", "I'll ask my manager first.", "I'll check with my manager.도 같은 뜻입니다.", "Let me check with my manager.", "팀장님께 확인해 볼게요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:colleague", "vocab:meeting"], source: "오늘 오후에 동료들과 회의가 있어.",
        answers: ["I have a meeting with my colleagues this afternoon", "I've got a meeting with my colleagues this afternoon", "This afternoon I have a meeting with my colleagues", "I have a meeting with my co-workers this afternoon", "I'm having a meeting with my colleagues this afternoon"],
        feedback: fb("'회의가 있다'는 have a meeting, '~와'는 with입니다.", "have a meeting with …", "this afternoon은 문장 끝에 두는 것이 자연스럽습니다.", "I have a meeting with a client tomorrow.", "내일 고객과 회의가 있다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Stative verbs", titleKo: "상태 동사",
    objective: "know, need, want, belong 같은 상태 동사는 진행형으로 쓰지 않고, think / have는 뜻에 따라 구별합니다.",
    grammarTopicId: "stative-verbs",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:stative-verbs"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I'm needing more time.", why: "need는 상태 동사라 진행형으로 쓰지 않습니다." },
          { text: "I need more time.", why: "정답." },
          { text: "I am need more time.", why: "be동사와 일반동사를 함께 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("need, want, know 같은 상태 동사는 지금 일이라도 현재시제입니다.", "I need … (I'm needing ✗)", "'지금'을 강조하려면 right now를 붙이세요.", "We need more staff right now.", "지금 인력이 더 필요해요."),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:stative-verbs"], sentence: "Are you understanding the new system?",
        answers: ["Do you understand the new system?", "Do you understand the new system"],
        feedback: fb("understand는 상태 동사라 Do you understand?로 묻습니다.", "Do you understand …?", "대답: Yes, I do. / Not really.", "Do you know the password?", "비밀번호 알아요?"),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:stative-verbs"], sentence: "I ___ about changing jobs. What do you think?",
        answers: ["am thinking", "'m thinking"], traps: { think: "'고민 중'이라는 동작은 진행형입니다.", thinks: "주어 I에는 -s가 붙지 않고, 여기서는 진행형이 맞습니다." },
        feedback: fb("think가 '곰곰이 생각하는 중'이면 진행형이 가능합니다.", "I'm thinking about … (고민 중) / I think … (의견)", "뒤의 What do you think?는 의견을 묻는 현재시제입니다.", "I'm thinking about my answer.", "대답을 생각 중이야."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:stative-verbs"], prompt: "Which sentence is correct?",
        options: [
          { text: "I'm having two monitors at work.", why: "'가지고 있다'는 소유라서 진행형이 어색합니다." },
          { text: "We're having lunch with a client.", why: "정답. have lunch는 '먹다'라는 동작이라 진행형이 가능합니다." },
          { text: "This bag is belonging to me.", why: "belong은 상태 동사입니다: This bag belongs to me." },
        ],
        answer: 1,
        feedback: fb("소유의 have는 상태, have lunch / a meeting은 동작입니다.", "I have a car. / I'm having lunch.", "have 뒤 단어를 보면 상태인지 동작인지 알 수 있습니다.", "We're having a meeting now.", "지금 회의 중이에요."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:stative-verbs"], instruction: "Make it more polite with 'I'd like'.", source: "I want to ask a question.",
        answers: ["I'd like to ask a question", "I would like to ask a question"],
        feedback: fb("want를 정중하게 바꾸면 I'd like to입니다.", "I want to → I'd like to", "업무 영어에서 I'm wanting ✗, I'd like ✓.", "I'd like to make an appointment.", "예약하고 싶습니다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:stative-verbs"], ko: "이 노트북은 회사 소유예요.",
        words: ["This", "laptop", "belongs", "to", "the", "company"], answers: ["This laptop belongs to the company"],
        feedback: fb("belong to = ~의 소유이다. 상태 동사라 현재시제입니다.", "belong to + 주인", "3인칭 단수라 belongs.", "Who does this phone belong to?", "이 휴대폰 누구 거예요?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:stative-verbs"], source: "나는 그의 이름을 기억 못 해.",
        answers: ["I don't remember his name", "I do not remember his name", "I can't remember his name", "I cannot remember his name"],
        feedback: fb("remember는 상태 동사라 현재시제 부정 don't remember입니다.", "I don't remember …", "I'm not remembering ✗.", "I don't know her number.", "그녀 번호 몰라."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a day in the life", titleKo: "읽기: 야간 간호사의 하루",
    objective: "야간 근무 간호사의 글을 읽고 평소 일과(현재시제)와 이번 달의 변화(현재진행형)를 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: DAY, question: "When does Yuna usually start work?",
        options: [
          { text: "At 9 a.m.", why: "a.m.이 아니라 p.m.입니다." },
          { text: "At 9 p.m.", why: "정답: 'I get to the hospital at 9 p.m.'" },
          { text: "At midnight", why: "자정은 나오지 않습니다. 평소 일정을 말하는 I get to the hospital at 9 p.m.이 답입니다." },
        ],
        answer: 1,
        feedback: fb("평소 일과는 현재시제로 쓰여 있습니다: I usually work nights … I get to the hospital at 9 p.m.", "usually + 현재시제", "a.m. = 오전, p.m. = 오후·밤.", "I start work at 8 a.m.", "나는 오전 8시에 일을 시작한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: DAY, question: "What is difficult about Yuna's job?",
        options: [
          { text: "She doesn't like her colleagues.", why: "'I love my colleagues'라고 했습니다." },
          { text: "She often can't eat a proper meal and is tired.", why: "정답: 'I often don't have time for a proper meal, and I'm always tired on my days off.'" },
          { text: "The salary is low.", why: "'The salary is good'라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("The job is hard. 뒤에 힘든 점이 나옵니다.", "The job is hard. I often don't …", "글의 단점과 장점을 구분해 읽으세요.", "The job is hard, but I love it.", "일은 힘들지만 좋아요."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:simple-vs-continuous"], passage: DAY, question: "What is Yuna doing this month?",
        options: [
          { text: "Working nights as usual", why: "'This month is different'라고 했습니다." },
          { text: "Working day shifts and training new nurses", why: "정답: 'I'm working day shifts and I'm training three new nurses.'" },
          { text: "Taking a holiday", why: "휴가 이야기는 없습니다. This month 뒤의 working day shifts와 training을 보세요." },
        ],
        answer: 1,
        feedback: fb("이번 달만의 일시적인 일은 현재진행형으로 쓰여 있습니다.", "This month … I'm working … I'm training …", "This month is different가 변화의 신호입니다.", "This week I'm working from home.", "이번 주는 재택근무 중이야."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: DAY, question: "Why is the hospital busy this month?",
        options: [
          { text: "It is opening a new children's ward.", why: "정답: 'Our hospital is opening a new children's ward.'" },
          { text: "Many nurses are sick.", why: "간호사들이 아프다는 말은 없습니다. 새 어린이 병동을 여는 것이 이유입니다." },
          { text: "It is closing.", why: "새 병동을 여는 중입니다." },
        ],
        answer: 0,
        feedback: fb("so 앞이 이유, 뒤가 결과입니다.", "… is opening …, so I'm working …", "ward = 병동.", "The company is moving, so we're packing.", "회사가 이사 중이라 짐을 싸고 있다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:stative-verbs"], passage: DAY, question: "Which sentence from the text uses a stative verb?",
        options: [
          { text: "I'm training three new nurses.", why: "train은 동작 동사입니다." },
          { text: "I really like helping people.", why: "정답. like는 상태 동사라 현재시제로 썼습니다." },
          { text: "I check medicine.", why: "check는 동작 동사입니다." },
        ],
        answer: 1,
        feedback: fb("like, love, miss 같은 감정 동사는 상태 동사입니다.", "I like … / I love … / I miss …", "miss(그리워하다)도 상태 동사입니다: I miss the quiet nights.", "I miss my old job.", "예전 직장이 그리워."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:stative-verbs"], source: "I'm enjoying it, but I miss the quiet nights!",
        answers: ["즐겁긴 하지만 조용한 밤이 그리워요", "재미있지만 조용한 밤이 그리워요", "즐기고 있지만 조용한 밤이 그리워요", "좋긴 하지만 조용한 밤이 그리워요", "즐겁지만 조용한 밤이 그리워"],
        feedback: fb("I'm enjoying it은 '요즘 즐기고 있다', I miss는 '그리워하다'입니다.", "I'm enjoying … / I miss …", "enjoy는 동작처럼 진행형으로 쓸 수 있습니다.", "I'm enjoying the course.", "그 수업 재미있게 듣고 있어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a job interview", titleKo: "듣기: 면접",
    objective: "면접 질문과 지원자의 대답을 듣고 현재 직업, 평소 업무, 지금 하는 일을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening"],
        audio: "Can you tell me about your current job?",
        answers: ["Can you tell me about your current job?", "Can you tell me about your current job"],
        feedback: fb("current = 현재의. 면접의 첫 질문으로 아주 흔합니다.", "Tell me about your current job.", "대답은 현재시제로 시작하세요.", "Tell me about yourself.", "자기소개 해 주세요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:customer"],
        audio: "I work for an online shop. I answer customer emails and help people with their orders.", options: ["She works in a factory.", "She works in customer service.", "She is a chef."], answers: ["She works in customer service."],
        feedback: fb("고객 이메일에 답하고 주문을 돕는 일은 customer service입니다.", "answer customer emails = customer service", "일의 내용을 듣고 직업을 추론하세요.", "I work in customer service.", "고객 서비스 부서에서 일해요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:simple-vs-continuous"],
        audio: "At the moment, I'm learning web design in the evenings.", options: ["She designs websites at work every day.", "She is studying web design these days.", "She finished a web design course last year."], answers: ["She is studying web design these days."],
        feedback: fb("At the moment + 현재진행형 = 요즘 하고 있는 일입니다.", "At the moment, I'm learning …", "직업과 요즘 배우는 것을 구별해 들으세요.", "I'm taking an English class these days.", "요즘 영어 수업을 듣고 있어요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:stative-verbs"],
        audio: "I like working with people, and I want a new challenge.",
        answers: ["I like working with people, and I want a new challenge", "I like working with people and I want a new challenge"],
        feedback: fb("like, want는 상태 동사라 현재시제로 말합니다.", "I like …ing / I want …", "a new challenge = 새로운 도전.", "I want to learn new skills.", "새로운 기술을 배우고 싶어요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:overtime"],
        audio: "Do you mind working overtime sometimes? Yes, that's fine. I sometimes work late now too.", options: ["She refuses to work late.", "She is OK with working overtime.", "She never works late."], answers: ["She is OK with working overtime."],
        feedback: fb("Do you mind …?에 that's fine은 '괜찮다'는 뜻입니다.", "Do you mind …ing? → That's fine.", "Do you mind?에 No, not at all.도 '괜찮다'는 뜻입니다.", "I don't mind working weekends.", "주말 근무도 괜찮아요."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:simple-vs-continuous"],
        target: "Why do you want this job?", promptKo: "면접관에게 I want / I'd like와 because로 지원 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(i want|i'd like|i would like|i'm interested|i am interested|i like|i love)\\b", label: "I want / I'd like / I'm interested" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("지원 이유는 상태 동사(want, like)를 현재시제로 쓰고 because로 이유를 붙입니다.", "I want this job because …", "I'm wanting ✗.", "I'd like this job because I love working with customers.", "고객과 일하는 걸 좋아해서 이 일을 하고 싶어요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a short profile", titleKo: "쓰기: 짧은 이력 소개",
    objective: "링크드인 같은 프로필에 쓸 짧은 자기소개를 현재시제(직업·업무)와 현재진행형(요즘 하는 일)으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence is best for the start of a work profile?",
        options: [
          { text: "I am work hard person.", why: "문법이 틀렸고 정보가 없습니다." },
          { text: "I'm a marketing manager with five years of experience in the game industry.", why: "정답. 직업, 경력, 분야를 한 문장에 담았습니다." },
          { text: "Hello, nice to meet you!", why: "프로필 첫 문장으로는 정보가 없습니다." },
        ],
        answer: 1,
        feedback: fb("프로필 첫 문장은 직업 + 경력 + 분야를 담습니다.", "I'm a / an … with … years of experience in …", "with + 경력은 아주 유용한 틀입니다.", "I'm a nurse with ten years of experience.", "10년 경력의 간호사입니다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:simple-vs-continuous"], sentence: "Currently I learn Python in the evenings.",
        answers: ["Currently I'm learning Python in the evenings", "Currently, I'm learning Python in the evenings", "Currently I am learning Python in the evenings", "I'm currently learning Python in the evenings"],
        feedback: fb("currently(현재, 요즘)는 진행 중인 일이라 현재진행형과 씁니다.", "Currently, I'm …ing.", "currently = at the moment.", "I'm currently looking for a new job.", "현재 새 일자리를 찾고 있어요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:simple-vs-continuous", "grammar:stative-verbs"],
        prompt: "Write a short work profile (5–7 sentences) about yourself or a job you want.",
        promptKo: "나(또는 갖고 싶은 직업)에 대한 짧은 프로필을 5~7문장으로 쓰세요. 직업과 일터, 평소 업무(현재시제), 요즘 하는 일(현재진행형), 좋아하는 점(like / enjoy)을 넣으세요.",
        minWords: 50,
        requirements: [
          { pattern: "\\b(i'm an?|i am an?)\\b", label: "I'm a / an …" },
          { pattern: "\\b(work|study) (in|at|for|as)\\b", label: "work in / at / for" },
          { pattern: "\\b(i'm|i am) \\w+ing\\b", label: "현재진행형 (I'm …ing)" },
          { pattern: "\\b(like|love|enjoy)\\b", label: "like / love / enjoy" },
        ],
        sample: "I'm a graphic designer with four years of experience. I work for a small game company in Pangyo. I usually design characters and make posters for our new games. I also have meetings with the marketing team every Monday. At the moment, I'm working on a new mobile game, and I'm learning 3D design in the evenings. I really enjoy my job because every day is different.",
        feedback: fb("직업 → 평소 업무(현재시제) → 요즘 하는 일(현재진행형) → 좋아하는 점 순서로 쓰면 깔끔한 프로필이 됩니다.", "I'm a … I work … I usually … At the moment, I'm …ing … I enjoy …", "숫자(four years)를 넣으면 신뢰감이 생깁니다.", "I enjoy my job because I learn something new every day.", "매일 새로운 걸 배워서 일이 즐거워요."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 9 exam", titleKo: "9단원 시험",
    objective: "A2 9단원의 직업·직장 어휘, 현재시제 vs 현재진행형, 상태 동사, 직업 이름 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:simple-vs-continuous"], sentence: "What ___ your sister do? She's a chef.",
        answers: ["does"], traps: { is: "직업은 현재시제 What does … do?로 묻습니다.", do: "주어 your sister는 3인칭 단수라 does." },
        feedback: fb("3인칭 단수의 직업 질문은 What does he / she do?입니다.", "What does … do?", "대답은 She's a / an …", "What does your father do?", "아버지는 무슨 일 하세요?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:simple-vs-continuous"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Look! The manager talks to a customer.", why: "Look!은 지금 이 순간이라 진행형이 필요합니다." },
          { text: "Look! The manager is talking to a customer.", why: "정답." },
          { text: "Look! The manager talking to a customer.", why: "be동사(is)가 빠졌습니다." },
        ],
        answer: 1,
        feedback: fb("Look!, Listen!, right now는 지금 진행 중인 일의 신호입니다.", "Look! … is …ing.", "be + -ing 두 조각이 모두 필요합니다.", "Listen! Someone is knocking.", "들어 봐! 누가 노크하고 있어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:stative-verbs"], sentence: "I'm knowing the answer.",
        answers: ["I know the answer"],
        feedback: fb("know는 상태 동사라 진행형으로 쓰지 않습니다.", "I know …", "understand, remember도 같습니다.", "I know what you mean.", "무슨 말인지 알아."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:customer"], sentence: "She works in ___ service and answers phone calls all day.",
        answers: ["customer"], traps: { client: "고정 표현은 customer service입니다.", guest: "고정 표현은 customer service입니다." },
        feedback: fb("고객 서비스는 customer service입니다.", "customer service", "고객센터 = customer service center.", "Call customer service for help.", "도움이 필요하면 고객센터에 전화하세요."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["pron:job-word-stress"], prompt: "Which word is stressed on the LAST syllable?",
        options: [
          { text: "manager", why: "MANager, 첫 음절입니다." },
          { text: "engineer", why: "정답. engiNEER." },
          { text: "lawyer", why: "LAWyer, 첫 음절입니다." },
        ],
        answer: 1,
        feedback: fb("-eer로 끝나는 단어는 끝 음절에 강세가 옵니다.", "engiNEER / MANager / LAWyer", "외래어 습관과 다를 수 있으니 강세를 따로 외우세요.", "My dad is an engiNEER.", "아빠는 엔지니어다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:simple-vs-continuous"], instruction: "Change 'usually' to 'this week' and change the verb.", source: "I usually work nine to six.",
        answers: ["This week I'm working nine to six", "This week I am working nine to six", "This week, I'm working nine to six", "I'm working nine to six this week"],
        feedback: fb("this week만의 일시적인 일은 현재진행형입니다.", "usually work → this week I'm working", "nine to six = 9시부터 6시까지.", "This week I'm working nights.", "이번 주는 야간 근무야."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "vocab:meeting"],
        audio: "I'm sorry, she's in a meeting at the moment.",
        answers: ["I'm sorry, she's in a meeting at the moment", "I'm sorry she's in a meeting at the moment", "I am sorry, she is in a meeting at the moment"],
        feedback: fb("in a meeting = 회의 중, at the moment = 지금.", "She's in a meeting at the moment.", "전화 응대의 기본 문장입니다.", "He's in a meeting until 4.", "그는 4시까지 회의 중입니다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: DAY, question: "What does Yuna get for working at night?",
        options: [
          { text: "Extra money", why: "정답: 'I get extra money for working at night.'" },
          { text: "Free meals", why: "오히려 식사할 시간이 없다고 했습니다." },
          { text: "More days off", why: "쉬는 날에는 피곤하다고만 했습니다. 밤에 일해서 받는 것은 extra money입니다." },
        ],
        answer: 0,
        feedback: fb("get + 명사 + for …ing = ~한 대가로 …을 받다.", "I get extra money for working at night.", "for 뒤에는 -ing가 옵니다.", "You get a bonus for working weekends.", "주말 근무를 하면 보너스를 받는다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:job-word-stress", "speaking"],
        target: "My colleague is an electrician, and her husband is a musician.",
        feedback: fb("COLleague, elecTRIcian, muSIcian의 강세 음절을 크게 말하세요.", "my COLleague is an elecTRIcian … a muSIcian", "-cian 앞 음절에 강세가 옵니다.", "He's a photographer.", "그는 사진작가다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:simple-vs-continuous", "vocab:overtime"], source: "그는 보통 6시에 퇴근하는데, 이번 주는 야근하고 있어.",
        answers: ["He usually leaves work at six, but this week he's working overtime", "He usually leaves work at 6, but this week he's working late", "He usually leaves work at six, but this week he's working late", "He usually finishes work at six, but this week he's working overtime", "He usually leaves work at 6, but this week he is working overtime", "He usually finishes work at 6, but he's working late this week", "He usually leaves work at six but he's working overtime this week"],
        feedback: fb("평소(usually + leaves)와 이번 주(this week + is working)를 대비합니다.", "usually + 현재시제, but this week + 현재진행형", "퇴근하다 = leave work / finish work.", "I usually finish at 5, but today I'm working late.", "보통 5시에 끝나는데 오늘은 야근이야."),
      },
    ],
  },
];
