import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u2";

const ENERGY =
  "Small changes, big savings\nMost families waste energy without noticing it. A TV on standby, a phone charger left in the wall and a fridge door that doesn't close properly all use electricity. Experts say that if every home in Korea turns off devices at the wall, the country will save as much energy as a small power station produces.\nHeating and cooling are the biggest costs. If you set your air conditioner just one degree higher in summer, your bill will drop by about seven percent. In winter, wearing a sweater at home is cheaper than turning up the heating. Closing curtains at night may also keep a room up to two degrees warmer.\nLight bulbs matter too. LED bulbs cost more at first, but they last up to 25 times longer than old bulbs and use about 80 percent less energy. As soon as an old bulb breaks, replace it with an LED.\nOf course, saving energy isn't only about money. Most electricity still comes from coal and gas, which cause climate change. If we use less energy, we'll protect the environment as well as our wallets. The changes are small, but together they might make a big difference.";

export const b1Unit2: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Environment", titleKo: "환경 어휘",
    objective: "환경 문제를 말하는 단어(environment, recycle, waste, plastic, climate, protect)를 자연스러운 연어와 함께 익힙니다.",
    vocabIds: ["environment", "recycle", "waste", "plastic", "climate", "protect"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:plastic"], prompt: "How do you say '비닐봉지' in English?",
        options: [
          { text: "vinyl bag", why: "한국어 '비닐'에서 온 콩글리시입니다. 영어의 vinyl은 음반이나 바닥재 소재를 떠올리게 합니다." },
          { text: "plastic bag", why: "정답." },
          { text: "plastic back", why: "bag의 철자가 틀렸습니다." },
        ],
        answer: 1,
        feedback: fb("비닐봉지 = plastic bag.", "plastic bag, single-use plastic", "'비닐'은 영어로 대부분 plastic입니다.", "Do you need a plastic bag?", "비닐봉지 필요하세요?"),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:waste"], sentence: "Don't leave the water running. It's a ___ of water.",
        answers: ["waste"], traps: { waist: "waist는 허리입니다. 발음은 같지만 철자가 다릅니다.", wasted: "a 뒤에는 명사 waste가 필요합니다." },
        feedback: fb("a waste of + 명사 = ~의 낭비.", "a waste of water / time / money", "waste ↔ waist 철자 주의.", "That meeting was a waste of time.", "그 회의는 시간 낭비였어."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:protect"], sentence: "Sunscreen ___ your skin from the sun.",
        answers: ["protects"], traps: { protect: "주어 Sunscreen은 3인칭 단수입니다.", saves: "from과 어울리는 동사는 protect입니다." },
        feedback: fb("protect A from B = B로부터 A를 보호하다.", "protect your skin from the sun", "of가 아니라 from.", "Trees protect the soil from wind.", "나무는 바람으로부터 흙을 보호한다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:climate"], sentence: "The climate is nice today, so let's go out.",
        answers: ["The weather is nice today, so let's go out", "The weather is nice today so let's go out"],
        feedback: fb("오늘 하루의 날씨는 weather, 장기 기후는 climate.", "The weather is nice today.", "Korea has a four-season climate.", "The climate is changing.", "기후가 변하고 있다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:recycle"], prompt: "Which of these can you usually NOT recycle?",
        options: [
          { text: "Glass bottles", why: "유리병은 재활용할 수 있습니다." },
          { text: "Used tissues", why: "정답. 사용한 휴지는 일반 쓰레기입니다." },
          { text: "Aluminum cans", why: "캔은 재활용할 수 있습니다." },
        ],
        answer: 1,
        feedback: fb("recycle = 재활용하다, recycling bin = 재활용 통.", "You can recycle glass and cans.", "throw away = 버리다.", "Put the cans in the recycling bin.", "캔은 재활용 통에 넣어."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:environment"], ko: "우리는 모두 환경을 보호하는 데 도움을 줄 수 있다.",
        words: ["We", "can", "all", "help", "protect", "the", "environment"], answers: ["We can all help protect the environment", "We can all help to protect the environment"],
        feedback: fb("help + (to) 동사원형.", "help protect the environment", "the environment (the 필요).", "Everyone can help reduce waste.", "누구나 쓰레기를 줄이는 데 도움을 줄 수 있다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:plastic", "vocab:environment"], source: "플라스틱은 환경에 해롭다.",
        answers: ["Plastic is bad for the environment", "Plastic is harmful to the environment", "Plastic harms the environment", "Plastic is bad for the environment.", "Plastic damages the environment"],
        feedback: fb("be bad for / be harmful to + 대상.", "Plastic is bad for the environment.", "물질 plastic은 셀 수 없는 명사.", "Sugar is bad for your teeth.", "설탕은 치아에 나쁘다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "First conditional", titleKo: "1차 조건문",
    objective: "If + 현재시제, will + 동사원형으로 현실적인 미래 상황과 결과, 약속, 경고를 말합니다.",
    grammarTopicId: "first-conditional",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:first-conditional"], sentence: "If it ___ tomorrow, we'll cancel the picnic.",
        answers: ["rains"], traps: { "will rain": "if절에는 will을 쓰지 않습니다.", rain: "주어 it은 3인칭 단수입니다." },
        feedback: fb("if절은 현재시제, 주절은 will.", "If it rains, we'll …", "미래라도 if절은 현재.", "If it snows, we'll build a snowman.", "눈이 오면 눈사람 만들자."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:first-conditional"], prompt: "Choose the correct sentence.",
        options: [
          { text: "If you will help me, I finish faster.", why: "will의 위치가 반대입니다." },
          { text: "If you help me, I'll finish faster.", why: "정답." },
          { text: "If you helped me, I'll finish faster.", why: "1차 조건문의 if절은 현재시제입니다." },
        ],
        answer: 1,
        feedback: fb("If + 현재, will + 동사원형.", "If you help me, I'll finish faster.", "약속이나 협상에 자주 씁니다.", "If you finish early, I'll take you out.", "일찍 끝내면 데리고 나갈게."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:first-conditional"], sentence: "If we don't leave now, we miss the train.",
        answers: ["If we don't leave now, we'll miss the train", "If we don't leave now, we will miss the train", "If we don't leave now we'll miss the train"],
        feedback: fb("특정한 미래 결과에는 will.", "…, we'll miss the train.", "현재 + 현재는 '항상 그렇다'는 제로 조건문입니다.", "If you don't hurry, you'll be late.", "서두르지 않으면 늦을 거야."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:first-conditional"], prompt: "'If you touch that, you'll get burned.' What is the speaker doing?",
        options: [
          { text: "Making a promise", why: "좋은 결과가 아니라 위험을 말합니다." },
          { text: "Giving a warning", why: "정답." },
          { text: "Describing a past event", why: "If you …, you'll은 앞으로 생길 결과를 말합니다. 과거의 일을 묘사하는 문장이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("1차 조건문은 경고에 자주 씁니다.", "If you …, you'll get hurt.", "약속: If you help, I'll pay.", "If you're late again, you'll lose your job.", "또 늦으면 해고될 거야."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:first-conditional"], instruction: "Put the if-clause at the end.", source: "If you study every day, you'll pass the test.",
        answers: ["You'll pass the test if you study every day", "You will pass the test if you study every day"],
        feedback: fb("if절이 뒤에 오면 쉼표가 없습니다.", "You'll pass the test if you study every day.", "의미는 같습니다.", "We'll go out if it stops raining.", "비가 그치면 나갈 거야."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:first-conditional"], ko: "재활용을 더 하면 쓰레기가 줄 것이다.",
        words: ["If", "we", "recycle", "more,", "we'll", "reduce", "waste"], answers: ["If we recycle more, we'll reduce waste", "If we recycle more we'll reduce waste"],
        feedback: fb("If + 현재, we'll + 동사원형.", "If we recycle more, we'll reduce waste.", "환경 토론에서 자주 쓰는 구조입니다.", "If we plant trees, the air will be cleaner.", "나무를 심으면 공기가 깨끗해질 것이다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:first-conditional"], source: "도와주면 저녁 살게.",
        answers: ["If you help me, I'll buy you dinner", "If you help me, I will buy you dinner", "I'll buy you dinner if you help me", "If you help me, I'll treat you to dinner", "If you help me, I'll buy dinner", "If you help me I'll buy you dinner"],
        feedback: fb("약속 = If you …, I'll …", "If you help me, I'll buy you dinner.", "buy + 사람 + 물건.", "If you come, I'll cook.", "네가 오면 내가 요리할게."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: will contractions", titleKo: "발음: will 축약형",
    objective: "I'll, it'll, we'll, won't를 자연스럽게 축약해 말하고, won't와 want를 소리로 구별합니다.",
    pronunciationId: "will-contractions",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:will-contractions"], prompt: "Which word sounds the same as 'I'll'?",
        options: [
          { text: "ill", why: "ill은 /ɪl/로 모음이 다릅니다." },
          { text: "aisle", why: "정답. aisle(통로)과 I'll은 /aɪl/로 발음이 같습니다." },
          { text: "all", why: "all은 /ɔːl/입니다." },
        ],
        answer: 1,
        feedback: fb("I'll = /aɪl/ [아일].", "I'll = aisle = isle", "축약하면 한 음절입니다.", "I'll be there.", "거기 갈게."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:will-contractions"], prompt: "How is 'won't' different from 'want'?",
        options: [
          { text: "won't has a round /oʊ/ sound; want has an open /ɑː/ sound.", why: "정답." },
          { text: "They sound exactly the same.", why: "won't는 입술이 둥글게 모이는 /oʊ/, want는 입이 열리는 모음이라 소리가 다릅니다." },
          { text: "won't has no /t/.", why: "won't도 /t/로 끝납니다." },
        ],
        answer: 0,
        feedback: fb("won't [워운트] /oʊ/ vs want [완트] /ɑː/.", "I won't go. ≠ I want to go.", "입술을 둥글게 하면 won't.", "I won't tell anyone.", "아무한테도 말 안 할게."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:will-contractions", "listening"],
        audio: "Don't worry. It'll be fine.",
        answers: ["Don't worry. It'll be fine.", "Don't worry. It'll be fine", "Don't worry It'll be fine", "Don't worry. It will be fine"],
        feedback: fb("it'll [이를]: t가 [ㄹ]처럼 들립니다.", "It'll be FINE.", "위로할 때 자주 쓰는 표현.", "It'll be OK.", "괜찮을 거야."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:will-contractions", "listening"],
        audio: "I won't go to the party.", options: ["I won't go to the party.", "I want to go to the party."], answers: ["I won't go to the party."],
        feedback: fb("둥근 /oʊ/ = won't, 열린 /ɑː/ + to = want to.", "I WON'T go.", "뜻이 정반대이니 주의하세요.", "I want to go, but I won't.", "가고 싶지만 안 갈 거야."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:will-contractions", "speaking"],
        target: "If you help me, I'll buy you lunch.",
        feedback: fb("I'll은 [아일]로 짧게, HELP과 LUNCH에 강세.", "If you HELP me ↗ | I'll BUY you LUNCH ↘", "I will로 끊어 말하지 마세요.", "I'll call you tonight.", "오늘 밤 전화할게."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:will-contractions", "speaking"],
        target: "We'll be late if we don't leave now.",
        feedback: fb("we'll [위을], don't의 t는 거의 들리지 않습니다.", "we'll be LATE if we DON'T LEAVE NOW", "don't_leave → [돈리브].", "We'll miss it if we don't hurry.", "서두르지 않으면 놓칠 거야."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Make promises and warnings", titleKo: "말하기: 약속과 경고",
    objective: "1차 조건문과 unless, will / won't로 상황에 맞는 약속, 경고, 협상을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:first-conditional"],
        target: "I promise I'll pay you back as soon as I get paid.",
        feedback: fb("약속: I promise I'll … / as soon as + 현재.", "I PROMise I'll PAY you BACK …", "as soon as I will get ✗.", "I'll call you as soon as I land.", "도착하자마자 전화할게."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:first-conditional"],
        target: "Can you lend me your car this weekend?", promptKo: "조건을 걸어 대답하세요. 예: If you …, I'll … / Only if you …",
        requirements: [
          { pattern: "\\bif\\b|\\bunless\\b|\\bas long as\\b", label: "if / unless / as long as" },
          { pattern: "\\b(i'll|i will|you'll|you will|won't|can)\\b", label: "will / can 결과" },
        ],
        feedback: fb("조건 + 결과로 협상합니다.", "OK, if you fill it up, I'll lend it to you.", "as long as = ~하기만 하면.", "Sure, as long as you drive carefully.", "그래, 조심해서 운전하기만 하면."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:first-conditional"],
        target: "Your friend wants to go hiking in bad weather. Warn them.", promptKo: "위험을 경고하세요. If you …, you'll / you might … 또는 Unless …",
        requirements: [
          { pattern: "\\b(if|unless)\\b", label: "if / unless" },
          { pattern: "\\b(you'll|you will|you might|you may|it'll|it will|could)\\b", label: "결과 (will / might)" },
        ],
        feedback: fb("경고 = If you …, you'll / might …", "If you go now, you might get lost.", "확실하지 않은 결과는 might.", "If you go now, you'll get wet.", "지금 가면 젖을 거야."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:environment"],
        target: "What will happen if we don't reduce plastic?", promptKo: "환경에 대한 결과를 1차 조건문으로 예측하세요. will / might를 쓰세요.",
        requirements: [
          { pattern: "\\b(will|won't|might|may|could)\\b", label: "예측 (will / might)" },
          { pattern: "\\b(ocean|sea|animals?|fish|environment|pollution|planet|waste|beaches?)\\b", label: "환경 어휘" },
        ],
        feedback: fb("예측의 확신 정도를 will / might로 조절하세요.", "If we don't reduce plastic, more sea animals will die.", "If절은 현재시제.", "The oceans might be full of plastic.", "바다가 플라스틱으로 가득 찰지도 몰라."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:future-time-clauses"],
        target: "What will you do as soon as you get home today?", promptKo: "as soon as / when / before를 써서 오늘 집에 가서 할 일을 말하세요.",
        requirements: [
          { pattern: "\\b(as soon as|when|before|after)\\b", label: "시간 접속사" },
          { pattern: "\\b(i'll|i will|i'm going to|i am going to)\\b", label: "미래 표현" },
        ],
        feedback: fb("시간절은 현재시제, 주절은 will.", "As soon as I get home, I'll take a shower.", "as soon as I will get ✗.", "When I get home, I'll cook dinner.", "집에 가면 저녁을 만들 거야."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:first-conditional"],
        audio: "If you're late again, I won't wait for you.",
        answers: ["If you're late again, I won't wait for you", "If you're late again I won't wait for you", "If you are late again, I will not wait for you"],
        feedback: fb("won't [워운트]로 강하게: 경고.", "If you're LATE again ↗ | I WON'T WAIT for you ↘", "wait for + 사람.", "If you lie again, I won't trust you.", "또 거짓말하면 널 안 믿을 거야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Consequences", titleKo: "원인과 결과 어휘",
    objective: "원인과 결과를 설명하는 단어(cause, effect, affect, risk, prevent, result)를 정확한 구조로 씁니다.",
    vocabIds: ["cause", "effect", "affect", "risk", "prevent", "result"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:affect", "vocab:effect"], prompt: "Lack of sleep ___ your concentration.",
        options: [
          { text: "affects", why: "정답. affect는 동사입니다." },
          { text: "effects", why: "effect는 보통 명사입니다." },
          { text: "has effect", why: "has an effect on이 되어야 합니다." },
        ],
        answer: 0,
        feedback: fb("affect(동사) = have an effect on(명사구).", "It affects … / It has an effect on …", "affect on ✗.", "Stress affects your health.", "스트레스는 건강에 영향을 준다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:effect"], sentence: "Social media has a big ___ on young people.",
        answers: ["effect", "impact", "influence"], traps: { affect: "a big 뒤에는 명사 effect가 필요합니다.", result: "have an effect on이 정해진 표현입니다." },
        feedback: fb("have an effect on + 대상.", "have a big effect on …", "a positive / negative effect.", "Music has a calming effect.", "음악은 진정 효과가 있다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:prevent"], sentence: "The new law prevents people to smoke in parks.",
        answers: ["The new law prevents people from smoking in parks", "The new law stops people from smoking in parks"],
        feedback: fb("prevent A from -ing.", "prevent people from smoking", "to부정사가 아닙니다.", "The rain prevented us from going out.", "비 때문에 우리는 나가지 못했다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:cause"], sentence: "What was the main ___ of the accident?",
        answers: ["cause", "reason"], traps: { because: "the main 뒤에는 명사가 필요합니다.", effect: "사고가 일어난 '원인'을 묻고 있습니다." },
        feedback: fb("the cause of + 사건 = ~의 원인.", "the main cause of …", "동사로도 쓰임: cause problems.", "Speeding causes many accidents.", "과속은 많은 사고를 일으킨다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:risk"], prompt: "Many species are ___ risk because of climate change.",
        options: [
          { text: "in", why: "'위험에 처한'은 at risk입니다." },
          { text: "at", why: "정답." },
          { text: "on", why: "at risk가 정해진 표현입니다." },
        ],
        answer: 1,
        feedback: fb("be at risk = 위험에 처해 있다.", "at risk", "take a risk = 위험을 감수하다.", "Children are at risk on busy roads.", "번잡한 도로에서 아이들은 위험하다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:result"], ko: "그 결과, 공기가 훨씬 깨끗해졌다.",
        words: ["As", "a", "result,", "the", "air", "became", "much", "cleaner"], answers: ["As a result, the air became much cleaner", "As a result the air became much cleaner"],
        feedback: fb("As a result, + 결과 문장.", "As a result, …", "so보다 격식 있는 결과 연결어.", "As a result, prices went up.", "그 결과 가격이 올랐다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:cause", "vocab:affect"], source: "대기 오염은 건강 문제를 일으키고 아이들에게 영향을 준다.",
        answers: ["Air pollution causes health problems and affects children", "Air pollution causes health problems and it affects children", "Air pollution causes health problems and has an effect on children", "Air pollution causes health problems and affects kids"],
        feedback: fb("cause + 결과 / affect + 대상.", "causes health problems and affects children", "affect 뒤에 on ✗.", "Noise causes stress and affects sleep.", "소음은 스트레스를 일으키고 수면에 영향을 준다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Future time clauses", titleKo: "미래 시간절",
    objective: "when, as soon as, before, after, until 뒤에는 미래의 일이라도 현재시제를 쓰고, 주절에서 will로 미래를 표현합니다.",
    grammarTopicId: "future-time-clauses",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:future-time-clauses"], sentence: "I'll text you as soon as I ___ at the airport.",
        answers: ["arrive", "get", "land"], traps: { "will arrive": "as soon as 뒤에는 현재시제입니다.", arrived: "미래의 일이므로 현재시제를 씁니다." },
        feedback: fb("시간절 = 현재시제.", "as soon as I arrive", "미래는 주절의 I'll이 표현합니다.", "Call me when you get there.", "도착하면 전화해."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:future-time-clauses"], prompt: "Choose the correct sentence.",
        options: [
          { text: "We'll wait until the rain will stop.", why: "until 뒤에는 현재시제입니다." },
          { text: "We'll wait until the rain stops.", why: "정답." },
          { text: "We wait until the rain will stop.", why: "will의 위치가 반대입니다." },
        ],
        answer: 1,
        feedback: fb("until + 현재시제, 주절 + will.", "We'll wait until the rain stops.", "until 뒤 부정문 ✗.", "Stay here until I come back.", "내가 돌아올 때까지 여기 있어."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:future-time-clauses"], sentence: "Before you will leave, please turn off the lights.",
        answers: ["Before you leave, please turn off the lights", "Before you leave, please turn the lights off", "Please turn off the lights before you leave"],
        feedback: fb("before 뒤에도 현재시제.", "Before you leave, …", "명령문 + before + 현재.", "Wash your hands before you eat.", "먹기 전에 손 씻어."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:future-time-clauses"], prompt: "'I won't go to bed ___ I finish this report.' (= I'll keep working until it's done.)",
        options: [
          { text: "until", why: "정답. ~할 때까지 ~하지 않다." },
          { text: "as soon as", why: "as soon as는 '~하자마자'입니다. 끝낼 때까지 계속 안 잔다는 뜻이므로 until이 필요합니다." },
          { text: "if", why: "보고서는 반드시 끝낼 예정입니다." },
        ],
        answer: 0,
        feedback: fb("not … until = ~할 때까지 ~하지 않다.", "I won't go to bed until I finish.", "until 뒤는 긍정문.", "I won't eat until you arrive.", "네가 올 때까지 안 먹을게."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:future-time-clauses"], sentence: "Wait here until I don't come back.",
        answers: ["Wait here until I come back", "Wait here until I get back"],
        feedback: fb("until 뒤에는 긍정문.", "until I come back", "한국어 '올 때까지'에 부정이 없습니다.", "Don't move until I say so.", "내가 말할 때까지 움직이지 마."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:future-time-clauses"], instruction: "Join with 'as soon as'.", source: "I'll get home. Then I'll call you immediately.",
        answers: ["I'll call you as soon as I get home", "As soon as I get home, I'll call you", "I will call you as soon as I get home", "As soon as I get home, I will call you"],
        feedback: fb("as soon as + 현재, I'll …", "As soon as I get home, I'll call you.", "immediately의 뜻이 as soon as에 들어 있습니다.", "I'll reply as soon as I can.", "가능한 한 빨리 답장할게."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:future-time-clauses"], source: "회의가 끝나면 점심 먹자.",
        answers: ["When the meeting finishes, let's have lunch", "When the meeting ends, let's have lunch", "Let's have lunch when the meeting finishes", "Let's have lunch when the meeting ends", "When the meeting is over, let's have lunch", "After the meeting finishes, let's have lunch", "Let's have lunch after the meeting ends", "When the meeting finishes, let's eat lunch"],
        feedback: fb("확실한 일 = when + 현재.", "When the meeting finishes, …", "will finish ✗.", "When class ends, let's go.", "수업 끝나면 가자."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: saving energy", titleKo: "읽기: 에너지 절약",
    objective: "가정의 에너지 절약 방법에 관한 기사를 읽고 수치, 조건과 결과, 글쓴이의 핵심 주장을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:first-conditional"], passage: ENERGY, question: "What will happen if every home turns off devices at the wall?",
        options: [
          { text: "Electricity prices will double.", why: "전기 요금이 두 배가 된다는 말은 없습니다. 작은 발전소만큼의 에너지를 아낀다고 했습니다." },
          { text: "Korea will save as much energy as a small power station produces.", why: "정답." },
          { text: "TVs will break more often.", why: "TV는 대기 전력의 예로만 나옵니다. 고장 난다는 말은 없습니다." },
        ],
        answer: 1,
        feedback: fb("1차 조건문으로 예측을 전달합니다.", "if every home turns off …, the country will save …", "as much … as = ~만큼 많은.", "If we all help, we'll finish early.", "다 같이 도우면 일찍 끝날 거야."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: ENERGY, question: "According to the article, what are the biggest costs?",
        options: [
          { text: "Lights and TVs", why: "작은 비용으로 소개됩니다." },
          { text: "Heating and cooling", why: "정답: 'Heating and cooling are the biggest costs.'" },
          { text: "Phone chargers", why: "충전기는 낭비의 작은 예입니다. the biggest costs의 주어는 Heating and cooling입니다." },
        ],
        answer: 1,
        feedback: fb("문단의 첫 문장이 주제문입니다.", "Heating and cooling are the biggest costs.", "주제문을 먼저 찾으세요.", "Rent is my biggest cost.", "월세가 내 가장 큰 지출이야."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:first-conditional"], passage: ENERGY, question: "How much can you save by setting the air conditioner one degree higher?",
        options: [
          { text: "About 1 percent", why: "숫자를 다시 확인하세요." },
          { text: "About 7 percent", why: "정답: 'your bill will drop by about seven percent.'" },
          { text: "About 80 percent", why: "80퍼센트는 LED 전구의 절약량입니다." },
        ],
        answer: 1,
        feedback: fb("drop by + 수치 = ~만큼 줄다.", "drop by about seven percent", "수치 정보는 정확히 짝지으세요.", "Sales dropped by 10 percent.", "매출이 10퍼센트 줄었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:future-time-clauses"], passage: ENERGY, question: "What does the writer say to do with old light bulbs?",
        options: [
          { text: "Replace them with LEDs as soon as they break.", why: "정답: 'As soon as an old bulb breaks, replace it with an LED.'" },
          { text: "Throw them all away today.", why: "깨지면 바꾸라고 했습니다." },
          { text: "Keep using them forever.", why: "계속 쓰라는 것이 아니라 고장 나는 즉시(As soon as) LED로 바꾸라고 했습니다." },
        ],
        answer: 0,
        feedback: fb("As soon as + 현재, 명령문.", "As soon as an old bulb breaks, replace it.", "시간절 = 현재시제.", "As soon as you finish, let me know.", "끝나자마자 알려 줘."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:may-might"], passage: ENERGY, question: "How certain is the writer that small changes will make a big difference?",
        options: [
          { text: "Completely certain", why: "'might'를 썼습니다." },
          { text: "Hopeful but not completely certain", why: "정답: 'together they might make a big difference.'" },
          { text: "Sure that they won't help", why: "might make a big difference는 '큰 차이를 만들지도 모른다'는 조심스러운 기대입니다." },
        ],
        answer: 1,
        feedback: fb("might = 가능성 (확실하지 않음).", "they might make a big difference", "will과 might의 확신 정도를 구별하세요.", "It might help a lot.", "많은 도움이 될지도 몰라."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:first-conditional"], source: "If we use less energy, we'll protect the environment as well as our wallets.",
        answers: ["에너지를 덜 쓰면 우리 지갑뿐 아니라 환경도 보호할 것이다", "우리가 에너지를 덜 사용하면 지갑뿐만 아니라 환경도 보호하게 될 것이다", "에너지를 적게 쓰면 우리의 지갑과 함께 환경도 지킬 것이다", "우리가 에너지를 덜 쓰면 지갑은 물론 환경도 보호할 것이다", "에너지를 덜 쓰면 우리는 지갑뿐 아니라 환경도 지키게 될 거야"],
        feedback: fb("A as well as B = B뿐 아니라 A도.", "protect the environment as well as our wallets", "1차 조건문의 결과절.", "She speaks French as well as English.", "그녀는 영어뿐 아니라 프랑스어도 한다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: a campaign speech", titleKo: "듣기: 캠페인 연설",
    objective: "학생회 선거 후보의 환경 캠페인 연설을 듣고 공약, 조건과 결과, 설득 표현을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:environment"],
        audio: "If you vote for me, I'll make our school greener.",
        answers: ["If you vote for me, I'll make our school greener", "If you vote for me I'll make our school greener", "If you vote for me, I will make our school greener"],
        feedback: fb("선거 공약 = 1차 조건문 약속.", "If you vote for me, I'll …", "vote for + 사람.", "If you elect me, I'll listen to you.", "저를 뽑아 주시면 여러분 말을 듣겠습니다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:plastic"],
        audio: "First, we'll stop selling drinks in plastic bottles in the cafeteria.", options: ["The cafeteria will stop selling plastic bottles.", "The cafeteria will close.", "Drinks will be free."], answers: ["The cafeteria will stop selling plastic bottles."],
        feedback: fb("stop + -ing = ~하는 것을 그만두다.", "stop selling drinks in plastic bottles", "cafeteria = 구내식당.", "We'll stop using paper cups.", "종이컵 사용을 중단할 겁니다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:future-time-clauses"],
        audio: "As soon as the new term starts, every classroom will have a recycling bin.", options: ["Recycling bins will arrive at the start of the term.", "Recycling bins will arrive next year.", "Students must buy recycling bins."], answers: ["Recycling bins will arrive at the start of the term."],
        feedback: fb("As soon as + 현재, will.", "As soon as the new term starts, …", "term = 학기.", "As soon as school starts, we'll begin.", "학교가 시작되자마자 시작할 겁니다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:may-might"],
        audio: "It might not be easy, but it will be worth it.",
        answers: ["It might not be easy, but it will be worth it", "It might not be easy but it will be worth it", "It might not be easy, but it'll be worth it"],
        feedback: fb("might not(불확실) vs will(확신)을 대조합니다.", "It might not be easy, but it will be worth it.", "worth it = 그럴 가치가 있다.", "It's hard, but it's worth it.", "힘들지만 그럴 가치가 있어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:first-conditional"],
        audio: "Unless we act now, our school will keep wasting energy every day.", options: ["We need to act now.", "We should wait until next year.", "The school doesn't waste energy."], answers: ["We need to act now."],
        feedback: fb("Unless we act now = If we don't act now.", "Unless we act now, …", "unless 뒤는 긍정문.", "Unless we hurry, we'll miss it.", "서두르지 않으면 놓칠 거야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:first-conditional"],
        target: "If you ran for class president, what would you promise? Make two promises.", promptKo: "If you vote for me, I'll … 형식으로 공약 두 가지를 말하세요.",
        requirements: [
          { pattern: "\\b(if|as soon as|when)\\b", label: "if / as soon as" },
          { pattern: "\\b(i'll|i will|we'll|we will)\\b", label: "I'll / we'll" },
        ],
        feedback: fb("약속 = If …, I'll … / As soon as …, we'll …", "If you vote for me, I'll …", "두 가지 공약은 Also, … / Second, …로 연결.", "If you vote for me, I'll get more books for the library. Also, we'll have a movie night every month.", "저를 뽑아 주시면 도서관 책을 늘리겠습니다. 또 매달 영화의 밤을 열겠습니다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a persuasive poster", titleKo: "쓰기: 설득 포스터",
    objective: "환경 캠페인 포스터의 문구를 명령문, 1차 조건문, 수치, 행동 촉구 문장으로 짧고 강하게 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:first-conditional"], prompt: "Which is the most persuasive headline for a poster?",
        options: [
          { text: "Plastic exists in many places.", why: "사실일 뿐 행동을 촉구하지 않습니다." },
          { text: "Bring your own cup — if we all do it, we'll save 1 million cups a year!", why: "정답. 명령문 + 조건 + 구체적인 결과." },
          { text: "Maybe think about cups sometimes.", why: "너무 약하고 모호합니다." },
        ],
        answer: 1,
        feedback: fb("포스터 = 명령문 + 구체적인 결과.", "Do X — if we all do it, we'll …", "숫자는 설득력을 높입니다.", "Turn it off — save energy!", "끄세요, 에너지를 아끼세요!"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:first-conditional"], sentence: "If everyone will turn off one light, we will save a lot of energy.",
        answers: ["If everyone turns off one light, we will save a lot of energy", "If everyone turns off one light, we'll save a lot of energy", "If everyone turns one light off, we will save a lot of energy"],
        feedback: fb("if절 = 현재시제, everyone은 단수 취급.", "If everyone turns off …", "everyone + 동사-s.", "If everyone helps, we'll win.", "모두 도우면 이길 거야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:first-conditional", "grammar:may-might"],
        prompt: "Write the text for an environmental campaign poster (6–8 sentences).",
        promptKo: "학교나 동네의 환경 캠페인 포스터 문구를 6~8문장으로 쓰세요. 명령문 두 개 이상, 1차 조건문(If …, we'll …), may / might 또는 unless, 마지막에 행동 촉구(Join us / Start today 등)를 넣으세요.",
        minWords: 60,
        requirements: [
          { pattern: "\\bif\\b[^.!?]*\\b(will|'ll|won't)\\b", label: "1차 조건문 (If …, will)" },
          { pattern: "\\b(might|may|unless)\\b", label: "might / may / unless" },
          { pattern: "(^|[.!?]\\s+)(bring|turn|use|say|stop|start|join|recycle|take|walk|save|switch|carry|choose|don't)\\b", label: "명령문" },
          { pattern: "\\b(join us|start today|act now|let's|together)\\b", label: "행동 촉구" },
        ],
        sample: "Say no to plastic! Every day, our school throws away about 500 plastic bottles. If each student brings a reusable bottle, we'll stop 90,000 bottles from going into the trash this year. Bring your own bottle and fill it at the water stations. Don't buy drinks in plastic. Unless we change our habits now, our beaches might be covered in plastic in twenty years. Small actions really do matter. Join us and start today!",
        feedback: fb("포스터는 짧은 명령문, 구체적인 숫자, 조건과 결과, 행동 촉구로 구성합니다.", "Say no to … If each student …, we'll … Unless …, … might … Join us!", "if절과 unless절에는 will을 쓰지 마세요.", "If we all walk to school, the air will be cleaner.", "모두 걸어서 등교하면 공기가 깨끗해질 거예요."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "may and might for possibility", titleKo: "may와 might",
    objective: "may / might로 불확실한 가능성을 말하고, will·probably와 비교해 확신의 정도를 조절합니다.",
    grammarTopicId: "may-might",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:may-might"], sentence: "Take an umbrella. It ___ rain later.",
        answers: ["might", "may", "could"], traps: { will: "우산을 챙기라는 것은 확실하지 않은 가능성 때문입니다.", mights: "조동사에 -s를 붙이지 않습니다." },
        feedback: fb("불확실한 가능성 = might / may.", "It might rain later.", "조동사 + 동사원형.", "It may snow tonight.", "오늘 밤 눈이 올지도 몰라."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:may-might"], prompt: "Choose the correct sentence.",
        options: [
          { text: "She might comes to the party.", why: "조동사 뒤에는 동사원형입니다." },
          { text: "She might come to the party.", why: "정답." },
          { text: "She might to come to the party.", why: "might 뒤에 to를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("might + 동사원형.", "She might come.", "-s, to ✗.", "He may be busy.", "그는 바쁠지도 몰라."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:may-might"], sentence: "Maybe it will might be cold tomorrow.",
        answers: ["It might be cold tomorrow", "Maybe it will be cold tomorrow", "It may be cold tomorrow"],
        feedback: fb("will과 might를 함께 쓰지 않습니다.", "It might be cold. / Maybe it will be cold.", "maybe는 부사, might는 조동사.", "Maybe he's right.", "아마 그 사람 말이 맞을 거야."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:may-might"], prompt: "Put these in order from MOST certain to LEAST certain.",
        options: [
          { text: "will → probably will → might → won't", why: "정답. 확신이 높은 순서입니다." },
          { text: "might → will → won't → probably will", why: "might(약한 추측)를 맨 앞에 두었습니다. will이 가장 확실하고 won't가 '하지 않을 것'으로 끝입니다." },
          { text: "won't → might → will → probably will", why: "won't는 '하지 않을 것이다'이므로 일어날 가능성이 가장 낮아 맨 뒤에 와야 합니다." },
        ],
        answer: 0,
        feedback: fb("will(확실) > probably will > might(반반 이하) > won't(확실히 아님).", "It will / will probably / might / won't …", "증거에 따라 선택하세요.", "I'll probably be late.", "아마 늦을 거야."),
      },
      {
        id: `${U}-l10-e5`, type: "fill", tags: ["grammar:may-might"], sentence: "I'm really busy, so I ___ not come to the meeting.",
        answers: ["might", "may"], traps: { "can't": "can't는 '~일 리 없다 / 할 수 없다'로 확실한 부정입니다.", will: "will not이면 확실히 안 온다는 뜻입니다." },
        feedback: fb("might not = ~하지 않을지도 모른다.", "I might not come.", "can't와 강도가 다릅니다.", "It might not work.", "효과가 없을지도 몰라."),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:may-might"], instruction: "Rewrite using 'might'.", source: "Maybe she is at the library.",
        answers: ["She might be at the library", "She may be at the library"],
        feedback: fb("Maybe + 문장 → 주어 + might + 동사원형.", "She might be at the library.", "is → be (동사원형).", "Maybe he knows. → He might know.", "그가 알지도 몰라."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:may-might", "grammar:first-conditional"], source: "지금 행동하지 않으면 너무 늦을지도 모른다.",
        answers: ["If we don't act now, it might be too late", "If we do not act now, it might be too late", "If we don't act now, it may be too late", "Unless we act now, it might be too late", "Unless we act now, it may be too late", "It might be too late if we don't act now", "If we don't act now it might be too late"],
        feedback: fb("1차 조건문 + might = 불확실한 결과.", "If we don't act now, it might be too late.", "unless로도 바꿀 수 있습니다.", "If we wait, we might lose the chance.", "기다리면 기회를 놓칠지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 2 exam", titleKo: "2단원 시험",
    objective: "B1 2단원의 환경·원인과 결과 어휘, 1차 조건문, 미래 시간절, may / might, will 축약형, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:first-conditional"], sentence: "If you ___ the price, I'll buy two.",
        answers: ["lower", "reduce", "cut"], traps: { "will lower": "if절에는 will을 쓰지 않습니다.", lowered: "현실적인 미래 조건은 현재시제입니다." },
        feedback: fb("협상 = If + 현재, I'll …", "If you lower the price, I'll buy two.", "if절 + will ✗.", "If you give me a discount, I'll take it.", "할인해 주시면 살게요."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:future-time-clauses"], prompt: "I'll start cooking as soon as you ___ home.",
        options: [
          { text: "will get", why: "as soon as 뒤에는 현재시제." },
          { text: "get", why: "정답." },
          { text: "got", why: "미래의 일이므로 현재시제를 씁니다." },
        ],
        answer: 1,
        feedback: fb("시간절 = 현재시제.", "as soon as you get home", "미래는 주절의 I'll.", "Call me when you're ready.", "준비되면 전화해."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:affect"], sentence: "Pollution affects on our health.",
        answers: ["Pollution affects our health", "Pollution has an effect on our health"],
        feedback: fb("affect 뒤에는 on이 없습니다.", "affects our health / has an effect on our health", "affect(동사) vs effect(명사).", "Smoking affects your lungs.", "흡연은 폐에 영향을 준다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:prevent"], sentence: "Seat belts ___ people from getting seriously hurt.",
        answers: ["prevent", "stop", "protect"], traps: { prevents: "주어 seat belts는 복수입니다.", avoid: "avoid A from ✗. prevent A from -ing." },
        feedback: fb("prevent A from -ing.", "prevent people from getting hurt", "복수 주어 + 동사원형.", "Vaccines prevent disease.", "백신은 질병을 예방한다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:may-might"], prompt: "Which sentence shows the LEAST certainty?",
        options: [
          { text: "It will rain.", why: "will은 확신을 나타냅니다. 가장 자신 없는 추측은 might입니다." },
          { text: "It'll probably rain.", why: "probably가 붙으면 '아마 그럴 것'으로 꽤 확신하는 말입니다. might가 더 약합니다." },
          { text: "It might rain.", why: "정답. 가장 불확실합니다." },
        ],
        answer: 2,
        feedback: fb("will > probably > might.", "It might rain.", "확신 정도를 정확히 표현하세요.", "I might see you later.", "이따 볼 수도 있겠다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:first-conditional"], instruction: "Rewrite using 'unless'.", source: "If you don't leave now, you'll miss the bus.",
        answers: ["Unless you leave now, you'll miss the bus", "You'll miss the bus unless you leave now", "Unless you leave now, you will miss the bus", "You will miss the bus unless you leave now"],
        feedback: fb("if … not → unless + 긍정.", "Unless you leave now, you'll miss the bus.", "unless + don't ✗.", "Unless you hurry, you'll be late.", "서두르지 않으면 늦을 거야."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:will-contractions"],
        audio: "I won't tell anyone.", options: ["I won't tell anyone.", "I want to tell anyone."], answers: ["I won't tell anyone."],
        feedback: fb("둥근 /oʊ/ = won't.", "I WON'T tell anyone.", "약속의 말입니다.", "I won't forget it.", "잊지 않을게."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ENERGY, question: "Why are LED bulbs a good choice, according to the article?",
        options: [
          { text: "They are cheaper to buy.", why: "처음에는 더 비싸다고 했습니다." },
          { text: "They last much longer and use much less energy.", why: "정답: 'last up to 25 times longer … use about 80 percent less energy.'" },
          { text: "They make rooms warmer.", why: "그것은 커튼에 관한 내용입니다." },
        ],
        answer: 1,
        feedback: fb("but 앞뒤의 대조(처음 비용 vs 장기 이익)를 읽으세요.", "cost more at first, but they last … longer", "at first = 처음에는.", "It's expensive at first, but it saves money.", "처음엔 비싸지만 돈이 절약돼."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:will-contractions", "speaking"],
        target: "It'll be fine. I'll call you when I get there.",
        feedback: fb("it'll [이를], I'll [아일]로 축약하세요.", "it'll be FINE. I'll CALL you when I GET there.", "when절은 현재시제.", "You'll be fine.", "넌 괜찮을 거야."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:first-conditional", "vocab:recycle"], source: "모두가 재활용하면 쓰레기가 훨씬 줄어들 것이다.",
        answers: ["If everyone recycles, there will be much less waste", "If everyone recycles, we will have much less waste", "If everyone recycles, there'll be much less waste", "If everybody recycles, there will be much less waste", "If everyone recycles, waste will be reduced a lot", "If everyone recycles, we'll have much less waste", "If everyone recycles, there will be a lot less waste"],
        feedback: fb("If everyone + 동사-s, will …", "If everyone recycles, there will be much less waste.", "much less + 셀 수 없는 명사.", "If everyone helps, it'll be easy.", "모두 도우면 쉬울 거야."),
      },
    ],
  },
];
