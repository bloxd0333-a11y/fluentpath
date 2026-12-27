import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u10";

const FAKE =
  "Why false stories travel fast\nIn 2018, three researchers at the Massachusetts Institute of Technology (MIT) published one of the largest studies of how news spreads online. They looked at around 126,000 stories that had been shared on Twitter between 2006 and 2017, and compared stories that fact-checking organisations had found to be true with those they had found to be false. Their findings were striking: false stories were about 70% more likely to be retweeted than true ones, and true stories took around six times as long as false ones to reach 1,500 people.\nWhy does this happen? The researchers suggested that false stories tend to be more surprising, and surprising news makes people want to share it. Interestingly, they found that automated accounts, or 'bots', spread true and false stories at roughly the same rate. In other words, it was humans, not robots, who were mainly responsible for spreading falsehoods.\nSo what can ordinary readers do? Researchers at Stanford University who studied professional fact-checkers noticed that, instead of reading a suspicious website from top to bottom, the experts quickly left it and opened new tabs to find out what other sources said about it. This technique, known as 'lateral reading', is now taught in many schools. Before sharing a story, it is worth asking three simple questions: Who is behind this information? What is the evidence? What do other sources say?";

export const b2Unit10: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Journalism", titleKo: "저널리즘 어휘",
    objective: "뉴스와 언론에 대해 말할 때 쓰는 단어(headline, coverage, bias, breaking news, tabloid, correspondent)를 익힙니다.",
    vocabIds: ["headline", "coverage", "bias", "breaking-news", "tabloid", "correspondent"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:headline"], prompt: "The scandal ___ all over the world.",
        options: [
          { text: "made headlines", why: "정답. 크게 보도되다." },
          { text: "made a coverage", why: "coverage는 불가산이며 make와 쓰지 않습니다." },
          { text: "did headlines", why: "make headlines가 맞습니다." },
        ],
        answer: 0,
        feedback: fb("make headlines = 크게 보도되다.", "The scandal made headlines all over the world.", "hit the headlines도 가능.", "The story hit the headlines.", "그 이야기가 헤드라인을 장식했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:coverage"], sentence: "The final will have live ___ on Channel 2.",
        answers: ["coverage"], traps: { cover: "명사 coverage가 필요합니다.", covering: "live coverage = 생중계." },
        feedback: fb("live coverage = 생중계.", "The final will have live coverage on Channel 2.", "불가산.", "Media coverage was huge.", "언론 보도가 엄청났다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:bias"], sentence: "Many viewers complained that the report was ___ against young people.",
        answers: ["biased", "unfair"], traps: { bias: "be동사 뒤에는 형용사 biased.", biasing: "형용사 biased가 필요합니다." },
        feedback: fb("biased against = ~에 불리하게 편향된.", "The report was biased against young people.", "명사 bias / 형용사 biased.", "It's a very biased article.", "아주 편향된 기사다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:breaking-news"], sentence: "I've just heard a breaking news about the election.",
        answers: ["I've just heard some breaking news about the election", "I have just heard some breaking news about the election", "I've just heard breaking news about the election", "I've just heard a piece of breaking news about the election"],
        feedback: fb("news = 불가산 (a news ✗).", "I've just heard some breaking news about the election.", "a piece of news.", "Have you heard the news?", "그 소식 들었어?"),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:tabloid"], prompt: "Which headline sounds most like a TABLOID?",
        options: [
          { text: "Central bank holds interest rates at 3%", why: "차분한 사실 전달이라 정론지(broadsheet) 제목입니다. 타블로이드는 SHOCK처럼 자극적인 단어와 느낌표를 씁니다." },
          { text: "STAR'S SECRET LOVE SHOCK!", why: "정답. 자극적인 연예 가십." },
          { text: "Report examines rural school funding", why: "examines처럼 중립적인 동사를 쓴 정론지 제목입니다. 타블로이드는 자극적인 단어를 씁니다." },
        ],
        answer: 1,
        feedback: fb("tabloid = 자극적인 대중지.", "STAR'S SECRET LOVE SHOCK!", "broadsheet = 정론지.", "The tabloids loved the story.", "타블로이드 신문들이 그 이야기를 좋아했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:correspondent"], ko: "우리 아시아 특파원이 도쿄에서 전해 드립니다.",
        words: ["Our", "Asia", "correspondent", "reports", "from", "Tokyo"], answers: ["Our Asia correspondent reports from Tokyo"],
        feedback: fb("correspondent = 특파원.", "Our Asia correspondent reports from Tokyo.", "foreign correspondent.", "She's a war correspondent.", "그녀는 종군 기자다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:bias", "vocab:coverage"], source: "좋은 기자는 보도에서 편향을 피하려고 노력한다.",
        answers: ["Good journalists try to avoid bias in their coverage", "Good journalists try to avoid bias in their reporting", "A good journalist tries to avoid bias in their coverage", "A good journalist tries to avoid bias in their reporting", "Good reporters try to avoid bias in their coverage", "Good reporters try to avoid bias in their reporting", "Good journalists try to avoid being biased in their coverage", "Good journalists try to avoid being biased in their reporting", "Good journalists try not to be biased in their reporting", "Good journalists try to avoid bias in their reports"],
        feedback: fb("avoid bias in + 명사.", "Good journalists try to avoid bias in their coverage.", "bias = 불가산.", "The coverage was fair.", "보도는 공정했다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Headline grammar", titleKo: "헤드라인 문법",
    objective: "헤드라인의 시제 규칙(현재시제 = 이미 일어난 일, to + 원형 = 예정, 과거분사 = 수동)과 생략된 단어를 이해하고, 헤드라인을 완전한 문장으로 바꿉니다.",
    grammarTopicId: "headline-grammar",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:headline-grammar"], prompt: "Headline: 'MINISTER RESIGNS'. What does it mean?",
        options: [
          { text: "The minister has just resigned.", why: "정답. 현재시제 = 방금 일어난 일." },
          { text: "The minister resigns every year.", why: "헤드라인의 현재시제는 습관이 아닙니다." },
          { text: "The minister is going to resign next year.", why: "미래는 to + 원형(to resign)으로 씁니다." },
        ],
        answer: 0,
        feedback: fb("헤드라인 현재시제 = has + p.p.", "Minister resigns = The minister has resigned.", "사건을 생생하게.", "Storm hits coast.", "폭풍이 해안을 강타했다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:headline-grammar"], sentence: "Headline: 'Mayor ___ open new bridge' (= The mayor is going to open a new bridge.)",
        answers: ["to"], traps: { will: "헤드라인은 will 대신 to + 원형.", "is": "be동사는 생략합니다." },
        feedback: fb("to + 원형 = 예정된 미래.", "Mayor to open new bridge", "is going to / will의 의미.", "Firm to axe 200 jobs.", "회사, 일자리 200개 감축 예정."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:headline-grammar"], prompt: "Headline: 'TWO INJURED IN MOTORWAY CRASH'. Which is correct?",
        options: [
          { text: "Two people were injured in a crash on the motorway.", why: "정답. 과거분사 단독 = 수동태." },
          { text: "Two people injured someone on the motorway.", why: "능동 과거로 잘못 읽은 것입니다." },
          { text: "Two people will be injured.", why: "제목의 과거분사 INJURED는 were injured를 줄인 것입니다. 미래라면 TO BE INJURED처럼 to를 씁니다." },
        ],
        answer: 0,
        feedback: fb("과거분사만 = 수동.", "Two injured = Two people were injured.", "be동사 생략.", "Three arrested after protest.", "시위 후 3명 체포."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:headline-grammar"], instruction: "Rewrite the headline as a full sentence (use 'is going to' and 'the company').", source: "Firm to axe 200 jobs",
        answers: ["The company is going to cut 200 jobs", "The company is going to axe 200 jobs", "The company is going to cut two hundred jobs", "The company is going to get rid of 200 jobs"],
        feedback: fb("to + 원형 → is going to.", "Firm to axe 200 jobs = The company is going to cut 200 jobs.", "axe = 없애다.", "Council to close library.", "시의회, 도서관 폐쇄 예정."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:headline-grammar"], prompt: "In headlines, 'probe' usually means ___.",
        options: [
          { text: "an investigation", why: "정답." },
          { text: "a celebration", why: "축하와는 관계가 없습니다. probe는 '파헤치다'에서 온 말로 제목에서는 조사, 수사입니다." },
          { text: "a short trip", why: "여행과는 관계가 없습니다. probe는 '파헤치다'에서 온 말로 제목에서는 조사, 수사입니다." },
        ],
        answer: 0,
        feedback: fb("probe = 조사.", "Police launch probe into data leak.", "bid = 시도, vow = 맹세.", "PM vows to cut taxes.", "총리, 세금 인하 공약."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:headline-grammar"], ko: "(헤드라인) 경찰, 데이터 유출 조사 착수",
        words: ["Police", "launch", "probe", "into", "data", "leak"], answers: ["Police launch probe into data leak"],
        feedback: fb("현재시제 + 짧은 명사.", "Police launch probe into data leak", "관사 생략.", "Firm faces probe.", "회사, 조사 직면."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "en-ko", tags: ["grammar:headline-grammar"], source: "City bid to host Games fails",
        answers: ["도시의 경기 대회 유치 시도가 실패했다", "도시의 대회 유치 시도 실패", "그 도시의 경기 대회 유치 시도가 실패했다", "도시의 올림픽 유치 시도가 실패했다", "도시의 경기 대회 유치 노력이 실패했다", "도시가 경기 대회를 유치하려던 시도가 실패했다"],
        feedback: fb("City bid to host Games = 도시의 대회 유치 시도.", "The city's bid to host the Games has failed.", "명사 덩어리는 뒤에서부터.", "Bid fails.", "시도 실패."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
    title: "Pronunciation: news-reader intonation", titleKo: "발음: 앵커 억양",
    objective: "뉴스 문장을 정보 덩어리로 끊어 읽고, 새 정보(숫자·이름·사건)에 강세를 두며, 사실 문장의 끝을 확실하게 내립니다.",
    pronunciationId: "newsreader-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:newsreader-intonation"], prompt: "Where should a news reader pause? 'Police in Busan have arrested two men after a robbery.'",
        options: [
          { text: "Police in Busan | have arrested two men | after a robbery.", why: "정답. 정보 덩어리마다 끊습니다." },
          { text: "Police in | Busan have | arrested two | men after a robbery.", why: "의미 단위를 깨뜨립니다." },
          { text: "No pauses at all.", why: "긴 뉴스 문장은 덩어리로 나눕니다." },
        ],
        answer: 0,
        feedback: fb("누가 | 무엇을 | 언제·왜.", "Police in BUsan | have arRESTed two MEN | after a ROBbery ↘", "덩어리마다 강세 하나.", "A fire broke out | in a factory | last night.", "어젯밤 공장에서 불이 났다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:newsreader-intonation"], prompt: "'A fire broke out in a factory. The factory was empty at the time.' Which word in the second sentence is stressed most?",
        options: [
          { text: "EMPty", why: "정답. 새 정보입니다." },
          { text: "FACtory", why: "이미 나온 정보라 약해집니다." },
          { text: "the", why: "기능어는 약하게 읽습니다." },
        ],
        answer: 0,
        feedback: fb("새 정보에 강세, 이미 나온 정보는 약하게.", "The factory was EMPty at the time ↘", "정보 흐름.", "Sales ROSE in Seoul but FELL in Busan.", "서울에서는 매출이 올랐지만 부산에서는 떨어졌다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:newsreader-intonation", "listening"],
        audio: "Prices rose by fifteen per cent last year.", options: ["Prices rose by fifteen per cent last year.", "Prices rose by fifty per cent last year."], answers: ["Prices rose by fifteen per cent last year."],
        feedback: fb("fifTEEN vs FIFty.", "prices ROSE by fifTEEN per CENT last YEAR ↘", "-teen은 뒤에 강세, 길게.", "fifteen / fifty", "15 / 50"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:newsreader-intonation", "listening"],
        audio: "According to officials, the road will reopen on Monday.",
        answers: ["According to officials, the road will reopen on Monday.", "According to officials, the road will reopen on Monday", "According to officials the road will reopen on Monday"],
        feedback: fb("according to [어코딩 투].", "according to oFFIcials ↗ | the road will reOPen on MONday ↘", "출처 덩어리 뒤에 쉼.", "According to the police, …", "경찰에 따르면 …"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:newsreader-intonation", "speaking"],
        target: "Good evening. Police in Busan have arrested two men after a robbery at a jewellery shop.",
        feedback: fb("덩어리 | 강세 | ↘.", "good EVEning ↘ | police in BUsan | have arRESTed two MEN | after a ROBbery | at a JEWellery shop ↘", "끝은 확실하게 내림.", "Here is the news.", "뉴스입니다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:newsreader-intonation", "speaking"],
        target: "Heavy snow is expected in Seoul, Busan and Daegu tomorrow.",
        feedback: fb("목록: ↗, ↗ and ↘.", "HEAvy SNOW is exPECted in SeOUL ↗ | BUsan ↗ | and DAEgu ↘ toMORrow", "마지막 항목에서 내림.", "red, green and blue", "빨강, 초록, 파랑"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
    title: "Discuss a news story", titleKo: "말하기: 뉴스 이야기하기",
    objective: "친구와 최근 뉴스에 대해 이야기하면서 출처를 밝히고(according to, reported), 출처의 신뢰성을 평가하고, 이야기가 퍼진 이유와 사실 확인 방법을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:news-reporting-verbs"],
        target: "According to the article, the company has denied all the claims.",
        feedback: fb("출처 + 보도 동사.", "acCORDing to the ARticle ↗ | the COMpany has deNIED all the CLAIMS ↘", "denied에 강세.", "The report claims that …", "보고서는 …라고 주장한다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:news-reporting-verbs"],
        target: "Friend: Have you read or heard anything interesting in the news this week?", promptKo: "최근 뉴스 하나를 소개하세요. according to나 보도 동사(reported, claimed, announced, revealed …)를 쓰세요. (실제 뉴스가 아니어도 됩니다. 연습입니다.)",
        requirements: [
          { pattern: "\\b(according to|reported|reports|claimed|claims|announced|announces|revealed|reveals|confirmed|confirms|denied|denies|warned|warns)\\b", label: "출처 / 보도 동사" },
        ],
        feedback: fb("무엇이 + 누가 그렇게 말했나.", "Yes, I read that a local café has started giving free coffee to people who bring their own cups. According to the article, the owner wants to reduce plastic waste.", "출처를 밝히면 신뢰도가 올라갑니다.", "I heard on the radio that …", "라디오에서 …라고 들었어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:bias"],
        target: "Friend: Where did you see it? Do you think that source is reliable?", promptKo: "출처를 말하고 그것을 믿을 만한지(reliable / biased / trust) 이유(because …)와 함께 말하세요.",
        requirements: [
          { pattern: "\\b(reliable|unreliable|trust|trustworthy|biased|bias|accurate)\\b", label: "신뢰성 표현" },
          { pattern: "\\b(because|since|as|so)\\b", label: "이유" },
        ],
        feedback: fb("출처 + 평가 + 이유.", "I saw it on a national news website. I think it's fairly reliable because they usually quote their sources, but every paper is a bit biased.", "fairly / usually로 조절.", "I'm not sure it's reliable.", "그게 믿을 만한지 잘 모르겠어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:go-viral"],
        target: "Friend: Everyone was sharing it online. Why do you think it went viral?", promptKo: "이야기가 퍼진 이유를 추측해 말하세요. viral / shared / spread 중 하나와 because / probably를 쓰세요.",
        requirements: [
          { pattern: "\\b(viral|shared|sharing|share|spread|spreading)\\b", label: "viral / shared / spread" },
          { pattern: "\\b(because|since|probably|maybe|perhaps|i think|i guess)\\b", label: "이유·추측" },
        ],
        feedback: fb("추측 + 이유.", "I think it went viral because it was surprising and a bit funny. People probably shared it because it made them feel good.", "probably로 추측.", "It spread because it was shocking.", "충격적이어서 퍼졌다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:misinformation"],
        target: "Friend: Lots of stories online turn out to be false. How would you check if this one is true?", promptKo: "사실 확인 방법을 말하세요. check / compare / search 같은 동사와 other sources / official website 같은 표현을 쓰세요.",
        requirements: [
          { pattern: "\\b(check|checking|compare|comparing|search|searching|look|looking|find|read|verify)\\b", label: "확인 동사" },
          { pattern: "\\b(other|another|different|official|original|reliable|several|more) (sources?|websites?|sites?|news|papers?|newspapers?|reports?|articles?)\\b", label: "다른 출처" },
        ],
        feedback: fb("방법을 구체적으로.", "I'd check whether other sources were reporting the same story, and I'd look for the original source, like an official website.", "would로 가정.", "I'd search for the original report.", "원래 보도를 찾아볼 거야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Social media", titleKo: "소셜 미디어 어휘",
    objective: "소셜 미디어와 정보 확산을 말하는 표현(go viral, follower, influencer, algorithm, misinformation, echo chamber)을 익힙니다.",
    vocabIds: ["go-viral", "follower", "influencer", "algorithm", "misinformation", "echo-chamber"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:go-viral"], prompt: "The video of the dancing grandmother ___ and was watched by millions.",
        options: [
          { text: "went viral", why: "정답." },
          { text: "became a virus", why: "virus는 바이러스 자체입니다." },
          { text: "went follower", why: "go follower라는 말은 없습니다. 온라인에서 빠르게 퍼지는 것은 go viral입니다." },
        ],
        answer: 0,
        feedback: fb("go viral = 급속히 퍼지다.", "The video went viral.", "a viral video.", "The post went viral overnight.", "그 게시물은 하룻밤 사이에 퍼졌다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:follower"], sentence: "She has more than a million ___ on her cooking channel.",
        answers: ["followers", "subscribers", "fans"], traps: { follower: "a million + 복수형.", following: "사람 수를 셀 때는 followers." },
        feedback: fb("followers (복수).", "She has more than a million followers.", "gain / lose followers.", "He lost a lot of followers.", "그는 팔로워를 많이 잃었다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:algorithm"], sentence: "The app uses an ___ to decide which posts you see first.",
        answers: ["algorithm"], traps: { algorism: "철자 algorithm.", algorhythm: "철자 algorithm (rhythm ✗)." },
        feedback: fb("algorithm.", "The app uses an algorithm.", "an + 모음 발음.", "The algorithm recommends videos.", "알고리즘이 영상을 추천한다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:misinformation"], sentence: "Some websites spread a lot of misinformations.",
        answers: ["Some websites spread a lot of misinformation", "Some websites spread lots of misinformation", "Some websites spread a lot of false information"],
        feedback: fb("misinformation = 불가산.", "Some websites spread a lot of misinformation.", "a piece of misinformation.", "That's a piece of misinformation.", "그건 잘못된 정보야."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:echo-chamber"], prompt: "Which situation describes an 'echo chamber'?",
        options: [
          { text: "You only see posts from people who share your opinions.", why: "정답." },
          { text: "You read news from many different sources.", why: "다양한 곳에서 읽으면 echo chamber의 반대입니다. 같은 의견만 메아리처럼 되돌아오는 상태를 말합니다." },
          { text: "Your phone's speaker is very loud.", why: "문자 그대로의 뜻이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("echo chamber = 같은 의견만 되풀이되는 환경.", "If you only follow people who agree with you, you end up in an echo chamber.", "filter bubble과 비슷.", "Break out of your echo chamber.", "에코 체임버에서 벗어나라."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:influencer"], ko: "많은 브랜드가 인플루언서에게 돈을 주고 제품을 홍보하게 한다.",
        words: ["Many", "brands", "pay", "influencers", "to", "promote", "their", "products"], answers: ["Many brands pay influencers to promote their products"],
        feedback: fb("pay + 사람 + to부정사.", "Many brands pay influencers to promote their products.", "influencer 강세 IN.", "She's a beauty influencer.", "그녀는 뷰티 인플루언서다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:algorithm", "vocab:echo-chamber"], source: "알고리즘은 우리를 에코 체임버에 가둘 수 있다.",
        answers: ["Algorithms can trap us in an echo chamber", "Algorithms can keep us in an echo chamber", "Algorithms can trap us in echo chambers", "Algorithms can put us in an echo chamber", "The algorithm can trap us in an echo chamber", "Algorithms can lock us in an echo chamber", "An algorithm can trap us in an echo chamber", "Algorithms can keep us in echo chambers"],
        feedback: fb("trap A in B = A를 B에 가두다.", "Algorithms can trap us in an echo chamber.", "일반적 사실 → 복수 Algorithms.", "We're stuck in a filter bubble.", "우리는 필터 버블에 갇혀 있다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Reporting verbs in news", titleKo: "뉴스의 보도 동사",
    objective: "claim, deny, admit, confirm, reveal, urge, warn의 뉘앙스와 뒤에 오는 형태(that절, -ing, 목적어 + to부정사)를 구별하고 according to를 바르게 씁니다.",
    grammarTopicId: "news-reporting-verbs",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:news-reporting-verbs"], prompt: "The journalist isn't sure the statement is true. Which verb shows this?",
        options: [
          { text: "The company claimed that the product was safe.", why: "정답. claim = 확인되지 않은 주장." },
          { text: "The company confirmed that the product was safe.", why: "confirm은 사실로 확인되었다는 뜻입니다." },
          { text: "The company revealed that the product was safe.", why: "reveal은 새로 밝혀진 사실입니다." },
        ],
        answer: 0,
        feedback: fb("claim = 거리를 두는 동사.", "The company claimed that the product was safe.", "alleged도 비슷.", "He claims to be innocent.", "그는 결백하다고 주장한다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:news-reporting-verbs"], sentence: "The minister denied ___ (know) about the payments.",
        answers: ["knowing", "having known"], traps: { "to know": "deny + -ing.", know: "deny 뒤에는 -ing." },
        feedback: fb("deny + -ing.", "The minister denied knowing about the payments.", "admit도 + -ing.", "She admitted making a mistake.", "그녀는 실수했다는 것을 인정했다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:news-reporting-verbs"], sentence: "Police urged that drivers to stay at home.",
        answers: ["Police urged drivers to stay at home", "Police urged drivers to stay home", "The police urged drivers to stay at home"],
        feedback: fb("urge + 목적어 + to부정사.", "Police urged drivers to stay at home.", "warn / advise도 같음.", "Doctors warned people not to go out.", "의사들은 사람들에게 외출하지 말라고 경고했다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:news-reporting-verbs"], prompt: "Which sentence is correct?",
        options: [
          { text: "According to me, the plan is unfair.", why: "according to 뒤에 me는 쓰지 않습니다." },
          { text: "According to the police, the road was closed.", why: "정답." },
          { text: "According to the police, they said the road was closed.", why: "according to와 said를 겹쳐 씁니다." },
        ],
        answer: 1,
        feedback: fb("according to + 다른 출처.", "According to the police, the road was closed.", "자기 의견은 In my opinion.", "In my opinion, it's unfair.", "내 생각에는 불공평하다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:news-reporting-verbs"], instruction: "Report it using 'warned' + object + 'not to'.", source: "Police to drivers: 'Don't use the motorway.'",
        answers: ["Police warned drivers not to use the motorway", "The police warned drivers not to use the motorway"],
        feedback: fb("warn + 목적어 + not to.", "Police warned drivers not to use the motorway.", "부정은 to 앞에 not.", "They warned us not to swim.", "그들은 우리에게 수영하지 말라고 경고했다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:news-reporting-verbs"], ko: "보고서는 수천 개의 파일이 분실되었다는 사실을 밝혔다.",
        words: ["The", "report", "revealed", "that", "thousands", "of", "files", "had", "been", "lost"], answers: ["The report revealed that thousands of files had been lost"],
        feedback: fb("reveal + that절, 시제 후퇴.", "The report revealed that thousands of files had been lost.", "had been + p.p. (과거완료 수동).", "It was revealed that …", "…라는 사실이 밝혀졌다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:news-reporting-verbs"], source: "대변인은 CEO가 다음 달에 물러날 것이라고 확인했다.",
        answers: ["A spokesperson confirmed that the CEO would step down next month", "The spokesperson confirmed that the CEO would step down next month", "A spokesperson confirmed the CEO would step down next month", "The spokesperson confirmed the CEO would step down next month", "A spokesperson confirmed that the CEO would resign next month", "The spokesperson confirmed that the CEO would resign next month", "A spokesperson confirmed that the CEO would leave next month", "The spokesperson confirmed that the CEO will step down next month", "A spokesperson confirmed that the CEO will step down next month"],
        feedback: fb("confirm + that절, will → would.", "A spokesperson confirmed that the CEO would step down next month.", "step down = 물러나다.", "She confirmed the news.", "그녀는 그 소식을 확인했다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: fake news", titleKo: "읽기: 가짜 뉴스",
    objective: "거짓 뉴스가 왜 빠르게 퍼지는지에 관한 실제 연구(2018년 MIT 연구, 스탠퍼드의 '수평적 읽기')를 소개하는 글을 읽고, 보도 동사와 수치 정보를 정확하게 이해합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: FAKE, question: "What did the MIT researchers study?",
        options: [
          { text: "How true and false stories spread on Twitter", why: "정답." },
          { text: "How newspapers choose their headlines", why: "신문 제목 이야기는 없습니다. how news spreads online과 Twitter가 연구 대상입니다." },
          { text: "How schools teach history", why: "학교는 마지막에 lateral reading을 가르친다는 내용에서 나옵니다. MIT 연구의 주제가 아닙니다." },
        ],
        answer: 0,
        feedback: fb("첫 문단의 주제.", "They looked at around 126,000 stories that had been shared on Twitter.", "compare A with B.", "The study looked at 2,000 people.", "그 연구는 2,000명을 조사했다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: FAKE, question: "According to the study, which statement is TRUE?",
        options: [
          { text: "False stories were about 70% more likely to be retweeted than true ones.", why: "정답." },
          { text: "True stories reached 1,500 people six times faster.", why: "반대입니다. 거짓 이야기가 더 빨랐습니다." },
          { text: "Most false stories were spread by bots.", why: "주로 사람이 퍼뜨렸다고 합니다." },
        ],
        answer: 0,
        feedback: fb("수치를 정확히 읽기.", "false stories were about 70% more likely to be retweeted than true ones", "more likely to + 원형.", "She is more likely to win.", "그녀가 이길 가능성이 더 높다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:news-reporting-verbs"], passage: FAKE, question: "'The researchers suggested that false stories tend to be more surprising.' Why does the writer use 'suggested'?",
        options: [
          { text: "It is the researchers' careful explanation, not a proven fact.", why: "정답. suggest = 조심스러운 제안." },
          { text: "The researchers were angry.", why: "suggest에 그런 뜻은 없습니다." },
          { text: "It is a command.", why: "여기의 suggest는 제안이나 명령이 아니라 '~일 수 있다고 보다'라는 조심스러운 설명입니다." },
        ],
        answer: 0,
        feedback: fb("보도 동사 = 확실성의 정도.", "The researchers suggested that …", "suggest < argue < prove.", "The data suggests a link.", "그 자료는 관련성을 시사한다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: FAKE, question: "What is 'lateral reading'?",
        options: [
          { text: "Leaving a website to check what other sources say about it", why: "정답." },
          { text: "Reading a website slowly from top to bottom", why: "전문가들이 하지 않은 방식입니다." },
          { text: "Reading only the headlines", why: "제목만 읽는 것이 아닙니다. 새 탭을 열어 다른 출처가 뭐라고 하는지 확인하는 방법입니다." },
        ],
        answer: 0,
        feedback: fb("instead of A, B.", "the experts quickly left it and opened new tabs to find out what other sources said about it", "known as = ~로 알려진.", "This is known as lateral reading.", "이것을 수평적 읽기라고 한다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: FAKE, question: "'In other words, it was humans, not robots, who were mainly responsible.' 'In other words' introduces ___.",
        options: [
          { text: "the same idea explained more simply", why: "정답. 바꿔 말하기." },
          { text: "an opposite idea", why: "반대 내용을 꺼낼 때는 however를 씁니다. In other words는 같은 말을 쉽게 바꿔 말할 때입니다." },
          { text: "a new example", why: "예시는 for example입니다." },
        ],
        answer: 0,
        feedback: fb("In other words = 다시 말해.", "In other words, it was humans, not robots, …", "바꿔 쓰기 신호.", "In other words, we failed.", "다시 말해 우리는 실패했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "Before sharing a story, it is worth asking who is behind the information.",
        answers: ["이야기를 공유하기 전에 누가 그 정보 뒤에 있는지 물어볼 가치가 있다", "이야기를 공유하기 전에 그 정보의 출처가 누구인지 물어볼 만하다", "기사를 공유하기 전에 누가 그 정보를 만들었는지 물어볼 가치가 있다", "이야기를 공유하기 전에 그 정보 뒤에 누가 있는지 물어보는 것이 좋다", "기사를 공유하기 전에 그 정보 뒤에 누가 있는지 물어볼 만하다", "이야기를 공유하기 전에 누가 그 정보를 만들었는지 물어볼 만하다"],
        feedback: fb("it is worth -ing = ~할 가치가 있다.", "it is worth asking who is behind the information", "Before -ing.", "It's worth checking.", "확인해 볼 만하다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a podcast on media", titleKo: "듣기: 미디어 팟캐스트",
    objective: "연습용 가상 팟캐스트에서 진행자와 손님이 소셜 미디어 뉴스와 알고리즘에 대해 나누는 이야기를 듣고, 보도 동사와 헤드라인 표현을 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:algorithm"],
        audio: "Most young people now get their news from social media.",
        answers: ["Most young people now get their news from social media.", "Most young people now get their news from social media", "Most young people get their news from social media now"],
        feedback: fb("get news from = ~에서 뉴스를 얻다.", "Most young people now get their news from social media.", "social media는 복수 취급도 가능.", "I get my news online.", "나는 온라인으로 뉴스를 본다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:echo-chamber"],
        audio: "The problem is that the algorithm keeps showing you things you already agree with, so you end up in an echo chamber.",
        options: ["The algorithm can limit the range of opinions you see.", "The algorithm shows you many different opinions.", "Echo chambers only exist on television."], answers: ["The algorithm can limit the range of opinions you see."],
        feedback: fb("end up in = 결국 ~하게 되다.", "you end up in an echo chamber", "keep -ing = 계속 ~하다.", "I ended up staying home.", "결국 집에 있게 됐다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:headline-grammar"],
        audio: "Look at this headline: Council to close three libraries.",
        options: ["The council is going to close three libraries.", "The council has closed three libraries.", "Three libraries closed the council."], answers: ["The council is going to close three libraries."],
        feedback: fb("to + 원형 = 예정.", "Council to close three libraries = The council is going to close three libraries.", "헤드라인 미래.", "Minister to visit Japan.", "장관, 일본 방문 예정."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:news-reporting-verbs"],
        audio: "The company denied using customers' data without permission.",
        answers: ["The company denied using customers' data without permission.", "The company denied using customers' data without permission", "The company denied using customer data without permission", "The company denied using customers data without permission"],
        feedback: fb("deny + -ing.", "The company denied using customers' data without permission.", "without permission = 허락 없이.", "He denied lying.", "그는 거짓말을 부인했다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:misinformation"],
        audio: "My advice is simple. If a story makes you really angry, wait before you share it, and check whether other sources are reporting it too.",
        options: ["Check other sources before sharing an emotional story.", "Share angry stories as quickly as possible.", "Never read the news."], answers: ["Check other sources before sharing an emotional story."],
        feedback: fb("요지 파악.", "wait before you share it, and check whether other sources are reporting it too", "check whether = ~인지 확인하다.", "Check whether it's true.", "그게 사실인지 확인해."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:misinformation"],
        target: "Host: Where do you usually get your news, and how do you decide whether to trust it?", promptKo: "뉴스를 어디서 보는지(get my news from / read / watch)와 믿을지 판단하는 방법(check / compare / trust)을 말하세요.",
        requirements: [
          { pattern: "\\b(get|read|watch|follow|listen to|see)\\b[^.]*\\b(news|app|website|site|paper|newspaper|channel|podcast|social media|online|tv|radio)\\b", label: "뉴스 출처" },
          { pattern: "\\b(check|compare|trust|verify|reliable|source|sources)\\b", label: "신뢰 판단" },
        ],
        feedback: fb("출처 + 판단 방법.", "I usually get my news from a news app on my phone. If a story seems surprising, I check whether other reliable sources are reporting it before I trust it.", "usually / if로 습관 설명.", "I read the news every morning.", "나는 매일 아침 뉴스를 읽는다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a news summary", titleKo: "쓰기: 기사 요약",
    objective: "읽기 지문(가짜 뉴스에 관한 글)을 자신의 말로 요약합니다. 요약 도입 표현, 보도 동사, according to, 결론 표현을 사용하고 원문의 문장을 베끼지 않습니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:summarising-paraphrasing"], prompt: "Which is the best first sentence for a summary?",
        options: [
          { text: "The article argues that false news spreads faster than true news, mainly because people share it.", why: "정답. 출처 + 보도 동사 + 핵심 주장." },
          { text: "I think fake news is terrible and should be banned.", why: "요약에 개인 의견을 넣지 않습니다." },
          { text: "In 2018, three researchers at MIT published one of the largest studies.", why: "원문을 그대로 베꼈고 핵심이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("요약 첫 문장 = 글 전체의 핵심.", "The article argues that …", "세부 내용은 뒤에.", "The report suggests that …", "보고서는 …라고 시사한다."),
      },
      {
        id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:summarising-paraphrasing"], instruction: "Paraphrase using a noun: 'There was a sharp ___ in …'.", source: "Prices rose sharply.",
        answers: ["There was a sharp rise in prices", "There was a sharp increase in prices"],
        feedback: fb("동사 → 명사.", "There was a sharp rise in prices.", "rise / increase.", "There was a fall in sales.", "매출이 감소했다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:summarising-paraphrasing", "grammar:news-reporting-verbs"],
        prompt: "Summarise the reading text 'Why false stories travel fast' in your own words (80–120 words).",
        promptKo: "읽기 지문 'Why false stories travel fast'를 자신의 말로 80~120단어로 요약하세요. 요약 도입(The article argues / explains that …) 한 번, according to 한 번, 보도 동사(found / suggested / claims / reports 등) 한 번, 결론 표현(Overall / In short / The writer concludes) 한 번을 넣으세요. 개인 의견은 넣지 마세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\bthe (article|text|writer|author|passage)\\b[^.]*\\b(argues|explains|describes|discusses|reports|suggests|claims|says)\\b", label: "요약 도입 (The article argues …)" },
          { pattern: "\\baccording to\\b", label: "according to" },
          { pattern: "\\b(found|suggested|suggests|claimed|claims|reported|reports|revealed|showed|shows|noticed|concluded)\\b", label: "보도 동사" },
          { pattern: "\\b(overall|in short|to sum up|in summary|the writer concludes|the article concludes|the author concludes)\\b", label: "결론 표현" },
        ],
        sample: "The article explains why false news spreads so quickly online and what readers can do about it. According to a 2018 study by researchers at MIT, false stories on Twitter were shared far more often than true ones and reached people much faster. The researchers suggested that this is because false stories are usually more surprising. They also found that people, rather than automated accounts, were mainly responsible for spreading them. The writer then describes a technique called lateral reading, which experts use to check a website by looking at what other sources say about it. In short, the article concludes that readers should think carefully about who is behind a story and what the evidence is before they share it.",
        feedback: fb("핵심 주장 → 연구 결과 → 이유 → 해결책 → 결론.", "The article explains … According to … The researchers suggested … In short, …", "숫자·이름은 그대로.", "Overall, the writer concludes that …", "전반적으로 글쓴이는 …라고 결론 내린다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Summarising and paraphrasing", titleKo: "요약과 바꿔 쓰기",
    objective: "동의어, 품사 바꾸기, 능동·수동 바꾸기, 구조 바꾸기로 문장을 자신의 말로 바꾸고, 요약 도입 표현을 정확하게 씁니다.",
    grammarTopicId: "summarising-paraphrasing",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:summarising-paraphrasing"], prompt: "Original: 'Researchers asked 2,000 adults about their news habits.' Which is the best paraphrase?",
        options: [
          { text: "2,000 adults were surveyed about the way they get their news.", why: "정답. 수동 + 동의어 + 구조." },
          { text: "Researchers asked 2,000 adults about their news habits, they said.", why: "원문을 그대로 베꼈습니다." },
          { text: "About 3,000 people were asked about news.", why: "숫자를 바꾸면 사실이 틀립니다." },
        ],
        answer: 0,
        feedback: fb("여러 도구를 함께, 숫자는 그대로.", "2,000 adults were surveyed about the way they get their news.", "능동 → 수동.", "The law was introduced in 2020.", "그 법은 2020년에 도입되었다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:summarising-paraphrasing"], sentence: "It sold well ___ its high price. (= Although it was expensive, it sold well.)",
        answers: ["despite", "in spite of"], traps: { although: "although 뒤에는 절이 필요합니다.", because: "뜻이 반대입니다." },
        feedback: fb("although + 절 → despite + 명사.", "It sold well despite its high price.", "구조 바꾸기.", "Despite the rain, we went out.", "비가 왔지만 우리는 나갔다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:summarising-paraphrasing"], sentence: "The article argues that I think social media is dangerous.",
        answers: ["The article argues that social media is dangerous", "The article argues that social media can be dangerous", "The writer argues that social media is dangerous"],
        feedback: fb("요약에는 개인 의견(I think) ✗.", "The article argues that social media is dangerous.", "출처의 주장만.", "The writer claims that …", "글쓴이는 …라고 주장한다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:summarising-paraphrasing"], prompt: "The original text says something carefully and politely, without strong certainty. Which summary verb fits best?",
        options: [
          { text: "The writer suggests that …", why: "정답. 조심스러운 제안." },
          { text: "The writer insists that …", why: "insist는 강한 주장입니다." },
          { text: "The writer proves that …", why: "prove는 증명입니다." },
        ],
        answer: 0,
        feedback: fb("원문의 태도에 맞는 동사.", "The writer suggests that …", "suggest < argue < insist.", "The study suggests a link.", "그 연구는 관련성을 시사한다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:summarising-paraphrasing"], instruction: "Paraphrase in the passive.", source: "The government introduced the law in 2020.",
        answers: ["The law was introduced in 2020", "The law was introduced by the government in 2020", "In 2020, the law was introduced", "In 2020 the law was introduced by the government"],
        feedback: fb("능동 → 수동.", "The law was introduced in 2020.", "행위자는 생략 가능.", "The bridge was built in 1990.", "그 다리는 1990년에 지어졌다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:summarising-paraphrasing"], ko: "전반적으로 글쓴이는 독자가 출처를 꼼꼼히 확인해야 한다고 결론 내린다.",
        words: ["Overall,", "the", "writer", "concludes", "that", "readers", "should", "check", "sources", "carefully"], answers: ["Overall, the writer concludes that readers should check sources carefully"],
        feedback: fb("Overall + conclude that.", "Overall, the writer concludes that readers should check sources carefully.", "요약은 현재시제.", "In short, it's a good idea.", "요컨대 좋은 생각이다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:summarising-paraphrasing"], source: "보고서에 따르면 대부분의 독자는 온라인으로 뉴스를 접한다.",
        answers: ["According to the report, most readers get their news online", "According to the report, most readers get news online", "According to the report, most readers read the news online", "According to the report, most readers get their news on the internet", "According to the report, most readers access news online", "According to the report, most readers read news online"],
        feedback: fb("According to + 출처.", "According to the report, most readers get their news online.", "said와 겹치지 않기.", "According to the survey, …", "설문 조사에 따르면 …"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 10 exam", titleKo: "10단원 시험",
    objective: "B2 10단원의 언론·소셜 미디어 어휘, 헤드라인 문법, 보도 동사, 요약과 바꿔 쓰기, 앵커 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:headline-grammar"], prompt: "Headline: 'THREE ARRESTED AFTER PROTEST'. What happened?",
        options: [
          { text: "Three people were arrested.", why: "정답. 과거분사 = 수동." },
          { text: "Three people arrested the police.", why: "능동으로 잘못 읽었습니다." },
          { text: "Three people will be arrested.", why: "미래는 to be arrested." },
        ],
        answer: 0,
        feedback: fb("과거분사 단독 = 수동태.", "Three arrested = Three people were arrested.", "be동사 생략.", "Two injured in crash.", "사고로 2명 부상."),
      },
      {
        id: `${U}-ex-e2`, type: "fill", tags: ["grammar:news-reporting-verbs"], sentence: "Doctors urged people ___ (get) more sleep.",
        answers: ["to get"], traps: { getting: "urge + 목적어 + to부정사.", get: "to가 필요합니다." },
        feedback: fb("urge sb to do.", "Doctors urged people to get more sleep.", "warn / advise도 같음.", "They advised us to wait.", "그들은 우리에게 기다리라고 조언했다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:news-reporting-verbs"], sentence: "The actor denied to know the man.",
        answers: ["The actor denied knowing the man", "The actor denied that he knew the man", "The actor denied having known the man"],
        feedback: fb("deny + -ing / that절.", "The actor denied knowing the man.", "deny to ✗.", "She denied the rumours.", "그녀는 소문을 부인했다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:misinformation"], sentence: "The post was full of ___: almost every fact in it was wrong.",
        answers: ["misinformation", "false information", "errors", "mistakes"], traps: { misinformations: "불가산 명사입니다.", informations: "information도 불가산이고 '잘못된'의 뜻이 필요합니다." },
        feedback: fb("misinformation = 불가산.", "The post was full of misinformation.", "a piece of misinformation.", "Don't spread misinformation.", "잘못된 정보를 퍼뜨리지 마."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:bias"], prompt: "A newspaper always supports one political party and ignores the other side. The paper is ___.",
        options: [
          { text: "biased", why: "정답." },
          { text: "viral", why: "viral은 '빠르게 퍼지는'입니다. 한쪽으로 치우친 것은 biased입니다." },
          { text: "correspondent", why: "correspondent는 '특파원'이라는 사람입니다. 신문의 치우친 성향은 biased로 말합니다." },
        ],
        answer: 0,
        feedback: fb("biased = 편향된.", "The paper is biased.", "bias (명사).", "The coverage was biased.", "그 보도는 편향되었다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:summarising-paraphrasing"], instruction: "Paraphrase using 'despite'.", source: "Although the film was long, it was very popular.",
        answers: ["Despite its length, the film was very popular", "Despite being long, the film was very popular", "The film was very popular despite its length", "The film was very popular despite being long", "Despite the fact that it was long, the film was very popular"],
        feedback: fb("although + 절 → despite + 명사/-ing.", "Despite its length, the film was very popular.", "length = long의 명사.", "Despite the cost, …", "비용에도 불구하고 …"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:newsreader-intonation"],
        audio: "Fifty people were rescued from the building.", options: ["Fifty people were rescued from the building.", "Fifteen people were rescued from the building."], answers: ["Fifty people were rescued from the building."],
        feedback: fb("FIFty vs fifTEEN.", "FIFty PEOple were RESCued from the BUILDing ↘", "-ty는 앞 강세, 짧게.", "fifty / fifteen", "50 / 15"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: FAKE, question: "What three questions does the writer recommend asking before sharing a story?",
        options: [
          { text: "Who is behind it? What is the evidence? What do other sources say?", why: "정답." },
          { text: "Is it funny? Is it short? Is it new?", why: "재미나 길이는 정보의 신뢰도와 관계없습니다. 마지막의 세 질문은 출처, 증거, 다른 자료입니다." },
          { text: "How many likes does it have? Who shared it? When was it posted?", why: "좋아요 수는 믿을 만한지 알려 주지 않습니다. 마지막의 세 질문은 출처, 증거, 다른 자료입니다." },
        ],
        answer: 0,
        feedback: fb("마지막 문단의 세 질문.", "Who is behind this information? What is the evidence? What do other sources say?", "it is worth -ing.", "It's worth asking.", "물어볼 만하다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:newsreader-intonation", "speaking"],
        target: "According to the police, the road will reopen on Monday.",
        feedback: fb("출처 ↗ | 사실 ↘.", "acCORDing to the poLICE ↗ | the ROAD will reOPen on MONday ↘", "끝은 확실하게.", "Here is the weather.", "날씨입니다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:news-reporting-verbs", "vocab:go-viral"], source: "회사는 그 영상이 급속히 퍼진 후 사과했다.",
        answers: ["The company apologised after the video went viral", "The company apologized after the video went viral", "The company said sorry after the video went viral", "The company apologised after the video had gone viral", "The company apologized after the video had gone viral", "After the video went viral, the company apologised", "After the video went viral, the company apologized"],
        feedback: fb("go viral → went viral.", "The company apologised after the video went viral.", "apologise (영) / apologize (미).", "The post went viral.", "그 게시물은 급속히 퍼졌다."),
      },
    ],
  },
];
