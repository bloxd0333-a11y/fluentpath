import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u14";

const MINIMAL =
  "Less stuff, more life?\nIn 2011, a Japanese organising consultant called Marie Kondo published a book about tidying up. Translated into English in 2014 as The Life-Changing Magic of Tidying Up, it became an international bestseller, and in 2019 Netflix turned her method into a television series. Kondo's advice is simple: pick up each item you own, one category at a time, and keep it only if it 'sparks joy'. If it doesn't, thank it and let it go.\nKondo is part of a wider movement known as minimalism. Minimalists argue that owning fewer things saves money, reduces stress and leaves more time for relationships and experiences. Some go much further than tidying: they move into smaller homes, sell their cars or try to own fewer than a hundred items.\nWhy do we buy so much in the first place? Over two centuries ago, the French writer Denis Diderot described what happened after a friend gave him an expensive new dressing gown. Compared with his beautiful new gown, everything else in his study suddenly looked old and shabby, so he started replacing it, piece by piece, until he was in debt. Today this is called the 'Diderot effect': one new purchase can lead to many more.\nCritics, however, point out that minimalism can be a luxury. It is easy to throw things away if you can afford to buy them again later; for people with little money, keeping things 'just in case' is often a sensible decision. Perhaps the real lesson is not to own as little as possible, but to think carefully before we buy.";

export const b2u14: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Lifestyle choices", titleKo: "생활 방식 선택 어휘",
      objective: "생활 방식과 가치관을 말하는 단어(minimalism, sustainable, frugal, declutter, work-life balance, downsize)를 익힙니다.",
      vocabIds: ["minimalism", "sustainable", "frugal", "declutter", "work-life-balance", "downsize"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:declutter"], prompt: "I spent the weekend ___ my wardrobe and gave three bags of clothes to charity.",
          options: [
            { text: "decluttering", why: "정답. 불필요한 물건을 정리하다." },
            { text: "downsizing", why: "downsize는 규모를 줄이다(집·회사)입니다." },
            { text: "cluttering", why: "clutter는 어지럽히다입니다." },
          ],
          answer: 0,
          feedback: fb("declutter = 잡동사니를 치우다.", "I spent the weekend decluttering my wardrobe.", "clutter = 잡동사니.", "My desk is full of clutter.", "내 책상은 잡동사니로 가득하다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:frugal"], sentence: "My grandparents were very ___: they never wasted food or money.",
          answers: ["frugal", "thrifty", "careful with money"], traps: { mean: "mean은 인색하다는 부정적 뜻입니다.", cheap: "cheap은 사람에게 쓰면 '쩨쩨한'이라는 부정적 뜻입니다." },
          feedback: fb("frugal = 검소한 (긍정적).", "My grandparents were very frugal.", "mean / stingy는 부정적.", "a frugal lifestyle", "검소한 생활 방식"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:work-life-balance"], prompt: "She left her well-paid job because she had no time for her family. She wanted a better ___.",
          options: [
            { text: "work-life balance", why: "정답." },
            { text: "life-work balance", why: "고정된 어순은 work-life." },
            { text: "working life", why: "직장 생활 자체를 뜻합니다." },
          ],
          answer: 0,
          feedback: fb("work-life balance = 일과 삶의 균형.", "She wanted a better work-life balance.", "a healthy work-life balance.", "Work-life balance matters.", "워라밸이 중요하다."),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:sustainable"], sentence: "We need a more sustainability way of producing food.",
          answers: ["We need a more sustainable way of producing food", "We need a more sustainable way to produce food"],
          feedback: fb("명사 앞 형용사 sustainable.", "We need a more sustainable way of producing food.", "명사 sustainability.", "sustainable fashion", "지속 가능한 패션"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:downsize"], sentence: "When their children left home, they decided to ___ to a smaller flat.",
          answers: ["downsize", "move"], traps: { downsizing: "decide to + 원형.", downsized: "decide to + 원형." },
          feedback: fb("downsize to = 더 작은 곳으로 줄이다.", "They decided to downsize to a smaller flat.", "회사 인원 감축에도.", "The company is downsizing.", "그 회사는 감원 중이다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:minimalism"], ko: "미니멀리즘은 단지 물건을 버리는 것 이상이다.",
          words: ["Minimalism", "is", "more", "than", "just", "throwing", "things", "away"], answers: ["Minimalism is more than just throwing things away"],
          feedback: fb("more than just -ing.", "Minimalism is more than just throwing things away.", "minimalist = 사람/형용사.", "a minimalist design", "미니멀한 디자인"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:sustainable", "vocab:frugal"], source: "검소하게 사는 것이 더 지속 가능한 생활 방식일 수 있다.",
          answers: ["Living frugally can be a more sustainable lifestyle", "Living frugally may be a more sustainable lifestyle", "Living frugally could be a more sustainable lifestyle", "A frugal life can be a more sustainable lifestyle", "Living frugally can be a more sustainable way of life", "Being frugal can be a more sustainable lifestyle", "A frugal lifestyle can be more sustainable"],
          feedback: fb("동명사 주어 + can be.", "Living frugally can be a more sustainable lifestyle.", "frugal → frugally (부사).", "They live frugally.", "그들은 검소하게 산다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "would rather + past", titleKo: "would rather + 과거",
      objective: "다른 사람이 무엇을 하기를 바랄 때 'would rather + 주어 + 과거시제'(지금·미래)와 'would rather + 주어 + 과거완료'(과거)를 쓰고, 자신에 대한 would rather + 원형과 구별합니다.",
      grammarTopicId: "would-rather-past",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:would-rather-past"], prompt: "I'd rather you ___ in the house. The smell is terrible.",
          options: [
            { text: "didn't smoke", why: "정답. 다른 사람 + 과거시제 = 현재 바람." },
            { text: "don't smoke", why: "would rather + 다른 주어 뒤에는 과거시제." },
            { text: "not smoke", why: "주어가 다를 때는 과거시제를 씁니다." },
          ],
          answer: 0,
          feedback: fb("would rather + 사람 + 과거 = 지금 바람.", "I'd rather you didn't smoke in the house.", "공손한 요청·금지.", "I'd rather you stayed.", "네가 머물렀으면 해."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:would-rather-past"], sentence: "'Shall I call you tonight?' 'I'd rather you ___ (call) me tomorrow.'",
          answers: ["called"], traps: { call: "다른 주어 뒤에는 과거시제 called.", "would call": "would rather sb + 과거." },
          feedback: fb("미래에 대한 바람도 과거시제.", "I'd rather you called me tomorrow.", "형태는 과거, 뜻은 현재·미래.", "I'd rather we left now.", "지금 떠났으면 좋겠어."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:would-rather-past"], sentence: "I'd rather to stay at home tonight.",
          answers: ["I'd rather stay at home tonight", "I would rather stay at home tonight", "I'd prefer to stay at home tonight", "I'd rather stay home tonight"],
          feedback: fb("자신 → would rather + 원형 (to ✗).", "I'd rather stay at home tonight.", "would prefer to와 구별.", "I'd rather not say.", "말하지 않을래."),
        },
        {
          id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:would-rather-past"], prompt: "'I'd rather you hadn't told him.' What does it mean?",
          options: [
            { text: "You told him, and I wish you hadn't.", why: "정답. 과거완료 = 과거에 대한 아쉬움." },
            { text: "Please don't tell him.", why: "그건 I'd rather you didn't tell him." },
            { text: "I told him.", why: "말한 사람은 you입니다. I'd rather you hadn't는 네가 이미 한 일을 아쉬워하는 말입니다." },
          ],
          answer: 0,
          feedback: fb("would rather + 사람 + had p.p. = 과거 아쉬움.", "I'd rather you hadn't told him.", "이미 일어난 일.", "I'd rather she had asked me.", "그녀가 나한테 물어봤으면 좋았을 텐데."),
        },
        {
          id: `${U}-l2-e5`, type: "transform", tags: ["grammar:would-rather-past"], instruction: "Rewrite with 'I'd rather you …'.", source: "Please don't use my laptop.",
          answers: ["I'd rather you didn't use my laptop", "I would rather you didn't use my laptop", "I'd rather you did not use my laptop"],
          feedback: fb("부정 → didn't.", "I'd rather you didn't use my laptop.", "공손하게 거절.", "I'd rather you didn't.", "안 그랬으면 좋겠어."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:would-rather-past"], ko: "나는 우리가 오늘 밤 외식하지 않았으면 좋겠어.",
          words: ["I'd", "rather", "we", "didn't", "eat", "out", "tonight"], answers: ["I'd rather we didn't eat out tonight"],
          feedback: fb("we도 다른 주어로 취급 → 과거.", "I'd rather we didn't eat out tonight.", "I'd rather not eat out도 가능.", "I'd rather we went by train.", "기차로 갔으면 좋겠어."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:would-rather-past"], source: "네가 그 얘기를 다른 사람들에게 하지 않았으면 해.",
          answers: ["I'd rather you didn't tell anyone else", "I'd rather you didn't tell other people", "I would rather you didn't tell anyone else", "I'd rather you didn't tell anybody else", "I'd rather you didn't tell other people about it", "I'd rather you didn't tell anyone else about it", "I'd rather you didn't tell others"],
          feedback: fb("I'd rather you didn't …", "I'd rather you didn't tell anyone else.", "공손한 부탁.", "I'd rather you kept it secret.", "비밀로 해 줬으면 해."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: I'd rather", titleKo: "발음: I'd rather",
      objective: "I'd rather, you'd better에서 'd가 거의 들리지 않는 소리를 듣고 구별하며, rather /ˈrɑːðə/의 /ð/를 정확히 발음합니다.",
      pronunciationId: "d-rather-better",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:d-rather-better"], prompt: "In fast speech, 'I'd rather' often sounds like ___.",
          options: [
            { text: "/aɪ ˈrɑːðə/ with a very short, almost silent 'd'", why: "정답. 자음 앞 'd는 거의 사라집니다." },
            { text: "/aɪ ˈdiː ˈrɑːðə/", why: "철자를 읽은 것입니다." },
            { text: "/aɪd ˈreɪðə/", why: "rather의 모음은 /ɑː/(영) 또는 /æ/(미)입니다." },
          ],
          answer: 0,
          feedback: fb("'d + 자음 → 거의 무음.", "I'd rather /aɪ(d) ˈrɑːðə/", "문맥으로 would를 알아듣기.", "You'd better go.", "가는 게 좋겠어."),
        },
        {
          id: `${U}-l3-e2`, type: "mcq", tags: ["pron:d-rather-better"], prompt: "Which sound is in the middle of 'rather'?",
          options: [
            { text: "/ð/ (as in 'this')", why: "정답." },
            { text: "/d/", why: "/d/로 발음하면 'radder'처럼 들립니다." },
            { text: "/θ/ (as in 'think')", why: "rather의 th는 유성음 /ð/입니다." },
          ],
          answer: 0,
          feedback: fb("rather = /ˈrɑːðə/.", "혀끝을 이 사이에 + 성대 울림.", "father, other도 /ð/.", "I'd rather not.", "안 할래."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:d-rather-better"],
          audio: "You'd better take an umbrella.", options: ["You'd better take an umbrella.", "You better take an umbrella with me.", "You bet I'll take an umbrella."], answers: ["You'd better take an umbrella."],
          feedback: fb("you'd better → [유베러].", "you'd BETter TAKE an UMbrella", "'d는 거의 안 들림.", "We'd better hurry.", "서두르는 게 좋겠어."),
        },
        {
          id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:d-rather-better", "speaking"],
          target: "I'd rather stay in tonight.",
          feedback: fb("'d는 짧게, RAther에 강세.", "i'd RAther STAY in toNIGHT", "/ð/ 정확히.", "I'd rather walk.", "걸어갈래."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:d-rather-better", "speaking"],
          target: "I'd rather you didn't tell anyone.",
          feedback: fb("you didn't 연결.", "i'd RAther you DIDn't TELL Anyone", "didn't의 t는 약하게.", "I'd rather you didn't.", "안 그랬으면 좋겠어."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:d-rather-better"],
          audio: "We'd rather go on Saturday.", options: ["We'd rather go on Saturday.", "We rather go on Saturday.", "We'd rather gone on Saturday."], answers: ["We'd rather go on Saturday."],
          feedback: fb("we'd rather + 원형.", "we'd RAther GO on SATurday", "'d를 문법으로 보충.", "They'd rather wait.", "그들은 기다리겠대."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Negotiate a plan", titleKo: "말하기: 계획 조율",
      objective: "친구와 주말 계획을 조율하면서 선호(I'd rather, I'd prefer), 대안 제시, 다른 사람에게 원하는 것(I'd rather you …)을 공손하게 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:would-rather-past"],
          target: "I'd rather go to the beach than stay in the city.",
          feedback: fb("would rather A than B.", "i'd RAther go to the BEACH | than STAY in the CIty", "than 앞에서 짧게 쉼.", "I'd rather walk than drive.", "운전보다 걸을래."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-rather-past"],
          target: "Friend: Shall we go to the shopping centre on Saturday?", promptKo: "다른 것을 하고 싶다고 I'd rather … (than …) 또는 I'd prefer to …로 말하세요.",
          requirements: [
            { pattern: "\\b(i'd|i would|we'd|we would) (rather|prefer)\\b", label: "I'd rather / I'd prefer" },
          ],
          feedback: fb("선호 + 대안.", "To be honest, I'd rather do something outdoors. How about a hike?", "To be honest로 부드럽게.", "I'd prefer to stay local.", "가까운 데 있고 싶어."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-rather-past"],
          target: "Friend: OK, a hike. Shall I invite my brother too?", promptKo: "공손하게 거절하세요. I'd rather you didn't … / I'd rather it was just us 등 'would rather + 사람 + 과거'를 쓰세요.",
          requirements: [
            { pattern: "\\b(i'd|i would) rather (you|we|it|he|she|they) [a-z']+\\b", label: "would rather + 사람 + 과거" },
          ],
          feedback: fb("다른 사람 + 과거시제.", "I'd rather it was just the two of us this time, if that's OK.", "if that's OK로 공손하게.", "I'd rather you didn't.", "안 그랬으면 좋겠어."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:had-better"],
          target: "Friend: The forecast says it might rain in the afternoon.", promptKo: "조언하세요. We'd better … / We should … 를 쓰세요.",
          requirements: [
            { pattern: "\\b(we'd better|we had better|you'd better|you had better|we should|you should|we ought to)\\b", label: "had better / should" },
          ],
          feedback: fb("had better = 안 하면 곤란.", "Then we'd better start early and bring raincoats.", "had better + 원형.", "We'd better leave now.", "지금 떠나는 게 좋겠어."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:its-time-past"],
          target: "Friend: It's already eleven at night and we haven't decided what time to meet!", promptKo: "It's time we … + 과거시제로 결정을 재촉하세요.",
          requirements: [
            { pattern: "\\bit's (high |about )?time (we|you|i) [a-z]+(ed|t)?\\b|\\bit is (high |about )?time (we|you|i)\\b", label: "It's time we + 과거" },
          ],
          feedback: fb("It's time + 주어 + 과거.", "You're right. It's time we decided. Let's meet at seven at the station.", "high time = 진작 했어야.", "It's time we went home.", "이제 집에 갈 시간이야."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Consumer habits", titleKo: "소비 습관 어휘",
      objective: "소비 습관을 말하는 단어(splurge, impulse buy, bargain, materialistic, subscription, brand loyalty)를 익힙니다.",
      vocabIds: ["splurge", "impulse-buy", "bargain", "materialistic", "subscription", "brand-loyalty"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:splurge"], prompt: "I usually save money, but for my birthday I ___ on a really expensive dinner.",
          options: [
            { text: "splurged", why: "정답. splurge on = ~에 큰돈을 쓰다." },
            { text: "saved", why: "but이 있으니 평소의 저축과 반대되는 행동이 와야 합니다. 큰맘 먹고 돈을 쓰는 것은 splurge입니다." },
            { text: "bargained", why: "bargain은 흥정하다입니다." },
          ],
          answer: 0,
          feedback: fb("splurge on = 맘먹고 돈을 펑펑 쓰다.", "I splurged on a really expensive dinner.", "명사도 가능.", "It was a bit of a splurge.", "좀 사치였어."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:impulse-buy"], sentence: "I didn't need the jacket. It was an ___ buy.",
          answers: ["impulse"], traps: { impulsive: "an impulse buy가 고정 표현.", impulsively: "명사 앞에는 impulse." },
          feedback: fb("impulse buy = 충동구매.", "It was an impulse buy.", "buy on impulse.", "I bought it on impulse.", "충동적으로 샀어."),
        },
        {
          id: `${U}-l5-e3`, type: "fill", tags: ["vocab:bargain"], sentence: "Only 5,000 won for this lamp? That's a real ___!",
          answers: ["bargain", "steal"], traps: { cheap: "a real + 명사 bargain.", discount: "할인이 아니라 '싼 물건'." },
          feedback: fb("a bargain = 싸게 산 물건.", "That's a real bargain!", "동사 bargain = 흥정하다.", "We bargained at the market.", "우리는 시장에서 흥정했다."),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:materialistic"], sentence: "Some people think young people today are too materialist.",
          answers: ["Some people think young people today are too materialistic", "Some people think that young people today are too materialistic"],
          feedback: fb("형용사 materialistic.", "Young people today are too materialistic.", "materialist(명사) / materialism.", "a materialistic society", "물질주의 사회"),
        },
        {
          id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:subscription"], prompt: "I pay 13,000 won a month for my music streaming ___.",
          options: [
            { text: "subscription", why: "정답. 정기 구독료." },
            { text: "description", why: "description은 묘사입니다." },
            { text: "prescription", why: "prescription은 처방전입니다." },
          ],
          answer: 0,
          feedback: fb("subscription = 구독.", "my music streaming subscription", "cancel / renew a subscription.", "I cancelled my subscription.", "구독을 해지했다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:brand-loyalty"], ko: "많은 회사가 포인트 제도로 브랜드 충성도를 높이려 한다.",
          words: ["Many", "companies", "try", "to", "build", "brand", "loyalty", "with", "reward", "points"], answers: ["Many companies try to build brand loyalty with reward points"],
          feedback: fb("brand loyalty = 브랜드 충성도.", "Companies try to build brand loyalty.", "loyal to a brand.", "I'm loyal to this brand.", "나는 이 브랜드만 써."),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:impulse-buy", "vocab:bargain"], source: "세일 중인 물건이 항상 득템은 아니다.",
          answers: ["Things on sale aren't always bargains", "Things on sale are not always bargains", "Items on sale aren't always bargains", "Sale items aren't always bargains", "Something on sale isn't always a bargain", "Things on sale aren't always a bargain", "Items on sale are not always bargains"],
          feedback: fb("not always = 항상 ~인 것은 아니다.", "Things on sale aren't always bargains.", "on sale = 할인 중.", "It's on sale now.", "지금 세일 중이야."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "It's time + past", titleKo: "It's time + 과거",
      objective: "It's time + to부정사(할 시간이다)와 It's (high/about) time + 주어 + 과거시제(진작 했어야 할 일이다)의 차이를 익혀 비판과 재촉을 표현합니다.",
      grammarTopicId: "its-time-past",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:its-time-past"], prompt: "You're 30 and you still live with your parents. It's time you ___ your own place.",
          options: [
            { text: "found", why: "정답. It's time + 주어 + 과거." },
            { text: "find", why: "주어 뒤에는 과거시제." },
            { text: "will find", why: "미래형을 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("It's time sb did = 진작 했어야.", "It's time you found your own place.", "형태 과거, 뜻 현재.", "It's time we left.", "이제 떠날 때야."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:its-time-past"], sentence: "It's ten o'clock. It's time ___ (go) to bed, kids!",
          answers: ["to go", "for you to go", "you went"], traps: { going: "It's time to + 원형.", go: "to go 또는 you went." },
          feedback: fb("It's time to do = 할 시간.", "It's time to go to bed.", "중립적 안내.", "It's time to start.", "시작할 시간이야."),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:its-time-past"], sentence: "It's high time the government does something about housing.",
          answers: ["It's high time the government did something about housing", "It is high time the government did something about housing"],
          feedback: fb("high time + 과거.", "It's high time the government did something.", "high = 이미 늦었다는 강조.", "It's high time you apologised.", "진작 사과했어야지."),
        },
        {
          id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:its-time-past"], prompt: "Which sentence sounds most critical?",
          options: [
            { text: "It's high time you got a job.", why: "정답. high time = 늦었다는 비판." },
            { text: "It's time to get a job.", why: "그냥 '할 때가 되었다'는 중립적인 말입니다. high와 과거형 got이 붙으면 '벌써 했어야지'라는 비난이 됩니다." },
            { text: "Maybe you could get a job.", why: "Maybe you could는 부드러운 제안입니다. 비판적으로 들리는 것은 It's high time you got입니다." },
          ],
          answer: 0,
          feedback: fb("high / about time = 비판·짜증.", "It's high time you got a job.", "about time도 비슷.", "It's about time!", "진작 그랬어야지!"),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:its-time-past"], instruction: "Rewrite with 'It's about time …'.", source: "You should have cleaned your room a long time ago.",
          answers: ["It's about time you cleaned your room", "It is about time you cleaned your room"],
          feedback: fb("It's about time + 주어 + 과거.", "It's about time you cleaned your room.", "지금이라도 하라는 재촉.", "It's about time he called.", "그가 전화할 때가 됐는데."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:its-time-past"], ko: "우리가 생활 방식을 바꿀 때가 됐다.",
          words: ["It's", "time", "we", "changed", "our", "way", "of", "life"], answers: ["It's time we changed our way of life"],
          feedback: fb("It's time we + 과거.", "It's time we changed our way of life.", "we 포함 = 함께 반성.", "It's time we talked.", "우리 얘기 좀 해야겠어."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:its-time-past"], source: "너 이제 새 휴대폰 살 때가 됐어.",
          answers: ["It's time you bought a new phone", "It is time you bought a new phone", "It's about time you bought a new phone", "It's high time you bought a new phone", "It's time for you to buy a new phone", "It's time you got a new phone", "It's about time you got a new phone"],
          feedback: fb("It's time + you + 과거.", "It's time you bought a new phone.", "for you to buy도 가능.", "It's time you got a haircut.", "머리 자를 때 됐다."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: minimalism", titleKo: "읽기: 미니멀리즘",
      objective: "곤도 마리에의 정리법과 '디드로 효과'를 소개하는 미니멀리즘 글을 읽고, 주장과 비판을 구별하며 작가의 결론을 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: MINIMAL, question: "According to Marie Kondo, when should you keep an item?",
          options: [
            { text: "When it sparks joy", why: "정답." },
            { text: "When it was expensive", why: "가격은 기준이 아닙니다. keep it only if it 'sparks joy', 설렘을 줄 때만 남깁니다." },
            { text: "When you might need it one day", why: "그것은 비평가들이 말하는 'just in case'입니다." },
          ],
          answer: 0,
          feedback: fb("인용 부분을 찾기.", "keep it only if it 'sparks joy'", "spark = 불러일으키다.", "It sparked my interest.", "그것이 내 흥미를 일으켰다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: MINIMAL, question: "What benefits do minimalists claim?",
          options: [
            { text: "Saving money, less stress and more time for people and experiences", why: "정답." },
            { text: "Bigger homes and more cars", why: "오히려 더 작은 집으로 옮기고 차를 판다고 했으므로 반대입니다." },
            { text: "Higher salaries", why: "월급이 오른다는 말은 없습니다. argue that 뒤의 돈 절약, 스트레스 감소, 시간이 답입니다." },
          ],
          answer: 0,
          feedback: fb("argue that + 주장 목록.", "owning fewer things saves money, reduces stress and leaves more time …", "fewer + 복수 명사.", "Fewer things, less stress.", "물건이 적을수록 스트레스도 적다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: MINIMAL, question: "What is the 'Diderot effect'?",
          options: [
            { text: "One new purchase leading to many more", why: "정답." },
            { text: "Giving expensive gifts to friends", why: "이야기의 계기일 뿐입니다." },
            { text: "Throwing away old clothes", why: "본문의 정의가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("this is called … = 정의.", "one new purchase can lead to many more", "lead to = ~로 이어지다.", "Stress can lead to illness.", "스트레스는 병으로 이어질 수 있다."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: MINIMAL, question: "Why do critics say minimalism can be 'a luxury'?",
          options: [
            { text: "Throwing things away is easier if you can afford to buy them again.", why: "정답." },
            { text: "Minimalist furniture is very expensive.", why: "가구값은 나오지 않습니다. 버려도 다시 살 여유가 있는 사람에게나 쉽다는 뜻의 luxury입니다." },
            { text: "Marie Kondo's books are expensive.", why: "책값은 나오지 않습니다. luxury는 여기서 '여유 있는 사람만 누리는 것'이라는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("세미콜론 뒤의 이유.", "It is easy to throw things away if you can afford to buy them again later", "afford to do.", "I can't afford to travel.", "여행할 여유가 없다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: MINIMAL, question: "What is the writer's conclusion?",
          options: [
            { text: "We should think carefully before buying.", why: "정답." },
            { text: "Everyone should own fewer than a hundred items.", why: "일부 미니멀리스트의 예일 뿐입니다." },
            { text: "Minimalism is completely wrong.", why: "작가는 균형 있게 결론 내립니다." },
          ],
          answer: 0,
          feedback: fb("not A but B 구조.", "not to own as little as possible, but to think carefully before we buy", "Perhaps = 조심스러운 결론.", "Perhaps the answer is simple.", "어쩌면 답은 간단하다."),
        },
        {
          id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:minimalism"], source: "Owning fewer things leaves more time for relationships.",
          answers: ["물건을 더 적게 가지면 인간관계에 쓸 시간이 더 많아진다", "더 적은 물건을 소유하는 것은 관계를 위한 시간을 더 남겨 준다", "물건을 적게 소유하면 관계에 더 많은 시간을 쓸 수 있다", "물건을 덜 가지면 인간관계를 위한 시간이 더 생긴다", "더 적은 것을 소유하면 관계에 쓸 시간이 더 많아진다", "물건을 적게 가지면 관계를 위한 시간이 더 많이 남는다"],
          feedback: fb("동명사 주어 + leave + 목적어.", "Owning fewer things leaves more time for relationships.", "leave = 남기다.", "It leaves no time.", "시간이 남지 않는다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: weekend dilemmas", titleKo: "듣기: 주말 고민",
      objective: "연습용 가상 라디오 상담 코너에서 청취자의 주말 고민과 진행자의 조언을 듣고, would rather, had better, It's time 표현을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:would-rather-past"],
          audio: "My friends want to go clubbing, but I'd rather stay at home and read.",
          answers: ["My friends want to go clubbing, but I'd rather stay at home and read.", "My friends want to go clubbing, but I'd rather stay at home and read", "My friends want to go clubbing but I would rather stay at home and read", "My friends want to go clubbing, but I'd rather stay home and read"],
          feedback: fb("I'd rather + 원형.", "I'd rather stay at home and read.", "'d를 놓치지 않기.", "I'd rather not go.", "안 갈래."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:would-rather-past"],
          audio: "My mum keeps asking me to visit every weekend. I love her, but I'd rather she didn't call me every Saturday morning.",
          options: ["The caller wants her mother to call less often on Saturdays.", "The caller wants to call her mother more.", "The caller's mother never calls."], answers: ["The caller wants her mother to call less often on Saturdays."],
          feedback: fb("I'd rather she didn't … = 안 했으면.", "I'd rather she didn't call me every Saturday morning.", "다른 사람 + 과거.", "I'd rather he didn't come.", "그가 안 왔으면 좋겠어."),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:had-better"],
          audio: "Well, you'd better tell her how you feel, or she'll keep doing it.",
          options: ["The host thinks the caller should talk to her mother soon.", "The host thinks the caller should ignore her mother.", "The host is angry with the caller."], answers: ["The host thinks the caller should talk to her mother soon."],
          feedback: fb("had better …, or … = 안 하면 결과.", "you'd better tell her how you feel, or she'll keep doing it", "경고의 뉘앙스.", "You'd better hurry, or you'll miss it.", "서둘러, 안 그러면 놓쳐."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:its-time-past"],
          audio: "I think it's time you made your own plans for the weekend.",
          answers: ["I think it's time you made your own plans for the weekend.", "I think it's time you made your own plans for the weekend", "I think it is time you made your own plans for the weekend"],
          feedback: fb("it's time you made.", "I think it's time you made your own plans.", "make plans.", "It's time you decided.", "이제 결정할 때야."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:splurge"],
          audio: "Our next caller spent half his salary on a new gaming chair, and now he can't afford to go out with his friends.",
          options: ["He spent too much money on one item.", "He found a bargain.", "He saved half his salary."], answers: ["He spent too much money on one item."],
          feedback: fb("요지 파악.", "spent half his salary on a new gaming chair", "can't afford to do.", "I can't afford it.", "그럴 여유가 없어."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:had-better"],
          target: "Host: What advice would you give the caller who spent half his salary on a chair?", promptKo: "청취자에게 had better / should / It's time he … 중 두 가지 이상을 써서 조언하세요.",
          requirements: [
            { pattern: "\\b(had better|'d better|should|ought to|it's time|it is time)\\b[^.]*\\b(had better|'d better|should|ought to|it's time|it is time)\\b|\\b(had better|'d better|should|ought to|it's time|it is time)\\b[^.]*\\.[^.]*\\b(had better|'d better|should|ought to|it's time|it is time)\\b", label: "조언 표현 두 개" },
          ],
          feedback: fb("조언 두 개 이상.", "He'd better make a budget for the rest of the month, and I think it's time he stopped making impulse buys.", "had better = 강한 조언.", "He should save more.", "그는 돈을 더 모아야 해."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a proposal email", titleKo: "쓰기: 제안 이메일",
      objective: "동료들에게 사무실의 낭비를 줄이는 방안을 제안하는 이메일을 씁니다. 공손한 선호 표현(I'd rather we …, I'd prefer), It's time we …, had better를 사용해 설득력 있게 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:would-rather-past"], prompt: "Which sentence is the most polite way to ask colleagues not to print emails?",
          options: [
            { text: "I'd rather we didn't print emails unless it's really necessary.", why: "정답. we + 과거 = 공손한 요청." },
            { text: "Don't print emails.", why: "명령문은 무례하게 들립니다." },
            { text: "You'd better not print emails or else.", why: "had better … or else는 '안 그러면 알아서 해'라는 위협으로 들립니다. 동료에게는 I'd rather we didn't가 부드럽습니다." },
          ],
          answer: 0,
          feedback: fb("I'd rather we didn't … = 공손.", "I'd rather we didn't print emails unless it's really necessary.", "we로 함께하는 느낌.", "I'd rather we kept it short.", "짧게 했으면 해요."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:its-time-past"], instruction: "Rewrite with 'It's time we …'.", source: "We should start recycling properly now.",
          answers: ["It's time we started recycling properly", "It is time we started recycling properly", "It's time we started recycling properly now"],
          feedback: fb("It's time we + 과거.", "It's time we started recycling properly.", "제안의 도입.", "It's time we acted.", "행동할 때입니다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:would-rather-past", "grammar:its-time-past", "grammar:had-better"],
          prompt: "Write an email (80–120 words) to your colleagues proposing ways to reduce waste in the office.",
          promptKo: "사무실의 낭비를 줄이는 방법을 동료들에게 제안하는 이메일을 80~120단어로 쓰세요. 인사말(Hi everyone / Dear colleagues), It's time we + 과거, I'd rather we + 과거 또는 I'd prefer, had better 또는 should를 각각 한 번 이상 쓰고, 맺음말(Best wishes / Thanks)로 끝내세요.",
          minWords: 80,
          requirements: [
            { pattern: "\\b(hi|hello|dear) (everyone|all|team|colleagues)\\b", label: "인사말" },
            { pattern: "\\bit's (high |about )?time we\\b|\\bit is (high |about )?time we\\b", label: "It's time we" },
            { pattern: "\\b(i'd|i would) (rather (we|you|people|everyone)|prefer)\\b", label: "I'd rather we / I'd prefer" },
            { pattern: "\\b(had better|'d better|should)\\b", label: "had better / should" },
            { pattern: "\\b(best wishes|thanks|thank you|kind regards|best regards|cheers)\\b", label: "맺음말" },
          ],
          sample: "Hi everyone,\nAs you may have noticed, our office produces a huge amount of waste every week, especially paper and plastic cups. I think it's time we did something about it. First, I'd rather we didn't print documents unless it's really necessary, since most of us read them on screen anyway. Second, we should all bring our own mugs instead of using plastic cups from the machine. Finally, we'd better put clearly labelled recycling bins in the kitchen, or people will keep throwing everything in the same bin. If you have any other ideas, please let me know before Friday's meeting.\nBest wishes,\nMinji",
          feedback: fb("인사 → 문제 → 제안 1·2·3 → 요청 → 맺음.", "I think it's time we did something about it. First, I'd rather we didn't …", "First / Second / Finally로 구성.", "Please let me know by Friday.", "금요일까지 알려 주세요."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "had better vs should", titleKo: "had better와 should",
      objective: "had better(하지 않으면 곤란한 일이 생긴다는 강한 조언·경고)와 should(일반적인 조언)의 차이, had better의 형태(원형, 부정 had better not)를 정확히 씁니다.",
      grammarTopicId: "had-better",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:had-better"], prompt: "The last train leaves in ten minutes. We ___ hurry.",
          options: [
            { text: "'d better", why: "정답. 안 하면 문제(기차를 놓침)." },
            { text: "'d better to", why: "had better 뒤에는 원형." },
            { text: "better had", why: "had가 better 앞에 옵니다. 줄이면 We'd better hurry입니다." },
          ],
          answer: 0,
          feedback: fb("had better + 원형 = 안 하면 곤란.", "We'd better hurry.", "지금 특정 상황.", "You'd better go.", "가는 게 좋겠어."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:had-better"], sentence: "You'd better ___ (not / be) late again, or the boss will be furious.",
          answers: ["not be"], traps: { "not to be": "had better not + 원형.", "don't be": "부정은 had better not." },
          feedback: fb("had better not + 원형.", "You'd better not be late again.", "not의 위치.", "We'd better not tell her.", "그녀에게는 말하지 않는 게 좋겠어."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:had-better"], sentence: "You hadn't better touch that.",
          answers: ["You'd better not touch that", "You had better not touch that"],
          feedback: fb("부정은 had better not.", "You'd better not touch that.", "hadn't better ✗.", "I'd better not.", "안 하는 게 좋겠어."),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:had-better"], prompt: "Which is a GENERAL piece of advice, not about one specific situation?",
          options: [
            { text: "People should eat more vegetables.", why: "정답. 일반 조언은 should." },
            { text: "You'd better eat now; the kitchen closes soon.", why: "특정 상황의 강한 조언입니다." },
            { text: "We'd better leave before it rains.", why: "had better는 지금 이 상황에 대한 말입니다. 누구에게나 해당하는 일반 조언은 should입니다." },
          ],
          answer: 0,
          feedback: fb("일반 조언 → should.", "People should eat more vegetables.", "had better는 지금 이 상황.", "You should exercise.", "운동을 해야 해."),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:had-better"], instruction: "Make it a stronger warning with 'had better'.", source: "You should save your work, or you might lose it.",
          answers: ["You'd better save your work, or you might lose it", "You had better save your work, or you might lose it", "You'd better save your work or you might lose it", "You'd better save your work, or you'll lose it"],
          feedback: fb("should → had better (경고).", "You'd better save your work, or you might lose it.", "or + 결과.", "You'd better go, or you'll be late.", "가, 안 그러면 늦어."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:had-better"], ko: "우리는 그에게 미리 전화하는 게 좋겠다.",
          words: ["We'd", "better", "call", "him", "in", "advance"], answers: ["We'd better call him in advance"],
          feedback: fb("We'd better + 원형.", "We'd better call him in advance.", "in advance = 미리.", "Book in advance.", "미리 예약하세요."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:had-better"], source: "우산 가져가는 게 좋을 거야. 비가 올 거래.",
          answers: ["You'd better take an umbrella. It's going to rain", "You had better take an umbrella. It's going to rain", "You'd better take an umbrella. They say it's going to rain", "You'd better take an umbrella. It's supposed to rain", "You'd better take an umbrella because it's going to rain", "You'd better bring an umbrella. It's going to rain", "You'd better take an umbrella. It will rain"],
          feedback: fb("had better + 원형.", "You'd better take an umbrella. It's going to rain.", "be supposed to = ~라고 한다.", "It's supposed to snow.", "눈이 온대."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 14 exam", titleKo: "14단원 시험",
      objective: "B2 14단원의 생활 방식·소비 어휘, would rather + 과거, It's time + 과거, had better, 'd rather 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:would-rather-past"], prompt: "I'd rather you ___ me the truth from the beginning. Why did you lie?",
          options: [
            { text: "had told", why: "정답. 과거에 대한 아쉬움." },
            { text: "told", why: "과거 일에는 과거완료." },
            { text: "tell", why: "다른 주어 뒤 원형 ✗." },
          ],
          answer: 0,
          feedback: fb("would rather + sb + had p.p.", "I'd rather you had told me the truth.", "과거 아쉬움.", "I'd rather you had asked.", "물어봤으면 좋았을 텐데."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:its-time-past"], sentence: "It's high time you ___ (start) studying for your exams.",
          answers: ["started"], traps: { start: "high time + 과거.", "to start": "주어 뒤에는 과거시제." },
          feedback: fb("high time + 과거.", "It's high time you started studying.", "비판.", "It's time you went.", "너 이제 가야 해."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:had-better"], sentence: "You'd better to see a doctor about that cough.",
          answers: ["You'd better see a doctor about that cough", "You had better see a doctor about that cough"],
          feedback: fb("had better + 원형 (to ✗).", "You'd better see a doctor.", "should와 같은 형태.", "You'd better rest.", "쉬는 게 좋겠어."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:would-rather-past"], prompt: "Choose the correct sentence.",
          options: [
            { text: "I'd rather walk than take the bus.", why: "정답." },
            { text: "I'd rather walking than taking the bus.", why: "would rather + 원형." },
            { text: "I'd rather to walk than to take the bus.", why: "would rather 뒤와 than 뒤에는 모두 to 없이 동사원형을 씁니다." },
          ],
          answer: 0,
          feedback: fb("would rather A than B (원형).", "I'd rather walk than take the bus.", "prefer A to B와 구별.", "I prefer walking to driving.", "운전보다 걷는 게 좋아."),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:impulse-buy"], sentence: "I bought this jacket on ___. I don't even like the colour.",
          answers: ["impulse", "a whim"], traps: { impulsive: "on impulse가 고정 표현.", sale: "충동구매를 뜻하는 것은 on impulse." },
          feedback: fb("on impulse = 충동적으로.", "I bought it on impulse.", "an impulse buy.", "It was an impulse buy.", "충동구매였어."),
        },
        {
          id: `${U}-ex-e6`, type: "mcq", tags: ["vocab:frugal", "vocab:splurge"], prompt: "He's usually very ___, but once a year he ___ on a nice holiday.",
          options: [
            { text: "frugal / splurges", why: "정답." },
            { text: "materialistic / declutters", why: "materialistic은 '물질을 중시하는', declutter는 '물건을 정리하다'입니다. 절약과 큰 지출의 대조가 필요합니다." },
            { text: "sustainable / bargains", why: "sustainable은 '지속 가능한', bargain은 '흥정하다'입니다. 절약과 큰 지출의 대조가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("frugal ↔ splurge.", "He's usually frugal, but he splurges on a holiday.", "대조 but.", "She rarely splurges.", "그녀는 거의 사치하지 않는다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:d-rather-better"],
          audio: "We'd better not stay too late.", options: ["We'd better not stay too late.", "We better not say too late.", "We'd rather not stay too late."], answers: ["We'd better not stay too late."],
          feedback: fb("better vs rather 구별.", "we'd BETter NOT STAY too LATE", "/t/ 플랩 [베러].", "You'd better not.", "안 하는 게 좋을 거야."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: MINIMAL, question: "What happened to Diderot after he received the new dressing gown?",
          options: [
            { text: "He replaced his other things and got into debt.", why: "정답." },
            { text: "He gave all his things away.", why: "물건을 버린 것이 아니라 새것으로 바꾸다가 빚까지 졌습니다(in debt)." },
            { text: "He became a minimalist.", why: "미니멀리스트와 반대로 새 옷에 맞추느라 물건을 계속 샀습니다." },
          ],
          answer: 0,
          feedback: fb("이야기의 결과.", "he started replacing it, piece by piece, until he was in debt", "piece by piece = 하나씩.", "We fixed it piece by piece.", "하나씩 고쳤다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:d-rather-better", "speaking"],
          target: "It's time we made a decision.",
          feedback: fb("It's time we + 과거.", "it's TIME we made a deCIsion", "decision /dɪˈsɪʒn/.", "It's time we left.", "떠날 때가 됐어."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:would-rather-past"], source: "네가 내 옷을 묻지도 않고 빌려 가지 않았으면 좋겠어.",
          answers: ["I'd rather you didn't borrow my clothes without asking", "I would rather you didn't borrow my clothes without asking", "I'd rather you didn't borrow my clothes without asking me", "I'd rather you did not borrow my clothes without asking", "I'd rather you didn't take my clothes without asking"],
          feedback: fb("I'd rather you didn't + 원형.", "I'd rather you didn't borrow my clothes without asking.", "without -ing.", "Don't leave without saying goodbye.", "인사 없이 떠나지 마."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "would-rather-past",
      level: "B2",
      title: "would rather + subject + past",
      titleKo: "would rather + 주어 + 과거 (다른 사람에 대한 바람)",
      concept:
        "자신이 무엇을 하고 싶은지 말할 때는 'I'd rather + 동사원형'을 쓰지만, 다른 사람이 무엇을 하기를 바랄 때는 'I'd rather + 주어 + 과거시제'를 씁니다. 형태는 과거지만 뜻은 현재나 미래입니다: 'I'd rather you came tomorrow.'(네가 내일 왔으면 좋겠어). 이미 지나간 일에 대한 아쉬움은 'I'd rather you had told me.'처럼 과거완료를 씁니다.",
      structure: {
        formulas: [
          "I'd rather + 동사원형 → 나 자신의 선호",
          "I'd rather + 주어 + 과거시제 → 다른 사람에 대한 현재·미래 바람",
          "I'd rather + 주어 + had + p.p. → 과거에 대한 아쉬움",
          "I'd rather + 주어 + didn't + 원형 → 공손한 금지",
        ],
        parts: [
          { label: "'d rather", ko: "would rather의 축약" },
          { label: "you came", ko: "형태는 과거, 뜻은 현재·미래" },
          { label: "you didn't", ko: "부정은 didn't" },
          { label: "you had told", ko: "과거 일에 대한 아쉬움" },
        ],
        wordOrder: "would rather 뒤에 바로 주어가 오고 that은 보통 생략합니다. 주어가 바뀌는 순간 시제가 한 단계 뒤로 간다고 생각하세요. be동사는 격식체에서 were를 쓸 수 있습니다: 'I'd rather it were just us.' (일상에서는 was도 흔함)",
      },
      explanation: [
        {
          heading: "주어가 바뀌면 과거시제",
          body:
            "would rather는 두 가지 구조가 있습니다. 내가 할 일을 말할 때는 동사원형을 바로 씁니다: 'I'd rather stay at home.' 그런데 상대방이나 다른 사람이 어떻게 해 주기를 바랄 때는 그 사람을 주어로 쓰고 동사를 과거형으로 바꿉니다: 'I'd rather you stayed at home.' 이것은 wish나 if only처럼 현실과 다른 상황을 상상하는 가정법의 일종이라서 과거형을 쓰는 것입니다. 그러니 'I'd rather you stay'나 'I'd rather you will stay'는 틀린 문장입니다. we도 '나'와 다른 주어로 취급하므로 'I'd rather we went by train.'처럼 과거형을 씁니다. 한국어로는 '~했으면 좋겠어', '~하지 않았으면 해'에 해당합니다.",
        },
        {
          heading: "공손한 거절과 요청",
          body:
            "I'd rather you didn't …는 영어에서 아주 흔한 공손한 거절 표현입니다. 누군가 'Do you mind if I smoke?'라고 물으면 'I'd rather you didn't, actually.'라고 답할 수 있는데, 이것은 'Don't smoke.'보다 훨씬 부드럽게 들립니다. 마찬가지로 'Please don't tell anyone.' 대신 'I'd rather you didn't tell anyone.'이라고 하면 명령이 아니라 바람으로 들려 상대가 기분 나빠하지 않습니다. 요청도 마찬가지입니다: 'I'd rather we discussed this in private.'(이 얘기는 따로 했으면 좋겠어요). 업무 이메일이나 회의에서 의견을 전달할 때도 유용하며, I'd prefer it if you …(+ 과거)도 같은 뜻으로 쓸 수 있습니다.",
        },
        {
          heading: "과거에 대한 아쉬움: had + 과거분사",
          body:
            "이미 일어난 일에 대해 '그러지 않았으면 좋았을 텐데'라고 말할 때는 would rather 뒤에 과거완료를 씁니다: 'I'd rather you hadn't invited him.'(그를 초대하지 않았으면 좋았을 텐데). 'I'd rather she had asked me first.'(그녀가 먼저 나한테 물어봤으면 좋았을 텐데). 이것은 'I wish you hadn't invited him.'과 비슷한 의미입니다. 정리하면, 시제는 실제 시간보다 한 단계 뒤로 갑니다. 현재·미래 → 과거시제, 과거 → 과거완료. 이 규칙은 wish, if only, It's time과도 같으므로 함께 묶어 외우면 효과적입니다.",
        },
      ],
      examples: [
        { en: "I'd rather you didn't smoke in here.", ko: "여기서 담배를 피우지 않았으면 해요.", note: "공손한 금지" },
        { en: "I'd rather we met in the morning.", ko: "우리 아침에 만났으면 좋겠어.", note: "we + 과거" },
        { en: "She'd rather her son studied medicine.", ko: "그녀는 아들이 의학을 공부했으면 한다.", note: "제3자 + 과거" },
        { en: "I'd rather you had told me earlier.", ko: "좀 더 일찍 말해 줬으면 좋았을 텐데.", note: "과거 아쉬움" },
        { en: "I'd rather stay here than go out.", ko: "나가느니 여기 있을래.", note: "나 자신 → 원형" },
        { en: "Would you rather I came back later?", ko: "제가 나중에 다시 올까요?", note: "의문문" },
      ],
      mistakes: [
        { wrong: "I'd rather you don't call me at work.", right: "I'd rather you didn't call me at work.", why: "다른 주어 뒤에는 과거시제입니다." },
        { wrong: "I'd rather to go home.", right: "I'd rather go home.", why: "would rather 뒤에는 to 없이 원형." },
        { wrong: "I'd rather you didn't tell him yesterday.", right: "I'd rather you hadn't told him yesterday.", why: "과거 일에는 과거완료." },
      ],
      comparison: {
        title: "would rather: 나 vs 다른 사람",
        headers: ["나 자신 (원형)", "다른 사람 (과거)"],
        rows: [
          { a: "I'd rather leave now.", b: "I'd rather you left now." },
          { a: "I'd rather not say.", b: "I'd rather you didn't say anything." },
          { a: "I'd rather have tea.", b: "I'd rather we had tea." },
        ],
        summary: "주어가 같으면 원형, 다르면 과거(현재 바람) / 과거완료(과거 아쉬움).",
      },
    },
    {
      id: "its-time-past",
      level: "B2",
      title: "It's time + subject + past",
      titleKo: "It's time + 주어 + 과거 (진작 했어야 할 일)",
      concept:
        "'It's time to + 동사원형'은 '~할 시간이다'라는 중립적인 말입니다. 하지만 'It's time + 주어 + 과거시제'는 '이미 했어야 할 일을 아직 안 했다, 이제 해야 한다'는 비판이나 재촉을 담습니다. high나 about을 넣으면 '진작에, 한참 늦었다'는 느낌이 더 강해집니다: 'It's high time you got a job.'",
      structure: {
        formulas: [
          "It's time to + 원형 → ~할 시간이다 (중립)",
          "It's time for + 사람 + to + 원형 → ~가 …할 시간이다",
          "It's time + 주어 + 과거시제 → 진작 했어야, 이제 해야 (비판·재촉)",
          "It's high / about time + 주어 + 과거시제 → 강한 비판",
        ],
        parts: [
          { label: "It's time to", ko: "일정에 따른 안내" },
          { label: "It's time you …ed", ko: "늦었다는 생각 + 재촉" },
          { label: "high time", ko: "한참 늦었다" },
          { label: "about time", ko: "진작 그랬어야지 (짜증)" },
        ],
        wordOrder: "It's time 뒤에 주어 + 과거동사를 씁니다. 부정형은 거의 쓰지 않으며, 대신 반대 동사를 씁니다(It's time you stopped …). 'It's about time!' 단독으로 '이제야!'라는 감탄으로도 씁니다.",
      },
      explanation: [
        {
          heading: "to부정사와 과거시제의 차이",
          body:
            "선생님이 '자, 시작할 시간이에요'라고 할 때는 'It's time to start.'라고 합니다. 이것은 정해진 일정을 알리는 중립적인 말입니다. 반면 'It's time we started.'는 '우리가 (벌써) 시작했어야 하는데 아직 안 했다, 이제는 시작해야 한다'는 뉘앙스가 들어갑니다. 'It's time you went to bed.'라고 아이에게 말하면 '벌써 잘 시간이 지났잖아'라는 재촉입니다. 이처럼 주어 + 과거시제 구조는 늦었다는 판단을 담고 있어서 상대에게 쓰면 비판이나 짜증으로 들릴 수 있습니다. 문법적으로는 would rather, wish와 마찬가지로 현실과 다른 상황(이미 했으면 좋았을 상황)을 나타내는 가정법이므로 과거형을 씁니다.",
        },
        {
          heading: "high time과 about time",
          body:
            "time 앞에 high나 about을 넣으면 '한참 늦었다'는 느낌이 더 강해집니다. 'It's high time the government did something about air pollution.'(정부가 대기 오염에 대해 뭔가 조치를 해야 할 때가 한참 지났다)는 신문 사설이나 연설에서 자주 쓰이는 비판입니다. 'It's about time you apologised.'(진작 사과했어야지)는 일상 대화에서 상대에게 불만을 표현할 때 씁니다. 'It's about time!'은 단독으로 '이제야 왔네!', '드디어!'라는 감탄으로도 씁니다. 예를 들어 늦게 온 친구에게 'It's about time!'이라고 하면 반쯤 농담으로 늦은 것을 지적하는 말이 됩니다.",
        },
        {
          heading: "자기 자신과 우리에게 쓰기",
          body:
            "이 표현을 I나 we와 함께 쓰면 비판이 아니라 결심이나 반성이 됩니다. 'It's time I started taking my health seriously.'(이제 건강을 진지하게 챙겨야 할 때다), 'It's time we changed the way we live.'(우리가 사는 방식을 바꿀 때가 됐다)처럼 씁니다. 에세이나 제안서의 결론에서 'It is time we took action.'(이제 행동할 때다)처럼 쓰면 강한 인상을 줍니다. 상대에게 직접 쓰면 무례하게 들릴 수 있으므로, 공손해야 하는 상황에서는 we를 주어로 쓰거나 'Perhaps it's time we …'처럼 부드럽게 시작하는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "It's time to go. The taxi is here.", ko: "갈 시간이야. 택시 왔어.", note: "중립적 안내" },
        { en: "It's time you went to bed.", ko: "이제 자야지. (벌써 늦었어)", note: "재촉" },
        { en: "It's high time the council repaired this road.", ko: "시의회가 이 도로를 진작 고쳤어야 했다.", note: "강한 비판" },
        { en: "It's about time you called your mother.", ko: "엄마한테 전화 좀 드릴 때도 됐잖아.", note: "짜증 섞인 재촉" },
        { en: "It's time I started saving money.", ko: "이제 나도 돈을 모으기 시작해야겠다.", note: "자기 결심" },
        { en: "Perhaps it's time we looked for a new supplier.", ko: "어쩌면 새 공급업체를 찾아볼 때가 된 것 같습니다.", note: "부드러운 제안" },
      ],
      mistakes: [
        { wrong: "It's time you go home.", right: "It's time you went home.", why: "It's time + 주어 뒤에는 과거시제." },
        { wrong: "It's high time to you started.", right: "It's high time you started.", why: "주어 앞에 to를 넣지 않습니다." },
        { wrong: "It's time we will leave.", right: "It's time we left.", why: "미래형이 아니라 과거형을 씁니다." },
      ],
      comparison: {
        title: "It's time to vs It's time + 주어 + 과거",
        headers: ["It's time to + 원형", "It's time + 주어 + 과거"],
        rows: [
          { a: "It's time to eat. (식사 시간)", b: "It's time we ate. (늦었으니 먹자)" },
          { a: "It's time to start. (일정)", b: "It's high time you started. (비판)" },
          { a: "중립적", b: "늦었다는 판단, 재촉·비판" },
        ],
        summary: "일정 안내는 to부정사, '진작 했어야' 재촉은 주어 + 과거시제(high/about time으로 강조).",
      },
    },
    {
      id: "had-better",
      level: "B2",
      title: "had better vs should",
      titleKo: "had better와 should (강한 조언·경고 vs 일반 조언)",
      concept:
        "had better(축약 'd better)는 '~하는 게 좋을 것이다, 안 그러면 곤란한 일이 생긴다'는 강한 조언이나 경고입니다. 이름과 달리 과거가 아니라 지금이나 가까운 미래의 특정 상황에 씁니다. should는 일반적인 조언이나 의견으로, 결과에 대한 경고의 느낌이 약합니다.",
      structure: {
        formulas: [
          "주어 + had better + 동사원형 → ~하는 게 좋겠다 (안 하면 문제)",
          "주어 + had better not + 동사원형 → ~하지 않는 게 좋겠다",
          "주어 + should + 동사원형 → ~해야 한다 (일반 조언)",
          "…, or (else) + 결과 → 안 그러면 ~",
        ],
        parts: [
          { label: "'d better", ko: "had better의 축약, 대화에서 거의 항상 축약" },
          { label: "had better not", ko: "부정 (hadn't better ✗)" },
          { label: "should", ko: "일반적인 조언, 의견" },
          { label: "or", ko: "경고의 결과를 덧붙임" },
        ],
        wordOrder: "had better 뒤에는 to 없이 동사원형이 옵니다. 부정은 better 뒤에 not을 둡니다: 'You'd better not be late.' 의문문은 드물며 'Hadn't we better leave?'처럼 부정 의문문으로 씁니다. 형태는 had지만 과거의 뜻이 없다는 점을 꼭 기억하세요.",
      },
      explanation: [
        {
          heading: "had better는 특정 상황의 경고",
          body:
            "had better는 지금 이 상황에서 어떤 행동을 하지 않으면 나쁜 결과가 생긴다는 뜻을 담습니다. 'The film starts at eight. We'd better leave now.'라고 하면 지금 출발하지 않으면 영화에 늦는다는 의미가 들어 있습니다. 그래서 뒤에 or로 결과를 덧붙이는 경우가 많습니다: 'You'd better take a coat, or you'll get cold.' 반면 'People should exercise regularly.'처럼 일반적인 사실이나 원칙에 대한 조언에는 had better를 쓰지 않습니다. 'You had better exercise.'는 특정 상황(예: 의사가 경고하는 상황)에서만 자연스럽습니다. had better는 should보다 강하고 직접적이어서, 윗사람에게 쓰면 무례하게 들릴 수 있으니 주의해야 합니다.",
        },
        {
          heading: "형태: had지만 과거가 아니다",
          body:
            "had better는 형태가 과거처럼 보이지만 현재와 미래를 가리킵니다. 대화에서는 거의 항상 'd better로 줄여 말하며, 빠른 대화에서는 'd가 거의 들리지 않아 'You better go'처럼 들리기도 합니다(비격식 구어에서는 실제로 이렇게도 씁니다). 뒤에는 반드시 동사원형이 옵니다: 'You'd better go.'(○) / 'You'd better to go.'(✗) / 'You'd better going.'(✗). 부정형은 'had better not + 원형'이며 'hadn't better'나 'don't had better'는 틀립니다. 과거의 일에 대해 '했어야 했다'고 말하려면 had better가 아니라 should have + 과거분사를 써야 합니다.",
        },
        {
          heading: "should와 고르는 기준",
          body:
            "고민될 때는 '안 하면 구체적인 문제가 생기는가?'를 생각하세요. 생긴다면 had better, 단지 좋은 생각이라면 should입니다. 'You should try the new Thai restaurant.'(새 태국 식당 가 봐, 좋더라)는 추천이므로 should가 자연스럽고, 'You'd better book a table; it's always full.'(예약하는 게 좋을 거야, 항상 꽉 차)는 문제를 피하기 위한 경고이므로 had better가 자연스럽습니다. 자신에게 쓰면 '~해야겠다'는 결심이 됩니다: 'I'd better go. It's late.'(이만 가 봐야겠어, 늦었어). 이것은 대화를 끝내고 자리를 뜰 때 자주 쓰는 표현입니다.",
        },
      ],
      examples: [
        { en: "We'd better leave now, or we'll miss the train.", ko: "지금 출발하는 게 좋겠어. 안 그러면 기차를 놓칠 거야.", note: "경고 + 결과" },
        { en: "You'd better not tell Mum about this.", ko: "이거 엄마한테 말하지 않는 게 좋을 거야.", note: "부정" },
        { en: "I'd better go. It's getting late.", ko: "이만 가 봐야겠어. 늦었다.", note: "자기 결심" },
        { en: "You should read more English books.", ko: "영어책을 더 읽는 게 좋아.", note: "일반 조언 (should)" },
        { en: "You'd better check the address before you go.", ko: "가기 전에 주소를 확인하는 게 좋겠어.", note: "구체적 상황" },
        { en: "Hadn't we better call a taxi?", ko: "택시를 부르는 게 낫지 않을까?", note: "부정 의문문" },
      ],
      mistakes: [
        { wrong: "You'd better to hurry.", right: "You'd better hurry.", why: "had better + 동사원형." },
        { wrong: "You hadn't better go.", right: "You'd better not go.", why: "부정은 had better not." },
        { wrong: "You had better studied yesterday.", right: "You should have studied yesterday.", why: "had better는 과거의 일에 쓰지 않습니다." },
        { wrong: "People had better recycle.", right: "People should recycle.", why: "일반적인 조언에는 should." },
      ],
      comparison: {
        title: "had better vs should",
        headers: ["had better", "should"],
        rows: [
          { a: "특정 상황, 지금·곧", b: "일반적 조언, 의견" },
          { a: "안 하면 문제 (경고)", b: "하면 좋다 (추천)" },
          { a: "You'd better hurry, or you'll be late.", b: "You should get up earlier in general." },
          { a: "더 강하고 직접적", b: "더 부드러움" },
        ],
        summary: "구체적 위험이 있으면 had better + 원형(부정 had better not), 일반 조언은 should.",
      },
    },
  ],
  pron: [
    {
      id: "d-rather-better",
      level: "B2",
      title: "I'd rather and you'd better",
      titleKo: "'d rather / 'd better의 약한 'd",
      sounds: [
        { symbol: "/d/ → ∅", label: "자음 앞 'd는 거의 들리지 않음 (I'd rather)" },
        { symbol: "/ð/", label: "rather의 유성 th" },
        { symbol: "/ɑː/ (영) · /æ/ (미)", label: "rather의 모음" },
        { symbol: "/ɾ/", label: "미국식 better의 t 플랩 [베러]" },
      ],
      mouth:
        "I'd rather에서 'd는 혀끝을 윗잇몸에 잠깐 댔다가 터뜨리지 않고 바로 r 소리로 넘어가므로 거의 들리지 않습니다. rather의 th /ð/는 혀끝을 윗니와 아랫니 사이에 살짝 내밀고 성대를 울리며 '드'와 '즈' 사이의 소리를 냅니다. better의 tt는 영국식은 분명한 /t/ 또는 성문 폐쇄음, 미국식은 혀를 한 번 튕기는 플랩 /ɾ/로 [베러]처럼 들립니다.",
      voicing:
        "/ð/는 유성음이므로 반드시 성대를 울려야 합니다. 무성음 /θ/(think)로 발음하거나 /d/(radder)로 바꾸면 어색하게 들립니다. 'd의 /d/도 유성음이지만 뒤 자음에 흡수되어 짧은 멈춤처럼만 남습니다.",
      koreanDifficulty:
        "한국어 화자는 'd를 [드]로 크게 넣거나(아이드 래더), 반대로 원어민 발음에서 'd를 못 듣고 'I rather', 'You better'로 잘못 쓰는 경우가 많습니다. 또 rather의 th를 [ㄷ]으로 발음해 [래더]처럼 말합니다. 'd는 듣기에서 거의 사라지지만 쓰기에서는 반드시 넣어야 하며, 문법(would rather / had better)으로 보충해서 알아들어야 합니다.",
      stress:
        "rather와 better가 강세를 받습니다: 'I'd RAther STAY.' 'You'd BETter GO.' 대조할 때는 대상을 강조합니다: 'I'd rather YOU did it.' 부정 not도 강세를 받습니다: 'You'd better NOT.'",
      linking:
        "I'd_rather → [아이래더], we'd_better → [위베러], you'd_rather_not → [유래더낫], I'd_rather_you_didn't → [아이래더유디든트]처럼 이어서 말합니다.",
      intonation:
        "선호를 말할 때는 평서문 억양으로 끝을 내립니다(I'd rather walk ↘). 공손한 거절 'I'd rather you didn't' 뒤에는 'actually'를 붙이고 끝을 살짝 올려 부드럽게 합니다(I'd rather you didn't, actually ↘↗). 경고 'You'd better …'는 높은 곳에서 확실히 내립니다.",
      examples: [
        { word: "I'd rather", ipa: "/aɪd ˈrɑːðə/", ko: "차라리 ~하겠다" },
        { word: "I'd rather not.", ipa: "/aɪd ˈrɑːðə ˈnɒt/", ko: "안 할래." },
        { word: "We'd rather wait.", ipa: "/wiːd ˈrɑːðə ˈweɪt/", ko: "우리는 기다릴게." },
        { word: "I'd rather you didn't.", ipa: "/aɪd ˈrɑːðə ju ˈdɪdnt/", ko: "안 그랬으면 좋겠어." },
        { word: "You'd better go.", ipa: "/juːd ˈbetə ˈɡəʊ/", ko: "가는 게 좋겠어." },
        { word: "We'd better hurry.", ipa: "/wiːd ˈbetə ˈhʌri/", ko: "서두르는 게 좋겠어." },
        { word: "You'd better not.", ipa: "/juːd ˈbetə ˈnɒt/", ko: "안 하는 게 좋을 거야." },
        { word: "I'd better go.", ipa: "/aɪd ˈbetə ˈɡəʊ/", ko: "이만 가 봐야겠어." },
        { word: "rather", ipa: "/ˈrɑːðə/", ko: "차라리, 꽤" },
        { word: "better (US)", ipa: "/ˈbeɾər/", ko: "더 나은 (미국식 플랩)" },
        { word: "It's time we left.", ipa: "/ɪts ˈtaɪm wi ˈleft/", ko: "이제 떠날 때야." },
      ],
    },
  ],
  vocab: [
    {
      id: "minimalism", word: "minimalism", ko: "미니멀리즘, 최소주의", ipa: "/ˈmɪnɪməlɪzəm/", pos: "noun", level: "B2",
      examples: [
        { en: "Minimalism encourages people to own only what they need.", ko: "미니멀리즘은 필요한 것만 소유하도록 권한다." },
        { en: "The room is decorated in a style of extreme minimalism.", ko: "그 방은 극단적인 미니멀리즘 스타일로 꾸며져 있다." },
      ],
      synonyms: ["simplicity", "simple living"], antonyms: ["consumerism", "materialism"], collocations: ["a minimalist lifestyle", "minimalist design", "practise minimalism"],
      mistake: "사람·형용사는 minimalist.",
      usage: "적게 소유하고 단순하게 사는 생활 방식, 또는 단순함을 강조하는 예술·디자인.",
    },
    {
      id: "sustainable", word: "sustainable", ko: "지속 가능한", ipa: "/səˈsteɪnəbl/", pos: "adjective", level: "B2",
      examples: [
        { en: "We need more sustainable ways of producing energy.", ko: "우리는 더 지속 가능한 에너지 생산 방법이 필요하다." },
        { en: "Is this level of growth sustainable?", ko: "이 정도의 성장이 계속될 수 있을까?" },
      ],
      synonyms: ["eco-friendly", "renewable"], antonyms: ["unsustainable", "wasteful"], collocations: ["sustainable development", "sustainable fashion", "environmentally sustainable"],
      mistake: "명사 sustainability. 강세는 STAIN.",
      usage: "환경을 해치지 않고 오래 유지할 수 있는.",
    },
    {
      id: "frugal", word: "frugal", ko: "검소한, 절약하는", ipa: "/ˈfruːɡl/", pos: "adjective", level: "B2",
      examples: [
        { en: "They live a frugal life and save most of their income.", ko: "그들은 검소하게 살며 수입의 대부분을 저축한다." },
        { en: "We had a frugal meal of rice and soup.", ko: "우리는 밥과 국으로 소박한 식사를 했다." },
      ],
      synonyms: ["thrifty", "economical", "careful with money"], antonyms: ["extravagant", "wasteful"], collocations: ["a frugal lifestyle", "live frugally", "a frugal meal"],
      mistake: "mean / stingy(인색한)와 달리 긍정적.",
      usage: "돈과 자원을 아껴 쓰는 사람·생활.",
    },
    {
      id: "declutter", word: "declutter", ko: "(잡동사니를) 정리하다", ipa: "/ˌdiːˈklʌtə/", pos: "verb", level: "B2",
      examples: [
        { en: "Decluttering your desk can help you concentrate.", ko: "책상을 정리하면 집중하는 데 도움이 된다." },
        { en: "We decluttered the whole house before moving.", ko: "우리는 이사 전에 집 전체를 정리했다." },
      ],
      synonyms: ["tidy up", "clear out"], antonyms: ["clutter"], collocations: ["declutter your home", "declutter your mind"],
      mistake: "clutter = 잡동사니 (불가산).",
      usage: "필요 없는 물건을 치워 공간을 깔끔하게 하는 것.",
    },
    {
      id: "work-life-balance", word: "work-life balance", ko: "일과 삶의 균형, 워라밸", ipa: "/ˌwɜːk ˈlaɪf ˌbæləns/", pos: "noun", level: "B2",
      examples: [
        { en: "Flexible hours can improve your work-life balance.", ko: "유연 근무는 일과 삶의 균형을 개선할 수 있다." },
        { en: "Young workers care a lot about work-life balance.", ko: "젊은 직장인들은 워라밸을 매우 중요하게 생각한다." },
      ],
      synonyms: [], antonyms: ["burnout"], collocations: ["a healthy work-life balance", "improve your work-life balance"],
      mistake: "어순 work-life (life-work ✗).",
      usage: "일하는 시간과 개인 생활 시간 사이의 균형.",
    },
    {
      id: "downsize", word: "downsize", ko: "(규모를) 줄이다, 감원하다", ipa: "/ˈdaʊnsaɪz/", pos: "verb", level: "B2",
      examples: [
        { en: "After retiring, they downsized to a small apartment.", ko: "은퇴 후 그들은 작은 아파트로 옮겼다." },
        { en: "The company downsized and 200 people lost their jobs.", ko: "그 회사는 감원을 했고 200명이 일자리를 잃었다." },
      ],
      synonyms: ["cut back", "scale down"], antonyms: ["expand", "upsize"], collocations: ["downsize to", "corporate downsizing"],
      mistake: "downsize to + 더 작은 곳.",
      usage: "집을 더 작은 곳으로 옮기거나 회사가 인원을 줄이는 것.",
    },
    {
      id: "splurge", word: "splurge", ko: "(맘먹고) 돈을 펑펑 쓰다; 사치", ipa: "/splɜːdʒ/", pos: "verb / noun", level: "B2",
      examples: [
        { en: "We splurged on a five-star hotel for our anniversary.", ko: "우리는 기념일에 5성급 호텔에 큰돈을 썼다." },
        { en: "A new phone was my one big splurge this year.", ko: "새 휴대폰이 올해 나의 유일한 큰 사치였다." },
      ],
      synonyms: ["treat yourself", "spend lavishly"], antonyms: ["save", "economise"], collocations: ["splurge on", "a shopping splurge"],
      mistake: "splurge on + 물건 (splurge for ✗).",
      usage: "평소보다 많은 돈을 즐거운 일에 쓰는 것. 비격식.", register: "비격식",
    },
    {
      id: "impulse-buy", word: "impulse buy", ko: "충동구매", ipa: "/ˈɪmpʌls baɪ/", pos: "noun", level: "B2",
      examples: [
        { en: "Sweets near the checkout encourage impulse buys.", ko: "계산대 옆의 사탕은 충동구매를 부추긴다." },
        { en: "This lamp was an impulse buy, but I love it.", ko: "이 램프는 충동구매였지만 마음에 들어." },
      ],
      synonyms: ["impulse purchase"], antonyms: ["planned purchase"], collocations: ["an impulse buy", "buy on impulse", "impulse buying"],
      mistake: "an impulse buy (impulsive buy보다 일반적).",
      usage: "미리 계획하지 않고 순간적으로 산 물건.",
    },
    {
      id: "bargain", word: "bargain", ko: "싸게 산 물건; 흥정하다", ipa: "/ˈbɑːɡɪn/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "This coat was a bargain at half price.", ko: "이 코트는 반값이라 아주 싸게 샀다." },
        { en: "You can bargain with the sellers at the market.", ko: "그 시장에서는 상인과 흥정할 수 있다." },
      ],
      synonyms: ["good deal", "steal (informal)", "haggle"], antonyms: ["rip-off"], collocations: ["a real bargain", "bargain hunting", "bargain with sb", "a bargain price"],
      mistake: "발음 /ˈbɑːɡɪn/ (바게인 ✗).",
      usage: "가치에 비해 싸게 산 물건, 또는 가격을 흥정하는 것.",
    },
    {
      id: "materialistic", word: "materialistic", ko: "물질주의적인", ipa: "/məˌtɪəriəˈlɪstɪk/", pos: "adjective", level: "B2",
      examples: [
        { en: "Some critics say modern society is too materialistic.", ko: "일부 비평가들은 현대 사회가 너무 물질주의적이라고 말한다." },
        { en: "He's not materialistic; he cares more about experiences.", ko: "그는 물질주의적이지 않다. 경험을 더 중시한다." },
      ],
      synonyms: ["consumerist", "acquisitive"], antonyms: ["spiritual", "unmaterialistic"], collocations: ["a materialistic society", "materialistic values"],
      mistake: "형용사 materialistic, 명사 materialism.",
      usage: "돈과 물건을 지나치게 중시하는. 부정적 뉘앙스.",
    },
    {
      id: "subscription", word: "subscription", ko: "구독, 정기 결제", ipa: "/səbˈskrɪpʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "I forgot to cancel my free trial, and now I'm paying for a subscription.", ko: "무료 체험을 해지하는 걸 잊어서 지금 구독료를 내고 있다." },
        { en: "The magazine costs £30 for an annual subscription.", ko: "그 잡지는 연간 구독료가 30파운드다." },
      ],
      synonyms: ["membership"], antonyms: [], collocations: ["cancel a subscription", "renew a subscription", "a monthly subscription", "a subscription service"],
      mistake: "동사 subscribe to.",
      usage: "서비스·잡지 등을 정기적으로 돈을 내고 이용하는 것.",
    },
    {
      id: "brand-loyalty", word: "brand loyalty", ko: "브랜드 충성도", ipa: "/ˌbrænd ˈlɔɪəlti/", pos: "noun", level: "B2",
      examples: [
        { en: "Apple is famous for its customers' brand loyalty.", ko: "애플은 고객의 브랜드 충성도로 유명하다." },
        { en: "Brand loyalty is weaker among younger shoppers.", ko: "젊은 소비자들 사이에서는 브랜드 충성도가 약하다." },
      ],
      synonyms: ["customer loyalty"], antonyms: ["brand switching"], collocations: ["build brand loyalty", "strong brand loyalty"],
      mistake: "loyalty /ˈlɔɪəlti/ 철자 주의.",
      usage: "소비자가 같은 브랜드를 계속 사는 경향.",
    },
  ],
};
