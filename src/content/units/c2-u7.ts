import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u7";

const TRANSCRIPT =
  "(연습용 가상 대화 녹취록) Two friends, Sam and Priya, planning a weekend trip\nSAM: So, the cottage, the one near the lake, is it still free next weekend?\nPRIYA: Yeah, I checked this morning. It's lovely, that place. Mind you, it's not cheap.\nSAM: How much are we talking?\nPRIYA: Two hundred quid or so for the two nights. Give or take.\nSAM: That's not bad, is it? If there's four of us, it's what, fifty each?\nPRIYA: Fifty-ish, yeah. Plus food and petrol and whatnot.\nSAM: Fair enough. Oh, and did you ask Jo?\nPRIYA: I did, actually. She said she'd love to, but she's got a thingy on Saturday. A wedding, I think.\nSAM: Oh, right. Shame. What about Dev?\nPRIYA: Dev's in, definitely. He's been on about it for ages, hasn't he?\nSAM: He has. Umpteen times. Right, so, the thing is, who's driving?\nPRIYA: Well, come to think of it, my car's just been serviced, so I could.\nSAM: Brilliant. You're a star, you are.\nPRIYA: Sorry, where was I? Oh yes, the cottage. I'll book it tonight, shall I?\nSAM: Go on, then.";

export const c2u7: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Fillers and discourse markers", titleKo: "간투사와 담화 표지",
      objective: "말을 이어 가며 생각할 시간을 벌고 흐름을 관리하는 표현(you know, let me see, the thing is, come to think of it, off the top of my head, where was I)을 자연스럽게 씁니다.",
      vocabIds: ["you-know", "let-me-see", "the-thing-is", "come-to-think-of-it", "off-the-top-of-my-head", "where-was-i"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:let-me-see"], prompt: "Someone asks you a difficult question and you need a moment to think. What do you say?",
          options: [
            { text: "Let me see…", why: "정답. 생각할 시간을 버는 표현." },
            { text: "Let me go.", why: "'놓아 줘'라는 뜻입니다." },
            { text: "See you.", why: "See you는 헤어질 때의 인사입니다. 생각할 시간을 벌 때는 Let me see…라고 합니다." },
          ],
          answer: 0,
          feedback: fb("let me see / let me think.", "Let me see… I think it was in 2015.", "침묵 대신 쓰는 시간 벌기 표현.", "let me see", "글쎄, 어디 보자"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:the-thing-is"], sentence: "I'd love to come. The ___ is, I've got an exam on Monday.",
          answers: ["thing", "problem"], traps: { things: "정형 표현은 the thing is (단수).", fact: "the fact is도 가능하지만 이 단원의 표현은 the thing is." },
          feedback: fb("the thing is = 문제는 ~야.", "The thing is, I've got an exam on Monday.", "거절·문제 제기 전 완충.", "the thing is", "문제는 말이야"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:come-to-think-of-it"], prompt: "'Come to think of it, I haven't seen Tom for weeks.' This phrase shows that the speaker…",
          options: [
            { text: "has just realised something", why: "정답. 말하다가 새로 떠오른 생각." },
            { text: "is giving an order", why: "Come으로 시작하지만 명령이 아닙니다. Come to think of it은 '생각해 보니'라는 뜻입니다." },
            { text: "planned to say this from the start", why: "즉흥적으로 떠오른 생각입니다." },
          ],
          answer: 0,
          feedback: fb("come to think of it = 그러고 보니.", "Come to think of it, I haven't seen Tom for weeks.", "자연스러운 화제 연결.", "come to think of it", "그러고 보니"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:off-the-top-of-my-head"], sentence: "From the top of my head, I'd say about fifty people came.",
          answers: ["Off the top of my head, I'd say about fifty people came"],
          feedback: fb("off the top of my head (전치사 off).", "Off the top of my head, I'd say about fifty people came.", "정확히 확인하지 않고 바로 떠오른 대로.", "off the top of my head", "지금 당장 생각나기로는"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:where-was-i"], sentence: "Sorry, I lost my train of thought. Where ___ I?",
          answers: ["was"], traps: { am: "정형 표현은 Where was I? (과거형).", were: "주어 I에는 was." },
          feedback: fb("Where was I? = 내가 어디까지 말했지?", "Sorry, where was I?", "lose one's train of thought.", "where was I", "어디까지 얘기했더라"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:you-know"], ko: "그 사람 있잖아, 안경 쓴 키 큰 사람.",
          words: ["You", "know,", "the", "tall", "guy", "with", "the", "glasses"], answers: ["You know, the tall guy with the glasses"],
          feedback: fb("you know = 있잖아 (공유 지식 확인).", "You know, the tall guy with the glasses.", "너무 자주 쓰면 산만함.", "you know", "있잖아"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:the-thing-is", "vocab:let-me-see"], source: "글쎄, 문제는 우리에게 시간이 충분하지 않다는 거야.",
          answers: ["Let me see, the thing is, we don't have enough time", "Well, the thing is, we don't have enough time", "Let me see… the thing is, we haven't got enough time", "Hmm, the thing is, we don't have enough time", "Well, the thing is we don't have enough time"],
          feedback: fb("시간 벌기 + 문제 제기.", "Well, the thing is, we don't have enough time.", "쉼표로 끊어 말하기.", "not enough time", "시간이 부족한"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Heads and tails", titleKo: "머리말과 꼬리말 (heads and tails)",
      objective: "구어 영어에서 화제를 먼저 제시하는 머리말('That restaurant, the food's amazing')과 문장 끝에 덧붙이는 꼬리말('It's lovely, that place', 'He's clever, Tom is')의 구조와 기능을 익힙니다.",
      grammarTopicId: "heads-tails",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:heads-tails"], prompt: "'That new café on the corner, have you been there yet?' The underlined first part is a…",
          options: [
            { text: "head: it introduces the topic first", why: "정답. 화제를 먼저 제시하고 대명사로 받음." },
            { text: "tail: it adds information at the end", why: "꼬리말은 문장 끝에 옵니다." },
            { text: "grammar mistake", why: "구어에서 정상적인 구조입니다." },
          ],
          answer: 0,
          feedback: fb("head + 대명사(there).", "That new café on the corner, have you been there yet?", "듣는 사람이 화제를 먼저 파악.", "head", "머리말"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:heads-tails"], sentence: "It's lovely, ___ place. (tail referring back to 'it')",
          answers: ["that", "this"], traps: { it: "꼬리말은 that/this + 명사로 다시 밝힙니다.", the: "구어 꼬리말은 주로 that place." },
          feedback: fb("tail = 대명사의 정체를 뒤에서 밝힘.", "It's lovely, that place.", "감정·평가 강조.", "tail", "꼬리말"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:heads-tails"], sentence: "He's really clever, Tom does.",
          answers: ["He's really clever, Tom is", "He's really clever, Tom"],
          feedback: fb("꼬리말 조동사는 본문과 일치: is.", "He's really clever, Tom is.", "He's → Tom is.", "Tom is", "톰 말이야"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:heads-tails"], instruction: "Rewrite with a head (topic first).", source: "Have you seen my brother's new flat?",
          answers: ["My brother's new flat, have you seen it?", "My brother's new flat, have you seen it", "My brother's new flat - have you seen it?"],
          feedback: fb("화제 앞으로 + it.", "My brother's new flat, have you seen it?", "대화에서 화제 전환에 유용.", "topic first", "화제 먼저"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:heads-tails"], prompt: "Where would heads and tails be LEAST appropriate?",
          options: [
            { text: "In a formal academic essay", why: "정답. 구어적 구조라 격식 글에는 부적절." },
            { text: "In a chat with friends", why: "가장 자연스러운 환경입니다." },
            { text: "In an informal podcast", why: "구어 상황이라 자연스럽습니다." },
          ],
          answer: 0,
          feedback: fb("heads/tails = 구어 전용.", "(essay) The restaurant serves excellent food.", "격식 글에서는 일반 어순.", "spoken grammar", "구어 문법"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:heads-tails"], ko: "정말 맛있었어, 그 카레.",
          words: ["It", "was", "delicious,", "that", "curry"], answers: ["It was delicious, that curry"],
          feedback: fb("평가 + 꼬리말.", "It was delicious, that curry.", "강조 효과.", "that curry", "그 카레"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:heads-tails"], source: "(머리말 사용) 내 사촌 말이야, 걔 다음 달에 결혼해.",
          answers: ["My cousin, she's getting married next month", "My cousin, he's getting married next month", "My cousin - she's getting married next month", "My cousin, she is getting married next month", "My cousin, they're getting married next month"],
          feedback: fb("head + 대명사 주어.", "My cousin, she's getting married next month.", "한국어 '~말이야'와 유사.", "get married", "결혼하다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: fast connected speech", titleKo: "발음: 빠른 연결 발화",
      objective: "원어민의 빠른 발화에서 일어나는 생략(elision), 동화(assimilation), 연결음(intrusive /r/, /j/, /w/), 축약(dunno, gotta, lemme)을 듣고 따라 합니다.",
      pronunciationId: "fast-connected-speech",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:fast-connected-speech"], prompt: "In fast speech, 'Let me see' often sounds like…",
          options: [
            { text: "lemme see", why: "정답. let me → lemme." },
            { text: "let-tuh-me see", why: "모음을 더하지 않습니다." },
            { text: "lee-mee see", why: "모음이 바뀌지 않습니다." },
          ],
          answer: 0,
          feedback: fb("t 생략 + 연결.", "let me → /ˈlemi/", "듣기용; 격식 글에서 쓰지 않음.", "lemme", "let me"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:fast-connected-speech", "speaking"],
          target: "I don't know what you mean.",
          feedback: fb("don't know → dunno, what you → wotcha.", "i DUNno | WOTcha MEAN", "t + y → /tʃ/ 동화.", "what you", "/ˈwɒtʃə/"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:fast-connected-speech", "listening"],
          audio: "Did you get the tickets in the end?",
          options: ["Did you get the tickets in the end?", "Did he get the tickets in the end?", "Do you get the tickets at the end?"], answers: ["Did you get the tickets in the end?"],
          feedback: fb("did you → /ˈdɪdʒə/.", "DIDja GET the TICKets in the END", "d + y → /dʒ/.", "in the end", "결국"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:fast-connected-speech"], prompt: "In 'next door', what usually happens to the /t/ in fast speech?",
          options: [
            { text: "It disappears: 'nex door'", why: "정답. 자음 사이의 t 생략(elision)." },
            { text: "It becomes /d/ and is stressed", why: "강세가 생기지 않습니다." },
            { text: "An extra vowel is added", why: "모음을 더하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("자음 + t + 자음 → t 탈락.", "next door → /neks dɔː/", "last night, must be도 같음.", "elision", "생략"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:fast-connected-speech", "speaking"],
          target: "We've got to go and see it, haven't we?",
          feedback: fb("got to → gotta, go and → go'n.", "we've GOTta GO'n SEE it | HAVen't we", "and → /n/.", "gotta", "have got to"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:fast-connected-speech", "listening"],
          audio: "I'm going to ask her about it.",
          answers: ["I'm going to ask her about it.", "I'm going to ask her about it", "I'm gonna ask her about it."],
          feedback: fb("going to → gonna, ask her → aska.", "i'm GONna ASK-er aBOUT-it", "h 탈락 + 연결.", "ask her", "/ˈɑːskə/"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Impromptu talk", titleKo: "말하기: 즉흥 발화",
      objective: "준비 없이 주어진 주제에 대해 1분 동안 말하며, 시간 벌기 표현, 머리말, 자기 수정, 화제 복귀 표현으로 유창성을 유지합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:let-me-see"],
          target: "That's a good question. Let me see, where do I start?",
          feedback: fb("질문 칭찬 + 시간 벌기.", "THAT'S a GOOD QUEStion | LEMme SEE | where do i START", "침묵 대신 자연스럽게.", "where do I start", "어디서부터 시작하지"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:let-me-see"],
          target: "Topic card: 'Your favourite place in your city'. Start talking.", promptKo: "시간 벌기 표현으로 시작해 즉흥적으로 말하세요.",
          requirements: [
            { pattern: "\\b(let me see|let me think|well|hmm|that's a good question|where do i start|off the top of my head)\\b", label: "시간 벌기" },
          ],
          feedback: fb("시간 벌기 → 화제.", "Hmm, let me see. Off the top of my head, I'd say the river path near my flat.", "곧바로 구체적 장소.", "off the top of my head", "바로 떠오르기로는"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:heads-tails"],
          target: "Listener: Why do you like it?", promptKo: "머리말이나 꼬리말을 사용해 이유를 말하세요.",
          requirements: [
            { pattern: "\\b(that place|this place|that path|that river|it's|it is|the river|the park)\\b", label: "머리말·꼬리말" },
          ],
          feedback: fb("꼬리말로 감정 강조.", "It's so peaceful, that path. Especially early in the morning.", "평가 + 꼬리말.", "peaceful", "평화로운"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:where-was-i"],
          target: "(You went off topic.) Get back to the main point.", promptKo: "화제로 돌아가는 표현을 쓰세요.",
          requirements: [
            { pattern: "\\b(where was i|anyway|as i was saying|getting back to|back to)\\b", label: "화제 복귀" },
          ],
          feedback: fb("화제 복귀 표현.", "Anyway, where was I? Oh yes, the river path.", "Oh yes로 다시 연결.", "anyway", "어쨌든"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "You make a small mistake while speaking. What is the most fluent way to fix it?",
          options: [
            { text: "Correct it quickly with 'I mean…' and keep going", why: "정답. 짧은 자기 수정." },
            { text: "Stop completely and apologise several times", why: "여러 번 사과하면 말의 흐름이 끊깁니다. I mean… 하고 고친 말을 붙인 뒤 계속하세요." },
            { text: "Start the whole talk again from the beginning", why: "유창성을 크게 해칩니다." },
          ],
          answer: 0,
          feedback: fb("자기 수정 = I mean / or rather.", "It's on the left, I mean the right, of the bridge.", "멈추지 않고 고치기.", "I mean", "아니, 내 말은"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Vague language", titleKo: "모호한 표현",
      objective: "구어에서 정확한 수치나 이름 대신 쓰는 모호한 표현(whatnot, thingy, -ish, give or take, or so, umpteen)을 이해하고 자연스럽게 씁니다.",
      vocabIds: ["whatnot", "thingy", "ish", "give-or-take", "or-so", "umpteen"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:ish"], prompt: "'Let's meet at sevenish.' What does this mean?",
          options: [
            { text: "At about seven o'clock", why: "정답. -ish = 대략." },
            { text: "At exactly seven o'clock", why: "-ish는 정확하지 않음을 나타냅니다." },
            { text: "Seven times", why: "횟수(seven times)가 아니라 시각입니다. -ish는 '~쯤'이라는 뜻을 더합니다." },
          ],
          answer: 0,
          feedback: fb("-ish = ~쯤, 약간 ~한.", "sevenish, fiftyish, greenish", "단독으로 'Ish.'라고도 답함.", "-ish", "~쯤"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:give-or-take"], sentence: "It'll cost about two hundred pounds, give or ___.",
          answers: ["take"], traps: { get: "정형 표현은 give or take.", receive: "give or take로 고정." },
          feedback: fb("give or take = 대략, 오차 포함.", "about two hundred pounds, give or take", "숫자 뒤에.", "give or take", "대략"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:thingy"], prompt: "'Can you pass me that thingy?' The speaker…",
          options: [
            { text: "can't remember or doesn't know the name of the object", why: "정답." },
            { text: "is talking about something very small", why: "작다는 뜻이 아닙니다. thingy는 이름이 생각나지 않을 때 쓰는 '그거'입니다." },
            { text: "is being very formal", why: "매우 비격식 표현입니다." },
          ],
          answer: 0,
          feedback: fb("thingy / whatsit / thingummy.", "Can you pass me that thingy?", "비격식 전용.", "thingy", "그거 (이름 모를 물건)"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:umpteen"], sentence: "I've told him umpteen time.",
          answers: ["I've told him umpteen times"],
          feedback: fb("umpteen + 복수명사.", "I've told him umpteen times.", "'수없이 많은' 과장.", "umpteen times", "수없이"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:or-so"], sentence: "The journey takes an hour ___ so.",
          answers: ["or"], traps: { and: "정형 표현은 or so.", about: "about an hour도 가능하지만 이 빈칸은 or so." },
          feedback: fb("숫자 + or so = 대략.", "The journey takes an hour or so.", "or thereabouts도 비슷.", "or so", "~정도"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:whatnot"], ko: "우리는 음식이랑 음료랑 이것저것 사야 해.",
          words: ["We", "need", "to", "buy", "food,", "drinks", "and", "whatnot"], answers: ["We need to buy food, drinks and whatnot"],
          feedback: fb("and whatnot = 기타 등등.", "We need to buy food, drinks and whatnot.", "and stuff, and so on.", "and whatnot", "기타 등등"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:or-so", "vocab:ish"], source: "스무 명쯤 왔어. 아마 대략 그 정도.",
          answers: ["About twenty people came, or so", "Twenty or so people came, give or take", "Twentyish people came, give or take", "Twenty or so people came", "About twentyish people came, give or take"],
          feedback: fb("숫자 모호화.", "Twenty or so people came, give or take.", "or so는 숫자 바로 뒤에.", "twenty or so", "스무 명쯤"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Tags and follow-up questions", titleKo: "꼬리 질문과 반응 질문",
      objective: "동의를 구하는 꼬리 질문(It's cold, isn't it?), 놀라움을 나타내는 같은 극성 꼬리 질문(So you're leaving, are you?), 짧은 반응 질문(Oh, is it? / Did you?)으로 대화를 이어 갑니다.",
      grammarTopicId: "response-tags-follow-ups",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:response-tags-follow-ups"], prompt: "A: 'I've just got back from Japan.' B: '___ How was it?'",
          options: [
            { text: "Oh, have you?", why: "정답. 조동사 일치 반응 질문." },
            { text: "Oh, did you?", why: "A는 현재완료(have)를 썼습니다." },
            { text: "Oh, are you?", why: "be 동사가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("반응 질문 = 상대 조동사 반복.", "I've just got back. → Oh, have you?", "관심 표시.", "Oh, have you?", "아, 그래?"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:response-tags-follow-ups"], sentence: "Dev's been on about it for ages, ___ he?",
          answers: ["hasn't"], traps: { "isn't": "Dev's = Dev has (been) → hasn't.", "doesn't": "현재완료이므로 hasn't." },
          feedback: fb("'s = has (been 앞).", "He's been on about it for ages, hasn't he?", "'s가 is인지 has인지 구별.", "be on about", "계속 얘기하다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:response-tags-follow-ups"], sentence: "Nobody called while I was out, didn't they?",
          answers: ["Nobody called while I was out, did they?"],
          feedback: fb("부정 주어(nobody) → 긍정 꼬리.", "Nobody called, did they?", "nobody → they.", "did they", "그렇지?"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:response-tags-follow-ups"], instruction: "Add a same-polarity tag to show surprise.", source: "So you're moving to Canada.",
          answers: ["So you're moving to Canada, are you?", "So you're moving to Canada, are you"],
          feedback: fb("긍정 + 긍정 꼬리 = 놀람·확인.", "So you're moving to Canada, are you?", "억양 상승.", "same-polarity tag", "같은 극성 꼬리"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:response-tags-follow-ups"], prompt: "'I'll book it tonight, shall I?' This tag is used to…",
          options: [
            { text: "offer to do something", why: "정답. I'll …, shall I? = 제안." },
            { text: "complain", why: "불평이 아닙니다. I'll … shall I?는 '내가 할까?'라고 나서는 말입니다." },
            { text: "ask for permission formally", why: "격식 허락 요청은 May I …?" },
          ],
          answer: 0,
          feedback: fb("제안 꼬리 shall I?", "I'll book it, shall I?", "Let's …, shall we?", "shall I", "내가 할까?"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:response-tags-follow-ups"], ko: "넌 정말 최고야, 진짜로.",
          words: ["You're", "a", "star,", "you", "are"], answers: ["You're a star, you are"],
          feedback: fb("강조 꼬리 (대명사 + 조동사).", "You're a star, you are.", "영국 구어의 강조.", "you are", "정말이야"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:response-tags-follow-ups"], source: "A: 나 어제 그녀를 봤어. B: 아, 그랬어? 잘 지내?",
          answers: ["Oh, did you? How is she?", "Oh, did you? Is she well?", "Oh, did you? How's she doing?", "Oh, did you? Is she OK?", "Did you? How is she?"],
          feedback: fb("I saw → did you?", "Oh, did you? How is she?", "과거 → did.", "how is she", "잘 지내?"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a conversation transcript", titleKo: "읽기: 대화 녹취록",
      objective: "연습용 가상 대화 녹취록을 읽고 머리말·꼬리말, 모호한 표현, 꼬리 질문, 담화 표지 같은 구어 문법의 특징을 찾아 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:heads-tails"], passage: TRANSCRIPT, question: "Which line contains a tail?",
          options: [
            { text: "It's lovely, that place.", why: "정답. that place가 it을 뒤에서 밝힘." },
            { text: "How much are we talking?", why: "평범한 의문문입니다. 꼬리말은 문장 뒤에 that place처럼 무엇인지 덧붙인 말입니다." },
            { text: "Go on, then.", why: "then은 '그럼'이라는 말일 뿐입니다. 꼬리말은 that place처럼 앞의 대명사가 무엇인지 덧붙인 말입니다." },
          ],
          answer: 0,
          feedback: fb("tail 찾기.", "It's lovely, that place.", "대명사 + 명사구.", "tail", "꼬리말"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:give-or-take"], passage: TRANSCRIPT, question: "How much does the cottage cost for two nights?",
          options: [
            { text: "About £200", why: "정답. 'Two hundred quid or so … Give or take.'" },
            { text: "Exactly £50", why: "50은 1인당 대략 금액입니다." },
            { text: "The text doesn't say", why: "대략적인 금액이 나옵니다." },
          ],
          answer: 0,
          feedback: fb("quid = 파운드(구어).", "Two hundred quid or so … Give or take.", "모호 표현 두 개.", "quid", "파운드(구어)"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:thingy"], passage: TRANSCRIPT, question: "Why can't Jo come?",
          options: [
            { text: "She has an event on Saturday, probably a wedding", why: "정답. 'a thingy … A wedding, I think.'" },
            { text: "She doesn't like the lake", why: "호수가 싫다는 말은 없습니다. she'd love to라고 했고, but 뒤의 Saturday 일정이 이유입니다." },
            { text: "She can't afford it", why: "돈 문제라는 말은 없습니다. but 뒤의 a thingy on Saturday, A wedding이 이유입니다." },
          ],
          answer: 0,
          feedback: fb("thingy → 나중에 구체화.", "she's got a thingy on Saturday. A wedding, I think.", "모호 → 구체.", "I think", "아마"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:umpteen"], passage: TRANSCRIPT, question: "What does 'Umpteen times' tell us about Dev?",
          options: [
            { text: "He has talked about the trip many times", why: "정답." },
            { text: "He has visited the cottage before", why: "가 본 횟수가 아닙니다. He's been on about it, 여행 이야기를 수없이 했다는 말입니다." },
            { text: "He doesn't want to go", why: "Dev's in, definitely." },
          ],
          answer: 0,
          feedback: fb("umpteen = 수없이.", "He's been on about it for ages … Umpteen times.", "과장된 모호 수량.", "umpteen", "수많은"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:come-to-think-of-it"], passage: TRANSCRIPT, question: "What does Priya realise when she says 'come to think of it'?",
          options: [
            { text: "That she could drive because her car has just been serviced", why: "정답." },
            { text: "That the cottage is too expensive", why: "앞에서 이미 말했습니다." },
            { text: "That Jo is coming after all", why: "조는 토요일 일정 때문에 못 옵니다. come to think of it 뒤의 my car's just been serviced가 답입니다." },
          ],
          answer: 0,
          feedback: fb("말하다 떠오른 생각.", "come to think of it, my car's just been serviced, so I could.", "즉흥적 제안.", "be serviced", "정비받다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:response-tags-follow-ups"], passage: TRANSCRIPT, question: "What is Priya doing when she says 'I'll book it tonight, shall I?'",
          options: [
            { text: "Offering to make the booking", why: "정답." },
            { text: "Refusing to book it", why: "거절이 아닙니다. I'll … shall I?는 '내가 예약할까?'라고 나서는 말입니다." },
            { text: "Asking Sam to pay", why: "돈을 내라는 말이 아닙니다. I'll book it, 자기가 예약하겠다고 나섭니다." },
          ],
          answer: 0,
          feedback: fb("I'll …, shall I? = 제안.", "I'll book it tonight, shall I? — Go on, then.", "Go on, then = 그래, 그렇게 해.", "go on, then", "그래 그럼"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: fast native speech", titleKo: "듣기: 빠른 원어민 발화",
      objective: "연습용 가상 대화의 빠른 발화를 듣고, 축약·생략·동화된 소리를 원래 단어로 복원해 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "pron:fast-connected-speech"],
          audio: "(practice chat) Whaddaya wanna do tonight?",
          options: ["What do you want to do tonight?", "What did you want tonight?", "Where do you want to go tonight?"], answers: ["What do you want to do tonight?"],
          feedback: fb("what do you → whaddaya, want to → wanna.", "WHADdaya WANna DO toNIGHT", "축약 복원.", "whaddaya", "what do you"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "pron:fast-connected-speech"],
          audio: "I don't know, I haven't really thought about it.",
          answers: ["I don't know, I haven't really thought about it.", "I don't know, I haven't really thought about it", "I dunno, I haven't really thought about it."],
          feedback: fb("I don't know → I dunno.", "i DUNno | i HAVEn't REALly THOUGHT about it", "about it 연결.", "dunno", "몰라"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:ish"],
          audio: "(practice chat) Let's say eightish at the usual place, yeah?",
          options: ["They will meet around eight at a place they often go to.", "They will meet at exactly eight at a new place.", "They will meet eight people."], answers: ["They will meet around eight at a place they often go to."],
          feedback: fb("eightish + the usual place.", "let's SAY EIGHTish | at the USual PLACE | YEAH", "yeah? = 확인 꼬리.", "the usual place", "늘 가던 곳"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:fast-connected-speech"],
          audio: "We've got to leave in a minute.",
          answers: ["We've got to leave in a minute.", "We've got to leave in a minute", "We've gotta leave in a minute."],
          feedback: fb("got to → gotta.", "we've GOTta LEAVE in a MINute", "in a minute = 곧.", "in a minute", "곧"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:response-tags-follow-ups"],
          audio: "(practice chat) A: I've quit my job. B: You've what? Seriously?",
          options: ["B is surprised and wants confirmation.", "B didn't hear because of noise.", "B is angry with A."], answers: ["B is surprised and wants confirmation."],
          feedback: fb("echo question = 놀람.", "you've WHAT ↗ | SERiously", "조동사 + what.", "you've what", "뭐라고?"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:response-tags-follow-ups"],
          target: "Friend: I've just booked a holiday to Iceland!", promptKo: "반응 질문으로 관심을 보이고 질문을 이어 가세요.",
          requirements: [
            { pattern: "\\b(have you|did you|really|no way|seriously)\\b", label: "반응 질문" },
          ],
          feedback: fb("반응 질문 + 후속 질문.", "Oh, have you? When are you going?", "대화를 넓히기.", "have you", "그래?"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: write as you speak", titleKo: "쓰기: 말하듯이 쓰기",
      objective: "친구에게 보내는 음성 메시지 대본이나 비격식 블로그 글처럼 '말하듯이' 씁니다. 담화 표지, 머리말·꼬리말, 모호한 표현, 꼬리 질문을 의도적으로 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which opening sounds most like natural speech?",
          options: [
            { text: "So, the trip, right, you're not going to believe this.", why: "정답. 담화 표지 + 머리말." },
            { text: "I am writing to inform you about the trip.", why: "I am writing to inform you는 격식 편지의 첫 문장입니다. 말할 때는 So, the trip처럼 화제부터 꺼냅니다." },
            { text: "The trip has been completed successfully.", why: "수동태 보고문입니다. 말할 때는 So, the trip처럼 화제부터 꺼냅니다." },
          ],
          answer: 0,
          feedback: fb("So + head + right.", "So, the trip, right, you're not going to believe this.", "구어 리듬.", "you're not going to believe this", "믿기 힘들 거야"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:heads-tails"], instruction: "Rewrite in a spoken style with a tail.", source: "The hotel was absolutely awful.",
          answers: ["It was absolutely awful, that hotel", "It was awful, that hotel", "It was absolutely awful, that hotel was", "It was absolutely awful, the hotel"],
          feedback: fb("대명사 + 평가 + 꼬리말.", "It was absolutely awful, that hotel.", "감정 강조.", "awful", "끔찍한"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:heads-tails", "vocab:ish", "grammar:response-tags-follow-ups"],
          prompt: "Write the script of a voice message to a friend (150–190 words) about something that happened to you recently. Make it sound like natural speech.",
          promptKo: "최근 겪은 일을 친구에게 전하는 음성 메시지 대본을 150~190단어로 쓰세요. 담화 표지(so / anyway / the thing is / come to think of it) 1회 이상, 모호한 표현(-ish / or so / give or take / whatnot) 1회 이상, 꼬리 질문이나 꼬리말 1회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(so|anyway|the thing is|come to think of it|you know|where was i)\\b", label: "담화 표지" },
            { pattern: "(\\w+ish\\b|\\bor so\\b|\\bgive or take\\b|\\bwhatnot\\b|\\bthingy\\b|\\bumpteen\\b)", label: "모호한 표현" },
            { pattern: "\\b(isn't it|wasn't it|aren't they|don't you|didn't i|did you|have you|shall i|shall we|you are|it was|that place|that one)\\b", label: "꼬리 질문·꼬리말" },
          ],
          sample: "Hiya, it's me. So, you'll never guess what happened on Saturday. You know that pottery class, the one I've been going on about for ages? Well, I finally went.\nI got there at tenish, and there were about twelve of us, give or take, all sitting round this huge table covered in clay and aprons and whatnot. The teacher, Maggie, she's brilliant, she is. Really calm, really patient.\nAnyway, the thing is, I was rubbish. Absolutely rubbish. My bowl collapsed umpteen times. At one point it flew off the wheel and landed on the floor. Everyone laughed, which was fine, I suppose. Come to think of it, it was quite funny, wasn't it?\nBut by the end I'd made this little cup thingy. It's a bit wonky, that cup, but I love it. Maggie says it'll be ready in a week or so, once it's been fired.\nSo, where was I? Oh yes. There's another class next month. You should come with me, shouldn't you? It'd be a laugh. Ring me back when you get this, yeah? Bye!",
          feedback: fb("인사 → 화제(머리말) → 사건 → 감정(꼬리말) → 제안.", "It's a bit wonky, that cup, but I love it.", "짧은 문장과 담화 표지.", "it'd be a laugh", "재미있을 거야"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Turn-taking", titleKo: "대화 순서 주고받기",
      objective: "대화에서 끼어들기(Sorry to interrupt, but…), 발언권 유지하기(Hang on, let me finish), 발언권 넘기기(What do you think?), 맞장구(backchannelling: Right, Mm-hm)를 적절히 사용합니다.",
      grammarTopicId: "turn-taking-language",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:turn-taking-language"], prompt: "You want to add a point while someone else is speaking. Which is most polite?",
          options: [
            { text: "Sorry to interrupt, but could I just add something?", why: "정답. 사과 + 허락 요청." },
            { text: "Stop talking. My turn.", why: "말을 그치라는 명령이라 무례합니다. Sorry to interrupt, but could I …?로 허락을 구하세요." },
            { text: "You're wrong, listen to me.", why: "상대가 틀렸다고 공격합니다. Sorry to interrupt, but could I …?로 허락을 구하세요." },
          ],
          answer: 0,
          feedback: fb("끼어들기 = 사과 + just.", "Sorry to interrupt, but could I just add something?", "just로 부담 줄이기.", "sorry to interrupt", "끼어들어 죄송하지만"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:turn-taking-language"], sentence: "Hang ___, let me just finish my point.",
          answers: ["on"], traps: { up: "hang up은 전화를 끊다입니다.", out: "hang out은 어울려 놀다입니다." },
          feedback: fb("hang on = 잠깐만 (발언권 유지).", "Hang on, let me just finish my point.", "hold on도 가능.", "hang on", "잠깐만"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:turn-taking-language"], sentence: "Can I just come in to here?",
          answers: ["Can I just come in here?"],
          feedback: fb("come in (here) = 끼어들다.", "Can I just come in here?", "to 불필요.", "come in", "(대화에) 끼다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:turn-taking-language"], instruction: "Hand the turn to Mia, using 'What'.", source: "(You have finished speaking and want Mia's opinion.)",
          answers: ["What do you think, Mia?", "Mia, what do you think?", "What's your view, Mia?", "What about you, Mia?", "What do you reckon, Mia?"],
          feedback: fb("발언권 넘기기.", "What do you think, Mia?", "이름 부르기.", "what do you think", "어떻게 생각해?"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:turn-taking-language"], prompt: "What is 'backchannelling'?",
          options: [
            { text: "Short sounds like 'mm-hm' or 'right' that show you are listening", why: "정답. 맞장구." },
            { text: "Talking behind someone's back", why: "뒷담화가 아닙니다. 듣고 있다는 신호로 넣는 mm-hm, right 같은 짧은 맞장구입니다." },
            { text: "Interrupting to change the topic", why: "맞장구는 발언권을 가져가지 않습니다." },
          ],
          answer: 0,
          feedback: fb("backchannel = 듣고 있다는 신호.", "Mm-hm. Right. Yeah. Really?", "한국어 '네, 응'과 유사.", "backchannelling", "맞장구"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:turn-taking-language"], ko: "말 끊어서 미안해. 계속해.",
          words: ["Sorry,", "I", "cut", "you", "off.", "Go", "on"], answers: ["Sorry, I cut you off. Go on"],
          feedback: fb("cut someone off = 말을 끊다.", "Sorry, I cut you off. Go on.", "발언권 돌려주기.", "go on", "계속해"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:turn-taking-language"], source: "한 가지만 덧붙여도 될까요? 그다음에 다시 넘겨 드릴게요.",
          answers: ["Could I just add one thing? Then I'll hand back to you", "Can I just add one thing? Then I'll hand back to you", "Could I just add one thing? Then I'll hand it back to you", "Could I just add one point? Then I'll pass back to you", "May I just add one thing? Then I'll hand back to you"],
          feedback: fb("허락 요청 + 발언권 반환.", "Could I just add one thing? Then I'll hand back to you.", "hand back to = 다시 넘기다.", "hand back to", "다시 넘기다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 7 exam", titleKo: "7단원 시험",
      objective: "C2 7단원의 담화 표지, 머리말·꼬리말, 모호한 표현, 꼬리 질문, 대화 순서, 빠른 연결 발화를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:heads-tails"], prompt: "Which sentence uses a head?",
          options: [
            { text: "Your sister, is she still in Berlin?", why: "정답." },
            { text: "She's still in Berlin, your sister.", why: "your sister가 문장 뒤에 있으니 꼬리말(tail)입니다. 머리말(head)은 문장 앞에 옵니다." },
            { text: "Is your sister still in Berlin?", why: "주제를 따로 떼어 놓지 않은 보통 의문문입니다. 머리말은 Your sister, is she …?처럼 앞에 던집니다." },
          ],
          answer: 0,
          feedback: fb("head = 화제 먼저.", "Your sister, is she still in Berlin?", "tail = 뒤에서 밝힘.", "head", "머리말"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:off-the-top-of-my-head"], sentence: "Off the top of my ___, I'd guess about thirty.",
          answers: ["head"], traps: { mind: "정형 표현은 off the top of my head." },
          feedback: fb("off the top of my head.", "Off the top of my head, I'd guess about thirty.", "확인 전 추정.", "I'd guess", "추측하건대"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:response-tags-follow-ups"], sentence: "Let's take a break, don't we?",
          answers: ["Let's take a break, shall we?"],
          feedback: fb("Let's … → shall we?", "Let's take a break, shall we?", "고정 꼬리.", "shall we", "~할까?"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:give-or-take"], prompt: "'It's three hours' drive, give or take.' The drive is…",
          options: [
            { text: "approximately three hours", why: "정답." },
            { text: "exactly three hours", why: "give or take는 대략입니다." },
            { text: "more than five hours", why: "약간의 오차일 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("give or take = 대략.", "three hours, give or take", "or so와 유사.", "give or take", "대략"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:turn-taking-language"], instruction: "Politely interrupt, starting 'Sorry to'.", source: "(Someone is talking and you need to correct a date.)",
          answers: ["Sorry to interrupt, but I think the date is wrong", "Sorry to interrupt, but I think that date's wrong", "Sorry to interrupt, but could I just correct the date?", "Sorry to interrupt, but the date isn't quite right", "Sorry to interrupt, but I think the date might be wrong"],
          feedback: fb("사과 + but + 내용.", "Sorry to interrupt, but I think the date is wrong.", "I think로 완화.", "sorry to interrupt", "끼어들어 죄송하지만"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:fast-connected-speech"],
          audio: "I've got to go, I'll ring you later.",
          options: ["I've got to go, I'll ring you later.", "I've got a goat, I'll bring it later.", "I forgot to go, I'll ring you later."], answers: ["I've got to go, I'll ring you later."],
          feedback: fb("got to → gotta.", "i've GOTta GO | i'll RING you LATer", "ring = 전화하다(영).", "ring someone", "전화하다"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:the-thing-is"], ko: "문제는, 아무도 지도를 안 가져왔다는 거야.",
          words: ["The", "thing", "is,", "nobody", "brought", "a", "map"], answers: ["The thing is, nobody brought a map"],
          feedback: fb("the thing is + 문제.", "The thing is, nobody brought a map.", "쉼표로 강조.", "the thing is", "문제는"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading", "vocab:ish"], passage: TRANSCRIPT, question: "How much will each person pay for the cottage, roughly?",
          options: [
            { text: "Around £50", why: "정답. 'Fifty-ish.'" },
            { text: "£200", why: "200파운드는 네 명이 이틀 묵는 전체 값입니다. 한 사람은 fifty each입니다." },
            { text: "Nothing", why: "공짜가 아닙니다. it's what, fifty each?라고 계산했습니다." },
          ],
          answer: 0,
          feedback: fb("-ish.", "Fifty-ish, yeah.", "숫자 + ish.", "fifty-ish", "50쯤"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:or-so", "vocab:whatnot"], source: "한 시간쯤 걸렸어. 서류랑 이것저것 작성하느라.",
          answers: ["It took an hour or so, filling in forms and whatnot", "It took an hour or so to fill in forms and whatnot", "It took an hour or so, what with forms and whatnot", "It took about an hour or so, filling in forms and whatnot", "It took an hour or so filling in forms and whatnot"],
          feedback: fb("or so + and whatnot.", "It took an hour or so, filling in forms and whatnot.", "모호 표현 두 개.", "fill in forms", "서류를 작성하다"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "grammar:turn-taking-language"],
          target: "Colleague: (talking for a long time) …and another thing about the budget…", promptKo: "정중하게 끼어들어 한마디 덧붙이세요.",
          requirements: [
            { pattern: "\\b(sorry to interrupt|can i just|could i just|if i could just|sorry, can i|may i just)\\b", label: "정중한 끼어들기" },
          ],
          feedback: fb("끼어들기 표현.", "Sorry to interrupt, but could I just say something about the budget?", "just로 부드럽게.", "could I just", "잠깐 ~해도 될까요"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "heads-tails",
      level: "C2",
      title: "Heads and tails in spoken English",
      titleKo: "구어의 머리말과 꼬리말 (heads and tails)",
      concept:
        "구어 영어에는 글에서는 잘 쓰지 않는 독특한 문법 구조가 있습니다. 머리말(head)은 화제가 되는 명사구를 문장 앞에 먼저 꺼내고 대명사로 다시 받는 구조입니다: 'That new café, have you been there?' 꼬리말(tail)은 대명사로 먼저 말한 뒤, 문장 끝에서 그것이 무엇인지 다시 밝히거나 평가를 강조하는 구조입니다: 'It's lovely, that place.' 'He's clever, Tom is.' 둘 다 실시간 대화에서 듣는 사람의 이해를 돕고 감정을 드러내는 기능을 합니다.",
      structure: {
        formulas: [
          "head: 명사구, + 대명사를 포함한 절 (My brother's flat, have you seen it?)",
          "tail 1: 대명사 절, + that/this + 명사 (It's lovely, that place.)",
          "tail 2: 대명사 절, + 명사 + 조동사 (He's clever, Tom is.)",
          "tail 3: 대명사 절, + 대명사 + 조동사 (You're a star, you are.)",
        ],
        parts: [
          { label: "head", ko: "화제를 먼저 제시 → 듣는 사람이 준비" },
          { label: "tail", ko: "끝에서 대명사의 정체를 밝힘 / 평가 강조" },
          { label: "register", ko: "비격식 구어 전용" },
        ],
        wordOrder: "꼬리말의 조동사는 본문 동사와 일치해야 합니다: 'He's (= is) clever, Tom is.' / 'She's (= has) been everywhere, Jo has.' / 'They work hard, those two do.'",
      },
      explanation: [
        {
          heading: "머리말: 화제부터 꺼내기",
          body:
            "대화에서는 듣는 사람이 무엇에 관한 이야기인지 먼저 알면 이해하기 쉽습니다. 'Have you seen my brother's new flat that he bought last month?'처럼 긴 정보를 문장 안에 넣는 대신, 'My brother's new flat, the one he bought last month, have you seen it?'처럼 화제를 먼저 꺼내고 대명사(it)로 다시 받습니다. 한국어의 '내 동생 새 집 말이야, 너 가 봤어?'와 매우 비슷한 구조여서 한국인 학습자에게 익숙하게 느껴질 수 있습니다. 머리말은 특히 화제를 바꾸거나 여러 대상 중 하나를 골라 말할 때 유용합니다.",
        },
        {
          heading: "꼬리말: 끝에서 다시 밝히고 강조하기",
          body:
            "꼬리말은 말하는 사람이 대명사를 먼저 쓴 뒤 '혹시 모를까 봐' 그 대상을 다시 밝히거나, 감정과 평가를 강조하는 데 씁니다. 'It's lovely, that place'는 'That place is lovely'보다 감탄이 더 강하게 느껴집니다. 'He's really clever, Tom is'나 'You're a star, you are'처럼 명사·대명사 + 조동사로 된 꼬리말은 특히 영국 구어에서 흔하며, 친근하고 따뜻한 강조의 느낌을 줍니다. 이때 조동사는 본문의 동사와 시제·종류가 일치해야 하므로, 'He's'가 is인지 has인지 구별하는 것이 중요합니다.",
        },
        {
          heading: "언제 쓰고 언제 피할까",
          body:
            "머리말과 꼬리말은 틀린 문법이 아니라 구어 문법의 정상적인 일부입니다. 영어 코퍼스 연구(예: Cambridge 학자들의 구어 문법 연구)는 이런 구조가 일상 대화에서 매우 자주 나타난다는 것을 보여 줍니다. 그러나 격식 있는 글, 학술 에세이, 공식 보고서에서는 쓰지 않습니다. 비격식 이메일이나 메시지, 대본, 소설 속 대화에서는 인물의 말투를 자연스럽게 만드는 데 효과적입니다. C2 학습자는 이 구조를 이해하고 들을 수 있어야 하며, 친구와의 대화에서 적절히 사용하면 훨씬 자연스럽게 들립니다.",
        },
      ],
      examples: [
        { en: "That new café on the corner, have you been there yet?", ko: "모퉁이 새 카페 말이야, 가 봤어?", note: "head" },
        { en: "My cousin, she's getting married next month.", ko: "내 사촌 말이야, 다음 달에 결혼해.", note: "head" },
        { en: "It's lovely, that place.", ko: "거기 정말 좋아, 그곳.", note: "tail" },
        { en: "He's really clever, Tom is.", ko: "걔 정말 똑똑해, 톰 말이야.", note: "tail + 조동사" },
        { en: "You're a star, you are.", ko: "넌 정말 최고야, 진짜로.", note: "강조 tail" },
        { en: "It was delicious, that curry.", ko: "정말 맛있었어, 그 카레.", note: "tail" },
      ],
      mistakes: [
        { wrong: "He's really clever, Tom does.", right: "He's really clever, Tom is.", why: "꼬리 조동사는 본문과 일치." },
        { wrong: "My brother's new flat, have you seen?", right: "My brother's new flat, have you seen it?", why: "머리말은 대명사로 다시 받음." },
        { wrong: "(essay) The policy, it has many problems.", right: "(essay) The policy has many problems.", why: "격식 글에서는 쓰지 않음." },
      ],
      comparison: {
        title: "일반 어순 vs 머리말·꼬리말",
        headers: ["일반 어순 (중립·격식)", "머리말·꼬리말 (구어)"],
        rows: [
          { a: "Have you seen my brother's flat?", b: "My brother's flat, have you seen it?" },
          { a: "That place is lovely.", b: "It's lovely, that place." },
          { a: "Tom is really clever.", b: "He's really clever, Tom is." },
          { a: "You are wonderful.", b: "You're a star, you are." },
        ],
        summary: "머리말은 화제를 먼저, 꼬리말은 강조를 끝에. 친근한 대화에서만 쓰세요.",
      },
    },
    {
      id: "response-tags-follow-ups",
      level: "C2",
      title: "Tags and follow-up questions",
      titleKo: "꼬리 질문과 반응 질문",
      concept:
        "꼬리 질문(question tags)과 짧은 반응 질문(reply questions)은 대화를 이어 가고 관심과 태도를 드러내는 핵심 장치입니다. 반대 극성 꼬리(It's cold, isn't it?)는 동의를 구하고, 같은 극성 꼬리(So you're leaving, are you?)는 놀람이나 의심을 나타냅니다. 반응 질문(Oh, have you? / Did you?)은 상대의 말에 관심을 보이고, 제안 꼬리(I'll do it, shall I? / Let's go, shall we?)는 제안을 부드럽게 만듭니다.",
      structure: {
        formulas: [
          "반대 극성: 긍정문, + 부정 꼬리 (It's cold, isn't it?) / 부정문, + 긍정 꼬리",
          "같은 극성: 긍정문, + 긍정 꼬리 (So you're moving, are you?) = 놀람·확인",
          "반응 질문: (Oh,) + 조동사 + 대명사? (I've been to Peru. → Oh, have you?)",
          "제안 꼬리: I'll …, shall I? / Let's …, shall we?",
          "부정 주어: Nobody / Nothing …, + 긍정 꼬리 (Nobody called, did they?)",
        ],
        parts: [
          { label: "tag", ko: "조동사 + 대명사 (문장 끝)" },
          { label: "reply question", ko: "상대 문장의 조동사 반복" },
          { label: "intonation", ko: "↘ 확인 / ↗ 진짜 질문·놀람" },
        ],
        wordOrder: "꼬리의 조동사는 본문 동사를 따릅니다: be → be, have(완료) → have, 일반동사 → do/does/did, 조동사 → 그 조동사. 'I'm right, aren't I?'는 예외적 형태입니다(amn't I ✗).",
      },
      explanation: [
        {
          heading: "극성과 억양으로 의미가 바뀐다",
          body:
            "반대 극성 꼬리 질문은 억양에 따라 의미가 달라집니다. 'It's cold, isn't it ↘'처럼 내리면 이미 알고 있는 사실에 대한 동의를 구하는 것이고, 'You've met her, haven't you ↗'처럼 올리면 정말로 확인을 요청하는 질문입니다. 같은 극성 꼬리는 전혀 다른 기능을 합니다. 'So you're moving to Canada, are you?'는 방금 알게 된 정보에 대한 놀람, 관심, 때로는 의심이나 빈정거림을 나타냅니다. 'Oh, you think that's funny, do you?'처럼 화난 어조로 쓰이기도 하므로 억양과 상황을 함께 해석해야 합니다.",
        },
        {
          heading: "반응 질문으로 대화 이어 가기",
          body:
            "상대가 'I've just got back from Japan'이라고 했을 때 'Oh, have you?'라고 짧게 반응하면 관심을 보이면서 상대가 이야기를 계속하도록 격려할 수 있습니다. 이때 조동사는 상대 문장을 정확히 따라야 합니다: 'I saw her yesterday' → 'Did you?', 'She's pregnant' → 'Is she?', 'I can't swim' → 'Can't you?' 한국어의 '아, 그래?'에 해당하지만 영어에서는 동사 형태를 맞춰야 하므로 순간적인 문법 처리가 필요합니다. 반응 질문 뒤에 후속 질문(How was it? When did that happen?)을 붙이면 대화가 훨씬 자연스럽게 확장됩니다.",
        },
        {
          heading: "까다로운 경우들",
          body:
            "몇 가지 형태는 주의해야 합니다. 'Dev's been on about it for ages'의 's는 has이므로 꼬리는 hasn't he입니다. nobody, nothing, never, hardly처럼 부정 의미가 있는 단어가 들어간 문장은 긍정 꼬리를 씁니다: 'Nobody called, did they?', 'You hardly know him, do you?' nobody/somebody 뒤 꼬리 대명사는 they입니다. 'I'm right, aren't I?'는 불규칙한 형태이고, 명령문 뒤에는 will you/won't you/can you를 씁니다: 'Close the door, will you?' 'Let's'는 항상 shall we입니다. 영국 영어에서는 'You're a star, you are'처럼 대명사 + 조동사를 강조용 꼬리로 붙이기도 합니다.",
        },
      ],
      examples: [
        { en: "It's freezing today, isn't it?", ko: "오늘 정말 춥다, 그렇지?", note: "반대 극성 ↘" },
        { en: "So you're moving to Canada, are you?", ko: "그러니까 캐나다로 이사 간다고?", note: "같은 극성 = 놀람" },
        { en: "A: I've just got back from Japan. B: Oh, have you?", ko: "A: 일본에서 막 돌아왔어. B: 아, 그래?", note: "반응 질문" },
        { en: "I'll book it tonight, shall I?", ko: "오늘 밤에 내가 예약할까?", note: "제안" },
        { en: "Nobody called while I was out, did they?", ko: "나 없을 때 아무도 전화 안 했지?", note: "부정 주어" },
        { en: "Dev's been on about it for ages, hasn't he?", ko: "데브가 그 얘기 오래전부터 했잖아, 그렇지?", note: "'s = has" },
      ],
      mistakes: [
        { wrong: "Nobody called, didn't they?", right: "Nobody called, did they?", why: "부정 주어 → 긍정 꼬리." },
        { wrong: "Let's go, don't we?", right: "Let's go, shall we?", why: "Let's → shall we." },
        { wrong: "He's been there, isn't he?", right: "He's been there, hasn't he?", why: "'s been = has been." },
      ],
      comparison: {
        title: "꼬리 질문의 종류",
        headers: ["형태", "기능"],
        rows: [
          { a: "It's cold, isn't it? ↘", b: "동의 구하기" },
          { a: "You've met her, haven't you? ↗", b: "진짜 확인 질문" },
          { a: "So you're leaving, are you?", b: "놀람·관심·의심" },
          { a: "Oh, did you?", b: "관심 표시, 대화 격려" },
        ],
        summary: "조동사를 정확히 맞추고, 억양으로 의도를 전달하세요.",
      },
    },
    {
      id: "turn-taking-language",
      level: "C2",
      title: "Turn-taking language",
      titleKo: "대화 순서 주고받기 표현",
      concept:
        "자연스러운 대화는 발언권(turn)을 주고받는 과정입니다. 끼어들기(Sorry to interrupt, but… / Can I just come in here?), 발언권 유지하기(Hang on, let me finish / Just to finish my point…), 발언권 넘기기(What do you think? / Over to you), 맞장구(backchannelling: mm-hm, right, really?)를 상황에 맞게 사용하면 회의와 토론에서 공손하면서도 적극적으로 참여할 수 있습니다.",
      structure: {
        formulas: [
          "끼어들기: Sorry to interrupt, but… / Can I just come in here? / If I could just add…",
          "발언권 유지: Hang on, let me finish. / Just to finish my point… / Bear with me.",
          "발언권 넘기기: What do you think, Mia? / Over to you. / I'll hand over to…",
          "되돌려 주기: Sorry, I cut you off. Go on. / You were saying?",
          "맞장구: Mm-hm. / Right. / Really? / I see.",
        ],
        parts: [
          { label: "taking the floor", ko: "발언권 얻기" },
          { label: "holding the floor", ko: "발언권 유지" },
          { label: "yielding the floor", ko: "발언권 넘기기" },
        ],
        wordOrder: "끼어들 때는 just, quickly, briefly를 넣어 부담을 줄입니다: 'Could I just quickly add something?' 'Sorry to interrupt'는 to + 동사원형이고, 'Sorry for interrupting'도 가능합니다.",
      },
      explanation: [
        {
          heading: "공손하게 끼어들기",
          body:
            "영어권 회의나 토론에서는 침묵하며 차례를 기다리기만 하면 발언할 기회를 놓치기 쉽습니다. 상대가 숨을 쉬거나 문장을 마치는 순간을 잡아 'Sorry to interrupt, but…'이나 'Can I just come in here?'처럼 짧은 사과와 함께 끼어드는 것은 무례한 일이 아니라 적극적인 참여로 여겨집니다. just, briefly, quickly 같은 단어는 '오래 걸리지 않는다'는 신호를 보내 끼어들기의 부담을 줄입니다. 반대로 'Stop talking'이나 'You're wrong' 같은 직접적인 표현은 매우 공격적으로 들리므로 피해야 합니다.",
        },
        {
          heading: "발언권 지키고 넘기기",
          body:
            "누군가 내 말을 끊으려 할 때 'Hang on, let me just finish'나 'Just to finish my point…'로 정중하게 발언권을 지킬 수 있습니다. 말을 마친 뒤에는 'What do you think, Mia?'처럼 이름을 불러 다음 사람에게 발언권을 넘기면 대화가 원활해집니다. 실수로 상대의 말을 끊었다면 'Sorry, I cut you off. Go on'이나 'You were saying?'으로 돌려주는 것이 예의입니다. 회의 진행자라면 'I'll hand over to Sam now'처럼 명시적으로 순서를 관리할 수 있습니다.",
        },
        {
          heading: "맞장구와 문화 차이",
          body:
            "듣는 사람이 'mm-hm', 'right', 'yeah', 'really?' 같은 짧은 소리를 내는 것을 backchannelling이라고 합니다. 이는 발언권을 빼앗지 않으면서 '잘 듣고 있다'는 신호를 보냅니다. 한국어 대화의 '네, 네'나 '응'과 비슷하지만, 빈도와 방식은 문화마다 다릅니다. 영어 화상 회의에서 아무 반응 없이 듣기만 하면 상대가 이해했는지 불안해할 수 있으므로 고개 끄덕임과 짧은 맞장구를 적절히 사용하세요. 다만 상대가 말하는 도중 'yes, yes, yes'를 빠르게 반복하면 '빨리 끝내라'는 뜻으로 들릴 수 있으니 주의해야 합니다.",
        },
      ],
      examples: [
        { en: "Sorry to interrupt, but could I just add something?", ko: "끼어들어 죄송하지만 한마디 덧붙여도 될까요?", note: "끼어들기" },
        { en: "Can I just come in here?", ko: "제가 잠깐 말씀드려도 될까요?", note: "끼어들기" },
        { en: "Hang on, let me just finish my point.", ko: "잠깐만요, 제 말 좀 마저 할게요.", note: "발언권 유지" },
        { en: "What do you think, Mia?", ko: "미아, 어떻게 생각해요?", note: "넘기기" },
        { en: "Sorry, I cut you off. Go on.", ko: "말 끊어서 미안해요. 계속하세요.", note: "되돌려 주기" },
        { en: "Mm-hm. Right. I see.", ko: "음. 그렇군요. 알겠어요.", note: "맞장구" },
      ],
      mistakes: [
        { wrong: "Can I just come in to here?", right: "Can I just come in here?", why: "come in here (to ✗)." },
        { wrong: "Hang up, let me finish.", right: "Hang on, let me finish.", why: "hang up = 전화를 끊다." },
        { wrong: "Sorry for interrupt.", right: "Sorry to interrupt. / Sorry for interrupting.", why: "to + 원형 / for + -ing." },
      ],
      comparison: {
        title: "대화 순서 관리 표현",
        headers: ["목적", "표현"],
        rows: [
          { a: "끼어들기", b: "Sorry to interrupt, but… / Can I just come in here?" },
          { a: "발언권 유지", b: "Hang on, let me finish. / Bear with me." },
          { a: "발언권 넘기기", b: "What do you think? / Over to you." },
          { a: "듣고 있음 표시", b: "Mm-hm. / Right. / Really?" },
        ],
        summary: "짧은 사과와 just로 부드럽게 끼어들고, 이름을 불러 발언권을 넘기세요.",
      },
    },
  ],
  pron: [
    {
      id: "fast-connected-speech",
      level: "C2",
      title: "Fast connected speech",
      titleKo: "빠른 연결 발화 (생략, 동화, 축약)",
      sounds: [
        { symbol: "elision", label: "자음 사이 /t/ /d/ 탈락 (nex(t) door)" },
        { symbol: "/t/+/j/ → /tʃ/", label: "what you → wotcha" },
        { symbol: "/d/+/j/ → /dʒ/", label: "did you → didja" },
        { symbol: "weak forms", label: "and → /n/, of → /ə/, to → /tə/" },
        { symbol: "h-dropping", label: "ask her → aska, tell him → tell-im" },
      ],
      mouth:
        "빠른 발화에서 혀와 입술은 다음 소리를 미리 준비합니다. 'next door'에서 t를 위해 혀를 올렸다가 바로 d로 넘어가며 t는 거의 들리지 않습니다. 'did you'에서는 d를 발음하던 혀가 y의 위치로 미끄러지며 /dʒ/가 됩니다. 입을 크게 벌리지 않고 기능어는 매우 짧게 처리합니다.",
      voicing:
        "내용어(명사, 동사, 형용사)는 분명히, 기능어(관사, 전치사, 대명사, 조동사)는 짧고 약하게 말합니다. 그 결과 'What do you want to do?'는 /ˈwɒdəjə ˈwɒnə ˈduː/처럼 세 덩어리로 들립니다. 듣기에서는 강세 받은 단어를 먼저 잡고, 약한 부분은 문법 지식으로 복원합니다.",
      koreanDifficulty:
        "한국인 학습자는 교과서식으로 모든 단어를 또박또박 배웠기 때문에 원어민의 빠른 발화에서 'didja', 'gonna', 'wotcha'를 다른 단어로 오해하기 쉽습니다. 또 한국어 받침 규칙에 따라 자음 뒤에 모음을 넣어(next → 넥스트) 리듬이 느려집니다. 연습 목표는 '말할 때 모든 축약을 쓰는 것'이 아니라 '들을 때 복원할 수 있는 것', 그리고 말할 때 기능어를 약하게 하는 것입니다.",
      stress:
        "빠른 발화에서도 강세 리듬은 유지됩니다. 강세 음절 사이의 간격이 대체로 일정하게 느껴지도록 약한 음절을 압축합니다: 'I've GOT to GO' → /aɪv ˈɡɒtə ˈɡəʊ/. 강세 음절의 모음은 줄이지 않습니다.",
      linking:
        "자음 + 모음 연결: 'ask_her' → /ˈɑːskə/, 'about_it' → /əˈbaʊtɪt/. 모음 + 모음 사이 연결음: 'go_(w)on', 'I_(j)agree', 영국 영어의 'law_(r)and order'. 같은 자음이 만나면 한 번만: 'bus_stop', 'big_game'.",
      intonation:
        "빠른 비격식 대화에서는 억양 단위가 짧아지고, 확인용 'yeah? ↗', 'right? ↗'이 문장 끝에 자주 붙습니다. 놀람의 echo question은 높게 올립니다: 'You've WHAT? ↗'",
      examples: [
        { word: "gonna", ipa: "/ˈɡənə/", ko: "going to" },
        { word: "wanna", ipa: "/ˈwɒnə/", ko: "want to" },
        { word: "gotta", ipa: "/ˈɡɒtə/", ko: "got to" },
        { word: "dunno", ipa: "/dəˈnəʊ/", ko: "don't know" },
        { word: "lemme", ipa: "/ˈlemi/", ko: "let me" },
        { word: "didja", ipa: "/ˈdɪdʒə/", ko: "did you" },
        { word: "wotcha", ipa: "/ˈwɒtʃə/", ko: "what you / what are you" },
        { word: "whaddaya", ipa: "/ˈwɒdəjə/", ko: "what do you" },
        { word: "next door", ipa: "/ˌneks ˈdɔː/", ko: "옆집 (t 탈락)" },
        { word: "fish and chips", ipa: "/ˌfɪʃ n ˈtʃɪps/", ko: "피시 앤 칩스 (and → n)" },
        { word: "cup of tea", ipa: "/ˌkʌp ə ˈtiː/", ko: "차 한 잔 (of → ə)" },
      ],
    },
  ],
  vocab: [
    {
      id: "you-know", word: "you know", ko: "있잖아, 알지", ipa: "/jə ˈnəʊ/", pos: "discourse marker", level: "C2",
      examples: [
        { en: "You know, the tall guy with the glasses.", ko: "있잖아, 안경 쓴 키 큰 사람." },
        { en: "It was, you know, a bit awkward.", ko: "그게, 좀 어색했어." },
      ],
      synonyms: ["I mean", "like"], antonyms: [], collocations: ["you know what I mean", "you know the one"],
      mistake: "지나치게 반복하면 산만하게 들림.",
      usage: "공유된 지식을 확인하거나 말을 고를 시간을 벌 때.",
    },
    {
      id: "let-me-see", word: "let me see", ko: "글쎄, 어디 보자", ipa: "/ˌlemi ˈsiː/", pos: "phrase", level: "C2",
      examples: [
        { en: "Let me see… I think it was in 2015.", ko: "어디 보자… 2015년이었던 것 같아." },
        { en: "Let me see what I can do.", ko: "내가 뭘 할 수 있을지 볼게." },
      ],
      synonyms: ["let me think", "hmm"], antonyms: [], collocations: ["let me see now", "let me see what I can do"],
      mistake: "빠르게 말하면 lemme see.",
      usage: "생각하거나 기억을 떠올리는 동안 쓰는 시간 벌기 표현.",
    },
    {
      id: "the-thing-is", word: "the thing is", ko: "문제는 말이야", ipa: "/ðə ˈθɪŋ ɪz/", pos: "phrase", level: "C2",
      examples: [
        { en: "I'd love to come. The thing is, I've got an exam on Monday.", ko: "가고 싶어. 근데 문제는 월요일에 시험이 있어." },
        { en: "The thing is, nobody brought a map.", ko: "문제는 아무도 지도를 안 가져왔다는 거야." },
      ],
      synonyms: ["the problem is", "the trouble is"], antonyms: [], collocations: ["the thing is, …"],
      mistake: "구어에서 'The thing is is …'처럼 is를 반복하기도 하지만 글에서는 피함.",
      usage: "문제, 이유, 핵심을 꺼내기 전 완충 표현.",
    },
    {
      id: "come-to-think-of-it", word: "come to think of it", ko: "그러고 보니", ipa: "/ˌkʌm tə ˈθɪŋk əv ɪt/", pos: "phrase", level: "C2",
      examples: [
        { en: "Come to think of it, I haven't seen Tom for weeks.", ko: "그러고 보니 톰을 몇 주째 못 봤네." },
        { en: "Come to think of it, my car's just been serviced, so I could drive.", ko: "그러고 보니 내 차 막 정비했으니 내가 운전할 수 있어." },
      ],
      synonyms: ["now that I think about it", "actually"], antonyms: [], collocations: ["come to think of it, …"],
      mistake: "문두나 문미에 씀.",
      usage: "말하는 도중 새로 떠오른 생각을 덧붙일 때.",
    },
    {
      id: "off-the-top-of-my-head", word: "off the top of my head", ko: "지금 바로 떠오르기로는", ipa: "/ˌɒf ðə ˌtɒp əv maɪ ˈhed/", pos: "phrase", level: "C2",
      examples: [
        { en: "Off the top of my head, I'd say about fifty people came.", ko: "지금 생각나기로는 50명쯤 온 것 같아." },
        { en: "I can't remember the exact figure off the top of my head.", ko: "정확한 수치는 지금 당장은 기억이 안 나." },
      ],
      synonyms: ["roughly", "at a guess"], antonyms: ["after checking"], collocations: ["off the top of my head, I'd say"],
      mistake: "전치사 off (from ✗).",
      usage: "확인하지 않고 즉석에서 답할 때.",
    },
    {
      id: "where-was-i", word: "where was I?", ko: "어디까지 얘기했더라?", ipa: "/ˈweə wəz aɪ/", pos: "phrase", level: "C2",
      examples: [
        { en: "Sorry, where was I? Oh yes, the cottage.", ko: "미안, 어디까지 했지? 아 맞다, 오두막." },
        { en: "Now, where was I?", ko: "자, 어디까지 했더라?" },
      ],
      synonyms: ["as I was saying", "anyway"], antonyms: [], collocations: ["now, where was I?"],
      mistake: "과거형 was 고정.",
      usage: "말이 끊긴 뒤 원래 화제로 돌아갈 때.",
    },
    {
      id: "whatnot", word: "whatnot", ko: "이것저것, 기타 등등", ipa: "/ˈwɒtnɒt/", pos: "noun", level: "C2",
      examples: [
        { en: "We need to buy food, drinks and whatnot.", ko: "음식이랑 음료랑 이것저것 사야 해." },
        { en: "Plus food and petrol and whatnot.", ko: "거기에 음식, 기름값 등등." },
      ],
      synonyms: ["and so on", "and stuff", "et cetera"], antonyms: [], collocations: ["and whatnot"],
      mistake: "비격식; 글에서는 and so on.",
      usage: "목록 끝에서 '나머지 비슷한 것들'.",
    },
    {
      id: "thingy", word: "thingy", ko: "그거, 거시기", ipa: "/ˈθɪŋi/", pos: "noun", level: "C2",
      examples: [
        { en: "Can you pass me that thingy?", ko: "그거 좀 건네줄래?" },
        { en: "She's got a thingy on Saturday. A wedding, I think.", ko: "토요일에 뭔가 있대. 결혼식인 것 같아." },
      ],
      synonyms: ["whatsit", "thingummy", "doodah"], antonyms: [], collocations: ["a thingy", "what's-his-name"],
      mistake: "매우 비격식.",
      usage: "이름이 생각나지 않거나 중요하지 않은 물건·일.",
    },
    {
      id: "ish", word: "-ish / ish", ko: "~쯤, 약간 ~한", ipa: "/ɪʃ/", pos: "suffix", level: "C2",
      examples: [
        { en: "Let's meet at sevenish.", ko: "7시쯤 만나자." },
        { en: "'Are you ready?' 'Ish.'", ko: "'준비됐어?' '대충.'" },
      ],
      synonyms: ["about", "roughly", "-like"], antonyms: ["exactly"], collocations: ["sevenish", "fiftyish", "greenish"],
      mistake: "단독 'Ish.'는 매우 구어적.",
      usage: "숫자·형용사에 붙어 '대략, 다소'.",
    },
    {
      id: "give-or-take", word: "give or take", ko: "대략, (약간의) 오차를 두고", ipa: "/ˌɡɪv ɔː ˈteɪk/", pos: "phrase", level: "C2",
      examples: [
        { en: "It'll cost about two hundred pounds, give or take.", ko: "대략 200파운드쯤 들 거야." },
        { en: "It's three hours' drive, give or take ten minutes.", ko: "10분 정도 차이는 있지만 차로 3시간이야." },
      ],
      synonyms: ["roughly", "approximately", "more or less"], antonyms: ["exactly"], collocations: ["give or take a few", "give or take ten minutes"],
      mistake: "어순 고정 (take or give ✗).",
      usage: "숫자가 대략적임을 나타낼 때.",
    },
    {
      id: "or-so", word: "or so", ko: "~쯤, ~정도", ipa: "/ɔː ˈsəʊ/", pos: "phrase", level: "C2",
      examples: [
        { en: "The journey takes an hour or so.", ko: "가는 데 한 시간쯤 걸려." },
        { en: "Twenty or so people came.", ko: "스무 명쯤 왔어." },
      ],
      synonyms: ["or thereabouts", "roughly", "about"], antonyms: ["precisely"], collocations: ["an hour or so", "a week or so"],
      mistake: "숫자·기간 바로 뒤에.",
      usage: "수량이 대략적임을 나타낼 때.",
    },
    {
      id: "umpteen", word: "umpteen", ko: "수없이 많은", ipa: "/ˌʌmpˈtiːn/", pos: "determiner", level: "C2",
      examples: [
        { en: "I've told him umpteen times.", ko: "그에게 수없이 말했어." },
        { en: "There are umpteen reasons why it won't work.", ko: "그게 안 될 이유는 셀 수 없이 많아." },
      ],
      synonyms: ["countless", "loads of", "dozens of"], antonyms: ["few"], collocations: ["umpteen times", "for the umpteenth time"],
      mistake: "복수 명사와 함께. 서수 umpteenth.",
      usage: "구체적 숫자 없이 '아주 많은'을 과장해서.",
    },
  ],
};
