import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u7";

const ESSAY =
  "Model essay: Should cities ban cars from their centres?\nImagine walking through a city centre where the loudest sound is conversation, not traffic. In recent years, several cities have experimented with car-free zones, and the idea is now being discussed around the world. This essay will argue that, despite some disadvantages, removing cars from city centres would greatly improve urban life.\nThe most obvious benefit of a car-free centre is cleaner air. Traffic is one of the main sources of air pollution in cities, and this pollution is linked to breathing problems such as asthma. Fewer cars would therefore mean healthier residents, especially children and older people.\nIn addition to improving health, car-free streets can help local businesses. When people walk or cycle, they are more likely to stop at small shops and cafés. The Spanish city of Pontevedra, for example, began removing cars from its historic centre in 1999, and its streets are now largely pedestrianised and full of life.\nAdmittedly, such a policy would cause problems for some groups. Delivery drivers, disabled people and those who live far from public transport may find it harder to reach the centre. These difficulties, however, can be reduced with exceptions for certain vehicles and better bus services.\nIn conclusion, the advantages of removing cars from city centres clearly outweigh the disadvantages. Cleaner air, safer streets and a stronger local economy would benefit almost everyone. Aren't cities, after all, supposed to be built for people rather than cars?";

const THESIS = "\\b(this essay will|this essay argues|this essay examines|i will argue|i'll argue|i would argue|i'd argue|i am going to argue|i'm going to argue|i will discuss|i believe that|my essay will|my thesis is)\\b";

export const b2Unit7: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Academic verbs", titleKo: "학술 동사",
    objective: "에세이와 보고서에서 자주 쓰는 동사(analyse, assess, demonstrate, indicate, illustrate, highlight)의 뜻과 증거의 강도 차이를 익힙니다.",
    vocabIds: ["analyse", "assess", "demonstrate", "indicate", "illustrate", "highlight"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:analyse"], prompt: "In this essay, I will ___ the main causes of youth unemployment.",
        options: [
          { text: "analyse", why: "정답. 원인을 나누어 자세히 살펴봄." },
          { text: "highlight", why: "강조는 원인 분석과 다릅니다." },
          { text: "cite", why: "인용은 출처를 밝히는 것입니다." },
        ],
        answer: 0,
        feedback: fb("analyse = 분석하다.", "I will analyse the main causes of …", "명사 analysis.", "We need to analyse the data.", "데이터를 분석해야 한다."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:indicate", "vocab:demonstrate"], prompt: "Which verb shows the WEAKEST evidence?",
        options: [
          { text: "demonstrate", why: "분명히 입증함 (강함)." },
          { text: "prove", why: "증명함 (가장 강함)." },
          { text: "indicate", why: "정답. '~임을 시사한다' (약함)." },
        ],
        answer: 2,
        feedback: fb("prove > demonstrate > indicate / suggest.", "Research indicates that …", "증거의 강도에 맞게.", "The results suggest a link.", "결과는 연관성을 시사한다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:highlight"], sentence: "The report ___ the need for more nurses in rural hospitals.",
        answers: ["highlights", "emphasises", "emphasizes", "stresses"], traps: { highlight: "주어가 3인칭 단수 → highlights.", analyse: "강조의 뜻이 필요합니다." },
        feedback: fb("highlight the need for + 명사.", "The report highlights the need for more nurses.", "3인칭 단수 -s.", "It highlights the problem.", "그것은 문제를 부각한다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:assess"], sentence: "It is difficult to asses the long-term effects.",
        answers: ["It is difficult to assess the long-term effects", "It's difficult to assess the long-term effects"],
        feedback: fb("철자 assess (s 네 개).", "It is difficult to assess the long-term effects.", "명사 assessment.", "Your work will be assessed.", "당신의 과제는 평가될 것이다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:illustrate"], sentence: "To ___ this point, let us look at the example of Seoul.",
        answers: ["illustrate", "demonstrate", "show"], traps: { illustration: "to 부정사 뒤에는 동사원형.", indicate: "예시로 설명할 때는 illustrate." },
        feedback: fb("To illustrate this point, …", "To illustrate this point, let us look at …", "예시 도입 표현.", "This case illustrates the risk.", "이 사례는 위험을 보여 준다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:demonstrate"], ko: "그 연구는 수면이 기억력을 향상시킨다는 것을 입증한다.",
        words: ["The", "study", "demonstrates", "that", "sleep", "improves", "memory"], answers: ["The study demonstrates that sleep improves memory"],
        feedback: fb("demonstrate that + 절.", "The study demonstrates that sleep improves memory.", "강한 증거.", "The data clearly demonstrates this.", "데이터가 이것을 분명히 보여 준다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:indicate"], source: "최근 수치는 실업률 하락을 나타낸다.",
        answers: ["Recent figures indicate a fall in unemployment", "Recent figures indicate a drop in unemployment", "Recent figures indicate a decrease in unemployment", "Recent figures indicate a decline in unemployment", "Recent figures show a fall in unemployment", "Recent figures indicate that unemployment has fallen", "Recent statistics indicate a fall in unemployment", "Recent data indicates a fall in unemployment", "The latest figures indicate a fall in unemployment", "Recent figures indicate a fall in the unemployment rate", "Recent figures indicate a drop in the unemployment rate"],
        feedback: fb("indicate + 명사.", "Recent figures indicate a fall in unemployment.", "a fall / rise in + 명사.", "There was a rise in prices.", "가격이 상승했다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Topic sentences", titleKo: "주제문",
    objective: "주제 + 핵심 생각으로 이루어진 주제문을 쓰고, 너무 넓거나 좁은 주제문을 고치며, 주장 → 근거 순서의 영어식 문단을 만듭니다.",
    grammarTopicId: "topic-sentences",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:topic-sentences"], prompt: "Which is the best topic sentence for a paragraph?",
        options: [
          { text: "This paragraph is about cycling.", why: "주제만 있고 핵심 생각이 없습니다." },
          { text: "Cycling to work is one of the cheapest ways to stay healthy.", why: "정답. 주제 + 핵심 생각." },
          { text: "I have a red bicycle.", why: "주제문이 아니라 개인적인 사실입니다." },
        ],
        answer: 1,
        feedback: fb("주제(cycling to work) + 핵심 생각(cheapest way to stay healthy).", "Cycling to work is one of the cheapest ways to stay healthy.", "한 문단으로 증명 가능.", "Walking is the simplest form of exercise.", "걷기는 가장 간단한 운동이다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:topic-sentences"], prompt: "'Technology has changed the world.' What is wrong with this topic sentence?",
        options: [
          { text: "It is too broad to prove in one paragraph.", why: "정답." },
          { text: "It is too short.", why: "길이가 문제가 아닙니다." },
          { text: "It has a grammar mistake.", why: "문법은 맞습니다. 문제는 technology와 the world가 너무 넓어 한 문단에서 증명할 수 없다는 점입니다." },
        ],
        answer: 0,
        feedback: fb("너무 넓은 주제문 ✗.", "Smartphones have made it easier for small businesses to reach customers.", "범위를 좁히기.", "Online banking has made it easier to pay bills.", "온라인 뱅킹 덕분에 공과금 납부가 쉬워졌다."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:topic-sentences"], sentence: "The main problem ___ fast fashion is that it creates huge amounts of waste.",
        answers: ["with"], traps: { of: "The main problem with X가 자연스럽습니다.", about: "The main problem with X." },
        feedback: fb("The main problem with X is that …", "The main problem with fast fashion is that it creates huge amounts of waste.", "주제문 틀.", "The problem with this plan is the cost.", "이 계획의 문제는 비용이다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:topic-sentences"], sentence: "In addition to save time, online shopping often saves money.",
        answers: ["In addition to saving time, online shopping often saves money"],
        feedback: fb("연결형 주제문: In addition to + -ing.", "In addition to saving time, online shopping often saves money.", "앞 문단 + 새 내용.", "In addition to being cheap, it's fast.", "싸기도 하고 빠르기도 하다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:topic-sentences"], instruction: "Turn the fact into a topic sentence starting with 'One major advantage of public transport is that'.", source: "Public transport reduces air pollution.",
        answers: ["One major advantage of public transport is that it reduces air pollution"],
        feedback: fb("One major advantage of X is that …", "One major advantage of public transport is that it reduces air pollution.", "주제문 틀.", "One major disadvantage is the cost.", "한 가지 큰 단점은 비용이다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:topic-sentences"], ko: "사람들이 도시로 이주하는 또 다른 이유는 더 다양한 일자리다.",
        words: ["Another", "reason", "why", "people", "move", "to", "cities", "is", "the", "wider", "range", "of", "jobs"], answers: ["Another reason why people move to cities is the wider range of jobs"],
        feedback: fb("Another reason why … is …", "Another reason why people move to cities is the wider range of jobs.", "두 번째 본론 문단.", "Another reason is the cost.", "또 다른 이유는 비용이다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:topic-sentences"], source: "반면에 재택근무는 사람들을 고립감에 빠뜨릴 수 있다.",
        answers: ["On the other hand, working from home can make people feel isolated", "On the other hand, working from home can make people feel lonely", "On the other hand, remote work can make people feel isolated", "On the other hand, working from home can leave people feeling isolated", "On the other hand, working from home may make people feel isolated", "However, working from home can make people feel isolated", "On the other hand, working remotely can make people feel isolated", "On the other hand, working from home can make people feel cut off"],
        feedback: fb("반대 관점 주제문 = On the other hand, …", "On the other hand, working from home can make people feel isolated.", "make + 목적어 + 원형.", "It can make you feel tired.", "그것은 피곤함을 느끼게 할 수 있다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: reading aloud formally", titleKo: "발음: 격식 낭독",
    objective: "숫자, 연도, 퍼센트, e.g. / i.e. 같은 약어를 정확히 읽고, 구두점에 맞춰 쉬며 에세이나 발표문을 낭독합니다.",
    pronunciationId: "reading-aloud-formally",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:reading-aloud-formally"], prompt: "How do you read 'e.g.' aloud?",
        options: [
          { text: "[이지]", why: "글자 그대로 읽지 않습니다." },
          { text: "for example", why: "정답." },
          { text: "that is", why: "that is는 i.e.입니다." },
        ],
        answer: 1,
        feedback: fb("e.g. → for example / i.e. → that is.", "e.g. = for example", "약어는 풀어서 읽기.", "etc. → et cetera.", "기타 등등."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:reading-aloud-formally"], prompt: "How do you usually say the year 2015?",
        options: [
          { text: "twenty fifteen", why: "정답. (two thousand and fifteen도 가능)" },
          { text: "two zero one five", why: "연도는 숫자를 하나씩 읽지 않습니다." },
          { text: "two thousand fifteen hundred", why: "thousand와 hundred를 겹쳐 읽지 않습니다. 두 자리씩 끊어 twenty fifteen으로 읽습니다." },
        ],
        answer: 0,
        feedback: fb("2015 = twenty fifteen.", "1999 = nineteen ninety-nine", "2008 = two thousand and eight.", "It happened in twenty twenty.", "그것은 2020년에 일어났다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:reading-aloud-formally", "listening"],
        audio: "Fifteen per cent of the students surveyed said they never read for pleasure.",
        answers: ["Fifteen per cent of the students surveyed said they never read for pleasure.", "15% of the students surveyed said they never read for pleasure", "Fifteen percent of the students surveyed said they never read for pleasure", "15 per cent of the students surveyed said they never read for pleasure", "15 percent of the students surveyed said they never read for pleasure"],
        feedback: fb("fifTEEN per CENT.", "fifTEEN per CENT of the STUdents SURveyed ↗ | said they NEVer READ for PLEAsure ↘", "13~19는 뒤 강세.", "Thirty per cent agreed.", "30퍼센트가 동의했다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:reading-aloud-formally", "listening"],
        audio: "The population grew by thirteen per cent.", options: ["13%", "30%"], answers: ["13%"],
        feedback: fb("thir-TEEN(13) vs THIR-ty(30).", "thirTEEN per CENT", "강세 위치로 구별.", "Fourteen, not forty.", "40이 아니라 14."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:reading-aloud-formally", "speaking"],
        target: "In 1999, the city began removing cars from its centre.",
        feedback: fb("NINEteen NINEty-NINE | 쉼.", "in NINEteen NINEty-NINE ↗ | the CITy beGAN reMOVing CARS from its CENtre ↘", "연도 뒤 쉼표에서 쉬기.", "In 2010, the law changed.", "2010년에 법이 바뀌었다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:reading-aloud-formally", "speaking"],
        target: "Cleaner air, safer streets and a stronger economy would benefit everyone.",
        feedback: fb("나열: ↗ ↗ ↘.", "CLEANer AIR ↗ | SAFer STREETS ↗ | and a STRONGer eCONomy ↘ | would beNEFit EVeryone ↘", "항목마다 올리고 마지막에 내림.", "Red, blue and green.", "빨강, 파랑, 초록."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
    title: "Present an outline", titleKo: "말하기: 에세이 개요 발표",
    objective: "선생님과의 면담에서 다음 에세이의 논지문, 첫 주제문, 근거, 결론 계획을 차례로 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:intros-conclusions"],
        target: "My essay will argue that schools should start later in the morning.",
        feedback: fb("논지문 = 에세이 전체의 주장.", "my ESsay will ARgue that SCHOOLS should START LATer in the MORNing ↘", "핵심어 강세.", "This essay will argue that …", "이 에세이는 ~라고 주장할 것이다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:intros-conclusions"],
        target: "Teacher: So, what's the thesis statement for your essay?", promptKo: "This essay will argue that … / I will argue that …으로 분명한 주장을 담은 논지문을 말하세요.",
        requirements: [
          { pattern: THESIS, label: "논지문 표현" },
        ],
        feedback: fb("주제 + 분명한 입장.", "This essay will argue that a four-day working week would make employees healthier and more productive.", "주제만 말하기 ✗.", "I will argue that homework should be limited.", "나는 숙제를 제한해야 한다고 주장할 것이다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:topic-sentences"],
        target: "Teacher: Good. What will your first body paragraph be about? Give me the topic sentence.", promptKo: "Firstly, / One major advantage of … is that … 같은 형태로 첫 본론 문단의 주제문을 말하세요.",
        requirements: [
          { pattern: "\\b(firstly|first of all|first|the first|one (major |main |important |key )?(advantage|reason|benefit|problem|argument)|the (main|most obvious|biggest) (advantage|reason|benefit|problem))\\b", label: "주제문 표현" },
        ],
        feedback: fb("주제 + 핵심 생각.", "Firstly, a shorter week would give employees more time to rest, which would improve their health.", "주장 먼저.", "One major benefit is lower stress.", "한 가지 큰 이점은 스트레스 감소다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:research"],
        target: "Teacher: What evidence or example will you use to support it?", promptKo: "for example / research / a survey / according to 등으로 사용할 근거나 예시를 말하세요. 실제로 확인할 수 있는 것이어야 합니다.",
        requirements: [
          { pattern: "\\b(for example|for instance|research|survey|study|studies|data|statistics|according to|such as|findings)\\b", label: "근거·예시 표현" },
        ],
        feedback: fb("근거 = 연구, 조사, 구체적 사례.", "I'll use research on sleep and stress, and I'll look for surveys of companies that have tried a four-day week.", "확인 가능한 출처.", "For example, some companies have tested it.", "예를 들어 일부 회사가 그것을 시험했다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:intros-conclusions"],
        target: "Teacher: And how will you finish your conclusion?", promptKo: "In conclusion / To sum up으로 시작해 논지를 다시 말하고, 마지막 생각(제안이나 예측)으로 어떻게 끝낼지 말하세요.",
        requirements: [
          { pattern: "\\b(in conclusion|to sum up|overall|finally|i will finish|i'll finish|end with|finish with|restate|summarise|summarize)\\b", label: "결론 표현" },
        ],
        feedback: fb("재진술 + 요약 + 마지막 생각.", "I'll start with 'In conclusion', restate my thesis in different words, and finish with a prediction about the future of work.", "결론에 새 근거 ✗.", "To sum up, the benefits are clear.", "요약하면 이점이 분명하다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Evidence and examples", titleKo: "근거와 예시 어휘",
    objective: "에세이의 근거를 소개하는 단어(data, statistics, survey, findings, cite, research, evidence)를 정확한 문법과 함께 익힙니다.",
    vocabIds: ["data", "statistics", "survey", "findings", "cite", "research", "evidence"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:research"], prompt: "Which sentence is correct?",
        options: [
          { text: "She did a research on sleep.", why: "research는 불가산 명사입니다." },
          { text: "She did some research on sleep.", why: "정답." },
          { text: "She did researches on sleep.", why: "복수형으로 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("research = 불가산.", "She did some research on sleep.", "a study / studies는 가산.", "Research shows that …", "연구에 따르면 …"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:survey"], sentence: "A recent ___ of 1,000 workers found that most want flexible hours.",
        answers: ["survey", "study", "poll"], traps: { research: "a + 가산 명사가 필요합니다.", data: "a data ✗." },
        feedback: fb("a survey of + 대상.", "A recent survey of 1,000 workers found that …", "found that = ~라는 결과가 나왔다.", "The survey found that …", "조사 결과 ~로 나타났다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:cite"], sentence: "In academic essays, you must always ___ your sources.",
        answers: ["cite", "acknowledge", "reference", "name"], traps: { site: "site는 장소입니다.", sight: "sight는 시야입니다." },
        feedback: fb("cite your sources = 출처를 밝히다.", "You must always cite your sources.", "[사이트] 동음이의어.", "He cited three studies.", "그는 세 개의 연구를 인용했다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:data"], sentence: "We collected a data from 500 students.",
        answers: ["We collected data from 500 students", "We collected some data from 500 students", "We collected the data from 500 students"],
        feedback: fb("data = 불가산 (a data ✗).", "We collected data from 500 students.", "a piece of data.", "The data shows a clear trend.", "데이터는 분명한 추세를 보여 준다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:findings"], prompt: "'The findings suggest that the drug is safe.' 'Findings' means ___.",
        options: [
          { text: "the results of a study", why: "정답." },
          { text: "lost property", why: "분실물은 lost property입니다. findings는 연구에서 알아낸 결과입니다." },
          { text: "the people who did the study", why: "연구자는 researchers." },
        ],
        answer: 0,
        feedback: fb("findings = 연구 결과.", "The findings suggest that …", "보통 복수형.", "They published their findings.", "그들은 연구 결과를 발표했다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:statistics"], ko: "공식 통계에 따르면 범죄가 줄었다.",
        words: ["Official", "statistics", "show", "that", "crime", "has", "fallen"], answers: ["Official statistics show that crime has fallen"],
        feedback: fb("statistics show (복수).", "Official statistics show that crime has fallen.", "a statistic = 수치 하나.", "The statistics are worrying.", "통계가 우려스럽다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:evidence", "vocab:research"], source: "그 주장을 뒷받침할 증거가 충분하지 않다.",
        answers: ["There isn't enough evidence to support the claim", "There is not enough evidence to support the claim", "There isn't enough evidence to support that claim", "There isn't enough evidence to support this claim", "There is not enough evidence to support this claim", "There is insufficient evidence to support the claim", "There's not enough evidence to support the claim", "There isn't sufficient evidence to support the claim", "There isn't enough evidence to back up the claim"],
        feedback: fb("evidence = 불가산.", "There isn't enough evidence to support the claim.", "support a claim.", "Is there any evidence?", "증거가 있나요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Paragraph cohesion", titleKo: "문단 응집성",
    objective: "This / These + 요약 명사, 대명사, the former / the latter, 동의어로 반복을 피하고 문장을 자연스럽게 잇습니다.",
    grammarTopicId: "paragraph-cohesion",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:paragraph-cohesion"], prompt: "House prices rose by 15% last year. ___ has made it harder for young people to buy a home.",
        options: [
          { text: "This increase", why: "정답. 앞 문장을 요약 명사로 묶음." },
          { text: "These increase", why: "These 뒤에는 복수명사가 와야 합니다. increase가 단수이므로 This increase입니다." },
          { text: "It increase", why: "문법적으로 틀렸습니다." },
        ],
        answer: 0,
        feedback: fb("This + 요약 명사.", "This increase has made it harder …", "무엇을 가리키는지 분명.", "This change was welcome.", "이 변화는 환영받았다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:paragraph-cohesion"], sentence: "The council closed two libraries. These ___ angered local residents.",
        answers: ["decisions", "closures", "measures", "changes", "actions"], traps: { decision: "these + 복수 명사.", problem: "these + 복수 명사." },
        feedback: fb("These + 복수 요약 명사.", "These decisions angered local residents.", "결정 → decisions.", "These measures were unpopular.", "이 조치들은 인기가 없었다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:paragraph-cohesion"], sentence: "Both trains and planes are fast. It produces far less pollution, however.",
        answers: ["Both trains and planes are fast. The former, however, produces far less pollution", "Both trains and planes are fast. The former produces far less pollution, however", "Both trains and planes are fast. Trains, however, produce far less pollution", "Both trains and planes are fast. The former, however, produce far less pollution", "Both trains and planes are fast. However, trains produce far less pollution", "Both trains and planes are fast. However, the former produce far less pollution"],
        feedback: fb("명사가 두 개면 the former / the latter.", "The former, however, produce far less pollution.", "it은 불분명.", "The latter is cheaper.", "후자가 더 싸다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:paragraph-cohesion"], prompt: "'Electric cars are getting cheaper. As a result, these ___ are becoming popular.' Which word avoids repetition best?",
        options: [
          { text: "vehicles", why: "정답. 상위어로 반복 피하기." },
          { text: "electric cars electric", why: "electric cars를 그대로 다시 써서 반복을 피하지 못했고 어순도 맞지 않습니다." },
          { text: "things", why: "things는 너무 막연해 무엇인지 알기 어렵습니다. 상위어 vehicles가 정확합니다." },
        ],
        answer: 0,
        feedback: fb("동의어·상위어: cars → vehicles.", "these vehicles are becoming popular", "의미가 같을 때만.", "The study → the research.", "연구 → 연구."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:paragraph-cohesion"], instruction: "Join the ideas: start the second sentence with 'This trend'.", source: "Many young people are leaving villages. Many village schools have closed because of it.",
        answers: ["Many young people are leaving villages. This trend has led to the closure of many village schools", "Many young people are leaving villages. This trend has caused many village schools to close", "Many young people are leaving villages. This trend has forced many village schools to close", "Many young people are leaving villages. This trend has meant that many village schools have closed", "Many young people are leaving villages. This trend has resulted in the closure of many village schools", "Many young people are leaving villages. This trend has led many village schools to close"],
        feedback: fb("This trend + 결과 동사.", "This trend has led to the closure of many village schools.", "lead to / result in.", "This trend is likely to continue.", "이 추세는 계속될 것 같다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:paragraph-cohesion"], ko: "그러한 조치들로는 문제를 해결하기 어려울 것이다.",
        words: ["Such", "measures", "are", "unlikely", "to", "solve", "the", "problem"], answers: ["Such measures are unlikely to solve the problem"],
        feedback: fb("Such + 명사 = 그러한 ~.", "Such measures are unlikely to solve the problem.", "격식 지시어.", "Such problems are common.", "그런 문제들은 흔하다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:paragraph-cohesion"], source: "많은 공장이 해외로 이전했다. 이 추세는 작은 도시들에 가장 큰 타격을 주었다.",
        answers: ["Many factories have moved abroad. This trend has hit small towns hardest", "Many factories have moved abroad. This trend has hit small towns the hardest", "Many factories have moved overseas. This trend has hit small towns hardest", "Many factories moved abroad. This trend hit small towns hardest", "Many factories have moved abroad. This trend has affected small towns the most", "Many factories have relocated abroad. This trend has hit small towns hardest", "Many factories have moved abroad. This trend has hit small cities hardest", "Many factories have moved overseas. This trend has hit small towns the hardest", "Many factories have moved abroad. This trend has hurt small towns the most"],
        feedback: fb("This trend = 앞 문장 요약.", "Many factories have moved abroad. This trend has hit small towns hardest.", "hit … hardest = 가장 큰 타격.", "The crisis hit the poor hardest.", "위기는 빈곤층에 가장 큰 타격을 주었다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: a model essay", titleKo: "읽기: 모범 에세이",
    objective: "도심 차량 금지에 관한 모범 에세이를 읽고, hook·논지문·주제문·응집 장치·결론이 각각 어디에 있고 어떤 역할을 하는지 분석합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:intros-conclusions"], passage: ESSAY, question: "What is the thesis statement of the essay?",
        options: [
          { text: "Imagine walking through a city centre where the loudest sound is conversation.", why: "이것은 hook입니다." },
          { text: "This essay will argue that, despite some disadvantages, removing cars from city centres would greatly improve urban life.", why: "정답. 서론의 마지막 문장." },
          { text: "Fewer cars would therefore mean healthier residents.", why: "본론 한 문단의 요점입니다. 글 전체의 주장은 This essay will argue that으로 시작합니다." },
        ],
        answer: 1,
        feedback: fb("논지문 = 서론 마지막 문장.", "This essay will argue that …", "에세이의 지도.", "This essay will examine both sides.", "이 에세이는 양측을 검토할 것이다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:topic-sentences"], passage: ESSAY, question: "What is the topic sentence of paragraph 2?",
        options: [
          { text: "The most obvious benefit of a car-free centre is cleaner air.", why: "정답." },
          { text: "Traffic is one of the main sources of air pollution in cities.", why: "이것은 뒷받침 문장입니다." },
          { text: "Fewer cars would therefore mean healthier residents.", why: "문단의 마무리 문장입니다." },
        ],
        answer: 0,
        feedback: fb("주제문 = 문단 첫 문장, 주제 + 핵심 생각.", "The most obvious benefit of a car-free centre is cleaner air.", "나머지는 뒷받침.", "The main benefit is cost.", "주된 이점은 비용이다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:paragraph-cohesion"], passage: ESSAY, question: "In paragraph 4, what does 'These difficulties' refer to?",
        options: [
          { text: "Problems for delivery drivers, disabled people and those far from public transport", why: "정답. 앞 문장을 요약." },
          { text: "Air pollution", why: "대기 오염은 2단락의 내용입니다. These는 바로 앞 문장의 배달 기사와 장애인 등의 어려움을 가리킵니다." },
          { text: "Problems for local cafés", why: "카페는 3단락에서 이득을 보는 쪽입니다. These difficulties는 바로 앞 문장에서 찾으세요." },
        ],
        answer: 0,
        feedback: fb("These + 요약 명사 = 응집 장치.", "These difficulties, however, can be reduced …", "앞 내용을 한 단어로.", "These problems can be solved.", "이 문제들은 해결될 수 있다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:illustrate"], passage: ESSAY, question: "Why does the writer mention Pontevedra?",
        options: [
          { text: "To illustrate how a car-free centre can be full of life", why: "정답. 실제 사례로 주장을 뒷받침." },
          { text: "To describe a holiday", why: "여행 이야기가 아닙니다. for example이 있으니 앞 주장을 뒷받침하는 사례입니다." },
          { text: "To argue against car-free zones", why: "full of life라는 긍정적인 결과를 보여 줍니다. 차 없는 거리를 찬성하는 근거입니다." },
        ],
        answer: 0,
        feedback: fb("for example + 실제 사례.", "The Spanish city of Pontevedra, for example, began removing cars … in 1999", "구체적 사례 = 설득력.", "To illustrate this, consider Seoul.", "이를 설명하기 위해 서울을 생각해 보자."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:rhetorical-questions"], passage: ESSAY, question: "How does the essay end?",
        options: [
          { text: "With a new argument about parking prices", why: "결론에 새 근거는 넣지 않습니다." },
          { text: "With a rhetorical question as a final thought", why: "정답." },
          { text: "With 'Thank you for reading'", why: "에세이에서는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("마지막 생각 = 수사 의문문.", "Aren't cities, after all, supposed to be built for people rather than cars?", "기억에 남는 마무리.", "After all, isn't that the point?", "결국 그게 요점 아닌가요?"),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:intros-conclusions"], source: "The advantages of removing cars from city centres clearly outweigh the disadvantages.",
        answers: ["도심에서 차량을 없애는 것의 장점이 단점보다 분명히 크다", "도심에서 자동차를 없애는 것의 이점이 단점을 분명히 능가한다", "도심에서 차를 없애는 것의 장점은 단점보다 분명히 더 크다", "도시 중심부에서 자동차를 없애는 것의 장점이 단점보다 확실히 크다", "도심에서 차량을 제거하는 것의 장점이 단점보다 분명히 더 크다", "도심에서 자동차를 몰아내는 것의 장점이 단점보다 분명히 크다"],
        feedback: fb("outweigh = ~보다 더 크다.", "The advantages clearly outweigh the disadvantages.", "결론의 단골 표현.", "The benefits outweigh the risks.", "이점이 위험보다 크다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a writing workshop", titleKo: "듣기: 글쓰기 워크숍",
    objective: "연습용 가상 글쓰기 워크숍에서 강사의 조언(주제문, 논지문 위치, 응집 장치, 결론, 낭독 점검)을 듣고 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:topic-sentences"],
        audio: "Today's workshop is about structure. Every body paragraph should begin with a clear topic sentence.",
        answers: ["Today's workshop is about structure. Every body paragraph should begin with a clear topic sentence.", "Today's workshop is about structure. Every body paragraph should begin with a clear topic sentence", "Today's workshop is about structure every body paragraph should begin with a clear topic sentence"],
        feedback: fb("body paragraph = 본론 문단.", "Every body paragraph should begin with a clear topic sentence.", "주제문으로 시작.", "Start with your main point.", "핵심부터 말하세요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:intros-conclusions"],
        audio: "Your thesis statement goes at the end of the introduction, not at the beginning.",
        options: ["The thesis statement should be the last sentence of the introduction.", "The thesis statement should be the first sentence of the essay.", "The thesis statement goes in the conclusion."], answers: ["The thesis statement should be the last sentence of the introduction."],
        feedback: fb("논지문 = 서론의 끝.", "at the end of the introduction, not at the beginning", "첫 문장은 hook.", "Put your main argument at the end of the introduction.", "주요 주장은 서론 끝에 두세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:paragraph-cohesion"],
        audio: "Try not to repeat the same noun again and again. Use 'this' plus a summary noun instead.",
        options: ["Avoid repeating nouns by using phrases like 'this problem'.", "Repeat important nouns as often as possible.", "Never use the word 'this'."], answers: ["Avoid repeating nouns by using phrases like 'this problem'."],
        feedback: fb("this + 요약 명사.", "Use 'this' plus a summary noun instead.", "반복 피하기.", "This problem needs a solution.", "이 문제는 해결책이 필요하다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:intros-conclusions"],
        audio: "Remember, a conclusion should never introduce a new argument.",
        answers: ["Remember, a conclusion should never introduce a new argument.", "Remember, a conclusion should never introduce a new argument", "Remember a conclusion should never introduce a new argument"],
        feedback: fb("결론에 새 근거 금지.", "A conclusion should never introduce a new argument.", "재진술 + 요약 + 마지막 생각.", "Don't add new ideas at the end.", "마지막에 새 아이디어를 넣지 마세요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:reading-aloud-formally"],
        audio: "When you read your essay aloud, pause at every full stop. It helps you find sentences that are too long.",
        options: ["Reading aloud helps you notice sentences that are too long.", "You should never read your essay aloud.", "Full stops are not important."], answers: ["Reading aloud helps you notice sentences that are too long."],
        feedback: fb("full stop = 마침표 (영국식).", "pause at every full stop", "미국식 period.", "Read it aloud to check it.", "소리 내어 읽으며 점검해."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:intros-conclusions"],
        target: "Tutor: Before you go, tell me the thesis statement for your next essay.", promptKo: "This essay will argue that … / I will argue that …으로 분명한 입장을 담은 논지문을 말하세요.",
        requirements: [
          { pattern: THESIS, label: "논지문 표현" },
        ],
        feedback: fb("주제 + 분명한 입장.", "This essay will argue that every school should teach basic cooking skills.", "주제만 말하기 ✗.", "I will argue that tourism needs limits.", "나는 관광에 제한이 필요하다고 주장할 것이다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a five-paragraph essay", titleKo: "쓰기: 다섯 문단 에세이",
    objective: "서론(hook + 논지문) → 본론 3문단(각 주제문) → 결론(재진술 + 마지막 생각)의 다섯 문단 구조로 에세이를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:intros-conclusions"], prompt: "Which is the best HOOK for an essay about screen time?",
        options: [
          { text: "In this essay I will talk about screens.", why: "hook이 아니라 약한 주제 소개입니다." },
          { text: "How many hours a day do you spend looking at a screen?", why: "정답. 독자의 관심을 끄는 질문." },
          { text: "Thank you for reading my essay.", why: "에세이에서 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("hook = 질문, 사실, 장면.", "How many hours a day do you spend looking at a screen?", "첫 문장으로 관심 끌기.", "Imagine a city without cars.", "차 없는 도시를 상상해 보세요."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:intros-conclusions"], sentence: "In conclusion, another advantage is that bikes are cheap to repair.",
        answers: ["In conclusion, the advantages of cycling clearly outweigh the disadvantages", "In conclusion, cycling has more advantages than disadvantages", "In conclusion, the benefits of cycling clearly outweigh the drawbacks", "In conclusion, the advantages of cycling outweigh the disadvantages"],
        feedback: fb("결론 = 재진술 + 요약 (새 근거 ✗).", "In conclusion, the advantages of cycling clearly outweigh the disadvantages.", "another advantage는 본론에.", "Overall, the benefits are clear.", "전반적으로 이점은 분명하다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:topic-sentences", "grammar:paragraph-cohesion", "grammar:intros-conclusions"],
        prompt: "Write a five-paragraph essay: 'Should schools start later in the morning?' (13–16 sentences).",
        promptKo: "'학교는 아침에 더 늦게 시작해야 할까?'에 대해 다섯 문단 에세이를 13~16문장으로 쓰세요. 서론에 논지문(This essay will argue that …), 본론 문단은 주제문(Firstly / Secondly / Another …)으로 시작, This / These + 요약 명사 한 번, 결론은 In conclusion / To sum up으로 시작하세요. 확인할 수 없는 통계는 만들지 마세요.",
        minWords: 160,
        requirements: [
          { pattern: THESIS, label: "논지문" },
          { pattern: "\\b(firstly|secondly|another (important |major )?(reason|advantage|benefit|problem)|the (main|most obvious) (reason|advantage|benefit))\\b", label: "주제문 표지" },
          { pattern: "\\b(this|these) (problem|problems|trend|change|changes|increase|approach|issue|issues|situation|measure|measures|benefit|benefits|advantage|advantages|decision|idea|difficulty|difficulties|habit|habits)\\b", label: "This / These + 요약 명사" },
          { pattern: "\\b(in conclusion|to sum up|to conclude|overall)\\b", label: "결론 표현" },
        ],
        sample: "Should Schools Start Later in the Morning?\nHow many teenagers do you know who find it easy to get up at 7 a.m.? In many countries, secondary schools start early, and pupils often arrive tired. This essay will argue that schools should start later in the morning.\nFirstly, teenagers' body clocks are different from those of adults. Research on sleep suggests that during adolescence, young people naturally fall asleep and wake up later. This change means that an early start forces many of them to study when their brains are not fully awake.\nSecondly, a later start could improve pupils' health. Students who sleep more are likely to feel less stressed and to concentrate better in class.\nAnother important reason is safety. Students who travel to school in the dark on winter mornings, especially by bike, may be at greater risk.\nAdmittedly, a later start would cause problems for parents who work early and for after-school activities. However, these difficulties could be reduced with breakfast clubs and flexible timetables.\nIn conclusion, starting school later would help teenagers to be healthier, safer and more focused. Isn't it time that school timetables were designed around the people they are meant to serve?",
        feedback: fb("서론 → 본론 ×3 → 결론.", "This essay will argue … Firstly, … Secondly, … Another important reason … In conclusion, …", "각 문단 = 주제문 + 뒷받침.", "To sum up, the benefits are clear.", "요약하면 이점은 분명하다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Introductions and conclusions", titleKo: "서론과 결론",
    objective: "hook → 배경 → 논지문으로 서론을, 재진술 → 요약 → 마지막 생각으로 결론을 쓰고, 결론에 새 근거를 넣지 않습니다.",
    grammarTopicId: "intros-conclusions",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:intros-conclusions"], prompt: "Where does the thesis statement usually go?",
        options: [
          { text: "At the end of the introduction", why: "정답." },
          { text: "In the middle of the second body paragraph", why: "본론은 근거를 펼치는 곳입니다. 주장을 밝히는 thesis는 서론의 마지막에 둡니다." },
          { text: "Only in the conclusion", why: "결론에서는 재진술합니다." },
        ],
        answer: 0,
        feedback: fb("논지문 = 서론의 마지막 문장.", "hook → background → thesis statement", "에세이의 지도.", "This essay will argue that …", "이 에세이는 ~라고 주장할 것이다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:intros-conclusions"], sentence: "This essay will ___ that a four-day working week would benefit everyone.",
        answers: ["argue", "show", "suggest", "demonstrate"], traps: { arguing: "will + 동사원형.", talk: "talk that ✗. argue that." },
        feedback: fb("This essay will argue that …", "This essay will argue that a four-day week would benefit everyone.", "분명한 입장.", "This essay will examine both sides.", "이 에세이는 양측을 검토할 것이다."),
      },
      {
        id: `${U}-l10-e3`, type: "mcq", tags: ["grammar:intros-conclusions"], prompt: "Which is the best FINAL sentence for an essay about car-free cities?",
        options: [
          { text: "That's all I want to say. Thank you for reading.", why: "에세이에서는 쓰지 않습니다." },
          { text: "If more cities follow this example, our streets will become safer for everyone.", why: "정답. 예측으로 마무리." },
          { text: "I hope you agree with me.", why: "독자에게 동의를 구하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("마지막 생각 = 제안·예측·질문.", "If more cities follow this example, our streets will become safer for everyone.", "자신감 있게 끝내기.", "Only then will things change.", "그래야만 상황이 바뀔 것이다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:intros-conclusions"], prompt: "Which sentence should NOT appear in a conclusion?",
        options: [
          { text: "In conclusion, the benefits clearly outweigh the costs.", why: "주장을 다시 요약하는 문장이라 결론에 알맞습니다. 결론에 넣지 말아야 할 것은 새 근거입니다." },
          { text: "Another reason is that it creates new jobs, as a 2019 report showed.", why: "정답. 새로운 근거입니다." },
          { text: "If more people act now, the future will be brighter.", why: "앞날을 내다보는 마무리 문장이라 결론에 알맞습니다. 결론에 넣지 말아야 할 것은 새 근거입니다." },
        ],
        answer: 1,
        feedback: fb("결론에 새 근거 ✗.", "Another reason … → 본론으로.", "결론 = 정리.", "To sum up, …", "요약하면 …"),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:intros-conclusions"], instruction: "Turn this into a thesis statement starting with 'This essay will argue that'.", source: "I think tourists should pay a small tax.",
        answers: ["This essay will argue that tourists should pay a small tax"],
        feedback: fb("I think → This essay will argue that.", "This essay will argue that tourists should pay a small tax.", "격식 있는 논지문.", "This essay will argue that fees are fair.", "이 에세이는 수수료가 공정하다고 주장할 것이다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:intros-conclusions"], ko: "결론적으로 근무일 단축은 직원들을 더 건강하고 생산적으로 만들 것이다.",
        words: ["In", "conclusion,", "a", "shorter", "working", "week", "would", "make", "employees", "healthier", "and", "more", "productive."], answers: ["In conclusion, a shorter working week would make employees healthier and more productive."],
        feedback: fb("In conclusion + 논지 재진술.", "In conclusion, a shorter working week would make employees healthier and more productive.", "다른 표현으로.", "Overall, it would be a positive change.", "전반적으로 긍정적인 변화가 될 것이다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:intros-conclusions"], source: "이 에세이는 양측의 주장을 모두 검토할 것이다.",
        answers: ["This essay will examine both sides of the argument", "This essay will consider both sides of the argument", "This essay will look at both sides of the argument", "This essay will discuss both sides of the argument", "This essay will examine both sides of the debate", "This essay will examine the arguments on both sides", "This essay will consider the arguments on both sides", "This essay will examine both sides", "This essay will look at the arguments on both sides", "This essay will discuss both sides of the debate"],
        feedback: fb("찬반 에세이 논지문.", "This essay will examine both sides of the argument.", "examine / consider / discuss.", "This essay will discuss the causes.", "이 에세이는 원인을 논의할 것이다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 7 exam", titleKo: "7단원 시험",
    objective: "B2 7단원의 학술 동사·근거 어휘, 주제문, 문단 응집성, 서론과 결론, 격식 낭독, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:paragraph-cohesion"], sentence: "Many shops have closed. ___ trend is worrying for the town centre.",
        answers: ["This"], traps: { These: "trend는 단수 → This.", It: "It trend ✗." },
        feedback: fb("This + 단수 요약 명사.", "This trend is worrying for the town centre.", "These + 복수.", "This decision surprised everyone.", "이 결정은 모두를 놀라게 했다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:topic-sentences"], prompt: "Which sentence is a good topic sentence?",
        options: [
          { text: "Seoul has many subway stations.", why: "사실만 말해 더 설명할 것이 없습니다. topic sentence에는 증명할 의견이 있어야 합니다." },
          { text: "Seoul's subway system makes it easy to live without a car.", why: "정답. 주제 + 핵심 생각." },
          { text: "Subways.", why: "주어와 동사가 없어 문장이 아닙니다. topic sentence는 주장이 담긴 완전한 문장입니다." },
        ],
        answer: 1,
        feedback: fb("주제 + 핵심 생각.", "Seoul's subway system makes it easy to live without a car.", "증명 가능한 주장.", "Buses are the cheapest option.", "버스가 가장 싼 선택이다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:research"], sentence: "Many researches show that reading helps children.",
        answers: ["Much research shows that reading helps children", "A lot of research shows that reading helps children", "Many studies show that reading helps children", "Research shows that reading helps children"],
        feedback: fb("research = 불가산.", "Many studies show that … / Much research shows that …", "가산은 studies.", "There's a lot of research on this.", "이에 대한 연구가 많다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:highlight"], sentence: "The report ___ the importance of early education.",
        answers: ["highlights", "emphasises", "emphasizes", "stresses", "underlines"], traps: { highlight: "3인칭 단수 -s.", cite: "인용이 아니라 강조." },
        feedback: fb("highlight the importance of.", "The report highlights the importance of early education.", "강조하다.", "It highlights a key issue.", "그것은 핵심 문제를 부각한다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:intros-conclusions"], prompt: "What are the three parts of a good introduction, in order?",
        options: [
          { text: "Hook → background → thesis statement", why: "정답." },
          { text: "Thesis statement → conclusion → hook", why: "결론은 서론에 들어가지 않고 hook은 맨 앞에 옵니다. 관심 끌기 → 배경 → 주장 순서입니다." },
          { text: "Examples → statistics → thank you", why: "서론 구조가 아닙니다." },
        ],
        answer: 0,
        feedback: fb("hook → background → thesis.", "일반 → 구체", "결론은 반대 방향.", "Start with a question.", "질문으로 시작하세요."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:paragraph-cohesion"], instruction: "Replace 'It' with 'The latter' to make the meaning clear.", source: "Both buses and bikes are popular. It is better for the environment.",
        answers: ["Both buses and bikes are popular. The latter is better for the environment", "Both buses and bikes are popular. The latter are better for the environment"],
        feedback: fb("the latter = 후자.", "The latter is better for the environment.", "명사가 둘이면 분명하게.", "The former is cheaper.", "전자가 더 싸다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:reading-aloud-formally"],
        audio: "Forty per cent of the people surveyed said they had never visited the museum.", options: ["40%", "14%"], answers: ["40%"],
        feedback: fb("FOR-ty(40) vs four-TEEN(14).", "FORty per CENT", "강세 위치로 구별.", "Fourteen per cent disagreed.", "14퍼센트가 반대했다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ESSAY, question: "Which groups might find a car-free centre difficult, according to the essay?",
        options: [
          { text: "Delivery drivers, disabled people and people far from public transport", why: "정답." },
          { text: "Children and older people", why: "그들은 깨끗한 공기의 혜택을 받습니다." },
          { text: "Café owners", why: "오히려 혜택을 받습니다." },
        ],
        answer: 0,
        feedback: fb("Admittedly = 반대 측 인정.", "Admittedly, such a policy would cause problems for some groups.", "양보 문단.", "Admittedly, it has some drawbacks.", "물론 몇 가지 단점이 있다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:reading-aloud-formally", "speaking"],
        target: "According to the survey, approximately sixty per cent of residents support the plan.",
        feedback: fb("숫자·핵심어 앞에서 속도 줄이기.", "acCORDing to the SURvey ↗ | apPROXimately SIXty per CENT of RESidents ↗ | supPORT the PLAN ↘", "approximately 강세 PROX.", "About half of them agreed.", "그들 중 약 절반이 동의했다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:topic-sentences"], source: "대중교통의 주요 장점 중 하나는 대기 오염을 줄인다는 것이다.",
        answers: ["One major advantage of public transport is that it reduces air pollution", "One of the main advantages of public transport is that it reduces air pollution", "One major benefit of public transport is that it reduces air pollution", "One of the major advantages of public transport is that it reduces air pollution", "One main advantage of public transport is that it reduces air pollution", "One major advantage of public transportation is that it reduces air pollution", "One of the main benefits of public transport is that it reduces air pollution", "A major advantage of public transport is that it reduces air pollution"],
        feedback: fb("One major advantage of X is that …", "One major advantage of public transport is that it reduces air pollution.", "주제문 틀.", "One major drawback is the noise.", "한 가지 큰 단점은 소음이다."),
      },
    ],
  },
];
