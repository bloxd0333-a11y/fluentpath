import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u8";

const UPDATE =
  "Subject: Project update – new booking app (week 6)\nHi everyone,\nHere's a quick update on where we are with the new booking app.\nThe good news is that we've reached our second milestone: the payment system has been set up and tested. The tests were carried out last week by the testing team, and only minor problems were found. These have already been fixed.\nHowever, we have had one setback. The designer who was working on the home screen has left the company, so the design work is now about a week behind schedule. To deal with this, we have taken on a freelance designer, who starts on Monday. I've also asked Mina to draw up a new timeline, which I'll share by Wednesday.\nOverall, we are still on track to launch the app in September, although the beta test may have to move from 1 July to 8 July. Please prioritise any tasks that the design team needs from you this week.\nFinally, Thursday's client meeting has been brought forward to Tuesday at 10 a.m. Please send me your input on the presentation by Monday evening, and I'll follow up with anyone I haven't heard from.\nThanks for all your hard work,\nDaniel";

const WORKPV = "\\b(follow(ing)? up|draw(ing)? up|carr(y|ying) out|set(ting)? up|tak(e|ing) on|put(ting)? forward|bring(ing)? forward|call(ing)? off|sort(ing)? out|look(ing)? into)\\b";

export const b2Unit8: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Workplace phrasal verbs", titleKo: "업무 구동사",
    objective: "회의와 업무 문서에서 표준으로 쓰는 구동사(carry out, draw up, follow up, take on, put forward, step down)를 익힙니다.",
    vocabIds: ["carry-out", "draw-up", "follow-up", "take-on", "put-forward", "step-down"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:carry-out"], prompt: "The marketing team ___ a survey of 1,000 customers last month.",
        options: [
          { text: "carried out", why: "정답. 조사를 실시하다." },
          { text: "stepped down", why: "step down은 '물러나다'입니다. 조사를 실시하다는 carry out a survey입니다." },
          { text: "took on", why: "take on은 일을 맡거나 사람을 고용하는 것입니다. 조사와는 carry out이 짝입니다." },
        ],
        answer: 0,
        feedback: fb("carry out a survey = 조사를 실시하다.", "The team carried out a survey.", "carry out research / tests.", "The tests were carried out in May.", "실험은 5월에 실시되었다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:draw-up"], sentence: "Our lawyer is going to draw ___ the new contract.",
        answers: ["up"], traps: { out: "draw up = 작성하다.", on: "draw up = 작성하다." },
        feedback: fb("draw up a contract = 계약서를 작성하다.", "Our lawyer is going to draw up the contract.", "draw up a plan / list.", "Can you draw up a list?", "목록을 작성해 줄래요?"),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:step-down"], sentence: "After fifteen years as CEO, she has decided to ___ down.",
        answers: ["step"], traps: { stand: "직책에서 물러나다 = step down.", "break": "break down은 고장 나다." },
        feedback: fb("step down = 물러나다.", "She has decided to step down.", "step down as + 직책.", "He stepped down as chair.", "그는 의장직에서 물러났다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:take-on"], sentence: "I'm too busy, so I can't take on it right now.",
        answers: ["I'm too busy, so I can't take it on right now", "I am too busy, so I can't take it on right now", "I'm too busy, so I cannot take it on right now", "I'm too busy so I can't take it on right now"],
        feedback: fb("대명사는 가운데: take it on.", "I can't take it on right now.", "take on it ✗.", "Can you take it on?", "그 일을 맡아 줄 수 있어요?"),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:put-forward"], prompt: "'She put forward an interesting idea.' What did she do?",
        options: [
          { text: "She suggested it.", why: "정답." },
          { text: "She delayed it.", why: "연기는 put off입니다." },
          { text: "She rejected it.", why: "put forward는 아이디어를 '내놓다'입니다. 거절했다면 turned down입니다." },
        ],
        answer: 0,
        feedback: fb("put forward = 제안하다.", "She put forward an interesting idea.", "bring forward는 일정을 앞당기다.", "Several plans were put forward.", "여러 계획이 제안되었다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:follow-up"], ko: "내일 고객에게 후속 연락을 할게요.",
        words: ["I'll", "follow", "up", "with", "the", "client", "tomorrow"], answers: ["I'll follow up with the client tomorrow"],
        feedback: fb("follow up with + 사람.", "I'll follow up with the client tomorrow.", "follow up on + 일.", "I'll follow up on your request.", "요청하신 건 후속 조치할게요."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:take-on"], source: "그 회사는 다음 달에 신입 직원 다섯 명을 채용할 예정이다.",
        answers: ["The company is going to take on five new staff next month", "The company is taking on five new staff next month", "The company will take on five new staff next month", "The company is going to take on five new employees next month", "The company is taking on five new employees next month", "The company is going to hire five new staff next month", "The company is going to hire five new employees next month", "The company is planning to take on five new staff next month", "The company plans to take on five new staff next month", "The company is going to take on five new workers next month", "The company will hire five new employees next month"],
        feedback: fb("take on staff = 직원을 채용하다.", "The company is taking on five new staff next month.", "= hire / employ.", "We're not taking on anyone this year.", "올해는 아무도 채용하지 않는다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Phrasal verbs in formal contexts", titleKo: "업무·격식 상황의 구동사",
    objective: "업무 문서에서 표준인 구동사를 수동태로 쓰고, 대명사·긴 목적어의 위치를 지키며, 구어적인 구동사와 구별합니다.",
    grammarTopicId: "phrasal-verbs-formal",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:phrasal-verbs-formal"], prompt: "The survey ___ in March.",
        options: [
          { text: "was carried out", why: "정답. 수동태 + out." },
          { text: "was carried", why: "out이 없으면 '운반되었다'가 됩니다." },
          { text: "carried out", why: "조사가 스스로 실시하지 않으므로 수동태." },
        ],
        answer: 0,
        feedback: fb("수동태에서도 불변화사 유지.", "The survey was carried out in March.", "be + p.p. + 불변화사.", "The plan was drawn up last year.", "그 계획은 작년에 작성되었다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:phrasal-verbs-formal"], sentence: "Because of the strike, the meeting was called ___.",
        answers: ["off"], traps: { out: "call off = 취소하다.", up: "call up은 전화하다·소집하다." },
        feedback: fb("call off = 취소하다.", "The meeting was called off.", "수동태.", "They called off the trip.", "그들은 여행을 취소했다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:phrasal-verbs-formal"], sentence: "Can you draw up it by Friday?",
        answers: ["Can you draw it up by Friday", "Could you draw it up by Friday"],
        feedback: fb("대명사 = 동사와 불변화사 사이.", "Can you draw it up by Friday?", "draw up it ✗.", "Please send it back.", "그것을 다시 보내 주세요."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:phrasal-verbs-formal"], prompt: "Which phrasal verb is LEAST suitable for a formal report?",
        options: [
          { text: "carry out", why: "업무 표준 구동사입니다." },
          { text: "mess up", why: "정답. 구어적입니다." },
          { text: "set up", why: "업무 표준 구동사입니다." },
        ],
        answer: 1,
        feedback: fb("mess up = 구어.", "The presentation did not go well. (보고서)", "업무 표준: carry out, set up, draw up.", "We made a mistake.", "우리가 실수를 했다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:phrasal-verbs-formal"], instruction: "Rewrite in the passive.", source: "The manager has brought the deadline forward to Friday.",
        answers: ["The deadline has been brought forward to Friday", "The deadline has been brought forward to Friday by the manager"],
        feedback: fb("has been brought forward.", "The deadline has been brought forward to Friday.", "누가 했는지보다 결과.", "The launch has been put back.", "출시가 연기되었다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:phrasal-verbs-formal"], ko: "그녀는 출장비 절감안을 제안했다.",
        words: ["She", "put", "forward", "a", "proposal", "to", "reduce", "travel", "costs"], answers: ["She put forward a proposal to reduce travel costs"],
        feedback: fb("긴 목적어 = 불변화사 뒤.", "She put forward a proposal to reduce travel costs.", "put a proposal … forward ✗.", "He put forward a new idea.", "그는 새 아이디어를 제안했다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:phrasal-verbs-formal"], source: "회의가 화요일로 앞당겨졌다.",
        answers: ["The meeting has been brought forward to Tuesday", "The meeting was brought forward to Tuesday", "The meeting has been moved forward to Tuesday", "The meeting was moved forward to Tuesday", "The meeting has been moved up to Tuesday", "The meeting was moved up to Tuesday", "The meeting has been brought forward to Tuesday."],
        feedback: fb("bring forward = 앞당기다.", "The meeting has been brought forward to Tuesday.", "반대: put back / postpone.", "Can we bring it forward?", "그걸 앞당길 수 있을까요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: phrasal verb stress at work", titleKo: "발음: 구동사 명사 강세",
    objective: "구동사가 동사일 때는 불변화사에(set UP), 명사일 때는 첫 부분에(SETup) 강세를 두어 회의에서 정확히 말합니다.",
    pronunciationId: "phrasal-noun-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:phrasal-noun-stress"], prompt: "'We had a breakdown on the motorway.' Where is the stress in 'breakdown'?",
        options: [
          { text: "BREAKdown", why: "정답. 명사는 첫 부분." },
          { text: "breakDOWN", why: "동사 break DOWN의 강세입니다." },
          { text: "No stress", why: "강세가 없는 단어는 아닙니다. 명사 breakdown은 앞의 BREAK를 강하게 읽습니다." },
        ],
        answer: 0,
        feedback: fb("명사 = 앞 강세.", "We had a BREAKdown.", "동사: The car broke DOWN.", "It was a big SETback.", "큰 차질이었다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:phrasal-noun-stress"], prompt: "In which sentence is 'follow up' a VERB (stress on UP)?",
        options: [
          { text: "I'll send a follow-up email.", why: "형용사처럼 쓰인 명사형입니다." },
          { text: "I'll follow up next week.", why: "정답. 동사 → follow UP." },
          { text: "Thanks for the follow-up.", why: "the 뒤에 있으므로 명사이고 앞의 FOLlow를 강하게 읽습니다. 동사는 뒤의 UP이 강합니다." },
        ],
        answer: 1,
        feedback: fb("동사 = 불변화사 강세.", "I'll follow UP next week.", "명사: a FOLLow-up.", "Let's set UP a meeting.", "회의를 잡읍시다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:phrasal-noun-stress", "listening"],
        audio: "The takeover was announced this morning.",
        answers: ["The takeover was announced this morning.", "The takeover was announced this morning"],
        feedback: fb("TAKEover (명사).", "the TAKEover was anNOUNCED this MORNing", "take OVER (동사).", "They took OVER the company.", "그들이 회사를 인수했다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:phrasal-noun-stress", "listening"],
        audio: "There was a really good turnout.", options: ["There was a really good turnout.", "There was a really good turn out."], answers: ["There was a really good turnout."],
        feedback: fb("TURNout = 참석자 수 (명사).", "a REALly GOOD TURNout", "명사는 붙여 씀.", "Lots of people turned OUT.", "많은 사람이 참석했다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:phrasal-noun-stress", "speaking"],
        target: "We need to set up the room before the meeting.",
        feedback: fb("동사 set UP.", "we NEED to set UP the ROOM before the MEETing ↘", "불변화사 강세.", "Can you set it UP?", "그거 설치해 줄래요?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:phrasal-noun-stress", "speaking"],
        target: "The setup took an hour, but the breakdown of costs was ready on time.",
        feedback: fb("명사 SETup, BREAKdown.", "the SETup took an HOUR ↘↗ | but the BREAKdown of COSTS was READy on TIME ↘", "명사 = 앞 강세.", "The outcome was positive.", "결과는 긍정적이었다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
    title: "Run a team meeting", titleKo: "말하기: 팀 회의 진행",
    objective: "팀 회의를 진행하며 프로젝트 진행 상황을 보고하고, 문제의 해결책을 제안하고, 일정을 조정하고, 실행 항목을 정리합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:on-track"],
        target: "Right, let's get started. First, I'd like to look at where we are with the project.",
        feedback: fb("회의 시작 표현.", "RIGHT ↘ | let's get STARTed ↘ | FIRST ↗ | i'd like to LOOK at where we ARE with the PROJect ↘", "where we are with = 진행 상황.", "Let's get down to business.", "본론으로 들어갑시다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:on-track", "vocab:behind-schedule"],
        target: "Team member: So, how's the project going?", promptKo: "on track / behind schedule / ahead of schedule / milestone 등으로 진행 상황을 말하세요.",
        requirements: [
          { pattern: "\\b(on track|behind schedule|ahead of schedule|on schedule|milestone|delayed|setback|deadline)\\b", label: "일정 표현" },
        ],
        feedback: fb("진행 상황 = 일정 표현.", "We're mostly on track. We reached our second milestone last week, but the design work is a few days behind schedule.", "좋은 소식 → 문제.", "We're slightly behind schedule.", "일정보다 약간 늦어졌어요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:take-on", "vocab:allocate"],
        target: "Team member: The designer is off sick for two weeks. What should we do?", promptKo: "take on / allocate / bring in / ask … to cover 등으로 해결책을 제안하세요.",
        requirements: [
          { pattern: "\\b(take on|taking on|bring in|hire|allocate|reallocate|assign|ask|cover|postpone|put back|push back|prioritise|prioritize)\\b", label: "해결책 표현" },
        ],
        feedback: fb("문제 → 해결책.", "Let's take on a freelancer for two weeks, and I'll allocate some of the simpler tasks to Jun.", "제안은 Let's / We could.", "We could ask Mina to cover.", "미나에게 대신 맡아 달라고 할 수 있어요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:phrasal-verbs-formal"],
        target: "Team member: Should we cancel Friday's client meeting or move it?", promptKo: "call off / bring forward / put back / postpone / reschedule로 일정 결정을 말하세요.",
        requirements: [
          { pattern: "\\b(call(ing)? off|called off|bring (it )?forward|brought forward|put (it )?back|push (it )?back|postpone|move it|reschedule|put (it )?off)\\b", label: "일정 변경 표현" },
        ],
        feedback: fb("일정 변경 구동사.", "Let's not call it off. I think we should put it back to next Wednesday, when the new designs are ready.", "call off = 취소, put back = 연기.", "Can we bring it forward to Thursday?", "목요일로 앞당길 수 있을까요?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:follow-up", "vocab:draw-up"],
        target: "Team member: OK. So what are the action points?", promptKo: "follow up / draw up / send / prioritise 등으로 누가 무엇을 할지 정리하세요.",
        requirements: [
          { pattern: WORKPV + "|\\b(send|prioritise|prioritize|check|update|contact)\\b", label: "실행 항목 표현" },
        ],
        feedback: fb("누가 + 무엇을 + 언제.", "Mina will draw up a new timeline by Wednesday, I'll follow up with the client today, and everyone should prioritise design tasks.", "action points = 실행 항목.", "I'll send the minutes this afternoon.", "오늘 오후에 회의록을 보낼게요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Projects and deadlines", titleKo: "프로젝트와 마감 어휘",
    objective: "프로젝트 관리에서 쓰는 표현(milestone, deliverable, behind schedule, on track, prioritise, allocate)을 익힙니다.",
    vocabIds: ["milestone", "deliverable", "behind-schedule", "on-track", "prioritise", "allocate"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:behind-schedule"], prompt: "The work should have finished last week, but it hasn't. The project is ___.",
        options: [
          { text: "behind schedule", why: "정답." },
          { text: "ahead of schedule", why: "ahead of schedule은 예정보다 빠른 것입니다. 지난주에 끝났어야 하니 behind입니다." },
          { text: "on track", why: "계획대로 진행 중이라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("behind schedule = 일정보다 늦은.", "The project is behind schedule.", "ahead of / on schedule.", "We're running behind schedule.", "일정보다 늦게 진행되고 있다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:on-track"], sentence: "Don't worry – we're still on ___ to finish by June.",
        answers: ["track", "course", "schedule"], traps: { time: "on time은 '제시간에'이며 to + 동사와 쓰지 않습니다.", way: "on track to + 원형." },
        feedback: fb("on track to + 원형.", "We're still on track to finish by June.", "back on track.", "We're back on track.", "다시 정상 궤도에 올랐다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:allocate"], sentence: "More money has been ___ to the marketing budget.",
        answers: ["allocated", "assigned", "given"], traps: { allocate: "has been + 과거분사.", located: "located는 위치한." },
        feedback: fb("allocate A to B.", "More money has been allocated to marketing.", "명사 allocation.", "We allocated two hours to it.", "그 일에 두 시간을 배정했다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:prioritise"], sentence: "Customer safety is our first prioritise.",
        answers: ["Customer safety is our top priority", "Customer safety is our first priority", "Customer safety is our main priority", "Customer safety is our highest priority"],
        feedback: fb("명사 = priority.", "Customer safety is our top priority.", "동사 prioritise.", "We prioritise safety.", "우리는 안전을 최우선으로 한다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:milestone"], prompt: "'Finishing the prototype was an important milestone.' 'Milestone' means ___.",
        options: [
          { text: "a key stage in a project", why: "정답." },
          { text: "a heavy stone", why: "원래 뜻(거리 표지석)이지만 여기서는 비유입니다." },
          { text: "a problem", why: "문제가 아니라 중요한 단계를 마쳤다는 표시입니다. 문제는 setback이라고 합니다." },
        ],
        answer: 0,
        feedback: fb("milestone = 중요한 단계.", "It was an important milestone.", "reach a milestone.", "We reached a major milestone.", "우리는 중요한 단계에 도달했다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:deliverable"], ko: "이번 단계의 주요 산출물은 작동하는 앱이다.",
        words: ["The", "main", "deliverable", "for", "this", "stage", "is", "a", "working", "app"], answers: ["The main deliverable for this stage is a working app"],
        feedback: fb("deliverable = 산출물.", "The main deliverable for this stage is a working app.", "보통 복수 deliverables.", "List the key deliverables.", "주요 산출물을 나열하세요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:behind-schedule", "vocab:prioritise"], source: "우리가 일정보다 늦어졌으니 업무의 우선순위를 정해야 한다.",
        answers: ["We're behind schedule, so we need to prioritise our tasks", "We are behind schedule, so we need to prioritise our tasks", "We're behind schedule, so we need to prioritize our tasks", "We are behind schedule, so we need to prioritize our tasks", "We're behind schedule, so we have to prioritise our tasks", "Because we're behind schedule, we need to prioritise our tasks", "Since we're behind schedule, we need to prioritise our tasks", "We've fallen behind schedule, so we need to prioritise our tasks", "We're behind schedule, so we need to prioritise our work", "We're behind schedule so we need to prioritise our tasks", "We're behind schedule, so we need to prioritise tasks"],
        feedback: fb("behind schedule + prioritise.", "We're behind schedule, so we need to prioritise our tasks.", "영 -ise / 미 -ize.", "Let's prioritise the urgent jobs.", "급한 일부터 우선 처리합시다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Replacing phrasal verbs in writing", titleKo: "보고서에서 구동사 바꾸기",
    objective: "deal with → address, get rid of → eliminate, come up with → devise처럼 보고서에서 구동사를 격식 동사로 바꾸고, 수동태와 명사화를 함께 씁니다.",
    grammarTopicId: "formal-verb-replacements",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:formal-verb-replacements"], prompt: "Formal report: 'All complaints were ___ within 48 hours.' (= dealt with)",
        options: [
          { text: "addressed", why: "정답." },
          { text: "addressed with", why: "with를 남기지 않습니다." },
          { text: "sorted", why: "sorted out의 일부만 쓰면 뜻이 달라집니다." },
        ],
        answer: 0,
        feedback: fb("deal with → address.", "All complaints were addressed within 48 hours.", "전치사 삭제.", "The issue must be addressed.", "그 문제는 해결되어야 한다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:formal-verb-replacements"], sentence: "We need to ___ unnecessary meetings. (= get rid of)",
        answers: ["eliminate", "remove", "cut"], traps: { "eliminate of": "eliminate 뒤에 of ✗.", rid: "get rid of → eliminate." },
        feedback: fb("get rid of → eliminate.", "We need to eliminate unnecessary meetings.", "of 없이.", "Waste should be eliminated.", "낭비는 없애야 한다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:formal-verb-replacements"], sentence: "The board will discuss about the budget on Monday.",
        answers: ["The board will discuss the budget on Monday"],
        feedback: fb("discuss = 타동사 (about ✗).", "The board will discuss the budget on Monday.", "= talk about.", "We discussed the plan.", "우리는 그 계획을 논의했다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:formal-verb-replacements"], prompt: "Which is the most formal version of 'We'll look into why sales went down'?",
        options: [
          { text: "We'll check out why sales dropped.", why: "check out과 dropped는 여전히 대화체입니다. 가장 격식 있는 것은 명사형과 수동태를 쓴 문장입니다." },
          { text: "The reasons for the decline in sales will be investigated.", why: "정답. 격식 동사 + 수동태 + 명사화." },
          { text: "Sales went down and we'll see.", why: "and we'll see는 대화체이고 조사한다는 뜻도 흐릿합니다. investigate를 쓴 문장이 격식체입니다." },
        ],
        answer: 1,
        feedback: fb("look into → investigate + 명사화.", "The reasons for the decline in sales will be investigated.", "go down → decline.", "The causes will be examined.", "원인이 검토될 것이다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:formal-verb-replacements"], instruction: "Rewrite formally using 'reviewed' in the passive.", source: "Someone needs to go over the figures again.",
        answers: ["The figures need to be reviewed again", "The figures need reviewing again", "The figures must be reviewed again", "The figures should be reviewed again"],
        feedback: fb("go over → review + 수동태.", "The figures need to be reviewed again.", "someone 생략.", "The contract will be reviewed.", "계약서는 검토될 것이다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:formal-verb-replacements"], ko: "에너지 비용이 크게 감소했다.",
        words: ["There", "has", "been", "a", "significant", "reduction", "in", "energy", "costs"], answers: ["There has been a significant reduction in energy costs"],
        feedback: fb("명사화: cut down → a reduction in.", "There has been a significant reduction in energy costs.", "a reduction / an increase in + 명사.", "There was an increase in sales.", "매출이 증가했다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:formal-verb-replacements"], source: "팀은 주문 추적을 위한 새로운 시스템을 고안했다. (격식체)",
        answers: ["The team devised a new system for tracking orders", "The team has devised a new system for tracking orders", "The team developed a new system for tracking orders", "The team has developed a new system for tracking orders", "The team devised a new system to track orders", "The team designed a new system for tracking orders", "The team created a new system for tracking orders", "The team developed a new system to track orders", "A new system for tracking orders was devised by the team"],
        feedback: fb("come up with → devise / develop.", "The team devised a new system for tracking orders.", "격식 동사.", "They devised a new method.", "그들은 새로운 방법을 고안했다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: a project update", titleKo: "읽기: 프로젝트 진행 보고",
    objective: "팀장의 프로젝트 진행 보고 이메일을 읽고, 좋은 소식·차질·해결책·일정 변경·요청 사항을 구분하며 업무용 구동사와 명사형을 이해합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:milestone"], passage: UPDATE, question: "What is the good news?",
        options: [
          { text: "The app has already launched.", why: "출시는 9월 예정입니다." },
          { text: "The payment system has been set up and tested.", why: "정답: 두 번째 단계 달성." },
          { text: "The designer got a promotion.", why: "디자이너는 퇴사했습니다." },
        ],
        answer: 1,
        feedback: fb("reach a milestone = 중요한 단계 달성.", "we've reached our second milestone: the payment system has been set up and tested", "has been set up (수동).", "The system has been set up.", "시스템이 구축되었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:phrasal-nouns"], passage: UPDATE, question: "What was the 'setback'?",
        options: [
          { text: "The designer left, so design work is about a week behind schedule.", why: "정답." },
          { text: "The tests failed completely.", why: "사소한 문제만 발견되었습니다." },
          { text: "The client cancelled the project.", why: "고객이 취소했다는 말은 없습니다. we have had one setback 바로 다음 문장이 그 내용입니다." },
        ],
        answer: 0,
        feedback: fb("setback = 차질.", "we have had one setback … behind schedule", "set back(동사) → setback(명사).", "It was a minor setback.", "사소한 차질이었다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:take-on", "vocab:draw-up"], passage: UPDATE, question: "What has Daniel done to deal with the problem?",
        options: [
          { text: "Taken on a freelance designer and asked Mina to draw up a new timeline", why: "정답." },
          { text: "Called off the project", why: "프로젝트를 취소하지 않았습니다. To deal with this 뒤의 taken on a freelance designer를 보세요." },
          { text: "Stepped down as team leader", why: "팀장에서 물러난 것이 아닙니다. take on(고용하다)과 step down(물러나다)을 구별하세요." },
        ],
        answer: 0,
        feedback: fb("take on = 고용하다 / draw up = 작성하다.", "we have taken on a freelance designer … asked Mina to draw up a new timeline", "해결책.", "We've taken on extra help.", "추가 인력을 채용했다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:on-track"], passage: UPDATE, question: "Is the September launch still possible?",
        options: [
          { text: "Yes – they are still on track, although the beta test may move by a week.", why: "정답." },
          { text: "No – it has been called off.", why: "취소되지 않았습니다. we are still on track to launch the app in September라고 했습니다." },
          { text: "No – it has been moved to December.", why: "12월은 나오지 않습니다. 미뤄질 수 있는 것은 출시가 아니라 베타 테스트입니다." },
        ],
        answer: 0,
        feedback: fb("on track to + 원형.", "we are still on track to launch the app in September", "although = 단서.", "We're on track to hit our target.", "목표를 달성할 수 있도록 순조롭게 가고 있다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:phrasal-verbs-formal"], passage: UPDATE, question: "What has happened to Thursday's client meeting?",
        options: [
          { text: "It has been moved earlier, to Tuesday.", why: "정답. brought forward = 앞당겨짐." },
          { text: "It has been postponed to next week.", why: "연기가 아니라 앞당김입니다." },
          { text: "It has been cancelled.", why: "취소는 called off." },
        ],
        answer: 0,
        feedback: fb("bring forward = 앞당기다.", "Thursday's client meeting has been brought forward to Tuesday", "put back / postpone = 미루다.", "The deadline has been brought forward.", "마감이 앞당겨졌다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:phrasal-nouns"], source: "Please send me your input on the presentation by Monday evening.",
        answers: ["월요일 저녁까지 발표에 대한 의견을 보내 주세요", "월요일 저녁까지 프레젠테이션에 대한 의견을 보내 주세요", "발표에 대한 여러분의 의견을 월요일 저녁까지 보내 주세요", "월요일 저녁까지 발표 자료에 대한 의견을 보내 주세요", "프레젠테이션에 대한 의견을 월요일 저녁까지 저에게 보내 주세요", "월요일 저녁까지 프레젠테이션에 대한 여러분의 의견을 보내 주십시오"],
        feedback: fb("input = 의견 (put in → input).", "your input on the presentation", "by = ~까지.", "Thanks for your input.", "의견 주셔서 감사합니다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a conference call", titleKo: "듣기: 전화 회의",
    objective: "연습용 가상 전화 회의를 듣고, 공급 지연 문제와 제안, 일정 조정, 연결 문제 표현(you broke up)을 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening"],
        audio: "Hi everyone, can you all hear me? Let's get started. The main thing today is the delivery deadline.",
        answers: ["Hi everyone, can you all hear me? Let's get started. The main thing today is the delivery deadline.", "Hi everyone, can you all hear me? Let's get started. The main thing today is the delivery deadline", "Hi everyone can you all hear me? Let's get started. The main thing today is the delivery deadline", "Hi, everyone, can you all hear me? Let's get started. The main thing today is the delivery deadline"],
        feedback: fb("전화 회의 시작.", "Can you all hear me? Let's get started.", "the main thing = 핵심 안건.", "Can everyone see my screen?", "모두 제 화면 보이시나요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:phrasal-nouns"],
        audio: "Unfortunately, the supplier has had a setback, so the parts will arrive three days late.",
        options: ["The parts will be late because of a problem at the supplier.", "The parts have already arrived.", "The supplier has cancelled the order."], answers: ["The parts will be late because of a problem at the supplier."],
        feedback: fb("setback = 차질.", "the supplier has had a setback", "three days late.", "We've had a small setback.", "작은 차질이 생겼다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:put-forward"],
        audio: "I'd like to put forward a suggestion. Why don't we split the order into two deliveries?",
        options: ["The speaker suggests delivering the order in two parts.", "The speaker wants to cancel the order.", "The speaker wants a bigger order."], answers: ["The speaker suggests delivering the order in two parts."],
        feedback: fb("put forward a suggestion = 제안하다.", "I'd like to put forward a suggestion.", "split into = ~로 나누다.", "Can I put forward an idea?", "제가 아이디어 하나 제안해도 될까요?"),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:draw-up"],
        audio: "Could someone draw up a revised schedule and send it round by Friday?",
        answers: ["Could someone draw up a revised schedule and send it round by Friday?", "Could someone draw up a revised schedule and send it round by Friday", "Could someone draw up a revised schedule and send it around by Friday"],
        feedback: fb("draw up + send it round.", "draw up a revised schedule and send it round", "send round = 돌리다, 공유하다.", "I'll send it round later.", "나중에 공유할게요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "Sorry, you broke up there for a second. Could you repeat the last part?",
        options: ["The speaker couldn't hear part of the message because of a bad connection.", "The speaker ended a relationship.", "The speaker broke something."], answers: ["The speaker couldn't hear part of the message because of a bad connection."],
        feedback: fb("you broke up = 소리가 끊겼다 (통화).", "Sorry, you broke up there.", "통화 중 연결 문제.", "You're breaking up.", "소리가 끊겨요."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:phrasal-verbs-formal"],
        target: "Manager: Before we finish, can you summarise the next steps and who will do what?", promptKo: "업무 구동사(follow up, draw up, carry out, set up 등) 하나 이상과 will / 'll로 다음 단계를 정리하세요.",
        requirements: [
          { pattern: WORKPV, label: "업무 구동사" },
          { pattern: "\\b(will|'ll|’ll|going to)\\b", label: "미래 표현" },
        ],
        feedback: fb("누가 + 무엇을 + 언제.", "Sure. I'll follow up with the supplier today, Jin will draw up the revised schedule, and we'll meet again on Friday.", "실행 항목 정리.", "I'll set up a follow-up call.", "후속 통화 일정을 잡을게요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a meeting summary", titleKo: "쓰기: 회의 요약",
    objective: "참석자 → 논의 사항 → 결정 사항 → 실행 항목 순서로, 업무용 구동사(수동태 포함)와 명사형을 사용해 회의 요약 이메일을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:formal-verb-replacements"], prompt: "Which sentence is best for a meeting summary sent to senior managers?",
        options: [
          { text: "We kind of messed up the timeline, sorry!", why: "messed up과 sorry!는 동료와 말할 때 쓰는 표현입니다. 임원에게는 사실을 수동태로 간결하게 쓰세요." },
          { text: "The timeline was reviewed and a revised version will be drawn up by Friday.", why: "정답. 격식 + 업무 구동사." },
          { text: "Timeline bad. Fixing.", why: "완전한 문장이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("회의 요약 = 객관적 + 수동태.", "The timeline was reviewed and a revised version will be drawn up by Friday.", "누가 했는지보다 결정 사항.", "It was agreed that …", "~하기로 합의되었다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:phrasal-nouns"], sentence: "I will send a follow up email to the client.",
        answers: ["I will send a follow-up email to the client", "I'll send a follow-up email to the client"],
        feedback: fb("명사·형용사 = follow-up (하이픈).", "I will send a follow-up email to the client.", "동사는 follow up.", "We need a follow-up meeting.", "후속 회의가 필요하다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:phrasal-verbs-formal", "grammar:phrasal-nouns", "grammar:formal-verb-replacements"],
        prompt: "Write a short email summarising a team meeting about a project that is slightly behind schedule (8–11 sentences).",
        promptKo: "일정이 약간 늦어진 프로젝트에 관한 팀 회의를 요약하는 이메일을 8~11문장으로 쓰세요. 업무 구동사의 수동태(was carried out / has been brought forward 등) 한 번, 구동사 명사(follow-up / setback / outcome / input) 한 번, 일정 표현(on track / behind schedule / milestone / deadline) 한 번, 'Action points' 또는 'Next steps'를 넣으세요.",
        minWords: 100,
        requirements: [
          { pattern: "\\b(was|were|has been|have been|will be|is being) (carried out|drawn up|called off|brought forward|put forward|set up|taken on|followed up|put back|put off|postponed|reviewed|addressed)\\b", label: "업무 동사 수동태" },
          { pattern: "\\b(follow-up|setback|outcome|input|breakdown|turnout|cutback|takeover|check-in)\\b", label: "구동사 명사" },
          { pattern: "\\b(on track|behind schedule|ahead of schedule|milestone|deadline)\\b", label: "일정 표현" },
          { pattern: "\\b(action points|next steps|action items)\\b", label: "실행 항목" },
        ],
        sample: "Subject: Summary of today's project meeting\nHi all,\nThank you for attending today's meeting. Here is a short summary.\nFirst, we reviewed progress on the website redesign. The user testing was carried out last week, and the outcome was generally positive. However, we have had one setback: the new photos will arrive late, so we are about five days behind schedule.\nIt was agreed that we are still on track to meet the final deadline of 30 June, as long as the photos arrive by next Friday. The client presentation has been brought forward to Monday, so please send your input on the slides by Thursday.\nAction points:\n- Sara will draw up a revised timeline by Wednesday.\n- Tom will follow up with the photographer today.\n- I will send a follow-up email to the client after the presentation.\nBest regards,\nJisoo",
        feedback: fb("참석 감사 → 논의 → 결정 → 실행 항목.", "The testing was carried out … the outcome was … It was agreed that … Action points:", "실행 항목은 목록으로.", "Please let me know if I've missed anything.", "빠진 내용이 있으면 알려 주세요."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Nouns from phrasal verbs", titleKo: "구동사에서 온 명사",
    objective: "breakdown, setback, turnout, follow-up, outcome, input 같은 구동사 명사의 뜻과 철자, 강세를 익히고 동사형과 구별합니다.",
    grammarTopicId: "phrasal-nouns",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:phrasal-nouns"], prompt: "Could you send me a ___ of the costs? (= a detailed list)",
        options: [
          { text: "breakdown", why: "정답. 세부 내역." },
          { text: "setback", why: "setback은 '차질'입니다. 비용을 항목별로 나눈 내역은 breakdown입니다." },
          { text: "turnout", why: "turnout은 '참석자 수'입니다. 비용을 항목별로 나눈 내역은 breakdown입니다." },
        ],
        answer: 0,
        feedback: fb("a breakdown of + 명사 = 세부 내역.", "Could you send me a breakdown of the costs?", "다른 뜻: 고장, 결렬.", "There was a breakdown in talks.", "협상이 결렬되었다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:phrasal-nouns"], sentence: "What was the ___ of the negotiations? (= result)",
        answers: ["outcome", "result"], traps: { "out come": "한 단어 outcome.", income: "income은 소득입니다." },
        feedback: fb("outcome ← come out.", "What was the outcome of the negotiations?", "불변화사가 앞.", "The outcome was positive.", "결과는 긍정적이었다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:phrasal-nouns"], sentence: "We need to follow-up with the customer tomorrow.",
        answers: ["We need to follow up with the customer tomorrow"],
        feedback: fb("동사 = follow up (띄어 쓰기).", "We need to follow up with the customer tomorrow.", "명사 = follow-up.", "Let's set up a meeting.", "회의를 잡읍시다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:phrasal-nouns"], prompt: "'There was a high turnout at the election.' 'Turnout' means ___.",
        options: [
          { text: "the number of people who came / voted", why: "정답." },
          { text: "a change of direction", why: "그것은 turn이나 U-turn입니다." },
          { text: "a result", why: "결과는 outcome." },
        ],
        answer: 0,
        feedback: fb("turnout ← turn out(참석하다).", "There was a high turnout.", "voter turnout = 투표율.", "The turnout was low.", "참석률이 낮았다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:phrasal-nouns"], instruction: "Rewrite using the noun 'setback'.", source: "The bad weather set the project back.",
        answers: ["The bad weather was a setback for the project", "The bad weather caused a setback for the project", "The bad weather was a setback to the project", "The bad weather caused a setback to the project", "The project suffered a setback because of the bad weather"],
        feedback: fb("set back → a setback.", "The bad weather was a setback for the project.", "명사는 붙여 씀.", "We've had a few setbacks.", "몇 가지 차질이 있었다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:phrasal-nouns"], ko: "새 디자인에 대한 의견을 주시면 감사하겠습니다.",
        words: ["We", "would", "welcome", "your", "input", "on", "the", "new", "design"], answers: ["We would welcome your input on the new design"],
        feedback: fb("input on + 명사 = ~에 대한 의견.", "We would welcome your input on the new design.", "input ← put in.", "Thanks for your input.", "의견 감사합니다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:phrasal-nouns"], source: "계약을 잃은 것은 팀에게 큰 차질이었다.",
        answers: ["Losing the contract was a major setback for the team", "Losing the contract was a big setback for the team", "Losing the contract was a serious setback for the team", "Losing the contract was a huge setback for the team", "Losing the contract was a major setback to the team", "Losing the contract was a big setback to the team", "Losing the contract was a significant setback for the team"],
        feedback: fb("a major setback for + 대상.", "Losing the contract was a major setback for the team.", "동명사 주어.", "It was a setback, not a disaster.", "그것은 재앙이 아니라 차질이었다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 8 exam", titleKo: "8단원 시험",
    objective: "B2 8단원의 업무 구동사·프로젝트 어휘, 격식 상황의 구동사, 격식 동사로 바꾸기, 구동사 명사, 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:phrasal-verbs-formal"], sentence: "The tests were carried ___ by an independent lab.",
        answers: ["out"], traps: { on: "carry on은 계속하다.", off: "carry off는 다른 뜻입니다." },
        feedback: fb("was carried out.", "The tests were carried out by an independent lab.", "수동태 + out.", "Research is being carried out.", "연구가 진행 중이다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:formal-verb-replacements"], prompt: "Choose the correct formal sentence.",
        options: [
          { text: "We discussed about the problem.", why: "discuss about ✗." },
          { text: "The problem was addressed with.", why: "address with ✗." },
          { text: "The problem was discussed and addressed.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("격식 동사는 전치사 없이.", "The problem was discussed and addressed.", "discuss / address + 목적어.", "We discussed the issue.", "우리는 그 문제를 논의했다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:take-on"], sentence: "The new manager is taking on it next week.",
        answers: ["The new manager is taking it on next week", "The new manager will take it on next week"],
        feedback: fb("대명사는 가운데.", "The new manager is taking it on next week.", "take on it ✗.", "I'll take it on.", "제가 맡을게요."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:behind-schedule"], sentence: "We're two weeks ___ schedule, so we need more people.",
        answers: ["behind"], traps: { ahead: "더 많은 인력이 필요하다면 늦어진 것입니다.", on: "on schedule = 예정대로." },
        feedback: fb("behind schedule.", "We're two weeks behind schedule.", "ahead of / on schedule.", "We're ahead of schedule!", "일정보다 앞서 있어요!"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:phrasal-nouns"], prompt: "Which word is spelled correctly as a NOUN?",
        options: [
          { text: "a break down", why: "띄어 쓰면 동사 break down이 됩니다. 명사는 붙여서 breakdown으로 씁니다." },
          { text: "a breakdown", why: "정답." },
          { text: "a break-down-of", why: "of까지 하이픈으로 묶지 않습니다. 명사는 breakdown 한 단어입니다." },
        ],
        answer: 1,
        feedback: fb("명사 = breakdown.", "a breakdown of the costs", "동사 = break down.", "The car broke down.", "차가 고장 났다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:formal-verb-replacements"], instruction: "Rewrite formally using 'eliminated' in the passive.", source: "We should get rid of these old systems.",
        answers: ["These old systems should be eliminated", "These outdated systems should be eliminated"],
        feedback: fb("get rid of → eliminate + 수동태.", "These old systems should be eliminated.", "of 삭제.", "Errors must be eliminated.", "오류는 제거되어야 한다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:phrasal-noun-stress"],
        audio: "We need a follow-up meeting next week.", options: ["We need a follow-up meeting next week.", "We need to follow up the meeting next week."], answers: ["We need a follow-up meeting next week."],
        feedback: fb("a FOLLow-up (명사·형용사).", "we NEED a FOLLow-up MEETing next WEEK", "명사 = 앞 강세.", "I'll follow UP tomorrow.", "내일 후속 조치할게요."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: UPDATE, question: "What does Daniel ask the team to do this week?",
        options: [
          { text: "Prioritise tasks the design team needs from them", why: "정답." },
          { text: "Take a week off", why: "휴가를 쓰라는 말은 없습니다. Please prioritise 뒤의 design team에 필요한 일이 부탁입니다." },
          { text: "Cancel the beta test", why: "베타 테스트는 취소가 아니라 일주일 미뤄질 수 있다고만 했습니다." },
        ],
        answer: 0,
        feedback: fb("prioritise = 우선적으로 처리하다.", "Please prioritise any tasks that the design team needs from you this week.", "요청 사항.", "Please prioritise this request.", "이 요청을 우선 처리해 주세요."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:phrasal-noun-stress", "speaking"],
        target: "The outcome of the meeting was positive, so let's set up the next one.",
        feedback: fb("명사 OUTcome / 동사 set UP.", "the OUTcome of the MEETing was POSitive ↘↗ | so let's set UP the NEXT one ↘", "강세 대비.", "Let's set it up.", "그걸 준비합시다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:on-track"], source: "우리는 9월에 앱을 출시할 수 있도록 순조롭게 진행 중이다.",
        answers: ["We are on track to launch the app in September", "We're on track to launch the app in September", "We're on track to release the app in September", "We are on track to release the app in September", "We're on track for launching the app in September", "We are still on track to launch the app in September", "We're still on track to launch the app in September", "We're on schedule to launch the app in September", "We are on schedule to launch the app in September"],
        feedback: fb("on track to + 원형.", "We're on track to launch the app in September.", "launch = 출시하다.", "We're on track for a June launch.", "6월 출시를 향해 순조롭게 가고 있다."),
      },
    ],
  },
];
