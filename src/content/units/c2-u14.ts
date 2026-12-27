import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u14";

const TRANSLATED =
  "Lost and found in translation: Korean literature in English\nFor most of the twentieth century, very few Korean novels reached English-speaking readers. That changed dramatically in the 2010s. In 2011, Kyung-sook Shin's Please Look After Mom, translated by Chi-Young Kim, won the Man Asian Literary Prize. Five years later, Han Kang's The Vegetarian, translated by Deborah Smith, won the International Booker Prize, an award that is shared equally between the author and the translator. In 2024, Han Kang became the first South Korean writer to receive the Nobel Prize in Literature.\nThe success of The Vegetarian also started a lively debate. Smith had begun learning Korean only a few years before she translated the novel, and some Korean readers and scholars pointed out errors and places where the English was more ornate than the original. Others argued that a translation should be judged as a work of literature in its own right, and that its success had opened doors for many other Korean writers.\nThe debate highlights a question every translator faces: should a translation stay close to the words of the original, or recreate its effect for new readers? Korean makes the question especially difficult. Subjects are often omitted, sentences can end in ways that carry fine shades of politeness, and the relationship between speakers is built into the grammar. English has no direct equivalent for many of these features, so the translator must decide what to make explicit, what to leave implicit, and what, unavoidably, to lose.\nWhatever one thinks of individual choices, one thing is clear: without translators, the world would never have read these books.";

export const c2u14: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Konglish: what English speakers actually say", titleKo: "콩글리시: 원어민이 실제로 쓰는 말",
      objective: "한국에서 영어처럼 쓰이지만 영어권에서는 통하지 않는 콩글리시(노트북, 샤프, 아르바이트, 아이쇼핑, 스킨십)를 실제 영어 표현(laptop, mechanical pencil, part-time job, window-shopping, physical affection)으로 바꿉니다.",
      vocabIds: ["konglish", "laptop", "mechanical-pencil", "part-time-job", "window-shopping", "physical-affection"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:laptop"], prompt: "A Korean student says 'I brought my notebook' and means a portable computer. What would an English speaker say?",
          options: [
            { text: "I brought my laptop.", why: "정답. 영어의 notebook은 주로 공책을 뜻합니다." },
            { text: "I brought my notebook computer.", why: "드물게 쓰이고 구식으로 들립니다. 일상어는 laptop." },
            { text: "I brought my note.", why: "note는 메모입니다." },
          ],
          answer: 0,
          feedback: fb("노트북 = laptop.", "I brought my laptop.", "notebook = 공책.", "laptop", "노트북 컴퓨터"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:mechanical-pencil"], sentence: "Can I borrow a ___ pencil? Mine has run out of lead.",
          answers: ["mechanical"], traps: { sharp: "샤프는 콩글리시. 영어는 mechanical pencil (영국에서는 propelling pencil).", automatic: "정형 표현은 mechanical pencil." },
          feedback: fb("샤프 = mechanical pencil.", "Can I borrow a mechanical pencil?", "영국: propelling pencil.", "mechanical pencil", "샤프"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:part-time-job"], prompt: "Which is natural English for '아르바이트 해요'?",
          options: [
            { text: "I have a part-time job.", why: "정답. 아르바이트는 독일어 Arbeit에서 온 말." },
            { text: "I do arbeit.", why: "영어 화자는 이해하지 못합니다." },
            { text: "I do a part-timer.", why: "part-timer는 사람입니다." },
          ],
          answer: 0,
          feedback: fb("아르바이트 = part-time job.", "I have a part-time job at a café.", "work part-time도 가능.", "part-time job", "아르바이트"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:window-shopping"], sentence: "We didn't buy anything; we just went eye-shopping.",
          answers: ["We didn't buy anything; we just went window-shopping", "We didn't buy anything; we just went window shopping"],
          feedback: fb("아이쇼핑 = window-shopping.", "We just went window-shopping.", "진열창(window)을 구경한다는 뜻.", "window-shopping", "아이쇼핑"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:physical-affection"], sentence: "My grandparents were not comfortable with public displays of physical ___.",
          answers: ["affection"], traps: { skinship: "스킨십은 콩글리시. 영어는 physical affection/contact.", touch: "정형 표현은 physical affection." },
          feedback: fb("스킨십 = physical affection.", "public displays of physical affection", "PDA = public display of affection.", "physical affection", "스킨십"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:konglish"], ko: "'핸드폰'은 콩글리시이고, 영어로는 mobile phone이나 cell phone이라고 한다.",
          words: ["'Handphone'", "is", "Konglish;", "in", "English", "you", "say", "mobile", "phone", "or", "cell", "phone"], answers: ["'Handphone' is Konglish; in English you say mobile phone or cell phone"],
          feedback: fb("Konglish = 한국식 영어.", "'Handphone' is Konglish.", "영국 mobile, 미국 cell phone.", "Konglish", "콩글리시"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:part-time-job", "vocab:laptop"], source: "아르바이트로 돈을 모아서 노트북을 샀어.",
          answers: ["I saved money from my part-time job and bought a laptop", "I bought a laptop with the money I saved from my part-time job", "I saved up from my part-time job and bought a laptop", "I saved money from my part-time job to buy a laptop", "I saved up money from my part-time job and bought a laptop"],
          feedback: fb("콩글리시 두 개 교정.", "I saved money from my part-time job and bought a laptop.", "save up = 돈을 모으다.", "save up", "돈을 모으다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Topic and subject: 은/는 and 이/가 in English", titleKo: "주제와 주어: 은/는과 이/가를 영어로",
      objective: "한국어 조사 은/는(주제·대조)과 이/가(새 정보·초점)의 차이를 영어에서 관사(a/the), 강세, 어순(분열문 It was … that), as for 등으로 옮기는 방법을 익힙니다.",
      grammarTopicId: "topic-subject-markers",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:topic-subject-markers"], prompt: "'옛날에 한 왕이 살았어요. 그 왕은 딸이 셋 있었어요.' How does English mark the shift from new to known information?",
          options: [
            { text: "A king … The king …", why: "정답. 새 정보는 a, 이미 나온 정보는 the." },
            { text: "The king … A king …", why: "관사의 순서가 반대입니다. 처음 나올 때는 a king, 다시 말할 때는 the king입니다." },
            { text: "King … king …", why: "가산명사 단수에는 관사가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("이/가(새 정보) → a, 은/는(알려진 주제) → the.", "Once there lived a king. The king had three daughters.", "관사가 정보 흐름을 표시.", "new information", "새 정보"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:topic-subject-markers"], sentence: "___ for me, I'd rather stay at home. (나는 집에 있을래.)",
          answers: ["As"], traps: { So: "주제 표시는 as for.", For: "as for + 명사 = ~로 말하자면." },
          feedback: fb("대조의 은/는 → as for.", "As for me, I'd rather stay at home.", "다른 사람과 대조할 때.", "as for", "~로 말하자면"),
        },
        {
          id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:topic-subject-markers"], prompt: "'민수가 창문을 깼어요' (answering 'Who broke the window?'). Which English version best shows the focus?",
          options: [
            { text: "It was Minsu who broke the window.", why: "정답. 분열문으로 초점 표시." },
            { text: "Minsu, he broke the window.", why: "구어적 반복이며 초점을 정확히 나타내지 못합니다." },
            { text: "The window was broken.", why: "누가 했는지가 빠졌습니다." },
          ],
          answer: 0,
          feedback: fb("초점의 이/가 → 분열문 또는 강세.", "It was MINSU who broke the window.", "말에서는 강세로도 가능.", "cleft sentence", "분열문"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:topic-subject-markers"], instruction: "Rewrite as a cleft sentence to focus on 'the price'.", source: "The price surprised me.",
          answers: ["It was the price that surprised me", "It was the price which surprised me", "What surprised me was the price"],
          feedback: fb("It was X that …", "It was the price that surprised me.", "What … was X도 가능.", "it was … that", "바로 ~이었다"),
        },
        {
          id: `${U}-l2-e5`, type: "correct", tags: ["grammar:topic-subject-markers"], sentence: "Elephant is nose long.",
          answers: ["Elephants have long trunks", "An elephant has a long trunk", "Elephants have long noses", "An elephant has a long nose"],
          feedback: fb("'코끼리는 코가 길다' = 이중 주어 구조 → have 동사.", "Elephants have long trunks.", "주제+주어 → 주어+have.", "trunk", "코끼리 코"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:topic-subject-markers"], ko: "커피는 좋아하는데, 차는 별로예요.",
          words: ["I", "like", "coffee,", "but", "tea", "I'm", "not", "so", "keen", "on"], answers: ["I like coffee, but tea I'm not so keen on"],
          feedback: fb("대조의 은/는 → 목적어 앞으로 이동(전치).", "I like coffee, but tea I'm not so keen on.", "강세: TEA I'm not so keen on.", "keen on", "좋아하는"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:topic-subject-markers"], source: "서울은 집값이 비싸다.",
          answers: ["Housing in Seoul is expensive", "In Seoul, housing is expensive", "Seoul has expensive housing", "House prices in Seoul are high", "In Seoul, house prices are high"],
          feedback: fb("주제(서울은) + 주어(집값이) → 영어는 주어 하나로 재구성.", "House prices in Seoul are high.", "'Seoul is expensive house price' ✗.", "house prices", "집값"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: loanwords back into English", titleKo: "발음: 외래어를 영어 발음으로",
      objective: "한국어 외래어 발음(커피, 맥도날드, 바나나, 비타민)에 익숙해진 습관을 버리고, 영어 원래의 강세와 모음, 자음군을 살려 발음합니다.",
      pronunciationId: "loanword-pronunciation",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:loanword-pronunciation"], prompt: "Where is the main stress in 'banana'?",
          options: [
            { text: "ba-NA-na", why: "정답. 둘째 음절." },
            { text: "BA-na-na", why: "첫 음절은 약한 /ə/입니다." },
            { text: "ba-na-NA", why: "마지막 음절도 약합니다." },
          ],
          answer: 0,
          feedback: fb("한국어 '바나나'는 음절을 고르게 발음.", "/bəˈnɑːnə/ (UK), /bəˈnænə/ (US)", "약-강-약.", "banana", "바나나"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:loanword-pronunciation", "speaking"],
          target: "I'd like a coffee and a chocolate muffin, please.",
          feedback: fb("coffee /ˈkɒfi/: 'ㅋ'를 세게, f는 윗니와 아랫입술.", "i'd LIKE a COFfee and a CHOClate MUFfin PLEASE", "chocolate는 보통 두 음절 /ˈtʃɒklət/.", "chocolate", "초콜릿"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:loanword-pronunciation", "listening"],
          audio: "vitamin",
          options: ["VI-ta-min (stress on the first syllable)", "vi-TA-min (stress on the second syllable)", "vi-ta-MIN (stress on the last syllable)"], answers: ["VI-ta-min (stress on the first syllable)"],
          feedback: fb("영국 /ˈvɪtəmɪn/, 미국 /ˈvaɪtəmɪn/.", "VI-ta-min", "어느 쪽이든 첫 음절 강세.", "vitamin", "비타민"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:loanword-pronunciation"], prompt: "Why might an English speaker not understand '맥도날드' pronounced the Korean way?",
          options: [
            { text: "The stress is on 'DON' in English (mc-DON-alds), and Korean adds extra vowels", why: "정답. 강세와 모음 삽입." },
            { text: "English speakers don't know the restaurant", why: "식당을 몰라서가 아닙니다. 강세가 없고 모음이 늘어나 다른 말처럼 들립니다." },
            { text: "The word has no stress in English", why: "모든 영어 단어에 강세가 있습니다." },
          ],
          answer: 0,
          feedback: fb("/məkˈdɒnldz/: 3음절.", "mc-DON-alds", "한국식 5음절 → 영어 3음절.", "McDonald's", "맥도날드"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:loanword-pronunciation", "speaking"],
          target: "The internet café near the hotel sells cheap Wi-Fi passwords.",
          feedback: fb("hotel /həʊˈtel/: 둘째 음절 강세.", "the INternet caFÉ near the hoTEL", "café도 영국식 /ˈkæfeɪ/ 또는 /kæˈfeɪ/.", "hotel", "호텔"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:loanword-pronunciation", "listening"],
          audio: "Could you recommend a good restaurant near the hotel?",
          answers: ["Could you recommend a good restaurant near the hotel?", "Could you recommend a good restaurant near the hotel", "could you recommend a good restaurant near the hotel?"],
          feedback: fb("restaurant /ˈrestrɒnt/: 보통 두 음절.", "could you recomMEND a good RESTaurant near the hoTEL", "레스토랑(4음절) ✗.", "restaurant", "레스토랑"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Interpreting a conversation", titleKo: "말하기: 대화 통역하기",
      objective: "한국어와 영어 화자 사이에서 대화를 통역하며, 직역 대신 의미를 전달하고(What she means is …), 생략된 주어를 채우고, 문화적 표현을 풀어 설명합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking"],
          target: "What she means is that she'd be happy to help, but she's very busy this week.",
          feedback: fb("의미 전달 도입.", "what she MEANS is | that she'd be HAPpy to HELP | but she's VERy BUsy this WEEK", "통역자는 3인칭으로 전달.", "what she means is", "그녀의 말은 ~라는 뜻이에요"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Korean host: 차린 건 없지만 많이 드세요. (Interpret this for the English-speaking guest.)", promptKo: "직역하지 말고 자연스러운 영어로 통역하세요.",
          requirements: [
            { pattern: "\\b(help yourself|please enjoy|tuck in|dig in|eat as much as|hope you enjoy)\\b", label: "자연스러운 권유" },
          ],
          feedback: fb("'차린 건 없지만' = 겸손 표현 → 직역하면 이상함.", "Please help yourself. I hope you enjoy the meal.", "'There is nothing prepared' ✗.", "help yourself", "많이 드세요"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Korean colleague: 다음에 밥 한번 먹어요. (Interpret, and explain the cultural meaning to your English-speaking manager.)", promptKo: "의미를 옮기고 문화적 의미를 짧게 설명하세요.",
          requirements: [
            { pattern: "\\b(let's|we should)\\b.*\\b(sometime|some time|one day|soon)\\b", label: "의미 전달" },
            { pattern: "\\b(friendly|polite|not a (real|fixed|definite)|doesn't (always )?mean|just a way)\\b", label: "문화 설명" },
          ],
          feedback: fb("인사말 성격 설명.", "He said 'Let's have a meal sometime.' It's a friendly expression; it doesn't always mean a real invitation.", "통역자의 보충 설명.", "a friendly expression", "인사치레"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "English client: Could we push the deadline back a week? (Interpret this into Korean for your boss, then tell the client in English what your boss might say.)", promptKo: "영어로 상사의 답변을 전달하세요 (예: 상사는 가능하다고/어렵다고 합니다).",
          requirements: [
            { pattern: "\\b(she says|he says|my (boss|manager) says|she said|he said)\\b", label: "전달 표현" },
          ],
          feedback: fb("간접 화법으로 전달.", "My manager says that should be fine, as long as we receive the files by Friday.", "as long as = ~하는 한.", "push back", "미루다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "When interpreting '수고하셨습니다' at the end of a meeting, the best choice is usually…",
          options: [
            { text: "Thank you, everyone. Great work today.", why: "정답. 상황에 맞는 기능적 등가." },
            { text: "You have suffered.", why: "직역이라 어색하고 오해를 부릅니다." },
            { text: "Goodbye forever.", why: "Goodbye forever는 다시 안 본다는 말로 들립니다. 수고했다는 뜻은 감사와 칭찬으로 옮기세요." },
          ],
          answer: 0,
          feedback: fb("인사 표현 = 기능으로 옮기기.", "Thanks, everyone. Great work today.", "상황마다 등가 표현이 다름.", "great work", "수고했어요"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "False friends", titleKo: "가짜 친구 (뜻이 다른 외래어)",
      objective: "한국어에서 영어 단어처럼 쓰이지만 의미가 다른 '가짜 친구'(사인, 미팅, 서비스, 호치키스, 빌라)를 영어에서 실제로 쓰는 단어(autograph, blind date, on the house, stapler, villa의 원래 뜻)와 구별합니다.",
      vocabIds: ["false-friend", "autograph", "blind-date", "on-the-house", "stapler", "villa"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:autograph"], prompt: "You meet your favourite singer. What do you ask for?",
          options: [
            { text: "Could I have your autograph?", why: "정답. 유명인의 사인 = autograph." },
            { text: "Could I have your sign?", why: "sign은 표지판이나 몸짓입니다." },
            { text: "Could I have your signal?", why: "signal은 신호입니다." },
          ],
          answer: 0,
          feedback: fb("사인 → autograph(유명인) / signature(서류).", "Could I have your autograph?", "sign은 동사(서명하다).", "autograph", "유명인의 사인"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:on-the-house"], sentence: "The waiter brought us a free dessert and said, 'This one's on the ___.'",
          answers: ["house"], traps: { service: "서비스는 가짜 친구. 영어는 on the house / complimentary.", shop: "정형 표현은 on the house." },
          feedback: fb("서비스(공짜) = on the house.", "This one's on the house.", "영어 service = 접객, 봉사.", "on the house", "서비스(무료)"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:blind-date"], prompt: "In English, what does 'a meeting' usually mean?",
          options: [
            { text: "A planned discussion, often at work", why: "정답. 한국어 '미팅'(단체 소개팅)과 다름." },
            { text: "A group blind date", why: "그것은 한국어 의미입니다." },
            { text: "A party", why: "party는 놀기 위한 모임입니다. 한국어 '미팅'과 달리 meeting은 보통 업무 회의입니다." },
          ],
          answer: 0,
          feedback: fb("미팅/소개팅 → (group) blind date.", "My friend set me up on a blind date.", "set someone up = 소개해 주다.", "blind date", "소개팅"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:stapler"], sentence: "Can you pass me the hotchkiss? I need to staple these pages.",
          answers: ["Can you pass me the stapler? I need to staple these pages"],
          feedback: fb("호치키스(제조사 이름에서 유래) = stapler.", "Can you pass me the stapler?", "staple = 철하다.", "stapler", "스테이플러"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:villa"], sentence: "In English, a ___ is usually a large, often luxurious house, typically in the countryside or by the sea.",
          answers: ["villa"], traps: { apartment: "정의에 맞는 단어는 villa. 한국의 빌라는 영어로 보통 low-rise apartment building.", flat: "flat은 아파트(영국)." },
          feedback: fb("한국 빌라 ≠ 영어 villa.", "We rented a villa in Spain.", "한국식 빌라 = low-rise apartment building.", "villa", "고급 별장"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:false-friend"], ko: "'서비스'는 영어 화자를 헷갈리게 하는 가짜 친구이다.",
          words: ["'Service'", "is", "a", "false", "friend", "that", "confuses", "English", "speakers"], answers: ["'Service' is a false friend that confuses English speakers"],
          feedback: fb("false friend = 형태는 같고 뜻이 다른 말.", "'Service' is a false friend.", "faux ami(프랑스어)에서.", "false friend", "가짜 친구"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:autograph", "vocab:on-the-house"], source: "그 가수가 사인을 해 줬고, 사장님이 음료를 서비스로 줬어.",
          answers: ["The singer gave me an autograph, and the owner gave me a drink on the house", "The singer signed an autograph for me, and the owner gave us drinks on the house", "The singer gave me his autograph, and the owner gave me a free drink", "The singer gave me her autograph, and the drinks were on the house", "The singer signed something for me, and the owner gave me a drink on the house"],
          feedback: fb("가짜 친구 두 개.", "The singer gave me an autograph, and the drinks were on the house.", "free / complimentary도 가능.", "complimentary", "무료로 제공되는"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Tense and aspect: -았/었 is not always the past simple", titleKo: "시제와 상: -았/었이 항상 과거형은 아니다",
      objective: "한국어 -았/었, -고 있다, -아/어 있다가 영어에서 현재완료, 현재형, 상태 형용사, 진행형으로 옮겨지는 경우를 구별해 시제 번역 오류를 피합니다.",
      grammarTopicId: "tense-aspect-transfer",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:tense-aspect-transfer"], prompt: "'결혼했어요?' (asking about someone's current status). Best translation?",
          options: [
            { text: "Are you married?", why: "정답. 현재 상태 → 현재형 + 형용사." },
            { text: "Did you marry?", why: "과거의 사건을 묻는 어색한 문장입니다." },
            { text: "Were you married?", why: "과거 상태를 묻습니다(지금은 아닐 수 있음)." },
          ],
          answer: 0,
          feedback: fb("-었- = 완료된 결과 상태 → 영어 현재.", "Are you married?", "'Did you marry?' ✗.", "be married", "결혼한 상태이다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:tense-aspect-transfer"], sentence: "I ___ lost my wallet! I can't find it anywhere. (지갑을 잃어버렸어!)",
          answers: ["have", "'ve"], traps: { had: "현재와 연결된 결과 → 현재완료.", was: "lose의 현재완료는 have lost." },
          feedback: fb("결과가 지금 남아 있음 → 현재완료.", "I've lost my wallet!", "미국 구어에서는 I lost my wallet도 흔함.", "have lost", "잃어버렸다(지금 없음)"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:tense-aspect-transfer"], sentence: "The door is opening, so come in. (문이 열려 있으니 들어와.)",
          answers: ["The door is open, so come in", "The door's open, so come in"],
          feedback: fb("-아/어 있다 = 결과 상태 → 형용사.", "The door is open.", "is opening = 지금 열리는 중.", "be open", "열려 있다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:tense-aspect-transfer"], instruction: "Translate '한국에 산 지 5년 됐어요' using the present perfect continuous.", source: "한국에 산 지 5년 됐어요.",
          answers: ["I've been living in Korea for five years", "I have been living in Korea for five years", "I've been living in Korea for 5 years", "I have been living in Korea for 5 years"],
          feedback: fb("지속 기간 → 현재완료(진행).", "I've been living in Korea for five years.", "'I lived in Korea for 5 years' = 지금은 안 삶.", "for five years", "5년 동안"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:tense-aspect-transfer"], prompt: "'그는 안경을 쓰고 있어요' (describing his appearance). Best translation?",
          options: [
            { text: "He wears glasses.", why: "정답. 습관·외모 → 현재형 (지금 착용 중이면 He's wearing glasses)." },
            { text: "He is putting on glasses.", why: "쓰는 동작 중이라는 뜻입니다." },
            { text: "He wore glasses.", why: "wore는 과거라 지금은 안 쓴다는 말이 됩니다. 평소의 모습은 현재형 wears로 말합니다." },
          ],
          answer: 0,
          feedback: fb("-고 있다 = 진행 또는 착용 상태.", "He wears glasses. / He's wearing glasses today.", "put on = 동작, wear = 상태.", "wear", "착용하고 있다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:tense-aspect-transfer"], ko: "배불러요. (배가 다 찼어요.)",
          words: ["I'm", "full;", "I've", "eaten", "too", "much"], answers: ["I'm full; I've eaten too much"],
          feedback: fb("현재 상태 + 현재완료 결과.", "I'm full; I've eaten too much.", "'I was full' ✗.", "full", "배부른"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:tense-aspect-transfer"], source: "그 영화 봤어? 아직 안 봤어.",
          answers: ["Have you seen that film? I haven't seen it yet", "Have you seen that movie? Not yet", "Have you seen the film? I haven't seen it yet", "Have you seen that movie? I haven't seen it yet", "Did you see that movie? Not yet"],
          feedback: fb("경험·완료 → 현재완료, yet.", "Have you seen that film? I haven't seen it yet.", "미국 구어는 Did you see …? 도 흔함.", "not yet", "아직 안"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: Korean literature in translation", titleKo: "읽기: 번역된 한국 문학",
      objective: "한국 문학의 영어 번역과 그 성공(맨 아시아 문학상, 인터내셔널 부커상, 노벨 문학상), 번역의 충실성 논쟁에 관한 글을 읽고 번역의 쟁점을 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "Why is the International Booker Prize significant for translators?",
          options: [
            { text: "It is shared equally between the author and the translator", why: "정답." },
            { text: "It is given only to translators", why: "저자와 공동 수상입니다." },
            { text: "It is only for Korean books", why: "한국 책만 받는 상이 아닙니다. shared equally between the author and the translator가 중요한 점입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "an award that is shared equally between the author and the translator", "관계절로 부연.", "shared equally", "균등하게 나눈"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "What criticism was made of the English translation of The Vegetarian?",
          options: [
            { text: "It contained errors and was sometimes more ornate than the original", why: "정답." },
            { text: "It was too short", why: "짧다는 비판은 없습니다. pointed out 뒤의 errors와 more ornate than the original이 답입니다." },
            { text: "It was never published", why: "출판되어 수상했습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "errors and places where the English was more ornate than the original", "ornate = 화려한.", "ornate", "화려하게 꾸민"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:topic-subject-markers"], passage: TRANSLATED, question: "According to the text, which feature of Korean makes translation especially difficult?",
          options: [
            { text: "Subjects are often omitted", why: "정답. 본문에 명시." },
            { text: "Korean has too many words", why: "단어 수 이야기는 없습니다. especially difficult 뒤의 Subjects are often omitted가 답입니다." },
            { text: "Korean sentences are always short", why: "문장 길이 이야기는 없습니다. especially difficult 뒤의 Subjects are often omitted가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "Subjects are often omitted", "주어 생략 → 영어에서 채워야 함.", "omit", "생략하다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "What happened in 2024?",
          options: [
            { text: "Han Kang won the Nobel Prize in Literature", why: "정답. 한국 작가 최초." },
            { text: "The Vegetarian was first translated", why: "번역 수상은 2016년입니다." },
            { text: "Kyung-sook Shin won the Man Asian Literary Prize", why: "그것은 2011년입니다." },
          ],
          answer: 0,
          feedback: fb("연도 정보.", "In 2024, Han Kang became the first South Korean writer to receive the Nobel Prize in Literature.", "the first … to do.", "the first … to", "최초로 ~한"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "What is the 'question every translator faces'?",
          options: [
            { text: "Whether to stay close to the original words or recreate their effect", why: "정답." },
            { text: "Whether to translate at all", why: "번역을 할지 말지가 아닙니다. 콜론 뒤의 stay close … or recreate its effect가 질문입니다." },
            { text: "How to win a prize", why: "상 이야기는 앞 단락에 나옵니다. 콜론 뒤의 stay close … or recreate its effect가 질문입니다." },
          ],
          answer: 0,
          feedback: fb("핵심 쟁점.", "stay close to the words … or recreate its effect", "직역 vs 의역.", "recreate", "재창조하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "What is the writer's overall attitude?",
          options: [
            { text: "Balanced, but appreciative of translators", why: "정답. 마지막 문장." },
            { text: "Strongly against the translation", why: "양측을 모두 소개합니다." },
            { text: "Uninterested in translation", why: "without translators, the world would never have read these books라며 번역가를 높이 평가합니다." },
          ],
          answer: 0,
          feedback: fb("태도 파악.", "without translators, the world would never have read these books", "가정법 과거완료로 결론.", "appreciative", "고마워하는"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an interpreter's day", titleKo: "듣기: 통역사의 하루",
      objective: "연습용 가상 인터뷰에서 통역사가 하는 일(동시통역, 순차통역), 어려움, 전략을 듣고 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "(practice interview) In simultaneous interpreting, I speak at almost the same time as the speaker, from a booth with headphones. In consecutive interpreting, the speaker pauses and I interpret afterwards, usually from notes.",
          options: ["Simultaneous is at the same time; consecutive is after the speaker pauses.", "Both happen after the speaker finishes.", "Consecutive interpreting uses a booth."], answers: ["Simultaneous is at the same time; consecutive is after the speaker pauses."],
          feedback: fb("동시통역 vs 순차통역.", "simulTANeous | conSECutive", "booth = 통역 부스.", "simultaneous interpreting", "동시통역"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:topic-subject-markers"],
          audio: "Korean often leaves out the subject, so I have to decide who did what.",
          answers: ["Korean often leaves out the subject, so I have to decide who did what.", "Korean often leaves out the subject, so I have to decide who did what"],
          feedback: fb("주어 생략의 어려움.", "korean OFten leaves OUT the SUBject", "leave out = 생략하다.", "leave out", "빼다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:tense-aspect-transfer"],
          audio: "(practice interview) The hardest part is the verb. In Korean, it comes at the end, so in simultaneous interpreting I sometimes have to wait, or predict where the sentence is going.",
          options: ["Korean verbs come at the end, so the interpreter must wait or predict.", "Korean has no verbs.", "The interpreter always knows the verb first."], answers: ["Korean verbs come at the end, so the interpreter must wait or predict."],
          feedback: fb("어순 차이(SOV vs SVO).", "the HARDest PART is the VERB", "predict = 예측하다.", "predict", "예측하다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening"],
          audio: "We usually work in pairs and swap every twenty to thirty minutes.",
          answers: ["We usually work in pairs and swap every twenty to thirty minutes.", "We usually work in pairs and swap every 20 to 30 minutes.", "We usually work in pairs and swap every twenty to thirty minutes"],
          feedback: fb("동시통역은 피로도가 커서 교대.", "we USually work in PAIRS | and SWAP every TWENty to THIRty MINutes", "swap = 교대하다.", "work in pairs", "2인 1조로 일하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "(practice interview) When a speaker tells a joke that won't work in English, I sometimes just say, 'The speaker has told a joke; please laugh.' It's a well-known trick among interpreters.",
          options: ["She sometimes asks the audience to laugh instead of translating the joke.", "She always translates jokes word for word.", "She never interprets jokes."], answers: ["She sometimes asks the audience to laugh instead of translating the joke."],
          feedback: fb("번역 불가능한 유머 처리.", "the SPEAKer has TOLD a JOKE | please LAUGH", "통역계의 유명한 일화.", "won't work", "통하지 않다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Interviewer: Would you like to be an interpreter? Why or why not?", promptKo: "통역사가 되고 싶은지 이유와 함께 말하세요.",
          requirements: [
            { pattern: "\\b(because|since|i think|i'd|i would|the reason)\\b", label: "이유" },
          ],
          feedback: fb("의견 + 이유.", "I'd love to try consecutive interpreting, because I enjoy connecting people, but simultaneous sounds exhausting.", "두 종류를 대조.", "exhausting", "진이 빠지는"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: translating a Korean text", titleKo: "쓰기: 한국어 글 번역과 해설",
      objective: "짧은 한국어 문장을 영어로 옮긴 뒤, 주어 생략, 존댓말, 시제, 문화 표현에 대해 어떤 선택을 했는지 설명하는 번역 해설을 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Best translation of '할머니께서 진지를 드셨다'?",
          options: [
            { text: "Grandma has had her meal.", why: "정답. 존대는 어휘가 아니라 문맥(Grandma)으로 전달." },
            { text: "Honourable grandmother honourably ate honourable rice.", why: "존댓말을 직역하면 우스꽝스럽습니다." },
            { text: "Grandmother ate rice.", why: "진지는 식사 전체를 뜻합니다." },
          ],
          answer: 0,
          feedback: fb("존대 어휘 → 영어에선 대개 생략.", "Grandma has had her meal.", "정중함은 다른 수단으로.", "have a meal", "식사하다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing"], instruction: "Write a translator's note explaining your choice, starting 'I translated … as … because …'.", source: "수고하셨습니다 → Thanks for all your hard work",
          answers: ["I translated '수고하셨습니다' as 'Thanks for all your hard work' because a literal translation would sound strange", "I translated 수고하셨습니다 as 'Thanks for all your hard work' because a literal translation would sound unnatural", "I translated '수고하셨습니다' as 'Thanks for all your hard work' because a literal translation would sound odd"],
          feedback: fb("번역 해설 문형.", "I translated X as Y because …", "선택의 근거 제시.", "literal translation", "직역"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:topic-subject-markers", "grammar:honorifics-into-english"],
          prompt: "Write a translator's commentary (150–200 words). Choose a short Korean sentence or text message, give your English translation, and explain the problems you faced and the choices you made.",
          promptKo: "짧은 한국어 문장이나 메시지를 골라 영어 번역을 제시하고, 겪은 문제와 선택을 설명하는 번역 해설을 150~200단어로 쓰세요. 직역 언급(literally / word for word / literal) 1회 이상, 대안 비교(rather than / instead of / instead) 1회 이상, 이유(because / since / as a result) 1회 이상을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(literally|word for word|literal)\\b", label: "직역 언급" },
            { pattern: "\\b(rather than|instead of|instead)\\b", label: "대안 비교" },
            { pattern: "\\b(because|since|as a result)\\b", label: "이유" },
          ],
          sample: "Translating a text message from my mother\nThe original message was: '밥은 먹었니? 추운데 옷 따뜻하게 입고 다녀.' My translation is: 'Have you eaten? It's cold, so wrap up warm when you go out.'\nThe first problem was the opening question. Literally, it asks whether I have eaten rice, but 밥 here means any meal, and the question is really an expression of care rather than a request for information. I kept 'Have you eaten?' instead of replacing it with 'How are you?', because English speakers can still understand it as affectionate, and it keeps a little Korean flavour.\nThe second problem was the missing subject. Korean does not say who should dress warmly, but English needs one, so I used an imperative, which sounds natural between family members.\nThird, I had to choose the tense. '먹었니' uses a past form, yet the meaning is connected to now, so the present perfect works better than 'Did you eat?'\nFinally, the casual ending -니 shows a parent speaking to a child. English has no such ending, so the warmth must come from word choice, such as 'wrap up warm'. As a result, the translation is less literal but, I hope, more faithful.",
          feedback: fb("원문 → 번역 → 문제 1·2·3 → 결론.", "As a result, the translation is less literal but more faithful.", "less literal but more faithful = 핵심 대조.", "faithful", "충실한"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Translating honorifics into English", titleKo: "존댓말을 영어로 옮기기",
      objective: "한국어 존댓말과 호칭(-시-, -습니다, 선생님, 선배님)을 영어의 정중 표현(would/could, 간접 의문문), 호칭(Mr/Ms + 성, 이름), 어휘 선택으로 옮기는 방법을 익힙니다.",
      grammarTopicId: "honorifics-into-english",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:honorifics-into-english"], prompt: "How does English usually show the politeness of '창문 좀 열어 주시겠어요?'",
          options: [
            { text: "Would you mind opening the window?", why: "정답. 간접적 요청 구조로 공손함 표현." },
            { text: "Open the window, honourably.", why: "영어에는 존칭 어미가 없습니다." },
            { text: "Open the window.", why: "명령문이라 무례하게 들릴 수 있습니다." },
          ],
          answer: 0,
          feedback: fb("존댓말 → 간접성(would/could/mind).", "Would you mind opening the window?", "길고 간접적일수록 공손.", "would you mind", "~해 주시겠어요"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:honorifics-into-english"], sentence: "___ you possibly help me with this form? (이 서류 좀 도와주실 수 있을까요?)",
          answers: ["Could"], traps: { Can: "possibly와 함께 더 공손한 Could가 자연스럽습니다.", Will: "공손한 요청에는 Could." },
          feedback: fb("Could + possibly = 매우 공손.", "Could you possibly help me?", "possibly가 부드러움을 더함.", "could you possibly", "혹시 ~해 주실 수 있을까요"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:honorifics-into-english"], sentence: "Good morning, Teacher Kim!",
          answers: ["Good morning, Mr Kim", "Good morning, Ms Kim", "Good morning, Mrs Kim", "Good morning, Mr. Kim", "Good morning, Ms. Kim"],
          feedback: fb("'김 선생님' → Mr/Ms + 성.", "Good morning, Mr Kim!", "Teacher Kim은 영어권에서 어색.", "Mr / Ms", "~씨, ~선생님"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:honorifics-into-english"], instruction: "Make this request more polite using 'I was wondering if …'.", source: "Can you send me the report?",
          answers: ["I was wondering if you could send me the report", "I was wondering if you could possibly send me the report", "I was wondering whether you could send me the report"],
          feedback: fb("과거진행 + if = 공손한 거리두기.", "I was wondering if you could send me the report.", "-시겠어요의 효과.", "I was wondering if", "혹시 ~해 주실 수 있을까 해서요"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:honorifics-into-english"], prompt: "How should a translator handle '선배님' in a novel for English readers?",
          options: [
            { text: "Use the person's name, or explain the relationship once (e.g. 'my senior at university')", why: "정답. 관계를 문맥으로 전달." },
            { text: "Always translate it as 'Mr Senior'", why: "영어에서 존재하지 않는 호칭입니다." },
            { text: "Delete the character", why: "인물을 없애면 이야기가 바뀝니다. 이름을 쓰거나 관계를 한 번 설명하면 됩니다." },
          ],
          answer: 0,
          feedback: fb("호칭 → 이름 + 관계 설명.", "Jiho, who was two years above me at university…", "sunbae를 그대로 두고 설명하는 번역가도 있음.", "senior", "선배"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:honorifics-into-english"], ko: "실례지만, 성함이 어떻게 되시나요?",
          words: ["Excuse", "me,", "may", "I", "ask", "your", "name?"], answers: ["Excuse me, may I ask your name?"],
          feedback: fb("may I ask = 공손한 질문.", "Excuse me, may I ask your name?", "'What is your name?'보다 부드러움.", "may I ask", "여쭤봐도 될까요"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:honorifics-into-english"], source: "사장님께서 회의에 참석하실 예정입니다.",
          answers: ["The CEO will be attending the meeting", "Our CEO will be attending the meeting", "The president of the company will be attending the meeting", "The boss will be attending the meeting", "Our CEO is going to attend the meeting"],
          feedback: fb("존대(-께서, -시-) → 직함 + 격식 있는 시제(will be attending).", "The CEO will be attending the meeting.", "미래진행 = 예정된 일을 정중하게.", "will be attending", "참석하실 예정이다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 14 exam", titleKo: "14단원 시험",
      objective: "C2 14단원의 콩글리시, 가짜 친구, 주제·주어 표시, 시제와 상, 존댓말 번역, 외래어 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:window-shopping"], prompt: "Natural English for '아이쇼핑 했어요':",
          options: [
            { text: "I went window-shopping.", why: "정답." },
            { text: "I went eye-shopping.", why: "eye-shopping은 콩글리시입니다. 영어는 진열창(window)을 보며 다닌다고 해서 window-shopping입니다." },
            { text: "I shopped my eyes.", why: "눈을 산다는 이상한 말이 됩니다. 사지 않고 구경만 하는 것은 window-shopping입니다." },
          ],
          answer: 0,
          feedback: fb("아이쇼핑 = window-shopping.", "I went window-shopping.", "go + -ing.", "window-shopping", "아이쇼핑"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:stapler"], sentence: "I need to staple these pages. Where's the ___?",
          answers: ["stapler"], traps: { hotchkiss: "호치키스는 영어권에서 통하지 않습니다.", staple: "staple은 철심; 도구는 stapler." },
          feedback: fb("stapler.", "Where's the stapler?", "staple(철심) vs stapler(도구).", "stapler", "스테이플러"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:tense-aspect-transfer"], sentence: "Did you marry? (현재 결혼 상태를 물을 때)",
          answers: ["Are you married?", "Are you married"],
          feedback: fb("현재 상태 → 현재형.", "Are you married?", "-었- ≠ 항상 과거.", "be married", "결혼한"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:topic-subject-markers"], instruction: "Focus on 'my brother' using a cleft sentence.", source: "My brother called you.",
          answers: ["It was my brother who called you", "It was my brother that called you"],
          feedback: fb("이/가의 초점 → It was … who.", "It was my brother who called you.", "사람이면 who.", "cleft", "분열문"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:honorifics-into-english"], prompt: "Which is the most polite English request?",
          options: [
            { text: "I was wondering if you could check this for me.", why: "정답. 가장 간접적." },
            { text: "Check this.", why: "명령문이라 지시로 들립니다. I was wondering if you could로 거리를 두면 공손해집니다." },
            { text: "Can you check this?", why: "공손하지만 덜 간접적입니다." },
          ],
          answer: 0,
          feedback: fb("간접성 = 공손함.", "I was wondering if you could …", "존댓말의 기능적 등가.", "indirectness", "간접성"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:loanword-pronunciation"],
          audio: "hotel",
          options: ["ho-TEL (stress on the second syllable)", "HO-tel (stress on the first syllable)", "ho-te-ru (three syllables)"], answers: ["ho-TEL (stress on the second syllable)"],
          feedback: fb("/həʊˈtel/.", "ho-TEL", "외래어 습관 버리기.", "hotel", "호텔"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:blind-date"], ko: "친구가 나에게 소개팅을 시켜 줬다.",
          words: ["My", "friend", "set", "me", "up", "on", "a", "blind", "date"], answers: ["My friend set me up on a blind date"],
          feedback: fb("set someone up on a blind date.", "My friend set me up on a blind date.", "미팅 ✗.", "set up", "소개해 주다"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: TRANSLATED, question: "Who translated Please Look After Mom?",
          options: [
            { text: "Chi-Young Kim", why: "정답." },
            { text: "Deborah Smith", why: "The Vegetarian의 번역가입니다." },
            { text: "Han Kang", why: "한강은 The Vegetarian을 쓴 작가입니다. translated by Chi-Young Kim을 확인하세요." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "translated by Chi-Young Kim", "translated by + 번역가.", "translated by", "~가 번역한"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:part-time-job", "grammar:tense-aspect-transfer"], source: "아르바이트를 한 지 2년 됐어요.",
          answers: ["I've been working part-time for two years", "I have been working part-time for two years", "I've had a part-time job for two years", "I've been doing a part-time job for two years", "I've been working part-time for 2 years"],
          feedback: fb("콩글리시 + 지속 기간.", "I've been working part-time for two years.", "현재완료 진행.", "work part-time", "아르바이트하다"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: What's the hardest thing about translating between Korean and English?", promptKo: "가장 어려운 점과 예를 들어 말하세요.",
          requirements: [
            { pattern: "\\b(for example|for instance|like|such as|take)\\b", label: "예시" },
          ],
          feedback: fb("어려움 + 구체적 예.", "Honorifics, for example. English has no verb endings for politeness, so you have to use 'could' or 'would' instead.", "구체적 예가 설득력.", "honorifics", "존댓말"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "topic-subject-markers",
      level: "C2",
      title: "Topic and subject: rendering 은/는 and 이/가 in English",
      titleKo: "주제와 주어: 은/는과 이/가를 영어로 옮기기",
      concept:
        "한국어는 조사 은/는으로 '무엇에 대해 말하는지(주제)'나 대조를 표시하고, 이/가로 새 정보나 초점이 되는 주어를 표시합니다. 영어에는 이런 조사가 없으므로 같은 기능을 관사(a = 새 정보, the = 알려진 정보), 어순(전치, 분열문 It was … that/who), 'as for' 같은 주제 표현, 말할 때의 강세로 나타냅니다. 또 '코끼리는 코가 길다'처럼 주제와 주어가 둘 다 있는 문장은 영어에서 주어 하나와 have 동사 등으로 재구성해야 합니다.",
      structure: {
        formulas: [
          "이/가(새 정보) → a/an: A king lived … / 은/는(알려진 정보) → the: The king had …",
          "초점의 이/가 → It was + X + who/that … (분열문) 또는 강세",
          "대조의 은/는 → as for + 명사, 또는 목적어 전치: Tea I'm not so keen on.",
          "주제 + 주어 → 주어 + have: 코끼리는 코가 길다 → Elephants have long trunks.",
          "주제 + 주어 → 소유격·전치사구: 서울은 집값이 비싸다 → House prices in Seoul are high.",
        ],
        parts: [
          { label: "topic", ko: "은/는: 이야기의 대상, 대조" },
          { label: "focus", ko: "이/가: 새 정보, 답의 초점" },
          { label: "cleft", ko: "It was X that … 초점 구조" },
        ],
        wordOrder: "영어는 주어-동사 어순이 고정적이라 주제를 표시하려면 문장 구조 자체를 바꿔야 합니다. 'Seoul is house prices expensive'처럼 한국어 어순을 그대로 옮기면 비문이 됩니다.",
      },
      explanation: [
        {
          heading: "관사가 정보의 흐름을 표시한다",
          body:
            "한국어 이야기에서 처음 등장하는 인물에는 보통 이/가가 붙고('한 왕이 살았어요'), 이후 다시 언급할 때는 은/는이 붙습니다('그 왕은 …'). 영어는 같은 흐름을 관사로 나타냅니다. 처음 등장하는 새 정보에는 a/an을 쓰고('Once there lived a king'), 이미 알고 있는 정보에는 the를 씁니다('The king had three daughters'). 따라서 한국인 학습자가 영어 관사를 어려워하는 이유 중 하나는, 한국어에서는 조사가 하던 일을 영어에서는 관사가 맡기 때문입니다. 번역할 때 은/는과 이/가를 보면 관사 선택의 단서를 얻을 수 있습니다.",
        },
        {
          heading: "초점과 대조 옮기기",
          body:
            "'누가 창문을 깼어?'에 대한 대답 '민수가 깼어요'에서 이/가는 답의 초점을 표시합니다. 영어 문장 'Minsu broke the window'도 맞지만, 글에서 초점을 분명히 하려면 분열문 'It was Minsu who broke the window'를 쓰고, 말에서는 MINsu에 강세를 줍니다. 대조의 은/는('커피는 좋아하는데 차는 별로예요')은 'as for'를 쓰거나 대조되는 요소를 문장 앞으로 옮겨('Tea I'm not so keen on') 표현합니다. 다만 전치는 구어적이고 강조가 강하므로, 격식 있는 글에서는 'but I'm not so keen on tea'처럼 평범한 어순에 but으로 대조를 나타내는 편이 자연스럽습니다.",
        },
        {
          heading: "이중 주어 문장 재구성하기",
          body:
            "'코끼리는 코가 길다', '서울은 집값이 비싸다', '나는 머리가 아프다'처럼 주제와 주어가 함께 나오는 문장은 한국어의 특징입니다. 영어로 옮길 때는 어순을 그대로 두면 'Elephant is nose long' 같은 비문이 됩니다. 대신 주제를 주어로 삼고 have를 쓰거나('Elephants have long trunks', 'I have a headache'), 주어를 소유격이나 전치사구로 묶습니다('House prices in Seoul are high', 'Seoul's house prices are high'). 어떤 방법이 자연스러운지는 문장마다 다르므로, 원어민이 실제로 쓰는 표현을 많이 접하는 것이 중요합니다.",
        },
        {
          heading: "번역가의 판단",
          body:
            "은/는과 이/가는 문맥에 따라 미묘한 뉘앙스를 만들어 내므로, 모든 조사를 영어 구조로 일대일 대응시킬 필요는 없습니다. 대부분의 경우 평범한 영어 문장으로도 충분하며, 초점이나 대조가 의미상 중요할 때만 분열문이나 강세, 'as for' 같은 장치를 씁니다. 지나치게 많은 분열문은 오히려 글을 어색하게 만듭니다. 문장의 정보 구조를 먼저 파악하고, 영어 독자가 같은 효과를 느낄 수 있는 가장 간단한 방법을 고르는 것이 좋은 번역의 원칙입니다.",
        },
      ],
      examples: [
        { en: "Once there lived a king. The king had three daughters.", ko: "옛날에 한 왕이 살았어요. 그 왕은 딸이 셋 있었어요.", note: "a → the" },
        { en: "It was Minsu who broke the window.", ko: "창문을 깬 건 민수예요.", note: "초점" },
        { en: "As for me, I'd rather stay at home.", ko: "나는 집에 있을래.", note: "대조 주제" },
        { en: "I like coffee, but tea I'm not so keen on.", ko: "커피는 좋아하는데, 차는 별로예요.", note: "전치" },
        { en: "Elephants have long trunks.", ko: "코끼리는 코가 길다.", note: "이중 주어 → have" },
        { en: "House prices in Seoul are high.", ko: "서울은 집값이 비싸다.", note: "이중 주어 → 전치사구" },
      ],
      mistakes: [
        { wrong: "Elephant is nose long.", right: "Elephants have long trunks.", why: "이중 주어 직역 금지." },
        { wrong: "Once there lived the king. A king had three daughters.", right: "Once there lived a king. The king had three daughters.", why: "새 정보 a, 알려진 정보 the." },
        { wrong: "Seoul is expensive house price.", right: "House prices in Seoul are high.", why: "주어를 하나로 재구성." },
      ],
      comparison: {
        title: "한국어 조사 vs 영어 장치",
        headers: ["한국어", "영어"],
        rows: [
          { a: "한 왕이 (새 정보)", b: "a king" },
          { a: "그 왕은 (알려진 정보)", b: "the king" },
          { a: "민수가 깼어요 (초점)", b: "It was Minsu who … / MINsu broke it" },
          { a: "나는 (대조)", b: "As for me, …" },
        ],
        summary: "조사가 하던 일을 영어에서는 관사, 어순, 분열문, 강세가 나누어 맡습니다.",
      },
    },
    {
      id: "tense-aspect-transfer",
      level: "C2",
      title: "Tense and aspect between Korean and English",
      titleKo: "한국어와 영어의 시제와 상",
      concept:
        "한국어 -았/었-은 과거의 사건뿐 아니라 완료된 결과가 지금까지 이어지는 상태도 나타냅니다('결혼했어요' = 결혼한 상태, '배불러요/다 먹었어요'). 그래서 -았/었-을 기계적으로 영어 과거형으로 옮기면 'Did you marry?', 'I lost my wallet'(미국 구어에서는 가능하지만 상태를 강조하지 못함) 같은 어색함이나 의미 차이가 생깁니다. 또 -아/어 있다(결과 상태)와 -고 있다(진행·착용)는 영어의 형용사, 현재형, 진행형과 각각 다르게 대응합니다.",
      structure: {
        formulas: [
          "-었- (현재 상태) → be + 형용사/과거분사: 결혼했어요 → I'm married.",
          "-었- (결과가 지금 남음) → 현재완료: 지갑을 잃어버렸어 → I've lost my wallet.",
          "-(으)ㄴ 지 + 기간 + 됐다 → 현재완료 (진행) + for: I've been living here for five years.",
          "-아/어 있다 → be + 형용사: 문이 열려 있다 → The door is open.",
          "-고 있다 (착용·습관) → 현재형 wear / 현재진행: He wears glasses. / He's wearing a hat today.",
        ],
        parts: [
          { label: "tense", ko: "시제: 언제 일어났는가" },
          { label: "aspect", ko: "상: 완료, 진행, 결과 상태" },
          { label: "state vs event", ko: "상태와 사건의 구별" },
        ],
        wordOrder: "현재완료는 'yesterday, last year, in 2020' 같은 명확한 과거 시점 표현과 함께 쓰지 않습니다: 'I have seen it yesterday' ✗ → 'I saw it yesterday'.",
      },
      explanation: [
        {
          heading: "-았/었-은 과거만이 아니다",
          body:
            "한국어 -았/었-은 동작이 완료되었음을 나타내는데, 그 결과가 지금도 유효한 경우가 많습니다. '결혼했어요?'는 '과거에 결혼식을 했는가'가 아니라 '지금 결혼한 상태인가'를 묻는 질문이므로 'Are you married?'가 정확합니다. '늦었어요'도 'I'm late'(지금 늦은 상태)가 더 자연스러운 경우가 많습니다. 반대로 'Were you married?'는 과거에는 결혼했지만 지금은 아닐 수 있다는 뜻이 되어 오해를 부를 수 있습니다. 번역할 때는 시제 어미만 보지 말고 문장이 사건을 말하는지 상태를 말하는지 먼저 판단해야 합니다.",
        },
        {
          heading: "현재완료가 필요한 경우",
          body:
            "영어 현재완료(have + 과거분사)는 과거의 일이 현재와 연결되어 있음을 나타냅니다. '지갑을 잃어버렸어!'라고 지금 당황하며 말한다면 'I've lost my wallet!'이 자연스럽고, '한국에 산 지 5년 됐어요'는 'I've been living in Korea for five years'로 옮겨야 지금도 살고 있다는 뜻이 됩니다. 'I lived in Korea for five years'라고 하면 지금은 살지 않는다는 뜻으로 이해됩니다. 경험을 묻는 '그 영화 봤어?'도 'Have you seen that film?'이 기본이지만, 미국 구어에서는 'Did you see …?'도 흔히 쓰입니다.",
        },
        {
          heading: "-아/어 있다와 -고 있다",
          body:
            "'문이 열려 있다'는 문을 연 결과가 남아 있는 상태이므로 'The door is open'입니다. 'The door is opening'은 지금 문이 열리고 있는 움직임을 묘사하므로 의미가 다릅니다. '안경을 쓰고 있다'는 맥락에 따라 습관적 외모('He wears glasses')일 수도, 오늘의 일시적 상태('He's wearing glasses today')일 수도 있습니다. 'He is putting on glasses'는 안경을 쓰는 동작 중이라는 뜻입니다. 한국어 '-고 있다'를 항상 영어 진행형으로 옮기면 이런 차이를 놓치게 됩니다.",
        },
        {
          heading: "번역할 때의 점검 순서",
          body:
            "한국어 문장의 시제를 영어로 옮길 때는 다음 순서로 점검하면 좋습니다. 첫째, 이 문장은 사건을 말하는가, 상태를 말하는가? 둘째, 과거의 일이 지금과 연결되어 있는가? 셋째, 명확한 과거 시점(어제, 작년)이 있는가? 넷째, 결과 상태인가 진행 중인 동작인가? 이 질문에 답하면 과거형, 현재완료, 현재형, 형용사, 진행형 중 무엇이 맞는지 대부분 결정됩니다. 특히 소설 번역에서는 시제 선택이 장면의 분위기까지 바꾸므로 주의가 필요합니다.",
        },
      ],
      examples: [
        { en: "Are you married?", ko: "결혼했어요?", note: "상태" },
        { en: "I've lost my wallet!", ko: "지갑을 잃어버렸어!", note: "결과 현재" },
        { en: "I've been living in Korea for five years.", ko: "한국에 산 지 5년 됐어요.", note: "지속" },
        { en: "The door is open, so come in.", ko: "문이 열려 있으니 들어와.", note: "결과 상태" },
        { en: "He wears glasses.", ko: "그는 안경을 써요.", note: "습관·외모" },
        { en: "Have you seen that film? I haven't seen it yet.", ko: "그 영화 봤어? 아직 안 봤어.", note: "경험" },
      ],
      mistakes: [
        { wrong: "Did you marry?", right: "Are you married?", why: "현재 상태 질문." },
        { wrong: "The door is opening, so come in.", right: "The door is open, so come in.", why: "결과 상태 = 형용사." },
        { wrong: "I lived in Korea for five years. (still living there)", right: "I've been living in Korea for five years.", why: "지속 → 현재완료." },
      ],
      comparison: {
        title: "한국어 형태 vs 영어 대응",
        headers: ["한국어", "영어"],
        rows: [
          { a: "결혼했어요 (상태)", b: "I'm married." },
          { a: "잃어버렸어 (결과)", b: "I've lost it." },
          { a: "열려 있다", b: "is open" },
          { a: "쓰고 있다 (착용)", b: "wears / is wearing" },
        ],
        summary: "어미가 아니라 의미(사건·상태·결과·지속)를 보고 영어 시제를 고르세요.",
      },
    },
    {
      id: "honorifics-into-english",
      level: "C2",
      title: "Translating honorifics into English",
      titleKo: "존댓말을 영어로 옮기기",
      concept:
        "한국어는 존댓말 어미(-습니다, -요), 존칭 선어말어미(-시-), 높임 조사(-께서), 높임 어휘(진지, 성함, 댁), 호칭(선생님, 선배님, 사장님)으로 상대와의 관계를 문법 속에 표시합니다. 영어에는 이런 문법적 높임법이 없으므로, 공손함은 간접적인 요청(would/could, I was wondering if …), 완곡한 표현(perhaps, possibly), 격식 있는 어휘와 시제(will be attending), 그리고 호칭(Mr/Ms + 성, 직함)으로 전달합니다. 존댓말을 단어마다 직역하면 우스꽝스러워지므로 기능을 옮겨야 합니다.",
      structure: {
        formulas: [
          "-시겠어요? → Would you mind + -ing? / Could you possibly …?",
          "-(으)ㄹ까 해서요 → I was wondering if you could …",
          "성함이 어떻게 되세요? → May I ask your name?",
          "김 선생님 → Mr/Ms Kim (교사), Dr Kim (의사·박사)",
          "-께서 -실 예정입니다 → 직함 + will be + -ing (The CEO will be attending.)",
        ],
        parts: [
          { label: "indirectness", ko: "간접성: 질문·과거형·가정형으로 거리 두기" },
          { label: "address terms", ko: "호칭: 성 + 직함, 또는 이름" },
          { label: "register", ko: "격식 어휘와 문장 길이" },
        ],
        wordOrder: "영어의 공손함은 문장 앞부분에서 결정되는 경우가 많습니다: 'I was wondering if …', 'Would you mind …', 'Could you possibly …'. 명령문 앞에 please만 붙이는 것('Please send it')은 생각보다 직접적으로 들릴 수 있습니다.",
      },
      explanation: [
        {
          heading: "높임법 대신 간접성",
          body:
            "영어 화자는 공손함을 주로 '간접성'으로 표현합니다. 직접적인 명령문(Open the window)보다 질문(Can you open the window?)이 공손하고, 가정형(Could you …? Would you mind …?)이 더 공손하며, 과거진행형으로 거리를 둔 표현(I was wondering if you could …)이 가장 공손하게 들립니다. 한국어의 '-시겠어요?', '-(으)ㄹ 수 있을까요?'를 옮길 때 이런 단계를 활용하면 원문의 공손함을 비슷하게 살릴 수 있습니다. 반대로 'please'만 붙인 명령문은 한국어 화자가 예상하는 것보다 직접적으로 들릴 수 있습니다.",
        },
        {
          heading: "호칭 옮기기",
          body:
            "'김 선생님'을 'Teacher Kim'으로 옮기면 영어권에서는 어색하게 들립니다. 교사는 보통 'Mr Kim/Ms Kim'으로 부르고, 의사나 박사 학위 소지자는 'Dr Kim'이라고 합니다. '사장님'은 문맥에 따라 'the CEO', 'the boss', 'the owner'가 되고, 직접 부를 때는 이름이나 'Mr/Ms + 성'을 씁니다. '선배님', '언니', '형' 같은 관계 호칭은 영어에 대응어가 없으므로, 소설 번역에서는 이름을 쓰고 관계를 한 번 설명하거나('my senior at university'), 원어를 그대로 두고 문맥으로 이해시키는 방법을 씁니다.",
        },
        {
          heading: "높임 어휘와 격식",
          body:
            "'진지', '성함', '댁', '드시다' 같은 높임 어휘는 영어로 옮길 때 대부분 평범한 단어(meal, name, home, eat)가 되지만, 공손함 자체는 문장 구조로 보완합니다. '성함이 어떻게 되세요?'는 'What's your name?'보다 'May I ask your name?'이 원문의 분위기에 가깝습니다. 업무 문서에서 '-께서 -실 예정입니다'는 'The CEO will be attending'처럼 미래진행형을 쓰면 계획된 일을 정중하고 객관적으로 전달할 수 있습니다. 이처럼 단어가 아니라 효과를 옮기는 것이 핵심입니다.",
        },
        {
          heading: "무엇을 잃고 무엇을 지키는가",
          body:
            "존댓말과 반말의 전환은 한국 드라마나 소설에서 관계 변화를 보여 주는 중요한 장치입니다. 두 인물이 반말을 쓰기 시작하는 순간은 영어로 옮기기 매우 어렵습니다. 번역가는 이름 부르기로 바꾸거나('Call me Jiho'), 대화의 어조를 더 가볍게 하거나, 짧은 설명을 넣어 이 변화를 전달합니다. 모든 뉘앙스를 살릴 수는 없지만, 독자가 관계의 변화를 느낄 수 있게 하는 것이 목표입니다. 이 과정에서 무엇을 잃고 무엇을 지킬지 결정하는 것이 번역가의 가장 어려운 일입니다.",
        },
      ],
      examples: [
        { en: "Would you mind opening the window?", ko: "창문 좀 열어 주시겠어요?", note: "간접 요청" },
        { en: "Could you possibly help me with this form?", ko: "이 서류 좀 도와주실 수 있을까요?", note: "매우 공손" },
        { en: "I was wondering if you could send me the report.", ko: "보고서를 보내 주실 수 있을까 해서요.", note: "거리 두기" },
        { en: "Excuse me, may I ask your name?", ko: "실례지만, 성함이 어떻게 되시나요?", note: "높임 어휘" },
        { en: "Good morning, Mr Kim!", ko: "김 선생님, 안녕하세요!", note: "호칭" },
        { en: "The CEO will be attending the meeting.", ko: "사장님께서 회의에 참석하실 예정입니다.", note: "격식 시제" },
      ],
      mistakes: [
        { wrong: "Good morning, Teacher Kim!", right: "Good morning, Mr Kim!", why: "영어 호칭 관습." },
        { wrong: "Honourable grandmother ate honourable rice.", right: "Grandma has had her meal.", why: "높임 어휘 직역 금지." },
        { wrong: "Please send me the report now. (to a senior client)", right: "I was wondering if you could send me the report.", why: "please만으로는 직접적." },
      ],
      comparison: {
        title: "한국어 높임법 vs 영어 공손 전략",
        headers: ["한국어", "영어"],
        rows: [
          { a: "-시겠어요?", b: "Would you mind …? / Could you …?" },
          { a: "-(으)ㄹ까 해서요", b: "I was wondering if …" },
          { a: "성함, 진지, 댁", b: "name, meal, home + 공손한 문장 구조" },
          { a: "선생님, 선배님", b: "Mr/Ms + 성, 이름 + 관계 설명" },
        ],
        summary: "존댓말은 단어가 아니라 기능(공손함, 거리, 관계)을 옮기세요.",
      },
    },
  ],
  pron: [
    {
      id: "loanword-pronunciation",
      level: "C2",
      title: "Loanwords back into English",
      titleKo: "외래어를 영어 발음으로 되돌리기",
      sounds: [
        { symbol: "ˈ", label: "원래 강세 위치 회복: ba-NA-na, ho-TEL" },
        { symbol: "ə", label: "약모음 슈와: banana /bəˈnɑːnə/" },
        { symbol: "CC", label: "자음군에 모음 넣지 않기: McDonald's /məkˈdɒnldz/" },
        { symbol: "f, v, θ", label: "한국어에 없는 자음: coffee, vitamin, thriller" },
      ],
      mouth:
        "외래어는 이미 한국어 발음으로 익숙하기 때문에 오히려 영어 발음을 방해합니다. f는 윗니를 아랫입술에 대고(coffee), v는 같은 위치에서 성대를 울리며(vitamin), th는 혀끝을 이 사이에 둡니다(thriller). '커피', '비타민'처럼 ㅍ, ㅂ으로 바꾸지 않도록 주의하세요.",
      voicing:
        "한국어 외래어는 받침 뒤에 모음 '으'를 넣어 음절을 늘리는 경향이 있습니다('맥도날드' 5음절). 영어 원어는 자음을 이어 붙여 음절 수가 훨씬 적습니다(McDonald's 3음절). 모음을 넣지 않고 자음을 짧게 연결하는 연습이 필요합니다.",
      koreanDifficulty:
        "한국어 외래어는 대개 모든 음절을 비슷한 세기로 발음하므로 영어의 강세 위치를 잃어버립니다. 그 결과 'hotel'을 HO-tel로, 'banana'를 BA-NA-NA로 발음해 원어민이 알아듣기 어려워집니다. 또 'restaurant'(레스토랑 4음절)나 'chocolate'(초콜릿 3음절)처럼 영어에서는 음절이 줄어드는 단어가 많습니다.",
      stress:
        "두 번째 음절 강세: baNAna, hoTEL, caREER, guiTAR, maCHINE. 첫 음절 강세: VItamin, CHOColate, RESTaurant, MARketing, INternet. 외래어를 말하기 전에 강세 위치를 사전으로 확인하는 습관을 들이세요.",
      linking:
        "자음군 사이에 모음을 넣지 않습니다: 'McDonald's' /məkˈdɒnldz/, 'Starbucks' /ˈstɑːbʌks/ (스타벅스 ✗). 문장 속에서는 앞뒤 단어와 이어 발음합니다: 'a_coffee', 'the_hotel' /ðə həʊˈtel/.",
      intonation:
        "외래어도 문장 강세 규칙을 따릅니다: 'Let's meet at the hoTEL ↘.' 'Would you like a COFfee ↗?' 강세 음절에서 음높이가 바뀌므로 강세 위치가 틀리면 억양도 어색해집니다.",
      examples: [
        { word: "banana", ipa: "/bəˈnɑːnə/", ko: "바나나" },
        { word: "hotel", ipa: "/həʊˈtel/", ko: "호텔" },
        { word: "coffee", ipa: "/ˈkɒfi/", ko: "커피" },
        { word: "vitamin", ipa: "/ˈvɪtəmɪn/", ko: "비타민" },
        { word: "McDonald's", ipa: "/məkˈdɒnldz/", ko: "맥도날드" },
        { word: "chocolate", ipa: "/ˈtʃɒklət/", ko: "초콜릿" },
        { word: "restaurant", ipa: "/ˈrestrɒnt/", ko: "레스토랑" },
        { word: "career", ipa: "/kəˈrɪə/", ko: "커리어, 경력" },
        { word: "guitar", ipa: "/ɡɪˈtɑː/", ko: "기타" },
        { word: "marketing", ipa: "/ˈmɑːkɪtɪŋ/", ko: "마케팅" },
        { word: "machine", ipa: "/məˈʃiːn/", ko: "기계" },
      ],
    },
  ],
  vocab: [
    {
      id: "konglish", word: "Konglish", ko: "콩글리시", ipa: "/ˈkɒŋɡlɪʃ/", pos: "noun", level: "C2",
      examples: [
        { en: "'Handphone' is Konglish; in English you say mobile phone or cell phone.", ko: "'핸드폰'은 콩글리시이고, 영어로는 mobile phone이나 cell phone이라고 한다." },
        { en: "Many Konglish words come from brand names or shortened English.", ko: "많은 콩글리시 단어는 상표명이나 줄인 영어에서 왔다." },
      ],
      synonyms: ["Korean English"], antonyms: [], collocations: ["a Konglish word", "Konglish expressions"],
      mistake: "대문자 K로 시작.",
      usage: "한국에서 영어처럼 쓰이지만 영어권에서는 그렇게 쓰지 않는 표현.",
    },
    {
      id: "laptop", word: "laptop", ko: "노트북 컴퓨터", ipa: "/ˈlæptɒp/", pos: "noun", level: "C2",
      examples: [
        { en: "I brought my laptop to the café.", ko: "카페에 노트북을 가져왔어." },
        { en: "My laptop battery is almost dead.", ko: "노트북 배터리가 거의 다 됐어." },
      ],
      synonyms: ["notebook computer (드묾)"], antonyms: ["desktop"], collocations: ["a laptop bag", "on my laptop"],
      mistake: "notebook = 공책.",
      usage: "휴대용 컴퓨터.",
    },
    {
      id: "mechanical-pencil", word: "mechanical pencil", ko: "샤프", ipa: "/məˌkænɪkl ˈpensl/", pos: "noun", level: "C2",
      examples: [
        { en: "Can I borrow a mechanical pencil? Mine has run out of lead.", ko: "샤프 빌려줄래? 내 거 심이 다 떨어졌어." },
        { en: "In the UK, it's often called a propelling pencil.", ko: "영국에서는 흔히 propelling pencil이라고 한다." },
      ],
      synonyms: ["propelling pencil (UK)"], antonyms: [], collocations: ["mechanical pencil lead"],
      mistake: "sharp pencil ✗.",
      usage: "심을 눌러서 쓰는 연필.",
    },
    {
      id: "part-time-job", word: "part-time job", ko: "아르바이트", ipa: "/ˌpɑːt taɪm ˈdʒɒb/", pos: "noun", level: "C2",
      examples: [
        { en: "I have a part-time job at a café.", ko: "카페에서 아르바이트해." },
        { en: "She works part-time while she studies.", ko: "그녀는 공부하면서 아르바이트를 한다." },
      ],
      synonyms: ["side job", "work part-time"], antonyms: ["full-time job"], collocations: ["get a part-time job", "work part-time"],
      mistake: "arbeit ✗.",
      usage: "정규직이 아닌 시간제 일.",
    },
    {
      id: "window-shopping", word: "window-shopping", ko: "아이쇼핑", ipa: "/ˈwɪndəʊ ˌʃɒpɪŋ/", pos: "noun", level: "C2",
      examples: [
        { en: "We didn't buy anything; we just went window-shopping.", ko: "아무것도 안 샀어. 그냥 아이쇼핑했어." },
        { en: "Window-shopping is free, which is why I love it.", ko: "아이쇼핑은 공짜라서 좋아." },
      ],
      synonyms: ["browsing"], antonyms: [], collocations: ["go window-shopping"],
      mistake: "eye-shopping ✗.",
      usage: "물건을 사지 않고 구경만 하는 것.",
    },
    {
      id: "physical-affection", word: "physical affection", ko: "스킨십", ipa: "/ˌfɪzɪkl əˈfekʃn/", pos: "noun", level: "C2",
      examples: [
        { en: "Some families show a lot of physical affection.", ko: "어떤 가족은 스킨십을 많이 한다." },
        { en: "Public displays of affection are less common in some cultures.", ko: "어떤 문화에서는 공공장소 애정 표현이 드물다." },
      ],
      synonyms: ["physical contact", "touch"], antonyms: [], collocations: ["show physical affection", "public display of affection (PDA)"],
      mistake: "skinship ✗.",
      usage: "포옹, 손잡기 등 신체 접촉을 통한 애정 표현.",
    },
    {
      id: "false-friend", word: "false friend", ko: "가짜 친구 (뜻이 다른 비슷한 말)", ipa: "/ˌfɔːls ˈfrend/", pos: "noun", level: "C2",
      examples: [
        { en: "'Service' is a false friend that confuses English speakers.", ko: "'서비스'는 영어 화자를 헷갈리게 하는 가짜 친구다." },
        { en: "Watch out for false friends when you translate.", ko: "번역할 때 가짜 친구를 조심해라." },
      ],
      synonyms: ["faux ami"], antonyms: ["cognate"], collocations: ["a common false friend"],
      mistake: "두 언어에서 형태가 비슷하나 뜻이 다른 말.",
      usage: "형태는 같거나 비슷하지만 의미가 다른 단어.",
    },
    {
      id: "autograph", word: "autograph", ko: "(유명인의) 사인", ipa: "/ˈɔːtəɡrɑːf/", pos: "noun", level: "C2",
      examples: [
        { en: "Could I have your autograph?", ko: "사인해 주시겠어요?" },
        { en: "Please write your signature at the bottom of the form.", ko: "서류 하단에 서명해 주세요." },
      ],
      synonyms: ["signature (서류)"], antonyms: [], collocations: ["ask for an autograph", "sign an autograph"],
      mistake: "sign = 동사(서명하다), 명사로는 표지판.",
      usage: "유명인이 팬에게 해 주는 서명.",
    },
    {
      id: "blind-date", word: "blind date", ko: "소개팅", ipa: "/ˌblaɪnd ˈdeɪt/", pos: "noun", level: "C2",
      examples: [
        { en: "My friend set me up on a blind date.", ko: "친구가 소개팅을 시켜 줬다." },
        { en: "A group blind date is common among Korean university students.", ko: "단체 소개팅(미팅)은 한국 대학생들 사이에서 흔하다." },
      ],
      synonyms: ["set-up"], antonyms: [], collocations: ["go on a blind date", "set someone up on a blind date"],
      mistake: "meeting = 회의.",
      usage: "모르는 사람과 소개로 만나는 데이트.",
    },
    {
      id: "on-the-house", word: "on the house", ko: "서비스로, 무료로", ipa: "/ɒn ðə ˈhaʊs/", pos: "idiom", level: "C2",
      examples: [
        { en: "This dessert is on the house.", ko: "이 디저트는 서비스예요." },
        { en: "The drinks were complimentary.", ko: "음료는 무료로 제공되었다." },
      ],
      synonyms: ["free", "complimentary"], antonyms: [], collocations: ["drinks on the house"],
      mistake: "service = 접객, 봉사, 서비스업.",
      usage: "가게에서 무료로 제공하는.",
    },
    {
      id: "stapler", word: "stapler", ko: "스테이플러 (호치키스)", ipa: "/ˈsteɪplə/", pos: "noun", level: "C2",
      examples: [
        { en: "Can you pass me the stapler?", ko: "호치키스 좀 건네줄래?" },
        { en: "The stapler has run out of staples.", ko: "스테이플러 심이 다 떨어졌다." },
      ],
      synonyms: [], antonyms: [], collocations: ["staple pages together", "staple remover"],
      mistake: "hotchkiss ✗.",
      usage: "종이를 철하는 도구.",
    },
    {
      id: "villa", word: "villa", ko: "(고급) 별장, 저택", ipa: "/ˈvɪlə/", pos: "noun", level: "C2",
      examples: [
        { en: "We rented a villa in Spain for the summer.", ko: "여름에 스페인에서 별장을 빌렸다." },
        { en: "I live in a small low-rise apartment building.", ko: "나는 작은 빌라에 산다." },
      ],
      synonyms: ["country house", "mansion"], antonyms: [], collocations: ["a holiday villa", "a luxury villa"],
      mistake: "한국식 빌라 = low-rise apartment building.",
      usage: "주로 시골이나 해변에 있는 큰 고급 주택.",
    },
  ],
};
