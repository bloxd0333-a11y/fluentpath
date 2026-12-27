import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u6";

const DORM =
  "Hanbit Hall: rules for residents\nWelcome to Hanbit Hall! Please read these rules carefully.\n1. Quiet hours are from 11 p.m. to 7 a.m. You mustn't play loud music during these hours.\n2. Visitors are allowed between 10 a.m. and 9 p.m. They have to sign in at the front desk. Visitors must not stay overnight.\n3. Smoking is not allowed anywhere in the building, including the balconies.\n4. You don't have to clean the bathrooms. Our staff clean them every morning. However, you have to keep your own room tidy.\n5. The kitchen closes at midnight. You must wash your dishes after you cook.\n6. If you are going to be away for more than three nights, you have to tell the office.\nResidents who break these rules may have to leave the hall.";

export const a2Unit6: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Rules and signs", titleKo: "규칙과 표지판",
    objective: "규칙과 표지판을 읽고 말할 때 쓰는 단어(rule, sign, allowed, fine, smoke, parking)를 익힙니다.",
    vocabIds: ["rule", "sign", "allowed", "fine-penalty", "smoke", "parking"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:sign"], prompt: "A sign shows a cigarette with a red line through it. What does it mean?",
        options: [
          { text: "No smoking", why: "정답. 담배에 빨간 줄은 흡연 금지입니다." },
          { text: "Smoking area", why: "흡연 구역 표지는 빨간 줄이 없습니다." },
          { text: "No smoke", why: "표지판 표현은 No + -ing: No smoking입니다." },
        ],
        answer: 0,
        feedback: fb("금지 표지판은 No + -ing 형태가 많습니다: No smoking, No parking.", "No + -ing", "The sign says 'No smoking'.처럼 says로 내용을 전합니다.", "The sign says 'No swimming'.", "표지판에 '수영 금지'라고 쓰여 있다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:allowed"], sentence: "Dogs are not ___ in this restaurant.",
        answers: ["allowed"], traps: { allow: "be 동사 뒤에는 allowed(허용된)를 씁니다.", permission: "permission은 명사입니다." },
        feedback: fb("'~이 허용되지 않는다'는 be not allowed입니다.", "be (not) allowed (to + 동사)", "Are we allowed to …?로 허락 여부를 물을 수 있습니다.", "Phones are not allowed in the exam room.", "시험장에 휴대폰은 반입 금지다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:rule"], prompt: "He didn't follow the rules. He ___ the rules.",
        options: [
          { text: "broke", why: "정답. 규칙을 어기다 = break the rules." },
          { text: "missed", why: "miss는 기회·버스를 놓칠 때 씁니다." },
          { text: "lost", why: "lose는 물건을 잃어버릴 때 씁니다." },
        ],
        answer: 0,
        feedback: fb("규칙을 지키다는 follow, 어기다는 break입니다.", "follow / break the rules", "It's against the rules.(규칙 위반이야)도 자주 씁니다.", "Don't break the rules.", "규칙을 어기지 마."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:fine-penalty"], sentence: "I parked in the wrong place and got a ___.",
        answers: ["fine", "parking fine", "ticket", "parking ticket"], traps: { penalty: "penalty도 벌칙이지만 주차 위반에는 fine / ticket이 자연스럽습니다.", fee: "fee는 서비스 요금입니다." },
        feedback: fb("규칙을 어겨서 내는 돈은 fine입니다.", "get / pay a fine", "I'm fine.의 fine과 뜻을 구별하세요.", "He had to pay a 50,000 won fine.", "그는 5만 원 벌금을 내야 했다."),
      },
      {
        id: `${U}-l1-e5`, type: "correct", tags: ["vocab:parking"], sentence: "Is there a parking near here?",
        answers: ["Is there a parking lot near here?", "Is there a car park near here?", "Is there parking near here?", "Is there a parking lot near here"],
        feedback: fb("parking은 '주차'라는 셀 수 없는 명사입니다. 주차장은 a parking lot / a car park입니다.", "parking lot (미) / car park (영)", "Is there parking?(주차 가능해요?)은 a 없이 씁니다.", "The parking lot is full.", "주차장이 꽉 찼다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:allowed"], ko: "여기서 사진 찍어도 돼요?",
        words: ["Are", "we", "allowed", "to", "take", "photos", "here"], answers: ["Are we allowed to take photos here"],
        feedback: fb("허락 여부는 Are we allowed to + 동사원형?으로 묻습니다.", "Are we allowed to …?", "더 간단히 Can I take photos here?도 가능합니다.", "Am I allowed to park here?", "여기 주차해도 되나요?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:smoke"], source: "건물 안에서는 담배를 피우면 안 돼요.",
        answers: ["You can't smoke in the building", "You mustn't smoke in the building", "Smoking is not allowed in the building", "You can't smoke inside the building", "You are not allowed to smoke in the building", "You aren't allowed to smoke in the building", "You must not smoke in the building"],
        feedback: fb("금지는 can't, mustn't, be not allowed to로 말할 수 있습니다.", "You can't / mustn't + 동사원형", "Smoking is not allowed.처럼 -ing 주어로도 씁니다.", "You can't eat in the library.", "도서관에서는 음식을 먹으면 안 돼."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "have to / don't have to", titleKo: "have to와 don't have to",
    objective: "have to / has to로 의무를, don't have to로 '할 필요 없음'을 말하고, Do I have to …?로 묻습니다.",
    grammarTopicId: "have-to",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:have-to"], sentence: "My sister ___ to work on Saturdays.",
        answers: ["has"], traps: { have: "주어가 3인칭 단수(My sister)라서 has to입니다.", must: "must 뒤에는 to가 오지 않습니다." },
        feedback: fb("have to는 일반동사처럼 3인칭 단수에서 has to가 됩니다.", "he / she / it + has to", "발음은 [해스터]입니다.", "He has to take the early bus.", "그는 첫차를 타야 한다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:have-to"], prompt: "\"You don't have to bring a gift.\" means…",
        options: [
          { text: "You must not bring a gift.", why: "don't have to는 금지가 아닙니다." },
          { text: "A gift isn't necessary, but you can bring one.", why: "정답. 할 필요가 없다는 뜻입니다." },
          { text: "You have to bring a gift.", why: "부정문이므로 반대입니다." },
        ],
        answer: 1,
        feedback: fb("don't have to = ~할 필요 없다(해도 되고 안 해도 됨).", "don't have to ≠ mustn't", "금지는 mustn't / can't입니다.", "You don't have to answer now.", "지금 대답 안 해도 돼."),
      },
      {
        id: `${U}-l2-e3`, type: "transform", tags: ["grammar:have-to"], instruction: "Make a question.", source: "We have to wear a tie.",
        answers: ["Do we have to wear a tie?", "Do we have to wear a tie"],
        feedback: fb("have to 의문문은 Do / Does를 앞에 둡니다.", "Do + 주어 + have to + 동사원형?", "Have we to …? ✗", "Does she have to work late?", "그녀는 늦게까지 일해야 해?"),
      },
      {
        id: `${U}-l2-e4`, type: "fill", tags: ["grammar:have-to"], sentence: "Yesterday I ___ to stay late at the office. (have)",
        answers: ["had"], traps: { must: "must에는 과거형이 없습니다. 과거 의무는 had to.", have: "Yesterday라서 과거형 had입니다." },
        feedback: fb("과거에 해야 했던 일은 had to + 동사원형입니다.", "had to = ~해야 했다", "부정 과거: didn't have to(~할 필요가 없었다).", "We had to walk home.", "우리는 집까지 걸어가야 했다."),
      },
      {
        id: `${U}-l2-e5`, type: "correct", tags: ["grammar:have-to"], sentence: "She doesn't has to come tomorrow.",
        answers: ["She doesn't have to come tomorrow", "She does not have to come tomorrow"],
        feedback: fb("doesn't 뒤에는 원형 have가 옵니다.", "doesn't have to", "does가 이미 3인칭 표시를 했으므로 has를 쓰지 않습니다.", "He doesn't have to pay.", "그는 돈을 안 내도 된다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:have-to"], ko: "몇 시까지 거기 가야 해?",
        words: ["What", "time", "do", "we", "have", "to", "be", "there"], answers: ["What time do we have to be there"],
        feedback: fb("의문사 + do + 주어 + have to + 동사원형 순서입니다.", "What time do we have to …?", "규칙과 일정을 확인할 때 자주 씁니다.", "How long do I have to wait?", "얼마나 기다려야 하나요?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:have-to"], source: "무료예요. 돈 안 내셔도 돼요.",
        answers: ["It's free. You don't have to pay", "It is free. You do not have to pay", "It's free. You don't need to pay", "It's free, you don't have to pay"],
        feedback: fb("'안 해도 된다'는 don't have to입니다.", "You don't have to pay.", "mustn't pay라고 하면 '돈을 내면 안 된다'가 됩니다.", "You don't have to book.", "예약 안 하셔도 돼요."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: have to", titleKo: "발음: have to",
    objective: "의무의 have to를 [해프터], has to를 [해스터]로 연결해 말하고, mustn't의 묵음 t를 알아듣습니다.",
    pronunciationId: "have-to-hafta",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:have-to-hafta"], prompt: "How does 'have to' usually sound in 'I have to go'?",
        options: [
          { text: "/ˈhæftə/ [해프터]", why: "정답. v가 뒤의 /t/ 때문에 무성음 /f/로 바뀝니다." },
          { text: "/hæv tuː/ [해브 투]", why: "또박또박 끊으면 '두 개를 가지다'처럼 들릴 수 있습니다." },
          { text: "/hɑːtə/ [하터]", why: "모음은 넓은 /æ/입니다." },
        ],
        answer: 0,
        feedback: fb("의무의 have to는 한 단어처럼 /ˈhæftə/로 말합니다.", "have to → /ˈhæftə/", "has to → /ˈhæstə/, had to → /ˈhætə/.", "I have to work.", "일해야 해."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:have-to-hafta", "listening"],
        audio: "I have to call my boss.", options: ["I have to call my boss.", "I have two calls for my boss."], answers: ["I have to call my boss."],
        feedback: fb("have to 뒤에 동사(call)가 오면 의무입니다. [해프터]처럼 들립니다.", "have to + 동사원형", "have two + 명사는 v가 유성음이고 two에 강세가 옵니다.", "I have two brothers.", "나는 형이 두 명 있다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:have-to-hafta", "listening"],
        audio: "She has to leave early today.", options: ["She has to leave", "She has two leaves"], answers: ["She has to leave"],
        feedback: fb("has to는 [해스터]로 s가 무성음입니다.", "has to /ˈhæstə/", "3인칭 주어 뒤에서 자주 듣는 소리입니다.", "He has to study.", "그는 공부해야 한다."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:have-to-hafta"], prompt: "How is 'mustn't' pronounced?",
        options: [
          { text: "/ˈmʌsənt/ [머선트]", why: "정답. 첫 번째 t는 소리 나지 않습니다." },
          { text: "/mʌst nɑːt/ [머스트 낫]", why: "두 단어로 나눠 말하지 않습니다." },
          { text: "/ˈmʌstɪnt/ [머스틴트]", why: "첫 t를 소리 내지 않습니다." },
        ],
        answer: 0,
        feedback: fb("mustn't는 /ˈmʌsənt/로 st의 t가 사라집니다.", "mustn't /ˈmʌsənt/", "listen, castle처럼 st 사이의 t가 약해지는 단어가 많습니다.", "You mustn't be late.", "늦으면 안 돼."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:have-to-hafta", "speaking"],
        target: "I have to finish this report today.",
        feedback: fb("I have to를 [아이해프터]로 이어 말하고 FIN-, re-PORT, to-DAY에 강세를 두세요.", "I have to FINish this rePORT toDAY", "have to는 약하게, 핵심 동사는 강하게.", "I have to catch the train.", "기차를 타야 해."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:have-to-hafta", "speaking"],
        target: "You don't have to wait for me.",
        feedback: fb("don't have to를 [돈해프터]로 이어 말하세요. t는 거의 들리지 않습니다.", "you DON'T have to WAIT for me", "부정을 분명히 하려고 DON'T에 강세를 둡니다.", "You don't have to come.", "안 와도 돼."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Explain the rules", titleKo: "말하기: 규칙 설명",
    objective: "학교·직장·집의 규칙을 have to, don't have to, can't로 설명하고, 규칙에 대한 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:have-to"],
        target: "At my school, we have to wear a uniform.",
        feedback: fb("장소(At my school)를 먼저 말하고 규칙을 have to로 설명합니다.", "At + 장소, we have to …", "규칙을 말할 때는 we나 you를 일반 주어로 씁니다.", "At my office, we have to wear ID cards.", "우리 사무실에서는 사원증을 착용해야 해."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:have-to"],
        target: "What do you have to do at work or school?", promptKo: "직장이나 학교에서 해야 하는 일을 have to로 말하세요.",
        requirements: [
          { pattern: "\\b(have to|has to)\\b", label: "have to" },
        ],
        feedback: fb("의무는 I have to / We have to + 동사원형으로 말합니다.", "I have to + 동사원형", "이유를 덧붙여 보세요: … because the meeting starts at nine.", "I have to answer a lot of emails.", "이메일에 많이 답해야 해."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:have-to"],
        target: "Is there anything you don't have to do?", promptKo: "하지 않아도 되는 일을 don't have to로 말하세요.",
        requirements: [
          { pattern: "\\b(don't|do not|doesn't|does not) have to\\b", label: "don't have to" },
        ],
        feedback: fb("필요 없는 일은 don't have to로 말합니다. 금지가 아닙니다.", "We don't have to …", "예: We don't have to wear a suit on Fridays.", "I don't have to work on weekends.", "주말엔 일 안 해도 돼."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:must-have-to"],
        target: "What can't you do in your office or classroom?", promptKo: "금지된 일을 can't 또는 mustn't로 말하세요.",
        requirements: [
          { pattern: "\\b(can't|cannot|mustn't|must not|not allowed)\\b", label: "금지 (can't / mustn't)" },
        ],
        feedback: fb("금지는 can't, mustn't, be not allowed to로 말합니다.", "We can't … / We mustn't …", "don't have to와 헷갈리지 마세요.", "We can't eat at our desks.", "자리에서 음식을 먹으면 안 돼."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:have-to"],
        target: "Did you have to wear a uniform at school?", promptKo: "Yes, I did / No, I didn't로 시작하고 한 문장을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i did|no,? i didn't|no,? i did not|yes,? we did|no,? we didn't)\\b", label: "Yes, I did / No, I didn't" },
        ],
        feedback: fb("Did you have to …? 질문에는 did로 짧게 답합니다.", "Did you have to …? → Yes, I did.", "과거 의무를 덧붙일 때 had to를 쓰세요.", "Yes, I did. We had to wear a jacket too.", "응, 재킷도 입어야 했어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:have-to"],
        audio: "We don't have to wear a suit, but we have to look neat.",
        answers: ["We don't have to wear a suit, but we have to look neat", "We do not have to wear a suit but we have to look neat"],
        feedback: fb("don't have to(필요 없음)와 have to(의무)가 but으로 대조됩니다.", "don't have to …, but have to …", "neat는 '단정한'이라는 뜻입니다.", "You don't have to run, but you have to hurry.", "뛸 필요는 없지만 서둘러야 해."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "School and work rules", titleKo: "학교와 직장 규칙",
    objective: "학교와 직장 규칙에 자주 나오는 단어(uniform, deadline, on time, attend, permission, absent)를 짝 표현과 함께 익힙니다.",
    vocabIds: ["uniform", "deadline", "on-time", "attend", "permission", "absent"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:deadline"], sentence: "We worked all night to ___ the deadline.",
        answers: ["meet"], traps: { keep: "마감을 지키다는 meet a deadline이 가장 자연스럽습니다.", miss: "밤새 일한 이유이므로 '놓치다'가 아니라 '맞추다'입니다." },
        feedback: fb("마감을 지키다는 meet, 놓치다는 miss입니다.", "meet / miss a deadline", "a tight deadline은 '빠듯한 마감'입니다.", "We missed the deadline by one day.", "하루 차이로 마감을 놓쳤다."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:attend"], sentence: "All students must attend to the ceremony.",
        answers: ["All students must attend the ceremony"],
        feedback: fb("attend는 전치사 없이 바로 목적어를 받습니다.", "attend + 행사/수업 (to ✗)", "go to는 to가 필요하지만 attend는 필요 없습니다.", "Did you attend the workshop?", "워크숍에 참석했어?"),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:uniform"], prompt: "Choose the correct article: \"She wears ___ uniform at work.\"",
        options: [
          { text: "a", why: "정답. uniform은 /j/ 자음 소리로 시작합니다." },
          { text: "an", why: "철자는 u지만 소리가 /juː/라 a를 씁니다." },
          { text: "(no article)", why: "셀 수 있는 단수 명사라 관사가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("a/an은 철자가 아니라 첫소리로 정합니다. uniform은 /j/로 시작해 a.", "a uniform, a university / an umbrella", "an hour는 h가 묵음이라 an입니다.", "He's a university student.", "그는 대학생이다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:absent"], sentence: "Minho was absent ___ school yesterday because he was sick.",
        answers: ["from"], traps: { in: "결석은 absent from입니다.", at: "absent at은 쓰지 않습니다." },
        feedback: fb("'~에 결석하다'는 absent from + 장소입니다.", "be absent from school / work", "반대말 present는 '출석한'입니다.", "She was absent from the meeting.", "그녀는 회의에 불참했다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:permission"], prompt: "Which sentence is correct?",
        options: [
          { text: "You need a permission to leave early.", why: "permission은 셀 수 없는 명사라 a를 붙이지 않습니다." },
          { text: "You need permission to leave early.", why: "정답." },
          { text: "You need permissions for leaving early.", why: "복수형으로 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("permission은 셀 수 없는 명사입니다.", "ask for / get / need permission", "Can I …? / May I …?로 허락을 구합니다.", "Did you get permission from your manager?", "팀장님께 허락 받았어?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:on-time"], ko: "수업에 제시간에 와야 해.",
        words: ["You", "have", "to", "be", "on", "time", "for", "class"], answers: ["You have to be on time for class"],
        feedback: fb("'제시간에'는 on time, 무엇에 맞춰서인지는 for + 명사로 말합니다.", "be on time for + 명사", "늦다는 be late for: I was late for class.", "Please be on time for the meeting.", "회의에 제시간에 와 주세요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:deadline"], source: "마감은 금요일이야.",
        answers: ["The deadline is Friday", "The deadline is on Friday", "The deadline is this Friday"],
        feedback: fb("마감 = deadline, 요일 앞에는 on(생략 가능).", "The deadline is (on) Friday.", "과제라면 It's due on Friday.도 자연스럽습니다.", "The report is due tomorrow.", "보고서는 내일까지야."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "must vs have to", titleKo: "must와 have to",
    objective: "must(말하는 사람의 판단·공식 규칙)와 have to(외부 의무)를 구별하고, mustn't(금지)와 don't have to(불필요)를 정확히 씁니다.",
    grammarTopicId: "must-have-to",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:must-have-to"], prompt: "You can come by bus or by taxi. Either is fine. You ___ take a taxi.",
        options: [
          { text: "mustn't", why: "택시를 타면 안 된다는 금지가 아닙니다." },
          { text: "don't have to", why: "정답. 택시를 탈 필요는 없다는 뜻입니다." },
          { text: "must", why: "둘 다 괜찮다고 했으므로 의무가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("선택의 여지가 있으면 don't have to, 금지면 mustn't입니다.", "don't have to = 필요 없음", "Either is fine.(둘 다 괜찮아)이 결정적인 단서입니다.", "You don't have to dress up.", "차려입지 않아도 돼."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:must-have-to"], prompt: "It's an exam. You ___ use your phone.",
        options: [
          { text: "mustn't", why: "정답. 시험 중 휴대폰 사용은 금지입니다." },
          { text: "don't have to", why: "'필요 없다'는 뜻이라 금지를 표현하지 못합니다." },
          { text: "have to", why: "시험 중에 휴대폰을 써야 하는 것이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("금지는 mustn't(또는 can't)입니다.", "mustn't = 하면 안 된다", "발음: [머선트].", "You mustn't talk during the test.", "시험 중에 말하면 안 돼."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:must-have-to"], sentence: "Passengers must to show their tickets.",
        answers: ["Passengers must show their tickets"],
        feedback: fb("must는 조동사라 뒤에 to 없이 동사원형이 옵니다.", "must + 동사원형", "공식 안내문은 must를 자주 씁니다.", "Visitors must sign in.", "방문객은 출입 기록을 해야 합니다."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:must-have-to"], instruction: "Change to the past.", source: "I must finish the report today.",
        answers: ["I had to finish the report yesterday", "I had to finish the report", "I had to finish the report that day"],
        feedback: fb("must에는 과거형이 없어서 과거 의무는 had to로 바꿉니다.", "must → had to (과거)", "must went ✗, musted ✗.", "We had to leave early.", "우리는 일찍 나가야 했다."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:must-have-to"], prompt: "Which sentence sounds like the SPEAKER's own strong feeling?",
        options: [
          { text: "I have to work on Saturday. My boss says so.", why: "상사가 정한 외부 의무입니다." },
          { text: "I must call Mom. It's her birthday!", why: "정답. 스스로 중요하다고 느끼는 의무입니다." },
          { text: "Employees have to wear ID cards.", why: "회사 규칙에 따른 의무입니다." },
        ],
        answer: 1,
        feedback: fb("must는 말하는 사람 스스로의 판단, have to는 외부 규칙·상황에 더 자주 씁니다.", "must = 내 판단 / have to = 외부 의무", "대화에서는 have to가 더 흔하게 쓰입니다.", "I must remember her name.", "그녀 이름을 꼭 기억해야지."),
      },
      {
        id: `${U}-l6-e6`, type: "fill", tags: ["grammar:must-have-to"], sentence: "Breakfast is included. You ___ pay extra for it.",
        answers: ["don't have to", "do not have to", "don't need to"], traps: { "mustn't": "추가 요금을 내면 안 된다는 금지가 아니라 낼 필요가 없다는 뜻입니다.", "must": "포함되어 있으니 낼 필요가 없습니다." },
        feedback: fb("포함(included)되어 있으면 돈을 낼 '필요가 없다'입니다.", "don't have to pay", "don't need to도 같은 뜻입니다.", "Parking is free. You don't have to pay.", "주차는 무료예요. 돈 안 내셔도 돼요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:must-have-to"], source: "여기 김치찌개 꼭 먹어 봐!",
        answers: ["You must try the kimchi stew here", "You must try the kimchi stew here!", "You have to try the kimchi stew here", "You must try the kimchi jjigae here"],
        feedback: fb("강한 추천에도 must(또는 have to)를 씁니다.", "You must try …!", "의무가 아니라 '꼭 해 봐'라는 열정적인 권유입니다.", "You must see that movie!", "그 영화 꼭 봐!"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: dormitory rules", titleKo: "읽기: 기숙사 규칙",
    objective: "기숙사 규칙을 읽고 의무·금지·불필요를 구별하며, 숫자와 시간 조건을 정확히 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:must-have-to"], passage: DORM, question: "What can't residents do at 11:30 p.m.?",
        options: [
          { text: "Play loud music", why: "정답: 밤 11시~오전 7시는 조용한 시간이라 큰 음악은 금지입니다." },
          { text: "Use the kitchen", why: "부엌은 자정에 닫으므로 11시 30분에는 쓸 수 있습니다." },
          { text: "Go to their room", why: "방에 가는 것은 금지가 아닙니다. mustn't가 붙은 play loud music을 찾으세요." },
        ],
        answer: 0,
        feedback: fb("시간 조건(from 11 p.m. to 7 a.m.)과 금지(mustn't)를 연결해야 합니다.", "mustn't = 금지", "숫자·시간 조건이 있는 문제는 범위를 꼭 확인하세요.", "You mustn't make noise after ten.", "10시 이후에는 시끄럽게 하면 안 됩니다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: DORM, question: "What do visitors have to do?",
        options: [
          { text: "Pay a fee", why: "돈을 낸다는 규칙은 없습니다. have to 뒤의 sign in at the front desk가 답입니다." },
          { text: "Sign in at the front desk", why: "정답: 'They have to sign in at the front desk.'" },
          { text: "Stay overnight", why: "오히려 밤새 머물면 안 됩니다." },
        ],
        answer: 1,
        feedback: fb("have to 뒤가 방문객의 의무입니다. sign in은 '출입 기록에 서명하다'입니다.", "have to sign in", "sign out은 나갈 때 서명하는 것입니다.", "Please sign in when you arrive.", "도착하면 서명해 주세요."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:have-to"], passage: DORM, question: "Why don't residents have to clean the bathrooms?",
        options: [
          { text: "Because the bathrooms are always clean.", why: "본문의 이유와 다릅니다." },
          { text: "Because the staff clean them every morning.", why: "정답: 'Our staff clean them every morning.'" },
          { text: "Because they are not allowed to.", why: "don't have to는 금지가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("don't have to(할 필요 없음)의 이유가 다음 문장에 나옵니다.", "don't have to … + 이유", "금지(not allowed)와 구별하세요.", "You don't have to cook. I'll do it.", "요리 안 해도 돼. 내가 할게."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: DORM, question: "Where is smoking allowed?",
        options: [
          { text: "On the balconies", why: "발코니를 포함해 건물 어디서도 안 됩니다." },
          { text: "In your own room", why: "anywhere in the building에 방도 포함됩니다." },
          { text: "Nowhere in the building", why: "정답: 'not allowed anywhere in the building, including the balconies.'" },
        ],
        answer: 2,
        feedback: fb("not … anywhere = 어디에서도 ~않다. including은 '~을 포함해서'입니다.", "not allowed anywhere", "including 뒤의 예외 같은 단어에 속지 마세요.", "You can't park anywhere on this street.", "이 길 어디에도 주차할 수 없다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: DORM, question: "When do residents have to tell the office?",
        options: [
          { text: "When they are away for more than three nights", why: "정답. 규칙 6번입니다." },
          { text: "Every time they go out", why: "외출할 때마다 알릴 필요는 없습니다. more than three nights 비울 때만 알립니다." },
          { text: "When they cook", why: "요리 후에는 설거지를 해야 합니다." },
        ],
        answer: 0,
        feedback: fb("If 조건(3박 넘게 비울 때)과 have to(알려야 함)를 연결합니다.", "If …, you have to …", "more than three nights는 4박 이상입니다.", "If you're sick, you have to call us.", "아프면 우리에게 전화해야 해요."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:have-to"], source: "You have to keep your own room tidy.",
        answers: ["자기 방은 깨끗하게 유지해야 한다", "자기 방은 직접 깔끔하게 유지해야 합니다", "자신의 방은 깔끔하게 유지해야 한다", "본인 방은 깨끗하게 정리해야 한다", "자기 방은 깔끔하게 유지해야 해"],
        feedback: fb("keep + 목적어 + 형용사는 '~를 ~한 상태로 유지하다'입니다.", "keep your room tidy", "your own은 '자기 자신의'를 강조합니다.", "Keep the door closed.", "문을 닫아 두세요."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a new job briefing", titleKo: "듣기: 신입 안내",
    objective: "새 직장 첫날 안내를 듣고 해야 할 일·하면 안 되는 일·안 해도 되는 일을 구별하며 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:have-to"],
        audio: "You have to be here by nine every morning.",
        answers: ["You have to be here by nine every morning", "You have to be here by 9 every morning"],
        feedback: fb("by nine은 '9시까지(늦어도)'입니다. have to는 [해프터]로 들립니다.", "by + 시간 = ~까지", "until(~까지 계속)과 구별하세요.", "Please finish it by Friday.", "금요일까지 끝내 주세요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:have-to"],
        audio: "You don't have to wear a suit. Most people wear jeans.", options: ["Suits are required.", "Suits are not necessary.", "Jeans are not allowed."], answers: ["Suits are not necessary."],
        feedback: fb("don't have to = 필요 없음. 청바지를 입는 사람이 많다는 문장이 근거입니다.", "don't have to wear = 안 입어도 됨", "required(필수인)와 necessary(필요한)를 함께 익혀 두세요.", "A tie isn't necessary.", "넥타이는 필요 없어요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:must-have-to"],
        audio: "You mustn't share your password with anyone.",
        answers: ["You mustn't share your password with anyone", "You must not share your password with anyone"],
        feedback: fb("mustn't는 [머선트]로 들리며 강한 금지입니다.", "mustn't + 동사원형", "보안 규칙은 must / mustn't로 자주 말합니다.", "You mustn't open this door.", "이 문을 열면 안 됩니다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "vocab:permission"],
        audio: "If you want to leave early, you have to ask your manager for permission.", options: ["Leave early whenever you want.", "Ask the manager first.", "You can never leave early."], answers: ["Ask the manager first."],
        feedback: fb("일찍 나가려면 매니저에게 허락을 받아야 합니다.", "ask (someone) for permission", "If 조건 뒤의 have to가 해야 할 일입니다.", "Ask your teacher for permission.", "선생님께 허락을 구해."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:have-to"],
        audio: "Lunch is free, so you don't have to bring anything.",
        answers: ["Lunch is free, so you don't have to bring anything", "Lunch is free so you do not have to bring anything"],
        feedback: fb("so 뒤는 결과입니다. 점심이 무료라서 가져올 필요가 없습니다.", "…, so you don't have to …", "anything은 부정문에서 '아무것도'입니다.", "It's free, so you don't have to pay anything.", "무료라서 아무것도 안 내도 돼."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:have-to"],
        target: "Do you have any questions about the rules?", promptKo: "Do I have to …?로 규칙에 대해 질문하세요.",
        requirements: [
          { pattern: "\\b(do i have to|do we have to|does .* have to)\\b", label: "Do I have to …?" },
        ],
        feedback: fb("규칙을 확인할 때 Do I have to + 동사원형?으로 묻습니다.", "Do I have to …?", "예: Do I have to work on Saturdays?", "Do we have to wear name tags?", "이름표를 달아야 하나요?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: club rules", titleKo: "쓰기: 동아리 규칙",
    objective: "동아리 회원을 위한 규칙 안내문을 의무(must / have to), 금지(mustn't / can't), 불필요(don't have to)를 구별해 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:must-have-to"], prompt: "Which sentence is best for a WRITTEN rule on a notice board?",
        options: [
          { text: "Members must pay the fee by the 5th of each month.", why: "정답. 게시물의 공식 규칙에는 must가 잘 어울립니다." },
          { text: "Members gotta pay the fee.", why: "gotta는 구어 축약이라 글에 쓰지 않습니다." },
          { text: "Maybe members could pay the fee.", why: "규칙이 아니라 제안처럼 들립니다." },
        ],
        answer: 0,
        feedback: fb("글로 쓰는 공식 규칙에는 must / must not이 자연스럽습니다.", "Members must … / must not …", "숫자를 넣어 구체적으로 쓰면 규칙이 분명해집니다.", "Members must not bring guests without permission.", "회원은 허락 없이 손님을 데려오면 안 됩니다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:have-to"], sentence: "New members doesn't have to buy equipment.",
        answers: ["New members don't have to buy equipment", "New members do not have to buy equipment"],
        feedback: fb("주어 New members는 복수라서 don't have to입니다.", "복수 주어 + don't have to", "단수 주어(A new member)라면 doesn't입니다.", "Students don't have to bring books.", "학생들은 책을 가져오지 않아도 된다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:have-to", "grammar:must-have-to"],
        prompt: "Write the rules for a club you know or want to start (5–7 sentences).",
        promptKo: "아는 동아리나 만들고 싶은 동아리의 규칙을 5~7문장으로 쓰세요. 의무(must / have to), 금지(mustn't / can't), 불필요(don't have to)를 모두 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(must|have to|has to)\\b(?! not)", label: "의무 (must / have to)" },
          { pattern: "\\b(mustn't|must not|can't|cannot|not allowed)\\b", label: "금지 (mustn't / can't)" },
          { pattern: "\\b(don't|do not|doesn't|does not) have to\\b", label: "불필요 (don't have to)" },
        ],
        sample: "Welcome to the Han River Running Club! We meet every Saturday at 7 a.m. Members have to arrive on time because we start together. You must bring water and wear running shoes. You don't have to be fast, and you don't have to run the whole distance. You mustn't leave the group without telling the leader. Members have to pay 10,000 won a month for snacks.",
        feedback: fb("규칙 안내문은 인사 → 의무 → 불필요 → 금지 순서로 쓰면 읽기 쉽습니다.", "have to / must + don't have to + mustn't", "금지와 불필요를 헷갈리지 않았는지 마지막에 확인하세요.", "You don't have to be an expert.", "전문가가 아니어도 됩니다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 6 exam", titleKo: "6단원 시험",
    objective: "A2 6단원의 규칙 어휘, have to / don't have to, must / mustn't, have to 발음, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:have-to"], sentence: "___ she have to work this weekend?",
        answers: ["Does"], traps: { Has: "have to 의문문은 Does로 시작합니다.", Do: "주어 she는 3인칭 단수라서 Does입니다." },
        feedback: fb("3인칭 단수 주어의 have to 의문문은 Does + 주어 + have to …?입니다.", "Does she have to …?", "대답: Yes, she does. / No, she doesn't.", "Does he have to go?", "그는 가야 해?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:must-have-to"], prompt: "The museum is free. You ___ buy a ticket.",
        options: [
          { text: "mustn't", why: "표를 사면 안 된다는 금지가 아닙니다." },
          { text: "don't have to", why: "정답. 무료라서 표를 살 필요가 없습니다." },
          { text: "must", why: "무료이므로 의무가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("무료(free)라는 근거가 있으면 '필요 없다' don't have to입니다.", "don't have to = 불필요", "mustn't = 금지와 혼동하지 마세요.", "You don't have to reserve.", "예약 안 하셔도 돼요."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:must-have-to"], sentence: "Last year we must wear a uniform.",
        answers: ["Last year we had to wear a uniform"],
        feedback: fb("과거의 의무는 must가 아니라 had to입니다.", "had to + 동사원형", "must에는 과거형이 없습니다.", "Last week I had to work late.", "지난주에 늦게까지 일해야 했다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:allowed"], sentence: "Are we ___ to eat in here?",
        answers: ["allowed"], traps: { allow: "be 동사 뒤에는 allowed입니다.", permitted: "permitted도 같은 뜻이지만 더 격식 있는 표현입니다." },
        feedback: fb("허락 여부는 Are we allowed to + 동사원형?입니다.", "be allowed to", "대답: Yes, you are. / No, you aren't.", "Are students allowed to use phones?", "학생들은 휴대폰을 써도 되나요?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:deadline"], prompt: "I didn't finish on time. I ___ the deadline.",
        options: [
          { text: "missed", why: "정답. 마감을 놓치다 = miss a deadline." },
          { text: "met", why: "met은 마감을 지켰다는 뜻입니다." },
          { text: "broke", why: "break는 규칙이나 기록에 씁니다." },
        ],
        answer: 0,
        feedback: fb("마감을 놓치다는 miss, 지키다는 meet입니다.", "miss / meet a deadline", "규칙은 break, 마감은 miss로 구별하세요.", "Don't miss the deadline!", "마감 놓치지 마!"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:have-to"], instruction: "Make it negative (= it isn't necessary).", source: "You have to bring your laptop.",
        answers: ["You don't have to bring your laptop", "You do not have to bring your laptop"],
        feedback: fb("'필요 없다'는 don't have to입니다.", "don't have to + 동사원형", "You mustn't bring your laptop은 '가져오면 안 된다'로 뜻이 다릅니다.", "You don't have to print it.", "출력 안 해도 돼."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:have-to"],
        audio: "We had to wait for an hour.",
        answers: ["We had to wait for an hour", "We had to wait for one hour"],
        feedback: fb("had to는 [해러] 또는 [해투]처럼 들립니다. an hour의 h는 묵음입니다.", "had to + 동사원형", "an hour [어나워].", "I had to wait for half an hour.", "30분 기다려야 했어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: DORM, question: "What time does the kitchen close?",
        options: [
          { text: "At 11 p.m.", why: "11시는 조용한 시간이 시작되는 시각입니다." },
          { text: "At midnight", why: "정답: 'The kitchen closes at midnight.'" },
          { text: "At 9 p.m.", why: "9시는 방문 시간이 끝나는 시각입니다." },
        ],
        answer: 1,
        feedback: fb("midnight = 자정(밤 12시), noon = 정오(낮 12시).", "at midnight / at noon", "본문의 여러 시간을 섞지 않도록 주의하세요.", "The shop closes at midnight.", "그 가게는 자정에 닫는다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:have-to-hafta", "speaking"],
        target: "She has to leave at five.",
        feedback: fb("has to를 [해스터]로 이어 말하고 LEAVE와 FIVE에 강세를 두세요.", "she HAS to LEAVE at FIVE", "has to의 s는 무성음입니다.", "He has to work late.", "그는 늦게까지 일해야 해."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:have-to"],
        prompt: "Write 3–4 sentences about the rules at your home, school or work.",
        promptKo: "집, 학교, 직장의 규칙을 3~4문장으로 쓰세요. have to와 don't have to를 각각 한 번 이상 쓰세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\b(?<!don't )(?<!doesn't )(have|has) to\\b", label: "have to" },
          { pattern: "\\b(don't|doesn't|do not|does not) have to\\b", label: "don't have to" },
        ],
        sample: "At my office, we have to start work at nine. We have to wear ID cards all day. We don't have to wear suits, so I usually wear jeans. We can't eat at our desks.",
        feedback: fb("의무(have to)와 불필요(don't have to)를 함께 써서 규칙을 균형 있게 설명했는지 확인하세요.", "have to … / don't have to …", "금지(can't)를 하나 더 넣으면 더 풍부해집니다.", "At home, I have to cook, but I don't have to clean.", "집에서 나는 요리는 해야 하지만 청소는 안 해도 된다."),
      },
    ],
  },
];
