import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u13";

const ELECTIONS =
  "How UK general elections work\nThe United Kingdom is divided into 650 constituencies, each of which elects one Member of Parliament (MP) to the House of Commons. Elections use a system known as 'first past the post', under which the candidate who receives the most votes in a constituency wins the seat, even if he or she does not have a majority of the votes cast.\nA general election must be held at least every five years, although the Prime Minister can ask for Parliament to be dissolved earlier. On polling day, voters go to a polling station, where they mark a cross next to the name of a single candidate on their ballot paper.\nThe party which wins more than half of the seats, that is, at least 326, can normally form a government on its own, and its leader becomes Prime Minister. If no party achieves this, the result is described as a 'hung parliament'. In such a situation, the largest party may try to govern as a minority, or it may form a coalition with another party. This happened in 2010, when the Conservatives and the Liberal Democrats formed a coalition government, the first in the UK since the Second World War.\nSupporters of first past the post argue that it usually produces stable governments and a clear link between each MP and the people whom he or she represents. Critics, on the other hand, point out that the share of seats a party wins can differ greatly from the share of votes it receives, which is why some campaigners have called for a more proportional system. In 2011, a referendum was held on replacing first past the post with the 'alternative vote', a system whereby voters rank candidates in order of preference, but the proposal was rejected.";

export const c1u13: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Systems and processes", titleKo: "시스템과 과정 어휘",
      objective: "시스템과 과정을 설명할 때 쓰는 어휘(mechanism, infrastructure, component, sequence, cycle, phase)를 익힙니다.",
      vocabIds: ["mechanism", "infrastructure", "component", "sequence", "cycle", "phase"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:infrastructure"], prompt: "Roads, bridges, power lines and water pipes are all part of a country's ___.",
          options: [
            { text: "infrastructure", why: "정답. 사회 기반 시설." },
            { text: "architecture", why: "architecture는 '건축, 건축 양식'입니다. 도로와 전기, 수도 같은 기반 시설은 infrastructure입니다." },
            { text: "furniture", why: "furniture는 '가구'입니다. 도로와 전기, 수도 같은 기반 시설은 infrastructure입니다." },
          ],
          answer: 0,
          feedback: fb("infrastructure = 기반 시설 (불가산).", "Roads and bridges are part of a country's infrastructure.", "invest in infrastructure.", "digital infrastructure", "디지털 인프라"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:mechanism"], sentence: "The body has a natural ___ for controlling its temperature.",
          answers: ["mechanism", "system"], traps: { mechanic: "mechanic은 정비공입니다.", mechanical: "형용사입니다." },
          feedback: fb("mechanism for + -ing = ~하는 메커니즘.", "The body has a natural mechanism for controlling its temperature.", "defence mechanism.", "a defence mechanism", "방어 기제"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:component"], prompt: "The factory makes electronic ___ for smartphones.",
          options: [
            { text: "components", why: "정답. 부품." },
            { text: "compliments", why: "compliments는 '칭찬'입니다. 스마트폰을 이루는 '부품'은 components입니다." },
            { text: "competitions", why: "competitions는 '대회, 경쟁'입니다. 스마트폰을 이루는 '부품'은 components입니다." },
          ],
          answer: 0,
          feedback: fb("component = 구성 요소, 부품.", "The factory makes electronic components.", "a key component.", "a key component", "핵심 요소"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:sequence"], sentence: "Put the pictures in the correct sequency.",
          answers: ["Put the pictures in the correct sequence", "Put the pictures in the correct order"],
          feedback: fb("sequence 철자.", "Put the pictures in the correct sequence.", "in sequence = 순서대로.", "a sequence of events", "일련의 사건"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:cycle"], sentence: "Water evaporates, forms clouds, falls as rain and returns to the sea in a continuous ___.",
          answers: ["cycle", "process"], traps: { circle: "circle은 원(도형)입니다. 순환 과정은 cycle.", recycle: "recycle은 재활용하다입니다." },
          feedback: fb("cycle = 순환 (the water cycle).", "… in a continuous cycle.", "life cycle, business cycle.", "the water cycle", "물의 순환"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:phase"], ko: "프로젝트의 첫 단계는 다음 달에 완료될 것이다.",
          words: ["The", "first", "phase", "of", "the", "project", "will", "be", "completed", "next", "month"], answers: ["The first phase of the project will be completed next month"],
          feedback: fb("phase = 단계, 국면.", "The first phase of the project will be completed next month.", "phase in/out = 단계적 도입/폐지.", "phase out", "단계적으로 폐지하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:component", "vocab:mechanism"], source: "각 부품은 전체 메커니즘에서 특정한 역할을 한다.",
          answers: ["Each component plays a specific role in the overall mechanism", "Each component has a specific role in the overall mechanism", "Each component plays a particular role in the whole mechanism", "Each component plays a specific role in the mechanism as a whole", "Each component plays a specific role in the whole mechanism"],
          feedback: fb("play a role in.", "Each component plays a specific role in the overall mechanism.", "each + 단수.", "play a key role", "핵심 역할을 하다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Preposition + which/whom", titleKo: "전치사 + which/whom",
      objective: "격식 문체에서 관계대명사 앞에 전치사를 두는 구조(the system on which …, the person to whom …, each of which, most of whom)를 정확히 사용합니다.",
      grammarTopicId: "preposition-relative",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:preposition-relative"], prompt: "Choose the formal version of 'the system we depend on'.",
          options: [
            { text: "the system on which we depend", why: "정답. 전치사 + which." },
            { text: "the system on that we depend", why: "전치사 뒤에는 that을 쓸 수 없습니다." },
            { text: "the system which we depend", why: "전치사 on이 빠졌습니다." },
          ],
          answer: 0,
          feedback: fb("depend on → on which.", "the system on which we depend", "전치사 뒤 that ✗.", "the extent to which", "~하는 정도"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:preposition-relative"], sentence: "The MP represents the people ___ whom she was elected.",
          answers: ["by"], traps: { from: "be elected by + 사람입니다.", for: "의미가 맞지 않습니다." },
          feedback: fb("be elected by → by whom.", "the people by whom she was elected", "동사의 전치사를 앞으로.", "by whom", "~에 의해"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:preposition-relative"], sentence: "The UK has 650 constituencies, each of them elects one MP.",
          answers: ["The UK has 650 constituencies, each of which elects one MP"],
          feedback: fb("each of which (관계절) / each of them (새 문장).", "… 650 constituencies, each of which elects one MP.", "쉼표 뒤 them은 문장 연결 불가.", "most of whom", "그중 대부분은"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:preposition-relative"], instruction: "Make it formal: move the preposition before 'whom'.", source: "The manager I reported to has left the company.",
          answers: ["The manager to whom I reported has left the company"],
          feedback: fb("report to → to whom.", "The manager to whom I reported has left the company.", "whom 필수 (who ✗).", "to whom it may concern", "관계자 귀하"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:preposition-relative"], prompt: "There were 200 applicants, ___ were invited to an interview.",
          options: [
            { text: "only ten of whom", why: "정답. 수량 + of whom." },
            { text: "only ten of them who", why: "them과 who를 겹쳐 쓸 수 없습니다. 앞 문장을 잇는 관계대명사는 of 뒤에서 whom이 됩니다." },
            { text: "only ten of who", why: "전치사 뒤에는 whom." },
          ],
          answer: 0,
          feedback: fb("수량 + of + whom/which.", "200 applicants, only ten of whom were invited", "some/many/none/both of whom.", "none of which", "그중 아무것도"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:preposition-relative"], ko: "이것이 결정이 내려지는 과정이다.",
          words: ["This", "is", "the", "process", "by", "which", "decisions", "are", "made"], answers: ["This is the process by which decisions are made"],
          feedback: fb("the process by which = ~하는 과정.", "This is the process by which decisions are made.", "방법·수단은 by which.", "the means by which", "~하는 수단"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:preposition-relative"], source: "그 위원회에는 열 명의 위원이 있는데, 그중 세 명은 외부 전문가이다.",
          answers: ["The committee has ten members, three of whom are external experts", "The committee has ten members, three of whom are outside experts", "There are ten members on the committee, three of whom are external experts", "The committee consists of ten members, three of whom are external experts", "The committee has ten members, three of whom are independent experts"],
          feedback: fb("숫자 + of whom.", "The committee has ten members, three of whom are external experts.", "한 문장으로 연결.", "two of which", "그중 두 개"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: pauses with non-defining clauses", titleKo: "발음: 비제한 관계절의 멈춤",
      objective: "비제한 관계절(쉼표가 있는 관계절)은 앞뒤에 짧게 멈추고 낮고 빠르게 말해 '추가 정보'임을 드러내며, 제한 관계절은 멈춤 없이 이어 말합니다.",
      pronunciationId: "non-defining-pauses",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:non-defining-pauses"], prompt: "How is the clause in commas usually spoken? 'My brother, who lives in Busan, is a doctor.'",
          options: [
            { text: "With short pauses before and after, in a slightly lower, quicker voice", why: "정답. 괄호처럼 들리게." },
            { text: "With no pauses at all", why: "제한 관계절의 발음입니다." },
            { text: "Louder than the rest of the sentence", why: "보통 덧붙임 정보는 낮게 말합니다." },
          ],
          answer: 0,
          feedback: fb("비제한 = 멈춤 + 낮은 음.", "my BROther | who lives in BUsan | is a DOCtor", "쉼표 = 멈춤.", "a parenthetical tone", "삽입 어조"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:non-defining-pauses", "speaking"],
          target: "The Prime Minister, who was elected in July, has announced new reforms.",
          feedback: fb("관계절 앞뒤 멈춤, 낮고 빠르게.", "the PRIME MINister | who was eLECted in juLY | has anNOUNCED NEW reFORMS", "주절은 다시 원래 높이로.", "who was elected", "선출된"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:non-defining-pauses", "listening"],
          audio: "My sister who lives in London is a teacher.",
          options: ["No pauses: I have more than one sister, and I mean the one in London.", "Pauses: I have only one sister.", "The speaker has no sister."], answers: ["No pauses: I have more than one sister, and I mean the one in London."],
          feedback: fb("멈춤 없음 = 제한 관계절 = 여러 자매 중 하나.", "my SISter who lives in LONdon is a TEACHer", "발음으로 의미 구별.", "defining vs non-defining", "제한 vs 비제한"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:non-defining-pauses"], prompt: "'The students, who had studied hard, passed.' With pauses, this means ___.",
          options: [
            { text: "all the students had studied hard, and all passed", why: "정답. 비제한." },
            { text: "only the students who studied hard passed", why: "멈춤이 없을 때(제한)의 의미입니다." },
            { text: "none of the students passed", why: "passed라고 했으니 모두 합격했습니다. 쉼을 두면 '학생 전체'에 대한 덧붙임이 됩니다." },
          ],
          answer: 0,
          feedback: fb("멈춤 유무로 의미가 바뀜.", "the STUdents | who had STUDied HARD | PASSED", "비제한 = 전체에 대한 추가 정보.", "all of them", "그들 모두"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:non-defining-pauses", "speaking"],
          target: "Seoul, which has a population of over nine million, is the capital of South Korea.",
          feedback: fb("숫자가 있어도 덧붙임 어조.", "SEOUL | which has a popuLAtion of over NINE MILlion | is the CAPital of south koREa", "멈춤으로 구조 표시.", "over nine million", "900만 이상"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:non-defining-pauses", "listening"],
          audio: "The report, which was published yesterday, criticises the government.",
          answers: ["The report, which was published yesterday, criticises the government.", "The report, which was published yesterday, criticises the government", "The report, which was published yesterday, criticizes the government", "The report which was published yesterday criticises the government"],
          feedback: fb("멈춤 = 쉼표.", "the rePORT | which was PUBlished YESterday | CRITicises the GOVernment", "받아 쓸 때 쉼표 표시.", "criticise", "비판하다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Explain a system", titleKo: "말하기: 시스템 설명하기",
      objective: "익숙한 시스템(교통카드, 대학 입시, 재활용 등)이 어떻게 작동하는지 관계절과 과정 어휘를 사용해 순서대로 설명합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:preposition-relative"],
          target: "This is the process by which waste is sorted and recycled.",
          feedback: fb("the process by which.", "this is the PROcess by which WASTE is SORted and reCYcled", "시스템 설명의 첫 문장.", "Let me explain how it works.", "어떻게 작동하는지 설명할게요."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:sequence"],
          target: "Visitor: How does the transport card system in Seoul work?", promptKo: "순서 표현(First, … Then, … Once …, …)으로 과정을 설명하세요.",
          requirements: [
            { pattern: "\\b(first|firstly|to begin with)\\b[\\s\\S]*\\b(then|next|after that|once|finally)\\b", label: "순서 표현" },
          ],
          feedback: fb("과정 = 순서 표현.", "First, you buy a card at a convenience store. Then you top it up, and once it has money on it, you just tap it on the reader.", "top up = 충전하다.", "tap your card", "카드를 대다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:non-defining-clauses"],
          target: "Visitor: Can it be used on buses as well?", promptKo: "비제한 관계절(, which …)로 추가 정보를 넣어 답하세요.",
          requirements: [
            { pattern: ", which\\b|\\bwhich (means|is|makes|also)\\b", label: "비제한 관계절" },
          ],
          feedback: fb("which = 앞 내용에 대한 추가 정보.", "Yes, and you get a discount when you transfer, which makes it really cheap.", "which가 앞 절 전체를 받음.", "which is handy", "그래서 편리해요"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:mechanism"],
          target: "Visitor: How does the system know how much to charge?", promptKo: "mechanism / system / based on / depending on 으로 원리를 설명하세요.",
          requirements: [
            { pattern: "\\b(based on|depending on|depends on|according to|calculated|mechanism|system)\\b", label: "원리 설명" },
          ],
          feedback: fb("원리 = based on / depends on.", "The fare is calculated based on the distance you travel, so you tap in and tap out.", "tap in/out = 승하차 시 대다.", "depending on the distance", "거리에 따라"),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:whereby-wherein"],
          target: "Visitor: Is there any kind of discount for regular users?", promptKo: "a system whereby … / a scheme in which … 로 할인 제도를 설명하세요.",
          requirements: [
            { pattern: "\\b(whereby|in which|under which|by which)\\b", label: "whereby / in which" },
          ],
          feedback: fb("a system whereby = ~하는 제도.", "Yes, there's a scheme whereby frequent users get some of their fares back.", "격식 + 설명.", "a scheme whereby", "~하는 제도"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Governance", titleKo: "거버넌스·정치 어휘",
      objective: "정치와 행정 체계를 설명하는 어휘(governance, legislation, constituency, referendum, coalition, accountability)를 익힙니다.",
      vocabIds: ["governance", "legislation", "constituency", "referendum", "coalition", "accountability"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:referendum"], prompt: "A vote in which all citizens decide on a single political question is a ___.",
          options: [
            { text: "referendum", why: "정답. 국민투표." },
            { text: "reference", why: "reference는 '참고, 언급'입니다. 국민이 한 문제를 직접 투표로 정하는 것은 referendum입니다." },
            { text: "constituency", why: "constituency는 의원을 뽑는 '선거구'입니다. 국민투표는 referendum입니다." },
          ],
          answer: 0,
          feedback: fb("referendum = 국민투표.", "The UK held a referendum on EU membership in 2016.", "복수 referendums / referenda.", "hold a referendum", "국민투표를 실시하다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:coalition"], sentence: "No party won a majority, so two parties formed a ___ government.",
          answers: ["coalition"], traps: { collision: "collision은 충돌입니다.", collation: "collation은 대조·수집입니다." },
          feedback: fb("coalition = 연립.", "Two parties formed a coalition government.", "/ˌkəʊəˈlɪʃn/.", "a coalition partner", "연정 파트너"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:legislation"], prompt: "'New legislation' means ___.",
          options: [
            { text: "new laws", why: "정답. 법률 (불가산)." },
            { text: "new legs", why: "글자 그대로의 오해입니다." },
            { text: "new elections", why: "선거는 election입니다. legislation은 '법률, 법을 만드는 일'입니다." },
          ],
          answer: 0,
          feedback: fb("legislation = 법률, 입법 (불가산).", "The government introduced new legislation.", "a piece of legislation.", "a piece of legislation", "법률 하나"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:accountability"], sentence: "Voters want more accountable from their politicians.",
          answers: ["Voters want more accountability from their politicians"],
          feedback: fb("want + 명사 accountability.", "Voters want more accountability from their politicians.", "형용사 accountable to.", "hold somebody accountable", "~에게 책임을 묻다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:constituency"], sentence: "Each MP represents one ___ and the people who live there.",
          answers: ["constituency", "district", "area"], traps: { constitution: "constitution은 헌법입니다.", constituent: "constituent는 유권자(사람) 또는 구성 요소입니다." },
          feedback: fb("constituency = 선거구.", "Each MP represents one constituency.", "constitution과 구별.", "constituents", "선거구 주민"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:governance"], ko: "좋은 거버넌스는 투명성과 책임성을 요구한다.",
          words: ["Good", "governance", "requires", "transparency", "and", "accountability"], answers: ["Good governance requires transparency and accountability"],
          feedback: fb("governance = 통치·관리 방식.", "Good governance requires transparency and accountability.", "government(정부)와 구별.", "corporate governance", "기업 지배 구조"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:referendum", "vocab:legislation"], source: "그 법안은 국민투표에서 부결되었다.",
          answers: ["The proposal was rejected in a referendum", "The bill was rejected in a referendum", "The proposed law was rejected in a referendum", "The bill was voted down in a referendum", "The proposal was defeated in a referendum"],
          feedback: fb("be rejected in a referendum.", "The proposal was rejected in a referendum.", "bill = 법안.", "pass a bill", "법안을 통과시키다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Non-defining relative clauses", titleKo: "비제한 관계절",
      objective: "쉼표로 구분되는 비제한 관계절로 추가 정보를 덧붙이고, that을 쓰지 않으며, which로 앞 절 전체를 받는 구조를 정확히 사용합니다.",
      grammarTopicId: "non-defining-clauses",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:non-defining-clauses"], prompt: "Which sentence is correct?",
          options: [
            { text: "Seoul, which is the capital, has over nine million people.", why: "정답. 비제한 + which + 쉼표." },
            { text: "Seoul, that is the capital, has over nine million people.", why: "비제한 관계절에는 that을 쓰지 않습니다." },
            { text: "Seoul which is the capital has over nine million people.", why: "고유 명사 뒤 추가 정보는 쉼표가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("비제한 = 쉼표 + which/who (that ✗).", "Seoul, which is the capital, has over nine million people.", "고유 명사 뒤는 항상 비제한.", "my mother, who …", "우리 엄마는, …"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:non-defining-clauses"], sentence: "The train was cancelled, ___ meant we had to take a taxi.",
          answers: ["which"], traps: { that: "앞 절 전체를 받는 관계사는 which입니다.", what: "what은 선행사를 포함하므로 맞지 않습니다." },
          feedback: fb("which = 앞 절 전체.", "The train was cancelled, which meant we had to take a taxi.", "sentential relative.", "which was annoying", "그게 짜증 났어"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:non-defining-clauses"], sentence: "My grandmother, that is 90, still swims every day.",
          answers: ["My grandmother, who is 90, still swims every day"],
          feedback: fb("사람 + 비제한 → who.", "My grandmother, who is 90, still swims every day.", "that ✗.", "who is in her nineties", "90대인"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:non-defining-clauses"], instruction: "Combine with a non-defining relative clause using 'whose'.", source: "Dr Kim is giving the talk. Her research on sleep is famous.",
          answers: ["Dr Kim, whose research on sleep is famous, is giving the talk", "Dr. Kim, whose research on sleep is famous, is giving the talk"],
          feedback: fb("whose + 명사 (비제한).", "Dr Kim, whose research on sleep is famous, is giving the talk.", "소유 관계.", "whose work", "그의 연구"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:non-defining-clauses"], prompt: "Can you omit the relative pronoun in a non-defining clause? 'My car, ___ I bought last year, has broken down.'",
          options: [
            { text: "No: you must say 'which'.", why: "정답. 비제한 관계절의 관계사는 생략 불가." },
            { text: "Yes: leave it out.", why: "목적격이어도 생략할 수 없습니다." },
            { text: "Use 'that'.", why: "비제한에는 that을 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("비제한 = 생략 ✗, that ✗.", "My car, which I bought last year, has broken down.", "제한 관계절과 다른 규칙.", "the car (that) I bought", "내가 산 차 (제한)"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:non-defining-clauses"], ko: "그는 시험에 떨어졌는데, 그것은 모두를 놀라게 했다.",
          words: ["He", "failed", "the", "exam,", "which", "surprised", "everyone"], answers: ["He failed the exam, which surprised everyone"],
          feedback: fb("which = 그가 시험에 떨어진 사실.", "He failed the exam, which surprised everyone.", "앞 절 전체.", "which surprised me", "그게 놀라웠어"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:non-defining-clauses"], source: "부산은 한국에서 두 번째로 큰 도시인데, 해변으로 유명하다.",
          answers: ["Busan, which is the second largest city in South Korea, is famous for its beaches", "Busan, which is South Korea's second largest city, is famous for its beaches", "Busan, which is the second-largest city in Korea, is famous for its beaches", "Busan, which is Korea's second largest city, is famous for its beaches", "Busan is the second largest city in South Korea, and it is famous for its beaches"],
          feedback: fb("고유 명사 + , which ….", "Busan, which is the second largest city in South Korea, is famous for its beaches.", "삽입 위치 주의.", "be famous for", "~으로 유명하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: how elections work", titleKo: "읽기: 선거 제도",
      objective: "영국 총선 제도(소선거구 단순다수제, 과반, 헝 의회, 연립정부)를 설명하는 글을 읽고, 관계절과 시스템 어휘를 통해 정보 간의 관계를 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:preposition-relative"], passage: ELECTIONS, question: "How many MPs does each constituency elect?",
          options: [
            { text: "One", why: "정답. each of which elects one MP." },
            { text: "Two", why: "each of which elects one Member라고 했습니다. 선거구마다 한 명입니다." },
            { text: "650", why: "650은 선거구 수입니다." },
          ],
          answer: 0,
          feedback: fb("each of which = 각 선거구가.", "650 constituencies, each of which elects one Member of Parliament", "수량 + of which.", "Member of Parliament (MP)", "하원 의원"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:preposition-relative"], passage: ELECTIONS, question: "Under 'first past the post', who wins a seat?",
          options: [
            { text: "The candidate with the most votes, even without a majority", why: "정답." },
            { text: "Only a candidate with over 50% of the votes", why: "과반이 필요 없다고 했습니다." },
            { text: "The candidate chosen by the party leader", why: "당 대표가 정하지 않습니다. under which 뒤의 receives the most votes가 답입니다." },
          ],
          answer: 0,
          feedback: fb("under which = 그 제도 아래에서.", "under which the candidate who receives the most votes … wins the seat, even if he or she does not have a majority", "plurality vs majority.", "a simple majority", "단순 과반"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: ELECTIONS, question: "How many seats does a party normally need to govern alone?",
          options: [
            { text: "At least 326", why: "정답. 650의 과반." },
            { text: "At least 650", why: "650은 전체 의석 수입니다. 혼자 정부를 꾸리려면 절반이 넘는 326석이면 됩니다." },
            { text: "At least 200", why: "200석은 절반이 안 됩니다. more than half, that is, at least 326이라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("that is = 즉.", "more than half of the seats, that is, at least 326", "that is로 구체화.", "that is to say", "즉"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:coalition"], passage: ELECTIONS, question: "What happened in 2010?",
          options: [
            { text: "Two parties formed the UK's first coalition government since the Second World War.", why: "정답." },
            { text: "One party won every seat.", why: "한 당이 다 이긴 것이 아니라 과반이 없어서 두 당이 연립 정부를 꾸렸습니다." },
            { text: "The voting system was changed.", why: "2011년 국민투표에서 부결되었습니다." },
          ],
          answer: 0,
          feedback: fb("hung parliament → coalition.", "the Conservatives and the Liberal Democrats formed a coalition government, the first in the UK since the Second World War", "동격 명사구.", "a hung parliament", "과반 정당이 없는 의회"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:non-defining-clauses"], passage: ELECTIONS, question: "In 'which is why some campaigners have called for a more proportional system', what does 'which' refer to?",
          options: [
            { text: "The fact that seat shares can differ greatly from vote shares", why: "정답. 앞 절 전체." },
            { text: "The Prime Minister", why: "which is why의 which는 사람을 가리키지 않고 바로 앞 절의 내용 전체를 받습니다." },
            { text: "The polling station", why: "투표소는 다른 단락에 나옵니다. which는 바로 앞의 '의석 비율과 득표 비율이 다르다'는 내용을 받습니다." },
          ],
          answer: 0,
          feedback: fb("which is why = 그래서 ~이다.", "… can differ greatly from the share of votes it receives, which is why …", "sentential which.", "which is why", "그래서"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:whereby-wherein"], passage: ELECTIONS, question: "What is the 'alternative vote', according to the text?",
          options: [
            { text: "A system whereby voters rank candidates in order of preference", why: "정답." },
            { text: "A system in which each voter has two MPs", why: "의원이 두 명이라는 말은 없습니다. whereby 뒤의 rank candidates in order of preference가 설명입니다." },
            { text: "The current UK system", why: "현행 제도는 first past the post입니다." },
          ],
          answer: 0,
          feedback: fb("whereby = by which (~에 의해 …하는).", "a system whereby voters rank candidates in order of preference", "제도 정의에 자주 씀.", "in order of preference", "선호 순서대로"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a policy briefing", titleKo: "듣기: 정책 브리핑",
      objective: "새 정책을 설명하는 연습용 가상 공무원 브리핑을 듣고, 관계절과 멈춤을 통해 핵심 정보와 추가 정보를 구별합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "pron:non-defining-pauses"],
          audio: "(practice scenario) The new scheme, which starts in March, will help first-time buyers.",
          options: ["The scheme starts in March and helps first-time buyers.", "The scheme ended in March.", "Only some schemes start in March."], answers: ["The scheme starts in March and helps first-time buyers."],
          feedback: fb("비제한 = 추가 정보.", "the NEW SCHEME | which starts in MARCH | will HELP FIRST-time BUYers", "멈춤 = 쉼표.", "first-time buyers", "생애 첫 주택 구입자"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:whereby-wherein"],
          audio: "It introduces a system whereby buyers can borrow up to twenty per cent of the price.",
          answers: ["It introduces a system whereby buyers can borrow up to twenty per cent of the price.", "It introduces a system whereby buyers can borrow up to twenty per cent of the price", "It introduces a system whereby buyers can borrow up to 20% of the price", "It introduces a system whereby buyers can borrow up to 20 per cent of the price"],
          feedback: fb("whereby = 그것에 의해.", "a SYStem whereBY BUYers can BORrow up to TWENty per CENT", "제도 설명.", "up to", "최대 ~까지"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:preposition-relative"],
          audio: "Applicants, most of whom will be under thirty-five, must have lived in the area for two years.",
          options: ["Most applicants will be younger than 35.", "All applicants must be over 35.", "Applicants don't need to live in the area."], answers: ["Most applicants will be younger than 35."],
          feedback: fb("most of whom = 그중 대부분.", "APplicants | MOST of whom will be under thirty-FIVE", "수량 + of whom.", "most of whom", "그들 중 대부분"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:accountability"],
          audio: "An independent panel will ensure accountability.",
          answers: ["An independent panel will ensure accountability.", "An independent panel will ensure accountability"],
          feedback: fb("ensure accountability.", "an indePENdent PANel will enSURE acCOUNTaBILity", "강세 -BIL-.", "ensure transparency", "투명성을 보장하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:non-defining-clauses"],
          audio: "The scheme will cost two billion pounds, which critics say is too much.",
          options: ["Critics think the cost is too high.", "Critics think the scheme is too small.", "The scheme is free."], answers: ["Critics think the cost is too high."],
          feedback: fb("which = 20억 파운드라는 비용.", "… two BILlion POUNDS | which CRITics say is TOO MUCH", "앞 내용을 받아 평가.", "which critics say", "비판자들이 말하기로는"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:non-defining-clauses"],
          target: "Colleague: Can you summarise the new housing scheme in one or two sentences?", promptKo: "비제한 관계절(, which … / , who …)을 하나 이상 넣어 요약하세요.",
          requirements: [
            { pattern: ", (which|who|whose|most of whom)\\b", label: "비제한 관계절" },
          ],
          feedback: fb("요약 + 추가 정보.", "The scheme, which starts in March, lets first-time buyers borrow up to 20% of the price, which critics say is too expensive.", "두 개의 비제한 관계절.", "in a nutshell", "간단히 말해"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: an explanatory article", titleKo: "쓰기: 설명하는 글",
      objective: "영국에서 법안이 법이 되는 과정을 설명하는 글을 씁니다. 과정 어휘, 비제한 관계절, 전치사 + which, whereby를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:preposition-relative"], prompt: "Which opening best introduces an explanatory article?",
          options: [
            { text: "Every law in the UK begins as a bill, which must pass through several stages before it comes into force.", why: "정답. 주제 + 비제한 관계절로 개요." },
            { text: "Laws are boring but here goes.", why: "비격식이고 정보가 없습니다." },
            { text: "I will now write my article.", why: "글을 쓰겠다는 예고는 정보를 주지 않습니다. 설명문은 주제에 대한 핵심 사실로 바로 시작합니다." },
          ],
          answer: 0,
          feedback: fb("주제 + 전체 과정 예고.", "Every law begins as a bill, which must pass through several stages.", "come into force = 시행되다.", "pass through stages", "단계를 거치다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:preposition-relative"], instruction: "Combine using 'during which'.", source: "The bill then goes to committee stage. During this stage, MPs examine it line by line.",
          answers: ["The bill then goes to committee stage, during which MPs examine it line by line", "The bill then goes to the committee stage, during which MPs examine it line by line"],
          feedback: fb("during this stage → during which.", "The bill then goes to committee stage, during which MPs examine it line by line.", "전치사 + which로 연결.", "line by line", "한 줄 한 줄"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:non-defining-clauses", "grammar:preposition-relative", "grammar:whereby-wherein"],
          prompt: "Write an explanatory article (150–190 words): 'How a bill becomes law in the UK'.",
          promptKo: "'영국에서 법안이 법이 되는 과정'을 설명하는 글을 150~190단어로 쓰세요. 비제한 관계절(, which / , who) 2개 이상, 전치사 + which(during which / in which / by which / at which), whereby 1회 이상, 순서 표현(First / Then / Finally)을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: ", (which|who)\\b[\\s\\S]*, (which|who)\\b", label: "비제한 관계절 2개" },
            { pattern: "\\b(during|in|by|at|after|under|through) which\\b", label: "전치사 + which" },
            { pattern: "\\bwhereby\\b", label: "whereby" },
            { pattern: "\\b(first|firstly)\\b[\\s\\S]*\\b(finally|lastly)\\b", label: "순서 표현" },
          ],
          sample: "Every law in the UK begins as a bill, which must pass through several stages in both Houses of Parliament before it can come into force.\nFirst, the bill is introduced in either the House of Commons or the House of Lords. This is known as the first reading, at which the title is read out but there is no debate. At the second reading, MPs or peers debate the main principles of the bill. It then moves to the committee stage, during which members examine it line by line and propose amendments. These changes are considered at the report stage, which is followed by the third reading, the final chance to debate the bill in that House.\nThe whole process is then repeated in the other House. If the two Houses disagree, the bill may pass back and forth between them, a process whereby each House considers the other's amendments until they reach agreement.\nFinally, the bill receives Royal Assent, which is the monarch's formal approval, and it becomes an Act of Parliament.",
          feedback: fb("개요 → 단계별 설명 → 결론.", "It then moves to the committee stage, during which members examine it line by line.", "관계절로 단계 연결.", "Royal Assent", "국왕 재가"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "whereby, whereupon, wherein", titleKo: "whereby, whereupon, wherein",
      objective: "격식 문어의 관계부사 whereby(그것에 의해), whereupon(그러자 곧), wherein(그 안에서)의 의미와 쓰임을 익히고, 일상적인 대체 표현(by which, after which, in which)과 비교합니다.",
      grammarTopicId: "whereby-wherein",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:whereby-wherein"], prompt: "'They introduced a scheme ___ employees can buy company shares at a discount.'",
          options: [
            { text: "whereby", why: "정답. = by which (그 제도에 의해)." },
            { text: "whereupon", why: "whereupon은 '그러자 곧'으로 시간 순서입니다." },
            { text: "wherever", why: "wherever는 '어디든지'입니다. 제도나 방식을 받아 '그에 따라'라고 할 때는 whereby입니다." },
          ],
          answer: 0,
          feedback: fb("whereby = by which / through which.", "a scheme whereby employees can buy shares", "제도·협정·방법 설명.", "an agreement whereby", "~하는 협정"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:whereby-wherein"], sentence: "The speaker insulted the audience, ___ half of them walked out.",
          answers: ["whereupon", "after which"], traps: { whereby: "whereby는 방법·수단입니다. 바로 이어진 사건은 whereupon.", wherein: "wherein은 '그 안에서'입니다." },
          feedback: fb("whereupon = 그러자 곧 (결과로 바로).", "The speaker insulted the audience, whereupon half of them walked out.", "격식·문어.", "after which", "그 후에"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:whereby-wherein"], sentence: "The contract contains a clause whereupon either party can cancel with 30 days' notice.",
          answers: ["The contract contains a clause whereby either party can cancel with 30 days' notice", "The contract contains a clause under which either party can cancel with 30 days' notice"],
          feedback: fb("조항의 내용 = whereby / under which.", "a clause whereby either party can cancel", "whereupon은 시간 순서.", "30 days' notice", "30일 전 통보"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:whereby-wherein"], instruction: "Rewrite in plainer English, replacing 'wherein' with 'in which'.", source: "This is the document wherein the rules are set out.",
          answers: ["This is the document in which the rules are set out"],
          feedback: fb("wherein = in which (매우 격식·법률).", "This is the document in which the rules are set out.", "일반 글에서는 in which.", "set out", "명시하다"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:whereby-wherein"], prompt: "Which word is the most old-fashioned and mainly found in legal or literary texts?",
          options: [
            { text: "wherein", why: "정답. 현대 일상 영어에서는 드뭅니다." },
            { text: "which", why: "which는 누구나 매일 쓰는 말입니다. 법률 문서나 옛 문학에 남은 말은 wherein(그 안에서)입니다." },
            { text: "where", why: "where는 누구나 매일 쓰는 말입니다. 법률 문서나 옛 문학에 남은 말은 wherein(그 안에서)입니다." },
          ],
          answer: 0,
          feedback: fb("wherein > whereupon > whereby (드문 순).", "wherein = in which", "whereby는 비교적 흔함.", "herein / therein", "여기에 / 그 안에"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:whereby-wherein"], ko: "두 나라는 서로의 국민이 비자 없이 여행할 수 있는 협정에 서명했다.",
          words: ["The", "two", "countries", "signed", "an", "agreement", "whereby", "citizens", "can", "travel", "without", "visas"], answers: ["The two countries signed an agreement whereby citizens can travel without visas"],
          feedback: fb("agreement whereby + 절.", "The two countries signed an agreement whereby citizens can travel without visas.", "협정 내용 설명.", "visa-free travel", "무비자 여행"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:whereby-wherein"], source: "회사는 직원들이 재택근무를 할 수 있는 제도를 도입했다. (whereby 사용)",
          answers: ["The company introduced a system whereby employees can work from home", "The company has introduced a system whereby employees can work from home", "The company introduced a scheme whereby staff can work from home", "The company introduced a policy whereby employees can work from home", "The company has introduced a scheme whereby employees can work from home"],
          feedback: fb("a system/scheme/policy whereby.", "The company introduced a system whereby employees can work from home.", "제도 설명.", "work remotely", "원격 근무하다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 13 exam", titleKo: "13단원 시험",
      objective: "C1 13단원의 시스템·거버넌스 어휘, 전치사 + which/whom, 비제한 관계절, whereby/whereupon/wherein, 관계절의 멈춤, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:preposition-relative"], prompt: "The company has 500 employees, ___ work part-time.",
          options: [
            { text: "many of whom", why: "정답." },
            { text: "many of them", why: "쉼표만으로 두 절을 잇지 못합니다." },
            { text: "many of who", why: "전치사 of 뒤에는 목적격이 와야 합니다: many of whom." },
          ],
          answer: 0,
          feedback: fb("수량 + of whom.", "500 employees, many of whom work part-time", "관계절 연결.", "some of which", "그중 일부"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:non-defining-clauses"], sentence: "Jeju Island, ___ is a popular holiday destination, has its own airport.",
          answers: ["which"], traps: { that: "비제한 관계절에는 that을 쓰지 않습니다.", who: "사물에는 which입니다." },
          feedback: fb("고유 명사 + , which.", "Jeju Island, which is a popular holiday destination, …", "쉼표 필수.", "a popular destination", "인기 여행지"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:constituency"], sentence: "She was elected to represent her constitution in parliament.",
          answers: ["She was elected to represent her constituency in parliament", "She was elected to represent her constituency in Parliament"],
          feedback: fb("constituency (선거구) vs constitution (헌법).", "She was elected to represent her constituency.", "철자가 비슷함.", "the constitution", "헌법"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:whereby-wherein"], prompt: "Choose the correct word: 'He was offered the job, ___ he immediately resigned from his old one.'",
          options: [
            { text: "whereupon", why: "정답. 그러자 곧." },
            { text: "whereby", why: "방법·수단이 아닙니다." },
            { text: "wherein", why: "장소·내용이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("whereupon = immediately after which.", "He was offered the job, whereupon he resigned.", "시간·결과 연속.", "upon which", "그러자"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:infrastructure"], sentence: "The government plans to invest heavily in transport ___.",
          answers: ["infrastructure"], traps: { infrastructures: "보통 불가산으로 씁니다.", structure: "고정 표현은 transport infrastructure입니다." },
          feedback: fb("invest in infrastructure.", "invest heavily in transport infrastructure", "불가산.", "public infrastructure", "공공 기반 시설"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: ELECTIONS, question: "According to supporters, what is one advantage of first past the post?",
          options: [
            { text: "It usually produces stable governments.", why: "정답." },
            { text: "Seat shares always match vote shares.", why: "비판자들의 지적과 반대입니다." },
            { text: "Voters can rank candidates.", why: "alternative vote의 특징입니다." },
          ],
          answer: 0,
          feedback: fb("찬성 근거.", "it usually produces stable governments and a clear link between each MP and the people whom he or she represents", "the people whom = 목적격 whom.", "stable government", "안정된 정부"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:non-defining-pauses"],
          audio: "The employees, who had worked overtime, received a bonus.",
          options: ["All the employees worked overtime and got a bonus.", "Only some employees got a bonus.", "Nobody worked overtime."], answers: ["All the employees worked overtime and got a bonus."],
          feedback: fb("멈춤 = 비제한 = 전원.", "the emPLOYees | who had worked OVERtime | reCEIVED a BOnus", "멈춤이 없으면 일부.", "all of them", "그들 모두"),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["grammar:preposition-relative"], instruction: "Make it formal using 'with whom'.", source: "The colleagues I work with are very supportive.",
          answers: ["The colleagues with whom I work are very supportive"],
          feedback: fb("work with → with whom.", "The colleagues with whom I work are very supportive.", "격식 관계절.", "with whom", "~와 함께"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["vocab:accountability"], prompt: "Which sentence uses 'accountable' correctly?",
          options: [
            { text: "Ministers should be accountable to Parliament.", why: "정답. accountable to + 대상." },
            { text: "Ministers should be accountable from Parliament.", why: "누구'에게' 책임지는지는 from이 아니라 to로 말합니다: accountable to Parliament." },
            { text: "Ministers should accountable Parliament.", why: "be 동사와 전치사가 빠졌습니다." },
          ],
          answer: 0,
          feedback: fb("be accountable to somebody (for something).", "Ministers should be accountable to Parliament.", "명사 accountability.", "accountable for", "~에 대해 책임이 있는"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:non-defining-clauses", "vocab:coalition"], source: "어느 정당도 과반을 얻지 못했고, 그래서 연립정부가 구성되었다.",
          answers: ["No party won a majority, which is why a coalition government was formed", "No party won a majority, which meant that a coalition government was formed", "No party won a majority, so a coalition government was formed", "No party gained a majority, which is why a coalition government was formed", "No party won a majority, which led to the formation of a coalition government"],
          feedback: fb("which is why = 그래서.", "No party won a majority, which is why a coalition government was formed.", "앞 절 전체를 받는 which.", "form a government", "정부를 구성하다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "preposition-relative",
      level: "C1",
      title: "Preposition + which/whom",
      titleKo: "전치사 + which/whom (격식 관계절)",
      concept:
        "관계절의 동사가 전치사와 함께 쓰일 때, 비격식 영어는 전치사를 절 끝에 두지만(the system we depend on), 격식 영어는 전치사를 관계대명사 앞으로 옮깁니다(the system on which we depend). 이때 사람은 whom, 사물은 which를 쓰며, 전치사 뒤에는 that이나 who를 쓸 수 없습니다. 또 수량 표현과 결합해 each of which, most of whom, none of which 같은 구조를 만듭니다.",
      structure: {
        formulas: [
          "명사 + 전치사 + which: the system on which we depend",
          "명사 + 전치사 + whom: the person to whom I spoke",
          "수량 + of + which/whom: 650 constituencies, each of which …",
          "the process by which / the extent to which / the rate at which",
          "비격식: the system (that) we depend on",
        ],
        parts: [
          { label: "preposition", ko: "관계절 동사의 전치사를 앞으로" },
          { label: "which / whom", ko: "사물 / 사람 (that, who ✗)" },
          { label: "quantifier + of", ko: "each, most, some, none, both + of which/whom" },
        ],
        wordOrder: "전치사의 선택은 관계절 안의 동사·형용사·명사에 따라 결정됩니다: depend on → on which, be elected by → by whom, report to → to whom, be interested in → in which. 구동사(look after, give up)는 전치사를 앞으로 옮기지 않습니다: 'the children she looks after'(O) / 'the children after whom she looks'(X).",
      },
      explanation: [
        {
          heading: "전치사를 앞으로 옮기기",
          body:
            "'This is the system. We depend on the system.'을 관계절로 합치면 비격식으로는 'This is the system (that) we depend on'이 됩니다. 격식 문어에서는 전치사 on을 관계대명사 앞으로 옮겨 'This is the system on which we depend'라고 씁니다. 이때 전치사 바로 뒤에는 that을 쓸 수 없고 반드시 which(사물)나 whom(사람)을 써야 합니다. 'the person to who I spoke'도 틀리고 'the person to whom I spoke'가 맞습니다. 이 구조는 법률 문서, 공문, 학술 글에서 매우 흔하며, 'To whom it may concern(관계자 귀하)' 같은 정형 표현에도 남아 있습니다.",
        },
        {
          heading: "자주 쓰는 고정 결합",
          body:
            "시스템과 과정을 설명하는 글에는 전치사 + which로 된 고정 결합이 자주 등장합니다. 'the process by which decisions are made'(결정이 내려지는 과정), 'the extent to which this is true'(이것이 사실인 정도), 'the rate at which prices rise'(물가가 오르는 속도), 'the conditions under which they work'(그들이 일하는 조건), 'the period during which …'(~하는 기간). 이런 결합은 덩어리째 익혀 두면 설명문을 쓸 때 문장을 자연스럽게 연결할 수 있습니다. 영국 선거 글의 'a system … under which the candidate who receives the most votes … wins'도 같은 구조입니다.",
        },
        {
          heading: "수량 + of which/whom",
          body:
            "앞 명사의 일부나 전체에 대해 덧붙일 때는 수량 표현 + of + which/whom을 씁니다. 'The UK has 650 constituencies, each of which elects one MP.' 'There were 200 applicants, only ten of whom were invited.' 'The committee has ten members, three of whom are external experts.' 이때 'each of them', 'ten of them'을 쓰면 쉼표만으로 두 독립절을 잇는 문법 오류(comma splice)가 됩니다. each of them을 쓰려면 문장을 나누거나 and로 연결해야 합니다. most, many, some, none, all, both, neither, half, the majority, a number 등 다양한 수량 표현이 이 구조에 쓰입니다.",
        },
      ],
      examples: [
        { en: "This is the system on which we depend.", ko: "이것이 우리가 의존하는 시스템이다.", note: "on which" },
        { en: "The manager to whom I reported has left the company.", ko: "내가 보고하던 관리자가 회사를 떠났다.", note: "to whom" },
        { en: "This is the process by which decisions are made.", ko: "이것이 결정이 내려지는 과정이다.", note: "by which" },
        { en: "The UK has 650 constituencies, each of which elects one MP.", ko: "영국에는 650개 선거구가 있고 각각 한 명의 의원을 선출한다.", note: "each of which" },
        { en: "There were 200 applicants, only ten of whom were invited to an interview.", ko: "지원자가 200명이었는데 그중 10명만 면접에 초대되었다.", note: "of whom" },
        { en: "It is hard to measure the extent to which the policy has worked.", ko: "그 정책이 어느 정도 효과가 있었는지 측정하기 어렵다.", note: "the extent to which" },
      ],
      mistakes: [
        { wrong: "the system on that we depend", right: "the system on which we depend", why: "전치사 뒤 that ✗." },
        { wrong: "The UK has 650 constituencies, each of them elects one MP.", right: "…, each of which elects one MP.", why: "쉼표로 두 절을 잇지 못함." },
        { wrong: "the person to who I spoke", right: "the person to whom I spoke", why: "전치사 뒤에는 whom." },
      ],
      comparison: {
        title: "비격식 vs 격식 관계절",
        headers: ["비격식", "격식"],
        rows: [
          { a: "the system we depend on", b: "the system on which we depend" },
          { a: "the person I spoke to", b: "the person to whom I spoke" },
          { a: "…, and each of them elects one MP", b: "…, each of which elects one MP" },
          { a: "how decisions are made", b: "the process by which decisions are made" },
        ],
        summary: "전치사는 앞으로, 그 뒤에는 which/whom: 격식 설명문의 핵심 구조입니다.",
      },
    },
    {
      id: "non-defining-clauses",
      level: "C1",
      title: "Non-defining relative clauses",
      titleKo: "비제한 관계절 (쉼표가 있는 관계절)",
      concept:
        "비제한 관계절(non-defining relative clause)은 선행사가 누구인지, 무엇인지 이미 분명할 때 추가 정보를 덧붙이는 관계절입니다. 쉼표로 구분하고, that을 쓸 수 없으며, 관계대명사를 생략할 수 없습니다. 또 which는 앞 명사뿐 아니라 앞 절 전체를 받을 수 있어(The train was cancelled, which meant …), 논평이나 결과를 덧붙이는 데 자주 쓰입니다.",
      structure: {
        formulas: [
          "명사, who/which/whose + 절, …",
          "고유 명사 + , which/who … (항상 비제한)",
          "절, which + 동사 (앞 절 전체)",
          "that ✗ / 관계대명사 생략 ✗",
          "which is why … / which means (that) … / which explains …",
        ],
        parts: [
          { label: "commas", ko: "쉼표로 구분 (말할 때는 멈춤)" },
          { label: "who / which / whose", ko: "that 불가" },
          { label: "sentential which", ko: "앞 절 전체를 받음" },
        ],
        wordOrder: "비제한 관계절은 선행사 바로 뒤에 두고, 주절이 이어질 때는 양쪽에 쉼표를 찍습니다: 'Seoul, which is the capital, has …'. 절 끝에서 앞 절 전체를 받을 때는 쉼표 하나로 시작합니다: '…, which surprised everyone.'",
      },
      explanation: [
        {
          heading: "제한 vs 비제한",
          body:
            "'My sister who lives in London is a teacher'(쉼표 없음)는 언니가 여러 명이고 그중 런던에 사는 언니를 가리킵니다. 관계절이 대상을 '제한'합니다. 반면 'My sister, who lives in London, is a teacher'(쉼표 있음)는 언니가 한 명이고, 런던에 산다는 정보는 덧붙인 것입니다. 이처럼 쉼표 하나가 의미를 바꿉니다. 'The students, who had studied hard, passed'는 학생 전원이 열심히 공부했고 모두 합격했다는 뜻이고, 'The students who had studied hard passed'는 열심히 공부한 학생들만 합격했다는 뜻입니다. 고유 명사(Seoul, my mother, Dr Kim)처럼 이미 하나로 정해진 대상 뒤에는 항상 비제한 관계절을 씁니다.",
        },
        {
          heading: "비제한 관계절의 규칙",
          body:
            "비제한 관계절에는 세 가지 규칙이 있습니다. 첫째, that을 쓰지 않습니다. 'My grandmother, that is 90, …'은 틀리고 'My grandmother, who is 90, …'이 맞습니다. 둘째, 관계대명사를 생략할 수 없습니다. 제한 관계절에서는 'the car (that) I bought'처럼 목적격을 생략할 수 있지만, 'My car, which I bought last year, …'에서는 which를 빼면 안 됩니다. 셋째, 쉼표가 필요합니다. 말할 때는 이 쉼표가 짧은 멈춤과 낮아진 음높이로 나타납니다. 소유를 나타낼 때는 whose를 씁니다: 'Dr Kim, whose research on sleep is famous, is giving the talk.'",
        },
        {
          heading: "앞 절 전체를 받는 which",
          body:
            "which는 앞의 명사 하나가 아니라 앞 절 전체를 받을 수 있습니다. 'The train was cancelled, which meant we had to take a taxi'에서 which는 '기차가 취소된 것'을 가리킵니다. 이 구조는 결과(which meant, which led to), 이유(which is why, which explains), 평가(which was annoying, which surprised everyone)를 덧붙일 때 매우 유용합니다. 영국 선거 글의 '… the share of seats can differ greatly from the share of votes, which is why some campaigners have called for a more proportional system'도 같은 구조입니다. 이때 that이나 what은 쓸 수 없습니다: '…, what surprised everyone'(X).",
        },
      ],
      examples: [
        { en: "Seoul, which is the capital, has over nine million people.", ko: "수도인 서울에는 900만 명 이상이 산다.", note: "고유 명사 + which" },
        { en: "My grandmother, who is 90, still swims every day.", ko: "90세인 우리 할머니는 아직도 매일 수영하신다.", note: "who" },
        { en: "Dr Kim, whose research on sleep is famous, is giving the talk.", ko: "수면 연구로 유명한 김 박사가 강연한다.", note: "whose" },
        { en: "My car, which I bought last year, has broken down.", ko: "작년에 산 내 차가 고장 났다.", note: "목적격도 생략 불가" },
        { en: "The train was cancelled, which meant we had to take a taxi.", ko: "기차가 취소되어 택시를 타야 했다.", note: "앞 절 전체" },
        { en: "He failed the exam, which surprised everyone.", ko: "그가 시험에 떨어져서 모두가 놀랐다.", note: "평가" },
      ],
      mistakes: [
        { wrong: "Seoul, that is the capital, …", right: "Seoul, which is the capital, …", why: "비제한에는 that ✗." },
        { wrong: "My car, I bought last year, has broken down.", right: "My car, which I bought last year, has broken down.", why: "비제한 관계사 생략 ✗." },
        { wrong: "He failed the exam, what surprised everyone.", right: "He failed the exam, which surprised everyone.", why: "앞 절 전체는 which." },
      ],
      comparison: {
        title: "제한 관계절 vs 비제한 관계절",
        headers: ["제한 (defining)", "비제한 (non-defining)"],
        rows: [
          { a: "쉼표 없음, 멈춤 없음", b: "쉼표 있음, 앞뒤 멈춤" },
          { a: "that 가능", b: "that 불가" },
          { a: "목적격 생략 가능", b: "생략 불가" },
          { a: "어느 것인지 특정", b: "이미 특정된 대상에 추가 정보" },
        ],
        summary: "쉼표 하나가 의미를 바꿉니다: 덧붙이는 정보에는 쉼표 + who/which, that은 쓰지 마세요.",
      },
    },
    {
      id: "whereby-wherein",
      level: "C1",
      title: "whereby, whereupon, wherein",
      titleKo: "whereby, whereupon, wherein (격식 관계부사)",
      concept:
        "whereby, whereupon, wherein은 'where + 전치사'가 합쳐진 격식 관계부사입니다. whereby는 '그것에 의해, ~하는 (제도·방법)'(= by which), whereupon은 '그러자 곧, 그 직후에'(= immediately after which), wherein은 '그 안에서'(= in which)를 뜻합니다. whereby는 현대 격식 영어에서 비교적 흔히 쓰이지만, whereupon과 wherein은 문어적이고 다소 예스럽게 들립니다.",
      structure: {
        formulas: [
          "a system/scheme/agreement/process + whereby + 절 (= by which)",
          "사건, whereupon + 절 (= immediately after which)",
          "document/situation + wherein + 절 (= in which)",
          "일상 대체: by which / under which, after which, in which",
        ],
        parts: [
          { label: "whereby", ko: "방법·제도: ~하는" },
          { label: "whereupon", ko: "시간·결과: 그러자 곧" },
          { label: "wherein", ko: "장소·내용: 그 안에서" },
        ],
        wordOrder: "whereby는 주로 system, scheme, agreement, arrangement, process, mechanism 뒤에 옵니다. whereupon은 앞 절 뒤에 쉼표와 함께 오고, 주어가 바뀌는 경우가 많습니다: 'He insulted them, whereupon they left.' wherein은 법률·문학 문체에서 document, clause, situation 뒤에 쓰입니다.",
      },
      explanation: [
        {
          heading: "whereby: 제도와 방법",
          body:
            "whereby는 셋 중 가장 많이 쓰이며, 제도나 협정, 방법의 내용을 설명할 때 유용합니다. 'The company introduced a system whereby employees can work from home'(직원이 재택근무를 할 수 있는 제도), 'The two countries signed an agreement whereby citizens can travel without visas'(비자 없이 여행할 수 있는 협정), 'a referendum on the alternative vote, a system whereby voters rank candidates'(유권자가 후보에게 순위를 매기는 제도). whereby는 'by which' 또는 'under which'로 바꿔 쓸 수 있습니다. 공문서, 계약서, 정책 설명, 시사 기사에서 자주 볼 수 있으므로 C1 독해와 작문에서 꼭 익혀 둘 표현입니다.",
        },
        {
          heading: "whereupon: 곧이어 일어난 일",
          body:
            "whereupon은 앞의 사건 직후에, 흔히 그 결과로 일어난 일을 이어 말합니다. 'The speaker insulted the audience, whereupon half of them walked out'(연사가 청중을 모욕하자 절반이 나가 버렸다). 'He was offered the job, whereupon he immediately resigned from his old one.' 이 표현은 이야기체나 격식 있는 서술에서 쓰이고, 일상 대화에서는 'and then', 'after which', 'so'를 씁니다. whereby와 혼동하는 경우가 많은데, whereby는 '방법·제도', whereupon은 '시간 순서'라는 차이를 기억하세요. 'a clause whereupon either party can cancel'은 틀리고 'a clause whereby …'가 맞습니다.",
        },
        {
          heading: "wherein: 그 안에서",
          body:
            "wherein은 'in which'와 같은 뜻으로, 현대 영어에서는 주로 법률 문서나 문학적 문체에 남아 있습니다. 'This is the document wherein the rules are set out'(규칙이 명시된 문서), 'a situation wherein no one is responsible'(아무도 책임지지 않는 상황). 일반적인 글에서는 'in which'가 훨씬 자연스럽습니다. 비슷한 예스러운 표현으로 herein(여기에), therein(그 안에), hereby(이로써), thereby(그로써)가 있으며, 특히 hereby는 'I hereby declare …'처럼 공식 선언에 쓰입니다. 이런 단어들은 이해할 수 있어야 하지만, 직접 쓸 때는 독자와 문체를 고려해 절제하는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "The company introduced a system whereby employees can work from home.", ko: "회사는 직원이 재택근무를 할 수 있는 제도를 도입했다.", note: "whereby = by which" },
        { en: "The two countries signed an agreement whereby citizens can travel without visas.", ko: "두 나라는 국민이 비자 없이 여행할 수 있는 협정에 서명했다.", note: "agreement whereby" },
        { en: "The contract contains a clause whereby either party can cancel with 30 days' notice.", ko: "계약서에는 어느 쪽이든 30일 전 통보로 해지할 수 있는 조항이 있다.", note: "clause whereby" },
        { en: "The speaker insulted the audience, whereupon half of them walked out.", ko: "연사가 청중을 모욕하자 그중 절반이 나가 버렸다.", note: "whereupon" },
        { en: "This is the document wherein the rules are set out.", ko: "이것이 규칙이 명시된 문서이다.", note: "wherein = in which" },
        { en: "It was a situation wherein nobody felt responsible.", ko: "아무도 책임감을 느끼지 않는 상황이었다.", note: "문어적 wherein" },
      ],
      mistakes: [
        { wrong: "a clause whereupon either party can cancel", right: "a clause whereby either party can cancel", why: "내용·방법은 whereby." },
        { wrong: "He insulted them, whereby they left.", right: "He insulted them, whereupon they left.", why: "곧이어 일어난 일은 whereupon." },
        { wrong: "(일상 대화) This is the app wherein you can order food.", right: "This is the app where/in which you can order food.", why: "wherein은 일상 대화에 너무 예스럽습니다." },
      ],
      comparison: {
        title: "격식 관계부사와 일상 대체어",
        headers: ["격식", "일상 대체"],
        rows: [
          { a: "whereby (방법·제도)", b: "by which, under which, through which" },
          { a: "whereupon (곧이어)", b: "after which, and then, so" },
          { a: "wherein (그 안에서)", b: "in which, where" },
        ],
        summary: "whereby는 제도 설명에 적극 활용하고, whereupon과 wherein은 이해하되 절제해서 쓰세요.",
      },
    },
  ],
  pron: [
    {
      id: "non-defining-pauses",
      level: "C1",
      title: "Pauses with non-defining clauses",
      titleKo: "비제한 관계절의 멈춤과 억양",
      sounds: [
        { symbol: "| … |", label: "비제한 관계절 앞뒤 짧은 멈춤" },
        { symbol: "lower pitch", label: "관계절은 약간 낮은 음높이" },
        { symbol: "faster", label: "관계절은 약간 빠르게" },
        { symbol: "no pause", label: "제한 관계절은 멈춤 없이 연결" },
      ],
      mouth:
        "비제한 관계절은 괄호 속 내용처럼 말합니다. 관계절 앞에서 잠깐 멈추고, 관계절은 입을 조금 덜 크게 벌려 약간 빠르고 낮게 말한 뒤, 다시 멈추고 주절로 돌아가 원래의 높이와 속도로 말합니다.",
      voicing:
        "주절은 정상적인 음높이로 시작해, 비제한 관계절에서 음높이를 한 단계 낮추고(lower register), 주절로 돌아오면서 다시 올립니다. 이렇게 하면 청자가 '이것은 덧붙임 정보'라는 것을 쉽게 알아챕니다. 제한 관계절은 선행사와 한 덩어리로 이어 말해 '어느 것인지'를 특정합니다.",
      koreanDifficulty:
        "한국어는 관계절이 명사 앞에 오기 때문에, 한국어 화자는 영어의 비제한 관계절을 말할 때 멈춤 없이 이어 말해 제한 관계절처럼 들리게 만드는 경우가 많습니다. 그러면 'my sister who lives in London'처럼 '여러 언니 중 런던 사는 언니'라는 뜻으로 오해될 수 있습니다. 쉼표가 있는 곳에서는 반드시 짧게 멈추는 연습을 하세요.",
      stress:
        "관계절 안에서도 내용어 강세는 유지되지만, 주절의 핵심어보다 약하게 말합니다: 'the PRIME MINister | who was elected in JULy | has anNOUNCED NEW REforms.' 핵강세는 보통 주절에 옵니다.",
      linking:
        "멈춤 지점(쉼표)에서는 연음하지 않습니다: 'Seoul | which has …'. 제한 관계절에서는 선행사와 관계사를 연결합니다: 'the_one_that_I bought', 'people_who_live here'.",
      intonation:
        "비제한 관계절 끝은 보통 약간 상승하거나 평탄하게 끝나 주절이 이어진다는 신호를 줍니다: 'My brother, | who lives in Busan ↗, | is a doctor ↘.' 문장 끝에서 앞 절 전체를 받는 which절은 낮게 하강으로 끝납니다: '…, which surprised everyone ↘.'",
      examples: [
        { word: "which", ipa: "/wɪtʃ/", ko: "그것은 (관계사)" },
        { word: "whom", ipa: "/huːm/", ko: "그 사람을 (관계사)" },
        { word: "whose", ipa: "/huːz/", ko: "그 사람의 (관계사)" },
        { word: "whereby", ipa: "/weəˈbaɪ/", ko: "그것에 의해" },
        { word: "whereupon", ipa: "/ˌweərəˈpɒn/", ko: "그러자 곧" },
        { word: "wherein", ipa: "/weərˈɪn/", ko: "그 안에서" },
        { word: "constituency", ipa: "/kənˈstɪtʃuənsi/", ko: "선거구" },
        { word: "referendum", ipa: "/ˌrefəˈrendəm/", ko: "국민투표" },
        { word: "coalition", ipa: "/ˌkəʊəˈlɪʃn/", ko: "연립" },
        { word: "parliament", ipa: "/ˈpɑːləmənt/", ko: "의회" },
        { word: "legislation", ipa: "/ˌledʒɪsˈleɪʃn/", ko: "법률" },
      ],
    },
  ],
  vocab: [
    {
      id: "mechanism", word: "mechanism", ko: "메커니즘, 작동 방식, 장치", ipa: "/ˈmekənɪzəm/", pos: "noun", level: "C1",
      examples: [
        { en: "The body has a natural mechanism for controlling its temperature.", ko: "몸에는 체온을 조절하는 자연적 메커니즘이 있다." },
        { en: "There is no mechanism for reporting complaints.", ko: "불만을 보고할 체계가 없다." },
      ],
      synonyms: ["system", "process", "means"], antonyms: [], collocations: ["a mechanism for", "defence mechanism", "market mechanism"],
      mistake: "mechanic(정비공)과 구별.",
      usage: "어떤 일이 이루어지는 방식이나 체계; 기계 장치.",
    },
    {
      id: "infrastructure", word: "infrastructure", ko: "기반 시설, 인프라", ipa: "/ˈɪnfrəstrʌktʃə/", pos: "noun", level: "C1",
      examples: [
        { en: "Roads and bridges are part of a country's infrastructure.", ko: "도로와 다리는 국가 기반 시설의 일부다." },
        { en: "The government plans to invest in transport infrastructure.", ko: "정부는 교통 인프라에 투자할 계획이다." },
      ],
      synonyms: ["facilities", "framework"], antonyms: [], collocations: ["invest in infrastructure", "transport infrastructure", "digital infrastructure"],
      mistake: "보통 불가산.",
      usage: "사회가 기능하는 데 필요한 기본 시설.",
    },
    {
      id: "component", word: "component", ko: "구성 요소, 부품", ipa: "/kəmˈpəʊnənt/", pos: "noun", level: "C1",
      examples: [
        { en: "The factory makes electronic components.", ko: "그 공장은 전자 부품을 만든다." },
        { en: "Trust is a key component of any relationship.", ko: "신뢰는 모든 관계의 핵심 요소다." },
      ],
      synonyms: ["part", "element", "ingredient"], antonyms: ["whole"], collocations: ["a key component", "electronic components", "an essential component"],
      mistake: "compliment(칭찬)과 구별.",
      usage: "더 큰 전체를 이루는 한 부분.",
    },
    {
      id: "sequence", word: "sequence", ko: "순서, 연속", ipa: "/ˈsiːkwəns/", pos: "noun", level: "B2",
      examples: [
        { en: "Put the pictures in the correct sequence.", ko: "그림을 올바른 순서로 놓아라." },
        { en: "A sequence of events led to the crisis.", ko: "일련의 사건이 위기로 이어졌다." },
      ],
      synonyms: ["order", "series", "succession"], antonyms: [], collocations: ["in sequence", "a sequence of events", "the correct sequence"],
      mistake: "철자 -ence.",
      usage: "일이 일어나는 순서; 연속된 일련의 것.",
    },
    {
      id: "cycle", word: "cycle", ko: "순환, 주기", ipa: "/ˈsaɪkl/", pos: "noun", level: "B2",
      examples: [
        { en: "The water cycle moves water between the sea, the air and the land.", ko: "물의 순환은 바다, 대기, 육지 사이로 물을 이동시킨다." },
        { en: "The business cycle includes periods of growth and recession.", ko: "경기 순환에는 성장기와 침체기가 있다." },
      ],
      synonyms: ["circuit", "rotation", "pattern"], antonyms: [], collocations: ["the water cycle", "life cycle", "a vicious cycle"],
      mistake: "circle(원)과 구별.",
      usage: "반복적으로 되풀이되는 일련의 과정.",
    },
    {
      id: "phase", word: "phase", ko: "단계, 국면", ipa: "/feɪz/", pos: "noun / verb", level: "C1",
      examples: [
        { en: "The first phase of the project will be completed next month.", ko: "프로젝트 1단계는 다음 달에 완료된다." },
        { en: "The old system will be phased out by 2027.", ko: "기존 시스템은 2027년까지 단계적으로 폐지된다." },
      ],
      synonyms: ["stage", "period", "step"], antonyms: [], collocations: ["the first phase", "phase in", "phase out"],
      mistake: "faze(당황하게 하다)와 발음 같음.",
      usage: "과정이나 발전의 한 단계.",
    },
    {
      id: "governance", word: "governance", ko: "통치, 관리 체계, 거버넌스", ipa: "/ˈɡʌvənəns/", pos: "noun", level: "C1",
      examples: [
        { en: "Good governance requires transparency and accountability.", ko: "좋은 거버넌스는 투명성과 책임성을 요구한다." },
        { en: "The company has improved its corporate governance.", ko: "그 회사는 기업 지배 구조를 개선했다." },
      ],
      synonyms: ["administration", "management", "leadership"], antonyms: [], collocations: ["good governance", "corporate governance", "global governance"],
      mistake: "government(정부)와 구별.",
      usage: "조직이나 국가를 운영하고 통제하는 방식.", register: "격식",
    },
    {
      id: "legislation", word: "legislation", ko: "법률, 입법", ipa: "/ˌledʒɪsˈleɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "The government introduced new legislation to protect workers.", ko: "정부는 노동자를 보호하는 새 법률을 도입했다." },
        { en: "This is an important piece of legislation.", ko: "이것은 중요한 법률이다." },
      ],
      synonyms: ["laws", "statutes"], antonyms: [], collocations: ["introduce legislation", "a piece of legislation", "pass legislation"],
      mistake: "불가산: a piece of legislation.",
      usage: "의회가 만든 법률 전체; 법을 만드는 과정.",
    },
    {
      id: "constituency", word: "constituency", ko: "선거구", ipa: "/kənˈstɪtʃuənsi/", pos: "noun", level: "C1",
      examples: [
        { en: "Each MP represents one constituency.", ko: "각 의원은 한 선거구를 대표한다." },
        { en: "She won the constituency by just 200 votes.", ko: "그녀는 단 200표 차로 그 선거구에서 이겼다." },
      ],
      synonyms: ["electoral district", "ward"], antonyms: [], collocations: ["a marginal constituency", "represent a constituency"],
      mistake: "constitution(헌법)과 구별. 주민은 constituents.",
      usage: "한 명의 의원을 선출하는 지역.",
    },
    {
      id: "referendum", word: "referendum", ko: "국민투표", ipa: "/ˌrefəˈrendəm/", pos: "noun", level: "C1",
      examples: [
        { en: "The UK held a referendum on EU membership in 2016.", ko: "영국은 2016년 EU 회원국 지위에 관한 국민투표를 실시했다." },
        { en: "The proposal was rejected in a referendum.", ko: "그 제안은 국민투표에서 부결되었다." },
      ],
      synonyms: ["plebiscite", "public vote"], antonyms: [], collocations: ["hold a referendum", "a referendum on", "win/lose a referendum"],
      mistake: "복수 referendums 또는 referenda.",
      usage: "특정 정치 문제를 국민이 직접 투표로 결정하는 것.",
    },
    {
      id: "coalition", word: "coalition", ko: "연립, 연합", ipa: "/ˌkəʊəˈlɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "Two parties formed a coalition government.", ko: "두 정당이 연립정부를 구성했다." },
        { en: "A coalition of charities campaigned for the change.", ko: "여러 자선 단체 연합이 변화를 위해 운동했다." },
      ],
      synonyms: ["alliance", "partnership", "union"], antonyms: [], collocations: ["coalition government", "form a coalition", "a coalition partner"],
      mistake: "collision(충돌)과 구별.",
      usage: "공동 목표를 위해 협력하는 정당이나 단체의 연합.",
    },
    {
      id: "accountability", word: "accountability", ko: "책임성, 책무", ipa: "/əˌkaʊntəˈbɪləti/", pos: "noun", level: "C1",
      examples: [
        { en: "Voters want more accountability from their politicians.", ko: "유권자는 정치인에게 더 많은 책임을 원한다." },
        { en: "An independent panel will ensure accountability.", ko: "독립 위원회가 책임성을 보장할 것이다." },
      ],
      synonyms: ["responsibility", "answerability"], antonyms: ["impunity"], collocations: ["ensure accountability", "lack of accountability", "public accountability"],
      mistake: "형용사 accountable to/for.",
      usage: "자신의 결정과 행동을 설명하고 책임지는 것.",
    },
  ],
};
