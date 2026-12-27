import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u3";

const INVENTIONS =
  "Three inventions that changed everyday life\nThe refrigerator\nBefore the 1920s, families who lived in cities had to buy fresh food almost every day. The refrigerator, which became common in American homes in the 1930s, changed that. Food that people bought on Monday could now last until Friday. It also changed the jobs of women, who no longer had to spend hours shopping and preparing food every day.\nThe washing machine\nWashing clothes by hand was one of the hardest jobs that people did at home. In the 1900s, a family's laundry could take a whole day. The electric washing machine gave people back hours of their week. Some historians even say it is the invention that did the most for women's freedom.\nThe smartphone\nThe smartphone is a device that most of us carry everywhere. It is a phone, a camera, a map and a bank in one small object. The first iPhone, whose touchscreen surprised everyone, appeared in 2007. Today, it is hard to imagine a place where people don't use smartphones. However, some experts worry that the invention which connects us to everyone also makes us lonelier.";

export const b1Unit3: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Describing objects", titleKo: "사물 묘사 어휘",
    objective: "물건의 재료, 모양, 쓰임을 설명하는 단어(object, material, shape, handle, device, tool)를 익혀 사물을 정의합니다.",
    vocabIds: ["object", "material", "shape", "handle", "device", "tool"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:material"], prompt: "This table is made ___ wood.",
        options: [
          { text: "of", why: "정답. 재료가 그대로 보이면 made of." },
          { text: "by", why: "by 뒤에는 만든 사람이 옵니다." },
          { text: "with", why: "재료를 말할 때는 made of / from." },
        ],
        answer: 0,
        feedback: fb("be made of + 재료.", "It's made of wood / metal / plastic.", "made from은 재료가 변형된 경우.", "Paper is made from wood.", "종이는 나무로 만든다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:shape"], sentence: "The cake is in the ___ of a star.",
        answers: ["shape", "form"], traps: { shop: "shop은 가게입니다.", size: "'모양'은 shape입니다." },
        feedback: fb("in the shape of + 명사 = ~ 모양의.", "in the shape of a star", "What shape is it?", "It's a cookie in the shape of a heart.", "하트 모양 쿠키야."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:handle"], sentence: "Be careful. The ___ of this pan gets very hot.",
        answers: ["handle"], traps: { handel: "철자는 handle입니다.", hand: "냄비의 '손잡이'는 handle입니다." },
        feedback: fb("손잡이 = handle (door handle, cup handle).", "the handle of the pan", "자동차 핸들은 steering wheel.", "The door handle is broken.", "문손잡이가 고장 났어."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:handle"], sentence: "Hold the handle with both hands when you drive.",
        answers: ["Hold the steering wheel with both hands when you drive", "Hold the wheel with both hands when you drive"],
        feedback: fb("자동차 '핸들'은 steering wheel입니다.", "the steering wheel", "handle은 컵·문 등의 손잡이.", "Keep both hands on the wheel.", "양손으로 핸들을 잡아."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:device", "vocab:tool"], prompt: "Which word best completes it? 'A hammer is a ___ for hitting nails.'",
        options: [
          { text: "device", why: "device는 보통 전자 기기를 말합니다." },
          { text: "tool", why: "정답. 손으로 쓰는 도구는 tool." },
          { text: "material", why: "material은 재료입니다." },
        ],
        answer: 1,
        feedback: fb("손으로 쓰는 도구 = tool, 전자 기기 = device.", "a tool for hitting nails", "a tool for + -ing.", "A phone is a mobile device.", "휴대폰은 모바일 기기다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:object"], ko: "탁자 위의 이 이상한 물건은 뭐야?",
        words: ["What's", "this", "strange", "object", "on", "the", "table"], answers: ["What's this strange object on the table"],
        feedback: fb("object = 물건 (설명문에서 thing 대신).", "a strange object", "강세: OBject.", "Don't touch sharp objects.", "날카로운 물건을 만지지 마."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:material", "vocab:device"], source: "이 기기는 가볍고 튼튼한 소재로 만들어졌다.",
        answers: ["This device is made of a light and strong material", "This device is made of light, strong material", "This device is made of light and strong material", "This device is made from a light and strong material", "This device is made of a light, strong material", "This device is made of a strong and light material"],
        feedback: fb("be made of + 형용사 + material.", "made of a light and strong material", "형용사 두 개는 and나 쉼표로.", "It's made of soft material.", "부드러운 소재로 만들어졌어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Defining relative clauses", titleKo: "제한적 관계절",
    objective: "who / which / that으로 사람과 사물을 정의하고 설명하며, 관계절 안에서 대명사를 반복하지 않습니다.",
    grammarTopicId: "defining-relative-clauses",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:defining-relative-clauses"], sentence: "A chef is a person ___ cooks in a restaurant.",
        answers: ["who", "that"], traps: { which: "사람에게는 who / that입니다.", what: "what은 관계대명사로 명사 뒤에 쓰지 않습니다." },
        feedback: fb("사람 + who / that.", "a person who cooks", "정의할 때 자주 쓰는 구조입니다.", "A pilot is a person who flies planes.", "조종사는 비행기를 조종하는 사람이다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:defining-relative-clauses"], prompt: "A kettle is a machine ___ boils water.",
        options: [
          { text: "who", why: "사물에는 who를 쓰지 않습니다." },
          { text: "which", why: "정답. 사물 + which / that." },
          { text: "where", why: "where는 장소를 꾸밉니다." },
        ],
        answer: 1,
        feedback: fb("사물 + which / that.", "a machine which/that boils water", "that이 가장 흔합니다.", "A key is a tool that opens a lock.", "열쇠는 자물쇠를 여는 도구다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:defining-relative-clauses"], sentence: "This is the jacket that I bought it yesterday.",
        answers: ["This is the jacket that I bought yesterday", "This is the jacket which I bought yesterday", "This is the jacket I bought yesterday"],
        feedback: fb("관계절 안에서 목적어(it)를 반복하지 않습니다.", "the jacket that I bought", "that이 이미 it의 역할.", "Where's the cake that you made?", "네가 만든 케이크 어디 있어?"),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:defining-relative-clauses"], sentence: "I have a friend lives in London.",
        answers: ["I have a friend who lives in London", "I have a friend that lives in London"],
        feedback: fb("주어 역할의 관계대명사는 생략할 수 없습니다.", "a friend who lives in London", "동사 앞에는 who / that.", "I know someone who speaks Chinese.", "중국어 하는 사람 알아."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:defining-relative-clauses"], instruction: "Join the sentences with 'who'.", source: "That's the woman. She won the race.",
        answers: ["That's the woman who won the race", "That is the woman who won the race"],
        feedback: fb("She → who로 바꿔 명사 뒤에 붙입니다.", "the woman who won the race", "두 문장을 한 문장으로.", "That's the boy who broke the window.", "저 애가 창문을 깬 아이야."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:defining-relative-clauses"], ko: "공항에 가는 버스는 매시간 출발한다.",
        words: ["The", "bus", "that", "goes", "to", "the", "airport", "leaves", "every", "hour"], answers: ["The bus that goes to the airport leaves every hour"],
        feedback: fb("주어 + 관계절 + 본동사.", "The bus that goes to the airport / leaves …", "관계절 끝에서 본동사를 찾으세요.", "The man who lives here is a teacher.", "여기 사는 남자는 선생님이야."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:defining-relative-clauses"], source: "스페인어 하는 사람 알아?",
        answers: ["Do you know anyone who speaks Spanish?", "Do you know anyone who speaks Spanish", "Do you know someone who speaks Spanish?", "Do you know anybody who speaks Spanish?", "Do you know anyone that speaks Spanish?", "Do you know a person who speaks Spanish?"],
        feedback: fb("anyone + who + 동사.", "anyone who speaks Spanish", "의문문에서는 anyone.", "Is there anyone who can help?", "도와줄 수 있는 사람 있어요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: pausing in long sentences", titleKo: "발음: 긴 문장 끊어 읽기",
    objective: "관계절이 있는 긴 문장을 의미 단위로 끊어, 쉼과 억양으로 문장 구조를 분명하게 전달합니다.",
    pronunciationId: "thought-groups",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:thought-groups"], prompt: "Where is the best place to pause? 'The man who called you is my boss.'",
        options: [
          { text: "The man | who called you is my boss.", why: "주어(관계절 포함)가 끝나기 전에 끊었습니다." },
          { text: "The man who called you | is my boss.", why: "정답. 긴 주어가 끝나고 본동사 앞에서 끊습니다." },
          { text: "The man who called | you is my boss.", why: "called you는 한 덩어리입니다." },
        ],
        answer: 1,
        feedback: fb("긴 주어(명사 + 관계절) 뒤, 본동사 앞에서 쉼.", "The man who called you | is my boss.", "의미 단위로 나누세요.", "The book I borrowed | was boring.", "내가 빌린 책은 지루했어."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:thought-groups"], prompt: "How does your voice sound just before a pause in the MIDDLE of a sentence?",
        options: [
          { text: "It falls strongly, like the end of a sentence.", why: "그러면 문장이 끝난 것처럼 들립니다." },
          { text: "It stays level or rises a little.", why: "정답. '아직 안 끝났다'는 신호입니다." },
          { text: "It stops completely for two seconds.", why: "너무 긴 쉼은 부자연스럽습니다." },
        ],
        answer: 1,
        feedback: fb("중간 쉼 앞은 평평하게 또는 살짝 올림(→ ↗), 끝에서만 내림(↘).", "The phone I bought ↗ | is broken ↘.", "억양이 구조를 알려 줍니다.", "The girl I met ↗ | was really nice ↘.", "내가 만난 여자애는 정말 착했어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:thought-groups", "listening"],
        audio: "The movie we watched last night was amazing.",
        answers: ["The movie we watched last night was amazing.", "The movie we watched last night was amazing"],
        feedback: fb("last night 뒤에서 쉬고, was amazing이 본동사 부분입니다.", "The movie we watched last night | was amazing.", "that이 생략된 관계절.", "The food we ate was delicious.", "우리가 먹은 음식은 맛있었다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:thought-groups", "listening"],
        audio: "The guy I met yesterday | called me.", options: ["The guy called me.", "I called the guy yesterday."], answers: ["The guy called me."],
        feedback: fb("yesterday 뒤의 쉼이 주어의 끝을 알려 줍니다.", "The guy I met yesterday | called me.", "본동사 called의 주어는 the guy.", "The woman I helped | thanked me.", "내가 도운 여자가 고맙다고 했다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:thought-groups", "speaking"],
        target: "A dishwasher is a machine that washes dishes.",
        feedback: fb("세 단위로 나누고 마지막에만 내립니다.", "A DISHwasher | is a maCHINE | that WASHes DISHes ↘", "that은 약하게 [댓].", "A fridge is a machine that keeps food cold.", "냉장고는 음식을 차갑게 유지하는 기계다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:thought-groups", "speaking"],
        target: "The bus that goes to the airport leaves every hour.",
        feedback: fb("airport 뒤에서 살짝 올리고 쉰 다음 본동사 leaves로.", "The BUS that goes to the AIRport ↗ | LEAVES every HOUR ↘", "주어가 길수록 쉼이 중요합니다.", "The train that goes to Busan is fast.", "부산 가는 기차는 빠르다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Explain a word without saying it", titleKo: "말하기: 단어 설명 게임",
    objective: "물건, 사람, 장소를 그 이름을 말하지 않고 관계절(It's a thing that … / It's a person who … / It's a place where …)로 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:defining-relative-clauses"],
        target: "It's a thing that you use to open bottles.",
        feedback: fb("물건 설명: It's a thing that you use to …", "It's a thing that you use to open bottles.", "정답: a bottle opener.", "It's something you use to cut paper.", "종이를 자를 때 쓰는 거야. (가위)"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:defining-relative-clauses"],
        target: "Describe an umbrella without saying 'umbrella'.", promptKo: "'umbrella'라는 단어 없이 It's a thing that … 으로 설명하세요.",
        requirements: [
          { pattern: "\\b(that|which)\\b", label: "that / which" },
          { pattern: "\\b(rain|wet|dry|sun|open|carry|hold)\\b", label: "쓰임 설명" },
        ],
        feedback: fb("It's a thing that + 동사 / that you use to …", "It's a thing that keeps you dry when it rains.", "목표 단어를 말하지 마세요.", "It's something that you open when it rains.", "비 올 때 펴는 거야."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:defining-relative-clauses"],
        target: "Describe a dentist without saying 'dentist'.", promptKo: "'dentist' 없이 It's a person who … 로 설명하세요.",
        requirements: [
          { pattern: "\\b(who|that)\\b", label: "who / that" },
          { pattern: "\\b(teeth|tooth|mouth|clinic|doctor)\\b", label: "관련 단어" },
        ],
        feedback: fb("사람 설명: It's a person who …", "It's a person who looks after your teeth.", "사람에게 which ✗.", "It's someone who works in a hospital and helps doctors.", "병원에서 의사를 돕는 사람이야. (간호사)"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:where-whose"],
        target: "Describe a library without saying 'library'.", promptKo: "'library' 없이 It's a place where … 로 설명하세요.",
        requirements: [
          { pattern: "\\bwhere\\b", label: "where" },
          { pattern: "\\b(books?|read|borrow|study|quiet)\\b", label: "관련 단어" },
        ],
        feedback: fb("장소 설명: It's a place where + 주어 + 동사.", "It's a place where you can borrow books.", "where 뒤는 완전한 절.", "It's a place where you can see old paintings.", "옛날 그림을 볼 수 있는 곳이야. (미술관)"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:invention"],
        target: "What's an invention that you couldn't live without? Why?", promptKo: "없이는 살 수 없는 발명품을 관계절로 설명하고 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(that|which|who|where)\\b", label: "관계절" },
          { pattern: "\\b(because|since|as|so)\\b", label: "이유" },
        ],
        feedback: fb("발명품 + 관계절 + 이유.", "My phone is the invention that I use most, because …", "the invention that / which …", "The washing machine is an invention that saves me hours.", "세탁기는 내 시간을 몇 시간씩 아껴 주는 발명품이야."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:defining-relative-clauses"],
        audio: "It's something that you wear on your wrist to check the time.",
        answers: ["It's something that you wear on your wrist to check the time", "It is something that you wear on your wrist to check the time", "It's something that you wear on your wrist to check the time."],
        feedback: fb("정답 물건: a watch.", "It's something that you wear …", "wrist = 손목.", "It's something you wear on your head.", "머리에 쓰는 거야. (모자)"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Inventions", titleKo: "발명품 어휘",
    objective: "발명과 개발에 관한 단어(invent, invention, discover, design, develop, electricity)를 구별해서 씁니다.",
    vocabIds: ["invent", "invention", "discover", "design", "develop", "electricity"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:invent", "vocab:discover"], prompt: "Alexander Fleming ___ penicillin in 1928. (It already existed in nature.)",
        options: [
          { text: "invented", why: "자연에 이미 있던 것은 invent하지 않습니다." },
          { text: "discovered", why: "정답. 이미 존재하던 것을 찾아냄." },
          { text: "designed", why: "design은 설계하는 것입니다." },
        ],
        answer: 1,
        feedback: fb("존재하던 것 = discover, 새로 만든 것 = invent.", "discover penicillin / invent the telephone", "뜻을 정확히 구별하세요.", "Columbus didn't discover America first.", "콜럼버스가 아메리카를 처음 발견한 것은 아니다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:invention"], sentence: "The printing press was an amazing ___.",
        answers: ["invention"], traps: { invent: "an amazing 뒤에는 명사가 필요합니다.", inventor: "inventor는 발명가(사람)입니다." },
        feedback: fb("invent(동사) → invention(명사) → inventor(사람).", "an amazing invention", "품사를 구별하세요.", "Who was the inventor of the radio?", "라디오의 발명가는 누구였나?"),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:electricity"], sentence: "This car runs on an electricity.",
        answers: ["This car runs on electricity"],
        feedback: fb("electricity는 셀 수 없는 명사입니다.", "runs on electricity", "an ✗.", "We saved a lot of electricity.", "전기를 많이 절약했다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:develop"], sentence: "Our company is ___ a new app for students.",
        answers: ["developing", "designing", "making", "creating"], traps: { develop: "is 뒤 진행형에는 -ing가 필요합니다.", discovering: "앱은 새로 만드는 것이므로 develop / design." },
        feedback: fb("develop a product = 제품을 개발하다.", "developing a new app", "강세: de-VEL-op.", "They developed a new vaccine.", "그들은 새 백신을 개발했다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:design"], prompt: "Which letter in 'design' is silent?",
        options: [
          { text: "d", why: "design은 /dɪˈzaɪn/으로 첫소리 d가 그대로 들립니다. 묵음은 n 앞의 g입니다." },
          { text: "g", why: "정답. de-SIGN [디자인]." },
          { text: "n", why: "design의 끝소리 n은 분명히 들립니다. 소리가 없는 글자는 그 앞의 g입니다." },
        ],
        answer: 1,
        feedback: fb("design /dɪˈzaɪn/: g는 묵음.", "design, sign, foreign", "-gn에서 g가 묵음인 단어가 많습니다.", "She designs clothes.", "그녀는 옷을 디자인한다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:invent"], ko: "누가 전화기를 발명했나요?",
        words: ["Who", "invented", "the", "telephone"], answers: ["Who invented the telephone"],
        feedback: fb("주어를 묻는 의문문은 did를 쓰지 않습니다.", "Who invented …?", "Who did invent ✗.", "Who discovered gravity?", "누가 중력을 발견했나?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:invention", "vocab:electricity"], source: "전기 없는 삶은 상상하기 어렵다.",
        answers: ["Life without electricity is hard to imagine", "It's hard to imagine life without electricity", "It is hard to imagine life without electricity", "It's difficult to imagine life without electricity", "Life without electricity is difficult to imagine"],
        feedback: fb("It's hard to imagine + 명사 / 명사 + is hard to imagine.", "It's hard to imagine life without electricity.", "without + 명사.", "It's hard to imagine a world without phones.", "휴대폰 없는 세상은 상상하기 어렵다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "where and whose", titleKo: "where와 whose",
    objective: "장소를 꾸밀 때 where(완전한 절)와 which / that(불완전한 절)을 구별하고, whose + 명사로 소유 관계를 나타냅니다.",
    grammarTopicId: "where-whose",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:where-whose"], sentence: "This is the café ___ we first met.",
        answers: ["where"], traps: { which: "we first met은 완전한 절이므로 where입니다.", whose: "소유 관계가 아닙니다." },
        feedback: fb("장소 + where + 완전한 절.", "the café where we first met", "= the café (that) we first met in.", "That's the school where I studied.", "저기가 내가 공부한 학교야."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:where-whose"], prompt: "I have a friend ___ mother is a famous singer.",
        options: [
          { text: "who", why: "뒤에 명사 mother가 오고 소유 관계이므로 whose." },
          { text: "whose", why: "정답." },
          { text: "who's", why: "who's = who is." },
        ],
        answer: 1,
        feedback: fb("소유 = whose + 명사.", "a friend whose mother is …", "whose = 그 친구의.", "I met a man whose car was stolen.", "차를 도난당한 남자를 만났다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:where-whose"], sentence: "This is the museum where we visited last year.",
        answers: ["This is the museum that we visited last year", "This is the museum which we visited last year", "This is the museum we visited last year"],
        feedback: fb("visited의 목적어가 빠졌으므로 which / that.", "the museum that we visited", "where 뒤는 완전한 절이어야 합니다.", "That's the hotel that we booked.", "저게 우리가 예약한 호텔이야."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:where-whose"], prompt: "Which sentence is correct?",
        options: [
          { text: "Who's bag is this?", why: "소유를 물을 때는 Whose." },
          { text: "She's the girl who's brother plays soccer.", why: "who's는 who is의 줄임말입니다. 뒤에 명사 brother가 있으니 소유를 나타내는 whose를 씁니다." },
          { text: "She's the girl whose brother plays soccer.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("뒤에 명사 = whose, 뒤에 동사 = who's.", "whose brother / who's (= who is) coming", "발음이 같으니 철자 주의.", "Who's the man whose dog is barking?", "개가 짖고 있는 그 남자는 누구야?"),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:where-whose"], sentence: "Is there a shop near here ___ I can buy stamps?",
        answers: ["where"], traps: { that: "I can buy stamps는 완전한 절이므로 where입니다.", which: "I can buy stamps는 완전한 절이므로 where입니다." },
        feedback: fb("a place / shop where I can …", "a shop where I can buy stamps", "길을 물을 때 유용합니다.", "Is there a place where I can charge my phone?", "폰 충전할 수 있는 곳이 있나요?"),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:where-whose"], instruction: "Join with 'whose'.", source: "I met a woman. Her son is a famous actor.",
        answers: ["I met a woman whose son is a famous actor"],
        feedback: fb("Her → whose, 명사 son과 함께 이동.", "a woman whose son is …", "her, his, its, their → whose.", "That's the company whose app I use.", "저게 내가 쓰는 앱을 만든 회사야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:where-whose"], source: "여기가 내가 태어난 도시야.",
        answers: ["This is the city where I was born", "This is the city I was born in", "This is the city that I was born in", "This is the town where I was born", "This is the city in which I was born"],
        feedback: fb("장소 + where + 완전한 절.", "the city where I was born", "be born = 태어나다.", "This is the house where I grew up.", "여기가 내가 자란 집이야."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: inventions that changed life", titleKo: "읽기: 삶을 바꾼 발명",
    objective: "생활을 바꾼 세 가지 발명품에 관한 글을 읽고 각각의 변화와 관계절로 전달되는 정보를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:defining-relative-clauses"], passage: INVENTIONS, question: "Before the 1920s, what did city families have to do?",
        options: [
          { text: "Buy fresh food almost every day", why: "정답: 'families who lived in cities had to buy fresh food almost every day.'" },
          { text: "Grow their own vegetables", why: "직접 길렀다는 말은 없습니다. had to buy fresh food, 거의 매일 사야 했습니다." },
          { text: "Wash clothes in the river", why: "강에서 빨래했다는 말은 없습니다. 1920년대 이전 도시 가족에 대한 문장은 식품 구입 이야기입니다." },
        ],
        answer: 0,
        feedback: fb("families who lived in cities: 관계절이 '어떤 가족'인지 정해 줍니다.", "families who lived in cities", "had to = ~해야 했다.", "People who live alone often eat out.", "혼자 사는 사람들은 자주 외식한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: INVENTIONS, question: "How did the refrigerator change women's work?",
        options: [
          { text: "They had to shop more often.", why: "no longer had to는 '더는 ~할 필요가 없었다'입니다. 장보기가 오히려 줄었습니다." },
          { text: "They no longer had to shop and prepare food every day.", why: "정답." },
          { text: "They started working in factories.", why: "공장에서 일했다는 말은 없습니다. 매일 장보고 음식 준비하는 시간이 줄었다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("no longer = 더 이상 ~않다.", "no longer had to …", "not … anymore와 같은 뜻.", "I no longer live there.", "나는 더 이상 거기 살지 않아."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: INVENTIONS, question: "Why do some historians think the washing machine was so important?",
        options: [
          { text: "It was the first electric machine.", why: "최초의 전기 기계라는 말은 없습니다. did the most for women's freedom이 이유입니다." },
          { text: "It did the most for women's freedom.", why: "정답: 'the invention that did the most for women's freedom.'" },
          { text: "It was very cheap.", why: "가격 이야기는 없습니다. 여성에게 시간을 돌려준 점이 중요하다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("the invention that did the most for …", "the invention that …", "관계절이 '어떤 발명품'인지 설명합니다.", "It's the app that saves me the most time.", "내 시간을 가장 많이 아껴 주는 앱이야."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:where-whose"], passage: INVENTIONS, question: "What surprised everyone about the first iPhone?",
        options: [
          { text: "Its price", why: "가격은 나오지 않습니다. whose touchscreen surprised everyone에서 놀라게 한 것은 터치스크린입니다." },
          { text: "Its touchscreen", why: "정답: 'The first iPhone, whose touchscreen surprised everyone …'" },
          { text: "Its camera", why: "카메라는 스마트폰의 기능 중 하나로만 나옵니다. 놀라게 한 것은 touchscreen입니다." },
        ],
        answer: 1,
        feedback: fb("whose touchscreen = 그 아이폰의 터치스크린.", "the first iPhone, whose touchscreen …", "whose + 명사 = 소유.", "the car whose engine broke", "엔진이 고장 난 차"),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:although-however"], passage: INVENTIONS, question: "What worry do some experts have about smartphones?",
        options: [
          { text: "They are too expensive.", why: "비싸다는 말은 없습니다. some experts worry that 뒤의 makes us lonelier를 보세요." },
          { text: "They might make us lonelier.", why: "정답: 'the invention which connects us to everyone also makes us lonelier.'" },
          { text: "They will stop working.", why: "작동을 멈춘다는 말은 없습니다. 연결해 주는 발명품이 외롭게도 한다는 것이 걱정입니다." },
        ],
        answer: 1,
        feedback: fb("However 뒤에 반대 관점이 나옵니다.", "However, some experts worry that …", "connect ↔ lonely의 역설.", "It connects us but also isolates us.", "그것은 우리를 연결하지만 고립시키기도 한다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:defining-relative-clauses"], source: "The smartphone is a device that most of us carry everywhere.",
        answers: ["스마트폰은 우리 대부분이 어디든 가지고 다니는 기기다", "스마트폰은 우리 대부분이 어디에나 들고 다니는 기기이다", "스마트폰은 우리들 대부분이 어디든지 가지고 다니는 장치다", "스마트폰은 우리 대부분이 어디에든 가지고 다니는 기기이다", "스마트폰은 우리 중 대부분이 어디나 가지고 다니는 기기다"],
        feedback: fb("a device that most of us carry = 우리 대부분이 가지고 다니는 기기.", "a device that …", "영어는 명사 뒤, 한국어는 명사 앞에 설명.", "a book that everyone should read", "모두가 읽어야 할 책"),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: a museum tour", titleKo: "듣기: 박물관 투어",
    objective: "과학 박물관 가이드의 설명을 듣고 전시물의 정보, 관계절로 전달되는 세부 내용을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:where-whose"],
        audio: "Welcome to the room where you can see the first computers.",
        answers: ["Welcome to the room where you can see the first computers", "Welcome to the room where you can see the first computers."],
        feedback: fb("the room where + 완전한 절.", "the room where you can see …", "투어 안내의 전형적 표현.", "This is the hall where the king met visitors.", "여기가 왕이 손님을 만난 방입니다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:defining-relative-clauses"],
        audio: "This machine, which was built in 1946, filled a whole room.", options: ["The machine was very big.", "The machine was very small.", "The machine was built last year."], answers: ["The machine was very big."],
        feedback: fb("filled a whole room = 방 하나를 가득 채웠다.", "which was built in 1946", "추가 정보는 쉼표와 which.", "The building, which is 100 years old, is closed.", "100년 된 그 건물은 문을 닫았다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:where-whose"],
        audio: "Ada Lovelace was a woman whose ideas came 100 years too early.", options: ["Her ideas were ahead of her time.", "She invented the first phone.", "Nobody remembers her."], answers: ["Her ideas were ahead of her time."],
        feedback: fb("whose ideas = 그녀의 아이디어.", "a woman whose ideas …", "too early = 시대를 앞서.", "He was an artist whose work was ahead of its time.", "그는 시대를 앞선 작품을 남긴 화가였다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:omitting-relative-pronoun"],
        audio: "The phone you have in your pocket is a million times faster.",
        answers: ["The phone you have in your pocket is a million times faster", "The phone you have in your pocket is a million times faster."],
        feedback: fb("that 생략: The phone (that) you have in your pocket | is …", "the phone you have", "본동사 is를 찾으세요.", "The car I drive is very old.", "내가 모는 차는 아주 오래됐어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:invention"],
        audio: "Please don't touch the objects that are behind the glass.", options: ["Visitors may touch everything.", "Visitors shouldn't touch the objects behind the glass.", "The glass is broken."], answers: ["Visitors shouldn't touch the objects behind the glass."],
        feedback: fb("the objects that are behind the glass: 어떤 물건인지 제한.", "Please don't touch …", "박물관 규칙 표현.", "Please don't take photos.", "사진 촬영은 삼가 주세요."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:defining-relative-clauses"],
        target: "Imagine you're a museum guide. Describe one object in your home as if it were in a museum.", promptKo: "집에 있는 물건 하나를 박물관 가이드처럼 관계절(that / which / whose / where)을 두 번 이상 써서 소개하세요.",
        requirements: [
          { pattern: "\\b(that|which|who|whose|where)\\b[^.!?]*\\b(that|which|who|whose|where)\\b", label: "관계절 두 번" },
          { pattern: "\\b(this|here)\\b", label: "this / here (소개)" },
        ],
        feedback: fb("This is a … that … It was made by someone who …", "This is a lamp that my grandmother bought in a market where …", "관계절을 연결해 정보를 풍부하게.", "This is a cup that my father used every day, and it's the object which I love most.", "이건 아버지가 매일 쓰시던 컵인데, 내가 가장 아끼는 물건이에요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a definition paragraph", titleKo: "쓰기: 정의 문단",
    objective: "발명품 하나를 정의하고, 생김새·쓰임·역사·영향을 관계절로 연결해 설명하는 문단을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:defining-relative-clauses"], prompt: "Which is the best DEFINITION sentence?",
        options: [
          { text: "A drone is cool.", why: "의견일 뿐 정의가 아닙니다." },
          { text: "A drone is a small flying machine that people control from the ground.", why: "정답. 종류(machine) + 관계절(특징)." },
          { text: "Drones, I like them a lot.", why: "좋아한다는 의견일 뿐 드론이 무엇인지 말하지 않습니다. 정의는 A is a + 종류 + that절로 씁니다." },
        ],
        answer: 1,
        feedback: fb("정의 = A is a [종류] that/who/where [특징].", "A … is a … that …", "종류를 먼저, 특징을 관계절로.", "A podcast is a radio show that you can download.", "팟캐스트는 다운로드할 수 있는 라디오 프로그램이다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:defining-relative-clauses"], sentence: "It is a machine who cleans the floor by itself.",
        answers: ["It is a machine that cleans the floor by itself", "It is a machine which cleans the floor by itself", "It's a machine that cleans the floor by itself"],
        feedback: fb("기계는 사물 → which / that.", "a machine that cleans …", "by itself = 스스로.", "It's a robot that talks.", "말하는 로봇이야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:defining-relative-clauses", "grammar:where-whose"],
        prompt: "Write a definition paragraph about an invention (7–9 sentences).",
        promptKo: "발명품 하나를 7~9문장으로 정의하고 설명하세요. 정의 문장(… is a … that …), who / which / that 관계절 두 개 이상, where 또는 whose 한 번, 그리고 그 발명품의 영향(changed / made … easier)을 넣으세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\b(is|was) an? [\\w\\s-]+ (that|which|who)\\b", label: "정의 문장 (is a … that)" },
          { pattern: "\\b(that|which|who)\\b[\\s\\S]*\\b(that|which|who)\\b[\\s\\S]*\\b(that|which|who)\\b", label: "관계절 여러 개" },
          { pattern: "\\b(where|whose)\\b", label: "where / whose" },
          { pattern: "\\b(changed|made [\\w\\s]+ (easier|faster|safer|better)|improved|helped)\\b", label: "영향 설명" },
        ],
        sample: "A microwave oven is a kitchen machine that heats food very quickly. It is a metal box which has a glass door and a small plate that turns around inside. It uses waves that make the water in food move and get hot. The microwave was invented by Percy Spencer, an engineer whose chocolate bar melted while he was working near a radar machine in 1945. At first, microwaves were as big as a refrigerator. Today, they are in almost every kitchen where people are busy. The microwave changed the way we cook, because it made heating leftovers much faster and easier.",
        feedback: fb("정의 → 생김새 → 작동 방식 → 역사 → 영향 순서로 쓰면 명확한 정의 문단이 됩니다.", "A … is a … that … It was invented by …, whose … It changed …", "관계절 안에서 대명사(it)를 반복하지 마세요.", "It's a device that has changed how we listen to music.", "음악 듣는 방식을 바꾼 기기다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Omitting the relative pronoun", titleKo: "관계대명사 생략",
    objective: "목적어 역할의 관계대명사는 생략하고, 주어 역할일 때는 생략하지 않으며, 전치사를 관계절 끝에 남깁니다.",
    grammarTopicId: "omitting-relative-pronoun",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:omitting-relative-pronoun"], prompt: "In which sentence can you leave out 'that'?",
        options: [
          { text: "The man that lives upstairs is noisy.", why: "that 뒤에 동사(lives)가 오므로 주격, 생략 불가." },
          { text: "The pizza that we ordered was cold.", why: "정답. that 뒤에 주어(we)가 오므로 생략 가능." },
          { text: "A machine that makes coffee is useful.", why: "that 뒤에 동사(makes)가 오므로 생략 불가." },
        ],
        answer: 1,
        feedback: fb("관계대명사 뒤에 주어가 오면 생략 가능.", "The pizza (that) we ordered …", "뒤에 동사가 오면 생략 불가.", "The song (that) you sang was beautiful.", "네가 부른 노래는 아름다웠어."),
      },
      {
        id: `${U}-l10-e2`, type: "correct", tags: ["grammar:omitting-relative-pronoun"], sentence: "The woman lives next door is a nurse.",
        answers: ["The woman who lives next door is a nurse", "The woman that lives next door is a nurse"],
        feedback: fb("주격 관계대명사는 생략할 수 없습니다.", "The woman who lives next door …", "동사가 두 개(lives, is)면 관계사가 필요합니다.", "The boy who won is my cousin.", "우승한 소년은 내 사촌이야."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:omitting-relative-pronoun"], sentence: "This is the music I always listen when I study.",
        answers: ["This is the music I always listen to when I study", "This is the music that I always listen to when I study", "This is the music which I always listen to when I study"],
        feedback: fb("listen to의 전치사를 관계절 끝에 남깁니다.", "the music I listen to", "the house we live in, the girl I talked to.", "Is this the job you applied for?", "이게 네가 지원한 일자리야?"),
      },
      {
        id: `${U}-l10-e4`, type: "fill", tags: ["grammar:omitting-relative-pronoun"], sentence: "Is this the bag you were looking ___?",
        answers: ["for"], traps: { at: "'찾다'는 look for입니다.", after: "look after는 '돌보다'입니다." },
        feedback: fb("look for의 for가 관계절 끝에 남습니다.", "the bag you were looking for", "전치사를 빠뜨리지 마세요.", "That's the person I was talking about.", "저 사람이 내가 말하던 사람이야."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:omitting-relative-pronoun"], instruction: "Remove the relative pronoun if possible.", source: "Everything that you said is true.",
        answers: ["Everything you said is true"],
        feedback: fb("that 뒤에 주어(you)가 있으므로 생략 가능.", "Everything you said is true.", "everything, all, something 뒤에서 자주 생략.", "All I need is coffee.", "내게 필요한 건 커피뿐이야."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:omitting-relative-pronoun"], ko: "그녀는 내가 가장 믿는 사람이야.",
        words: ["She's", "the", "person", "I", "trust", "most"], answers: ["She's the person I trust most"],
        feedback: fb("the person (who) I trust most.", "the person I trust most", "목적격 who 생략.", "He's the friend I call first.", "그는 내가 제일 먼저 전화하는 친구야."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:omitting-relative-pronoun"], source: "엄마가 만드는 음식이 세상에서 제일 맛있어.",
        answers: ["The food my mom makes is the most delicious in the world", "The food my mom makes is the best in the world", "The food that my mom makes is the most delicious in the world", "The food my mother makes is the best in the world", "The food my mom makes is the tastiest in the world", "The food my mom cooks is the best in the world", "The food my mother makes is the most delicious in the world"],
        feedback: fb("The food (that) my mom makes | is …", "The food my mom makes is …", "관계절 안에 it을 넣지 마세요.", "The coffee this café makes is great.", "이 카페가 만드는 커피는 훌륭해."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 3 exam", titleKo: "3단원 시험",
    objective: "B1 3단원의 사물·발명 어휘, 제한적 관계절, where / whose, 관계대명사 생략, 의미 단위 끊어 읽기, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:defining-relative-clauses"], sentence: "A thermometer is a device ___ measures temperature.",
        answers: ["that", "which"], traps: { who: "기기는 사물이므로 that / which.", where: "where는 장소를 꾸밉니다." },
        feedback: fb("사물 + that / which + 동사.", "a device that measures …", "정의 문장의 기본.", "A ruler is a tool that measures length.", "자는 길이를 재는 도구다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:where-whose"], prompt: "That's the restaurant ___ we had our first date.",
        options: [
          { text: "which", why: "we had our first date는 완전한 절입니다." },
          { text: "where", why: "정답." },
          { text: "whose", why: "소유 관계가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("장소 + 완전한 절 = where.", "the restaurant where we had …", "빠진 것이 있으면 which / that.", "the park where we played", "우리가 놀던 공원"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:defining-relative-clauses"], sentence: "The laptop that I bought it last week is already broken.",
        answers: ["The laptop that I bought last week is already broken", "The laptop I bought last week is already broken", "The laptop which I bought last week is already broken"],
        feedback: fb("관계절 안에서 it을 반복하지 않습니다.", "The laptop (that) I bought last week …", "목적격 that은 생략 가능.", "The shoes I bought are too small.", "내가 산 신발이 너무 작아."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:discover"], sentence: "Scientists have ___ a new planet near our solar system.",
        answers: ["discovered", "found"], traps: { invented: "행성은 이미 존재하던 것이므로 discover.", discover: "have 뒤에는 과거분사입니다." },
        feedback: fb("존재하던 것 = discover.", "discover a new planet", "invent는 새로 만든 것.", "They discovered gold in the river.", "그들은 강에서 금을 발견했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:material"], prompt: "Paper is made ___ wood.",
        options: [
          { text: "of", why: "재료의 모양이 바뀌었으므로 from이 더 자연스럽습니다." },
          { text: "from", why: "정답. 재료가 변형된 경우." },
          { text: "by", why: "by 뒤에는 행위자가 옵니다." },
        ],
        answer: 1,
        feedback: fb("변형된 재료 = made from, 그대로 보이는 재료 = made of.", "Paper is made from wood.", "This table is made of wood.", "Wine is made from grapes.", "와인은 포도로 만든다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:where-whose"], instruction: "Join with 'whose'.", source: "I know a man. His dog can open doors.",
        answers: ["I know a man whose dog can open doors"],
        feedback: fb("His → whose + 명사.", "a man whose dog can …", "whose 뒤에는 명사.", "a girl whose hair is red", "머리가 빨간 소녀"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:thought-groups"],
        audio: "The woman I helped | thanked me.", options: ["The woman thanked me.", "I thanked the woman."], answers: ["The woman thanked me."],
        feedback: fb("쉼(|) 앞이 주어 전체입니다.", "The woman I helped | thanked me.", "생략된 관계절 + 본동사.", "The man I called | didn't answer.", "내가 전화한 남자는 받지 않았다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: INVENTIONS, question: "When did refrigerators become common in American homes?",
        options: [
          { text: "In the 1900s", why: "세탁기 문단의 시기입니다." },
          { text: "In the 1930s", why: "정답: 'which became common in American homes in the 1930s'" },
          { text: "In 2007", why: "아이폰이 나온 해입니다." },
        ],
        answer: 1,
        feedback: fb("쉼표 + which 절이 추가 정보를 줍니다.", "The refrigerator, which became common …", "연도 정보를 정확히 짝지으세요.", "Seoul, which is the capital, is huge.", "수도인 서울은 거대하다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:thought-groups", "speaking"],
        target: "The invention that changed my life the most was the internet.",
        feedback: fb("the most 뒤에서 쉬고, 본동사 was로 이어집니다.", "The inVENtion that CHANGED my LIFE the MOST ↗ | was the INternet ↘", "긴 주어 뒤 쉼.", "The person who helped me most was my teacher.", "나를 가장 많이 도와준 사람은 선생님이었다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:defining-relative-clauses", "vocab:tool"], source: "망치는 못을 박는 데 쓰는 도구다.",
        answers: ["A hammer is a tool that you use to hit nails", "A hammer is a tool that is used to hit nails", "A hammer is a tool for hitting nails", "A hammer is a tool that we use to hit nails", "A hammer is a tool which you use to hit nails", "A hammer is a tool you use to hit nails", "A hammer is a tool used for hitting nails", "A hammer is a tool that hits nails"],
        feedback: fb("정의: A is a tool that you use to …", "a tool that you use to hit nails", "a tool for -ing도 가능.", "Scissors are a tool for cutting paper.", "가위는 종이를 자르는 도구다."),
      },
    ],
  },
];
