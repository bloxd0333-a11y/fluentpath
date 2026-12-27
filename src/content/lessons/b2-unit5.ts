import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u5";

const CITIES =
  "Cities of 2050\nAccording to United Nations estimates published in 2018, about 55% of the world's population lived in cities at that time, and by 2050 this figure is expected to rise to around 68%. In other words, by the middle of the century, cities will have become home to more than two-thirds of humanity. What will life in these cities be like?\nMany experts believe that by 2050, a lot of cities will have reduced the number of private cars on their streets. Instead, people will be travelling by electric buses, trains and bicycles, and some may even be using self-driving taxis. Some cities have already announced plans to restrict petrol and diesel cars, and several of these rules are due to come into force over the next few years.\nBuildings are also likely to change. Architects predict that we will be living in more energy-efficient homes, and that many rooftops will have been turned into gardens or covered with solar panels. Technology will play a huge part: sensors may be monitoring traffic, air quality and energy use all day long.\nHowever, not everyone is optimistic. Critics warn that more sensors and cameras could mean more surveillance and less privacy. Others point out that rapid growth will put pressure on housing, water and transport, especially in fast-growing cities in Africa and Asia. In the end, the cities of 2050 will be shaped by the decisions we are about to make today.";

const FC = "(will|won't|wont|'ll|’ll|might|may|could)( \\w+)? be \\w+ing\\b";
const FP = "(will|won't|wont|'ll|’ll|might|may|could)( \\w+)? have (been|\\w+(ed|en|wn|t)|gone|made|done|become|grown|built|found|taken|left|begun|run|come|bought|sold|lost|won|spent|got|disappeared)\\b";

export const b2Unit5: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Future trends", titleKo: "미래 추세 어휘",
    objective: "미래를 예측하고 변화를 설명할 때 쓰는 단어(trend, forecast, inevitable, emerge, foresee, long-term)를 익힙니다.",
    vocabIds: ["trend", "forecast", "inevitable", "emerge", "foresee", "long-term"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:trend"], prompt: "There is a growing ___ towards buying second-hand clothes.",
        options: [
          { text: "trend", why: "정답. a trend towards = ~하는 추세." },
          { text: "forecast", why: "forecast는 예측·예보입니다." },
          { text: "innovation", why: "혁신은 새로운 아이디어나 제품입니다." },
        ],
        answer: 0,
        feedback: fb("a growing trend towards + 명사/-ing.", "There is a growing trend towards buying second-hand clothes.", "towards를 함께 기억.", "This trend will continue.", "이 추세는 계속될 것이다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:inevitable"], sentence: "With so many cars on the road, traffic jams are ___.",
        answers: ["inevitable", "unavoidable"], traps: { inevitably: "be동사 뒤에는 형용사.", impossible: "뜻이 반대입니다." },
        feedback: fb("inevitable = 피할 수 없는.", "Traffic jams are inevitable.", "강세 in-EV-itable.", "Change is inevitable.", "변화는 피할 수 없다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:emerge"], sentence: "As old industries disappear, new ones will ___.",
        answers: ["emerge", "appear", "develop", "arise"], traps: { emergency: "emergency는 비상사태(명사).", disappear: "뜻이 반대입니다." },
        feedback: fb("emerge = 생겨나다, 나타나다.", "New industries will emerge.", "emerging markets = 신흥 시장.", "New problems emerged.", "새로운 문제들이 생겨났다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:long-term"], sentence: "We need a solution for the long-term, not a quick fix.",
        answers: ["We need a long-term solution, not a quick fix", "We need a solution for the long term, not a quick fix"],
        feedback: fb("명사 앞 = long-term (하이픈), 부사구 = the long term.", "We need a long-term solution, not a quick fix.", "in the long term.", "In the long term, it will pay off.", "장기적으로 그것은 효과가 있을 것이다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:foresee"], prompt: "'I don't foresee any problems.' The speaker ___.",
        options: [
          { text: "has seen problems before", why: "fore-는 '미리'라는 뜻이라 앞으로의 일을 말합니다. 전에 겪었다는 뜻이 아닙니다." },
          { text: "doesn't expect problems in the future", why: "정답." },
          { text: "is looking for problems", why: "문제를 찾는다는 뜻이 아닙니다. foresee는 앞일을 내다보는 것입니다." },
        ],
        answer: 1,
        feedback: fb("foresee = 예견하다.", "I don't foresee any problems.", "in the foreseeable future.", "Nobody foresaw the crisis.", "아무도 그 위기를 예견하지 못했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:forecast"], ko: "경제학자들은 내년에 성장이 둔화될 것으로 예측한다.",
        words: ["Economists", "forecast", "slower", "growth", "next", "year"], answers: ["Economists forecast slower growth next year"],
        feedback: fb("forecast + 명사.", "Economists forecast slower growth next year.", "weather forecast = 일기 예보.", "Sales are forecast to rise.", "매출이 오를 것으로 예측된다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:trend", "vocab:inevitable"], source: "일부 전문가들은 이 추세가 불가피하다고 말한다.",
        answers: ["Some experts say this trend is inevitable", "Some experts say that this trend is inevitable", "Some experts say this trend is unavoidable", "Some experts say that this trend is unavoidable", "Some experts claim this trend is inevitable", "Some experts say the trend is inevitable", "Some experts believe this trend is inevitable"],
        feedback: fb("trend + inevitable.", "Some experts say this trend is inevitable.", "some experts = 일부 전문가.", "It's inevitable that things will change.", "상황이 변하는 것은 불가피하다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Future continuous for predictions", titleKo: "미래진행형 심화",
    objective: "will be + -ing로 미래의 추세와 일상화된 모습을 예측하고, '지금쯤 ~하고 있을 것'이라는 추측도 표현합니다.",
    grammarTopicId: "future-continuous-predictions",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:future-continuous-predictions"], prompt: "In twenty years, most people ___ electric cars.",
        options: [
          { text: "will be driving", why: "정답. 그 시점의 일상화된 모습." },
          { text: "will driving", why: "will 뒤에는 동사원형이 와야 하므로 be가 빠지면 안 됩니다: will be driving." },
          { text: "are driving", why: "20년 후의 예측에는 will이 필요합니다." },
        ],
        answer: 0,
        feedback: fb("will be + -ing = 그 시점의 장면.", "In twenty years, most people will be driving electric cars.", "추세 예측.", "We'll be living on the moon!", "우리는 달에서 살고 있을 거야!"),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:future-continuous-predictions"], sentence: "Don't call Minho now – he'll be ___ (have) dinner.",
        answers: ["having"], traps: { have: "will be + -ing.", had: "will be + -ing." },
        feedback: fb("현재에 대한 추측 = will be -ing.", "He'll be having dinner.", "지금쯤 ~하고 있을 거야.", "She'll be sleeping now.", "그녀는 지금 자고 있을 거야."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:future-continuous-predictions"], sentence: "In ten years, we will be probably using robots at home.",
        answers: ["In ten years, we will probably be using robots at home", "In ten years, we'll probably be using robots at home", "In ten years we will probably be using robots at home"],
        feedback: fb("probably는 will과 be 사이.", "We will probably be using robots at home.", "부사 위치.", "We'll still be working.", "우리는 여전히 일하고 있을 것이다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:future-continuous-predictions"], prompt: "'I'll be seeing Jina at work tomorrow anyway.' Why use will be -ing here?",
        options: [
          { text: "It's a sudden decision.", why: "즉석 결정은 will + 원형." },
          { text: "It will happen naturally as part of normal routine.", why: "정답." },
          { text: "It already happened.", why: "tomorrow가 있으니 아직 일어나지 않은 일입니다. 평소 일정상 자연히 그렇게 된다는 뜻입니다." },
        ],
        answer: 1,
        feedback: fb("자연스러운 흐름 = will be -ing.", "I'll be seeing Jina at work tomorrow anyway.", "부탁을 들어줄 때 유용.", "I'll be passing the shop, so I'll get some milk.", "가게 앞을 지나갈 거니까 우유를 사 올게."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:future-continuous-predictions"], instruction: "Rewrite using 'still' and the future continuous.", source: "I think people will continue to read paper books in 2050.",
        answers: ["I think people will still be reading paper books in 2050", "I think people'll still be reading paper books in 2050", "In 2050, people will still be reading paper books"],
        feedback: fb("will still be + -ing.", "I think people will still be reading paper books in 2050.", "그때에도 여전히.", "Will we still be using passwords?", "우리가 여전히 비밀번호를 쓰고 있을까?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:future-continuous-predictions"], ko: "그때쯤이면 우리는 아마 현금을 전혀 쓰지 않고 있을 것이다.",
        words: ["We", "probably", "won't", "be", "using", "cash", "at", "all", "by", "then"], answers: ["We probably won't be using cash at all by then"],
        feedback: fb("probably won't be -ing.", "We probably won't be using cash at all by then.", "부정문에서 probably는 won't 앞.", "We probably won't be living here.", "우리는 아마 여기 살고 있지 않을 것이다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:future-continuous-predictions"], source: "내일 이맘때면 나는 해변에 누워 있을 거야.",
        answers: ["This time tomorrow, I'll be lying on the beach", "This time tomorrow, I will be lying on the beach", "This time tomorrow I'll be lying on a beach", "This time tomorrow, I'll be lying on a beach", "This time tomorrow I will be lying on the beach", "By this time tomorrow, I'll be lying on the beach", "At this time tomorrow, I'll be lying on the beach", "I'll be lying on the beach this time tomorrow", "I'll be lying on a beach this time tomorrow"],
        feedback: fb("this time tomorrow + will be -ing.", "This time tomorrow, I'll be lying on the beach.", "lie – lying.", "This time next week, I'll be skiing.", "다음 주 이맘때면 스키를 타고 있을 거야."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: contracted 'will have'", titleKo: "발음: will have 축약",
    objective: "미래완료의 will have를 [윌러브], I'll have를 [아일러브]처럼 약하게 이어 말하고, 강세는 과거분사에 둡니다.",
    pronunciationId: "will-have-contraction",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:will-have-contraction"], prompt: "How is 'I'll have finished' usually said in fast speech?",
        options: [
          { text: "[아이 윌 해브 피니쉬트]", why: "너무 또박또박 말합니다." },
          { text: "[아일러브 피니쉬트]", why: "정답. /aɪl əv ˈfɪnɪʃt/." },
          { text: "[아이 러브 피니쉬트]", why: "I'll의 어두운 L이 빠지면 I love처럼 들립니다." },
        ],
        answer: 1,
        feedback: fb("have → /əv/ 약형.", "I'll have FINished → [아일러브 피니쉬트]", "강세는 과거분사.", "We'll have left by then.", "그때쯤이면 우리는 떠났을 거야."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:will-have-contraction"], prompt: "In 'By Friday, I won't have finished', which word is stressed most?",
        options: [
          { text: "have", why: "have는 약형입니다." },
          { text: "won't", why: "정답. 부정어 won't에 강세가 옵니다 (finished와 함께)." },
          { text: "I", why: "대명사 I는 보통 약하게 읽습니다. 부정의 뜻을 담은 won't가 강해집니다." },
        ],
        answer: 1,
        feedback: fb("부정 won't + 과거분사에 강세.", "by FRIday, I WON'T have FINished", "won't have [워운터브].", "They won't have heard.", "그들은 못 들었을 거야."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:will-have-contraction", "listening"],
        audio: "By the time you get here, we'll have finished eating.",
        answers: ["By the time you get here, we'll have finished eating.", "By the time you get here we'll have finished eating", "By the time you get here, we will have finished eating"],
        feedback: fb("we'll have [윌러브].", "by the TIME you get HERE ↗ | we'll have FINished EATing ↘", "by the time + 현재시제.", "By the time I arrive, they'll have left.", "내가 도착할 때쯤이면 그들은 떠났을 것이다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:will-have-contraction", "listening"],
        audio: "I'll have saved enough money by June.", options: ["I'll have saved enough money by June.", "I love saving money in June."], answers: ["I'll have saved enough money by June."],
        feedback: fb("I'll have [아일러브] ≠ I love.", "I'll have SAVED eNOUGH MONey by JUNE", "어두운 L에 주의.", "I'll have paid it back by then.", "그때까지 다 갚았을 거야."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:will-have-contraction", "speaking"],
        target: "By the end of the year, I'll have read twenty books.",
        feedback: fb("I'll have [아일러브] + READ [레드].", "by the END of the YEAR ↗ | I'll have READ TWENty BOOKS ↘", "read의 과거분사는 [레드].", "By then, I'll have learned a lot.", "그때쯤이면 많이 배웠을 거야."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:will-have-contraction", "speaking"],
        target: "Next month, we'll have been living here for ten years.",
        feedback: fb("we'll have been [윌러빈].", "NEXT MONTH ↗ | we'll have been LIVing here for TEN YEARS ↘", "숫자와 기간 강조.", "We'll have been married for five years.", "결혼한 지 5년이 될 것이다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 4, passAccuracy: 0.6,
    title: "Predict the future", titleKo: "말하기: 미래 예측",
    objective: "인터뷰 질문에 미래진행형, 미래완료, be about to / be due to를 사용해 20년 후의 생활을 예측하고, 확신의 정도를 조절해 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:future-continuous-predictions"],
        target: "In twenty years, I think we'll be living in smaller homes and working closer to where we live.",
        feedback: fb("we'll be [윌비] + -ing.", "in TWENty YEARS ↗ | i THINK we'll be LIVing in SMALLer HOMES ↗ | and WORKing CLOSer to where we LIVE ↘", "예측의 리듬.", "We'll be travelling less.", "우리는 덜 이동하고 있을 것이다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:future-continuous-predictions"],
        target: "Interviewer: What will a normal working day look like in 2045?", promptKo: "미래진행형(will be / 'll be / might be + -ing)으로 2045년의 평범한 근무일을 묘사하세요.",
        requirements: [
          { pattern: FC, label: "미래진행형 (will be -ing)" },
        ],
        feedback: fb("그 시점의 장면 = will be -ing.", "Most people will probably be working from home three days a week, and AI will be doing a lot of the boring tasks.", "probably로 확신 조절.", "We'll be having meetings in virtual reality.", "우리는 가상 현실에서 회의를 하고 있을 것이다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:future-perfect"],
        target: "Interviewer: What do you think will have changed by 2045?", promptKo: "미래완료(will have / 'll have + p.p.)로 2045년까지 이미 바뀌어 있을 것을 말하세요.",
        requirements: [
          { pattern: FP, label: "미래완료 (will have + p.p.)" },
        ],
        feedback: fb("by + 시점 + will have + p.p.", "By 2045, petrol cars will have disappeared from most city centres.", "그때까지 이미 끝난 변화.", "By then, cash will have disappeared.", "그때쯤이면 현금은 사라졌을 것이다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-about-to-due-to"],
        target: "Interviewer: Is anything about to change very soon, maybe in your city or your life?", promptKo: "be about to / be due to / be on the verge of로 곧 일어날 변화를 말하세요.",
        requirements: [
          { pattern: "\\b(about to|due to|on the verge of|on the point of)\\b", label: "가까운 미래·예정 표현" },
        ],
        feedback: fb("곧 = about to, 예정 = due to.", "A new subway line is due to open in my city next year, and I'm about to start a new job.", "about to + 시간 표현 ✗.", "The project is due to finish in May.", "그 프로젝트는 5월에 끝날 예정이다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:inevitable"],
        target: "Interviewer: Do you think all these changes are inevitable? Give a balanced answer.", promptKo: "probably / likely / might / I doubt / inevitable 등으로 확신의 정도를 조절해 균형 있게 답하세요.",
        requirements: [
          { pattern: "\\b(probably|likely|unlikely|may|might|could|inevitable|i doubt|i expect|perhaps|maybe)\\b", label: "확신 정도 표현" },
        ],
        feedback: fb("단정 대신 확신의 정도를 조절.", "Some changes, like automation, are probably inevitable. However, I doubt that people will stop meeting face to face.", "inevitable / probably / I doubt.", "It's likely that prices will rise.", "가격이 오를 가능성이 높다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Technology and society", titleKo: "기술과 사회 어휘",
    objective: "기술이 사회에 미치는 영향을 말하는 단어(automation, artificial intelligence, privacy, surveillance, digital divide, innovation)를 익힙니다.",
    vocabIds: ["automation", "artificial-intelligence", "privacy", "surveillance", "digital-divide", "innovation"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:automation"], prompt: "Robots now do many jobs that people used to do in factories. This is called ___.",
        options: [
          { text: "automation", why: "정답." },
          { text: "surveillance", why: "surveillance는 '감시'입니다. 기계가 사람 일을 대신하는 것은 automation입니다." },
          { text: "privacy", why: "privacy는 '사생활'입니다. 기계가 사람 일을 대신하는 것은 automation입니다." },
        ],
        answer: 0,
        feedback: fb("automation = 자동화.", "Automation has replaced many factory jobs.", "automate / automatic.", "The process is fully automated.", "그 과정은 완전히 자동화되어 있다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:surveillance"], sentence: "The suspect was kept under ___ for several weeks.",
        answers: ["surveillance", "observation"], traps: { privacy: "under surveillance = 감시하에.", innovation: "혁신은 맞지 않습니다." },
        feedback: fb("under surveillance = 감시받는.", "The suspect was kept under surveillance.", "surveillance cameras = 감시 카메라.", "The area is under surveillance.", "그 지역은 감시되고 있다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:privacy"], sentence: "Check your ___ settings so that strangers can't see your photos.",
        answers: ["privacy"], traps: { private: "명사 앞의 수식어 자리에는 privacy settings.", surveillance: "감시 설정이 아닙니다." },
        feedback: fb("privacy settings = 개인 정보 설정.", "Check your privacy settings.", "invasion of privacy = 사생활 침해.", "I value my privacy.", "나는 내 사생활을 소중히 여긴다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:innovation"], sentence: "The company is famous for its innovate products.",
        answers: ["The company is famous for its innovative products"],
        feedback: fb("형용사 = innovative.", "The company is famous for its innovative products.", "innovate(동사) / innovation(명사) / innovative(형용사).", "It's a very innovative idea.", "그것은 아주 혁신적인 아이디어다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:digital-divide"], prompt: "'The digital divide' refers to ___.",
        options: [
          { text: "the gap between people who have access to technology and people who don't", why: "정답." },
          { text: "a broken computer screen", why: "화면이 깨진 것과 관계없습니다. divide는 여기서 사람들 사이의 '격차'입니다." },
          { text: "the division of a file into parts", why: "파일을 나누는 것이 아닙니다. 기술을 쓸 수 있는 사람과 없는 사람의 격차를 말합니다." },
        ],
        answer: 0,
        feedback: fb("digital divide = 정보 격차.", "We need to close the digital divide.", "bridge / close the divide.", "The divide between rich and poor is growing.", "빈부 격차가 커지고 있다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:artificial-intelligence"], ko: "인공지능은 우리가 일하는 방식을 바꾸고 있다.",
        words: ["Artificial", "intelligence", "is", "changing", "the", "way", "we", "work"], answers: ["Artificial intelligence is changing the way we work"],
        feedback: fb("the way we work = 우리가 일하는 방식.", "Artificial intelligence is changing the way we work.", "AI는 관사 없이.", "AI is everywhere now.", "이제 AI는 어디에나 있다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:surveillance", "vocab:privacy"], source: "감시 카메라가 많아지면 사생활이 줄어들 수도 있다.",
        answers: ["More surveillance cameras could mean less privacy", "More surveillance cameras may mean less privacy", "More surveillance cameras might mean less privacy", "If there are more surveillance cameras, there may be less privacy", "If there are more surveillance cameras, there could be less privacy", "If there are more surveillance cameras, we might have less privacy", "If there are more surveillance cameras, we may have less privacy", "More surveillance cameras can mean less privacy", "More surveillance cameras could lead to less privacy"],
        feedback: fb("more A could mean less B.", "More surveillance cameras could mean less privacy.", "could = 가능성.", "More cars mean more pollution.", "차가 많아지면 오염도 늘어난다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Future perfect", titleKo: "미래완료",
    objective: "will have + p.p.와 by / by the time으로 미래의 어느 시점까지 끝나 있을 일을 말하고, will have been -ing로 기간을 강조합니다.",
    grammarTopicId: "future-perfect",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:future-perfect"], prompt: "By 2030, the new airport ___.",
        options: [
          { text: "will open", why: "by + 시점에는 '이미 끝난 상태'의 미래완료가 자연스럽습니다." },
          { text: "will have opened", why: "정답." },
          { text: "has opened", why: "현재완료는 지금까지를 기준으로 합니다." },
        ],
        answer: 1,
        feedback: fb("by + 시점 + will have + p.p.", "By 2030, the new airport will have opened.", "그때까지 이미 완료.", "By then, I'll have graduated.", "그때쯤이면 졸업했을 거야."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:future-perfect"], sentence: "By the time you ___ (arrive), I'll have cooked dinner.",
        answers: ["arrive", "get here", "get home"], traps: { "will arrive": "by the time 절에서는 현재시제.", arrived: "미래의 일이므로 현재시제 arrive." },
        feedback: fb("by the time + 현재시제.", "By the time you arrive, I'll have cooked dinner.", "시간 부사절에 will ✗.", "By the time he wakes up, we'll have left.", "그가 일어날 때쯤이면 우리는 떠났을 것이다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:future-perfect"], sentence: "I'll have finished the report until Friday.",
        answers: ["I'll have finished the report by Friday", "I will have finished the report by Friday"],
        feedback: fb("마감 = by.", "I'll have finished the report by Friday.", "until = 계속.", "Send it by Monday.", "월요일까지 보내 줘."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:future-perfect"], prompt: "'Next June, I'll have been teaching for twenty years.' What does it emphasise?",
        options: [
          { text: "How long the teaching will have continued", why: "정답. 기간 강조." },
          { text: "That the speaker will stop teaching in June", why: "멈춘다는 뜻은 없습니다." },
          { text: "That the speaker started teaching in June", why: "시작 시점이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("will have been -ing = 기간 강조.", "Next June, I'll have been teaching for twenty years.", "for + 기간.", "By 5 p.m., we'll have been waiting for hours.", "5시쯤이면 몇 시간째 기다린 셈이 된다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:future-perfect"], instruction: "Rewrite using the future perfect and 'by 2035'.", source: "I will pay off my loan before 2035.",
        answers: ["I will have paid off my loan by 2035", "I'll have paid off my loan by 2035", "By 2035, I will have paid off my loan", "By 2035, I'll have paid off my loan", "I will have paid my loan off by 2035", "I'll have paid my loan off by 2035"],
        feedback: fb("by + 시점 + will have + p.p.", "I'll have paid off my loan by 2035.", "pay off = 다 갚다.", "We'll have finished by noon.", "정오까지는 끝냈을 것이다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:future-perfect"], ko: "지금쯤이면 가게들이 문을 닫았을 거야.",
        words: ["The", "shops", "will", "have", "closed", "by", "now"], answers: ["The shops will have closed by now"],
        feedback: fb("과거에 대한 추측 = will have + p.p. + by now.", "The shops will have closed by now.", "자신 있는 추측.", "She'll have seen your message by now.", "지금쯤 그녀는 네 메시지를 봤을 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:future-perfect"], source: "과정이 끝날 때쯤이면 너는 2,000개가 넘는 단어를 배웠을 거야.",
        answers: ["By the end of the course, you will have learned over 2,000 words", "By the end of the course, you'll have learned over 2,000 words", "By the end of the course, you will have learned more than 2,000 words", "By the end of the course, you'll have learned more than 2,000 words", "By the end of the course, you'll have learnt over 2,000 words", "By the end of the course, you will have learnt more than 2,000 words", "By the end of the course, you'll have learnt more than 2,000 words", "By the end of the course, you will have learnt over 2,000 words", "By the time the course ends, you'll have learned over 2,000 words", "By the time the course finishes, you'll have learned more than 2,000 words", "By the time the course ends, you will have learned more than 2,000 words", "By the end of the course, you'll have learned over two thousand words", "By the end of the course, you'll have learned more than two thousand words"],
        feedback: fb("by the end of + 명사.", "By the end of the course, you'll have learned over 2,000 words.", "learned / learnt 모두 가능.", "By then, you'll have improved a lot.", "그때쯤이면 많이 늘었을 거야."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: cities of 2050", titleKo: "읽기: 2050년의 도시",
    objective: "2050년 도시에 대한 글을 읽고, 실제 통계(유엔 추정치)와 전문가 예측을 구별하며, 미래진행형·미래완료가 예측에 어떻게 쓰이는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: CITIES, question: "According to the UN estimates, what share of the world's population is expected to live in cities by 2050?",
        options: [
          { text: "About 55%", why: "55%는 2018년 당시의 수치입니다." },
          { text: "Around 68%", why: "정답." },
          { text: "Almost 100%", why: "100%는 나오지 않습니다. by 2050 뒤의 around 68%가 답이고, 55%는 2018년 수치입니다." },
        ],
        answer: 1,
        feedback: fb("is expected to rise to = ~로 증가할 것으로 예상된다.", "by 2050 this figure is expected to rise to around 68%", "figure = 수치.", "The figure rose to 10%.", "그 수치는 10%로 올랐다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:future-perfect"], passage: CITIES, question: "'Cities will have become home to more than two-thirds of humanity.' This means that by 2050 ___.",
        options: [
          { text: "the change will already be complete", why: "정답. 미래완료 = 그때까지 완료." },
          { text: "the change will only be starting", why: "미래완료는 시작이 아니라 완료입니다." },
          { text: "the change happened in 2018", why: "2018년은 추정치를 발표한 해입니다." },
        ],
        answer: 0,
        feedback: fb("will have become = 그때까지 ~이 되어 있을 것.", "By the middle of the century, cities will have become home to …", "two-thirds = 3분의 2.", "By then, it will have become normal.", "그때쯤이면 그것은 평범한 일이 되어 있을 것이다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:future-continuous-predictions"], passage: CITIES, question: "How will people be travelling, according to many experts?",
        options: [
          { text: "Mostly in private petrol cars", why: "자가용은 줄어들 것으로 예측합니다." },
          { text: "By electric buses, trains, bicycles and maybe self-driving taxis", why: "정답." },
          { text: "Only on foot", why: "걷기만 한다는 말은 없습니다. will be travelling by 뒤에 교통수단이 나열됩니다." },
        ],
        answer: 1,
        feedback: fb("will be travelling = 그 시점의 일상.", "people will be travelling by electric buses, trains and bicycles", "may even be using = ~하고 있을지도.", "We'll be travelling by train.", "우리는 기차로 이동하고 있을 것이다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:surveillance", "vocab:privacy"], passage: CITIES, question: "What are critics worried about?",
        options: [
          { text: "That cities will become too quiet", why: "조용해진다는 걱정은 없습니다. Critics warn that 뒤의 감시와 사생활을 보세요." },
          { text: "More surveillance and less privacy, and pressure on housing, water and transport", why: "정답." },
          { text: "That there will be too many trees", why: "나무가 많아진다는 걱정은 없습니다. 비판자들은 감시, 사생활, 주택과 물을 걱정합니다." },
        ],
        answer: 1,
        feedback: fb("However, not everyone is optimistic. → 반대 관점.", "more sensors and cameras could mean more surveillance and less privacy", "put pressure on = ~에 부담을 주다.", "It puts pressure on the system.", "그것은 체계에 부담을 준다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:be-about-to-due-to"], passage: CITIES, question: "'Several of these rules are due to come into force over the next few years.' 'Are due to' means ___.",
        options: [
          { text: "are planned / scheduled to", why: "정답. 일정상 예정." },
          { text: "are caused by", why: "due to + 명사(원인)와 다른 용법입니다." },
          { text: "have already", why: "be due to는 예정을 나타냅니다. over the next few years도 아직 시행 전임을 보여 줍니다." },
        ],
        answer: 0,
        feedback: fb("be due to + 원형 = ~할 예정.", "are due to come into force", "come into force = (법이) 시행되다.", "The law is due to change in May.", "그 법은 5월에 바뀔 예정이다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:be-about-to-due-to"], source: "The cities of 2050 will be shaped by the decisions we are about to make today.",
        answers: ["2050년의 도시는 우리가 오늘 막 내리려는 결정들에 의해 만들어질 것이다", "2050년의 도시는 우리가 지금 내리려는 결정에 따라 모습이 정해질 것이다", "2050년의 도시들은 오늘 우리가 내리려고 하는 결정들에 의해 형성될 것이다", "2050년 도시의 모습은 우리가 오늘 곧 내릴 결정들에 달려 있을 것이다", "2050년의 도시는 우리가 이제 막 내릴 결정에 의해 만들어질 것이다", "2050년의 도시는 우리가 오늘 내리려는 결정들로 만들어질 것이다"],
        feedback: fb("be about to = 막 ~하려는.", "the decisions we are about to make", "be shaped by = ~에 의해 형성되다.", "We're about to decide.", "우리는 막 결정하려는 참이다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a futurist talk", titleKo: "듣기: 미래학자 강연",
    objective: "연습용 가상 강연에서 미래학자가 2045년을 예측하는 내용을 듣고, will be -ing(진행 중일 일)와 will have + p.p.(이미 끝났을 일)를 구별해 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:future-continuous-predictions"],
        audio: "Imagine it's the year 2045. You'll probably be wearing your computer rather than carrying it.",
        answers: ["Imagine it's the year 2045. You'll probably be wearing your computer rather than carrying it.", "Imagine it's the year 2045. You'll probably be wearing your computer rather than carrying it", "Imagine it is the year 2045. You will probably be wearing your computer rather than carrying it"],
        feedback: fb("You'll probably be wearing [유일프라버블리비웨어링].", "You'll probably be wearing your computer rather than carrying it.", "rather than = ~가 아니라.", "We'll be wearing smart glasses.", "우리는 스마트 안경을 쓰고 있을 것이다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:future-perfect", "vocab:automation"],
        audio: "By then, most routine office tasks will have been automated, so people will be spending more time on creative work.",
        options: ["She thinks people will spend more time on creative work.", "She thinks office work will disappear completely.", "She thinks computers will become less important."], answers: ["She thinks people will spend more time on creative work."],
        feedback: fb("will have been automated (완료 수동) + will be spending.", "most routine office tasks will have been automated", "routine = 반복적인.", "The process will have been automated.", "그 과정은 자동화되어 있을 것이다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:emerge"],
        audio: "I'm not saying that every job will disappear. New types of work will emerge, just as they always have.",
        options: ["New kinds of jobs will appear.", "Every job will disappear.", "Nobody will need to work."], answers: ["New kinds of jobs will appear."],
        feedback: fb("emerge = 생겨나다.", "New types of work will emerge, just as they always have.", "just as = ~처럼.", "New problems will emerge.", "새로운 문제들이 생겨날 것이다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:future-perfect"],
        audio: "By the time today's children leave school, they'll have grown up with artificial intelligence.",
        answers: ["By the time today's children leave school, they'll have grown up with artificial intelligence.", "By the time today's children leave school they'll have grown up with artificial intelligence", "By the time today's children leave school, they will have grown up with artificial intelligence"],
        feedback: fb("they'll have [데일러브] grown up.", "By the time today's children leave school, they'll have grown up with AI.", "by the time + 현재시제.", "By then, they'll have grown up.", "그때쯤이면 그들은 다 자랐을 것이다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:be-about-to-due-to", "vocab:privacy"],
        audio: "But we're about to make some very important choices about privacy, and we need to get them right.",
        options: ["Important decisions about privacy will be made very soon.", "Privacy decisions were made a long time ago.", "Privacy is not important."], answers: ["Important decisions about privacy will be made very soon."],
        feedback: fb("be about to = 곧 ~하려 한다.", "we're about to make some very important choices about privacy", "get it right = 제대로 하다.", "We're about to start.", "곧 시작합니다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:future-perfect", "grammar:future-continuous-predictions"],
        target: "Host: Before we finish – what's one thing you think will have changed by 2045, and what will people be doing differently?", promptKo: "미래완료(will have + p.p.) 한 번과 미래진행형(will be + -ing) 한 번을 넣어 예측을 말하세요.",
        requirements: [
          { pattern: FP, label: "미래완료" },
          { pattern: FC, label: "미래진행형" },
        ],
        feedback: fb("will have + p.p. + will be -ing.", "By 2045, most cars will have become electric, so people will be breathing much cleaner air in cities.", "완료된 변화 + 진행 중인 모습.", "By then, we'll have moved, and we'll be living by the sea.", "그때쯤이면 이사해서 바닷가에 살고 있을 것이다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a forecast report", titleKo: "쓰기: 미래 예측 보고서",
    objective: "제목 → 현재 상황 → 예측(미래진행형·미래완료) → 위험 요소 → 결론 순서로, 확신의 정도를 조절하며 짧은 예측 보고서를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "vocab:forecast"], prompt: "Which sentence is best for a FORECAST REPORT?",
        options: [
          { text: "Robots will definitely take every job by 2030.", why: "근거 없이 단정합니다." },
          { text: "By 2040, many routine tasks are likely to have been automated.", why: "정답. 확신 정도를 조절한 객관적 예측." },
          { text: "I think robots are scary.", why: "보고서에서는 개인 감정을 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("보고서 = 근거 + 조심스러운 예측.", "By 2040, many routine tasks are likely to have been automated.", "is likely to / is expected to.", "Prices are expected to rise.", "가격이 오를 것으로 예상된다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:future-perfect"], sentence: "By the time the report will be published, the situation will have changed.",
        answers: ["By the time the report is published, the situation will have changed", "By the time the report is published the situation will have changed"],
        feedback: fb("by the time + 현재시제.", "By the time the report is published, the situation will have changed.", "시간 부사절에 will ✗.", "By the time we meet, I'll have decided.", "만날 때쯤이면 결정했을 것이다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:future-continuous-predictions", "grammar:future-perfect", "grammar:be-about-to-due-to"],
        prompt: "Write a short forecast report: 'How will transport, work or education change by 2040?' (9–11 sentences).",
        promptKo: "'2040년까지 교통, 일, 교육 중 하나가 어떻게 바뀔까?'에 대한 짧은 예측 보고서를 9~11문장으로 쓰세요. 첫 줄은 제목, 미래진행형(will be -ing) 한 번, 미래완료(will have + p.p.) 한 번, be due to / be about to 한 번, 확신 정도 표현(likely / probably / expected / predict) 한 번을 넣으세요. 확인할 수 없는 통계는 만들지 마세요.",
        minWords: 110,
        requirements: [
          { pattern: FC, label: "미래진행형" },
          { pattern: FP, label: "미래완료" },
          { pattern: "\\b(due to|about to|on the verge of)\\b", label: "be due to / be about to" },
          { pattern: "\\b(likely|probably|expected|predict|forecast|unlikely)\\b", label: "확신 정도 표현" },
        ],
        sample: "Education in 2040: A Forecast\nToday, most students still learn in classrooms with one teacher and around thirty classmates. However, this model is likely to change a great deal over the next twenty years.\nFirst, many experts predict that by 2040, artificial intelligence will have become a normal part of every classroom. Students will probably be using AI tutors that adapt to their level and give instant feedback. As a result, teachers will be spending less time marking and more time helping students one by one.\nSecond, several countries are due to introduce new digital textbooks in the next few years, so paper books may slowly disappear from schools.\nThere are some risks, however. The digital divide could grow if poorer families cannot afford the technology. Furthermore, students' privacy will need to be protected.\nIn conclusion, education in 2040 will probably be more personal and more digital, but schools must make sure that every student benefits.",
        feedback: fb("제목 → 현재 → 예측 → 위험 → 결론.", "… by 2040, AI will have become … Students will probably be using … are due to …", "확인할 수 없는 숫자는 쓰지 않기.", "In conclusion, the future looks bright.", "결론적으로 미래는 밝아 보인다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "be about to, be due to", titleKo: "가까운 미래와 예정",
    objective: "be about to(막 ~하려는), be due to(일정상 예정), be on the verge of(직전), be to(공식 계획)를 구별해 정확히 씁니다.",
    grammarTopicId: "be-about-to-due-to",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:be-about-to-due-to"], prompt: "Quick, sit down! The film ___.",
        options: [
          { text: "is about to start", why: "정답. 몇 초·몇 분 뒤." },
          { text: "is due starting", why: "be due to + 원형." },
          { text: "is about starting", why: "about to + 원형." },
        ],
        answer: 0,
        feedback: fb("be about to + 원형 = 막 ~하려는.", "The film is about to start.", "시간 표현과 함께 쓰지 않음.", "I'm about to leave.", "나 막 나가려던 참이야."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:be-about-to-due-to"], sentence: "The next train is ___ to arrive at 10:45.",
        answers: ["due", "scheduled", "expected"], traps: { about: "시간표상 예정 + 시각 → due to.", going: "시간표 안내에는 due to." },
        feedback: fb("be due to + 원형 = 일정상 예정.", "The next train is due to arrive at 10:45.", "be due + 시간도 가능.", "My essay is due on Friday.", "에세이 마감은 금요일이다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:be-about-to-due-to"], sentence: "She was on the point to give up when she got the job offer.",
        answers: ["She was on the point of giving up when she got the job offer", "She was about to give up when she got the job offer", "She was on the verge of giving up when she got the job offer"],
        feedback: fb("on the point of + -ing.", "She was on the point of giving up …", "to + 원형 ✗.", "He was on the verge of tears.", "그는 울기 직전이었다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:be-about-to-due-to"], prompt: "Headline: 'PRESIDENT TO VISIT KOREA'. What does it mean?",
        options: [
          { text: "The president visited Korea.", why: "신문 제목의 to + 동사는 앞으로의 일입니다. 이미 방문했다면 현재형 VISITS를 씁니다." },
          { text: "The president is officially planning to visit Korea.", why: "정답. be to = 공식 계획." },
          { text: "The president wants to visit Korea but can't.", why: "제목의 to는 want to가 아니라 is to(~할 예정이다)를 줄인 것입니다." },
        ],
        answer: 1,
        feedback: fb("헤드라인 to = is to (공식 계획).", "The president is to visit Korea.", "뉴스·공지문.", "Two hundred jobs are to be cut.", "200개의 일자리가 감축될 예정이다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:be-about-to-due-to"], instruction: "Rewrite using 'was about to'.", source: "I was going to call you, but then you rang me.",
        answers: ["I was about to call you when you rang me", "I was about to call you, but then you rang me", "I was about to call you when you rang", "I was just about to call you when you rang me", "I was just about to call you when you rang", "I was about to call you but then you rang me"],
        feedback: fb("was about to = 막 ~하려던 참이었다.", "I was about to call you when you rang.", "그 순간 다른 일이 끼어듦.", "I was about to leave when it started to rain.", "막 나가려는데 비가 오기 시작했다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:be-about-to-due-to"], ko: "많은 종이 멸종 직전에 있다.",
        words: ["Many", "species", "are", "on", "the", "verge", "of", "extinction"], answers: ["Many species are on the verge of extinction"],
        feedback: fb("on the verge of + 명사.", "Many species are on the verge of extinction.", "극적인 직전 상황.", "The company is on the verge of collapse.", "그 회사는 붕괴 직전이다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:be-about-to-due-to"], source: "새 경기장은 내년 봄에 개장할 예정이다.",
        answers: ["The new stadium is due to open next spring", "The new stadium is scheduled to open next spring", "The new stadium is expected to open next spring", "The new stadium is going to open next spring", "The new stadium is set to open next spring", "The new stadium is due to open in the spring next year", "The new stadium will open next spring", "The new stadium is planned to open next spring"],
        feedback: fb("be due to + 원형.", "The new stadium is due to open next spring.", "일정상 예정.", "The bridge is due to reopen in May.", "그 다리는 5월에 재개통될 예정이다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 5 exam", titleKo: "5단원 시험",
    objective: "B2 5단원의 미래 추세·기술 어휘, 미래진행형, 미래완료, be about to / be due to, will have 축약, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:future-perfect"], sentence: "By 2050, many glaciers will have ___ (disappear).",
        answers: ["disappeared", "melted"], traps: { disappear: "will have + 과거분사.", disappearing: "will have + 과거분사." },
        feedback: fb("will have + p.p.", "By 2050, many glaciers will have disappeared.", "by + 시점.", "By then, it will have melted.", "그때쯤이면 녹았을 것이다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:future-continuous-predictions"], prompt: "It's 3 a.m. in London, so my brother ___ now.",
        options: [
          { text: "will be sleeping", why: "정답. 지금 하고 있을 일 추측." },
          { text: "will have slept", why: "완료가 아니라 진행 중입니다." },
          { text: "is about to sleeping", why: "about to + 원형." },
        ],
        answer: 0,
        feedback: fb("현재 추측 = will be -ing.", "My brother will be sleeping now.", "지금쯤 ~하고 있을 거야.", "They'll be having lunch.", "그들은 점심을 먹고 있을 거야."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:be-about-to-due-to"], sentence: "The shop is about to close next month.",
        answers: ["The shop is going to close next month", "The shop is due to close next month", "The shop will close next month", "The shop is closing next month"],
        feedback: fb("about to + 시간 표현 ✗.", "The shop is due to close next month.", "about to = 아주 곧.", "The shop is about to close.", "가게가 곧 문을 닫는다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:privacy"], sentence: "Posting someone's address online is an invasion of ___.",
        answers: ["privacy"], traps: { private: "명사가 필요합니다.", surveillance: "invasion of privacy = 사생활 침해." },
        feedback: fb("invasion of privacy.", "It's an invasion of privacy.", "private(형) / privacy(명).", "Respect people's privacy.", "사람들의 사생활을 존중하세요."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:future-perfect"], prompt: "Choose the correct sentence.",
        options: [
          { text: "By the time you will read this, I'll have left.", why: "by the time 절에는 현재시제." },
          { text: "By the time you read this, I'll have left.", why: "정답." },
          { text: "By the time you read this, I left.", why: "미래의 한 시점까지 끝나 있을 일이므로 주절은 과거형이 아니라 will have + p.p.입니다." },
        ],
        answer: 1,
        feedback: fb("by the time + 현재, 주절 will have + p.p.", "By the time you read this, I'll have left.", "편지·메모의 단골 표현.", "By the time you wake up, I'll have gone.", "네가 일어날 때쯤이면 나는 가고 없을 거야."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:future-perfect"], instruction: "Rewrite using the future perfect continuous.", source: "I started working here in 2016. In 2026 that will be ten years.",
        answers: ["In 2026, I will have been working here for ten years", "In 2026, I'll have been working here for ten years", "By 2026, I will have been working here for ten years", "By 2026, I'll have been working here for ten years", "In 2026 I'll have been working here for ten years", "I'll have been working here for ten years in 2026", "I will have been working here for ten years by 2026"],
        feedback: fb("will have been -ing + for + 기간.", "In 2026, I'll have been working here for ten years.", "기간 강조.", "We'll have been waiting for an hour.", "한 시간째 기다린 셈이 될 것이다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:will-have-contraction"],
        audio: "Don't worry. They'll have fixed it by tomorrow.", options: ["Don't worry. They'll have fixed it by tomorrow.", "Don't worry. They love fixing it tomorrow."], answers: ["Don't worry. They'll have fixed it by tomorrow."],
        feedback: fb("they'll have [데일러브].", "they'll have FIXED it by toMORrow", "약형 have /əv/.", "We'll have finished by then.", "그때까지 끝냈을 거야."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CITIES, question: "What do architects predict about rooftops?",
        options: [
          { text: "Many will have been turned into gardens or covered with solar panels.", why: "정답." },
          { text: "They will all be used as car parks.", why: "주차장은 나오지 않습니다. many rooftops 뒤의 gardens와 solar panels를 보세요." },
          { text: "They will be removed from buildings.", why: "옥상을 없앤다는 말은 없습니다. turned into gardens는 정원으로 바뀐다는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("will have been turned into = ~로 바뀌어 있을 것 (완료 수동).", "many rooftops will have been turned into gardens", "turn A into B.", "The factory has been turned into a museum.", "그 공장은 박물관으로 바뀌었다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:will-have-contraction", "speaking"],
        target: "By this time next year, I'll have passed my driving test.",
        feedback: fb("I'll have [아일러브] PASSED.", "by this TIME next YEAR ↗ | I'll have PASSED my DRIVing TEST ↘", "약형 + 강세.", "I'll have moved by then.", "그때쯤이면 이사했을 거야."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:future-continuous-predictions", "vocab:automation"], source: "20년 후에는 로봇이 많은 일을 하고 있을 것이다.",
        answers: ["In twenty years, robots will be doing many jobs", "In 20 years, robots will be doing many jobs", "In twenty years, robots will be doing a lot of jobs", "In 20 years, robots will be doing a lot of jobs", "In twenty years, robots will be doing a lot of work", "In 20 years, robots will be doing a lot of work", "In twenty years' time, robots will be doing many jobs", "In 20 years' time, robots will be doing many jobs", "Twenty years from now, robots will be doing many jobs", "In twenty years, robots will be doing many tasks", "In 20 years, robots will be doing many tasks", "Robots will be doing many jobs in twenty years", "Robots will be doing many jobs in 20 years"],
        feedback: fb("in + 기간 + will be -ing.", "In twenty years, robots will be doing many jobs.", "그 시점의 장면.", "In ten years, we'll be living abroad.", "10년 후에 우리는 해외에 살고 있을 것이다."),
      },
    ],
  },
];
