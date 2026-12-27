import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u3";

const OCTOPUS =
  "Science: How clever is an octopus?\nOctopuses have long been considered some of the most intelligent animals in the sea. An octopus is estimated to have around 500 million neurons – roughly as many as a dog – and about two-thirds of them are found in its arms rather than its head. This means that each arm is thought to be able to 'taste', touch and even make simple decisions on its own.\nOctopuses are also known to use tools. In 2009, a group of scientists in Indonesia filmed veined octopuses carrying coconut shells across the sea floor and later using them as shelters. It is believed to have been one of the first times that tool use was recorded in an invertebrate – an animal without a backbone.\nIn aquariums, octopuses are famous for escaping. In 2016, an octopus called Inky is said to have escaped from the National Aquarium of New Zealand by squeezing through a small gap in its tank and sliding down a drainpipe into the ocean. Although some details of the story cannot be checked, keepers around the world report that octopuses need to be watched carefully because they can open jars and even unscrew lids.\nScientists hope that more will be learned about octopus intelligence in the coming years. Some researchers argue that octopuses should be protected by animal welfare laws, because they appear to feel pain and dislike being handled roughly.";

export const b2Unit3: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Reports and rumours", titleKo: "보도와 소문 어휘",
    objective: "뉴스와 소문을 전할 때 쓰는 단어(allegedly, reportedly, claim, source, spokesperson, according to)를 익힙니다.",
    vocabIds: ["allegedly", "reportedly", "claim", "source", "spokesperson", "according-to", "rumour"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:allegedly"], prompt: "The man ___ stole the painting, but the police haven't proved it yet.",
        options: [
          { text: "allegedly", why: "정답. 혐의만 있고 증명되지 않음." },
          { text: "definitely", why: "증명되지 않았다는 내용과 맞지 않습니다." },
          { text: "according to", why: "according to 뒤에는 명사가 옵니다." },
        ],
        answer: 0,
        feedback: fb("allegedly = 혐의(주장)에 따르면.", "The man allegedly stole the painting.", "증명되지 않은 정보에.", "She allegedly lied to the court.", "그녀는 법정에서 거짓말을 한 혐의를 받는다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:according-to"], sentence: "___ to the latest study, people who sleep less eat more.",
        answers: ["According"], traps: { Accordingly: "accordingly는 '그에 따라'라는 부사입니다.", Regarding: "regarding to ✗. 출처는 according to." },
        feedback: fb("according to + 출처.", "According to the latest study, …", "자기 의견에는 ✗.", "According to the news, it's going to snow.", "뉴스에 따르면 눈이 온대."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:spokesperson"], sentence: "A ___ for the company said they would not comment on the rumours.",
        answers: ["spokesperson", "spokesman", "spokeswoman", "representative"], traps: { speaker: "회사를 대표해 말하는 사람은 spokesperson.", source: "source는 출처입니다." },
        feedback: fb("spokesperson = 대변인.", "A spokesperson for the company said …", "for + 단체.", "The spokesperson declined to comment.", "대변인은 논평을 거부했다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:according-to"], sentence: "According to me, the government should lower taxes.",
        answers: ["In my opinion, the government should lower taxes", "In my view, the government should lower taxes", "I think the government should lower taxes", "I believe the government should lower taxes"],
        feedback: fb("자기 의견 = In my opinion (according to me ✗).", "In my opinion, the government should lower taxes.", "according to는 다른 출처.", "In my view, it's a mistake.", "내 생각엔 실수야."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:claim"], prompt: "'He claims he was at home.' The speaker ___.",
        options: [
          { text: "is sure he was at home", why: "claim은 화자가 확신하지 않을 때 씁니다." },
          { text: "is reporting what he says, but isn't sure it's true", why: "정답." },
          { text: "has a complaint about him", why: "한국어의 '클레임'과 다릅니다." },
        ],
        answer: 1,
        feedback: fb("claim = 주장하다 (사실 여부 미확인).", "He claims (that) he was at home.", "불만 = complaint.", "She claims to be a doctor.", "그녀는 자기가 의사라고 주장한다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:source"], ko: "믿을 만한 소식통에 따르면 그 거래는 취소되었다.",
        words: ["According", "to", "a", "reliable", "source", "the", "deal", "has", "been", "cancelled"], answers: ["According to a reliable source the deal has been cancelled", "According to a reliable source, the deal has been cancelled"],
        feedback: fb("a reliable source = 믿을 만한 소식통.", "According to a reliable source, the deal has been cancelled.", "anonymous source = 익명의 소식통.", "Check your sources.", "출처를 확인해."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:reportedly", "vocab:rumour"], source: "보도에 따르면 그 배우는 결혼할 예정이지만, 그건 그냥 소문일 수도 있다.",
        answers: ["The actor is reportedly getting married, but it might just be a rumour", "Reportedly, the actor is getting married, but it might just be a rumour", "The actor is reportedly going to get married, but it might just be a rumour", "The actor is reportedly getting married, but it may just be a rumour", "The actor is reportedly getting married, but it could just be a rumour", "The actor is reportedly getting married, but it might just be a rumor"],
        feedback: fb("reportedly + rumour.", "The actor is reportedly getting married, but it might just be a rumour.", "rumour(영) / rumor(미).", "It's just a rumour.", "그냥 소문이야."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Impersonal passives", titleKo: "비인칭 수동태",
    objective: "It is said that … / 주어 + is said to …로 출처를 밝히지 않고 정보를 전하고, 과거의 일은 to have + p.p.로 표현합니다.",
    grammarTopicId: "impersonal-passives",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:impersonal-passives"], prompt: "The castle ___ over 800 years old.",
        options: [
          { text: "is said to be", why: "정답." },
          { text: "is said that it is", why: "It is said that the castle is …로 써야 합니다." },
          { text: "says to be", why: "성이 말하는 것이 아니라 '~라고 말해지는' 것이므로 수동태 is said to be를 씁니다." },
        ],
        answer: 0,
        feedback: fb("주어 + is said to + 원형.", "The castle is said to be over 800 years old.", "= It is said that the castle is …", "He is said to be very rich.", "그는 매우 부자라고 한다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:impersonal-passives"], sentence: "It is ___ (expect) that the new stadium will open next year.",
        answers: ["expected"], traps: { expecting: "수동 → is expected.", expect: "is + 과거분사." },
        feedback: fb("It is + p.p. + that절.", "It is expected that the stadium will open next year.", "= The stadium is expected to open …", "It is believed that he is innocent.", "그는 무죄인 것으로 여겨진다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:impersonal-passives"], sentence: "The thieves are believed to escape through the window last night.",
        answers: ["The thieves are believed to have escaped through the window last night", "It is believed that the thieves escaped through the window last night"],
        feedback: fb("과거의 일 → to have + p.p.", "The thieves are believed to have escaped …", "last night = 과거.", "He is thought to have left early.", "그는 일찍 떠난 것으로 생각된다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:impersonal-passives"], prompt: "'The minister is thought to be considering the plan.' This means the minister ___.",
        options: [
          { text: "considered it in the past", why: "to be -ing = 지금 진행 중." },
          { text: "is probably considering it now", why: "정답." },
          { text: "will consider it next year", why: "to be considering은 지금 진행 중인 일을 나타냅니다. 내년의 계획이라는 뜻은 없습니다." },
        ],
        answer: 1,
        feedback: fb("to be + -ing = 지금 진행 중인 일.", "is thought to be considering", "to + 원형 / to be -ing / to have p.p.", "She is believed to be living abroad.", "그녀는 해외에 살고 있는 것으로 여겨진다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:impersonal-passives"], instruction: "Rewrite starting with 'The painting'.", source: "People believe that the painting was stolen in 1990.",
        answers: ["The painting is believed to have been stolen in 1990"],
        feedback: fb("주어 + is believed + to have been + p.p.", "The painting is believed to have been stolen in 1990.", "완료 수동 부정사.", "The bridge is thought to have been built in 1800.", "그 다리는 1800년에 지어진 것으로 생각된다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:impersonal-passives"], ko: "약 5만 명이 그 시위에 참가한 것으로 추정된다.",
        words: ["About", "50,000", "people", "are", "estimated", "to", "have", "joined", "the", "protest"], answers: ["About 50,000 people are estimated to have joined the protest"],
        feedback: fb("are estimated to have + p.p.", "About 50,000 people are estimated to have joined the protest.", "숫자 + estimated는 뉴스의 단골.", "The damage is estimated at $1 million.", "피해액은 100만 달러로 추정된다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:impersonal-passives"], source: "그 오래된 집에는 유령이 나온다고 한다.",
        answers: ["It is said that the old house is haunted", "The old house is said to be haunted", "It's said that the old house is haunted", "They say that the old house is haunted", "People say the old house is haunted", "It is said the old house is haunted"],
        feedback: fb("It is said that … / 주어 + is said to be …", "The old house is said to be haunted.", "haunted = 유령이 나오는.", "The forest is said to be dangerous.", "그 숲은 위험하다고 한다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: formal sentence rhythm", titleKo: "발음: 격식체 리듬",
    objective: "긴 보도 문장을 의미 단위로 나누어 읽고, is, to, have been 같은 기능어를 약하게, 내용어를 강하게 말합니다.",
    pronunciationId: "formal-rhythm",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:formal-rhythm"], prompt: "Where is the best place to pause? 'The suspect is believed to have left the country.'",
        options: [
          { text: "The suspect | is believed | to have left the country.", why: "정답. 의미 단위로 나눔." },
          { text: "The | suspect is | believed to | have left the | country.", why: "의미 단위를 깨뜨립니다." },
          { text: "No pauses at all", why: "긴 격식 문장은 의미 단위로 나누면 이해하기 쉽습니다." },
        ],
        answer: 0,
        feedback: fb("의미 단위(chunk)로 끊어 읽기.", "the SUSpect | is beLIEVED | to have LEFT the COUNtry", "단위 안의 기능어는 약하게.", "The president | is expected | to resign.", "대통령이 사임할 것으로 예상된다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:formal-rhythm"], prompt: "How is 'to have been' usually pronounced in a news report?",
        options: [
          { text: "[투 해브 빈] – every word clearly", why: "너무 또박또박 읽으면 리듬이 깨집니다." },
          { text: "[터브빈] – short and weak", why: "정답. /tə(h)əv bɪn/." },
          { text: "[투빈] – without have", why: "have가 완전히 사라지지는 않습니다." },
        ],
        answer: 1,
        feedback: fb("기능어는 약형으로.", "is BELIEVED to have been STOLen → [터브빈]", "강세는 과거분사에.", "It is thought to have been lost.", "그것은 분실된 것으로 생각된다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:formal-rhythm", "listening"],
        audio: "The president is expected to resign later today.",
        answers: ["The president is expected to resign later today.", "The president is expected to resign later today"],
        feedback: fb("is_expected [이직스펙티드].", "the PRESident ↗ | is exPECTed to reSIGN ↗ | LATer toDAY ↘", "의미 단위마다 살짝 올리고 끝에서 내림.", "The talks are expected to continue.", "회담은 계속될 것으로 예상된다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:formal-rhythm", "listening"],
        audio: "Two men have been arrested in connection with the robbery.", options: ["Two men have been arrested in connection with the robbery.", "Two men had arrested in connection with the robbery."], answers: ["Two men have been arrested in connection with the robbery."],
        feedback: fb("have been [허빈] + arrested.", "TWO MEN have been arRESTed", "in connection with = ~와 관련하여.", "A man has been arrested.", "한 남성이 체포되었다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:formal-rhythm", "speaking"],
        target: "It is believed that the fire was started by a cigarette.",
        feedback: fb("it is beLIEVED | that the FIRE | was STARTed | by a cigaRETTE.", "it is beLIEVED that the FIRE was STARTed by a cigaRETTE ↘", "기능어는 짧게.", "It is said that he is very kind.", "그는 매우 친절하다고 한다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:formal-rhythm", "speaking"],
        target: "The temple is thought to have been built over a thousand years ago.",
        feedback: fb("to have been [터브빈] + BUILT.", "the TEMple | is THOUGHT to have been BUILT | over a THOUsand YEARS aGO ↘", "숫자 강조.", "It is thought to have been lost.", "분실된 것으로 생각된다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 4, passAccuracy: 0.6,
    title: "Report the news", titleKo: "말하기: 뉴스 전달",
    objective: "비인칭 수동태와 according to, reportedly 등으로 뉴스를 객관적으로 전달하고, 확인되지 않은 정보와 확실한 정보를 구별해 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:impersonal-passives"],
        target: "Good evening. A rare painting is reported to have been stolen from the city museum last night.",
        feedback: fb("뉴스 시작 + 비인칭 수동태.", "good EVENing. a RARE PAINTing is rePORTed to have been STOLen from the CITy muSEum LAST NIGHT", "앵커처럼 의미 단위로.", "Two people are reported to have been injured.", "두 명이 다친 것으로 보도되었다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:impersonal-passives"],
        target: "Producer: Tell viewers what the police think happened.", promptKo: "It is believed that … 또는 The thieves are thought to have …로 경찰의 추정을 전하세요.",
        requirements: [
          { pattern: "\\b(it is|it's) (believed|thought|said|reported|understood|suspected) that\\b|\\b(is|are|was|were) (believed|thought|said|reported|understood|suspected) to\\b", label: "비인칭 수동태" },
        ],
        feedback: fb("추정 = 비인칭 수동태.", "The thieves are believed to have entered through a window on the roof.", "to have + p.p. = 이미 일어난 일.", "It is thought that they had help.", "그들에게 조력자가 있었던 것으로 여겨진다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:according-to"],
        target: "Producer: What did the museum say?", promptKo: "According to … / A spokesperson said …로 출처를 밝혀 전하세요.",
        requirements: [
          { pattern: "\\b(according to|a spokesperson|spokesman|spokeswoman|the museum said|said that)\\b", label: "출처 표현" },
        ],
        feedback: fb("출처 + 내용.", "According to a museum spokesperson, the painting is worth over two million dollars.", "according to + 명사.", "A spokesperson said security would be improved.", "대변인은 보안이 강화될 것이라고 말했다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:allegedly"],
        target: "Producer: There's a rumour about a security guard. Mention it carefully – it isn't confirmed.", promptKo: "allegedly / reportedly / is alleged to / is rumoured to 중 하나로 확인되지 않은 정보를 조심스럽게 전하세요.",
        requirements: [
          { pattern: "\\b(allegedly|reportedly|is alleged to|is rumoured to|is rumored to|apparently|unconfirmed|it is claimed|claims)\\b", label: "확인되지 않은 정보 표현" },
        ],
        feedback: fb("확인되지 않은 정보 = allegedly / reportedly.", "One of the security guards allegedly left his post for an hour.", "단정하지 않기.", "He is alleged to have helped them.", "그가 그들을 도운 혐의를 받는다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:passive-infinitives-gerunds"],
        target: "Producer: Finish the report. What happens next?", promptKo: "is expected to be … / needs to be … / will be … 같은 수동 형태로 앞으로의 일을 말하고 마무리하세요.",
        requirements: [
          { pattern: "\\b(to be|will be|is being|are being|be) \\w+(ed|en|wn|t)\\b|\\b(to be|will be|be) (held|kept|found|caught|given|made|seen|shown|done|told|closed|reopened|questioned)\\b", label: "수동 형태" },
        ],
        feedback: fb("앞으로의 일 + 수동.", "The museum is expected to be closed until Friday, and the guard will be questioned tomorrow.", "is expected to be + p.p.", "More details will be released tomorrow.", "자세한 내용은 내일 발표될 것이다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Services", titleKo: "서비스 어휘",
    objective: "생활 서비스를 이용할 때 쓰는 단어(repair, install, deliver, plumber, mechanic, dry cleaner's)를 have something done과 함께 익힙니다.",
    vocabIds: ["repair", "install", "deliver", "plumber", "mechanic", "dry-cleaner"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:plumber"], prompt: "Water is coming out of the pipe under the sink. You should call a ___.",
        options: [
          { text: "plumber", why: "정답. 배관공." },
          { text: "mechanic", why: "정비사는 자동차를 고칩니다." },
          { text: "spokesperson", why: "spokesperson은 '대변인'입니다. 배관 문제는 plumber를 부릅니다." },
        ],
        answer: 0,
        feedback: fb("plumber = 배관공 (b 묵음).", "call a plumber", "[플러머r].", "The plumber fixed the leak.", "배관공이 누수를 고쳤다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:install"], sentence: "We're having air conditioning ___ before the summer.",
        answers: ["installed", "put in", "fitted"], traps: { install: "have + 목적어 + 과거분사.", installing: "과거분사가 필요합니다." },
        feedback: fb("have sth installed = 설치받다.", "We're having air conditioning installed.", "설치 = installation.", "I had a new lock installed.", "새 자물쇠를 설치했다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:dry-cleaner"], sentence: "This jacket can't go in the washing machine. Take it to the dry ___.",
        answers: ["cleaner's", "cleaners", "cleaner"], traps: { clean: "가게 = the dry cleaner's.", laundry: "앞에 dry가 있으므로 cleaner's." },
        feedback: fb("the dry cleaner's = 세탁소.", "Take it to the dry cleaner's.", "'s = 가게.", "I left my suit at the dry cleaner's.", "세탁소에 양복을 맡겼다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:deliver"], sentence: "Can I have the fridge deliver on Monday?",
        answers: ["Can I have the fridge delivered on Monday", "Could I have the fridge delivered on Monday", "Can I get the fridge delivered on Monday"],
        feedback: fb("have + 목적어 + 과거분사 delivered.", "Can I have the fridge delivered on Monday?", "-ed를 빼먹지 마세요.", "Have it delivered to my office.", "제 사무실로 배달해 주세요."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:repair"], prompt: "'My phone is beyond repair.' What does it mean?",
        options: [
          { text: "It can't be fixed.", why: "정답." },
          { text: "It's being repaired now.", why: "beyond = ~의 범위를 넘어선." },
          { text: "It was repaired quickly.", why: "beyond repair는 '고칠 수 있는 범위를 넘은'입니다. 빨리 고쳤다는 말과 반대입니다." },
        ],
        answer: 0,
        feedback: fb("beyond repair = 고칠 수 없는.", "My phone is beyond repair.", "beyond belief = 믿을 수 없을 만큼.", "The car was damaged beyond repair.", "차는 수리가 불가능할 정도로 망가졌다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:mechanic"], ko: "정비사가 브레이크를 교체해야 한다고 했다.",
        words: ["The", "mechanic", "said", "the", "brakes", "needed", "replacing"], answers: ["The mechanic said the brakes needed replacing", "The mechanic said that the brakes needed replacing"],
        feedback: fb("need + -ing = 수동의 뜻 (영국식).", "The brakes needed replacing.", "= needed to be replaced.", "The car needs servicing.", "차를 정비해야 한다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:repair", "grammar:have-something-done"], source: "지난주에 노트북을 수리받았는데 벌써 또 고장 났어.",
        answers: ["I had my laptop repaired last week, but it's already broken again", "I had my laptop repaired last week, but it has already broken again", "I got my laptop repaired last week, but it's already broken again", "I had my laptop fixed last week, but it's already broken again", "I had my laptop repaired last week but it's already broken again", "I got my laptop fixed last week, but it has already broken again", "I had my laptop repaired last week, but it's broken again already"],
        feedback: fb("had + 목적어 + repaired.", "I had my laptop repaired last week, but it's already broken again.", "I repaired my laptop = 직접 고침.", "I had my watch repaired.", "시계를 수리받았다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "have/get something done", titleKo: "have something done",
    objective: "have / get + 목적어 + 과거분사로 다른 사람에게 맡긴 일과 원하지 않게 당한 일을 표현하고, 직접 한 일과 구별합니다.",
    grammarTopicId: "have-something-done",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:have-something-done"], prompt: "Your hair looks great! Where did you ___?",
        options: [
          { text: "cut your hair", why: "직접 잘랐냐는 이상한 질문이 됩니다." },
          { text: "have your hair cut", why: "정답. 미용실에서 자름." },
          { text: "have cut your hair", why: "have cut your hair는 직접 잘랐다는 뜻이 됩니다. 남에게 맡기면 have + your hair + cut 순서입니다." },
        ],
        answer: 1,
        feedback: fb("have + 목적어 + p.p.", "Where did you have your hair cut?", "did + 원형 have.", "I get my hair cut every month.", "매달 머리를 자른다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:have-something-done"], sentence: "I can't drive today. I'm having my car ___ (service).",
        answers: ["serviced"], traps: { service: "과거분사 serviced.", servicing: "have + 목적어 + 과거분사." },
        feedback: fb("having + 목적어 + p.p. (예정).", "I'm having my car serviced.", "service = 정비하다.", "I'm having my teeth cleaned tomorrow.", "내일 스케일링 받을 거야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:have-something-done"], sentence: "We had painted our house last month by a professional.",
        answers: ["We had our house painted last month by a professional", "We had our house painted by a professional last month", "We got our house painted by a professional last month"],
        feedback: fb("목적어가 과거분사 앞.", "We had our house painted by a professional.", "by + 사람.", "She had her portrait painted.", "그녀는 초상화를 그리게 했다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:have-something-done"], prompt: "'He had his car broken into.' What happened?",
        options: [
          { text: "He asked someone to break into his car.", why: "나쁜 일을 당한 경우의 용법입니다." },
          { text: "Someone broke into his car (a bad experience).", why: "정답." },
          { text: "He broke into someone's car.", why: "그가 한 것이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("have + 목적어 + p.p. = 당하다 (나쁜 경험).", "He had his car broken into.", "break into = 침입하다.", "I had my bike stolen.", "자전거를 도둑맞았다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:have-something-done"], instruction: "Rewrite with 'have something done'.", source: "A technician is going to install our new internet router tomorrow.",
        answers: ["We're going to have our new internet router installed tomorrow", "We are going to have our new internet router installed tomorrow", "We're having our new internet router installed tomorrow", "We are having our new internet router installed tomorrow", "We're going to get our new internet router installed tomorrow"],
        feedback: fb("주어 = 서비스를 받는 사람.", "We're going to have our new router installed tomorrow.", "목적어 + installed.", "We're having a new kitchen fitted.", "부엌을 새로 설치한다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:have-something-done"], ko: "시력 검사를 받아 보는 게 좋겠어.",
        words: ["You", "should", "get", "your", "eyes", "tested"], answers: ["You should get your eyes tested"],
        feedback: fb("get + 목적어 + p.p. (구어).", "You should get your eyes tested.", "have your eyes tested도 가능.", "Get it checked by a doctor.", "의사에게 검사받아 봐."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:have-something-done"], source: "그녀는 지하철에서 휴대폰을 도둑맞았다.",
        answers: ["She had her phone stolen on the subway", "She had her phone stolen on the underground", "She had her mobile phone stolen on the subway", "She had her phone stolen on the metro", "She got her phone stolen on the subway", "Her phone was stolen on the subway"],
        feedback: fb("나쁜 경험 = had + 목적어 + stolen.", "She had her phone stolen on the subway.", "= Her phone was stolen.", "I had my wallet stolen.", "지갑을 도둑맞았다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: science news", titleKo: "읽기: 과학 뉴스",
    objective: "문어의 지능에 관한 과학 기사를 읽고, 비인칭 수동태(is estimated to, is said to have)가 사실과 추정을 어떻게 구별하는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:impersonal-passives"], passage: OCTOPUS, question: "Where are most of an octopus's neurons?",
        options: [
          { text: "In its head", why: "3분의 1 정도만 머리에 있습니다." },
          { text: "In its arms", why: "정답: 'about two-thirds of them are found in its arms.'" },
          { text: "In its eyes", why: "눈은 나오지 않습니다. two-thirds of them are found in its arms가 답입니다." },
        ],
        answer: 1,
        feedback: fb("are found in = ~에 있다 (수동).", "two-thirds of them are found in its arms", "rather than = ~가 아니라.", "Most of it is found in the sea.", "그 대부분은 바다에서 발견된다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:impersonal-passives"], passage: OCTOPUS, question: "'An octopus is estimated to have around 500 million neurons.' How certain is this number?",
        options: [
          { text: "It's an exact, counted number.", why: "estimated = 추정." },
          { text: "It's an approximate figure from scientists.", why: "정답." },
          { text: "It's a rumour with no evidence.", why: "is estimated to는 과학자들이 추정했다는 표현입니다. 근거 없는 소문이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("is estimated to = 추정된다.", "is estimated to have around 500 million neurons", "around = 약.", "The cost is estimated at $5 million.", "비용은 약 500만 달러로 추정된다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: OCTOPUS, question: "What did the scientists in Indonesia film?",
        options: [
          { text: "Octopuses carrying coconut shells and using them as shelters", why: "정답." },
          { text: "Octopuses opening jars", why: "그것은 수족관 이야기입니다." },
          { text: "An octopus escaping from a tank", why: "그것은 뉴질랜드 이야기입니다." },
        ],
        answer: 0,
        feedback: fb("film + 목적어 + -ing.", "filmed veined octopuses carrying coconut shells", "use sth as = ~로 사용하다.", "We filmed birds building a nest.", "우리는 새들이 둥지를 짓는 것을 촬영했다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:impersonal-passives", "vocab:claim"], passage: OCTOPUS, question: "Why does the writer say Inky 'is said to have escaped'?",
        options: [
          { text: "Because the writer saw it personally", why: "직접 본 것이 아닙니다." },
          { text: "Because some details can't be checked, so the writer reports it carefully", why: "정답: 'some details of the story cannot be checked.'" },
          { text: "Because it will happen in the future", why: "to have + p.p. = 과거." },
        ],
        answer: 1,
        feedback: fb("is said to have + p.p. = 확인되지 않은 과거 이야기.", "an octopus called Inky is said to have escaped", "거리를 두는 보도 방식.", "He is said to have been a spy.", "그는 스파이였다고 한다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:passive-infinitives-gerunds"], passage: OCTOPUS, question: "Why do some researchers think octopuses should be protected by law?",
        options: [
          { text: "Because they are very rare", why: "희귀하다는 말은 없습니다. because 뒤의 appear to feel pain이 이유입니다." },
          { text: "Because they seem to feel pain and dislike being handled roughly", why: "정답." },
          { text: "Because they escape from aquariums", why: "법적 보호의 이유가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("dislike being + p.p. = ~당하는 것을 싫어하다.", "they appear to feel pain and dislike being handled roughly", "수동 동명사.", "Cats hate being bathed.", "고양이는 목욕당하는 걸 싫어한다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:passive-infinitives-gerunds"], source: "Octopuses need to be watched carefully because they can open jars.",
        answers: ["문어는 병을 열 수 있기 때문에 주의 깊게 지켜봐야 한다", "문어는 병뚜껑을 열 수 있어서 잘 감시해야 한다", "문어는 병을 열 수 있으므로 신중하게 지켜볼 필요가 있다", "문어들은 병을 열 수 있기 때문에 주의해서 관찰해야 한다", "문어는 병을 열 수 있기 때문에 세심하게 감시되어야 한다", "문어는 병을 열 수 있어서 주의 깊게 지켜볼 필요가 있다"],
        feedback: fb("need to be + p.p. = ~될 필요가 있다.", "need to be watched carefully", "수동 부정사.", "The plants need to be watered daily.", "식물은 매일 물을 줘야 한다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a radio bulletin", titleKo: "듣기: 라디오 뉴스",
    objective: "짧은 라디오 뉴스 연습 지문을 듣고 수동태와 비인칭 수동태로 전달되는 사건, 피해, 추정, 앞으로의 일정을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:impersonal-passives"],
        audio: "A large fire broke out in the city centre last night. It is thought to have started in a restaurant kitchen.",
        answers: ["A large fire broke out in the city centre last night. It is thought to have started in a restaurant kitchen", "A large fire broke out in the city center last night. It is thought to have started in a restaurant kitchen", "A large fire broke out in the city centre last night. It's thought to have started in a restaurant kitchen"],
        feedback: fb("break out = 발생하다 / is thought to have started.", "It is thought to have started in a restaurant kitchen.", "원인은 추정.", "A fire broke out at the factory.", "공장에서 화재가 발생했다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:impersonal-passives"],
        audio: "Around two hundred people are reported to have been evacuated from nearby buildings.", options: ["About 200 people had to leave nearby buildings.", "200 people were injured.", "200 buildings were destroyed."], answers: ["About 200 people had to leave nearby buildings."],
        feedback: fb("are reported to have been evacuated = 대피한 것으로 보도.", "Around two hundred people are reported to have been evacuated.", "evacuate = 대피시키다.", "The area was evacuated.", "그 지역은 대피가 이루어졌다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:spokesperson"],
        audio: "A fire service spokesperson said that nobody had been seriously hurt.", options: ["No one was badly injured.", "Many people were seriously hurt.", "The spokesperson was hurt."], answers: ["No one was badly injured."],
        feedback: fb("nobody had been seriously hurt.", "nobody had been seriously hurt", "전달문 + 과거완료 수동.", "No one was injured.", "아무도 다치지 않았다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:passive-infinitives-gerunds"],
        audio: "The main road is expected to be closed until Monday.",
        answers: ["The main road is expected to be closed until Monday", "The main road is expected to be closed until Monday."],
        feedback: fb("is expected to be + p.p.", "The main road is expected to be closed until Monday.", "to be closed = 폐쇄될.", "The bridge is expected to be reopened soon.", "다리는 곧 재개통될 것으로 예상된다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:have-something-done"],
        audio: "The restaurant owner told reporters that he had had the kitchen inspected only a month ago.", options: ["A safety check had been done on the kitchen recently.", "The owner inspected the kitchen himself.", "The kitchen had never been checked."], answers: ["A safety check had been done on the kitchen recently."],
        feedback: fb("had had + 목적어 + p.p. = (전문가에게) 점검받았었다.", "he had had the kitchen inspected", "had had = 과거완료 + have.", "We had the building inspected.", "건물을 점검받았다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:impersonal-passives", "grammar:passive-infinitives-gerunds"],
        target: "You're the newsreader. Give a short report about any event (real or imagined) in your town.", promptKo: "비인칭 수동태(It is believed that / is thought to / is reported to) 한 번과 수동 부정사(is expected to be / needs to be + p.p.) 한 번을 넣어 뉴스처럼 말하세요.",
        requirements: [
          { pattern: "\\b(it is|it's) (believed|thought|said|reported|expected|understood) that\\b|\\b(is|are|was|were) (believed|thought|said|reported|understood|estimated|alleged) to\\b", label: "비인칭 수동태" },
          { pattern: "\\b(expected|needs|need|hoped|due|going|has|have|likely) to be \\w+", label: "수동 부정사" },
        ],
        feedback: fb("비인칭 수동태 + 수동 부정사.", "A new bridge is reported to have been damaged in last night's storm. It is expected to be repaired by the end of the month.", "뉴스처럼 의미 단위로.", "The festival is expected to be cancelled.", "축제는 취소될 것으로 예상된다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a news report", titleKo: "쓰기: 기사문",
    objective: "헤드라인 → 핵심 사실(누가, 무엇을, 언제, 어디서) → 세부 사항 → 인용 → 향후 전망 순서로, 수동태와 비인칭 수동태를 활용한 짧은 연습 기사를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:impersonal-passives"], prompt: "Which sentence is best for a NEWS REPORT about an unconfirmed cause?",
        options: [
          { text: "I think a cigarette started the fire.", why: "기사에서는 개인 의견을 쓰지 않습니다." },
          { text: "The fire is believed to have been started by a cigarette.", why: "정답. 객관적이고 조심스러운 표현." },
          { text: "A cigarette definitely started the fire.", why: "확인되지 않은 원인을 단정합니다." },
        ],
        answer: 1,
        feedback: fb("기사 = 객관적 + 비인칭 수동태.", "The fire is believed to have been started by a cigarette.", "단정하지 않기.", "The cause is not yet known.", "원인은 아직 알려지지 않았다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:impersonal-passives"], sentence: "It is said the bridge to be closed for repairs.",
        answers: ["It is said that the bridge is closed for repairs", "The bridge is said to be closed for repairs", "It is said that the bridge will be closed for repairs", "It is said the bridge is closed for repairs"],
        feedback: fb("두 형태를 섞지 마세요.", "The bridge is said to be closed for repairs.", "It is said that + 절.", "It is said that the road will reopen soon.", "도로가 곧 재개통될 것이라고 한다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:impersonal-passives", "grammar:passive-infinitives-gerunds"],
        prompt: "Write a short practice news report about an imaginary event in your town, e.g. a flood, a robbery or a festival (9–11 sentences).",
        promptKo: "당신의 동네에서 일어난 가상의 사건(홍수, 도난, 축제 등)에 대한 짧은 연습 기사를 9~11문장으로 쓰세요. 첫 줄은 헤드라인, 수동태(was / were + p.p.) 두 번 이상, 비인칭 수동태(It is believed that / is thought to have) 한 번, according to 또는 a spokesperson said 한 번, 수동 부정사(is expected to be / needs to be + p.p.) 한 번을 넣으세요.",
        minWords: 110,
        requirements: [
          { pattern: "\\b(was|were) \\w+(ed|en|wn|t)\\b[\\s\\S]*\\b(was|were|has been|have been) \\w+(ed|en|wn|t)\\b", label: "수동태 두 번" },
          { pattern: "\\b(it is|it's) (believed|thought|said|reported|understood) that\\b|\\b(is|are|was|were) (believed|thought|said|reported|understood|estimated|alleged) to\\b", label: "비인칭 수동태" },
          { pattern: "\\b(according to|spokesperson|spokesman|spokeswoman)\\b", label: "출처" },
          { pattern: "\\b(expected|needs|need|due|likely|going) to be \\w+", label: "수동 부정사" },
        ],
        sample: "Heavy Rain Floods Local Market\nThe old market in the town centre was badly flooded on Tuesday night after six hours of heavy rain. More than forty shops were damaged, and several cars were swept away by the water. It is believed that the main drain had been blocked by leaves and rubbish for several weeks. Nobody was seriously injured, but around twenty people are reported to have been rescued from the roofs of their shops. According to a town council spokesperson, the clean-up began early on Wednesday morning. Many shop owners have lost thousands of pounds' worth of stock. The market is expected to be closed for at least two weeks while the damage is repaired. The council has promised that the drains will be checked regularly in future. Residents have been asked to avoid the area until further notice.",
        feedback: fb("헤드라인 → 사실 → 원인 추정 → 인용 → 전망.", "… was flooded … It is believed that … According to … is expected to be closed …", "개인 의견은 넣지 않습니다.", "Further details will be released later.", "자세한 내용은 추후 발표될 예정이다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Passive infinitives and gerunds", titleKo: "수동 부정사·동명사",
    objective: "to be + p.p.와 being + p.p.로 주어가 동작을 받는 상황을 표현하고, 앞 동사에 따라 부정사와 동명사를 고르며, need + -ing를 이해합니다.",
    grammarTopicId: "passive-infinitives-gerunds",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:passive-infinitives-gerunds"], prompt: "I hate ___ when I'm speaking.",
        options: [
          { text: "interrupting", why: "내가 남의 말을 끊는다는 뜻이 됩니다." },
          { text: "being interrupted", why: "정답. 내 말이 끊기는 것." },
          { text: "to interrupt", why: "to interrupt는 내가 남의 말을 끊는다는 뜻입니다. 끊기는 쪽이므로 수동형 being interrupted입니다." },
        ],
        answer: 1,
        feedback: fb("주어가 동작을 받음 = being + p.p.", "I hate being interrupted.", "hate + -ing.", "Nobody likes being ignored.", "무시당하는 걸 좋아하는 사람은 없다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:passive-infinitives-gerunds"], sentence: "This medicine needs to be ___ (keep) in the fridge.",
        answers: ["kept"], traps: { keep: "to be + 과거분사.", keeping: "to be + 과거분사." },
        feedback: fb("need to be + p.p.", "This medicine needs to be kept in the fridge.", "keep – kept – kept.", "It needs to be done today.", "그건 오늘 처리되어야 한다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:passive-infinitives-gerunds"], sentence: "He left the building without seeing by anyone.",
        answers: ["He left the building without being seen by anyone", "He left the building without being seen"],
        feedback: fb("전치사 + being + p.p.", "He left without being seen.", "아무에게도 보이지 않고.", "She got in without being noticed.", "그녀는 눈에 띄지 않고 들어갔다."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:passive-infinitives-gerunds"], sentence: "The report must to be finished by Friday.",
        answers: ["The report must be finished by Friday"],
        feedback: fb("조동사 + be + p.p. (to ✗).", "The report must be finished by Friday.", "can be done, should be checked.", "It can be fixed.", "고칠 수 있다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:passive-infinitives-gerunds"], instruction: "Rewrite with 'need + -ing'.", source: "The windows need to be cleaned.",
        answers: ["The windows need cleaning"],
        feedback: fb("need to be + p.p. = need + -ing (영국식).", "The windows need cleaning.", "need being ✗.", "My shoes need repairing.", "신발을 수선해야 한다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:passive-infinitives-gerunds"], ko: "변경 사항이 있으면 알려 주셨으면 합니다.",
        words: ["I'd", "like", "to", "be", "informed", "of", "any", "changes"], answers: ["I'd like to be informed of any changes"],
        feedback: fb("would like + to be + p.p.", "I'd like to be informed of any changes.", "격식 이메일 표현.", "I'd like to be kept updated.", "계속 소식을 받고 싶습니다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:passive-infinitives-gerunds"], source: "그녀는 혼자 남겨지는 것을 두려워한다.",
        answers: ["She's afraid of being left alone", "She is afraid of being left alone", "She's scared of being left alone", "She is scared of being left alone", "She fears being left alone", "She is frightened of being left alone"],
        feedback: fb("afraid of + being + p.p.", "She's afraid of being left alone.", "전치사 뒤 동명사.", "He's worried about being fired.", "그는 해고될까 봐 걱정한다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 3 exam", titleKo: "3단원 시험",
    objective: "B2 3단원의 보도·서비스 어휘, 비인칭 수동태, have something done, 수동 부정사·동명사, 격식체 리듬, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:impersonal-passives"], sentence: "The suspect is thought to have ___ (leave) the country.",
        answers: ["left"], traps: { leave: "to have + 과거분사.", leaving: "to have + 과거분사." },
        feedback: fb("to have + p.p. = 이미 일어난 일.", "is thought to have left the country", "leave – left – left.", "She is believed to have moved.", "그녀는 이사한 것으로 여겨진다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:have-something-done"], prompt: "I don't know how to fix it, so I'm going to ___.",
        options: [
          { text: "have it fixed", why: "정답. 전문가에게 맡김." },
          { text: "have fixed it", why: "현재완료(직접 고쳤다)가 됩니다." },
          { text: "fix it have", why: "have 뒤에는 사물이 먼저, 과거분사가 나중입니다: have it fixed." },
        ],
        answer: 0,
        feedback: fb("have + 목적어 + p.p.", "I'm going to have it fixed.", "목적어 → 과거분사.", "Get it checked.", "점검받아 봐."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:passive-infinitives-gerunds"], sentence: "Everyone wants to love.",
        answers: ["Everyone wants to be loved"],
        feedback: fb("받는 입장 = to be + p.p.", "Everyone wants to be loved.", "to love = 사랑하다(능동).", "I want to be respected.", "존중받고 싶다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:reportedly"], sentence: "The star is ___ planning to retire, according to a magazine.",
        answers: ["reportedly", "allegedly", "apparently", "rumoured to be", "said to be"], traps: { reported: "동사를 꾸미는 부사 reportedly.", report: "부사가 필요합니다." },
        feedback: fb("reportedly = 보도에 따르면.", "The star is reportedly planning to retire.", "출처 미확인 정보.", "He is reportedly in hospital.", "그는 입원한 것으로 전해진다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:mechanic"], prompt: "Who would you call to service your car?",
        options: [
          { text: "A mechanic", why: "정답." },
          { text: "A plumber", why: "plumber는 배관공입니다. 차를 점검하는 사람은 mechanic입니다." },
          { text: "A spokesperson", why: "spokesperson은 대변인입니다. 차를 점검하는 사람은 mechanic입니다." },
        ],
        answer: 0,
        feedback: fb("mechanic = 정비사.", "Take it to a mechanic.", "ch = [k].", "The mechanic checked the engine.", "정비사가 엔진을 점검했다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:impersonal-passives"], instruction: "Rewrite starting with 'The new airport'.", source: "People expect that the new airport will open in 2030.",
        answers: ["The new airport is expected to open in 2030"],
        feedback: fb("주어 + is expected to + 원형.", "The new airport is expected to open in 2030.", "미래 = to + 원형.", "The film is expected to be a hit.", "그 영화는 흥행할 것으로 예상된다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:formal-rhythm"],
        audio: "The bridge is thought to have been built in the twelfth century.", options: ["The bridge is thought to have been built in the twelfth century.", "The bridge is thought to be built in the twelfth century."], answers: ["The bridge is thought to have been built in the twelfth century."],
        feedback: fb("to have been [터브빈] built.", "is THOUGHT to have been BUILT", "약형을 놓치지 마세요.", "It is thought to have been lost.", "분실된 것으로 생각된다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: OCTOPUS, question: "Why was the 2009 discovery in Indonesia important?",
        options: [
          { text: "It was believed to be one of the first records of tool use by an invertebrate.", why: "정답." },
          { text: "It proved octopuses can live on land.", why: "육지에서 산다는 말은 없습니다. one of the first times that tool use was recorded가 중요한 이유입니다." },
          { text: "It showed octopuses eat coconuts.", why: "껍데기를 은신처로 썼을 뿐입니다." },
        ],
        answer: 0,
        feedback: fb("It is believed to have been = ~이었던 것으로 여겨진다.", "It is believed to have been one of the first times that tool use was recorded", "invertebrate = 무척추동물.", "It is believed to have been the first case.", "최초의 사례였던 것으로 여겨진다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:formal-rhythm", "speaking"],
        target: "According to police, the stolen car is believed to have been found near the river.",
        feedback: fb("의미 단위 + to have been [터브빈].", "acCORDing to poLICE | the STOLen CAR | is beLIEVED to have been FOUND | near the RIVer ↘", "격식 리듬.", "The missing dog has been found.", "실종된 개가 발견되었다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:have-something-done", "vocab:install"], source: "우리는 다음 주에 새 보일러를 설치할 예정이다.",
        answers: ["We're having a new boiler installed next week", "We are having a new boiler installed next week", "We're going to have a new boiler installed next week", "We are going to have a new boiler installed next week", "We're getting a new boiler installed next week", "Next week we're having a new boiler installed"],
        feedback: fb("having + 목적어 + installed (예정).", "We're having a new boiler installed next week.", "기사가 설치해 줌.", "We're having the house painted.", "집에 페인트칠을 할 예정이다."),
      },
    ],
  },
];
