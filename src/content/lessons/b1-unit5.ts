import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u5";

const KIMCHI =
  "The history of kimchi\nKimchi is eaten at almost every Korean meal, but the red, spicy kimchi that is known around the world today is quite new. Early kimchi was made more than 2,000 years ago. At that time, vegetables were simply salted and stored in clay pots so that they could be eaten during the long winter.\nRed pepper was not used in kimchi until the 18th century. Chili peppers were brought to Korea from the Americas, probably by traders, in the late 1500s. Over the next 200 years, they slowly became popular, and red kimchi was born. Napa cabbage, which is used for most kimchi today, was only grown widely in Korea in the 1800s.\nTraditionally, kimchi was made by whole families together in late autumn. This event, called gimjang, is still practiced today and was added to UNESCO's list of Intangible Cultural Heritage in 2013.\nToday, more than 200 kinds of kimchi can be found. Much of it is produced in factories, and kimchi is exported to over 80 countries. However, many people say that homemade kimchi can never be replaced.";

export const b1Unit5: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Production and manufacturing", titleKo: "생산과 제조 어휘",
    objective: "제품이 만들어지고 거래되는 과정을 말하는 단어(produce, product, manufacture, export, import, assemble)를 익힙니다.",
    vocabIds: ["produce", "product", "manufacture", "export", "import", "assemble"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:export", "vocab:import"], prompt: "Korea buys most of its oil from other countries. Korea ___ oil.",
        options: [
          { text: "exports", why: "export는 다른 나라에 파는 것입니다." },
          { text: "imports", why: "정답. 다른 나라에서 사 오는 것." },
          { text: "produces", why: "직접 생산하는 것이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("import = 수입, export = 수출.", "import A from B / export A to B", "im- = 안으로, ex- = 밖으로.", "Korea exports cars to the US.", "한국은 미국에 자동차를 수출한다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:product"], sentence: "The company will launch a new ___ next month.",
        answers: ["product"], traps: { produce: "a new 뒤에는 명사 product가 필요합니다.", production: "출시하는 '제품'은 product입니다." },
        feedback: fb("product = 제품, produce = 생산하다, production = 생산.", "launch a new product", "강세: PROD-uct.", "This product is very popular.", "이 제품은 아주 인기가 있다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:assemble"], sentence: "It took me three hours to ___ this bookshelf.",
        answers: ["assemble", "build", "put together"], traps: { assembly: "to 뒤에는 동사원형이 필요합니다.", produce: "가구를 '조립하다'는 assemble / put together." },
        feedback: fb("assemble = put together = 조립하다.", "assemble furniture", "assembly line = 조립 라인.", "The desk was easy to put together.", "책상은 조립하기 쉬웠다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:produce"], sentence: "This factory is producting 500 cars a day.",
        answers: ["This factory is producing 500 cars a day", "This factory produces 500 cars a day"],
        feedback: fb("produce + -ing = producing.", "produces / is producing", "e로 끝나면 e를 빼고 -ing.", "They're producing a new model.", "그들은 신모델을 생산하고 있다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:export"], prompt: "Where is the stress in the NOUN 'export'? 'Cars are our biggest export.'",
        options: [
          { text: "EX-port", why: "정답. 명사는 첫 음절 강세." },
          { text: "ex-PORT", why: "그것은 동사의 강세입니다." },
          { text: "Both are equal", why: "강세 위치로 품사가 구별됩니다." },
        ],
        answer: 0,
        feedback: fb("명사 EXport / 동사 exPORT.", "our biggest EXport / We exPORT cars.", "import, record, present도 같은 규칙.", "IMports have increased.", "수입이 늘었다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:manufacture"], ko: "그 회사는 베트남에서 휴대폰 부품을 제조한다.",
        words: ["The", "company", "manufactures", "phone", "parts", "in", "Vietnam"], answers: ["The company manufactures phone parts in Vietnam"],
        feedback: fb("manufacture = 공장에서 대량으로 제조하다.", "manufactures phone parts", "manufacturer = 제조업체.", "Hyundai is a car manufacturer.", "현대는 자동차 제조업체다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:produce", "vocab:export"], source: "한국은 반도체를 생산하고 전 세계로 수출한다.",
        answers: ["Korea produces semiconductors and exports them all over the world", "Korea produces semiconductors and exports them around the world", "Korea produces chips and exports them all over the world", "Korea produces semiconductors and exports them to the world", "Korea makes semiconductors and exports them all over the world", "Korea produces semiconductors and exports them worldwide"],
        feedback: fb("produce + 목적어, export + them(목적어 반복 대신 대명사).", "produces … and exports them all over the world", "all over the world = 전 세계로.", "We grow apples and sell them online.", "우리는 사과를 재배해서 온라인으로 판다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present and past passive", titleKo: "현재·과거 수동태",
    objective: "is / are + p.p.와 was / were + p.p.로 제품, 역사, 사건을 객관적으로 설명하고, 자동사에는 수동태를 쓰지 않습니다.",
    grammarTopicId: "present-past-passive",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:present-past-passive"], sentence: "English ___ spoken in many countries.",
        answers: ["is"], traps: { are: "English는 단수입니다.", was: "현재의 사실이므로 is." },
        feedback: fb("현재 수동태 = is / are + p.p.", "English is spoken …", "speak - spoke - spoken.", "Korean is spoken in Korea.", "한국어는 한국에서 쓰인다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:present-past-passive"], prompt: "This bridge ___ in 1900.",
        options: [
          { text: "built", why: "다리가 스스로 짓지 않습니다. 수동태가 필요합니다." },
          { text: "was built", why: "정답." },
          { text: "was build", why: "be 뒤에는 과거분사(built)." },
        ],
        answer: 1,
        feedback: fb("과거 수동태 = was / were + p.p.", "was built in 1900", "build - built - built.", "The church was built 300 years ago.", "그 교회는 300년 전에 지어졌다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:present-past-passive"], sentence: "The window was broke by the wind.",
        answers: ["The window was broken by the wind"],
        feedback: fb("be + 과거분사: broken.", "was broken", "break - broke - broken.", "My phone was broken.", "내 폰이 망가졌다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:present-past-passive"], sentence: "The accident was happened at 9 p.m.",
        answers: ["The accident happened at 9 p.m", "The accident happened at 9 p.m.", "The accident happened at 9 pm"],
        feedback: fb("happen은 목적어가 없는 동사라 수동태가 없습니다.", "The accident happened.", "die, arrive, happen + 수동태 ✗.", "What happened?", "무슨 일이야?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:present-past-passive"], instruction: "Rewrite in the passive.", source: "Someone stole my bike last night.",
        answers: ["My bike was stolen last night"],
        feedback: fb("행위자를 모르면 by someone을 쓰지 않습니다.", "My bike was stolen last night.", "steal - stole - stolen.", "My car was damaged.", "내 차가 손상되었다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:present-past-passive"], ko: "이 사진들은 어디서 찍혔어?",
        words: ["Where", "were", "these", "photos", "taken"], answers: ["Where were these photos taken"],
        feedback: fb("의문사 + be + 주어 + p.p.?", "Where were these photos taken?", "take - took - taken.", "When was it made?", "그건 언제 만들어졌어?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-past-passive"], source: "한글은 1443년에 만들어졌다.",
        answers: ["Hangeul was created in 1443", "Hangul was created in 1443", "Hangeul was invented in 1443", "Hangul was invented in 1443", "Hangeul was made in 1443", "Hangul was made in 1443", "The Korean alphabet was created in 1443"],
        feedback: fb("역사적 사실 = 과거 수동태.", "Hangeul was created in 1443.", "대상(한글)에 초점.", "The Great Wall was built over centuries.", "만리장성은 수 세기에 걸쳐 지어졌다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: past participle endings", titleKo: "발음: 과거분사 어미",
    objective: "-ed의 세 가지 소리와 -en의 약한 [은] 소리를 정확히 내고, 수동태의 약한 was / were / be를 살려 자연스러운 리듬으로 말합니다.",
    pronunciationId: "participle-endings",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:participle-endings"], prompt: "Which word ends with an extra syllable /ɪd/?",
        options: [
          { text: "washed", why: "/t/ 소리입니다: [와쉬트]." },
          { text: "painted", why: "정답. t로 끝나는 동사 + ed = /ɪd/." },
          { text: "cleaned", why: "/d/ 소리입니다: [클린드]." },
        ],
        answer: 1,
        feedback: fb("t, d로 끝나는 동사만 -ed가 /ɪd/로 음절이 늘어납니다.", "painted /ɪd/, washed /t/, cleaned /d/", "모든 -ed를 [드]로 읽지 마세요.", "It was decided last week.", "그건 지난주에 결정되었다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:participle-endings"], prompt: "How is 'was' usually pronounced in 'It was made in Korea'?",
        options: [
          { text: "Strong /wɑːz/", why: "강조할 때만 강형입니다." },
          { text: "Weak /wəz/", why: "정답. 수동태의 was는 약하게." },
          { text: "It is silent.", why: "약하지만 소리는 납니다." },
        ],
        answer: 1,
        feedback: fb("수동태 be동사는 약형.", "it wəz MADE in koREa", "MADE와 KOREA에 강세.", "They were built in 1990.", "그것들은 1990년에 지어졌다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:participle-endings", "listening"],
        audio: "My bike was stolen last night.",
        answers: ["My bike was stolen last night.", "My bike was stolen last night"],
        feedback: fb("stolen [스톨른]: -en은 약한 [은].", "my BIKE was STOlen last NIGHT", "was는 약하게.", "My wallet was stolen.", "지갑을 도둑맞았어."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:participle-endings", "listening"],
        audio: "The windows were cleaned.", options: ["The windows were cleaned.", "The windows are clean."], answers: ["The windows were cleaned."],
        feedback: fb("약한 were와 끝의 /d/를 놓치지 마세요.", "the WINdows were CLEANED", "were cleaned (과거 수동) vs are clean (현재 상태).", "The floor was cleaned this morning.", "바닥은 오늘 아침에 청소되었다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:participle-endings", "speaking"],
        target: "This letter was written in 1920.",
        feedback: fb("written [릿은]: t에서 바로 코로 n을 냅니다.", "this LETter was WRITten in nineteen TWENty", "was는 약형 /wəz/.", "The book was written in English.", "그 책은 영어로 쓰였다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:participle-endings", "speaking"],
        target: "Plastic bottles can be recycled.",
        feedback: fb("can be는 [컨비]로 약하게, reCYcled의 -ed는 /d/.", "PLAStic BOTtles can be reCYcled", "조동사 수동태 리듬.", "It can be fixed.", "그건 고칠 수 있어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Describe how something is made", titleKo: "말하기: 제조 과정 설명",
    objective: "음식이나 제품이 만들어지는 과정을 순서어와 수동태(is / are + p.p.)로 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-past-passive"],
        target: "First, the cabbage is cut and salted.",
        feedback: fb("과정 설명 = 순서어 + 현재 수동태.", "First, the cabbage is CUT and SALTed.", "cut - cut - cut.", "Then it is washed.", "그다음 씻는다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-past-passive"],
        target: "What is your favorite food, and what is it made of?", promptKo: "좋아하는 음식과 그 재료를 is made of / from / with로 말하세요.",
        requirements: [
          { pattern: "\\b(is|are) made (of|from|with)\\b", label: "is made of / from / with" },
        ],
        feedback: fb("재료 = be made of / from / with.", "Bibimbap is made with rice, vegetables and egg.", "made from은 원료가 변형된 경우.", "Tteok is made from rice.", "떡은 쌀로 만든다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-past-passive"],
        target: "How is it made? Describe the first two steps.", promptKo: "First, … Then, … 순서어와 수동태로 처음 두 단계를 설명하세요.",
        requirements: [
          { pattern: "\\b(first|then|next|after that)\\b", label: "순서어" },
          { pattern: "\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b", label: "현재 수동태 (is + p.p.)" },
        ],
        feedback: fb("First, … is + p.p. Then, … are + p.p.", "First, the rice is cooked. Then, the vegetables are fried.", "수동태로 대상에 초점.", "First, the water is boiled.", "먼저 물을 끓인다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-passive"],
        target: "Can it be made at home, or should it be bought?", promptKo: "can be / should be + p.p.로 집에서 만들 수 있는지 말하세요.",
        requirements: [
          { pattern: "\\b(can|can't|cannot|should|shouldn't|must|could) be (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b", label: "조동사 + be + p.p." },
        ],
        feedback: fb("조동사 + be + p.p.", "It can be made at home easily.", "can is made ✗.", "It should be eaten fresh.", "신선할 때 먹어야 한다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:product"],
        target: "Look at something near you. Where was it made, and who was it made by?", promptKo: "주변 물건 하나가 어디서(made in), 누가(made by) 만들었는지 과거 수동태로 말하세요.",
        requirements: [
          { pattern: "\\b(was|were) made\\b", label: "was / were made" },
          { pattern: "\\b(in|by)\\b", label: "in (장소) / by (회사)" },
        ],
        feedback: fb("made in + 장소, made by + 회사/사람.", "My phone was made in Vietnam by Samsung.", "장소는 in, 만든 주체는 by.", "This sweater was made by my grandmother.", "이 스웨터는 할머니가 만드셨다."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:present-past-passive"],
        audio: "Next, the dough is shaped and baked for twenty minutes.",
        answers: ["Next, the dough is shaped and baked for twenty minutes", "Next the dough is shaped and baked for twenty minutes", "Next, the dough is shaped and baked for 20 minutes"],
        feedback: fb("is shaped and baked: be동사 하나에 과거분사 두 개.", "is shaped and baked", "dough = 반죽.", "The bread is cut and served.", "빵을 잘라서 낸다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Crime and news", titleKo: "사건 뉴스 어휘",
    objective: "범죄 뉴스에서 자주 쓰는 단어(steal, arrest, thief, robbery, suspect, victim)를 수동태와 함께 익힙니다.",
    vocabIds: ["steal", "arrest", "thief", "robbery", "suspect", "victim"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:steal"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Someone robbed my phone.", why: "rob 뒤에는 사람이나 장소가 옵니다." },
          { text: "Someone stole my phone.", why: "정답. steal + 물건." },
          { text: "Someone stealed my phone.", why: "steal은 불규칙: stole." },
        ],
        answer: 1,
        feedback: fb("steal + 물건 / rob + 사람·장소.", "They stole my phone. / They robbed me.", "steal - stole - stolen.", "They robbed a bank.", "그들은 은행을 털었다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:arrest"], sentence: "The man was ___ for drunk driving.",
        answers: ["arrested", "caught", "stopped"], traps: { arrest: "was 뒤에는 과거분사.", robbed: "rob은 강도질하다입니다." },
        feedback: fb("be arrested for + 이유.", "was arrested for drunk driving", "by the police는 보통 생략.", "Two men were arrested.", "두 남자가 체포되었다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:thief"], sentence: "Two thiefs broke into the shop.",
        answers: ["Two thieves broke into the shop"],
        feedback: fb("thief의 복수는 thieves (f → ves).", "thieves", "knife → knives, leaf → leaves.", "The thieves were caught.", "도둑들이 잡혔다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:victim"], sentence: "The ___ of the robbery was taken to hospital.",
        answers: ["victim"], traps: { suspect: "병원에 간 것은 피해자입니다.", thief: "병원에 간 것은 피해자입니다." },
        feedback: fb("victim = 피해자, suspect = 용의자.", "the victim of the robbery", "뉴스의 핵심 어휘.", "The victim was not seriously hurt.", "피해자는 크게 다치지 않았다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:suspect"], prompt: "'The police have arrested a SUSpect.' Here 'suspect' is a…",
        options: [
          { text: "noun (a person)", why: "정답. 첫 음절 강세 = 명사(용의자)." },
          { text: "verb", why: "동사는 susPECT로 둘째 음절 강세." },
          { text: "adjective", why: "관사 a 뒤에서 문장의 목적어가 되므로 명사입니다. 형용사라면 뒤에 꾸밀 명사가 있어야 합니다." },
        ],
        answer: 0,
        feedback: fb("명사 SUSpect / 동사 susPECT.", "a SUSpect / I susPECT …", "강세로 품사가 바뀌는 단어.", "I suspect something is wrong.", "뭔가 잘못된 것 같아."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:robbery"], ko: "그 강도 사건은 방범 카메라에 찍혔다.",
        words: ["The", "robbery", "was", "caught", "on", "a", "security", "camera"], answers: ["The robbery was caught on a security camera", "The robbery was caught on security camera"],
        feedback: fb("be caught on camera = 카메라에 찍히다.", "was caught on a security camera", "rob → robber → robbery.", "It was caught on video.", "영상에 찍혔다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:steal", "vocab:arrest"], source: "도둑은 사흘 뒤에 체포되었다.",
        answers: ["The thief was arrested three days later", "The thief was caught three days later", "The thief was arrested 3 days later", "Three days later, the thief was arrested", "The thief was arrested after three days"],
        feedback: fb("과거 수동태 + later = ~후에.", "was arrested three days later", "by the police 생략.", "He was found two hours later.", "그는 두 시간 뒤에 발견되었다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "by + agent", titleKo: "by + 행위자",
    objective: "행위자가 중요한 새 정보일 때만 by를 쓰고, 도구는 with, 재료·원료·장소는 made of / from / in으로 구별합니다.",
    grammarTopicId: "by-agent",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:by-agent"], prompt: "Which sentence sounds MOST natural?",
        options: [
          { text: "Rice is eaten by people in Asia.", why: "by people은 정보가 없어 어색합니다." },
          { text: "Rice is eaten all over Asia.", why: "정답." },
          { text: "People eat rice by Asia.", why: "문법이 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("행위자가 일반적인 사람들이면 생략.", "Rice is eaten all over Asia.", "by someone / by people ✗.", "Kimchi is eaten every day in Korea.", "김치는 한국에서 매일 먹는다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:by-agent"], sentence: "The Mona Lisa was painted ___ Leonardo da Vinci.",
        answers: ["by"], traps: { with: "with는 도구입니다. 화가는 by.", from: "행위자는 by." },
        feedback: fb("누가 했는지가 중요하면 by + 행위자.", "painted by Leonardo da Vinci", "작가·화가·발명가 = by.", "This song was written by IU.", "이 노래는 아이유가 썼다."),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:by-agent"], sentence: "The door was opened ___ a credit card.",
        answers: ["with"], traps: { by: "도구는 with입니다.", from: "도구는 with입니다." },
        feedback: fb("도구 = with.", "opened with a credit card", "사람 = by, 도구 = with.", "It was cut with a knife.", "그건 칼로 잘렸다."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:by-agent"], sentence: "This shirt was made from cotton by Vietnam.",
        answers: ["This shirt was made of cotton in Vietnam", "This shirt was made from cotton in Vietnam"],
        feedback: fb("장소는 made in.", "made of cotton in Vietnam", "of(재료) / in(장소) / by(만든 사람).", "This bag is made of leather in Italy.", "이 가방은 이탈리아에서 가죽으로 만들어졌다."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:by-agent"], prompt: "Wine is made ___ grapes.",
        options: [
          { text: "of", why: "포도의 모양이 남아 있지 않으므로 from." },
          { text: "from", why: "정답. 원료가 변형됨." },
          { text: "by", why: "by는 만든 사람입니다." },
        ],
        answer: 1,
        feedback: fb("원료가 변형되면 made from.", "Wine is made from grapes.", "보이는 재료는 made of.", "Cheese is made from milk.", "치즈는 우유로 만든다."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:by-agent"], instruction: "Rewrite in the passive. Keep the agent only if it is important.", source: "The police arrested the thief.",
        answers: ["The thief was arrested", "The thief was arrested by the police"],
        feedback: fb("경찰이 체포하는 것은 뻔하므로 보통 생략.", "The thief was arrested.", "by the police도 틀리지는 않습니다.", "The road was closed.", "도로가 폐쇄되었다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:by-agent"], source: "이 쿠키는 내 딸이 만들었어.",
        answers: ["These cookies were made by my daughter", "This cookie was made by my daughter", "My daughter made these cookies", "These cookies were baked by my daughter", "My daughter made this cookie"],
        feedback: fb("만든 사람이 중요한 정보 = by.", "were made by my daughter", "능동태도 자연스럽습니다.", "This cake was made by my son.", "이 케이크는 아들이 만들었다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: the history of kimchi", titleKo: "읽기: 김치의 역사",
    objective: "김치의 역사에 관한 설명문을 읽고 수동태로 전달되는 시기, 방법, 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:present-past-passive"], passage: KIMCHI, question: "Why were vegetables salted and stored in early times?",
        options: [
          { text: "So they could be eaten during the winter", why: "정답: 'so that they could be eaten during the long winter.'" },
          { text: "To sell them abroad", why: "수출은 오늘날의 이야기입니다. so that 뒤의 eaten during the long winter가 목적입니다." },
          { text: "Because salt was cheap", why: "소금값은 나오지 않습니다. so that(~하기 위해) 뒤에서 목적을 찾으세요." },
        ],
        answer: 0,
        feedback: fb("so that + can/could be + p.p. = ~될 수 있도록.", "so that they could be eaten", "목적을 나타내는 구조.", "Food was dried so that it could be kept longer.", "음식을 오래 보관하려고 말렸다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:present-past-passive"], passage: KIMCHI, question: "When was red pepper first used in kimchi?",
        options: [
          { text: "2,000 years ago", why: "그때의 김치에는 고추가 없었습니다." },
          { text: "In the 18th century", why: "정답: 'Red pepper was not used in kimchi until the 18th century.'" },
          { text: "In 2013", why: "유네스코 등재 연도입니다." },
        ],
        answer: 1,
        feedback: fb("not … until = ~이 되어서야 비로소.", "was not used until the 18th century", "18세기에 처음 쓰였다는 뜻.", "I didn't know until yesterday.", "어제서야 알았어."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:by-agent"], passage: KIMCHI, question: "How did chili peppers probably come to Korea?",
        options: [
          { text: "They were brought by traders.", why: "정답: 'Chili peppers were brought to Korea … probably by traders.'" },
          { text: "They were grown in Korea first.", why: "아메리카 대륙에서 왔습니다." },
          { text: "They were sent by UNESCO.", why: "UNESCO는 2013년 김장을 유산에 올린 기관입니다. 고추는 상인(traders)이 들여왔습니다." },
        ],
        answer: 0,
        feedback: fb("by + 행위자가 새로운 정보입니다.", "were brought … by traders", "probably = 아마.", "It was probably built by monks.", "그건 아마 승려들이 지었을 것이다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: KIMCHI, question: "What is 'gimjang'?",
        options: [
          { text: "A kind of red pepper", why: "고추가 아니라 가족이 함께 김치를 담그는 행사(event)입니다. called 앞뒤를 보세요." },
          { text: "A traditional event where families make kimchi together", why: "정답." },
          { text: "A kimchi factory", why: "공장은 오늘날의 생산을 말할 때 나옵니다. gimjang은 This event가 가리키는 가족 행사입니다." },
        ],
        answer: 1,
        feedback: fb("This event, called gimjang: 바로 앞 문장이 설명합니다.", "This event, called gimjang, …", "called = ~라고 불리는.", "a dish called bibimbap", "비빔밥이라는 요리"),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:modal-passive"], passage: KIMCHI, question: "What do many people believe about homemade kimchi?",
        options: [
          { text: "It can never be replaced.", why: "정답: 'homemade kimchi can never be replaced.'" },
          { text: "It should be exported.", why: "수출은 공장 김치 이야기입니다. 집김치는 can never be replaced, 대신할 수 없다고 했습니다." },
          { text: "It is made in factories.", why: "공장 김치와 대조됩니다." },
        ],
        answer: 0,
        feedback: fb("can never be replaced = 결코 대체될 수 없다.", "can never be + p.p.", "조동사 수동태.", "Your smile can't be replaced.", "네 미소는 대체할 수 없어."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:present-past-passive"], source: "Much of it is produced in factories, and kimchi is exported to over 80 countries.",
        answers: ["그중 많은 양이 공장에서 생산되고, 김치는 80개국 이상으로 수출된다", "많은 김치가 공장에서 생산되며 80개 이상의 나라로 수출된다", "그것의 상당 부분은 공장에서 생산되고 김치는 80개국 넘게 수출된다", "대부분 공장에서 생산되고, 김치는 80개가 넘는 나라에 수출된다", "그중 많은 것이 공장에서 만들어지고 김치는 80여 개국 이상에 수출된다"],
        feedback: fb("현재 수동태 두 개가 and로 연결되었습니다.", "is produced … is exported", "over = ~ 이상.", "It is sold in over 50 countries.", "그것은 50개국 이상에서 판매된다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: a factory tour", titleKo: "듣기: 공장 견학",
    objective: "초콜릿 공장 견학 안내를 듣고 생산 과정의 순서, 수동태로 설명되는 단계, 안전 규칙을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:present-past-passive"],
        audio: "This factory was opened in 1985, and it produces two million bars a year.",
        answers: ["This factory was opened in 1985, and it produces two million bars a year", "This factory was opened in 1985 and it produces two million bars a year", "This factory was opened in 1985, and it produces 2 million bars a year"],
        feedback: fb("과거 수동태 + 현재 능동태.", "was opened in 1985 / produces …", "공장 자체가 생산하므로 능동.", "The shop was opened last year.", "그 가게는 작년에 문을 열었다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:import"],
        audio: "The cocoa beans are imported from Ghana and roasted here.", options: ["The beans come from Ghana.", "The beans are grown at the factory.", "The beans are exported to Ghana."], answers: ["The beans come from Ghana."],
        feedback: fb("be imported from = ~에서 수입되다.", "are imported from Ghana and roasted here", "roast = 볶다.", "The coffee is imported from Brazil.", "그 커피는 브라질에서 수입된다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:present-past-passive"],
        audio: "After that, the chocolate is poured into moulds and cooled.", options: ["The chocolate is put into shapes and made cold.", "The chocolate is eaten.", "The chocolate is heated again."], answers: ["The chocolate is put into shapes and made cold."],
        feedback: fb("is poured … and cooled.", "poured into moulds", "mould = 틀.", "The cake is cooled for an hour.", "케이크를 한 시간 동안 식힌다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:modal-passive"],
        audio: "Hairnets must be worn at all times in this area.",
        answers: ["Hairnets must be worn at all times in this area", "Hairnets must be worn at all times in this area."],
        feedback: fb("must be + p.p. = 반드시 ~되어야 한다 (규칙).", "must be worn", "wear - wore - worn.", "Helmets must be worn.", "헬멧을 반드시 착용해야 합니다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:assemble"],
        audio: "Finally, the bars are packed by machines and sent to shops.", options: ["Workers pack the bars by hand.", "Machines pack the bars.", "The bars are kept at the factory."], answers: ["Machines pack the bars."],
        feedback: fb("by machines = 기계가 (행위자).", "are packed by machines", "by + 행위자가 새로운 정보.", "The boxes are moved by robots.", "상자는 로봇이 옮긴다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-past-passive"],
        target: "Now you're the tour guide. Explain the steps of making chocolate in your own words.", promptKo: "들은 내용을 바탕으로 초콜릿 생산 과정을 순서어와 수동태로 세 단계 이상 설명하세요.",
        requirements: [
          { pattern: "\\b(first|then|next|after that|finally)\\b", label: "순서어" },
          { pattern: "\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b[\\s\\S]*\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b", label: "현재 수동태 두 번 이상" },
        ],
        feedback: fb("First, … are + p.p. Then, … is + p.p. Finally, …", "First, the beans are imported and roasted. Then, the chocolate is poured into moulds. Finally, the bars are packed.", "과정 = 현재 수동태.", "Then the bars are wrapped and sent to shops.", "그다음 바를 포장해서 가게로 보낸다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a process description", titleKo: "쓰기: 과정 설명문",
    objective: "음식이나 제품이 만들어지는 과정을 도입, 순서어, 수동태, 마무리로 구성된 설명문으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:present-past-passive"], prompt: "Which sentence is best for a FORMAL process description?",
        options: [
          { text: "You cut the cabbage and then you put salt on it.", why: "대화체이고 you가 반복됩니다." },
          { text: "The cabbage is cut and salted.", why: "정답. 수동태로 간결하고 객관적입니다." },
          { text: "I like cutting cabbage.", why: "과정이 아니라 의견입니다." },
        ],
        answer: 1,
        feedback: fb("설명문은 수동태로 대상에 초점을 맞춥니다.", "The cabbage is cut and salted.", "you를 반복하지 않습니다.", "The milk is heated to 70°C.", "우유를 70도로 가열한다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:present-past-passive"], sentence: "Then the vegetables washed and mixed with the sauce.",
        answers: ["Then the vegetables are washed and mixed with the sauce", "Then, the vegetables are washed and mixed with the sauce"],
        feedback: fb("수동태에는 be동사가 필요합니다.", "the vegetables are washed and mixed", "복수 주어 = are.", "Then the rice is washed.", "그다음 쌀을 씻는다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:present-past-passive", "grammar:modal-passive"],
        prompt: "Describe how a food or product is made (7–9 sentences).",
        promptKo: "음식이나 제품 하나가 만들어지는 과정을 7~9문장으로 설명하세요. 도입 문장, 순서어(First / Then / After that / Finally), 현재 수동태 세 번 이상, 조동사 수동태(can be / should be / must be) 한 번, 재료(made from / made of)를 넣으세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\b(first|then|after that|next|finally)\\b", label: "순서어" },
          { pattern: "\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b[\\s\\S]*\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b[\\s\\S]*\\b(is|are) (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b", label: "현재 수동태 세 번 이상" },
          { pattern: "\\b(can|should|must|could|has to|have to) be (\\w+(ed|en|t|ght)|made|sold|held|built|paid|kept|found|done|put|cut|sent|read|said)\\b", label: "조동사 수동태" },
          { pattern: "\\bmade (from|of|with)\\b", label: "made from / of" },
        ],
        sample: "Tofu is a healthy food that is made from soybeans. First, the soybeans are washed and soaked in water overnight. Then they are ground into a smooth paste with fresh water. After that, the paste is boiled and the liquid is separated from the solids. This liquid is called soy milk. Next, a special salt is added, and the milk slowly turns solid. Finally, the soft tofu is pressed into blocks. Fresh tofu should be kept in cold water and can be eaten within a few days.",
        feedback: fb("도입(무엇인지) → 순서어 + 수동태 단계 → 보관·사용법(조동사 수동태)으로 마무리합니다.", "X is made from … First, … are … Then … is … Finally … It should be kept …", "be동사와 과거분사를 모두 확인하세요.", "It must be stored in a cool place.", "서늘한 곳에 보관해야 한다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Passive with modals", titleKo: "조동사 수동태",
    objective: "can / must / should / will / might + be + p.p.로 규칙, 가능성, 미래, 의견을 수동태로 말합니다.",
    grammarTopicId: "modal-passive",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:modal-passive"], sentence: "Glass bottles can ___ recycled many times.",
        answers: ["be"], traps: { is: "조동사 뒤에는 원형 be.", been: "can been ✗. can be + p.p." },
        feedback: fb("조동사 + be + p.p.", "can be recycled", "be 원형.", "It can be fixed.", "그건 고칠 수 있어."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:modal-passive"], prompt: "Choose the correct sign.",
        options: [
          { text: "Phones must turned off.", why: "휴대폰은 '꺼지는' 대상이므로 수동태입니다. must 뒤에 be가 있어야 합니다: must be turned off." },
          { text: "Phones must be turned off.", why: "정답." },
          { text: "Phones must are turned off.", why: "조동사 뒤에는 원형 be." },
        ],
        answer: 1,
        feedback: fb("must be + p.p. = 규칙.", "must be turned off", "안내문에 자주 쓰임.", "Bags must be left here.", "가방은 여기 두어야 합니다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:modal-passive"], sentence: "The results will be announce tomorrow.",
        answers: ["The results will be announced tomorrow"],
        feedback: fb("be 뒤에는 과거분사.", "will be announced", "announce → announced.", "The winner will be chosen soon.", "우승자가 곧 선정될 것이다."),
      },
      {
        id: `${U}-l10-e4`, type: "transform", tags: ["grammar:modal-passive"], instruction: "Rewrite in the passive.", source: "You should take this medicine after meals.",
        answers: ["This medicine should be taken after meals"],
        feedback: fb("should + be + taken.", "This medicine should be taken after meals.", "take - took - taken.", "Water should be drunk often.", "물을 자주 마셔야 한다."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:modal-passive"], prompt: "'The match ___ because of the storm.' (It's possible, not certain.)",
        options: [
          { text: "might be cancelled", why: "정답. 가능성 + 수동." },
          { text: "might cancel", why: "경기가 스스로 취소하지 않습니다. 수동태가 필요합니다." },
          { text: "might cancelled", why: "경기는 '취소되는' 대상이므로 might 뒤에 be가 있어야 합니다: might be cancelled." },
        ],
        answer: 0,
        feedback: fb("might be + p.p. = ~될지도 모른다.", "might be cancelled", "확신의 정도 + 수동.", "The flight might be delayed.", "비행기가 지연될지도 몰라."),
      },
      {
        id: `${U}-l10-e6`, type: "fill", tags: ["grammar:modal-passive"], sentence: "In my opinion, smoking should be ___ in all parks.",
        answers: ["banned", "forbidden", "prohibited"], traps: { ban: "be 뒤에는 과거분사.", banning: "be + p.p.입니다." },
        feedback: fb("should be + p.p.로 의견을 객관적으로.", "should be banned", "ban → banned (n 두 개).", "More trees should be planted.", "나무를 더 심어야 한다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:modal-passive"], source: "이 양식은 부모님이 서명해야 합니다.",
        answers: ["This form must be signed by a parent", "This form must be signed by your parents", "This form has to be signed by a parent", "This form must be signed by parents", "This form needs to be signed by a parent", "This form must be signed by your parent", "This form should be signed by a parent", "This form has to be signed by your parents"],
        feedback: fb("must be + p.p. + by + 행위자.", "must be signed by a parent", "누가 서명하는지가 중요하므로 by.", "It must be paid by Friday.", "금요일까지 지불해야 합니다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 5 exam", titleKo: "5단원 시험",
    objective: "B1 5단원의 생산·사건 어휘, 현재·과거 수동태, by + 행위자, 조동사 수동태, 과거분사 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:present-past-passive"], sentence: "These phones ___ made in Vietnam.",
        answers: ["are", "were"], traps: { is: "phones는 복수입니다.", made: "수동태에는 be동사가 필요합니다." },
        feedback: fb("복수 주어 + are + p.p.", "These phones are made in Vietnam.", "be동사를 빠뜨리지 마세요.", "These shoes are made in Italy.", "이 신발은 이탈리아산이다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:present-past-passive"], prompt: "My wallet ___ on the subway yesterday.",
        options: [
          { text: "stole", why: "지갑이 훔친 것이 아니라 도둑맞은 것입니다." },
          { text: "was stolen", why: "정답." },
          { text: "was stole", why: "과거분사는 stolen." },
        ],
        answer: 1,
        feedback: fb("과거 수동태 = was + p.p.", "was stolen", "행위자를 모르면 by 생략.", "My bag was taken.", "내 가방을 누가 가져갔다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:modal-passive"], sentence: "This room must cleaned every day.",
        answers: ["This room must be cleaned every day"],
        feedback: fb("조동사 + be + p.p.", "must be cleaned", "be를 빠뜨리지 마세요.", "It must be done today.", "오늘 끝내야 합니다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:arrest"], sentence: "Two suspects were ___ after the robbery.",
        answers: ["arrested", "caught"], traps: { stolen: "용의자는 '체포'됩니다.", arrest: "were 뒤에는 과거분사." },
        feedback: fb("be arrested = 체포되다.", "were arrested", "suspect = 용의자.", "The thief was caught.", "도둑이 잡혔다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:by-agent"], prompt: "Which sentence uses 'by' correctly?",
        options: [
          { text: "The letter was written by a pen.", why: "by 뒤에는 행위자(사람)가 옵니다. 펜은 도구이므로 with a pen이라고 씁니다." },
          { text: "Harry Potter was written by J.K. Rowling.", why: "정답. 작가 = 중요한 행위자." },
          { text: "Rice is grown by people in Korea.", why: "by people은 불필요합니다." },
        ],
        answer: 1,
        feedback: fb("by + 중요한 행위자, with + 도구.", "written by J.K. Rowling", "불필요한 by는 생략.", "It was designed by a Korean architect.", "한국 건축가가 설계했다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:present-past-passive"], instruction: "Rewrite in the passive.", source: "They export these cars to Europe.",
        answers: ["These cars are exported to Europe"],
        feedback: fb("능동 목적어 → 수동 주어, they 생략.", "These cars are exported to Europe.", "export to + 장소.", "Coffee is imported from Brazil.", "커피는 브라질에서 수입된다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:participle-endings"],
        audio: "It was painted last year.", options: ["It was painted last year.", "It was paint last year."], answers: ["It was painted last year."],
        feedback: fb("painted의 /ɪd/ 음절을 들으세요.", "it was PAINTed last YEAR", "t로 끝나는 동사 + ed = /ɪd/.", "The wall was painted white.", "벽은 흰색으로 칠해졌다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: KIMCHI, question: "When was gimjang added to UNESCO's list?",
        options: [
          { text: "In the 1800s", why: "배추 재배 시기입니다." },
          { text: "In 2013", why: "정답: '… was added to UNESCO's list … in 2013.'" },
          { text: "In the late 1500s", why: "고추가 들어온 시기입니다." },
        ],
        answer: 1,
        feedback: fb("과거 수동태 was added.", "was added to … in 2013", "숫자와 사건을 정확히 연결.", "It was added to the menu last week.", "지난주 메뉴에 추가되었다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:participle-endings", "speaking"],
        target: "The thief was arrested and the bike was returned.",
        feedback: fb("was는 약하게, arRESTed /ɪd/, reTURNED /d/.", "the THIEF was arRESTed and the BIKE was reTURNED", "-ed 소리를 구별하세요.", "The car was found and returned.", "차가 발견되어 반환되었다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:present-past-passive", "vocab:product"], source: "이 제품은 재활용 플라스틱으로 만들어졌다.",
        answers: ["This product is made from recycled plastic", "This product was made from recycled plastic", "This product is made of recycled plastic", "This product was made of recycled plastic", "This product is made with recycled plastic"],
        feedback: fb("be made from / of + 재료.", "is made from recycled plastic", "recycled = 재활용된 (형용사처럼).", "This paper is made from recycled cups.", "이 종이는 재활용 컵으로 만들어졌다."),
      },
    ],
  },
];
