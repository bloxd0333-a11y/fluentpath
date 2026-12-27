import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u7";

const COLUMN =
  "(연습용 가상 칼럼) Confessions of a home worker\nWhen my company told us we could work from home for good, I was over the moon. No more packed trains, no more overpriced sandwiches, no more pretending to look busy. I thought I'd finally cracked it.\nSix months on, I'm not so sure. Don't get me wrong: there are perks. I can put a wash on between meetings and nobody can see that I'm wearing slippers. But working from your kitchen table has its ups and downs. Some days I don't speak to a single human being until my partner gets home, and by then I'm so desperate for conversation that I talk the hind legs off a donkey.\nThe biggest problem is that work and home have become one and the same. My laptop is always there, staring at me. I tell myself I'll just check one email after dinner, and before I know it, it's eleven o'clock and I'm still at it. My boss says I should keep her in the loop, but she didn't mean at midnight.\nSo I've decided to go back to the drawing board. From now on, I'm setting some ground rules. Laptop off at six, sharp. A proper lunch break, away from the screen. And at least two days a week in the office, packed trains and all.\nWill it work? Time will tell. But at least I've got it off my chest.";

export const c1u7: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Business idioms", titleKo: "비즈니스 관용어",
      objective: "직장과 회의에서 자주 쓰는 관용어(back to the drawing board, a ballpark figure, think outside the box, get the ball rolling, keep somebody in the loop, cut corners)의 뜻과 쓰임을 익힙니다.",
      vocabIds: ["back-to-the-drawing-board", "ballpark-figure", "think-outside-the-box", "get-the-ball-rolling", "keep-in-the-loop", "cut-corners"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:back-to-the-drawing-board"], prompt: "The client rejected all our designs, so it's back to the ___.",
          options: [
            { text: "drawing board", why: "정답. 처음부터 다시 시작하다." },
            { text: "notice board", why: "게시판입니다. 관용어가 아닙니다." },
            { text: "drawing room", why: "drawing room은 옛 저택의 '응접실'입니다. 처음부터 다시 한다는 말은 제도판, drawing board입니다." },
          ],
          answer: 0,
          feedback: fb("back to the drawing board = 원점으로 돌아가 다시 계획하다.", "It's back to the drawing board.", "계획이 실패했을 때.", "go back to square one", "원점으로 돌아가다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:ballpark-figure"], sentence: "I don't need an exact price. Just give me a ___ figure.",
          answers: ["ballpark", "rough"], traps: { football: "관용어는 ballpark figure입니다.", ball: "ballpark 한 단어입니다." },
          feedback: fb("a ballpark figure = 대략적인 수치.", "Just give me a ballpark figure.", "미국 야구장(ballpark)에서 유래.", "in the right ballpark", "대략 맞는 범위 안에"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:keep-in-the-loop"], prompt: "'Please keep me in the loop' means ___.",
          options: [
            { text: "please keep me informed about what is happening", why: "정답." },
            { text: "please don't let me leave", why: "글자 그대로의 해석입니다." },
            { text: "please repeat the instructions", why: "관용어의 뜻이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("keep somebody in the loop = 진행 상황을 계속 알려 주다.", "Please keep me in the loop.", "반대: out of the loop.", "I was out of the loop.", "나는 소식을 몰랐다."),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:get-the-ball-rolling"], sentence: "Let me get the ball roll by introducing our new manager.",
          answers: ["Let me get the ball rolling by introducing our new manager", "Let me start the ball rolling by introducing our new manager"],
          feedback: fb("get/start the ball rolling (-ing 고정).", "Let me get the ball rolling.", "회의를 시작할 때 자주 씀.", "set the ball rolling", "일을 시작하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:cut-corners"], sentence: "The builders ___ corners to save money, and now the roof is leaking.",
          answers: ["cut"], traps: { cutted: "cut의 과거형은 cut입니다.", turned: "turn a corner는 '고비를 넘기다'로 뜻이 다릅니다." },
          feedback: fb("cut corners = (돈·시간 절약을 위해) 대충 하다.", "The builders cut corners to save money.", "부정적 의미.", "Don't cut corners on safety.", "안전에서는 대충 하지 마라."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:think-outside-the-box"], ko: "이 문제를 풀려면 고정관념에서 벗어나 생각해야 한다.",
          words: ["We", "need", "to", "think", "outside", "the", "box", "to", "solve", "this", "problem"], answers: ["We need to think outside the box to solve this problem"],
          feedback: fb("think outside the box = 틀에서 벗어나 창의적으로 생각하다.", "We need to think outside the box.", "다소 진부한 표현으로 여겨지기도 합니다.", "out-of-the-box thinking", "독창적인 사고"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:keep-in-the-loop", "vocab:ballpark-figure"], source: "대략적인 수치만 알려 주시고, 진행 상황을 계속 공유해 주세요.",
          answers: ["Just give me a ballpark figure and keep me in the loop", "Just give me a ballpark figure, and keep me in the loop", "Give me a ballpark figure and keep me in the loop", "Just give me a ballpark figure and please keep me in the loop", "Just give us a ballpark figure and keep us in the loop"],
          feedback: fb("두 관용어 결합.", "Just give me a ballpark figure and keep me in the loop.", "업무 메일에서 흔함.", "Keep me posted.", "계속 알려 줘."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Idiom grammar: fixed or flexible?", titleKo: "관용어의 문법: 고정 vs 유연",
      objective: "관용어마다 바꿀 수 있는 부분(시제, 대명사, 소유격)과 바꿀 수 없는 부분(관사, 단수·복수, 단어 교체, 수동태)을 구별하여 문법에 맞게 사용합니다.",
      grammarTopicId: "idiom-flexibility",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:idiom-flexibility"], prompt: "Which sentence uses the idiom correctly?",
          options: [
            { text: "She spilled the beans about the surprise party.", why: "정답. 시제(spilled)는 바꿀 수 있습니다." },
            { text: "She spilled the bean about the surprise party.", why: "beans는 복수 고정입니다." },
            { text: "She spilled the peas about the surprise party.", why: "단어를 바꾸면 관용어가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("동사 시제는 변화 O, 명사는 고정.", "She spilled the beans.", "spill the beans = 비밀을 누설하다.", "Who spilled the beans?", "누가 비밀을 흘렸어?"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:idiom-flexibility"], sentence: "I've been racking ___ brains all morning, but I can't remember his name.",
          answers: ["my"], traps: { the: "소유격은 주어에 맞게 my로 바꿉니다.", our: "주어 I와 일치하지 않습니다." },
          feedback: fb("rack one's brains: one's → 주어에 맞는 소유격.", "I've been racking my brains.", "사전의 one's/somebody는 바뀌는 자리.", "She racked her brains.", "그녀는 머리를 쥐어짰다."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:idiom-flexibility"], sentence: "Sadly, the bucket was kicked by my grandfather last year.",
          answers: ["Sadly, my grandfather kicked the bucket last year", "Sadly, my grandfather passed away last year", "Sadly, my grandfather died last year"],
          feedback: fb("kick the bucket은 수동태 불가.", "My grandfather kicked the bucket last year.", "kick the bucket은 매우 가벼운 표현이라 슬픈 상황에는 passed away가 적절합니다.", "pass away", "돌아가시다"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:idiom-flexibility"], instruction: "Rewrite in the past perfect, keeping the idiom 'break the ice'.", source: "Nobody breaks the ice at the start of the meeting.",
          answers: ["Nobody had broken the ice at the start of the meeting"],
          feedback: fb("동사는 시제 변화 가능: break → had broken.", "Nobody had broken the ice.", "명사 the ice는 고정.", "Let's break the ice.", "어색함을 깨 봅시다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:idiom-flexibility"], prompt: "Which change to 'let the cat out of the bag' is acceptable?",
          options: [
            { text: "Who let the cat out of the bag?", why: "정답. 의문문으로 바꾸는 것은 자연스럽습니다." },
            { text: "Who let the cats out of the bags?", why: "복수로 바꾸면 관용어가 깨집니다." },
            { text: "Who let a cat out of a bag?", why: "관용어 안의 the는 a로 바꿀 수 없습니다. 바꿀 수 있는 것은 주어와 시제 정도입니다." },
          ],
          answer: 0,
          feedback: fb("문장 형식 변화 O, 명사·관사 변화 X.", "Who let the cat out of the bag?", "= 비밀을 누설하다.", "The cat's out of the bag.", "비밀이 새어 나갔다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:idiom-flexibility"], ko: "그는 시험 전에 긴장해서 안절부절못하고 있었다.",
          words: ["He", "was", "on", "pins", "and", "needles", "before", "the", "exam"], answers: ["He was on pins and needles before the exam"],
          feedback: fb("on pins and needles (미국식) = 초조한.", "He was on pins and needles before the exam.", "영국식은 on tenterhooks가 더 흔함.", "on tenterhooks", "조마조마한"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:idiom-flexibility"], source: "그녀가 실수로 비밀을 누설했다. (spill the beans 사용)",
          answers: ["She accidentally spilled the beans", "She spilled the beans by accident", "She accidentally spilt the beans", "She spilt the beans by accident", "She spilled the beans by mistake", "She accidentally let the cat out of the bag"],
          feedback: fb("spill의 과거: spilled / spilt (영국).", "She accidentally spilled the beans.", "부사 위치: 동사 앞.", "by accident", "실수로"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: idiom rhythm", titleKo: "발음: 관용어의 리듬",
      objective: "관용어를 하나의 덩어리로 끊지 않고 말하며, 보통 마지막 내용어에 오는 핵강세를 살려 자연스럽게 발음합니다.",
      pronunciationId: "idiom-rhythm",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:idiom-rhythm"], prompt: "Where is the main stress in 'It's a piece of cake'?",
          options: [
            { text: "CAKE", why: "정답. 관용어의 마지막 내용어." },
            { text: "piece", why: "piece에도 약한 강세가 있지만 핵강세는 cake입니다." },
            { text: "of", why: "기능어는 약하게 /əv/." },
          ],
          answer: 0,
          feedback: fb("관용어 핵강세 = 보통 마지막 내용어.", "it's a piece of CAKE", "of → /əv/, 연결.", "a PIECE of CAKE", "식은 죽 먹기"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:idiom-rhythm", "speaking"],
          target: "Let's get the ball rolling.",
          feedback: fb("한 덩어리로, ROLL에 핵강세.", "let's GET the ball ROLLing", "the ball은 약하게 연결.", "get_the_ball_rolling", "일을 시작하자"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:idiom-rhythm", "listening"],
          audio: "I was over the moon when I heard the news.",
          options: ["over-the-MOON (one smooth chunk, stress on moon)", "O-VER | THE | MOON (three separate words)", "OVER the moon (stress on over)"], answers: ["over-the-MOON (one smooth chunk, stress on moon)"],
          feedback: fb("over the → /əʊvə ðə/ 약하게.", "i was over the MOON", "관용어 중간에서 끊지 않기.", "over_the_moon", "매우 기쁜"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:idiom-rhythm"], prompt: "Why should you NOT pause in the middle of an idiom?",
          options: [
            { text: "Listeners process an idiom as one unit of meaning.", why: "정답. 끊으면 글자 그대로의 뜻으로 들릴 수 있습니다." },
            { text: "Idioms are always very short.", why: "긴 관용어도 많습니다. 길이가 아니라 듣는 사람이 한 덩어리의 뜻으로 받아들이기 때문입니다." },
            { text: "Pausing is never allowed in English.", why: "멈춤은 의미 단위 사이에서는 자연스럽습니다." },
          ],
          answer: 0,
          feedback: fb("관용어 = 하나의 의미 단위.", "she let the cat out of the BAG", "중간에 끊지 않습니다.", "a chunk", "덩어리"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:idiom-rhythm", "speaking"],
          target: "I've been racking my brains, but it's on the tip of my tongue.",
          feedback: fb("두 관용어 모두 마지막 내용어에 강세.", "i've been RACKing my BRAINS | but it's on the TIP of my TONGUE", "on the tip of my tongue = 혀끝에서 맴도는.", "on the tip of my tongue", "생각날 듯 말 듯한"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:idiom-rhythm", "listening"],
          audio: "Don't worry, it's not the end of the world.",
          answers: ["Don't worry, it's not the end of the world.", "Don't worry, it's not the end of the world", "Don't worry it's not the end of the world"],
          feedback: fb("the end of the world → 덩어리.", "don't WORry | it's NOT the END of the WORLD", "of the → /əv ðə/.", "It's not the end of the world.", "세상이 끝난 건 아니야."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Use idioms naturally", titleKo: "말하기: 관용어를 자연스럽게",
      objective: "일상 대화에서 상황에 맞는 관용어를 한두 개씩 자연스럽게 섞어 말합니다. 관용어를 남발하지 않고 대화의 흐름에 맞게 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:over-the-moon"],
          target: "I got the job! I'm absolutely over the moon.",
          feedback: fb("기쁜 소식 + 관용어.", "i GOT the JOB! | i'm ABsolutely over the MOON", "absolutely로 강조.", "thrilled to bits", "몹시 기쁜 (영국식)"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:back-to-the-drawing-board"],
          target: "Colleague: The client hated our proposal. What now?", promptKo: "back to the drawing board / back to square one / start from scratch 중 하나로 답하세요.",
          requirements: [
            { pattern: "\\b(back to the drawing board|back to square one|start(ing)? (again )?from scratch)\\b", label: "다시 시작 관용어" },
          ],
          feedback: fb("계획 실패 → 재시작.", "Well, I guess it's back to the drawing board.", "I guess로 부드럽게.", "start from scratch", "맨땅에서 시작하다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:down-in-the-dumps"],
          target: "Friend: You look a bit down. What's wrong?", promptKo: "down in the dumps / fed up / at the end of my tether / not myself 중 하나로 기분을 설명하세요.",
          requirements: [
            { pattern: "\\b(down in the dumps|fed up|at the end of my tether|not (feeling )?myself|under the weather)\\b", label: "기분 관용어" },
          ],
          feedback: fb("기분 + 이유.", "I'm just a bit down in the dumps. Work's been really stressful lately.", "a bit으로 완화.", "under the weather", "몸이 좀 안 좋은"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:keep-in-the-loop"],
          target: "Manager: I'm away next week. How will I know what's happening?", promptKo: "keep you in the loop / keep you posted 로 안심시키세요.",
          requirements: [
            { pattern: "\\b(keep you (in the loop|posted|updated|informed))\\b", label: "진행 상황 공유" },
          ],
          feedback: fb("안심시키는 약속.", "Don't worry, I'll keep you in the loop.", "I'll + 약속.", "I'll keep you posted.", "계속 알려 드릴게요."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:idioms-register"],
          target: "Interviewer: How would you describe your last project?", promptKo: "면접 상황입니다. 비격식 관용어(piece of cake, a doddle) 대신 중립적인 표현으로 답하세요 (challenging, successful, went well, we managed to).",
          requirements: [
            { pattern: "\\b(challenging|successful|went (very )?well|managed to|achieved|delivered)\\b", label: "격식에 맞는 표현" },
          ],
          feedback: fb("격식 상황에서는 관용어를 절제.", "It was challenging, but we managed to deliver it on time and within budget.", "on time and within budget는 비즈니스 정형 표현.", "within budget", "예산 내에서"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Emotion idioms", titleKo: "감정 관용어",
      objective: "기쁨, 우울, 초조, 짜증, 안도를 나타내는 관용어(over the moon, down in the dumps, on edge, let off steam, fed up, a weight off my shoulders)를 익힙니다.",
      vocabIds: ["over-the-moon", "down-in-the-dumps", "on-edge", "let-off-steam", "fed-up", "weight-off-my-shoulders"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:on-edge"], prompt: "Everyone was ___ while we waited for the exam results.",
          options: [
            { text: "on edge", why: "정답. 초조한, 신경이 곤두선." },
            { text: "on the edge", why: "on the edge of는 '~의 가장자리/직전'으로 다릅니다." },
            { text: "in edge", why: "모서리 '위에' 선 듯 초조하다는 그림이라 on을 씁니다: on edge." },
          ],
          answer: 0,
          feedback: fb("on edge = 초조한, 날카로운.", "Everyone was on edge.", "관사 없이.", "set my teeth on edge", "신경을 거슬리게 하다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:fed-up"], sentence: "I'm ___ up with the noise from next door. It goes on every night.",
          answers: ["fed"], traps: { feed: "fed up (과거분사 형태 고정)입니다.", feeding: "형태가 고정된 표현입니다." },
          feedback: fb("be fed up with = ~에 진저리가 나다.", "I'm fed up with the noise.", "with + 명사/-ing.", "fed up with waiting", "기다리는 데 지친"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:let-off-steam"], prompt: "After exams, the students went to the park to ___.",
          options: [
            { text: "let off steam", why: "정답. 쌓인 에너지·감정을 발산하다." },
            { text: "let off water", why: "물이 아니라 압력솥의 김(steam)을 빼는 그림입니다. 스트레스를 푼다는 말은 let off steam입니다." },
            { text: "let steam", why: "off가 있어야 '빼내다'라는 뜻이 됩니다: let off steam." },
          ],
          answer: 0,
          feedback: fb("let off steam = 울분·에너지를 발산하다.", "The students went to the park to let off steam.", "증기 기관에서 유래.", "blow off steam (미국)", "울분을 풀다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:weight-off-my-shoulders"], sentence: "When I finally paid off the loan, it was a weight off from my shoulders.",
          answers: ["When I finally paid off the loan, it was a weight off my shoulders", "When I finally paid off the loan, it was a load off my mind", "When I finally paid off the loan, it was a weight off my mind"],
          feedback: fb("a weight off my shoulders (from 없음).", "It was a weight off my shoulders.", "a load off my mind도 같은 뜻.", "What a relief!", "정말 다행이다!"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:down-in-the-dumps"], sentence: "He's been a bit down in the ___ since his team lost the final.",
          answers: ["dumps"], traps: { dump: "dumps 복수 고정입니다.", dumpster: "관용어가 아닙니다." },
          feedback: fb("down in the dumps = 우울한.", "He's been a bit down in the dumps.", "비격식.", "feel down", "기분이 처지다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:over-the-moon"], ko: "그녀는 첫 손주가 태어나서 몹시 기뻐했다.",
          words: ["She", "was", "over", "the", "moon", "when", "her", "first", "grandchild", "was", "born"], answers: ["She was over the moon when her first grandchild was born"],
          feedback: fb("over the moon = 매우 기쁜.", "She was over the moon when her first grandchild was born.", "영국 구어.", "on cloud nine", "구름 위를 걷는 듯한"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:fed-up", "vocab:let-off-steam"], source: "일에 진저리가 나서 스트레스를 좀 풀어야 했다.",
          answers: ["I was fed up with work, so I needed to let off some steam", "I was fed up with work and needed to let off steam", "I was fed up with work, so I needed to let off steam", "I was fed up with my job, so I needed to let off some steam", "I got fed up with work, so I needed to let off some steam"],
          feedback: fb("fed up with + let off (some) steam.", "I was fed up with work, so I needed to let off some steam.", "some을 넣어도 자연스러움.", "blow off steam", "울분을 풀다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Idioms and register", titleKo: "관용어와 격식",
      objective: "관용어의 격식 수준(비격식·중립·격식)을 구별하고, 공식 문서나 면접에서는 관용어를 중립적인 표현으로 바꾸어 씁니다.",
      grammarTopicId: "idioms-register",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:idioms-register"], prompt: "Which sentence is most appropriate in a formal report?",
          options: [
            { text: "The project was completed successfully and within budget.", why: "정답. 중립·격식 표현." },
            { text: "The project was a piece of cake.", why: "a piece of cake는 친구에게 쓰는 관용어입니다. 보고서에는 completed successfully처럼 사실로 씁니다." },
            { text: "We nailed the project, no sweat.", why: "nailed와 no sweat는 매우 편한 말입니다. 보고서에는 completed successfully처럼 사실로 씁니다." },
          ],
          answer: 0,
          feedback: fb("보고서에서는 관용어 대신 구체적 표현.", "The project was completed successfully and within budget.", "piece of cake → straightforward.", "straightforward", "간단한"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:idioms-register"], sentence: "(formal) Unfortunately, the negotiations have ___. (informal: gone pear-shaped)",
          answers: ["failed", "broken down", "collapsed", "stalled"], traps: { "gone pear-shaped": "격식 문서에는 비격식 관용어를 쓰지 않습니다.", "gone wrong": "더 격식 있는 동사가 필요합니다." },
          feedback: fb("go pear-shaped (영국 비격식) = 엉망이 되다.", "The negotiations have broken down.", "격식: break down, fail, collapse.", "talks broke down", "협상이 결렬됐다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:idioms-register"], sentence: "Dear Sir or Madam, I am writing to tell you that your product is a total rip-off.",
          answers: ["Dear Sir or Madam, I am writing to inform you that your product is seriously overpriced", "Dear Sir or Madam, I am writing to inform you that your product is overpriced", "Dear Sir or Madam, I am writing to complain that your product is overpriced", "Dear Sir or Madam, I am writing to complain that your product is seriously overpriced"],
          feedback: fb("격식 편지에 비격식 rip-off ✗.", "I am writing to inform you that your product is seriously overpriced.", "tell → inform, rip-off → overpriced.", "poor value for money", "가격 대비 가치가 낮은"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:idioms-register"], instruction: "Make it formal by replacing the idiom 'get the ball rolling' with 'begin'.", source: "Let's get the ball rolling with a short introduction.",
          answers: ["Let us begin with a short introduction", "Let's begin with a short introduction", "We will begin with a short introduction", "I will begin with a short introduction"],
          feedback: fb("관용어 → 중립 동사.", "Let us begin with a short introduction.", "Let us는 Let's보다 격식.", "commence", "개시하다 (매우 격식)"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:idioms-register"], prompt: "Which idiom is NEUTRAL enough to use in a business email?",
          options: [
            { text: "keep you in the loop", why: "정답. 업무 메일에서 흔히 씁니다." },
            { text: "kick the bucket", why: "죽음에 대한 가벼운 속어로 업무에 부적절합니다." },
            { text: "pig out", why: "과식하다라는 비격식 표현입니다." },
          ],
          answer: 0,
          feedback: fb("관용어마다 격식 수준이 다름.", "I'll keep you in the loop.", "비즈니스 관용어는 중립에 가까움.", "touch base", "잠깐 연락하다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:idioms-register"], ko: "(격식) 그 제안은 상당한 반대에 부딪혔다.",
          words: ["The", "proposal", "met", "with", "considerable", "opposition"], answers: ["The proposal met with considerable opposition"],
          feedback: fb("met with opposition (격식) ↔ went down like a lead balloon (비격식).", "The proposal met with considerable opposition.", "meet with = ~에 부딪히다.", "went down like a lead balloon", "완전히 외면당했다 (비격식)"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:idioms-register"], source: "(격식 보고서) 그 계획은 재검토되어야 합니다. (back to the drawing board 사용 금지)",
          answers: ["The plan needs to be reconsidered", "The plan should be reconsidered", "The plan needs to be reviewed", "The plan should be reviewed", "The plan must be reconsidered", "The plan needs to be revised", "The plan should be revised"],
          feedback: fb("관용어 → 수동태 + 격식 동사.", "The plan should be reconsidered.", "보고서는 비인칭 수동이 자연스러움.", "be subject to review", "검토 대상이다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an informal column", titleKo: "읽기: 비격식 칼럼",
      objective: "재택근무에 관한 연습용 가상 신문 칼럼을 읽고, 글에 쓰인 관용어의 의미를 문맥에서 추론하며 필자의 태도 변화를 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:over-the-moon"], passage: COLUMN, question: "How did the writer feel at first about working from home?",
          options: [
            { text: "Delighted", why: "정답. over the moon." },
            { text: "Worried", why: "처음에는 매우 기뻐했습니다." },
            { text: "Indifferent", why: "강한 기쁨을 표현했습니다." },
          ],
          answer: 0,
          feedback: fb("over the moon = 매우 기쁜.", "When my company told us we could work from home for good, I was over the moon.", "for good = 영원히.", "for good", "영구적으로"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: COLUMN, question: "What does 'talk the hind legs off a donkey' suggest?",
          options: [
            { text: "The writer talks a great deal.", why: "정답. 말을 쉬지 않고 많이 하다." },
            { text: "The writer is cruel to animals.", why: "글자 그대로의 해석입니다." },
            { text: "The writer refuses to speak.", why: "바로 앞에서 so desperate for conversation이라고 했습니다. 입을 닫은 것이 아니라 쉴 새 없이 말합니다." },
          ],
          answer: 0,
          feedback: fb("문맥: 대화에 굶주려 있다.", "I'm so desperate for conversation that I talk the hind legs off a donkey", "so … that 구조.", "a chatterbox", "수다쟁이"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:binomials"], passage: COLUMN, question: "'has its ups and downs' means ___.",
          options: [
            { text: "has good and bad points", why: "정답. 이항 표현(binomial)." },
            { text: "involves a lot of stairs", why: "글자 그대로의 해석입니다." },
            { text: "is completely negative", why: "장단점이 섞여 있다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("ups and downs = 좋은 일과 나쁜 일.", "working from your kitchen table has its ups and downs", "순서 고정: downs and ups ✗.", "life's ups and downs", "인생의 굴곡"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:keep-in-the-loop"], passage: COLUMN, question: "Why does the writer mention the boss's request?",
          options: [
            { text: "To show, humorously, that the writer works too late", why: "정답. 자정에 알릴 필요는 없었다는 농담." },
            { text: "To complain that the boss never replies", why: "상사가 답이 없다는 말은 없습니다. '한밤중까지는 아니었다'며 늦게까지 일하는 자신을 농담으로 말합니다." },
            { text: "To explain a promotion", why: "승진은 나오지 않습니다. keep her in the loop는 상황을 알려 달라는 말입니다." },
          ],
          answer: 0,
          feedback: fb("유머 이해.", "My boss says I should keep her in the loop, but she didn't mean at midnight.", "비격식 칼럼의 자기 비하 유머.", "tongue-in-cheek", "농담조의"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:back-to-the-drawing-board"], passage: COLUMN, question: "What does 'go back to the drawing board' mean in the final paragraph?",
          options: [
            { text: "Make a new plan because the old one isn't working", why: "정답." },
            { text: "Start taking art classes", why: "글자 그대로의 해석입니다." },
            { text: "Return to the office permanently", why: "주 2일만 출근하겠다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("새 규칙 설정으로 이어짐.", "So I've decided to go back to the drawing board. From now on, I'm setting some ground rules.", "ground rules = 기본 규칙.", "set ground rules", "기본 원칙을 정하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: COLUMN, question: "What does 'I've got it off my chest' mean at the end?",
          options: [
            { text: "I feel better after saying what was bothering me.", why: "정답." },
            { text: "I have removed something heavy from my body.", why: "글자 그대로의 해석입니다." },
            { text: "I have finished all my work.", why: "본문의 뜻이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("get something off your chest = 털어놓고 후련해지다.", "But at least I've got it off my chest.", "칼럼의 마무리.", "Time will tell.", "시간이 말해 줄 것이다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: friends chatting", titleKo: "듣기: 친구들의 수다",
      objective: "관용어가 많이 섞인 연습용 가상 친구 대화를 듣고 각 화자의 기분과 상황을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:on-edge"],
          audio: "(practice scenario) Mia: Sorry I'm a bit on edge. I've got my driving test tomorrow.",
          options: ["Mia is nervous about tomorrow.", "Mia is angry with her friend.", "Mia passed her driving test."], answers: ["Mia is nervous about tomorrow."],
          feedback: fb("on edge = 초조한.", "I'm a bit on edge. I've got my driving test tomorrow.", "Sorry로 사과하며 이유 설명.", "nervous", "긴장한"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "pron:idiom-rhythm"],
          audio: "Don't worry, you'll pass with flying colours.",
          answers: ["Don't worry, you'll pass with flying colours.", "Don't worry, you'll pass with flying colours", "Don't worry, you'll pass with flying colors", "Don't worry you'll pass with flying colours"],
          feedback: fb("with flying colours = 아주 훌륭하게.", "you'll pass with FLYing COLours", "미국 철자 colors.", "pass with flying colours", "우수한 성적으로 통과하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:fed-up"],
          audio: "Tom: I'm so fed up with my flatmate. He never does the washing-up. It's driving me up the wall.",
          options: ["Tom is very annoyed.", "Tom is happy with his flatmate.", "Tom enjoys washing up."], answers: ["Tom is very annoyed."],
          feedback: fb("fed up + drive me up the wall = 짜증 남.", "It's driving me up the wall.", "drive somebody up the wall = 미치게 하다.", "It drives me crazy.", "미치겠어."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:binomials"],
          audio: "Mia: Have you tried talking to him? Tom: Time and again! I'm sick and tired of asking.",
          options: ["Tom has asked many times and is tired of it.", "Tom has never spoken to him.", "Tom is physically ill."], answers: ["Tom has asked many times and is tired of it."],
          feedback: fb("time and again = 여러 번, sick and tired of = 지긋지긋한.", "Time and again! I'm sick and tired of asking.", "이항 표현 두 개.", "sick and tired", "넌더리 나는"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "vocab:weight-off-my-shoulders"],
          audio: "Honestly, finishing that essay was a weight off my shoulders.",
          answers: ["Honestly, finishing that essay was a weight off my shoulders.", "Honestly, finishing that essay was a weight off my shoulders", "Honestly finishing that essay was a weight off my shoulders"],
          feedback: fb("안도감 표현.", "finishing that essay was a WEIGHT off my SHOULders", "동명사 주어.", "a load off my mind", "한시름 놓음"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:let-off-steam"],
          target: "Friend: What do you do when you're stressed?", promptKo: "let off steam / unwind / chill out / clear my head 중 하나로 답하세요.",
          requirements: [
            { pattern: "\\b(let off (some )?steam|blow off (some )?steam|unwind|chill out|clear my head|switch off)\\b", label: "스트레스 해소 표현" },
          ],
          feedback: fb("습관 + 관용어.", "I usually go for a run to let off some steam.", "go for a run.", "clear my head", "머리를 식히다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: an informal story", titleKo: "쓰기: 비격식 이야기",
      objective: "친구에게 들려주듯 일이 꼬였다가 해결된 경험을 비격식 이야기로 씁니다. 감정 관용어, 이항 표현, 과거 시제를 자연스럽게 섞습니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:idioms-register"], prompt: "Which opening fits an informal story for a blog?",
          options: [
            { text: "You'll never guess what happened to me last weekend.", why: "정답. 독자에게 말을 거는 비격식 도입." },
            { text: "This document describes an incident that occurred last weekend.", why: "document와 incident는 보고서에 쓰는 말입니다. 블로그 이야기는 You'll never guess처럼 말을 걸며 시작합니다." },
            { text: "Regarding last weekend, please find details below.", why: "업무 메일 문체입니다." },
          ],
          answer: 0,
          feedback: fb("비격식 이야기 = 대화체 도입.", "You'll never guess what happened to me last weekend.", "독자의 호기심 자극.", "So, there I was …", "그래서, 나는 거기 있었는데 …"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "vocab:on-edge"], instruction: "Make it more vivid by using the idiom 'on edge'.", source: "I was nervous all day.",
          answers: ["I was on edge all day", "I was really on edge all day", "I was on edge the whole day"],
          feedback: fb("형용사 → 관용어로 생생하게.", "I was on edge all day.", "관용어는 한 문단에 한두 개.", "jumpy", "신경이 곤두선"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:idiom-flexibility", "grammar:binomials", "vocab:over-the-moon"],
          prompt: "Write an informal story (120–160 words) for a blog about a day when everything went wrong but ended well.",
          promptKo: "모든 것이 꼬였지만 결국 잘 끝난 하루에 대한 비격식 블로그 이야기를 120~160단어로 쓰세요. 감정 관용어(over the moon / on edge / fed up / a weight off my shoulders) 2개 이상, 이항 표현(sooner or later / sick and tired / safe and sound / ups and downs 등) 1개 이상, 과거 시제를 쓰고, 독자에게 말을 거는 문장으로 시작하세요.",
          minWords: 120,
          requirements: [
            { pattern: "\\b(over the moon|on edge|fed up|a weight off my (shoulders|mind)|down in the dumps|let off steam)\\b[\\s\\S]*\\b(over the moon|on edge|fed up|a weight off my (shoulders|mind)|down in the dumps|let off steam)\\b", label: "감정 관용어 2개" },
            { pattern: "\\b(sooner or later|sick and tired|safe and sound|ups and downs|peace and quiet|by and large|odds and ends|now and then|time and again|first and foremost)\\b", label: "이항 표현" },
            { pattern: "\\b(was|were|had|went|got|missed|lost|found|realised|realized)\\b", label: "과거 시제" },
            { pattern: "\\b(you|you'll|you've)\\b", label: "독자에게 말 걸기" },
          ],
          sample: "You'll never believe the day I had last Friday. I was flying to Jeju for my best friend's wedding, and I was already on edge because I'd overslept. Then, of course, the taxi got stuck in traffic and I missed my flight. I was sick and tired of everything going wrong, and honestly, I was close to tears.\nThe woman at the airline desk was an absolute star, though. She found me a seat on the next flight, which left only two hours later. I sent my friend a message, sat down with a coffee and tried to let off some steam by writing in my diary.\nI arrived safe and sound just before the ceremony started. When my friend saw me walk in, she was over the moon, and it was a real weight off my shoulders. Sooner or later, every bad day ends, right?",
          feedback: fb("문제 → 전개 → 해결, 관용어는 자연스럽게.", "I arrived safe and sound just before the ceremony started.", "이야기 끝은 독자에게 질문으로.", "It all worked out in the end.", "결국 다 잘 풀렸다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Binomials", titleKo: "이항 표현",
      objective: "and나 or로 두 단어를 고정된 순서로 묶는 이항 표현(sooner or later, safe and sound, ups and downs, sick and tired)의 순서와 의미를 익혀 정확하게 사용합니다.",
      grammarTopicId: "binomials",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:binomials"], prompt: "Choose the correct order.",
          options: [
            { text: "sooner or later", why: "정답. 순서가 고정되어 있습니다." },
            { text: "later or sooner", why: "순서를 바꾸면 어색합니다." },
            { text: "soon or late", why: "비교급 형태로 고정입니다." },
          ],
          answer: 0,
          feedback: fb("이항 표현은 순서 고정.", "Sooner or later, you'll have to tell her.", "= 조만간, 결국.", "sooner or later", "조만간"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:binomials"], sentence: "After a long journey, the children arrived home safe and ___.",
          answers: ["sound"], traps: { safe: "safe and safe가 아닙니다.", healthy: "고정 표현은 safe and sound입니다." },
          feedback: fb("safe and sound = 무사히.", "The children arrived home safe and sound.", "두운·각운이 있는 이항 표현.", "safe and sound", "무사히"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:binomials"], sentence: "I'm tired and sick of waiting for the bus.",
          answers: ["I'm sick and tired of waiting for the bus", "I am sick and tired of waiting for the bus"],
          feedback: fb("sick and tired of (순서 고정).", "I'm sick and tired of waiting for the bus.", "of + -ing.", "sick and tired", "지긋지긋한"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:binomials"], instruction: "Replace 'generally' with the binomial 'by and large'.", source: "Generally, the event was a success.",
          answers: ["By and large, the event was a success", "By and large the event was a success"],
          feedback: fb("by and large = 대체로.", "By and large, the event was a success.", "문두에서 쉼표.", "on the whole", "대체로"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:binomials"], prompt: "'I need some peace and quiet' means ___.",
          options: [
            { text: "I need a calm, quiet situation without disturbance.", why: "정답." },
            { text: "I need a peace treaty.", why: "글자 그대로의 오해입니다." },
            { text: "I need to stop talking.", why: "환경의 고요함을 말합니다." },
          ],
          answer: 0,
          feedback: fb("peace and quiet = 평온함.", "I need some peace and quiet.", "불가산 취급.", "a bit of peace and quiet", "약간의 평온"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:binomials"], ko: "우선 무엇보다, 모두 와 주셔서 감사합니다.",
          words: ["First", "and", "foremost,", "thank", "you", "all", "for", "coming"], answers: ["First and foremost, thank you all for coming"],
          feedback: fb("first and foremost = 무엇보다도 먼저.", "First and foremost, thank you all for coming.", "연설 시작에 자주 씀.", "first and foremost", "가장 먼저"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:binomials"], source: "우리 관계에도 우여곡절이 있었지만, 대체로 행복했다.",
          answers: ["Our relationship has had its ups and downs, but by and large we have been happy", "Our relationship had its ups and downs, but by and large we were happy", "We've had our ups and downs, but by and large we've been happy", "Our relationship has had its ups and downs, but by and large we've been happy", "We had our ups and downs, but by and large we were happy"],
          feedback: fb("ups and downs + by and large.", "We've had our ups and downs, but by and large we've been happy.", "have its/our ups and downs.", "on the whole", "전반적으로"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 7 exam", titleKo: "7단원 시험",
      objective: "C1 7단원의 비즈니스 관용어, 감정 관용어, 관용어 문법, 관용어와 격식, 이항 표현, 관용어 리듬, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:cut-corners"], prompt: "If a company cuts corners, it ___.",
          options: [
            { text: "does something cheaply or quickly, ignoring quality or rules", why: "정답." },
            { text: "moves to a smaller office", why: "글자 그대로의 해석입니다." },
            { text: "reduces its number of departments", why: "부서를 줄인다는 뜻이 아닙니다. 모퉁이를 질러가듯 비용이나 절차를 아껴 대충 한다는 말입니다." },
          ],
          answer: 0,
          feedback: fb("cut corners = 품질·규칙을 무시하고 대충 하다.", "The company cut corners on safety.", "on + 분야.", "cut costs", "비용을 줄이다 (중립)"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:get-the-ball-rolling"], sentence: "Shall I start? Somebody has to get the ball ___.",
          answers: ["rolling"], traps: { roll: "get the ball rolling (-ing 형태 고정)입니다.", rolled: "고정 형태 rolling입니다." },
          feedback: fb("get the ball rolling 고정 형태.", "Somebody has to get the ball rolling.", "시작을 제안할 때.", "kick things off", "시작하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:idiom-flexibility"], sentence: "He let the cats out of the bag about the merger.",
          answers: ["He let the cat out of the bag about the merger", "He spilled the beans about the merger"],
          feedback: fb("명사의 수는 고정.", "He let the cat out of the bag.", "the cat, the bag 고정.", "spill the beans", "비밀을 누설하다"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:idioms-register"], prompt: "Which is the best replacement for 'went pear-shaped' in a formal report?",
          options: [
            { text: "did not proceed as planned", why: "정답. 격식·중립 표현." },
            { text: "went totally belly-up", why: "go belly-up도 '망하다'라는 비격식 관용어입니다. 보고서에는 did not proceed as planned처럼 씁니다." },
            { text: "was a right mess", why: "a right mess는 '엉망진창'이라는 편한 말입니다. 보고서에는 did not proceed as planned처럼 씁니다." },
          ],
          answer: 0,
          feedback: fb("격식 대체 표현.", "The launch did not proceed as planned.", "완곡하고 중립적.", "encounter difficulties", "어려움을 겪다"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:binomials"], sentence: "We still meet up for coffee now and ___.",
          answers: ["then", "again"], traps: { later: "now and then / now and again이 고정 표현입니다.", there: "here and there는 다른 표현입니다." },
          feedback: fb("now and then = 가끔.", "We still meet up for coffee now and then.", "every now and then도 가능.", "every so often", "이따금"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: COLUMN, question: "What has the writer decided to do?",
          options: [
            { text: "Set clear limits on working hours and go to the office some days", why: "정답." },
            { text: "Quit the job", why: "그만둔다는 말은 없습니다. I'm setting some ground rules 뒤에 6시 종료와 주 2일 출근이 나옵니다." },
            { text: "Work from home seven days a week", why: "at least two days a week in the office라고 했으니 매일 집에서 일하는 것과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("결론 파악.", "Laptop off at six, sharp. … at least two days a week in the office", "sharp = 정각.", "at six sharp", "6시 정각에"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "vocab:down-in-the-dumps"],
          audio: "Ben's been down in the dumps since he didn't get into the band.",
          options: ["Ben is sad.", "Ben is excited.", "Ben is tired from rehearsals."], answers: ["Ben is sad."],
          feedback: fb("down in the dumps = 우울한.", "Ben's been down in the dumps.", "since + 과거 사건.", "feel low", "기분이 가라앉다"),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["vocab:over-the-moon"], instruction: "Replace 'extremely happy' with an idiom.", source: "She was extremely happy with her exam results.",
          answers: ["She was over the moon with her exam results", "She was over the moon about her exam results", "She was on cloud nine about her exam results", "She was thrilled to bits with her exam results"],
          feedback: fb("over the moon about/with.", "She was over the moon with her exam results.", "비격식 대화에 적합.", "thrilled to bits", "몹시 기쁜"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["pron:idiom-rhythm"], prompt: "Which reading of 'It's not the end of the world' sounds most natural?",
          options: [
            { text: "it's NOT the END of the WORLD (smooth, weak 'of the')", why: "정답." },
            { text: "IT'S NOT THE END OF THE WORLD (every word stressed)", why: "모든 단어를 강하게 읽으면 부자연스럽습니다." },
            { text: "it's not the end | of | the world (long pauses)", why: "관용어를 끊으면 안 됩니다." },
          ],
          answer: 0,
          feedback: fb("내용어 강세 + 기능어 약화.", "it's NOT the END of the WORLD", "of the /əv ðə/.", "the end of the world", "세상의 끝"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:fed-up", "grammar:binomials"], source: "나는 매일 야근하는 데 진저리가 나. 조만간 그만둘 거야.",
          answers: ["I'm fed up with working late every day. Sooner or later, I'm going to quit", "I'm fed up with working late every day. Sooner or later I'll quit", "I'm sick and tired of working late every day. Sooner or later, I'm going to quit", "I'm fed up with working overtime every day. Sooner or later, I'm going to quit", "I'm fed up with working late every day. Sooner or later, I'll quit"],
          feedback: fb("fed up with + -ing, sooner or later.", "I'm fed up with working late every day. Sooner or later, I'm going to quit.", "be going to = 결심.", "hand in my notice", "사직서를 내다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "idiom-flexibility",
      level: "C1",
      title: "Idiom grammar: fixed and flexible parts",
      titleKo: "관용어의 문법 (고정 부분과 변하는 부분)",
      concept:
        "관용어(idiom)는 여러 단어가 모여 각 단어의 뜻만으로는 알 수 없는 새로운 의미를 만드는 표현입니다. 관용어는 대부분 문법적으로 '부분적으로 고정'되어 있습니다. 동사의 시제와 주어에 맞는 대명사·소유격은 보통 바뀌지만, 명사, 관사, 단수·복수, 단어 자체는 바뀌지 않습니다. 수동태로 바꿀 수 있는지도 관용어마다 다릅니다.",
      structure: {
        formulas: [
          "변하는 부분: 동사 시제 (spill → spilled / has spilled), 주어",
          "변하는 부분: one's / somebody → my, her, their (rack one's brains → rack my brains)",
          "고정 부분: 관사 (the cat, a piece of cake), 수 (the beans, the dumps)",
          "고정 부분: 단어 교체 불가 (spill the beans ≠ spill the peas)",
          "수동태: 대부분 불가 (kick the bucket ✗), 일부 가능 (The ice was broken by …)",
        ],
        parts: [
          { label: "verb", ko: "시제·조동사 변화 가능" },
          { label: "one's / sb", ko: "주어에 맞게 변화" },
          { label: "nouns & articles", ko: "고정" },
          { label: "passive", ko: "관용어마다 다름" },
        ],
        wordOrder: "사전에서 관용어를 찾으면 바뀌는 자리는 one's, somebody, something으로 표시됩니다: 'keep somebody in the loop' → 'keep me in the loop', 'keep the whole team in the loop'. 이 표시가 없는 부분은 그대로 써야 합니다. 형용사나 부사를 관용어 중간에 넣는 것도 대부분 어색하지만, 일부 관용어는 강조를 위해 허용합니다: 'That really broke the ice.'",
      },
      explanation: [
        {
          heading: "바뀌는 부분: 동사와 대명사",
          body:
            "관용어의 동사는 일반 동사처럼 시제와 형태가 바뀝니다. 'spill the beans'는 'She spilled the beans', 'Don't spill the beans!', 'Who's going to spill the beans?'처럼 자유롭게 씁니다. 사전 표기에 one's나 somebody가 있으면 그 자리는 문장의 주어나 대상에 맞게 바꿉니다. 'rack one's brains'는 'I've been racking my brains', 'She racked her brains'가 됩니다. 'keep somebody in the loop'의 somebody에는 me, the team, all the managers처럼 어떤 대상이든 올 수 있습니다. 이렇게 바뀌는 자리를 정확히 알면 관용어를 다양한 문장에 자연스럽게 녹일 수 있습니다.",
        },
        {
          heading: "고정된 부분: 명사, 관사, 수",
          body:
            "관용어의 명사 부분은 거의 바뀌지 않습니다. 'spill the bean'(단수), 'let a cat out of a bag'(관사 변경), 'a piece of pie'(단어 교체)는 모두 관용어로 인식되지 않거나 글자 그대로의 뜻으로 들립니다. 'down in the dumps', 'on pins and needles'처럼 복수형이 고정된 것도 많습니다. 반대로 'on edge'처럼 관사가 없어야 하는 관용어에 the를 넣으면 'on the edge of'(~의 가장자리)라는 다른 표현이 됩니다. 한국어 화자는 관사와 복수형을 자유롭게 바꾸는 실수를 자주 하므로, 관용어는 덩어리째 외우는 것이 안전합니다.",
        },
        {
          heading: "수동태와 변형",
          body:
            "관용어를 수동태로 바꿀 수 있는지는 의미가 얼마나 투명한지에 달려 있습니다. 'kick the bucket(죽다)'에서 bucket은 아무 의미도 없기 때문에 'The bucket was kicked'라고 하면 정말 양동이를 찼다는 뜻이 됩니다. 반면 'break the ice'에서 ice는 '어색함'을 상징하므로 'The ice was finally broken when …'처럼 수동태가 가능합니다. 'pull strings(연줄을 이용하다)'도 'Strings were pulled'가 자연스럽습니다. 확신이 없으면 능동태로 쓰는 것이 안전합니다. 또한 관용어는 의문문, 부정문, 명령문으로는 대부분 자유롭게 바꿀 수 있습니다: 'Who let the cat out of the bag?', 'Don't cut corners.'",
        },
      ],
      examples: [
        { en: "She spilled the beans about the surprise party.", ko: "그녀가 깜짝 파티에 대한 비밀을 누설했다.", note: "시제 변화 O" },
        { en: "I've been racking my brains all morning.", ko: "아침 내내 머리를 쥐어짰다.", note: "one's → my" },
        { en: "Please keep the whole team in the loop.", ko: "팀 전체에 진행 상황을 계속 공유해 주세요.", note: "somebody → the whole team" },
        { en: "Who let the cat out of the bag?", ko: "누가 비밀을 흘렸어?", note: "의문문 O" },
        { en: "The ice was finally broken when someone told a joke.", ko: "누군가 농담을 하자 마침내 어색함이 풀렸다.", note: "수동태 가능한 관용어" },
        { en: "He's been down in the dumps all week.", ko: "그는 일주일 내내 우울했다.", note: "복수형 dumps 고정" },
      ],
      mistakes: [
        { wrong: "She spilled the bean.", right: "She spilled the beans.", why: "명사의 수는 고정입니다." },
        { wrong: "The bucket was kicked by my grandfather.", right: "My grandfather kicked the bucket. (더 공손하게: passed away)", why: "의미가 불투명한 관용어는 수동태 불가." },
        { wrong: "I've been racking the brains.", right: "I've been racking my brains.", why: "one's 자리는 주어에 맞는 소유격으로." },
      ],
      comparison: {
        title: "바꿀 수 있는 것 vs 바꿀 수 없는 것",
        headers: ["바꿀 수 있음", "바꿀 수 없음"],
        rows: [
          { a: "동사 시제: spill → spilled", b: "명사: beans → peas ✗" },
          { a: "one's → my/her/their", b: "관사: the cat → a cat ✗" },
          { a: "문장 형식: 의문문·부정문·명령문", b: "수: the dumps → the dump ✗" },
          { a: "수동태 (일부: break the ice)", b: "수동태 (대부분: kick the bucket ✗)" },
        ],
        summary: "동사는 살아 움직이고, 명사 덩어리는 얼어 있다고 기억하세요.",
      },
    },
    {
      id: "idioms-register",
      level: "C1",
      title: "Idioms and register",
      titleKo: "관용어와 격식 수준",
      concept:
        "관용어는 대부분 구어적이고 비격식적입니다. 친구와의 대화, 블로그, 칼럼에서는 관용어가 글을 생생하게 만들지만, 공식 보고서, 학술 에세이, 격식 편지, 면접에서는 부적절하거나 모호하게 들릴 수 있습니다. 일부 비즈니스 관용어(keep somebody in the loop, a ballpark figure)는 중립에 가까워 업무 메일에서 흔히 쓰입니다. C1 학습자는 관용어의 격식 수준을 판단하고 필요하면 중립적인 표현으로 바꿀 수 있어야 합니다.",
      structure: {
        formulas: [
          "비격식 관용어 → 격식 표현: a piece of cake → straightforward",
          "go pear-shaped → fail / not proceed as planned",
          "get the ball rolling → begin / commence",
          "a rip-off → overpriced / poor value for money",
          "back to the drawing board → the plan needs to be reconsidered",
        ],
        parts: [
          { label: "informal", ko: "친구, 블로그, 칼럼: 관용어 자유롭게" },
          { label: "neutral", ko: "업무 메일, 회의: 일부 비즈니스 관용어" },
          { label: "formal", ko: "보고서, 학술 글, 격식 편지: 관용어 피함" },
        ],
        wordOrder: "관용어를 격식 표현으로 바꿀 때는 단어 하나만 바꾸지 말고 문장 구조도 함께 바꾸는 경우가 많습니다. 'It's back to the drawing board.'는 'The plan needs to be reconsidered.'처럼 수동태와 비인칭 구조로 바꾸면 보고서 문체가 됩니다.",
      },
      explanation: [
        {
          heading: "왜 격식 글에서 관용어를 피하는가",
          body:
            "관용어를 피하는 이유는 세 가지입니다. 첫째, 관용어는 친밀함과 가벼움을 전달하므로 공식 문서의 진지한 어조와 맞지 않습니다. 'The merger went pear-shaped'는 보고서에서 경박하게 들립니다. 둘째, 관용어는 정확하지 않습니다. 'The project was a piece of cake'는 얼마나 쉬웠는지, 왜 쉬웠는지 알려 주지 않지만 'The project was completed two weeks ahead of schedule'은 구체적인 정보를 줍니다. 셋째, 국제 비즈니스에서는 독자가 영어 원어민이 아닐 수 있습니다. 관용어는 비원어민이 오해하기 쉬우므로 명확한 표현이 더 배려 있는 선택입니다.",
        },
        {
          heading: "격식 수준을 판단하는 방법",
          body:
            "사전에서 관용어를 찾으면 informal, slang, old-fashioned 같은 표시가 붙어 있는 경우가 많습니다. informal은 친구, 동료와의 대화에서, slang은 아주 친한 사이에서만 씁니다. 'kick the bucket', 'pig out', 'a rip-off'는 비격식 또는 속어입니다. 반면 'keep somebody in the loop', 'touch base', 'a ballpark figure' 같은 비즈니스 관용어는 사무실에서 매일 쓰이는 중립적 표현입니다. 다만 이런 표현도 학술 에세이에는 어울리지 않습니다. 또 'think outside the box'처럼 너무 많이 쓰여 진부하게(clichéd) 들리는 표현은 격식 여부와 관계없이 절제하는 것이 좋습니다.",
        },
        {
          heading: "상황별 사용 전략",
          body:
            "면접에서는 관용어 하나 정도는 자연스럽게 들릴 수 있지만, 'It was a piece of cake'보다는 'It was challenging, but we managed to deliver it on time'처럼 구체적인 성과를 말하는 것이 좋습니다. 업무 메일에서는 'I'll keep you in the loop'이나 'Could you give me a ballpark figure?' 정도가 적당합니다. 격식 불만 편지에서는 'a total rip-off' 대신 'seriously overpriced' 또는 'poor value for money'를 씁니다. 반대로 친구에게 보내는 메시지나 비격식 칼럼에서 관용어를 전혀 쓰지 않으면 딱딱하고 거리감 있게 들립니다. 핵심은 독자와 목적에 맞추는 것입니다.",
        },
      ],
      examples: [
        { en: "(informal) The exam was a piece of cake. → (formal) The examination was straightforward.", ko: "시험이 쉬웠다.", note: "형용사로 대체" },
        { en: "(informal) The talks went pear-shaped. → (formal) The negotiations broke down.", ko: "협상이 결렬되었다.", note: "구동사·동사로 대체" },
        { en: "(informal) Let's get the ball rolling. → (formal) Let us begin.", ko: "시작합시다.", note: "단순 동사로" },
        { en: "(informal) It's a total rip-off. → (formal) It is seriously overpriced.", ko: "터무니없이 비싸다.", note: "속어 대체" },
        { en: "(neutral, email) I'll keep you in the loop.", ko: "진행 상황을 계속 알려 드리겠습니다.", note: "업무 메일에 적합" },
        { en: "(informal) The idea went down like a lead balloon. → (formal) The proposal met with considerable opposition.", ko: "그 제안은 상당한 반대에 부딪혔다.", note: "구조 변경" },
      ],
      mistakes: [
        { wrong: "(report) The project was a piece of cake.", right: "The project was completed without significant difficulties.", why: "보고서에는 구체적이고 중립적인 표현을 씁니다." },
        { wrong: "(formal letter) Your product is a total rip-off.", right: "Your product is seriously overpriced.", why: "격식 편지에 속어 금지." },
        { wrong: "(text to a friend) I wish to inform you that I am extremely happy.", right: "I'm over the moon!", why: "친구에게 지나치게 격식 있는 표현은 어색합니다." },
      ],
      comparison: {
        title: "격식 수준별 표현",
        headers: ["비격식 (관용어)", "격식·중립"],
        rows: [
          { a: "a piece of cake", b: "straightforward" },
          { a: "go pear-shaped", b: "fail / not go as planned" },
          { a: "a rip-off", b: "overpriced" },
          { a: "back to the drawing board", b: "reconsider the plan" },
          { a: "fed up with", b: "dissatisfied with" },
        ],
        summary: "관용어는 친구에게는 생기를, 보고서에는 모호함을 줍니다. 독자를 보고 고르세요.",
      },
    },
    {
      id: "binomials",
      level: "C1",
      title: "Binomials",
      titleKo: "이항 표현 (A and B 고정 쌍)",
      concept:
        "이항 표현(binomial)은 and, or, but 등으로 두 단어를 묶은 고정 표현입니다. sooner or later, safe and sound, ups and downs, sick and tired처럼 두 단어의 순서가 정해져 있어 바꾸면 어색합니다. 많은 이항 표현은 소리의 반복(두운: part and parcel, 각운: wear and tear)이나 리듬 덕분에 기억하기 쉽고, 구어와 문어 모두에서 자주 쓰입니다.",
      structure: {
        formulas: [
          "A and B: safe and sound, peace and quiet, ups and downs, sick and tired",
          "A or B: sooner or later, more or less, now or never",
          "같은 단어 반복: time and again, on and on, over and over",
          "전치사 쌍: by and large, up and down, back and forth",
        ],
        parts: [
          { label: "fixed order", ko: "순서 고정" },
          { label: "sound pattern", ko: "두운·각운으로 기억" },
          { label: "short → long", ko: "짧은 단어가 보통 먼저" },
        ],
        wordOrder: "이항 표현은 대체로 짧은 단어가 앞에(salt and pepper), 시간·논리상 먼저인 것이 앞에(cause and effect), 긍정이 부정보다 앞에(pros and cons, ups and downs) 오는 경향이 있습니다. 그러나 예외도 많아(ladies and gentlemen) 결국은 덩어리로 외워야 합니다.",
      },
      explanation: [
        {
          heading: "왜 순서가 중요한가",
          body:
            "이항 표현은 원어민에게 하나의 단어처럼 저장되어 있습니다. 그래서 'later or sooner', 'tired and sick', 'downs and ups'라고 하면 문법적으로는 이해되지만 즉시 부자연스럽게 들립니다. 한국어의 '이러쿵저러쿵', '오락가락'의 순서를 바꾸면 어색한 것과 같습니다. 이항 표현을 정확한 순서로 쓰면 영어가 매우 자연스럽게 들리므로 C1 수준에서 꼭 익혀 둘 가치가 있습니다. 순서를 외울 때는 소리 내어 여러 번 말해 리듬을 몸에 익히는 것이 가장 효과적입니다.",
        },
        {
          heading: "의미 유형",
          body:
            "이항 표현의 의미는 크게 세 가지로 나눌 수 있습니다. 첫째, 두 단어의 의미를 합친 경우입니다: 'salt and pepper', 'pros and cons(장단점)'. 둘째, 비슷한 단어를 겹쳐 강조하는 경우입니다: 'sick and tired(지긋지긋한)', 'peace and quiet(고요함)', 'safe and sound(무사히)', 'first and foremost(무엇보다 먼저)'. 셋째, 두 단어의 합과는 다른 관용적 의미를 가진 경우입니다: 'by and large(대체로)', 'odds and ends(잡동사니)', 'part and parcel(필수적인 부분)'. 세 번째 유형은 단어만 보고는 뜻을 추측하기 어려우므로 특히 주의해서 익혀야 합니다.",
        },
        {
          heading: "격식과 쓰임",
          body:
            "이항 표현의 격식 수준은 다양합니다. 'sick and tired', 'odds and ends'는 비격식, 'by and large', 'first and foremost', 'pros and cons'는 중립에서 격식까지 두루 쓰입니다. 법률 영어에는 'terms and conditions', 'null and void(무효인)', 'cease and desist(중지하다)' 같은 격식 이항 표현이 많습니다. 문장 안에서 이항 표현은 하나의 품사처럼 기능합니다. 'safe and sound'는 형용사구(arrived safe and sound), 'sooner or later'는 부사구(Sooner or later, you'll …), 'ups and downs'는 명사구(have its ups and downs)입니다. 이 기능을 알면 문장에 정확히 넣을 수 있습니다.",
        },
      ],
      examples: [
        { en: "Sooner or later, you'll have to tell her the truth.", ko: "조만간 그녀에게 진실을 말해야 할 거야.", note: "부사구" },
        { en: "The children arrived home safe and sound.", ko: "아이들이 무사히 집에 도착했다.", note: "형용사구" },
        { en: "Every job has its ups and downs.", ko: "모든 일에는 좋은 때와 힘든 때가 있다.", note: "명사구" },
        { en: "I'm sick and tired of waiting.", ko: "기다리는 게 지긋지긋하다.", note: "강조" },
        { en: "By and large, the event was a success.", ko: "대체로 그 행사는 성공적이었다.", note: "관용적 의미" },
        { en: "First and foremost, thank you all for coming.", ko: "무엇보다 먼저, 와 주신 모든 분께 감사드립니다.", note: "연설 도입" },
      ],
      mistakes: [
        { wrong: "Later or sooner, you'll understand.", right: "Sooner or later, you'll understand.", why: "순서 고정." },
        { wrong: "I'm tired and sick of it.", right: "I'm sick and tired of it.", why: "순서 고정." },
        { wrong: "They arrived safe and safely.", right: "They arrived safe and sound.", why: "고정된 단어 쌍을 바꾸지 않습니다." },
      ],
      comparison: {
        title: "자주 쓰는 이항 표현",
        headers: ["표현", "뜻"],
        rows: [
          { a: "sooner or later", b: "조만간, 결국" },
          { a: "ups and downs", b: "좋은 일과 나쁜 일, 굴곡" },
          { a: "by and large", b: "대체로" },
          { a: "peace and quiet", b: "평온, 고요함" },
          { a: "pros and cons", b: "장단점" },
        ],
        summary: "두 단어, 고정된 순서, 하나의 의미: 이항 표현은 덩어리째 리듬으로 외우세요.",
      },
    },
  ],
  pron: [
    {
      id: "idiom-rhythm",
      level: "C1",
      title: "Idiom rhythm",
      titleKo: "관용어의 리듬과 강세",
      sounds: [
        { symbol: "chunk", label: "관용어 전체를 한 호흡으로" },
        { symbol: "nuclear stress", label: "보통 마지막 내용어에 핵강세" },
        { symbol: "/ə/", label: "of, the, a, and 등 기능어는 약하게" },
        { symbol: "linking", label: "자음 + 모음 연결" },
      ],
      mouth:
        "관용어 안의 기능어(of, the, a, and)는 입을 거의 움직이지 않고 /ə/로 약하게 처리합니다. 'a piece of cake'에서 of는 /əv/로, 빠른 말에서는 /ə/까지 약해집니다. 강세를 받는 내용어에서만 입을 크게 벌리고 모음을 분명히 냅니다.",
      voicing:
        "관용어는 하나의 단어처럼 이어서 말하고, 마지막 내용어에서 음높이를 가장 크게 움직입니다. 중간에 멈추거나 모든 단어를 같은 세기로 읽으면 청자가 관용어로 인식하지 못하고 글자 그대로의 뜻으로 받아들일 수 있습니다.",
      koreanDifficulty:
        "한국어 화자는 낯선 관용어를 말할 때 단어 하나하나를 떠올리며 끊어 읽는 경향이 있어 'over | the | moon'처럼 들립니다. 또 기능어 of, the, and를 강하게 발음해 리듬이 무거워집니다. 관용어는 녹음을 듣고 덩어리째 따라 하는 섀도잉으로 익히는 것이 가장 효과적입니다.",
      stress:
        "대부분의 관용어는 마지막 내용어에 핵강세가 옵니다: 'a piece of CAKE', 'over the MOON', 'let the cat out of the BAG'. 이항 표현은 두 단어 모두 강세를 받지만 뒤가 더 강합니다: 'SAFE and SOUND', 'SOONer or LATer'. 대조를 강조할 때는 핵강세가 이동할 수 있습니다: 'It's not the END of the world, it's just a SETback.'",
      linking:
        "자음으로 끝나는 단어와 모음으로 시작하는 단어를 이어 말합니다: 'piece_of', 'out_of', 'sick_and tired', 'ups_and downs'. and는 /ən/ 또는 /n/으로 약해집니다: 'safe 'n' sound', 'rock 'n' roll'.",
      intonation:
        "감정 관용어는 감정을 실어 음폭을 넓힙니다: 'I'm over the MOON! ↗↘' (넓은 상승-하강). 위로할 때는 부드러운 하강조: 'It's not the end of the world. ↘'",
      examples: [
        { word: "a piece of cake", ipa: "/ə ˌpiːs əv ˈkeɪk/", ko: "식은 죽 먹기" },
        { word: "over the moon", ipa: "/ˌəʊvə ðə ˈmuːn/", ko: "매우 기쁜" },
        { word: "on edge", ipa: "/ɒn ˈedʒ/", ko: "초조한" },
        { word: "fed up", ipa: "/ˌfed ˈʌp/", ko: "진저리가 난" },
        { word: "safe and sound", ipa: "/ˌseɪf ən ˈsaʊnd/", ko: "무사히" },
        { word: "sooner or later", ipa: "/ˌsuːnər ɔː ˈleɪtə/", ko: "조만간" },
        { word: "ups and downs", ipa: "/ˌʌps ən ˈdaʊnz/", ko: "우여곡절" },
        { word: "break the ice", ipa: "/ˌbreɪk ðiː ˈaɪs/", ko: "어색함을 깨다" },
        { word: "spill the beans", ipa: "/ˌspɪl ðə ˈbiːnz/", ko: "비밀을 누설하다" },
        { word: "let off steam", ipa: "/ˌlet ɒf ˈstiːm/", ko: "울분을 풀다" },
        { word: "in the loop", ipa: "/ɪn ðə ˈluːp/", ko: "소식을 공유받는" },
      ],
    },
  ],
  vocab: [
    {
      id: "back-to-the-drawing-board", word: "back to the drawing board", ko: "원점으로 돌아가 다시 계획하다", ipa: "/ˌbæk tə ðə ˈdrɔːɪŋ bɔːd/", pos: "idiom", level: "C1",
      examples: [
        { en: "The client rejected our designs, so it's back to the drawing board.", ko: "고객이 디자인을 거절해서 처음부터 다시 해야 한다." },
        { en: "The experiment failed, and the team went back to the drawing board.", ko: "실험이 실패해 팀은 처음부터 다시 계획을 세웠다." },
      ],
      synonyms: ["start again", "back to square one", "start from scratch"], antonyms: [], collocations: ["it's back to the drawing board", "go back to the drawing board"],
      mistake: "drawing room(응접실)과 혼동 금지.",
      usage: "계획이 실패해 처음부터 다시 생각해야 할 때.", register: "중립·비격식",
    },
    {
      id: "ballpark-figure", word: "a ballpark figure", ko: "대략적인 수치, 어림값", ipa: "/ə ˈbɔːlpɑːk ˈfɪɡə/", pos: "idiom", level: "C1",
      examples: [
        { en: "Can you give me a ballpark figure for the cost?", ko: "비용을 대략적으로 알려 주시겠어요?" },
        { en: "A ballpark figure would be around ten thousand dollars.", ko: "어림잡아 1만 달러 정도일 겁니다." },
      ],
      synonyms: ["rough estimate", "approximate figure"], antonyms: ["exact figure"], collocations: ["give a ballpark figure", "in the right ballpark", "a ballpark estimate"],
      mistake: "ballpark 한 단어.",
      usage: "정확하지 않은 대략적인 숫자.", register: "비즈니스 중립",
    },
    {
      id: "think-outside-the-box", word: "think outside the box", ko: "고정관념에서 벗어나 생각하다", ipa: "/ˌθɪŋk aʊtˌsaɪd ðə ˈbɒks/", pos: "idiom", level: "C1",
      examples: [
        { en: "We need to think outside the box to solve this problem.", ko: "이 문제를 풀려면 틀에서 벗어나 생각해야 한다." },
        { en: "The company rewards staff who think outside the box.", ko: "그 회사는 창의적으로 생각하는 직원에게 보상한다." },
      ],
      synonyms: ["think creatively", "be innovative"], antonyms: ["think conventionally"], collocations: ["think outside the box", "out-of-the-box thinking"],
      mistake: "남용되어 진부하게 들릴 수 있으니 절제.",
      usage: "새롭고 독창적인 방식으로 생각하다.", register: "비즈니스",
    },
    {
      id: "get-the-ball-rolling", word: "get the ball rolling", ko: "(일을) 시작하다, 착수하다", ipa: "/ˌɡet ðə ˈbɔːl ˈrəʊlɪŋ/", pos: "idiom", level: "C1",
      examples: [
        { en: "Let me get the ball rolling by introducing our new manager.", ko: "새 매니저를 소개하는 것으로 시작하겠습니다." },
        { en: "We need someone to get the ball rolling on the new project.", ko: "새 프로젝트를 시작할 사람이 필요하다." },
      ],
      synonyms: ["start", "kick off", "set things in motion"], antonyms: ["stall"], collocations: ["get/start/set the ball rolling", "get the ball rolling on something"],
      mistake: "rolling 형태 고정.",
      usage: "활동이나 과정을 시작하다.", register: "중립",
    },
    {
      id: "keep-in-the-loop", word: "keep somebody in the loop", ko: "~에게 진행 상황을 계속 알리다", ipa: "/ˌkiːp ɪn ðə ˈluːp/", pos: "idiom", level: "C1",
      examples: [
        { en: "Please keep me in the loop.", ko: "진행 상황을 계속 알려 주세요." },
        { en: "I was out of the loop while I was on holiday.", ko: "휴가 중이라 소식을 몰랐다." },
      ],
      synonyms: ["keep somebody informed", "keep somebody posted"], antonyms: ["keep somebody in the dark"], collocations: ["keep somebody in the loop", "be out of the loop"],
      mistake: "loop 앞에 the 필수.",
      usage: "정보와 결정 사항을 계속 공유하다.", register: "비즈니스 중립",
    },
    {
      id: "cut-corners", word: "cut corners", ko: "(대충) 절차를 생략하다", ipa: "/ˌkʌt ˈkɔːnəz/", pos: "idiom", level: "C1",
      examples: [
        { en: "The builders cut corners to save money.", ko: "건설업자들이 돈을 아끼려고 대충 했다." },
        { en: "Never cut corners on safety.", ko: "안전에서는 절대 대충 하지 마라." },
      ],
      synonyms: ["skimp", "do a rush job"], antonyms: ["be thorough"], collocations: ["cut corners on something", "cut corners to save time/money"],
      mistake: "과거형도 cut. turn a corner(고비를 넘기다)와 구별.",
      usage: "시간·돈을 아끼려고 품질이나 규칙을 무시하다.", register: "중립",
    },
    {
      id: "over-the-moon", word: "over the moon", ko: "매우 기쁜", ipa: "/ˌəʊvə ðə ˈmuːn/", pos: "idiom", level: "B2",
      examples: [
        { en: "She was over the moon when she got the job.", ko: "그녀는 취업이 되자 무척 기뻐했다." },
        { en: "We're over the moon with the results.", ko: "우리는 결과에 매우 기쁘다." },
      ],
      synonyms: ["thrilled", "delighted", "on cloud nine"], antonyms: ["down in the dumps", "gutted"], collocations: ["over the moon about/with", "absolutely over the moon"],
      mistake: "on the moon ✗.",
      usage: "아주 기쁘고 행복한.", register: "비격식 (영국)",
    },
    {
      id: "down-in-the-dumps", word: "down in the dumps", ko: "우울한, 의기소침한", ipa: "/ˌdaʊn ɪn ðə ˈdʌmps/", pos: "idiom", level: "C1",
      examples: [
        { en: "He's been down in the dumps since his team lost.", ko: "그는 팀이 진 뒤로 우울해 있다." },
        { en: "Rainy days always make me feel down in the dumps.", ko: "비 오는 날은 항상 기분이 처진다." },
      ],
      synonyms: ["depressed", "low", "fed up"], antonyms: ["over the moon", "on cloud nine"], collocations: ["feel/be down in the dumps", "a bit down in the dumps"],
      mistake: "dumps 복수 고정.",
      usage: "기분이 처지고 슬픈 상태.", register: "비격식",
    },
    {
      id: "on-edge", word: "on edge", ko: "초조한, 신경이 곤두선", ipa: "/ɒn ˈedʒ/", pos: "idiom", level: "C1",
      examples: [
        { en: "Everyone was on edge while we waited for the results.", ko: "결과를 기다리는 동안 모두가 초조했다." },
        { en: "Too much coffee puts me on edge.", ko: "커피를 너무 많이 마시면 신경이 날카로워진다." },
      ],
      synonyms: ["nervous", "tense", "jumpy"], antonyms: ["relaxed", "calm"], collocations: ["be on edge", "put somebody on edge", "set somebody's teeth on edge"],
      mistake: "the 없이. on the edge of는 다른 뜻.",
      usage: "걱정이나 긴장으로 쉽게 짜증 내거나 놀라는 상태.",
    },
    {
      id: "let-off-steam", word: "let off steam", ko: "울분·에너지를 발산하다", ipa: "/ˌlet ɒf ˈstiːm/", pos: "idiom", level: "C1",
      examples: [
        { en: "After exams, the students went to the park to let off steam.", ko: "시험 후 학생들은 공원에 가서 에너지를 발산했다." },
        { en: "I go running to let off some steam.", ko: "나는 스트레스를 풀려고 달리기를 한다." },
      ],
      synonyms: ["unwind", "release tension", "blow off steam"], antonyms: ["bottle up"], collocations: ["let off (some) steam", "blow off steam (US)"],
      mistake: "off 생략 불가.",
      usage: "쌓인 감정이나 에너지를 해롭지 않은 방식으로 풀다.", register: "비격식",
    },
    {
      id: "fed-up", word: "fed up", ko: "진저리가 난, 싫증 난", ipa: "/ˌfed ˈʌp/", pos: "adjective / idiom", level: "B2",
      examples: [
        { en: "I'm fed up with the noise from next door.", ko: "옆집 소음에 진저리가 난다." },
        { en: "She got fed up with waiting and left.", ko: "그녀는 기다리다 지쳐서 떠났다." },
      ],
      synonyms: ["sick and tired", "annoyed", "frustrated"], antonyms: ["content", "satisfied"], collocations: ["fed up with", "get fed up", "thoroughly fed up"],
      mistake: "fed up with + 명사/-ing. 'fed up of'도 영국 구어에서 쓰이지만 with가 표준.",
      usage: "같은 일이 계속되어 짜증 나고 지친 상태.", register: "비격식",
    },
    {
      id: "weight-off-my-shoulders", word: "a weight off my shoulders", ko: "한시름 놓음, 큰 짐을 덜음", ipa: "/ə ˈweɪt ɒf maɪ ˈʃəʊldəz/", pos: "idiom", level: "C1",
      examples: [
        { en: "Paying off the loan was a weight off my shoulders.", ko: "대출을 다 갚으니 큰 짐을 던 기분이었다." },
        { en: "Telling her the truth was a weight off my mind.", ko: "그녀에게 진실을 말하니 한시름 놓였다." },
      ],
      synonyms: ["a load off my mind", "a relief"], antonyms: ["a burden"], collocations: ["a weight off my/your shoulders", "a weight off my mind"],
      mistake: "off from ✗. 주어에 따라 my → your/her.",
      usage: "걱정거리가 사라져 안도한 상태.", register: "비격식",
    },
  ],
};
