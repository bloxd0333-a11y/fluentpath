import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u8";

const LETTER =
  "(연습용 가상 편지) Dear Sir or Madam,\nI am writing to complain about the delay to flight EA 742 from Lisbon to Berlin on 14 March, on which I was a passenger.\nThe flight was scheduled to depart at 09:15 but did not leave until 14:40, and we arrived in Berlin more than five hours late. During this time, passengers were given no clear explanation for the delay, and the only assistance offered was a voucher for €8, which was insufficient to purchase a meal at the airport. As a result of the late arrival, I missed an important business meeting.\nI understand that, under EU Regulation (EC) No 261/2004, passengers whose flights arrive three or more hours late are entitled to compensation unless the delay was caused by extraordinary circumstances. As the distance between Lisbon and Berlin is between 1,500 and 3,500 kilometres, I believe I am entitled to €400. I would also be grateful if you could explain the cause of the delay.\nI enclose a copy of my boarding pass and my booking confirmation. I would appreciate a reply within fourteen days. Should I not receive a satisfactory response, I will have no alternative but to refer the matter to the national enforcement body.\nI look forward to hearing from you.\nYours faithfully,\nJ. Park";

export const c1u8: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Formal email phrases", titleKo: "격식 이메일 표현",
      objective: "공식 이메일과 편지에서 자주 쓰는 어휘와 표현(enclose, regarding, forthcoming, inconvenience, appreciate, at your earliest convenience)을 익힙니다.",
      vocabIds: ["enclose", "regarding", "forthcoming", "inconvenience", "appreciate", "at-your-earliest-convenience"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:enclose"], prompt: "Choose the formal phrase for attaching a document to a letter.",
          options: [
            { text: "Please find enclosed a copy of my CV.", why: "정답. 편지에 동봉할 때의 격식 표현." },
            { text: "Here's my CV, have a look.", why: "Here's와 have a look은 친구에게 쓰는 말입니다. 격식 편지에서는 Please find enclosed를 씁니다." },
            { text: "I put my CV with this.", why: "부자연스럽고 비격식입니다." },
          ],
          answer: 0,
          feedback: fb("Please find enclosed/attached … = 동봉/첨부합니다.", "Please find enclosed a copy of my CV.", "이메일에서는 attached.", "Please find attached the report.", "보고서를 첨부합니다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:regarding"], sentence: "I am writing ___ your advertisement in Tuesday's newspaper.",
          answers: ["regarding", "concerning", "about", "in response to", "with regard to"], traps: { regard: "전치사로 쓰이는 형태는 regarding입니다.", regards: "Best regards의 regards는 맺음말입니다." },
          feedback: fb("regarding = ~에 관하여 (격식).", "I am writing regarding your advertisement.", "with regard to도 가능.", "Regarding your question, …", "질문하신 것과 관련하여, …"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:inconvenience"], prompt: "We apologise for any ___ caused by the delay.",
          options: [
            { text: "inconvenience", why: "정답. 고정 표현." },
            { text: "inconvenient", why: "형용사입니다. any 뒤에는 명사가 필요합니다." },
            { text: "uncomfortable", why: "형용사이고 의미도 다릅니다." },
          ],
          answer: 0,
          feedback: fb("apologise for any inconvenience caused.", "We apologise for any inconvenience caused by the delay.", "공식 사과문의 정형 표현.", "We regret any inconvenience.", "불편을 드려 유감입니다."),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:appreciate"], sentence: "I would appreciate if you could send me the invoice.",
          answers: ["I would appreciate it if you could send me the invoice", "I would be grateful if you could send me the invoice"],
          feedback: fb("appreciate it if … (it 필수).", "I would appreciate it if you could send me the invoice.", "appreciate는 목적어가 필요합니다.", "Your help would be much appreciated.", "도와주시면 매우 감사하겠습니다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:forthcoming"], sentence: "Details of the ___ conference will be sent to all members next week.",
          answers: ["forthcoming", "upcoming"], traps: { forthcome: "형용사 forthcoming이 필요합니다.", coming: "격식 문서에서는 forthcoming/upcoming이 자연스럽습니다." },
          feedback: fb("forthcoming = 다가오는 (격식).", "the forthcoming conference", "upcoming보다 격식.", "forthcoming events", "예정된 행사"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:at-your-earliest-convenience"], ko: "편하신 가장 빠른 시간에 연락 주시기 바랍니다.",
          words: ["Please", "contact", "me", "at", "your", "earliest", "convenience"], answers: ["Please contact me at your earliest convenience"],
          feedback: fb("at your earliest convenience = 가능한 한 빨리 (공손).", "Please contact me at your earliest convenience.", "as soon as possible보다 공손.", "as soon as possible", "가능한 한 빨리"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:regarding", "vocab:enclose"], source: "귀하의 문의와 관련하여 저희 최신 가격표를 동봉합니다.",
          answers: ["Regarding your enquiry, please find enclosed our latest price list", "Regarding your inquiry, please find enclosed our latest price list", "With regard to your enquiry, please find enclosed our latest price list", "Regarding your enquiry, I enclose our latest price list", "Regarding your enquiry, we enclose our latest price list", "In response to your enquiry, please find enclosed our latest price list"],
          feedback: fb("Regarding … + please find enclosed ….", "Regarding your enquiry, please find enclosed our latest price list.", "enquiry(영) / inquiry(미).", "price list", "가격표"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Formal vs informal grammar", titleKo: "격식 문법 vs 비격식 문법",
      objective: "격식 문체를 만드는 문법적 특징(축약 피하기, 간접 의문문, would/could 요청, 수동태, 전치사를 앞에 둔 관계절)을 익혀 비격식 문장을 격식 문장으로 바꿉니다.",
      grammarTopicId: "formal-informal-grammar",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:formal-informal-grammar"], prompt: "Which sentence is the most formal?",
          options: [
            { text: "I would be grateful if you could confirm the date.", why: "정답. 조건문 + could 요청." },
            { text: "Can you confirm the date?", why: "직접 의문문으로 덜 격식." },
            { text: "Let me know the date, OK?", why: "Let me know와 OK?는 편한 말입니다. 격식 있게는 I would be grateful if you could로 부탁합니다." },
          ],
          answer: 0,
          feedback: fb("I would be grateful if you could … = 격식 요청.", "I would be grateful if you could confirm the date.", "직접 의문문보다 간접적.", "Could you kindly …?", "~해 주시겠습니까?"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:formal-informal-grammar"], sentence: "Could you tell me when the order ___ be delivered?",
          answers: ["will"], traps: { "will it": "간접 의문문에서는 평서문 어순입니다.", does: "will be delivered가 필요합니다." },
          feedback: fb("간접 의문문 = 평서문 어순.", "Could you tell me when the order will be delivered?", "When will the order …? (직접) → when the order will … (간접).", "I would like to know whether …", "~인지 알고 싶습니다."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:formal-informal-grammar"], sentence: "I'm writing to ask about the job you advertised. I can't attend the interview on Monday.",
          answers: ["I am writing to ask about the job you advertised. I cannot attend the interview on Monday", "I am writing to enquire about the position you advertised. I am unable to attend the interview on Monday", "I am writing to enquire about the job you advertised. I am unable to attend the interview on Monday", "I am writing to inquire about the position you advertised. I am unable to attend the interview on Monday", "I am writing to ask about the job you advertised. I am unable to attend the interview on Monday"],
          feedback: fb("격식 글에서는 축약형을 피합니다.", "I am writing to enquire about the position. I am unable to attend …", "can't → cannot / am unable to.", "I am unable to …", "~할 수 없습니다."),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:formal-informal-grammar"], instruction: "Make it formal: put the preposition before 'whom'.", source: "The person you should speak to is Ms Lee.",
          answers: ["The person to whom you should speak is Ms Lee", "The person to whom you should speak is Ms. Lee"],
          feedback: fb("전치사 + whom (격식).", "The person to whom you should speak is Ms Lee.", "비격식은 전치사를 끝에.", "the manager to whom I reported", "내가 보고했던 관리자"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:formal-informal-grammar"], prompt: "Choose the formal version of 'We got your letter.'",
          options: [
            { text: "Your letter has been received.", why: "정답. 수동태 + 격식 동사." },
            { text: "We've got your letter.", why: "축약 + got은 비격식." },
            { text: "Your letter, we got it.", why: "목적어를 앞에 던지고 it으로 다시 받는 것은 말할 때의 순서입니다. 격식체는 수동태 has been received입니다." },
          ],
          answer: 0,
          feedback: fb("got → received, 수동태로 객관적 어조.", "Your letter has been received.", "We acknowledge receipt of … 도 가능.", "We acknowledge receipt of your letter.", "귀하의 서신을 잘 받았습니다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:formal-informal-grammar"], ko: "회의가 연기된 이유를 알려 주시겠습니까?",
          words: ["Could", "you", "inform", "me", "why", "the", "meeting", "has", "been", "postponed?"], answers: ["Could you inform me why the meeting has been postponed?"],
          feedback: fb("간접 의문문 + 수동.", "Could you inform me why the meeting has been postponed?", "why the meeting has been (평서 어순).", "postpone", "연기하다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:formal-informal-grammar"], source: "추가 정보를 보내 주시면 감사하겠습니다.",
          answers: ["I would be grateful if you could send me further information", "I would be grateful if you could send further information", "I would appreciate it if you could send me further information", "I would be grateful if you could send me more information", "I would be grateful if you would send me further information"],
          feedback: fb("I would be grateful if you could ….", "I would be grateful if you could send me further information.", "further = 추가의 (격식).", "further details", "추가 세부 사항"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: a professional phone voice", titleKo: "발음: 전문적인 전화 목소리",
      objective: "전화 통화에서 이름 철자, 숫자, 이메일 주소를 또박또박 전달하고, 인사와 확인 질문에 공손하고 친절한 억양을 사용합니다.",
      pronunciationId: "professional-phone-voice",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:professional-phone-voice"], prompt: "How should you say the phone number 020 7946 0381 clearly?",
          options: [
            { text: "In groups: oh-two-oh | seven-nine-four-six | oh-three-eight-one", why: "정답. 묶음으로 끊고 각 묶음 끝에 살짝 상승." },
            { text: "All the digits very fast without pauses", why: "듣는 사람이 받아 적을 수 없습니다." },
            { text: "As one huge number: twenty billion …", why: "전화번호는 숫자 하나씩 읽습니다." },
          ],
          answer: 0,
          feedback: fb("전화번호 = 묶음 + 숫자 하나씩, 0은 oh.", "oh-two-oh | seven-nine-four-six | oh-three-eight-one", "같은 숫자 두 개는 double (영국).", "double seven", "77"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:professional-phone-voice", "speaking"],
          target: "Good morning, Harbour Consulting. Sarah speaking. How may I help you?",
          feedback: fb("밝은 상승-하강, 회사명 또박또박.", "good MORNing ↗ | HARbour conSULTing ↘ | SARah SPEAKing | how may i HELP you ↘", "미소 지으며 말하면 목소리가 밝아집니다.", "How may I help you?", "무엇을 도와드릴까요?"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:professional-phone-voice", "listening"],
          audio: "That's P for Peter, A, R, K. Park.",
          answers: ["Park", "park", "PARK"],
          feedback: fb("철자 확인: P for Peter.", "P for PEter | A | R | K", "혼동되는 글자에 단어를 붙임.", "B for Bravo", "B는 브라보의 B"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:professional-phone-voice"], prompt: "How do you usually say '@' and '.' in an email address?",
          options: [
            { text: "at, dot", why: "정답. j.park@mail.com = j dot park at mail dot com." },
            { text: "a-circle, point", why: "영어에서는 at, dot으로 읽습니다." },
            { text: "and, stop", why: "다른 기호의 이름입니다." },
          ],
          answer: 0,
          feedback: fb("@ = at, . = dot, _ = underscore, - = hyphen/dash.", "j dot park at mail dot com", "전화로 이메일 전달 시 필수.", "all lower case", "모두 소문자"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:professional-phone-voice", "speaking"],
          target: "Could I just read that back to you? That's oh-seven-seven, double four, five-six-one.",
          feedback: fb("확인 질문 상승조 + 숫자 묶음.", "could i just READ that BACK to you ↗ | that's oh-seven-SEVen | double FOUR | five-six-ONE", "read back = 복창하다.", "Let me read that back.", "복창하겠습니다."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:professional-phone-voice", "listening"],
          audio: "I'm afraid Mr Collins is in a meeting at the moment. Would you like to leave a message?",
          options: ["Mr Collins is busy; the caller can leave a message.", "Mr Collins will call back immediately.", "Mr Collins has left the company."], answers: ["Mr Collins is busy; the caller can leave a message."],
          feedback: fb("I'm afraid = 공손한 부정 소식.", "I'm afraid Mr Collins is in a meeting.", "Would you like to …? 상승조.", "Can I take a message?", "메시지 남기시겠어요?"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "A formal phone call", titleKo: "말하기: 격식 있는 전화 통화",
      objective: "업무 전화를 걸어 자신을 소개하고, 용건을 말하고, 정보를 확인하고, 공손하게 통화를 마무리합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:formal-informal-grammar"],
          target: "Good afternoon. This is Jiwoo Kim from Seoul Trading. I'm calling regarding our order.",
          feedback: fb("인사 → 이름 + 회사 → 용건.", "good afterNOON | this is JIwoo KIM from SEOUL TRADing | i'm CALLing reGARDing our ORder", "This is … (전화에서 I am 대신).", "I'm calling about …", "~ 건으로 전화드립니다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:formal-informal-grammar"],
          target: "Receptionist: Good afternoon, Harbour Consulting. How may I help you?", promptKo: "Could I speak to … / I'd like to speak to … please 로 담당자를 찾으세요.",
          requirements: [
            { pattern: "\\b(could i (please )?speak to|i'd like to speak to|i would like to speak to|may i speak to)\\b", label: "공손하게 담당자 요청" },
          ],
          feedback: fb("공손한 연결 요청.", "Could I speak to Mr Collins, please?", "please를 끝에.", "Could you put me through to …?", "~에게 연결해 주시겠어요?"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:at-your-earliest-convenience"],
          target: "Receptionist: I'm afraid he's not available. Would you like to leave a message?", promptKo: "메시지를 남기며 다시 전화해 달라고 공손히 요청하세요 (ask him to call me back / at his earliest convenience).",
          requirements: [
            { pattern: "\\b(call (me )?back|return my call|get back to me|contact me)\\b", label: "회신 요청" },
          ],
          feedback: fb("메시지 요청.", "Yes, please. Could you ask him to call me back at his earliest convenience?", "ask him to + 동사원형.", "Could you ask her to …?", "그녀에게 ~해 달라고 전해 주시겠어요?"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "pron:professional-phone-voice"],
          target: "Receptionist: Of course. Could I take your number?", promptKo: "전화번호를 묶음으로 끊어 말하세요 (숫자를 영어로: oh / zero, double …).",
          requirements: [
            { pattern: "\\b(oh|zero|one|two|three|four|five|six|seven|eight|nine|double)\\b[^.]*\\b(oh|zero|one|two|three|four|five|six|seven|eight|nine|double)\\b", label: "숫자 전달" },
          ],
          feedback: fb("숫자 묶음 + 확인.", "Yes, it's oh-one-oh, five-five-five, two-three-four-eight.", "한국 번호도 같은 방식.", "That's my mobile.", "제 휴대전화 번호입니다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:politeness-strategies"],
          target: "Receptionist: I'll make sure he gets the message. Is there anything else?", promptKo: "감사 인사와 함께 공손하게 통화를 마무리하세요 (Thank you for your help / That's all / Goodbye).",
          requirements: [
            { pattern: "\\b(thank you|thanks|much appreciated|i appreciate)\\b", label: "감사 표현" },
          ],
          feedback: fb("감사 + 마무리.", "No, that's everything. Thank you very much for your help. Goodbye.", "That's everything = 그게 다입니다.", "Have a good day.", "좋은 하루 보내세요."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Report vocabulary", titleKo: "보고서 어휘",
      objective: "공식 보고서에서 쓰는 어휘(outline, implement, recommendation, objective, estimate, feasible)를 익혀 목적, 결과, 권고를 명확하게 씁니다.",
      vocabIds: ["outline", "implement", "recommendation", "objective", "estimate", "feasible"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:outline"], prompt: "'This report outlines the main findings' means it ___.",
          options: [
            { text: "describes the main points briefly", why: "정답." },
            { text: "draws a line around the findings", why: "글자 그대로의 해석입니다." },
            { text: "removes the findings", why: "outline은 '윤곽을 그리다'에서 온 말로 요점을 간단히 설명한다는 뜻입니다. 없앤다는 뜻이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("outline = 개요를 설명하다.", "This report outlines the main findings.", "보고서 서론의 정형 동사.", "an outline of the plan", "계획의 개요"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:implement"], sentence: "The new policy will be ___ from January.",
          answers: ["implemented", "introduced", "enforced"], traps: { implement: "수동태이므로 과거분사가 필요합니다.", implementation: "명사는 be 뒤에 이 자리에 올 수 없습니다." },
          feedback: fb("implement = 시행하다.", "The new policy will be implemented from January.", "명사 implementation.", "implement changes", "변화를 실행하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:feasible"], prompt: "Building a new office this year is not ___: we simply don't have the budget.",
          options: [
            { text: "feasible", why: "정답. 실현 가능한." },
            { text: "visible", why: "visible은 '눈에 보이는'입니다. 예산이 없어 '실행할 수 없는' 것이므로 feasible입니다." },
            { text: "flexible", why: "flexible은 '유연한'입니다. 예산이 없어 '실행할 수 없는' 것이므로 feasible입니다." },
          ],
          answer: 0,
          feedback: fb("feasible = 실행 가능한.", "It is not feasible this year.", "명사 feasibility (a feasibility study).", "a feasibility study", "타당성 조사"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:recommendation"], sentence: "Our main recommendation is that the company invests in staff training.",
          answers: ["Our main recommendation is that the company invest in staff training", "Our main recommendation is that the company should invest in staff training"],
          feedback: fb("recommendation that + (should) 동사원형.", "Our main recommendation is that the company (should) invest in staff training.", "격식 보고서의 가정법 현재.", "It is recommended that …", "~할 것을 권고한다."),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:estimate"], sentence: "It is ___ that the project will cost around two million euros.",
          answers: ["estimated", "expected", "predicted", "thought"], traps: { estimate: "It is + 과거분사 구조입니다.", estimation: "명사는 이 자리에 올 수 없습니다." },
          feedback: fb("It is estimated that … = ~로 추산된다.", "It is estimated that the project will cost around two million euros.", "명사 an estimate /ˈestɪmət/, 동사 /ˈestɪmeɪt/.", "a rough estimate", "대략적인 추정치"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:objective"], ko: "이 보고서의 목적은 고객 만족도를 평가하는 것이다.",
          words: ["The", "objective", "of", "this", "report", "is", "to", "assess", "customer", "satisfaction"], answers: ["The objective of this report is to assess customer satisfaction"],
          feedback: fb("objective = 목적, 목표.", "The objective of this report is to assess customer satisfaction.", "형용사 objective는 '객관적인'.", "an objective view", "객관적인 시각"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:implement", "vocab:feasible"], source: "그 계획은 실현 가능하며 즉시 시행될 수 있다.",
          answers: ["The plan is feasible and can be implemented immediately", "The plan is feasible and could be implemented immediately", "The plan is feasible and can be implemented at once", "The plan is feasible and can be implemented straight away"],
          feedback: fb("feasible + can be implemented.", "The plan is feasible and can be implemented immediately.", "보고서 결론의 전형.", "with immediate effect", "즉시 효력을 발휘하여"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Passive and nominal style", titleKo: "수동태와 명사 중심 문체",
      objective: "공식 문서에서 행위자보다 결과에 초점을 두기 위해 수동태와 명사 중심 표현(make a decision, carry out an investigation)을 사용합니다.",
      grammarTopicId: "passive-nominal-style",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:passive-nominal-style"], prompt: "Which sentence suits an official notice best?",
          options: [
            { text: "Passengers are requested to remain seated.", why: "정답. 수동 + 격식 동사." },
            { text: "We want you to stay in your seats.", why: "We want you to는 직접 말하는 투입니다. 공지문은 Passengers are requested to처럼 수동태로 씁니다." },
            { text: "Stay sitting, please.", why: "please를 붙여도 명령문입니다. 공지문은 Passengers are requested to처럼 수동태로 씁니다." },
          ],
          answer: 0,
          feedback: fb("be requested to = ~하도록 요청받다.", "Passengers are requested to remain seated.", "공지·안내문의 정형.", "Visitors are reminded that …", "방문객께서는 ~을 유념해 주십시오."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:passive-nominal-style"], sentence: "A full investigation into the incident is currently being ___ out.",
          answers: ["carried"], traps: { carry: "being + 과거분사입니다.", made: "investigation과 어울리는 동사는 carry out입니다." },
          feedback: fb("carry out an investigation (명사 중심).", "A full investigation is being carried out.", "investigate보다 격식.", "carry out research", "연구를 수행하다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:passive-nominal-style"], sentence: "A decision has been took to close the branch.",
          answers: ["A decision has been taken to close the branch", "A decision has been made to close the branch"],
          feedback: fb("take/make a decision → has been taken/made.", "A decision has been taken to close the branch.", "과거분사 taken.", "No decision has yet been made.", "아직 결정되지 않았다."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:passive-nominal-style"], instruction: "Rewrite in passive, nominal style beginning 'Payment …'.", source: "You must pay within thirty days.",
          answers: ["Payment must be made within thirty days", "Payment must be made within 30 days"],
          feedback: fb("pay → payment must be made.", "Payment must be made within thirty days.", "청구서·계약서의 정형.", "Payment is due on receipt.", "수령 즉시 지불해야 합니다."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:passive-nominal-style"], prompt: "Why is 'Mistakes were made' often criticised in official statements?",
          options: [
            { text: "The passive hides who was responsible.", why: "정답. 행위자를 숨겨 책임을 회피하는 인상." },
            { text: "It is grammatically wrong.", why: "문법적으로는 맞습니다." },
            { text: "It is too informal.", why: "수동태는 오히려 격식 있게 들립니다. 문제는 누가 실수했는지(by …)가 빠진 것입니다." },
          ],
          answer: 0,
          feedback: fb("수동태의 양면: 객관성 vs 책임 회피.", "Mistakes were made. → We made mistakes.", "사과할 때는 능동이 진정성 있음.", "We take full responsibility.", "전적으로 책임지겠습니다."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:passive-nominal-style"], ko: "모든 신청서는 금요일까지 제출되어야 한다.",
          words: ["All", "applications", "must", "be", "submitted", "by", "Friday"], answers: ["All applications must be submitted by Friday"],
          feedback: fb("명사 주어 + must be + p.p.", "All applications must be submitted by Friday.", "by Friday = 금요일까지.", "submit an application", "신청서를 제출하다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:passive-nominal-style"], source: "그 문제에 대한 조사가 진행 중이며, 결과는 다음 달에 발표될 것이다.",
          answers: ["An investigation into the matter is being carried out, and the results will be published next month", "An investigation into the matter is under way, and the results will be published next month", "An investigation into the matter is being conducted, and the results will be announced next month", "An investigation into the matter is being carried out and the results will be announced next month", "An investigation into the matter is underway, and the results will be published next month"],
          feedback: fb("명사 + 진행 수동 + 미래 수동.", "An investigation into the matter is being carried out, and the results will be published next month.", "investigation into = ~에 대한 조사.", "under way", "진행 중인"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a complaint letter", titleKo: "읽기: 항의 편지",
      objective: "항공편 지연에 대한 연습용 가상 항의 편지를 읽고, 격식 편지의 구조(목적, 사실, 근거, 요구, 후속 조치)와 실제 EU 승객 보상 규정이 어떻게 인용되는지 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: LETTER, question: "What is the purpose of the first paragraph?",
          options: [
            { text: "To state the reason for writing", why: "정답. I am writing to complain about …" },
            { text: "To demand money immediately", why: "요구는 뒤에 나옵니다." },
            { text: "To thank the airline", why: "감사가 아니라 항의입니다." },
          ],
          answer: 0,
          feedback: fb("격식 편지 첫 문단 = 목적.", "I am writing to complain about the delay to flight EA 742", "complain about + 명사.", "I am writing to enquire about …", "~에 대해 문의드리고자 합니다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: LETTER, question: "How late did the passenger arrive?",
          options: [
            { text: "More than five hours", why: "정답." },
            { text: "Exactly three hours", why: "3시간은 보상 기준입니다." },
            { text: "Fourteen days", why: "14일은 답장을 바라는 기한(a reply within fourteen days)입니다. 도착 지연은 첫 단락에 있습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "we arrived in Berlin more than five hours late", "09:15 → 14:40.", "be delayed by five hours", "5시간 지연되다"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: LETTER, question: "According to the letter, when are passengers NOT entitled to compensation under the regulation?",
          options: [
            { text: "When the delay was caused by extraordinary circumstances", why: "정답. 실제 EU 261/2004 규정의 예외 조항." },
            { text: "When the flight is shorter than 3,500 km", why: "거리는 보상 금액을 결정합니다." },
            { text: "When the passenger missed a meeting", why: "회의를 놓친 것은 글쓴이의 피해입니다. 예외는 unless 뒤의 extraordinary circumstances입니다." },
          ],
          answer: 0,
          feedback: fb("unless = ~하지 않는 한.", "entitled to compensation unless the delay was caused by extraordinary circumstances", "be entitled to = ~을 받을 권리가 있다.", "extraordinary circumstances", "불가항력적 상황"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:enclose"], passage: LETTER, question: "What has the writer included with the letter?",
          options: [
            { text: "A boarding pass and booking confirmation", why: "정답." },
            { text: "The €8 voucher", why: "8유로 쿠폰은 공항에서 받은 지원입니다. 함께 보낸 것은 I enclose 뒤에 나옵니다." },
            { text: "A medical certificate", why: "진단서는 나오지 않습니다. 함께 보낸 것은 I enclose 뒤에 나옵니다." },
          ],
          answer: 0,
          feedback: fb("I enclose … = 동봉합니다.", "I enclose a copy of my boarding pass and my booking confirmation.", "증빙 서류 첨부.", "supporting documents", "증빙 서류"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:formal-informal-grammar"], passage: LETTER, question: "'Should I not receive a satisfactory response' means ___.",
          options: [
            { text: "If I do not receive a satisfactory response", why: "정답. 격식 도치 조건문." },
            { text: "I should not receive a response", why: "should의 의무 의미가 아닙니다." },
            { text: "I hope you do not respond", why: "답장이 오지 않기를 바라는 것이 아닙니다. Should I …는 If I should를 도치한 조건입니다." },
          ],
          answer: 0,
          feedback: fb("Should + 주어 + 동사 = If 조건 (격식).", "Should I not receive a satisfactory response, …", "도치 조건문.", "Should you require further information, …", "추가 정보가 필요하시면, …"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: LETTER, question: "Why does the letter end with 'Yours faithfully'?",
          options: [
            { text: "Because it begins 'Dear Sir or Madam' (name unknown)", why: "정답. 영국식 관례." },
            { text: "Because the writer is angry", why: "맺음말은 감정이 아니라 첫인사로 정해집니다. 이름을 모르는 Dear Sir or Madam에는 Yours faithfully입니다." },
            { text: "Because it is an informal letter", why: "격식을 갖춘 항의 편지입니다. 이름을 모르는 Dear Sir or Madam에는 Yours faithfully로 맺습니다." },
          ],
          answer: 0,
          feedback: fb("Dear Sir or Madam → Yours faithfully, Dear Mr Lee → Yours sincerely (영국식).", "Yours faithfully", "미국식은 Sincerely를 주로 씀.", "Yours sincerely", "(이름을 알 때) 맺음말"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a voicemail from HR", titleKo: "듣기: 인사팀 음성 메시지",
      objective: "인사팀이 남긴 연습용 가상 음성 메시지를 듣고 요청 사항, 기한, 연락처를 정확히 받아 적습니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:formal-informal-grammar"],
          audio: "(practice scenario) Hello, this is Rachel Moore from Human Resources. I'm calling regarding your application for the team leader position.",
          options: ["She is calling about a job application.", "She is calling about a holiday request.", "She is calling to complain."], answers: ["She is calling about a job application."],
          feedback: fb("이름 + 부서 + 용건.", "I'm calling regarding your application for the team leader position.", "regarding = about.", "Human Resources (HR)", "인사팀"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:at-your-earliest-convenience"],
          audio: "We would like to invite you to an interview next Thursday at ten thirty.",
          answers: ["We would like to invite you to an interview next Thursday at ten thirty.", "We would like to invite you to an interview next Thursday at ten thirty", "We would like to invite you to an interview next Thursday at 10:30", "We would like to invite you to an interview next Thursday at 10.30"],
          feedback: fb("요일 + 시간 정확히.", "next THURSday at TEN THIRty", "We would like to = 격식 제안.", "invite somebody to an interview", "면접에 초대하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:passive-nominal-style"],
          audio: "Candidates are asked to bring photo identification and copies of their qualifications.",
          options: ["Bring ID and copies of qualifications.", "Bring a reference letter only.", "Bring nothing."], answers: ["Bring ID and copies of qualifications."],
          feedback: fb("are asked to = ~하도록 요청받다.", "Candidates are asked to bring photo identification", "수동 요청은 격식 안내.", "photo ID", "사진 신분증"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:professional-phone-voice"],
          audio: "My direct line is oh-two-oh, seven-nine-four-six, oh-three-eight-one.",
          answers: ["020 7946 0381", "02079460381", "020-7946-0381", "My direct line is 020 7946 0381", "My direct line is 020 7946 0381."],
          feedback: fb("숫자 받아 적기.", "oh-two-oh | seven-nine-four-six | oh-three-eight-one", "oh = 0.", "direct line", "직통 번호"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:politeness-strategies"],
          audio: "If that time isn't convenient, I'd be grateful if you could let me know by Monday so that we can rearrange.",
          options: ["Tell her by Monday if the time is not suitable.", "The interview cannot be changed.", "Call back on Thursday."], answers: ["Tell her by Monday if the time is not suitable."],
          feedback: fb("조건 + 공손한 요청 + 기한.", "I'd be grateful if you could let me know by Monday", "rearrange = 일정을 다시 잡다.", "reschedule", "일정을 변경하다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:formal-informal-grammar"],
          target: "(You call Rachel back.) Rachel: Rachel Moore speaking.", promptKo: "자신을 소개하고 면접 초대에 감사하며 참석을 확인하세요 (I'm calling to confirm … / Thank you for …).",
          requirements: [
            { pattern: "\\b(confirm|i('d| would) be (happy|delighted|pleased) to)\\b", label: "참석 확인" },
            { pattern: "\\b(thank you|thanks)\\b", label: "감사" },
          ],
          feedback: fb("소개 + 감사 + 확인.", "Hello, this is Jiwoo Kim. Thank you for your message. I'm calling to confirm that I can attend the interview on Thursday at ten thirty.", "confirm that + 절.", "I look forward to meeting you.", "뵙기를 고대합니다."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a formal report", titleKo: "쓰기: 공식 보고서",
      objective: "사내 시설에 관한 짧은 공식 보고서를 제목(Introduction, Findings, Recommendations)과 함께 씁니다. 수동태, 명사 중심 표현, 보고서 어휘를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "vocab:objective"], prompt: "Which is the best opening for a formal report?",
          options: [
            { text: "The aim of this report is to assess the use of the staff canteen and make recommendations for improvement.", why: "정답. 목적 + 범위." },
            { text: "So, I've been looking at the canteen.", why: "So와 줄임말은 말하듯 시작하는 투입니다. 보고서는 The aim of this report is to로 목적을 밝힙니다." },
            { text: "The canteen is bad.", why: "근거 없는 평가로 시작합니다." },
          ],
          answer: 0,
          feedback: fb("The aim/purpose/objective of this report is to ….", "The aim of this report is to assess …", "보고서 서론의 정형.", "This report examines …", "본 보고서는 ~을 검토한다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:passive-nominal-style"], instruction: "Rewrite in impersonal passive style beginning 'It was found that'.", source: "We found that most staff eat lunch at their desks.",
          answers: ["It was found that most staff eat lunch at their desks", "It was found that most staff ate lunch at their desks", "It was found that most members of staff eat lunch at their desks"],
          feedback: fb("We found → It was found that.", "It was found that most staff eat lunch at their desks.", "보고서는 비인칭.", "It was noted that …", "~이 확인되었다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:passive-nominal-style", "vocab:recommendation", "vocab:implement"],
          prompt: "Write a short formal report (140–180 words) for your manager on the staff canteen, with the headings Introduction, Findings and Recommendations.",
          promptKo: "사내 구내식당에 관한 공식 보고서를 140~180단어로 쓰세요. Introduction, Findings, Recommendations 제목을 쓰고, 목적 문장(The aim/purpose of this report), 수동태(It was found / was carried out / be implemented), 권고 표현(It is recommended that / I recommend / should be), 축약형 없는 격식체를 사용하세요.",
          minWords: 140,
          requirements: [
            { pattern: "introduction[\\s\\S]*findings[\\s\\S]*recommendations", label: "세 개의 제목" },
            { pattern: "\\b(the (aim|purpose|objective) of this report)\\b", label: "목적 문장" },
            { pattern: "\\b(it was found|was carried out|were carried out|was conducted|be implemented|was noted|were asked)\\b", label: "수동태" },
            { pattern: "\\b(it is recommended|i (would )?recommend|should be|it is suggested)\\b", label: "권고 표현" },
          ],
          sample: "Introduction\nThe aim of this report is to assess the use of the staff canteen and to make recommendations for improvement. A short survey was carried out in May, and 85 employees were asked about their lunchtime habits.\nFindings\nIt was found that fewer than half of the staff use the canteen regularly. The main reasons given were the limited choice of healthy meals and the long queues between 12:30 and 13:00. In addition, several respondents stated that the seating area is noisy and uncomfortable. However, most employees were satisfied with the prices.\nRecommendations\nIt is recommended that a wider range of healthy options, including vegetarian dishes, should be introduced. Staggered lunch breaks could also be implemented in order to reduce queues at peak times. Finally, I would recommend that the seating area be redesigned, and a feasibility study should be conducted before any building work begins. If these changes are made, it is estimated that canteen use could increase considerably.",
          feedback: fb("목적 → 조사 → 결과 → 권고.", "It is recommended that a wider range of healthy options should be introduced.", "제목은 명사로 간결하게.", "In conclusion, …", "결론적으로, …"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Politeness strategies", titleKo: "공손 전략",
      objective: "과거 시제·진행형으로 거리 두기(I was wondering), 완화어(just, a little), 비인칭 표현(It seems there may have been …), 공손한 거절(I'm afraid …)을 사용해 부탁, 거절, 불만을 정중하게 전달합니다.",
      grammarTopicId: "politeness-strategies",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:politeness-strategies"], prompt: "Which request is the most tentative and polite?",
          options: [
            { text: "I was wondering if you could possibly extend the deadline.", why: "정답. 과거 진행 + possibly." },
            { text: "Extend the deadline.", why: "명령문이라 지시로 들립니다. 부탁은 I was wondering if you could로 거리를 두면 공손해집니다." },
            { text: "I want a longer deadline.", why: "I want는 요구로 들립니다. 부탁은 I was wondering if you could로 거리를 두면 공손해집니다." },
          ],
          answer: 0,
          feedback: fb("과거 진행 + could + possibly = 거리 두기.", "I was wondering if you could possibly extend the deadline.", "과거형이지만 현재의 부탁.", "I was hoping you might …", "~해 주실 수 있을까 했습니다."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:politeness-strategies"], sentence: "I'm ___ we are unable to offer a refund in this case.",
          answers: ["afraid", "sorry"], traps: { afraided: "afraid는 그 자체가 형용사입니다.", fear: "I'm afraid가 고정 표현입니다." },
          feedback: fb("I'm afraid … = 유감스럽지만 (나쁜 소식 완화).", "I'm afraid we are unable to offer a refund.", "공손한 거절의 시작.", "Unfortunately, …", "유감스럽게도, …"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:politeness-strategies"], sentence: "You sent me the wrong invoice.",
          answers: ["It seems that I have been sent the wrong invoice", "It seems there may have been a mistake with the invoice", "I think I may have been sent the wrong invoice", "It appears that I have been sent the wrong invoice", "It seems that the wrong invoice was sent"],
          feedback: fb("비난 대신 비인칭·수동·완곡.", "It seems that I have been sent the wrong invoice.", "you를 주어로 두지 않기.", "There seems to have been a misunderstanding.", "오해가 있었던 것 같습니다."),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:politeness-strategies"], instruction: "Make it more polite using 'Would you mind …'.", source: "Send me the report again.",
          answers: ["Would you mind sending me the report again?", "Would you mind sending me the report again", "Would you mind sending the report again?", "Would you mind sending the report to me again?"],
          feedback: fb("Would you mind + -ing?", "Would you mind sending me the report again?", "대답: Not at all (해 줄게요).", "Would you mind if I …?", "제가 ~해도 될까요?"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:politeness-strategies"], prompt: "Which disagreement is most diplomatic in a meeting?",
          options: [
            { text: "I'm not sure that's entirely the case.", why: "정답. 완곡하고 부분적 부정." },
            { text: "That's completely wrong.", why: "직설적이고 공격적입니다." },
            { text: "No.", why: "No 한마디는 무례하게 들립니다. I'm not sure that's …처럼 확신을 낮추어 반대하세요." },
          ],
          answer: 0,
          feedback: fb("I'm not sure + entirely = 완화.", "I'm not sure that's entirely the case.", "부정을 부드럽게.", "I see your point, but …", "말씀은 이해하지만, …"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:politeness-strategies"], ko: "잠시 질문 하나 드려도 될까 해서요.",
          words: ["I", "was", "just", "wondering", "if", "I", "could", "ask", "you", "a", "quick", "question"], answers: ["I was just wondering if I could ask you a quick question"],
          feedback: fb("just + 과거 진행 + quick = 삼중 완화.", "I was just wondering if I could ask you a quick question.", "just, quick은 부담을 줄입니다.", "Have you got a minute?", "잠깐 시간 있으세요?"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:politeness-strategies"], source: "유감스럽지만 금요일 회의에는 참석할 수 없을 것 같습니다.",
          answers: ["I'm afraid I won't be able to attend the meeting on Friday", "I'm afraid I will not be able to attend the meeting on Friday", "I'm afraid I won't be able to attend Friday's meeting", "Unfortunately, I won't be able to attend the meeting on Friday", "I'm afraid I will be unable to attend the meeting on Friday", "I'm afraid I'm unable to attend the meeting on Friday"],
          feedback: fb("I'm afraid + won't be able to.", "I'm afraid I won't be able to attend the meeting on Friday.", "can't보다 부드러움.", "I'm afraid I have a prior commitment.", "선약이 있어서요."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 8 exam", titleKo: "8단원 시험",
      objective: "C1 8단원의 격식 이메일 표현, 보고서 어휘, 격식 문법, 수동태와 명사 중심 문체, 공손 전략, 전화 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:inconvenience"], prompt: "Choose the most suitable sentence for a formal apology.",
          options: [
            { text: "Please accept our apologies for any inconvenience this may have caused.", why: "정답." },
            { text: "Sorry about the mess!", why: "Sorry about과 mess는 친한 사이의 말입니다. 공식 사과는 Please accept our apologies로 합니다." },
            { text: "Our bad.", why: "Our bad는 '우리 실수야'라는 속어입니다. 공식 사과는 Please accept our apologies로 합니다." },
          ],
          answer: 0,
          feedback: fb("격식 사과 정형.", "Please accept our apologies for any inconvenience this may have caused.", "may have caused로 완곡.", "We sincerely apologise.", "진심으로 사과드립니다."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:appreciate"], sentence: "Your prompt reply would be greatly ___.",
          answers: ["appreciated"], traps: { appreciate: "would be + 과거분사입니다.", appreciation: "명사는 이 자리에 맞지 않습니다." },
          feedback: fb("would be appreciated (수동).", "Your prompt reply would be greatly appreciated.", "greatly/much 강조.", "prompt reply", "신속한 회신"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:formal-informal-grammar"], sentence: "Could you tell me where is the conference room?",
          answers: ["Could you tell me where the conference room is?", "Could you tell me where the conference room is"],
          feedback: fb("간접 의문문 = 주어 + 동사.", "Could you tell me where the conference room is?", "어순 주의.", "Do you know where …?", "~가 어디인지 아세요?"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:passive-nominal-style"], prompt: "Choose the best sentence for an official notice.",
          options: [
            { text: "Smoking is not permitted anywhere on the premises.", why: "정답. 수동 + 격식 어휘." },
            { text: "Don't smoke here, guys.", why: "guys는 친구를 부르는 말입니다. 공지문은 is not permitted처럼 수동태로 씁니다." },
            { text: "We don't let you smoke.", why: "We don't let you는 말하는 투입니다. 공지문은 is not permitted처럼 수동태로 씁니다." },
          ],
          answer: 0,
          feedback: fb("be not permitted / premises.", "Smoking is not permitted anywhere on the premises.", "premises = 구내.", "is strictly prohibited", "엄격히 금지된다"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:feasible"], sentence: "A ___ study will be carried out before the final decision is made.",
          answers: ["feasibility"], traps: { feasible: "명사 feasibility가 필요합니다.", possible: "고정 표현은 feasibility study입니다." },
          feedback: fb("a feasibility study = 타당성 조사.", "A feasibility study will be carried out.", "형용사 feasible → 명사 feasibility.", "carry out a study", "조사를 수행하다"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: LETTER, question: "What does the writer ask the airline to explain?",
          options: [
            { text: "The cause of the delay", why: "정답." },
            { text: "Why the voucher was €8", why: "불충분하다고만 했습니다." },
            { text: "How to book another flight", why: "다른 항공편 예약은 묻지 않았습니다. if you could explain 뒤의 the cause of the delay가 답입니다." },
          ],
          answer: 0,
          feedback: fb("요청 사항 파악.", "I would also be grateful if you could explain the cause of the delay.", "I would be grateful if you could ….", "the cause of", "~의 원인"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "grammar:politeness-strategies"],
          audio: "I'm afraid there seems to have been a slight misunderstanding about the delivery date.",
          options: ["The speaker is politely saying there was a mistake.", "The speaker is very angry.", "The speaker agrees the date was correct."], answers: ["The speaker is politely saying there was a mistake."],
          feedback: fb("I'm afraid + seems + slight = 삼중 완화.", "there seems to have been a slight misunderstanding", "완료 부정사 to have been.", "a slight misunderstanding", "약간의 오해"),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["grammar:politeness-strategies"], instruction: "Make the request more polite beginning 'I was wondering if'.", source: "Can you help me with the presentation?",
          answers: ["I was wondering if you could help me with the presentation", "I was wondering if you could help me with my presentation", "I was wondering if you might help me with the presentation"],
          feedback: fb("Can you …? → I was wondering if you could ….", "I was wondering if you could help me with the presentation.", "간접 + 과거 진행.", "if you have time", "시간이 되신다면"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["pron:professional-phone-voice"], prompt: "On the phone, how do you clarify the letter 'M' so it isn't confused with 'N'?",
          options: [
            { text: "M for Mike", why: "정답. 단어를 덧붙여 확인." },
            { text: "Say it louder only", why: "크게만 말해도 M/N 구분이 어렵습니다." },
            { text: "Skip the letter", why: "글자를 건너뛰면 철자가 빠져 틀리게 받아 적습니다. M for Mike처럼 아는 단어를 붙이세요." },
          ],
          answer: 0,
          feedback: fb("철자 확인용 단어 (NATO 알파벳: Mike, November).", "M for Mike, N for November", "B/P, M/N, F/S가 특히 혼동됨.", "S for Sierra", "S는 시에라의 S"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:formal-informal-grammar", "vocab:at-your-earliest-convenience"], source: "추가 정보가 필요하시면 가능한 한 빨리 연락 주십시오.",
          answers: ["Should you require any further information, please contact me at your earliest convenience", "If you require any further information, please contact me at your earliest convenience", "Should you need any further information, please contact me at your earliest convenience", "If you need any further information, please contact me as soon as possible", "Should you require further information, please contact me at your earliest convenience", "If you require further information, please contact me as soon as possible"],
          feedback: fb("Should you require … (격식 도치).", "Should you require any further information, please contact me at your earliest convenience.", "격식 이메일의 마무리 문장.", "Please do not hesitate to contact me.", "언제든 연락 주십시오."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "formal-informal-grammar",
      level: "C1",
      title: "Formal vs informal grammar",
      titleKo: "격식 문법과 비격식 문법",
      concept:
        "격식(formal) 문체는 어휘뿐 아니라 문법으로도 만들어집니다. 격식 글에서는 축약형을 쓰지 않고, 직접 의문문 대신 간접 의문문이나 조건문으로 요청하며, 행위자보다 결과를 강조하는 수동태를 자주 쓰고, 관계절에서 전치사를 관계대명사 앞에 둡니다. 비격식 글은 반대로 축약형, 직접 의문문, 문장 끝 전치사, 생략을 자유롭게 씁니다. 같은 내용도 문법을 바꾸면 어조가 완전히 달라집니다.",
      structure: {
        formulas: [
          "축약 X: I'm → I am, can't → cannot / am unable to",
          "요청: Can you …? → Could you …? → I would be grateful if you could …",
          "간접 의문문: When will it arrive? → Could you tell me when it will arrive?",
          "관계절: the person you spoke to → the person to whom you spoke",
          "도치 조건: If you need … → Should you need …",
        ],
        parts: [
          { label: "contractions", ko: "축약형 피하기" },
          { label: "indirect questions", ko: "간접 의문문 (평서 어순)" },
          { label: "preposition + whom/which", ko: "전치사 앞으로" },
          { label: "passive", ko: "수동태로 객관성" },
        ],
        wordOrder: "간접 의문문에서는 의문사 뒤에 주어 + 동사의 평서문 어순을 씁니다: 'Could you tell me where the office is?' (O) / 'where is the office?' (X). 전치사를 앞에 둘 때는 who 대신 whom, that 대신 which를 씁니다: 'the company for which I work', 'the person to whom it may concern'.",
      },
      explanation: [
        {
          heading: "축약형과 요청",
          body:
            "격식 이메일, 편지, 보고서에서는 I'm, can't, won't, it's 같은 축약형을 풀어서 씁니다. 'I'm writing to ask …'은 친근한 업무 메일에서는 괜찮지만, 지원서나 공식 항의 편지에서는 'I am writing to enquire …'가 적절합니다. 요청은 직접성이 낮을수록 격식이 높아집니다. 'Send me the file'(명령) → 'Can you send me the file?' → 'Could you send me the file?' → 'Would it be possible to send me the file?' → 'I would be grateful if you could send me the file.' 순서로 공손함과 격식이 올라갑니다. 'I would appreciate it if you could …'에서 it을 빠뜨리는 실수가 흔하니 주의하세요.",
        },
        {
          heading: "간접 의문문과 관계절",
          body:
            "직접 질문 'When will the order be delivered?'는 업무 메일에서 다소 직설적으로 들립니다. 'Could you tell me when the order will be delivered?' 또는 'I would like to know when the order will be delivered.'처럼 간접 의문문으로 바꾸면 더 정중합니다. 이때 어순이 평서문으로 바뀌는 것이 핵심입니다. 관계절에서 비격식 영어는 전치사를 끝에 둡니다: 'the person you should speak to'. 격식 영어는 전치사를 관계대명사 앞으로 옮깁니다: 'the person to whom you should speak'. 이 구조는 공식 문서, 법률 문서, 학술 글에서 특히 자주 보입니다.",
        },
        {
          heading: "수동태와 도치",
          body:
            "격식 글은 '누가 했는가'보다 '무엇이 일어났는가'에 초점을 둡니다. 'We got your letter'보다 'Your letter has been received'가, 'You must pay within 30 days'보다 'Payment must be made within 30 days'가 공식적입니다. 또한 조건문을 도치하면 격식이 높아집니다. 'If you need any further information'은 'Should you need any further information'으로, 'If I had known'은 'Had I known'으로 바꿀 수 있습니다. 이 구조는 격식 이메일의 마지막 문장에 거의 정형처럼 쓰입니다: 'Should you have any questions, please do not hesitate to contact me.' 다만 같은 글 안에서 격식 수준은 일관되게 유지해야 합니다.",
        },
      ],
      examples: [
        { en: "I am writing to enquire about the position advertised on your website.", ko: "귀사 웹사이트에 게시된 직책에 대해 문의드리고자 합니다.", note: "축약 없음 + enquire" },
        { en: "I would be grateful if you could confirm the date.", ko: "날짜를 확인해 주시면 감사하겠습니다.", note: "격식 요청" },
        { en: "Could you tell me when the order will be delivered?", ko: "주문품이 언제 배송될지 알려 주시겠습니까?", note: "간접 의문문" },
        { en: "The person to whom you should address your complaint is Ms Lee.", ko: "불만을 제기하셔야 할 분은 이 선생님입니다.", note: "전치사 + whom" },
        { en: "Your letter has been received and is being dealt with.", ko: "귀하의 서신을 받았으며 처리 중입니다.", note: "수동태" },
        { en: "Should you have any questions, please do not hesitate to contact me.", ko: "질문이 있으시면 언제든 연락 주십시오.", note: "도치 조건" },
      ],
      mistakes: [
        { wrong: "Could you tell me where is the office?", right: "Could you tell me where the office is?", why: "간접 의문문은 평서문 어순." },
        { wrong: "I would appreciate if you could reply soon.", right: "I would appreciate it if you could reply soon.", why: "appreciate 뒤에 it 필요." },
        { wrong: "The person to who you spoke …", right: "The person to whom you spoke …", why: "전치사 뒤에는 whom." },
      ],
      comparison: {
        title: "비격식 vs 격식 문법",
        headers: ["비격식", "격식"],
        rows: [
          { a: "I'm sorry I can't come.", b: "I regret that I am unable to attend." },
          { a: "Can you send it?", b: "I would be grateful if you could send it." },
          { a: "When does it start?", b: "Could you tell me when it starts?" },
          { a: "the man I talked to", b: "the man to whom I spoke" },
          { a: "If you need help, …", b: "Should you require assistance, …" },
        ],
        summary: "축약형을 풀고, 질문을 간접적으로, 전치사를 앞으로, 행위자를 뒤로 보내면 격식체가 됩니다.",
      },
    },
    {
      id: "passive-nominal-style",
      level: "C1",
      title: "Passive and nominal style",
      titleKo: "수동태와 명사 중심 문체",
      concept:
        "공식 문서, 안내문, 보고서는 수동태와 명사 중심(nominal) 표현을 많이 씁니다. 수동태는 행위자를 생략해 객관적이고 비개인적인 어조를 만들고, 명사 중심 표현은 동사를 명사로 바꿔(decide → make a decision, investigate → carry out an investigation) 문장을 더 공식적으로 만듭니다. 두 가지를 결합하면 'A decision has been taken', 'Payment must be made' 같은 전형적인 공문 문체가 됩니다.",
      structure: {
        formulas: [
          "be + p.p.: Passengers are requested to remain seated.",
          "modal + be + p.p.: Payment must be made within 30 days.",
          "being + p.p.: An investigation is being carried out.",
          "동사 → 동사 + 명사: decide → take/make a decision, pay → make a payment",
          "It is + p.p. + that: It is recommended that …",
        ],
        parts: [
          { label: "passive", ko: "행위자 생략, 결과 강조" },
          { label: "delexical verb + noun", ko: "make/take/carry out + 명사" },
          { label: "impersonal it", ko: "It is expected/recommended that …" },
        ],
        wordOrder: "명사 중심 표현에서는 명사와 어울리는 동사(연어)를 정확히 골라야 합니다: carry out an investigation/research/a survey, make a decision/payment/complaint, take action/measures, give consideration to. 'do an investigation'은 비격식, 'make an investigation'은 어색합니다.",
      },
      explanation: [
        {
          heading: "왜 공문서는 수동태를 쓰는가",
          body:
            "공식 문서의 독자는 누가 행동했는지보다 무엇이 결정되었고 무엇을 해야 하는지에 관심이 있습니다. 'We have decided to close the branch'는 회사의 목소리가 강하게 드러나지만, 'A decision has been taken to close the branch'는 결정 자체에 초점을 둡니다. 안내문에서 'Passengers are requested to remain seated'라고 쓰면 특정 직원이 명령하는 느낌이 사라지고 규칙처럼 들립니다. 또 행위자가 명백하거나(The road is being repaired) 알 수 없거나(My bike was stolen) 중요하지 않을 때도 수동태가 자연스럽습니다. 보고서에서는 'It was found that …', 'A survey was carried out …'처럼 연구자를 숨겨 객관성을 강조합니다.",
        },
        {
          heading: "명사 중심 표현",
          body:
            "동사 하나를 '의미가 약한 동사 + 명사' 조합으로 바꾸면 문장이 더 공식적이고 무겁게 들립니다. decide → make/take a decision, investigate → carry out an investigation, pay → make a payment, consider → give consideration to, improve → make improvements. 이 명사들은 다시 수동태의 주어가 될 수 있어서 'Payment must be made within thirty days', 'Improvements have been made to the system'처럼 행위자 없이도 완전한 문장을 만듭니다. 다만 명사 중심 표현을 지나치게 많이 쓰면 문장이 길고 딱딱해집니다. 이 문제는 11단원의 명사화에서 더 자세히 다룹니다.",
        },
        {
          heading: "수동태의 한계",
          body:
            "수동태는 책임을 흐리게 만들 수 있습니다. 정치인이나 기업이 'Mistakes were made'라고 말하면 누가 실수했는지 밝히지 않아 책임 회피라는 비판을 받습니다. 사과하거나 책임을 인정할 때는 능동태가 더 진정성 있게 들립니다: 'We made a mistake, and we take full responsibility.' 또 수동태 문장이 연속되면 글이 지루해지므로, 행위자가 중요한 문장은 능동태로 써서 균형을 맞추세요. 좋은 공식 문서는 수동태를 무조건 많이 쓰는 글이 아니라, 초점이 결과에 있을 때 수동태를, 책임 주체가 중요할 때 능동태를 고르는 글입니다.",
        },
      ],
      examples: [
        { en: "Passengers are requested to remain seated until the aircraft has stopped.", ko: "승객 여러분께서는 항공기가 완전히 멈출 때까지 자리에 앉아 계시기 바랍니다.", note: "안내문 수동" },
        { en: "Payment must be made within thirty days of the invoice date.", ko: "청구일로부터 30일 이내에 지불해야 합니다.", note: "명사 + 조동사 수동" },
        { en: "A decision has been taken to close the branch.", ko: "지점을 폐쇄하기로 결정되었습니다.", note: "take a decision" },
        { en: "A full investigation is being carried out.", ko: "전면적인 조사가 진행 중입니다.", note: "진행 수동" },
        { en: "Improvements have been made to the booking system.", ko: "예약 시스템이 개선되었습니다.", note: "make improvements" },
        { en: "All applications must be submitted by Friday.", ko: "모든 신청서는 금요일까지 제출해야 합니다.", note: "마감 안내" },
      ],
      mistakes: [
        { wrong: "A decision has been took.", right: "A decision has been taken.", why: "과거분사 taken." },
        { wrong: "An investigation is being made into the incident.", right: "An investigation is being carried out into the incident.", why: "investigation의 연어는 carry out/conduct." },
        { wrong: "(사과문) Mistakes were made.", right: "We made mistakes, and we apologise.", why: "책임을 인정할 때는 능동태가 진정성 있습니다." },
      ],
      comparison: {
        title: "능동·동사 중심 vs 수동·명사 중심",
        headers: ["능동·동사 중심", "수동·명사 중심 (공문)"],
        rows: [
          { a: "We decided to close it.", b: "A decision was taken to close it." },
          { a: "You must pay by Friday.", b: "Payment must be made by Friday." },
          { a: "We are investigating.", b: "An investigation is being carried out." },
          { a: "We improved the system.", b: "Improvements have been made to the system." },
        ],
        summary: "결과와 규칙을 강조할 때는 수동·명사 중심, 책임을 밝힐 때는 능동이 효과적입니다.",
      },
    },
    {
      id: "politeness-strategies",
      level: "C1",
      title: "Politeness strategies",
      titleKo: "공손 전략 (거리 두기와 완화)",
      concept:
        "영어의 공손함은 '얼마나 간접적이고 상대에게 선택지를 주는가'에서 나옵니다. C1 수준에서는 단순히 please를 붙이는 것을 넘어, 과거 시제와 진행형으로 거리를 두고(I was wondering if …), 완화어로 부담을 줄이고(just, a little, possibly), 비인칭 표현으로 비난을 피하고(It seems there may have been a mistake), 나쁜 소식을 부드럽게 전하는(I'm afraid …) 전략을 조합합니다.",
      structure: {
        formulas: [
          "시제 거리 두기: I wonder → I was wondering if you could …",
          "완화어: just, a little, a bit, possibly, slightly, quick",
          "비인칭·수동: You made a mistake → There seems to have been a mistake",
          "나쁜 소식: I'm afraid … / Unfortunately, … / I regret to inform you that …",
          "부분 부정: That's wrong → I'm not sure that's entirely right",
        ],
        parts: [
          { label: "past/progressive", ko: "시간적 거리 = 심리적 거리" },
          { label: "minimisers", ko: "부담을 작게 보이게" },
          { label: "impersonal", ko: "상대를 주어로 두지 않기" },
          { label: "softeners", ko: "I'm afraid, seem, may" },
        ],
        wordOrder: "완화어는 여러 개를 함께 쓸 수 있습니다: 'I was just wondering if I could possibly ask you a quick question.' 다만 너무 많이 겹치면 지나치게 소극적으로 들리므로 상황의 무게에 맞춥니다. Would you mind 뒤에는 -ing, Would you mind if I 뒤에는 과거형이 옵니다: 'Would you mind if I opened the window?'",
      },
      explanation: [
        {
          heading: "과거 시제와 진행형의 거리 두기",
          body:
            "영어에서는 현재의 부탁을 과거형이나 진행형으로 말하면 더 공손해집니다. 'I want to ask …'보다 'I wanted to ask …', 그보다 'I was wondering if I could ask …'가 더 조심스럽습니다. 과거형은 '지금 당장 요구하는 것이 아니라 그냥 생각해 봤던 것'이라는 느낌을 주고, 진행형은 '아직 확정하지 않았다'는 느낌을 줍니다. 그래서 상대가 거절하기 쉬워지고, 그만큼 부탁이 부드러워집니다. 'I was hoping you might be able to help'처럼 might, be able to를 더하면 더욱 간접적입니다. 이 표현들은 시제는 과거지만 의미는 현재라는 점을 기억하세요.",
        },
        {
          heading: "비난 피하기와 나쁜 소식 전하기",
          body:
            "불만을 제기하거나 실수를 지적할 때 'You sent the wrong invoice'처럼 you를 주어로 두면 비난처럼 들립니다. 수동태(I have been sent the wrong invoice), 비인칭(It seems that there has been a mistake), 완곡한 조동사(There may have been a misunderstanding)를 쓰면 문제는 분명히 전달하면서도 상대의 체면을 지켜 줍니다. 나쁜 소식이나 거절은 'I'm afraid …', 'Unfortunately, …'로 시작해 충격을 줄이고, 격식 편지에서는 'I regret to inform you that …'을 씁니다. 가능하면 대안을 함께 제시하는 것이 좋습니다: 'I'm afraid we can't offer a refund, but we would be happy to exchange the item.'",
        },
        {
          heading: "반대 의견을 외교적으로",
          body:
            "회의에서 'That's wrong'이나 'I disagree'는 매우 직설적으로 들립니다. 대신 부분 부정과 완화어를 씁니다: 'I'm not sure that's entirely the case', 'I see your point, but I wonder whether …', 'Wouldn't it be better to …?' 부정 의문문은 제안을 상대의 판단에 맡기는 형태라 공손합니다. 또한 동의할 부분을 먼저 인정하면 반대가 덜 공격적으로 들립니다: 'That's a good point. However, …' 한국어 화자는 직설적인 영어를 '명확하다'고 생각하기 쉽지만, 영어권 업무 문화에서는 이런 완화 전략이 신뢰와 협력의 기본으로 여겨집니다.",
        },
      ],
      examples: [
        { en: "I was wondering if you could possibly extend the deadline.", ko: "혹시 마감을 연장해 주실 수 있을까 해서요.", note: "과거 진행 + possibly" },
        { en: "I'm afraid we are unable to offer a refund in this case.", ko: "유감스럽지만 이번 경우에는 환불해 드릴 수 없습니다.", note: "나쁜 소식 완화" },
        { en: "It seems there may have been a misunderstanding.", ko: "오해가 있었던 것 같습니다.", note: "비인칭 + may" },
        { en: "Would you mind sending me the report again?", ko: "보고서를 다시 보내 주시겠어요?", note: "Would you mind + -ing" },
        { en: "I'm not sure that's entirely the case.", ko: "꼭 그렇지만은 않은 것 같습니다.", note: "부분 부정" },
        { en: "I was just wondering if I could ask you a quick question.", ko: "잠깐 질문 하나 드려도 될까 해서요.", note: "완화어 결합" },
      ],
      mistakes: [
        { wrong: "You sent me the wrong invoice.", right: "It seems that I have been sent the wrong invoice.", why: "you 주어는 비난처럼 들립니다." },
        { wrong: "Would you mind to send it again?", right: "Would you mind sending it again?", why: "mind 뒤에는 -ing." },
        { wrong: "I wonder if you can extend the deadline.", right: "I was wondering if you could extend the deadline.", why: "과거 진행 + could가 더 공손합니다." },
      ],
      comparison: {
        title: "직설 vs 공손",
        headers: ["직설", "공손"],
        rows: [
          { a: "Extend the deadline.", b: "I was wondering if you could possibly extend the deadline." },
          { a: "You made a mistake.", b: "There seems to have been a mistake." },
          { a: "No, we can't.", b: "I'm afraid that won't be possible." },
          { a: "That's wrong.", b: "I'm not sure that's entirely right." },
        ],
        summary: "시제로 거리를 두고, 완화어로 부담을 줄이고, 비인칭으로 체면을 지키세요.",
      },
    },
  ],
  pron: [
    {
      id: "professional-phone-voice",
      level: "C1",
      title: "A professional phone voice",
      titleKo: "전문적인 전화 목소리 (숫자·철자·억양)",
      sounds: [
        { symbol: "0 = oh", label: "전화번호의 0은 보통 oh (zero도 가능)" },
        { symbol: "double", label: "같은 숫자 두 개: double four (영국식)" },
        { symbol: "@ . _", label: "at, dot, underscore" },
        { symbol: "M for Mike", label: "혼동되는 철자 확인" },
      ],
      mouth:
        "전화에서는 얼굴 표정과 몸짓이 전달되지 않으므로 발음을 평소보다 또렷하게 합니다. 특히 자음 끝소리(t, d, k)를 분명히 내고, 숫자 fifteen /fɪfˈtiːn/과 fifty /ˈfɪfti/처럼 혼동되는 쌍은 강세 위치를 과장해서 구별합니다. 미소를 지으며 말하면 입꼬리가 올라가 목소리가 밝고 친절하게 들립니다.",
      voicing:
        "전화 목소리는 평소보다 약간 느리고, 조금 높은 음역에서 시작하는 것이 좋습니다. 인사와 회사명은 상승-하강 억양으로 밝게, 숫자와 철자는 묶음마다 살짝 올려 '아직 더 있다'는 신호를 주고 마지막 묶음에서 내립니다.",
      koreanDifficulty:
        "한국어 화자는 전화번호를 한국식 리듬으로 빠르게 이어 읽거나, 0을 '공'처럼 짧게 처리해 상대가 받아 적기 어려운 경우가 많습니다. 또 M/N, B/V, P/F, L/R처럼 전화로 구별이 어려운 철자를 확인하지 않고 넘어가기 쉽습니다. 'P for Peter', 'B for Bravo'처럼 확인 단어를 미리 준비해 두면 실수를 줄일 수 있습니다.",
      stress:
        "숫자 묶음에서는 각 묶음의 마지막 숫자에 강세를 둡니다: 'oh-two-OH | seven-nine-four-SIX'. -teen과 -ty는 강세로 구별합니다: thirTEEN vs THIRty. 확인할 때는 바뀐 정보에 대조 강세를 줍니다: 'Was that FIFteen or FIFty?'",
      linking:
        "인사 표현은 자연스럽게 연결합니다: 'How_may_I help_you?', 'Could_I take_a message?' 그러나 숫자와 철자는 연결하지 않고 하나씩 또렷하게 끊어 말합니다.",
      intonation:
        "회사명과 이름을 말할 때: 'Good MORNing ↗, Harbour CONsulting ↘.' 확인 질문은 상승조: 'Could I just read that back to you? ↗' 나쁜 소식은 부드러운 하강조: 'I'm afraid she's in a meeting. ↘'",
      examples: [
        { word: "fifteen", ipa: "/ˌfɪfˈtiːn/", ko: "15" },
        { word: "fifty", ipa: "/ˈfɪfti/", ko: "50" },
        { word: "thirteen", ipa: "/ˌθɜːˈtiːn/", ko: "13" },
        { word: "thirty", ipa: "/ˈθɜːti/", ko: "30" },
        { word: "extension", ipa: "/ɪkˈstenʃn/", ko: "내선 번호" },
        { word: "available", ipa: "/əˈveɪləbl/", ko: "통화 가능한" },
        { word: "message", ipa: "/ˈmesɪdʒ/", ko: "메시지" },
        { word: "underscore", ipa: "/ˌʌndəˈskɔː/", ko: "밑줄 기호 _" },
        { word: "hyphen", ipa: "/ˈhaɪfn/", ko: "하이픈 -" },
        { word: "double", ipa: "/ˈdʌbl/", ko: "두 번 반복되는" },
        { word: "speaking", ipa: "/ˈspiːkɪŋ/", ko: "(전화) 접니다" },
      ],
    },
  ],
  vocab: [
    {
      id: "enclose", word: "enclose", ko: "동봉하다", ipa: "/ɪnˈkləʊz/", pos: "verb", level: "B2",
      examples: [
        { en: "Please find enclosed a copy of my CV.", ko: "이력서 사본을 동봉합니다." },
        { en: "I enclose a cheque for £50.", ko: "50파운드 수표를 동봉합니다." },
      ],
      synonyms: ["include", "attach"], antonyms: [], collocations: ["please find enclosed", "enclose a copy", "the enclosed form"],
      mistake: "이메일 파일은 attach, 우편물은 enclose.",
      usage: "편지나 봉투에 함께 넣다.", register: "격식",
    },
    {
      id: "regarding", word: "regarding", ko: "~에 관하여", ipa: "/rɪˈɡɑːdɪŋ/", pos: "preposition", level: "B2",
      examples: [
        { en: "I am writing regarding your advertisement.", ko: "귀하의 광고와 관련하여 연락드립니다." },
        { en: "Regarding your question, the answer is yes.", ko: "질문하신 것에 대해서는, 답은 '그렇다'입니다." },
      ],
      synonyms: ["concerning", "about", "with regard to"], antonyms: [], collocations: ["regarding your enquiry", "questions regarding", "information regarding"],
      mistake: "with regards to보다 with regard to가 표준.",
      usage: "주제를 소개하는 격식 전치사.", register: "격식",
    },
    {
      id: "forthcoming", word: "forthcoming", ko: "다가오는, 곧 있을", ipa: "/ˌfɔːθˈkʌmɪŋ/", pos: "adjective", level: "C1",
      examples: [
        { en: "Details of the forthcoming conference will be sent next week.", ko: "다가오는 학회의 세부 사항은 다음 주에 발송됩니다." },
        { en: "No explanation was forthcoming.", ko: "아무런 설명도 나오지 않았다." },
      ],
      synonyms: ["upcoming", "future", "approaching"], antonyms: ["past", "previous"], collocations: ["the forthcoming election", "forthcoming events", "be forthcoming (제공되다)"],
      mistake: "be forthcoming은 '(도움·정보가) 제공되다' 또는 '(사람이) 솔직한'.",
      usage: "곧 일어날 예정인.", register: "격식",
    },
    {
      id: "inconvenience", word: "inconvenience", ko: "불편", ipa: "/ˌɪnkənˈviːniəns/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "We apologise for any inconvenience caused.", ko: "불편을 끼쳐 드려 죄송합니다." },
        { en: "I hope I haven't inconvenienced you.", ko: "폐를 끼치지 않았기를 바랍니다." },
      ],
      synonyms: ["trouble", "disruption", "nuisance"], antonyms: ["convenience"], collocations: ["apologise for any inconvenience", "cause inconvenience", "a minor inconvenience"],
      mistake: "형용사 inconvenient와 구별.",
      usage: "문제나 어려움을 일으키는 상태.", register: "격식",
    },
    {
      id: "appreciate", word: "appreciate", ko: "감사하다, 진가를 알다", ipa: "/əˈpriːʃieɪt/", pos: "verb", level: "B2",
      examples: [
        { en: "I would appreciate it if you could reply soon.", ko: "빨리 회신해 주시면 감사하겠습니다." },
        { en: "Your help is much appreciated.", ko: "도와주셔서 정말 감사합니다." },
      ],
      synonyms: ["be grateful for", "value"], antonyms: ["take for granted"], collocations: ["I would appreciate it if", "much appreciated", "greatly appreciate"],
      mistake: "appreciate it if … (it 필수).",
      usage: "감사하게 여기다; 가치를 인정하다.",
    },
    {
      id: "at-your-earliest-convenience", word: "at your earliest convenience", ko: "편하신 가장 빠른 때에", ipa: "/ət jər ˌɜːliɪst kənˈviːniəns/", pos: "phrase", level: "C1",
      examples: [
        { en: "Please contact me at your earliest convenience.", ko: "가능한 한 빨리 연락 주시기 바랍니다." },
        { en: "Could you return the form at your earliest convenience?", ko: "가급적 빨리 양식을 회신해 주시겠습니까?" },
      ],
      synonyms: ["as soon as possible", "promptly"], antonyms: [], collocations: ["reply at your earliest convenience", "contact me at your earliest convenience"],
      mistake: "convenience(명사) 형태 고정.",
      usage: "ASAP의 공손한 격식 표현.", register: "격식",
    },
    {
      id: "outline", word: "outline", ko: "개요를 설명하다; 개요", ipa: "/ˈaʊtlaɪn/", pos: "verb / noun", level: "B2",
      examples: [
        { en: "This report outlines the main findings.", ko: "이 보고서는 주요 결과를 개괄한다." },
        { en: "She gave us a brief outline of the plan.", ko: "그녀는 계획의 간략한 개요를 설명했다." },
      ],
      synonyms: ["summarise", "sketch", "describe"], antonyms: ["detail"], collocations: ["outline a plan", "a brief outline", "in outline"],
      mistake: "강세 OUT-line.",
      usage: "주요 사항만 간단히 설명하다.",
    },
    {
      id: "implement", word: "implement", ko: "시행하다, 실행하다", ipa: "/ˈɪmplɪment/", pos: "verb", level: "C1",
      examples: [
        { en: "The new policy will be implemented from January.", ko: "새 정책은 1월부터 시행된다." },
        { en: "We need to implement these changes quickly.", ko: "이 변화를 신속히 실행해야 한다." },
      ],
      synonyms: ["carry out", "put into effect", "introduce"], antonyms: ["abandon"], collocations: ["implement a policy", "implement changes", "fully implemented"],
      mistake: "명사 implementation.",
      usage: "결정된 계획을 실제로 실행하다.", register: "격식",
    },
    {
      id: "recommendation", word: "recommendation", ko: "권고, 추천", ipa: "/ˌrekəmenˈdeɪʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "Our main recommendation is that staff training be improved.", ko: "주요 권고 사항은 직원 교육을 개선하라는 것이다." },
        { en: "I bought it on a friend's recommendation.", ko: "친구 추천으로 그것을 샀다." },
      ],
      synonyms: ["suggestion", "proposal", "advice"], antonyms: [], collocations: ["make a recommendation", "on somebody's recommendation", "a letter of recommendation"],
      mistake: "recommendation that + (should) 동사원형.",
      usage: "가장 좋은 행동 방침에 대한 제안.",
    },
    {
      id: "objective", word: "objective", ko: "목적; 객관적인", ipa: "/əbˈdʒektɪv/", pos: "noun / adjective", level: "B2",
      examples: [
        { en: "The objective of this report is to assess customer satisfaction.", ko: "이 보고서의 목적은 고객 만족도 평가이다." },
        { en: "Try to be objective.", ko: "객관적이 되도록 노력하라." },
      ],
      synonyms: ["aim", "goal", "purpose"], antonyms: ["subjective (형용사)"], collocations: ["main objective", "achieve an objective", "an objective assessment"],
      mistake: "명사(목적)와 형용사(객관적인) 의미 구별.",
      usage: "달성하려는 구체적인 목표.",
    },
    {
      id: "estimate", word: "estimate", ko: "추정하다; 추정치", ipa: "/ˈestɪmeɪt/ (v), /ˈestɪmət/ (n)", pos: "verb / noun", level: "B2",
      examples: [
        { en: "It is estimated that the project will cost two million euros.", ko: "그 프로젝트는 200만 유로가 들 것으로 추산된다." },
        { en: "Can you give me a rough estimate?", ko: "대략적인 견적을 주시겠어요?" },
      ],
      synonyms: ["calculate", "judge", "approximation"], antonyms: [], collocations: ["a rough estimate", "it is estimated that", "conservative estimate"],
      mistake: "동사와 명사의 마지막 음절 발음 차이.",
      usage: "정확하지 않지만 근거를 바탕으로 계산하다.",
    },
    {
      id: "feasible", word: "feasible", ko: "실현 가능한", ipa: "/ˈfiːzəbl/", pos: "adjective", level: "C1",
      examples: [
        { en: "The plan is feasible and can be implemented immediately.", ko: "그 계획은 실현 가능하며 즉시 시행할 수 있다." },
        { en: "It isn't feasible to finish by Friday.", ko: "금요일까지 끝내는 것은 불가능하다." },
      ],
      synonyms: ["practicable", "viable", "achievable"], antonyms: ["unfeasible", "impractical"], collocations: ["technically feasible", "a feasibility study", "economically feasible"],
      mistake: "명사 feasibility.",
      usage: "실제로 실행할 수 있는.", register: "격식",
    },
  ],
};
