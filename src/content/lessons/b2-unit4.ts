import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u4";

const REMOTE =
  "Opinion: Is working from home here to stay?\nWhen the COVID-19 pandemic began in 2020, millions of office workers around the world started working from home almost overnight. Years later, many companies are still arguing about whether they should bring everyone back to the office.\nSupporters of remote work point out that it saves a great deal of time. Instead of spending an hour or more on crowded trains, employees can start work soon after they wake up. Furthermore, fewer cars on the road means less traffic and less pollution. Many parents also say that working from home allows them to spend more time with their children.\nDespite these advantages, some managers remain unconvinced. They argue that new employees learn faster when they can watch experienced colleagues at work. Moreover, casual conversations in the corridor or the kitchen often lead to new ideas. Some remote workers also admit that they feel lonely, whereas others find it hard to switch off when their office is also their bedroom.\nAs a result, many companies have chosen a compromise: a 'hybrid' model in which staff come to the office on some days and work from home on others. Whether this will become the new normal remains to be seen. Nevertheless, it seems unlikely that office life will ever return completely to the way it was before 2020.";

export const b2Unit4: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Linking words", titleKo: "연결어 어휘",
    objective: "에세이와 토론에서 생각을 잇는 연결어(nevertheless, whereas, furthermore, moreover, consequently, therefore)의 뜻과 쓰임을 익힙니다.",
    vocabIds: ["nevertheless", "whereas", "furthermore", "moreover", "consequently", "therefore"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:whereas"], prompt: "My sister is very organised, ___ I'm always losing things.",
        options: [
          { text: "whereas", why: "정답. 두 사람의 차이를 비교합니다." },
          { text: "therefore", why: "결과가 아니라 대조입니다." },
          { text: "moreover", why: "정보 추가가 아니라 대조입니다." },
        ],
        answer: 0,
        feedback: fb("whereas = ~인 반면에 (두 대상 비교).", "My sister is very organised, whereas I'm always losing things.", "뒤에 주어 + 동사.", "He likes winter, whereas I prefer summer.", "그는 겨울을 좋아하는 반면 나는 여름을 더 좋아한다."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:nevertheless"], prompt: "The hotel was expensive. ___, we decided to stay there because of the view.",
        options: [
          { text: "Therefore", why: "비싸서 머물기로 했다는 것은 논리에 맞지 않습니다." },
          { text: "Nevertheless", why: "정답. 비쌌음에도 불구하고." },
          { text: "Furthermore", why: "추가가 아니라 양보입니다." },
        ],
        answer: 1,
        feedback: fb("nevertheless = 그럼에도 불구하고.", "The hotel was expensive. Nevertheless, we decided to stay there.", "however보다 격식.", "It was hard. Nevertheless, we kept going.", "힘들었다. 그래도 우리는 계속했다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:consequently"], sentence: "He missed the last bus. ___, he had to walk home in the rain.",
        answers: ["Consequently", "Therefore", "As a result", "So"], traps: { However: "대조가 아니라 결과입니다.", Moreover: "추가가 아니라 결과입니다." },
        feedback: fb("consequently = 그 결과.", "He missed the last bus. Consequently, he had to walk home.", "실제 결과.", "Consequently, the event was cancelled.", "그 결과 행사가 취소되었다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:therefore"], sentence: "The museum was closed, therefore we went to the park.",
        answers: ["The museum was closed. Therefore, we went to the park", "The museum was closed; therefore, we went to the park", "The museum was closed, so we went to the park", "The museum was closed. Therefore we went to the park", "The museum was closed; therefore we went to the park"],
        feedback: fb("therefore는 접속사가 아닙니다.", "The museum was closed. Therefore, we went to the park.", "쉼표 대신 마침표·세미콜론, 또는 so.", "It was late; therefore, we left.", "늦어서 우리는 떠났다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:moreover", "vocab:furthermore"], prompt: "Which word does NOT add information?",
        options: [
          { text: "moreover", why: "moreover는 '게다가'로 정보를 더합니다. 더하지 않는 것은 대조의 nevertheless입니다." },
          { text: "furthermore", why: "furthermore는 '더 나아가'로 정보를 더합니다. 더하지 않는 것은 대조의 nevertheless입니다." },
          { text: "nevertheless", why: "정답. 양보(그럼에도)를 나타냅니다." },
        ],
        answer: 2,
        feedback: fb("추가 = moreover, furthermore, in addition.", "Moreover, it is cheap.", "nevertheless = 양보.", "Furthermore, it saves time.", "게다가 시간도 절약된다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:furthermore"], ko: "그 아파트는 넓다. 게다가 역에서 가깝다.",
        words: ["The", "flat", "is", "spacious.", "Furthermore,", "it", "is", "close", "to", "the", "station."], answers: ["The flat is spacious. Furthermore, it is close to the station."],
        feedback: fb("Furthermore, + 같은 방향의 정보.", "The flat is spacious. Furthermore, it is close to the station.", "문장 앞 + 쉼표.", "Furthermore, the rent is low.", "게다가 월세도 싸다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:moreover"], source: "그 약은 효과가 있다. 더욱이 부작용도 거의 없다.",
        answers: ["The medicine works. Moreover, it has few side effects", "The medicine is effective. Moreover, it has few side effects", "The medicine works. Moreover, it has almost no side effects", "The medicine is effective. Moreover, it has almost no side effects", "The drug is effective. Moreover, it has few side effects", "The drug works. Moreover, it has few side effects", "The medicine works. Furthermore, it has few side effects", "The medicine is effective. Furthermore, it has few side effects", "The medicine is effective; moreover, it has few side effects"],
        feedback: fb("moreover = 더 강한 근거 추가.", "The medicine is effective. Moreover, it has few side effects.", "few = 거의 없는.", "Moreover, it is cheap.", "더욱이 그것은 싸다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Contrast: despite, whereas", titleKo: "대조: despite, whereas",
    objective: "despite / in spite of + 명사·-ing, although + 절, whereas / while + 절을 구별해 대조와 양보를 표현합니다.",
    grammarTopicId: "contrast-linkers",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:contrast-linkers"], prompt: "___ the rain, the concert went ahead.",
        options: [
          { text: "Despite", why: "정답. despite + 명사." },
          { text: "Although", why: "although 뒤에는 절이 와야 합니다." },
          { text: "Despite of", why: "despite에는 of가 없습니다." },
        ],
        answer: 0,
        feedback: fb("despite + 명사.", "Despite the rain, the concert went ahead.", "= In spite of the rain.", "Despite the cost, we bought it.", "비용에도 불구하고 우리는 그것을 샀다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:contrast-linkers"], sentence: "In spite ___ the noise, the baby slept all night.",
        answers: ["of"], traps: { to: "in spite of가 정답입니다.", "for": "in spite of가 정답입니다." },
        feedback: fb("in spite of = despite.", "In spite of the noise, the baby slept all night.", "despite of ✗ / in spite of ✓.", "In spite of everything, she smiled.", "모든 일에도 불구하고 그녀는 웃었다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:contrast-linkers"], sentence: "Despite it was very cold, we went for a swim.",
        answers: ["Although it was very cold, we went for a swim", "Even though it was very cold, we went for a swim", "Despite the fact that it was very cold, we went for a swim", "In spite of the fact that it was very cold, we went for a swim", "Despite the cold, we went for a swim", "Though it was very cold, we went for a swim"],
        feedback: fb("despite + 절 ✗.", "Although it was very cold, we went for a swim.", "또는 Despite the fact that …", "Although it was late, he called.", "늦었는데도 그는 전화했다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:contrast-linkers"], prompt: "Which sentence simply COMPARES two things (no surprise)?",
        options: [
          { text: "Although he trained hard, he lost the race.", why: "예상 밖의 결과(양보)입니다." },
          { text: "Tom loves horror films, whereas Anna can't watch them.", why: "정답. 두 사람의 차이." },
          { text: "Despite his injury, he finished the race.", why: "예상 밖의 결과(양보)입니다." },
        ],
        answer: 1,
        feedback: fb("whereas / while = 단순 비교.", "Tom loves horror films, whereas Anna can't watch them.", "although / despite = 양보.", "While I'm tall, my brother is short.", "나는 키가 큰 반면 동생은 작다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:contrast-linkers"], instruction: "Rewrite using 'Despite' + -ing.", source: "Although she felt tired, she finished the report.",
        answers: ["Despite feeling tired, she finished the report", "Despite feeling tired she finished the report", "Despite being tired, she finished the report"],
        feedback: fb("Despite + -ing (주어 동일).", "Despite feeling tired, she finished the report.", "주절과 같은 주어일 때만.", "Despite being ill, he came to work.", "아팠는데도 그는 출근했다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:contrast-linkers"], ko: "어떤 사람들은 아침에 일을 가장 잘하는 반면, 다른 사람들은 밤에 더 생산적이다.",
        words: ["Some", "people", "work", "best", "in", "the", "morning,", "whereas", "others", "are", "more", "productive", "at", "night."], answers: ["Some people work best in the morning, whereas others are more productive at night."],
        feedback: fb("A, whereas B.", "Some people work best in the morning, whereas others are more productive at night.", "whereas 앞에 쉼표.", "Some like tea, whereas others like coffee.", "어떤 사람은 차를, 어떤 사람은 커피를 좋아한다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:contrast-linkers"], source: "교통 체증에도 불구하고 우리는 제시간에 도착했다.",
        answers: ["Despite the traffic, we arrived on time", "In spite of the traffic, we arrived on time", "Despite the heavy traffic, we arrived on time", "In spite of the heavy traffic, we arrived on time", "Despite the traffic jam, we arrived on time", "In spite of the traffic jam, we arrived on time", "Despite the traffic, we got there on time", "We arrived on time despite the traffic", "We arrived on time in spite of the traffic", "Although there was a lot of traffic, we arrived on time", "Despite the traffic jams, we arrived on time"],
        feedback: fb("Despite / In spite of + 명사.", "Despite the traffic, we arrived on time.", "on time = 제시간에.", "Despite the delay, we made it.", "지연에도 불구하고 우리는 해냈다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: pausing at linkers", titleKo: "발음: 연결어 끊어 읽기",
    objective: "However, Therefore, Furthermore 같은 연결어의 강세를 정확히 말하고, 쉼표에서 짧게 쉬어 논리의 흐름을 들려줍니다.",
    pronunciationId: "pausing-linkers",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:pausing-linkers"], prompt: "Where is the stress in 'however'?",
        options: [
          { text: "HOW-ev-er", why: "첫 음절 HOW에 강세를 두었습니다. however는 가운데 EV를 강하게 읽습니다." },
          { text: "how-EV-er", why: "정답. /haʊˈevə(r)/." },
          { text: "how-ev-ER", why: "마지막 음절은 약하게." },
        ],
        answer: 1,
        feedback: fb("however = how-EV-er.", "howEVer, | it WORKED.", "쉼표 뒤 짧은 쉼.", "However, the price is high.", "하지만 가격이 높다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:pausing-linkers"], prompt: "Where is the best place to pause? 'City life is exciting whereas country life is calm.'",
        options: [
          { text: "City life is exciting | whereas country life is calm.", why: "정답. whereas 앞에서 쉬고 뒤 절과 붙여 말함." },
          { text: "City life is exciting whereas | country life is calm.", why: "whereas는 뒤 절과 한 덩어리입니다." },
          { text: "City | life is exciting whereas country | life is calm.", why: "의미 단위를 깨뜨립니다." },
        ],
        answer: 0,
        feedback: fb("문장 중간 연결어 = 앞에서 쉼.", "CITy life is exCITing ↗ | whereAS COUNtry life is CALM ↘", "첫 절 끝은 살짝 올림.", "I like tea | whereas he likes coffee.", "나는 차를 좋아하고 그는 커피를 좋아한다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:pausing-linkers", "listening"],
        audio: "The tickets were expensive. However, the show was worth it.",
        answers: ["The tickets were expensive. However, the show was worth it.", "The tickets were expensive. However the show was worth it", "The tickets were expensive however the show was worth it"],
        feedback: fb("However, | + 쉼.", "the TICKets were exPENsive ↘ | howEVer, | the SHOW was WORTH it ↘", "worth it = 그만한 가치가 있는.", "However, it was fun.", "하지만 재미있었다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:pausing-linkers", "listening"],
        audio: "The road was flooded. As a result, the school was closed.", options: ["The road was flooded. As a result, the school was closed.", "The road was flooded, as a result of the school was closed."], answers: ["The road was flooded. As a result, the school was closed."],
        feedback: fb("as_a_result [애저리절트] | 쉼.", "as a reSULT, | the SCHOOL was CLOSED", "as a result (of) 구별.", "As a result, we stayed home.", "그 결과 우리는 집에 있었다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:pausing-linkers", "speaking"],
        target: "The plan was risky. Nevertheless, it worked perfectly.",
        feedback: fb("neverTHELESS | + 쉼.", "the PLAN was RISky ↘ | neverTHELESS, | it WORKED PERfectly ↘", "마지막 음절 LESS에 강세.", "Nevertheless, we tried.", "그럼에도 우리는 시도했다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:pausing-linkers", "speaking"],
        target: "Working from home saves time. Furthermore, it reduces traffic.",
        feedback: fb("furtherMORE | + 쉼.", "WORKing from HOME saves TIME ↘ | furtherMORE, | it reDUCes TRAFfic ↘", "th = /ð/.", "Furthermore, it's cheaper.", "게다가 더 저렴하다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 4, passAccuracy: 0.6,
    title: "Compare two viewpoints", titleKo: "말하기: 두 관점 비교",
    objective: "도시 생활과 시골 생활에 대한 두 관점을 추가·대조·결과 연결어로 이어서 비교하고, 자신의 결론을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:whereas"],
        target: "Some people love the energy of the city, whereas others prefer the peace of the countryside.",
        feedback: fb("whereas 앞에서 쉬기.", "some PEOple love the ENergy of the CITy ↗ | whereAS OTHers preFER the PEACE of the COUNtryside ↘", "두 관점을 나란히.", "Some like noise, whereas others like quiet.", "어떤 이는 소음을, 어떤 이는 고요함을 좋아한다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:addition-result-linkers"],
        target: "Host: What do people who prefer city life say? Give at least two reasons.", promptKo: "도시 생활의 장점을 두 가지 이상 말하고, Furthermore / Moreover / In addition / What's more 중 하나로 이으세요.",
        requirements: [
          { pattern: "\\b(furthermore|moreover|in addition|what's more|what is more|besides|on top of that|plus|also)\\b", label: "추가 연결어" },
        ],
        feedback: fb("이유 1 + 추가 연결어 + 이유 2.", "They say there are more jobs in the city. Furthermore, public transport is much better.", "같은 방향의 이유만.", "In addition, there are more restaurants.", "게다가 식당도 더 많다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:contrast-linkers"],
        target: "Host: And what about people who prefer the countryside? Compare the two.", promptKo: "whereas / while / on the other hand / unlike 중 하나로 도시와 시골을 비교하세요.",
        requirements: [
          { pattern: "\\b(whereas|while|on the other hand|in contrast|unlike)\\b", label: "비교 연결어" },
        ],
        feedback: fb("A, whereas B.", "Cities are noisy and crowded, whereas the countryside is quiet and green.", "두 대상의 차이.", "Unlike the city, the village is safe at night.", "도시와 달리 그 마을은 밤에도 안전하다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:contrast-linkers"],
        target: "Host: Is there a downside to country life, even though it's peaceful?", promptKo: "Despite / In spite of / Although / However 중 하나로 시골 생활의 단점을 말하세요.",
        requirements: [
          { pattern: "\\b(despite|in spite of|although|even though|though|however|nevertheless)\\b", label: "대조·양보 연결어" },
        ],
        feedback: fb("장점 인정 + 단점.", "Although it's peaceful, there aren't many jobs, and you need a car to go anywhere.", "although + 절 / despite + 명사.", "Despite the fresh air, it can be lonely.", "공기는 맑지만 외로울 수 있다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:addition-result-linkers"],
        target: "Host: So, what's your own view? Finish with a conclusion.", promptKo: "Therefore / That's why / As a result / For this reason / Overall 등으로 자신의 결론을 말하세요.",
        requirements: [
          { pattern: "\\b(therefore|that's why|that is why|as a result|for this reason|consequently|so|in conclusion|overall|on balance)\\b", label: "결론·결과 표현" },
        ],
        feedback: fb("이유 + 결론 표현.", "I need to be near my office and my friends. Therefore, I'd choose the city, at least for now.", "구어는 so / that's why.", "For this reason, I prefer the city.", "이런 이유로 나는 도시가 더 좋다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Cause and effect", titleKo: "원인과 결과 어휘",
    objective: "원인과 결과를 말하는 표현(lead to, due to, trigger, impact, factor, contribute to)을 정확한 전치사와 함께 익힙니다.",
    vocabIds: ["lead-to", "due-to", "trigger", "impact", "factor", "contribute"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:due-to"], prompt: "The flight was delayed ___ fog.",
        options: [
          { text: "due to", why: "정답. due to + 명사." },
          { text: "because", why: "because 뒤에는 절이 옵니다 (because of fog는 가능)." },
          { text: "lead to", why: "lead to는 원인 → 결과의 동사입니다." },
        ],
        answer: 0,
        feedback: fb("due to + 명사 = ~때문에.", "The flight was delayed due to fog.", "= because of fog.", "The game was cancelled due to rain.", "비 때문에 경기가 취소되었다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:impact"], sentence: "Smartphones have had a huge impact ___ the way we communicate.",
        answers: ["on"], traps: { to: "have an impact on이 맞습니다.", "for": "have an impact on이 맞습니다." },
        feedback: fb("have an impact on + 명사.", "a huge impact on the way we communicate", "effect on과 같은 전치사.", "It had a big impact on me.", "그것은 내게 큰 영향을 주었다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:contribute"], sentence: "Lack of sleep can contribute ___ poor concentration.",
        answers: ["to"], traps: { "for": "contribute to가 맞습니다.", on: "contribute to가 맞습니다." },
        feedback: fb("contribute to = ~의 한 원인이 되다.", "Lack of sleep can contribute to poor concentration.", "여러 원인 중 하나.", "Everyone contributed to the gift.", "모두가 선물에 돈을 보탰다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:lead-to"], sentence: "Eating too much sugar can lead to gain weight.",
        answers: ["Eating too much sugar can lead to weight gain", "Eating too much sugar can lead to gaining weight", "Eating too much sugar can make you gain weight", "Eating too much sugar can cause weight gain"],
        feedback: fb("lead to + 명사 / -ing.", "Eating too much sugar can lead to weight gain.", "to는 전치사.", "Stress can lead to illness.", "스트레스는 병으로 이어질 수 있다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:trigger"], prompt: "'A single tweet triggered a huge argument online.' 'Triggered' means ___.",
        options: [
          { text: "suddenly started", why: "정답." },
          { text: "slowly ended", why: "trigger는 방아쇠를 당기듯 '갑자기 일으키다'입니다. 서서히 끝났다는 말과 반대입니다." },
          { text: "prevented", why: "prevent는 '막다'입니다. trigger는 일어나게 만드는 것이라 반대입니다." },
        ],
        answer: 0,
        feedback: fb("trigger = (갑자기) 촉발하다.", "A single tweet triggered a huge argument.", "방아쇠를 당기듯.", "Dust can trigger an allergy.", "먼지는 알레르기를 일으킬 수 있다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:factor"], ko: "가격은 휴대폰을 고를 때 핵심 요인이다.",
        words: ["Price", "is", "a", "key", "factor", "when", "choosing", "a", "phone"], answers: ["Price is a key factor when choosing a phone"],
        feedback: fb("a key factor = 핵심 요인.", "Price is a key factor when choosing a phone.", "a factor in + 명사.", "Age is a risk factor.", "나이는 위험 요인이다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:lead-to", "vocab:due-to"], source: "그 사고는 운전자의 실수 때문이었고, 큰 교통 체증으로 이어졌다.",
        answers: ["The accident was due to the driver's mistake, and it led to a big traffic jam", "The accident was due to the driver's mistake and led to a big traffic jam", "The accident was due to a mistake by the driver, and it led to a big traffic jam", "The accident was due to the driver's mistake, and it led to a huge traffic jam", "The accident was due to the driver's error, and it led to a big traffic jam", "The accident was due to driver error, and it led to a big traffic jam", "The accident was caused by the driver's mistake, and it led to a big traffic jam", "The accident was due to the driver's mistake, which led to a big traffic jam", "The accident was due to the driver's mistake and it led to a big traffic jam"],
        feedback: fb("be due to (원인) + lead to (결과).", "The accident was due to the driver's mistake, and it led to a big traffic jam.", "lead – led – led.", "It led to a lot of problems.", "그것은 많은 문제로 이어졌다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Purpose: so that, in order to", titleKo: "목적: so that, in order to",
    objective: "to / in order to / so as to + 원형, so that + 주어 + can·could, in order not to / so as not to로 목적을 정확히 표현합니다.",
    grammarTopicId: "purpose-clauses",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:purpose-clauses"], prompt: "I came to London ___ English.",
        options: [
          { text: "for study", why: "for 뒤에 동사원형을 쓸 수 없습니다." },
          { text: "to study", why: "정답." },
          { text: "for to study", why: "목적은 to + 동사원형만으로 나타냅니다. for를 함께 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("목적 = to + 원형.", "I came to London to study English.", "for + 명사: for my studies.", "She went out to buy bread.", "그녀는 빵을 사러 나갔다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:purpose-clauses"], sentence: "I wrote her number down so that I ___ forget it.",
        answers: ["wouldn't", "would not"], traps: { "won't": "과거 문장이므로 wouldn't.", "don't": "so that + 조동사가 자연스럽습니다." },
        feedback: fb("과거 문장 → so that + could / wouldn't.", "I wrote her number down so that I wouldn't forget it.", "시제 일치.", "She left early so that she could rest.", "그녀는 쉬려고 일찍 나갔다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:purpose-clauses"], sentence: "He walked quietly for not waking the baby.",
        answers: ["He walked quietly so as not to wake the baby", "He walked quietly in order not to wake the baby", "He walked quietly so that he wouldn't wake the baby", "He walked quietly so that he would not wake the baby", "He walked quietly so he wouldn't wake the baby", "He walked quietly so that he didn't wake the baby"],
        feedback: fb("부정의 목적 = so as not to / in order not to.", "He walked quietly so as not to wake the baby.", "for + -ing는 물건의 용도.", "I whispered so as not to disturb anyone.", "아무도 방해하지 않으려고 속삭였다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:purpose-clauses"], prompt: "'This brush is for cleaning shoes.' What does 'for cleaning' describe?",
        options: [
          { text: "the purpose of an object", why: "정답. 물건의 용도." },
          { text: "a past action", why: "과거의 행동이 아닙니다." },
          { text: "a reason someone went somewhere", why: "사람의 목적은 to + 원형." },
        ],
        answer: 0,
        feedback: fb("for + -ing = 물건의 용도.", "This brush is for cleaning shoes.", "사람의 목적 = to + 원형.", "What's this button for?", "이 버튼은 무슨 용도야?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:purpose-clauses"], instruction: "Join with 'so that'.", source: "I'll send you the file now. You can check it before the meeting.",
        answers: ["I'll send you the file now so that you can check it before the meeting", "I will send you the file now so that you can check it before the meeting", "I'll send you the file now, so that you can check it before the meeting"],
        feedback: fb("so that + 다른 주어 + can.", "I'll send you the file now so that you can check it before the meeting.", "주어가 다르면 so that.", "Speak up so that we can hear you.", "들리게 크게 말해 줘."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:purpose-clauses"], ko: "교통량을 줄이기 위해 시는 새 지하철 노선을 만들었다.",
        words: ["In", "order", "to", "reduce", "traffic,", "the", "city", "built", "a", "new", "metro", "line."], answers: ["In order to reduce traffic, the city built a new metro line."],
        feedback: fb("In order to + 원형, 주절.", "In order to reduce traffic, the city built a new metro line.", "문장 앞에서는 In order to가 자연스러움.", "In order to apply, fill in this form.", "지원하려면 이 양식을 작성하세요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:purpose-clauses"], source: "우리는 혼잡 시간을 피하려고 일찍 출발했다.",
        answers: ["We left early to avoid the rush hour", "We left early in order to avoid the rush hour", "We left early so as to avoid the rush hour", "We left early so that we could avoid the rush hour", "We left early to avoid rush hour", "We left early in order to avoid rush hour", "We left early so that we could avoid rush hour", "We set off early to avoid the rush hour", "We set off early to avoid rush hour", "We left early so we could avoid the rush hour", "We left early so as to avoid rush hour"],
        feedback: fb("to / in order to / so that we could.", "We left early so that we could avoid the rush hour.", "과거 → could.", "I left early to catch the train.", "기차를 타려고 일찍 나갔다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: the remote work debate", titleKo: "읽기: 재택근무 논쟁",
    objective: "재택근무에 대한 칼럼을 읽고, 연결어(Furthermore, Despite, whereas, As a result, Nevertheless)가 글의 논리를 어떻게 이끄는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: REMOTE, question: "What happened in 2020, according to the article?",
        options: [
          { text: "Most companies closed forever.", why: "회사가 문을 닫았다는 말은 없습니다. 직원들이 거의 하룻밤 사이에 재택근무를 시작했습니다." },
          { text: "Millions of office workers suddenly started working from home.", why: "정답: 'started working from home almost overnight.'" },
          { text: "The hybrid model was invented.", why: "하이브리드는 나중의 타협안입니다." },
        ],
        answer: 1,
        feedback: fb("almost overnight = 거의 하룻밤 사이에.", "millions of office workers … started working from home almost overnight", "갑작스러운 변화.", "Everything changed overnight.", "모든 것이 하룻밤 사이에 바뀌었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:furthermore"], passage: REMOTE, question: "In paragraph 2, what does 'Furthermore' introduce?",
        options: [
          { text: "Another advantage of remote work", why: "정답. 시간 절약에 이어 교통·오염 감소를 추가." },
          { text: "A disadvantage of remote work", why: "단점은 3단락의 Despite부터입니다." },
          { text: "The writer's conclusion", why: "결론은 마지막 단락입니다." },
        ],
        answer: 0,
        feedback: fb("Furthermore = 같은 방향의 추가.", "Furthermore, fewer cars on the road means less traffic …", "추가 연결어.", "Furthermore, it is cheaper.", "게다가 더 싸다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:contrast-linkers"], passage: REMOTE, question: "Why does paragraph 3 begin with 'Despite these advantages'?",
        options: [
          { text: "To repeat the advantages", why: "반복이 아니라 방향 전환입니다." },
          { text: "To show that the article is now turning to the opposite view", why: "정답." },
          { text: "To give the result of the advantages", why: "결과는 as a result." },
        ],
        answer: 1,
        feedback: fb("Despite + 명사 = 반대 관점으로 전환.", "Despite these advantages, some managers remain unconvinced.", "these = 앞 단락 요약.", "Despite this, they agreed.", "그럼에도 그들은 동의했다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:whereas"], passage: REMOTE, question: "'Some remote workers feel lonely, whereas others find it hard to switch off.' This sentence ___.",
        options: [
          { text: "compares two different problems that different people have", why: "정답." },
          { text: "says that all remote workers feel lonely", why: "some과 others를 구별합니다." },
          { text: "says that loneliness causes people to switch off", why: "인과 관계가 아닙니다." },
        ],
        answer: 0,
        feedback: fb("whereas = 두 대상 비교.", "Some … feel lonely, whereas others find it hard to switch off.", "switch off = 일에서 벗어나 쉬다.", "I can't switch off at weekends.", "주말에도 일 생각을 떨칠 수가 없다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:addition-result-linkers"], passage: REMOTE, question: "What have many companies done 'as a result'?",
        options: [
          { text: "Banned remote work completely", why: "재택근무를 완전히 금지한 것이 아니라 a compromise, 절충안을 골랐습니다." },
          { text: "Chosen a hybrid model with some office days and some home days", why: "정답." },
          { text: "Moved all their staff to the countryside", why: "시골로 옮겼다는 말은 없습니다. As a result 뒤의 'hybrid' model이 답입니다." },
        ],
        answer: 1,
        feedback: fb("As a result = 앞 단락들의 장단점 → 결과.", "As a result, many companies have chosen a compromise: a 'hybrid' model …", "compromise = 타협안.", "We reached a compromise.", "우리는 타협점에 도달했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:nevertheless"], source: "Nevertheless, it seems unlikely that office life will ever return completely to the way it was.",
        answers: ["그럼에도 불구하고 사무실 생활이 예전과 완전히 똑같이 돌아갈 것 같지는 않다", "그럼에도 사무실 생활이 예전 모습으로 완전히 돌아갈 가능성은 낮아 보인다", "그렇지만 사무실 생활이 완전히 예전으로 돌아갈 것 같지는 않다", "그럼에도 불구하고 사무실 생활이 완전히 예전처럼 돌아갈 것 같지는 않아 보인다", "그럼에도 불구하고 직장 생활이 예전 모습으로 완전히 돌아갈 가능성은 낮아 보인다", "그래도 사무실 생활이 예전과 완전히 같아질 것 같지는 않다"],
        feedback: fb("Nevertheless = 그럼에도 불구하고.", "it seems unlikely that … = ~할 것 같지 않다", "the way it was = 예전 그대로.", "It will never be the way it was.", "결코 예전 같지는 않을 것이다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a university lecture", titleKo: "듣기: 대학 강의",
    objective: "도시 열섬 현상에 대한 짧은 강의를 듣고, 원인(due to)·추가(Furthermore)·결과(As a result)·목적(in order to) 표현으로 강의의 흐름을 따라갑니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening"],
        audio: "Good morning, everyone. Today we're going to look at why cities are often warmer than the countryside around them.",
        answers: ["Good morning, everyone. Today we're going to look at why cities are often warmer than the countryside around them.", "Good morning everyone. Today we're going to look at why cities are often warmer than the countryside around them", "Good morning, everyone. Today we are going to look at why cities are often warmer than the countryside around them"],
        feedback: fb("강의 도입 = 주제 소개.", "Today we're going to look at why …", "look at = 살펴보다.", "Today we're going to discuss climate.", "오늘은 기후에 대해 논의하겠습니다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:due-to"],
        audio: "This is known as the urban heat island effect. It is largely due to materials such as concrete and asphalt, which absorb heat during the day and release it at night.",
        options: ["Concrete and asphalt store heat in the day and release it at night.", "Cities are closer to the sun than villages.", "Cities get more sunshine than the countryside."], answers: ["Concrete and asphalt store heat in the day and release it at night."],
        feedback: fb("largely due to = 주로 ~때문에.", "It is largely due to materials such as concrete and asphalt …", "absorb ↔ release.", "The delay was largely due to the weather.", "지연은 주로 날씨 때문이었다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:furthermore"],
        audio: "Furthermore, cities usually have fewer trees and plants, which normally help to cool the air.",
        options: ["Trees help to cool the air, and cities have fewer of them.", "Trees make cities warmer.", "Cities have more plants than the countryside."], answers: ["Trees help to cool the air, and cities have fewer of them."],
        feedback: fb("Furthermore = 두 번째 원인 추가.", "Furthermore, cities usually have fewer trees …", "추가 연결어 = 새로운 근거 신호.", "Furthermore, the air is cleaner.", "게다가 공기도 더 깨끗하다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:purpose-clauses"],
        audio: "As a result, some cities are planting more trees in order to reduce summer temperatures.",
        answers: ["As a result, some cities are planting more trees in order to reduce summer temperatures.", "As a result some cities are planting more trees in order to reduce summer temperatures", "As a result, some cities are planting more trees in order to reduce summer temperatures"],
        feedback: fb("As a result + in order to.", "As a result, some cities are planting more trees in order to reduce summer temperatures.", "결과 + 목적.", "They work late in order to finish on time.", "제시간에 끝내려고 늦게까지 일한다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:contrast-linkers"],
        audio: "Whereas a shady park can feel pleasantly cool on a summer afternoon, a car park nearby may be several degrees hotter.",
        options: ["A park can be cooler than a car park nearby.", "Car parks are cooler than parks.", "Parks and car parks have the same temperature."], answers: ["A park can be cooler than a car park nearby."],
        feedback: fb("Whereas A, B = A와 B 비교.", "Whereas a shady park can feel pleasantly cool, a car park nearby may be several degrees hotter.", "several degrees = 몇 도.", "Whereas the north is cold, the south is warm.", "북쪽은 추운 반면 남쪽은 따뜻하다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:purpose-clauses", "grammar:addition-result-linkers"],
        target: "Lecturer: Before we finish, can anyone suggest another way to cool a city and explain why it would work?", promptKo: "도시를 시원하게 할 방법을 하나 제안하고, in order to / so that으로 목적을, because / as a result / therefore로 이유나 결과를 말하세요.",
        requirements: [
          { pattern: "\\b(in order to|so as to|so that|in order not to)\\b", label: "목적 표현" },
          { pattern: "\\b(because|as a result|therefore|consequently|so|this means|which means|due to)\\b", label: "이유·결과 표현" },
        ],
        feedback: fb("제안 + 목적 + 이유.", "Cities could paint roofs white in order to reflect sunlight. As a result, buildings would absorb less heat.", "제안은 could / should.", "We could build more parks so that people can cool down.", "사람들이 더위를 식힐 수 있도록 공원을 더 만들 수 있다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a discursive essay", titleKo: "쓰기: 찬반 에세이",
    objective: "서론(주제 제시) → 찬성 측 근거 → 반대 측 근거 → 결론(자신의 의견) 구조로, 다양한 연결어를 사용해 찬반 에세이를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:addition-result-linkers"], prompt: "Which linker is best to START the paragraph with the opposite view?",
        options: [
          { text: "Moreover, …", why: "같은 방향의 정보를 추가합니다." },
          { text: "On the other hand, …", why: "정답. 반대 관점으로 전환." },
          { text: "Therefore, …", why: "Therefore는 앞말의 결과를 말할 때 씁니다. 반대 의견을 꺼낼 때는 On the other hand입니다." },
        ],
        answer: 1,
        feedback: fb("반대 관점 = On the other hand / However.", "On the other hand, there are some serious drawbacks.", "문단의 방향을 알리는 연결어.", "On the other hand, it is expensive.", "반면에 그것은 비싸다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:addition-result-linkers"], sentence: "In addition to improve communication, smartphones help us stay safe.",
        answers: ["In addition to improving communication, smartphones help us stay safe", "In addition to improving communication, smartphones help us to stay safe"],
        feedback: fb("in addition to + -ing.", "In addition to improving communication, smartphones help us stay safe.", "to는 전치사.", "In addition to working, he studies.", "그는 일하는 것 외에 공부도 한다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:contrast-linkers", "grammar:addition-result-linkers", "grammar:purpose-clauses"],
        prompt: "Write a discursive essay: 'Should teenagers have smartphones?' Give both sides and your own opinion (10–12 sentences).",
        promptKo: "'10대가 스마트폰을 가져야 할까?'에 대한 찬반 에세이를 10~12문장으로 쓰세요. 대조 연결어(despite / although / whereas / however / on the other hand) 한 번, 추가 연결어(furthermore / moreover / in addition) 한 번, 결과 연결어(therefore / consequently / as a result) 한 번, 목적 표현(in order to / so that / so as to) 한 번을 넣으세요.",
        minWords: 120,
        requirements: [
          { pattern: "\\b(despite|in spite of|although|even though|whereas|however|nevertheless|on the other hand)\\b", label: "대조 연결어" },
          { pattern: "\\b(furthermore|moreover|in addition|what's more)\\b", label: "추가 연결어" },
          { pattern: "\\b(therefore|consequently|as a result|thus)\\b", label: "결과 연결어" },
          { pattern: "\\b(in order to|in order not to|so that|so as to|so as not to)\\b", label: "목적 표현" },
        ],
        sample: "Should teenagers have smartphones?\nToday, most teenagers own a smartphone, and many parents wonder whether this is a good thing. There are strong arguments on both sides.\nOn the one hand, smartphones help teenagers stay safe. Parents can contact their children at any time, so that they know where they are. Furthermore, phones are useful for schoolwork, because students can look up information and work together on projects online.\nOn the other hand, smartphones can be a serious distraction. Many teenagers check their phones late at night, and as a result, they do not get enough sleep. In addition, social media can make young people feel anxious about how they look.\nIn my opinion, despite these problems, teenagers should be allowed to have smartphones. However, parents and schools need to set clear rules in order to protect young people. Therefore, I believe the real question is not whether teenagers have phones, but how they use them.",
        feedback: fb("서론 → 찬성 → 반대 → 결론.", "On the one hand, … Furthermore, … On the other hand, … As a result, … Therefore, …", "각 문단의 첫 연결어가 방향을 알려 줍니다.", "In conclusion, there are good arguments on both sides.", "결론적으로 양쪽 모두 타당한 주장이 있다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Addition and result linkers", titleKo: "추가·결과 연결어",
    objective: "in addition, furthermore, moreover와 therefore, consequently, as a result를 올바른 위치와 구두점으로 쓰고, 구어와 격식체를 구별합니다.",
    grammarTopicId: "addition-result-linkers",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:addition-result-linkers"], prompt: "The factory closed. ___, hundreds of people lost their jobs.",
        options: [
          { text: "As a result", why: "정답. 결과." },
          { text: "In addition", why: "추가가 아니라 결과입니다." },
          { text: "Whereas", why: "whereas는 문장 부사가 아니고, 비교입니다." },
        ],
        answer: 0,
        feedback: fb("As a result = 그 결과.", "The factory closed. As a result, hundreds of people lost their jobs.", "실제로 일어난 결과.", "As a result, prices went up.", "그 결과 가격이 올랐다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:addition-result-linkers"], sentence: "As a result ___ the storm, all flights were cancelled.",
        answers: ["of"], traps: { to: "as a result of + 명사.", "for": "as a result of + 명사." },
        feedback: fb("as a result of + 명사.", "As a result of the storm, all flights were cancelled.", "as a result, + 문장.", "As a result of the strike, schools closed.", "파업으로 학교가 문을 닫았다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:addition-result-linkers"], sentence: "The rent is very high. Moreover, the flat is beautiful and bright.",
        answers: ["The rent is very high. However, the flat is beautiful and bright", "The rent is very high. Nevertheless, the flat is beautiful and bright", "The rent is very high. On the other hand, the flat is beautiful and bright", "The rent is very high, but the flat is beautiful and bright"],
        feedback: fb("moreover = 같은 방향의 추가.", "The rent is very high. However, the flat is beautiful and bright.", "단점 → 장점은 대조.", "It's small. However, it's cheap.", "작지만 싸다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:addition-result-linkers"], prompt: "Which sentence is correctly punctuated for a formal essay?",
        options: [
          { text: "Prices rose, therefore people bought less.", why: "쉼표만으로 두 절을 이을 수 없습니다." },
          { text: "Prices rose; therefore, people bought less.", why: "정답." },
          { text: "Prices rose therefore, people bought less.", why: "therefore는 접속사가 아니라 부사라서 앞에 세미콜론이나 마침표가 필요합니다." },
        ],
        answer: 1,
        feedback: fb("; therefore, 또는 . Therefore,", "Prices rose; therefore, people bought less.", "구어는 so.", "It was late; therefore, we stopped.", "늦어서 우리는 멈췄다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:addition-result-linkers"], instruction: "Rewrite starting with 'In addition to'.", source: "The job pays well. It also offers free training.",
        answers: ["In addition to paying well, the job offers free training", "In addition to paying well the job offers free training", "In addition to a good salary, the job offers free training", "In addition to paying well, the job also offers free training"],
        feedback: fb("In addition to + -ing / 명사.", "In addition to paying well, the job offers free training.", "to + -ing.", "In addition to cooking, he cleans.", "그는 요리 외에 청소도 한다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:addition-result-linkers"], ko: "비행기가 취소되었고, 그 결과 우리는 결혼식을 놓쳤다.",
        words: ["The", "flight", "was", "cancelled,", "and", "we", "consequently", "missed", "the", "wedding."], answers: ["The flight was cancelled, and we consequently missed the wedding."],
        feedback: fb("문장 중간: 주어 + consequently + 동사.", "The flight was cancelled, and we consequently missed the wedding.", "위치를 바꾸면 글이 세련됨.", "We therefore decided to wait.", "그래서 우리는 기다리기로 했다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:addition-result-linkers"], source: "자전거 타기는 건강에 좋다. 게다가 공기를 오염시키지도 않는다.",
        answers: ["Cycling is good for your health. Furthermore, it doesn't pollute the air", "Cycling is good for your health. Moreover, it doesn't pollute the air", "Cycling is good for your health. In addition, it doesn't pollute the air", "Cycling is good for your health. What's more, it doesn't pollute the air", "Cycling is good for your health. Furthermore, it does not pollute the air", "Cycling is good for your health. Moreover, it does not pollute the air", "Cycling is good for your health. In addition, it does not pollute the air", "Cycling is good for health. Furthermore, it doesn't pollute the air", "Cycling is good for health. Moreover, it doesn't pollute the air", "Riding a bike is good for your health. Moreover, it doesn't pollute the air", "Riding a bike is good for your health. Furthermore, it doesn't pollute the air", "Cycling is good for your health. Also, it doesn't pollute the air", "Cycling is healthy. Moreover, it doesn't pollute the air"],
        feedback: fb("추가 = Furthermore / Moreover / In addition.", "Cycling is good for your health. Moreover, it doesn't pollute the air.", "pollute = 오염시키다.", "Moreover, it's free.", "게다가 무료다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 4 exam", titleKo: "4단원 시험",
    objective: "B2 4단원의 연결어·원인과 결과 어휘, 대조(despite, whereas), 목적(so that, in order to), 추가·결과 연결어, 연결어 끊어 읽기, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:contrast-linkers"], sentence: "___ feeling nervous, she gave an excellent presentation.",
        answers: ["Despite"], traps: { Although: "although 뒤에는 절이 옵니다.", However: "However는 문장 부사입니다." },
        feedback: fb("Despite + -ing.", "Despite feeling nervous, she gave an excellent presentation.", "= In spite of feeling nervous.", "Despite being young, he leads the team.", "그는 젊은데도 팀을 이끈다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:purpose-clauses"], prompt: "She saved money ___ she could travel in the summer.",
        options: [
          { text: "so that", why: "정답. so that + 주어 + could." },
          { text: "in order to", why: "in order to 뒤에는 동사원형이 옵니다." },
          { text: "for", why: "for 뒤에 절이 올 수 없습니다." },
        ],
        answer: 0,
        feedback: fb("so that + 주어 + could (과거).", "She saved money so that she could travel.", "= in order to travel.", "I study so that I can pass.", "합격하려고 공부한다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:contrast-linkers"], sentence: "Although the film was long, but it was never boring.",
        answers: ["Although the film was long, it was never boring", "The film was long, but it was never boring", "Even though the film was long, it was never boring", "Though the film was long, it was never boring"],
        feedback: fb("although + but ✗.", "Although the film was long, it was never boring.", "둘 중 하나만.", "Although it was cheap, it was good.", "쌌지만 좋았다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:impact"], sentence: "The new law will have a big impact ___ small businesses.",
        answers: ["on"], traps: { to: "impact on이 맞습니다.", "for": "impact on이 맞습니다." },
        feedback: fb("impact on.", "a big impact on small businesses", "effect on과 같음.", "It has a positive impact on health.", "그것은 건강에 긍정적인 영향을 준다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:addition-result-linkers"], prompt: "Which linker is LEAST suitable for chatting with a friend?",
        options: [
          { text: "what's more", why: "구어에서 자연스럽습니다." },
          { text: "so", why: "구어에서 가장 흔합니다." },
          { text: "moreover", why: "정답. 매우 격식 있는 표현입니다." },
        ],
        answer: 2,
        feedback: fb("moreover = 격식.", "Moreover, … (에세이)", "구어: also, plus, what's more, so.", "What's more, it was free!", "게다가 공짜였어!"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:purpose-clauses"], instruction: "Rewrite using 'so as not to'.", source: "I turned my phone off because I didn't want to disturb anyone.",
        answers: ["I turned my phone off so as not to disturb anyone", "I turned off my phone so as not to disturb anyone"],
        feedback: fb("so as not to + 원형.", "I turned my phone off so as not to disturb anyone.", "= in order not to.", "He left early so as not to be late.", "늦지 않으려고 일찍 나갔다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:pausing-linkers"],
        audio: "The course is expensive. Nevertheless, most students say it's worth the money.",
        options: ["The course costs a lot, but students think it's worth it.", "The course is cheap, so students like it.", "Students say the course is too expensive."], answers: ["The course costs a lot, but students think it's worth it."],
        feedback: fb("Nevertheless = 그럼에도 불구하고.", "The course is expensive. Nevertheless, most students say it's worth the money.", "양보.", "Nevertheless, I enjoyed it.", "그래도 즐거웠다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading", "vocab:moreover"], passage: REMOTE, question: "According to managers who are unconvinced, why is the office useful?",
        options: [
          { text: "New employees learn faster, and casual conversations lead to new ideas.", why: "정답: 'Moreover, casual conversations … often lead to new ideas.'" },
          { text: "Offices are cheaper than homes.", why: "사무실 비용은 나오지 않습니다. They argue that 뒤의 배우는 속도와 새 아이디어가 근거입니다." },
          { text: "Employees sleep better at the office.", why: "수면 이야기는 없습니다. 관리자들의 근거는 They argue that과 Moreover 뒤에 있습니다." },
        ],
        answer: 0,
        feedback: fb("Moreover = 두 번째 근거 추가.", "They argue that new employees learn faster … Moreover, casual conversations … lead to new ideas.", "lead to = ~로 이어지다.", "Talking can lead to new ideas.", "대화는 새로운 아이디어로 이어질 수 있다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:pausing-linkers", "speaking"],
        target: "Prices went up sharply. As a result, many people stopped eating out.",
        feedback: fb("as a reSULT, | + 쉼.", "PRICes went UP SHARPly ↘ | as a reSULT, | MAny PEOple STOPPED eating OUT ↘", "as_a [애저].", "As a result, sales fell.", "그 결과 매출이 떨어졌다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:whereas"], source: "도시 생활은 신나는 반면 시골 생활은 더 여유롭다.",
        answers: ["City life is exciting, whereas country life is more relaxing", "City life is exciting, whereas country life is more relaxed", "City life is exciting, while country life is more relaxing", "City life is exciting, while country life is more relaxed", "City life is exciting whereas country life is more relaxing", "Life in the city is exciting, whereas life in the countryside is more relaxing", "City life is exciting, whereas life in the country is more relaxing", "City life is exciting, whereas country life is more laid-back", "Whereas city life is exciting, country life is more relaxing", "City life is exciting, whereas rural life is more relaxing"],
        feedback: fb("A, whereas B.", "City life is exciting, whereas country life is more relaxing.", "두 대상 비교.", "Summer is hot, whereas winter is cold.", "여름은 더운 반면 겨울은 춥다."),
      },
    ],
  },
];
