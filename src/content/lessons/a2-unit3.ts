import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u3";

const PHONES =
  "Which phone should you buy? We tested two popular models.\nThe Nova 9 costs 1,200,000 won. It's thinner and lighter than the Zeta X, and its camera is much better, especially at night. However, the battery isn't as good. In our test, it lasted about fourteen hours.\nThe Zeta X costs 650,000 won, so it's a lot cheaper. It's a bit heavier and the design is less modern, but the battery lasted twenty-two hours. The screen is just as big as the Nova's, and it's easier to repair if you drop it.\nOur verdict: if photos are important to you, the Nova is the better choice. But for most people, the Zeta is better value for money.";

export const a2Unit3: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Adjectives for comparing", titleKo: "비교할 때 쓰는 형용사",
    objective: "장소와 생활을 비교할 때 자주 쓰는 형용사(modern, crowded, noisy, convenient, safe, dangerous)와 그 비교급 형태를 익힙니다.",
    vocabIds: ["modern", "crowded", "noisy", "convenient", "safe", "dangerous"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:crowded"], prompt: "The subway at 8 a.m. has too many people. It's very ___.",
        options: [
          { text: "crowded", why: "정답. 사람이 많아 붐비는 상태입니다." },
          { text: "modern", why: "modern은 현대적이라는 뜻으로 사람 수와 관계없습니다." },
          { text: "peaceful", why: "사람이 너무 많은 곳은 평화롭지 않습니다." },
        ],
        answer: 0,
        feedback: fb("사람이 많아 붐비는 장소는 crowded로 묘사합니다.", "be crowded (with people)", "'사람이 많다'를 There are many people보다 It's crowded로 짧게 말해 보세요.", "The market was crowded with tourists.", "시장은 관광객으로 붐볐다."),
      },
      {
        id: `${U}-l1-e2`, type: "correct", tags: ["vocab:convenient"], sentence: "I'm very convenient because I live near the station.",
        answers: ["It's very convenient because I live near the station", "It is very convenient because I live near the station", "My home is very convenient because I live near the station"],
        feedback: fb("convenient는 장소·시간·방법이 편리하다는 뜻이라 사람 주어(I'm)에 쓰지 않습니다.", "It's convenient (for me).", "'나는 편해'가 '마음이 편하다'는 뜻이면 I'm comfortable입니다.", "Is 3 o'clock convenient for you?", "3시 괜찮으세요?"),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:noisy"], sentence: "My new street is ___ than my old one. (noisy)",
        answers: ["noisier"], traps: { "more noisy": "자음 + y로 끝나는 2음절 형용사는 y를 i로 바꾸고 -er을 붙입니다.", noisyer: "y를 i로 바꿔야 합니다: noisier." },
        feedback: fb("noisy처럼 -y로 끝나는 형용사는 y → i + -er입니다.", "noisy → noisier", "같은 규칙: busy → busier, easy → easier, happy → happier.", "Weekends are busier than weekdays.", "주말은 평일보다 바쁘다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:modern"], prompt: "Which comparative is correct?",
        options: [
          { text: "moderner", why: "2음절 형용사 modern은 -er을 붙이지 않습니다." },
          { text: "more modern", why: "정답. 2음절 이상은 more + 형용사." },
          { text: "more moderner", why: "more와 -er을 함께 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("modern은 2음절이라 more modern입니다.", "more + 2음절 이상 형용사", "발음은 [마던], 강세는 앞입니다.", "Their kitchen is more modern than ours.", "그들의 부엌은 우리 것보다 현대적이다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:safe"], sentence: "This neighborhood is ___ than it was ten years ago. (safe)",
        answers: ["safer"], traps: { safeer: "-e로 끝나는 형용사는 -r만 붙입니다.", "more safe": "1음절 형용사는 -er을 붙입니다." },
        feedback: fb("safe는 -e로 끝나는 1음절이라 -r만 붙여 safer입니다.", "safe → safer, large → larger", "반대말은 more dangerous입니다.", "I feel safer at home.", "집에 있으면 더 안전하게 느껴진다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:dangerous"], ko: "오토바이는 자전거보다 위험하다.",
        words: ["Motorbikes", "are", "more", "dangerous", "than", "bikes"], answers: ["Motorbikes are more dangerous than bikes"],
        feedback: fb("3음절 dangerous는 more dangerous로 비교합니다. 비교 대상은 than 뒤에 둡니다.", "A + are + more + 형용사 + than + B", "복수 명사끼리 비교할 때는 둘 다 복수형으로 맞추세요.", "Cars are more dangerous at night.", "자동차는 밤에 더 위험하다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:convenient"], source: "지하철이 버스보다 편리해.",
        answers: ["The subway is more convenient than the bus", "The subway is more convenient than buses", "Subways are more convenient than buses", "The metro is more convenient than the bus"],
        feedback: fb("convenient는 3음절이라 more convenient than입니다.", "more convenient than", "교통수단은 the subway, the bus처럼 the를 붙여 일반적으로 말합니다.", "Online shopping is more convenient.", "온라인 쇼핑이 더 편리하다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Comparatives", titleKo: "비교급",
    objective: "형용사의 길이에 따라 -er과 more를 골라 쓰고, 불규칙 비교급과 much / a bit으로 차이의 크기를 표현합니다.",
    grammarTopicId: "comparatives",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:comparatives"], sentence: "Seoul is ___ than Daejeon. (big)",
        answers: ["bigger"], traps: { biger: "단모음 + 단자음으로 끝나면 자음을 겹칩니다: bigger.", "more big": "1음절 형용사는 -er입니다." },
        feedback: fb("big처럼 '모음 하나 + 자음 하나'로 끝나는 1음절은 자음을 한 번 더 쓰고 -er을 붙입니다.", "big → bigger, hot → hotter", "자음을 겹치지 않으면 발음이 [바이거]처럼 달라질 수 있습니다.", "July is hotter than June.", "7월은 6월보다 덥다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:comparatives"], sentence: "This hotel is ___ than the one we stayed at last year. (good)",
        answers: ["better", "much better", "a lot better"], traps: { gooder: "good은 불규칙입니다: better.", "more good": "good의 비교급은 better입니다." },
        feedback: fb("good의 비교급은 불규칙형 better입니다.", "good → better / bad → worse", "부사 well의 비교급도 better입니다: She sings better than me.", "My Korean is getting better.", "내 한국어가 점점 나아지고 있다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:comparatives"], sentence: "Taxis are more cheaper than they were before.",
        answers: ["Taxis are cheaper than they were before"],
        feedback: fb("cheap은 1음절이라 cheaper만 씁니다. more와 -er을 함께 쓰면 틀립니다.", "cheap → cheaper (more ✗)", "강조하고 싶으면 more 대신 much를 쓰세요: much cheaper.", "Fruit is cheaper in summer.", "과일은 여름에 더 싸다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:comparatives"], prompt: "The KTX is ___ faster than the bus.",
        options: [
          { text: "very", why: "very는 비교급을 강조하지 못합니다." },
          { text: "much", why: "정답. much / a lot / far는 비교급을 강조합니다." },
          { text: "more", why: "faster에 이미 비교급 -er이 있습니다." },
        ],
        answer: 1,
        feedback: fb("비교급의 차이가 클 때는 much, a lot, far를 비교급 앞에 둡니다.", "much / a lot + 비교급", "차이가 작으면 a bit / a little: a bit faster.", "It's a lot colder today.", "오늘은 훨씬 춥다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:comparatives"], instruction: "Rewrite with 'worse'.", source: "The traffic today is bad. Yesterday it was not so bad.",
        answers: ["The traffic today is worse than yesterday", "The traffic is worse today than yesterday", "Today the traffic is worse than yesterday", "The traffic today is worse than it was yesterday"],
        feedback: fb("bad의 비교급은 불규칙 worse입니다. 비교 대상(yesterday)은 than 뒤에 둡니다.", "bad → worse + than", "worse [워r스]는 혀를 말아서 발음합니다. walk [워크]와 구별하세요.", "My cold is worse than yesterday.", "감기가 어제보다 심해졌다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:comparatives"], ko: "이 방이 내 예전 방보다 조금 더 커.",
        words: ["This", "room", "is", "a", "bit", "bigger", "than", "my", "old", "one"], answers: ["This room is a bit bigger than my old one"],
        feedback: fb("작은 차이는 a bit + 비교급, 같은 명사의 반복은 one으로 대신합니다.", "a bit + 비교급 / my old one", "one은 앞에 나온 셀 수 있는 명사(room)를 대신합니다.", "This phone is a bit lighter than my old one.", "이 휴대폰은 예전 것보다 조금 가볍다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:comparatives"], source: "내 여동생이 나보다 키가 커.",
        answers: ["My sister is taller than me", "My sister is taller than I am", "My younger sister is taller than me", "My little sister is taller than me", "My younger sister is taller than I am"],
        feedback: fb("'키가 크다'는 tall, 비교급은 taller입니다. than 뒤 대명사는 구어에서 me, 격식체에서 I am입니다.", "taller than me / than I am", "than I ✗처럼 주격만 쓰면 어색합니다. me 또는 I am을 쓰세요.", "He's older than me.", "그는 나보다 나이가 많다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: weak 'than'", titleKo: "발음: 약하게 말하는 than",
    objective: "비교 문장에서 than이 /ðən/으로 약해지는 소리를 듣고, 형용사에 강세를 두며 비교급 + than을 한 덩어리로 말합니다.",
    pronunciationId: "weak-than",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:weak-than", "listening"],
        audio: "It's cheaper than the bus.", options: ["It's cheaper than the bus.", "It's cheap on the bus."], answers: ["It's cheaper than the bus."],
        feedback: fb("cheaper than은 [치퍼던]처럼 이어져 than이 거의 들리지 않을 정도로 약합니다.", "cheaper than → /ˈtʃiːpər ðən/", "비교급 -er이 들리면 뒤에 than이 올 가능성이 높습니다.", "It's quicker than walking.", "걷는 것보다 빠르다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:weak-than"], prompt: "In 'Seoul is bigger than Busan', which words are stressed?",
        options: [
          { text: "Seoul, big-, Bu-", why: "정답. 내용어(명사·형용사)에 강세를 두고 is, than은 약하게 말합니다." },
          { text: "is, than", why: "is와 than은 기능어라 약하게 말합니다." },
          { text: "every word equally", why: "모든 단어를 같은 세기로 말하면 로봇처럼 들립니다." },
        ],
        answer: 0,
        feedback: fb("비교 문장에서는 비교하는 대상과 형용사에 강세를 둡니다.", "SEOUL is BIGger than buSAN", "기능어(is, than, as, the)는 짧고 약하게 말하세요.", "COFfee is more exPENsive than TEA.", "커피는 차보다 비싸다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:weak-than", "listening"],
        audio: "My flat is smaller than yours.", options: ["My flat is smaller than yours.", "My flat is small and yours."], answers: ["My flat is smaller than yours."],
        feedback: fb("smaller than이 [스몰러던]으로 이어집니다. than의 /ð/는 약해도 혀끝이 이 사이에 닿는 소리입니다.", "smaller than → /ˈsmɔːlər ðən/", "and /ən/과 than /ðən/은 약형이 비슷하니 비교급 -er을 단서로 삼으세요.", "Her car is newer than mine.", "그녀의 차가 내 것보다 새것이다."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:weak-than"], prompt: "How is 'than' usually pronounced in 'better than'?",
        options: [
          { text: "/ðæn/ — strong, like 'Dan' with th", why: "강형은 than을 단독으로 강조할 때만 씁니다." },
          { text: "/ðən/ — weak, with a short schwa", why: "정답. 문장 안에서는 약형 /ðən/으로 말합니다." },
          { text: "/tæn/ — with a T sound", why: "th를 /t/로 바꾸면 다른 단어처럼 들립니다." },
        ],
        answer: 1,
        feedback: fb("문장 속 than은 거의 항상 약형 /ðən/입니다.", "than: 약형 /ðən/", "약형 모음 /ə/는 입에 힘을 빼고 짧게 '어'라고 하는 소리입니다.", "It's more than enough.", "그거면 충분하고도 남아."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:weak-than", "speaking"],
        target: "The train is faster than the bus.",
        feedback: fb("faster than the를 [패스터던더]처럼 한 덩어리로 이어 말하고, TRAIN, FAST-, BUS에 강세를 두세요.", "the TRAIN is FASter than the BUS", "the와 than은 모두 /ð/로 시작합니다. 혀끝을 이 사이에 살짝 대세요.", "The bus is cheaper than the taxi.", "버스가 택시보다 싸다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:weak-than", "speaking"],
        target: "It's more expensive than I thought.",
        feedback: fb("more expensive than I를 이어 말하면 than I가 [더나이]처럼 연결됩니다. 강세는 -PEN-과 THOUGHT에 둡니다.", "more exPENsive than I THOUGHT", "than + 모음으로 시작하는 단어는 n을 뒤로 넘겨 이어 말합니다.", "It was easier than I expected.", "생각했던 것보다 쉬웠다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Compare two cities", titleKo: "말하기: 두 도시 비교",
    objective: "두 도시를 크기·물가·교통·분위기 면에서 비교급으로 말하고, 어느 곳을 더 좋아하는지 이유와 함께 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:comparatives"],
        target: "Seoul is bigger and more exciting than my hometown.",
        feedback: fb("비교급 두 개를 and로 이을 때 than은 마지막에 한 번만 씁니다.", "A is 비교급1 and 비교급2 than B", "bigger(-er)와 more exciting(more)처럼 형태가 달라도 함께 쓸 수 있습니다.", "Jeju is warmer and more relaxing than Seoul.", "제주는 서울보다 따뜻하고 여유롭다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:comparatives"],
        target: "Compare your city with another city you know.", promptKo: "두 도시를 비교급과 than으로 비교하세요. 예: Busan is warmer than Seoul.",
        requirements: [
          { pattern: "\\b([a-z]+er|more [a-z]+|less [a-z]+|better|worse)\\b", label: "비교급 (-er / more …)" },
          { pattern: "\\bthan\\b", label: "than" },
        ],
        feedback: fb("비교급 + than + 비교 대상의 순서로 한 문장을 완성하세요.", "A is + 비교급 + than + B", "크기(bigger), 물가(more expensive), 날씨(warmer) 중 하나를 골라 말해 보세요.", "Daegu is hotter than Seoul in summer.", "대구는 여름에 서울보다 덥다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:comparatives"],
        target: "Is it cheaper or more expensive to live there?", promptKo: "물가를 비교하세요. a lot / much / a bit으로 차이의 크기도 표현해 보세요.",
        requirements: [
          { pattern: "\\b(cheaper|more expensive|less expensive)\\b", label: "cheaper / more expensive" },
          { pattern: "\\b(much|a lot|a bit|a little|far|slightly)\\b", label: "차이의 크기 (much / a bit)" },
        ],
        feedback: fb("much, a lot, a bit을 비교급 앞에 두면 차이의 크기를 정확히 말할 수 있습니다.", "much / a bit + 비교급", "very cheaper ✗. very는 비교급 앞에 쓰지 않습니다.", "Rent is a lot cheaper in Gwangju.", "광주는 월세가 훨씬 싸다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:comparatives"],
        target: "Which city do you prefer, and why?", promptKo: "더 좋아하는 도시를 말하고 because로 비교급 이유를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(prefer|like|love)\\b", label: "prefer / like" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("선호를 말한 뒤 because + 비교급 문장으로 이유를 대면 논리적인 답이 됩니다.", "I prefer A because it's 비교급 (than B).", "prefer A to B(B보다 A를 더 좋아하다)도 함께 써 보세요.", "I prefer Busan because it's closer to the sea.", "바다에 더 가까워서 부산이 더 좋아."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:comparatives"],
        target: "What's worse about living in a big city?", promptKo: "큰 도시 생활의 단점을 worse 또는 more + 형용사로 말하세요.",
        requirements: [
          { pattern: "\\b(worse|more [a-z]+|less [a-z]+|[a-z]+er)\\b", label: "비교급 (worse / more …)" },
        ],
        feedback: fb("단점을 말할 때 worse, more crowded, noisier 같은 비교급이 유용합니다.", "The traffic is worse / It's more crowded.", "장점과 단점을 모두 말하려면 but으로 연결하세요.", "The air is worse, but the transport is better.", "공기는 더 나쁘지만 교통은 더 좋다."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:comparatives"],
        audio: "Busan is smaller than Seoul, but it's much closer to the sea.",
        answers: ["Busan is smaller than Seoul, but it's much closer to the sea", "Busan is smaller than Seoul but it is much closer to the sea"],
        feedback: fb("but 앞뒤로 단점과 장점이 대조됩니다. much closer의 much는 차이가 크다는 뜻입니다.", "비교급 + than …, but …", "close(가까운)의 비교급은 -e로 끝나 closer입니다.", "It's smaller, but it's much quieter.", "더 작지만 훨씬 조용하다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "City and country life", titleKo: "도시와 시골 생활",
    objective: "도시와 시골 생활을 비교할 때 쓰는 명사와 형용사(countryside, traffic, neighbor, peaceful, nature, pollution)를 익힙니다.",
    vocabIds: ["countryside", "traffic", "neighbor", "peaceful", "nature", "pollution"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:countryside"], sentence: "My grandparents live ___ the countryside.",
        answers: ["in"], traps: { at: "넓은 지역인 시골은 in the countryside입니다.", on: "on the countryside는 쓰지 않습니다." },
        feedback: fb("넓은 지역 안에 있다는 뜻이라 in the countryside입니다.", "in the countryside / in the city", "the를 빼지 마세요: in countryside ✗.", "They moved to the countryside last year.", "그들은 작년에 시골로 이사했다."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:traffic"], prompt: "Which sentence is correct?",
        options: [
          { text: "There were many traffics this morning.", why: "traffic은 셀 수 없는 명사라 복수형이 없습니다." },
          { text: "There was a lot of traffic this morning.", why: "정답. 셀 수 없는 명사는 a lot of + 단수 취급." },
          { text: "The traffic were heavy.", why: "traffic은 단수 취급이라 was입니다." },
        ],
        answer: 1,
        feedback: fb("traffic은 셀 수 없는 명사입니다. a lot of traffic, heavy traffic으로 씁니다.", "a lot of traffic / heavy traffic", "차가 막혀 갇혔다면 I was stuck in traffic.", "The traffic is lighter on Sundays.", "일요일에는 차가 덜 막힌다."),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:peaceful"], prompt: "Which word is the OPPOSITE of 'peaceful'?",
        options: [
          { text: "quiet", why: "quiet는 peaceful과 비슷한 말입니다." },
          { text: "noisy", why: "정답. 시끄럽고 번잡한 것은 평화로운 것의 반대입니다." },
          { text: "calm", why: "calm은 peaceful과 비슷한 말입니다." },
        ],
        answer: 1,
        feedback: fb("peaceful(평화롭고 조용한)의 반대는 noisy, busy입니다.", "peaceful ↔ noisy / busy", "비슷한 말: quiet, calm, relaxing.", "The lake is peaceful early in the morning.", "호수는 이른 아침에 평화롭다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:nature"], sentence: "I love the nature, so I go hiking every weekend.",
        answers: ["I love nature, so I go hiking every weekend", "I love nature so I go hiking every weekend"],
        feedback: fb("자연 전체를 말할 때 nature에는 the를 붙이지 않습니다.", "love nature (the ✗)", "close to nature(자연과 가까운)도 the 없이 씁니다.", "Children need time in nature.", "아이들에게는 자연 속에서 보내는 시간이 필요하다."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:pollution"], sentence: "There is ___ pollution in the countryside than in the city.",
        answers: ["less"], traps: { fewer: "fewer는 셀 수 있는 명사에 씁니다. pollution은 셀 수 없으니 less.", more: "보통 시골이 도시보다 오염이 적습니다." },
        feedback: fb("셀 수 없는 명사의 양이 적을 때는 less를 씁니다.", "less + 셀 수 없는 명사 / fewer + 복수 명사", "fewer cars, less traffic처럼 짝지어 외우세요.", "There are fewer cars and less noise here.", "여기는 차도 적고 소음도 적다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:neighbor"], ko: "시골에서는 이웃들이 더 친절해.",
        words: ["In", "the", "countryside", "neighbors", "are", "friendlier"], answers: ["In the countryside neighbors are friendlier", "In the countryside, neighbors are friendlier"],
        feedback: fb("friendly는 -y로 끝나 friendlier가 됩니다(more friendly도 가능).", "friendly → friendlier", "neighbor의 gh는 묵음입니다: [네이버r].", "My new neighbors are friendlier than my old ones.", "새 이웃들이 예전 이웃들보다 친절하다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:traffic"], source: "아침에 차가 막혀서 늦었어.",
        answers: ["I was late because of the traffic in the morning", "I was late because I was stuck in traffic this morning", "I was stuck in traffic this morning, so I was late", "I was late because of traffic this morning", "I was stuck in traffic in the morning so I was late"],
        feedback: fb("'차가 막혀서'는 because of the traffic 또는 I was stuck in traffic으로 말합니다.", "be stuck in traffic", "because 뒤에는 문장, because of 뒤에는 명사가 옵니다.", "We were stuck in traffic for two hours.", "우리는 두 시간 동안 차가 막혀 꼼짝 못 했다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "as … as", titleKo: "as … as 동등 비교",
    objective: "as + 원급 + as로 같은 정도를, not as … as로 부드럽게 차이를 말하고, the same as와 different from을 구별합니다.",
    grammarTopicId: "as-as",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:as-as"], sentence: "My brother is as ___ as my father now. (tall)",
        answers: ["tall"], traps: { taller: "as … as 사이에는 비교급이 아니라 원급을 씁니다.", tallest: "최상급은 as … as와 함께 쓰지 않습니다." },
        feedback: fb("as … as 사이에는 형용사의 원래 형태를 씁니다.", "as + 원급 + as", "한국어 '~만큼'은 한 번이지만 영어는 as를 두 번 씁니다.", "This box is as heavy as that one.", "이 상자는 저것만큼 무겁다."),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:as-as"], sentence: "The bus isn't as fast than the subway.",
        answers: ["The bus isn't as fast as the subway", "The bus is not as fast as the subway"],
        feedback: fb("as와 짝은 as, 비교급과 짝은 than입니다. 둘을 섞지 않습니다.", "not as … as / 비교급 … than", "같은 뜻의 비교급 문장: The subway is faster than the bus.", "My phone isn't as new as yours.", "내 휴대폰은 네 것만큼 새것이 아니다."),
      },
      {
        id: `${U}-l6-e3`, type: "transform", tags: ["grammar:as-as", "grammar:comparatives"], instruction: "Rewrite with 'not as … as'.", source: "Seoul is bigger than Busan.",
        answers: ["Busan isn't as big as Seoul", "Busan is not as big as Seoul"],
        feedback: fb("A가 B보다 크다 = B는 A만큼 크지 않다. 주어를 바꾸고 원급을 씁니다.", "A is bigger than B = B isn't as big as A", "not as … as는 비교급보다 부드럽고 공손하게 들립니다.", "The old phone isn't as fast as the new one.", "예전 휴대폰은 새것만큼 빠르지 않다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:as-as"], prompt: "Your friend's flat is smaller than yours. What is the most polite thing to say?",
        options: [
          { text: "Your flat is smaller than mine.", why: "상대의 집을 직접 낮춰 말해 무례하게 들릴 수 있어 이 상황에서는 가장 공손한 답이 아닙니다." },
          { text: "My flat isn't as cozy as yours.", why: "정답. 내 집을 주어로 not as … as를 쓰면 배려 있게 들립니다." },
          { text: "Your flat is as small as mine.", why: "두 집이 같은 크기라는 뜻이 되어 사실과 다릅니다." },
        ],
        answer: 1,
        feedback: fb("not as … as는 차이를 부드럽게 말할 수 있어 공손한 표현으로 자주 씁니다.", "not as + 긍정 형용사 + as", "상대방의 장점을 말하는 방향으로 문장을 만들면 대화가 부드러워집니다.", "My cooking isn't as good as yours.", "내 요리는 네 것만큼 맛있지 않아."),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:as-as"], sentence: "She's the same age ___ my sister.",
        answers: ["as"], traps: { than: "the same은 as와 짝입니다.", with: "the same + 명사 + as로 씁니다." },
        feedback: fb("the same은 항상 as와 함께 씁니다.", "the same (+ 명사) + as", "다르다는 different from입니다.", "My answer is the same as yours.", "내 답은 네 답과 같다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:as-as"], ko: "여기 월세는 거의 서울만큼 비싸.",
        words: ["Rent", "here", "is", "almost", "as", "expensive", "as", "in", "Seoul"], answers: ["Rent here is almost as expensive as in Seoul"],
        feedback: fb("almost / nearly는 첫 번째 as 앞에 둡니다. 긴 형용사여도 more를 쓰지 않습니다.", "almost as + 원급 + as", "as … as 안에서는 expensive도 원급 그대로입니다.", "The test was almost as hard as last year's.", "시험이 작년 것만큼 어려웠다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:as-as"], source: "시골 생활은 도시 생활과 아주 달라.",
        answers: ["Country life is very different from city life", "Life in the countryside is very different from life in the city", "Life in the country is very different from life in the city", "Country life is very different from life in the city"],
        feedback: fb("'~와 다르다'는 different from입니다. different than보다 from이 표준입니다.", "different from", "the same as(같다) ↔ different from(다르다)으로 짝지어 외우세요.", "Korean food is different from Japanese food.", "한국 음식은 일본 음식과 다르다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: two phones", titleKo: "읽기: 두 휴대폰",
    objective: "두 휴대폰을 비교한 리뷰를 읽고 가격·배터리·카메라의 차이를 찾으며, 비교급과 as … as의 의미를 정확히 해석합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:comparatives"], passage: PHONES, question: "Which phone is lighter?",
        options: [
          { text: "The Nova 9", why: "정답: 'It's thinner and lighter than the Zeta X.'" },
          { text: "The Zeta X", why: "Zeta는 'a bit heavier'라고 나옵니다." },
          { text: "They weigh the same.", why: "무게가 같다는 내용은 없습니다." },
        ],
        answer: 0,
        feedback: fb("lighter(더 가벼운)와 heavier(더 무거운)는 같은 사실을 반대 방향에서 말합니다.", "light → lighter / heavy → heavier", "비교 문장에서는 주어가 누구인지 먼저 확인하세요.", "My new laptop is lighter than my old one.", "새 노트북이 예전 것보다 가볍다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:as-as"], passage: PHONES, question: "What does 'the battery isn't as good' mean about the Nova?",
        options: [
          { text: "The Nova's battery is better than the Zeta's.", why: "not as good은 '~만큼 좋지 않다'입니다. 반대입니다." },
          { text: "The Nova's battery is worse than the Zeta's.", why: "정답. 14시간 vs 22시간으로 Nova의 배터리가 더 나쁩니다." },
          { text: "Both batteries are the same.", why: "같다면 as good as가 됩니다." },
        ],
        answer: 1,
        feedback: fb("not as good (as) = worse (than). 부정 동등 비교는 '덜하다'는 뜻입니다.", "A isn't as good as B = A is worse than B", "숫자(14 vs 22시간)로 해석이 맞는지 확인하세요.", "The sequel isn't as good as the first film.", "속편은 첫 번째 영화만큼 좋지 않다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: PHONES, question: "How much cheaper is the Zeta X?",
        options: [
          { text: "About 650,000 won cheaper", why: "650,000원은 Zeta의 가격입니다." },
          { text: "550,000 won cheaper", why: "정답. 1,200,000 − 650,000 = 550,000원." },
          { text: "It costs the same.", why: "'a lot cheaper'라고 나옵니다." },
        ],
        answer: 1,
        feedback: fb("a lot cheaper는 차이가 크다는 뜻입니다. 정확한 차이는 숫자로 계산합니다.", "a lot cheaper = 훨씬 싼", "숫자 질문은 본문의 숫자를 두 개 찾아 비교하세요.", "The train is 10,000 won cheaper than the plane.", "기차가 비행기보다 만 원 싸다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:as-as"], passage: PHONES, question: "What is true about the screens?",
        options: [
          { text: "The Nova's screen is bigger.", why: "본문은 두 화면이 같은 크기라고 말합니다." },
          { text: "The screens are the same size.", why: "정답: 'The screen is just as big as the Nova's.'" },
          { text: "The Zeta's screen is much bigger.", why: "just as big as는 '똑같이 크다'입니다." },
        ],
        answer: 1,
        feedback: fb("just as big as는 '똑같이 크다', 즉 크기가 같다는 뜻입니다.", "just as … as = 똑같이 ~한", "the Nova's는 the Nova's screen의 줄임입니다.", "Her bag is just as expensive as mine.", "그녀의 가방은 내 것과 똑같이 비싸다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: PHONES, question: "Who should buy the Nova 9, according to the review?",
        options: [
          { text: "People who want a long battery life", why: "배터리는 Zeta가 더 좋습니다." },
          { text: "People who care about photos", why: "정답: 'if photos are important to you, the Nova is the better choice.'" },
          { text: "People who want to save money", why: "돈을 아끼려면 Zeta가 better value입니다." },
        ],
        answer: 1,
        feedback: fb("결론(verdict)에서 조건 if와 함께 추천 대상을 말합니다.", "if …, A is the better choice", "리뷰의 마지막 단락에 필자의 추천이 나오는 경우가 많습니다.", "If you travel a lot, this bag is the better choice.", "여행을 많이 한다면 이 가방이 더 나은 선택이다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "The Zeta is better value for money.",
        answers: ["제타가 가성비가 더 좋다", "제타가 가격 대비 더 좋다", "제타가 가성비가 더 좋아", "제타는 가격 대비 가치가 더 높다", "Zeta가 가성비가 더 좋다"],
        feedback: fb("value for money는 '가격 대비 가치', 즉 '가성비'라는 뜻입니다.", "good / better value for money = 가성비 좋은", "리뷰에서 자주 나오는 표현입니다: It's great value for money.", "This lunch set is great value for money.", "이 점심 세트는 가성비가 아주 좋다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: which flat?", titleKo: "듣기: 어느 집으로 할까?",
    objective: "두 집을 비교하는 대화를 듣고 월세·거리·크기의 차이를 파악하며, 비교 문장을 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:comparatives"],
        audio: "The first flat is bigger, but it's further from the station.",
        answers: ["The first flat is bigger, but it's further from the station", "The first flat is bigger but it is further from the station", "The first flat is bigger, but it's farther from the station"],
        feedback: fb("far의 비교급은 further 또는 farther입니다. far from(~에서 먼)이 비교급이 되어 further from입니다.", "far → further / farther + from", "bigger(장점) but further(단점): but 뒤를 놓치지 마세요.", "My office is further from home now.", "이제 사무실이 집에서 더 멀다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:comparatives"],
        audio: "The second one is a hundred thousand won cheaper a month.", options: ["The second flat costs more.", "The second flat is cheaper.", "Both flats cost the same."], answers: ["The second flat is cheaper."],
        feedback: fb("a hundred thousand won cheaper는 '10만 원 더 싼'입니다. 숫자 + 비교급으로 정확한 차이를 말합니다.", "숫자 + 비교급", "a month는 '한 달에'라는 뜻입니다: 50,000 won a month.", "It's two hours faster by train.", "기차로 가면 두 시간 더 빠르다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:as-as"],
        audio: "The kitchen isn't as modern as the other one.",
        answers: ["The kitchen isn't as modern as the other one", "The kitchen is not as modern as the other one"],
        feedback: fb("isn't as modern as는 '~만큼 현대적이지 않다'입니다. as는 약하게 [어즈]로 들립니다.", "isn't as + 원급 + as", "the other one은 '(둘 중) 다른 하나'입니다.", "This room isn't as bright as the other one.", "이 방은 다른 방만큼 밝지 않다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "vocab:noisy"],
        audio: "It's on a main road, so it's much noisier at night.", options: ["The flat is quiet at night.", "The flat is very noisy at night.", "The flat is near a park."], answers: ["The flat is very noisy at night."],
        feedback: fb("main road(큰길)에 있어서 much noisier라는 원인과 결과가 so로 이어집니다.", "…, so it's much noisier", "so 뒤는 결과입니다. 원인을 함께 들으면 답이 더 분명해집니다.", "It's near the airport, so it's noisy.", "공항 근처라서 시끄럽다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:comparatives"],
        audio: "I think the second flat is better for us.",
        answers: ["I think the second flat is better for us"],
        feedback: fb("결정을 말할 때 I think + better for + 사람을 씁니다.", "A is better for us", "better for(~에게 더 좋은)는 장단점 비교의 결론에 자주 씁니다.", "The bus is better for me.", "나한테는 버스가 더 나아."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:comparatives"],
        target: "Which flat would you choose? A big flat far from the station, or a small flat near it?", promptKo: "하나를 고르고 비교급 이유를 말하세요. 예: I'd choose the small flat because it's more convenient.",
        requirements: [
          { pattern: "\\b(choose|prefer|take|pick|want)\\b", label: "선택 (I'd choose …)" },
          { pattern: "\\b([a-z]+er|more [a-z]+|less [a-z]+|better|worse)\\b", label: "비교급 이유" },
        ],
        feedback: fb("I'd choose + 대상 + because + 비교급으로 선택과 이유를 한 번에 말하세요.", "I'd choose … because it's 비교급", "I'd는 I would의 줄임말로 가정해서 고를 때 씁니다.", "I'd choose the big flat because it's quieter.", "더 조용해서 큰 집을 고를래."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a comparison paragraph", titleKo: "쓰기: 비교 단락",
    objective: "도시와 시골(또는 두 장소)을 주제문, 비교 문장, 결론의 구조로 한 단락에 비교해 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence is the best TOPIC sentence for a comparison paragraph?",
        options: [
          { text: "Seoul has a lot of cafés.", why: "세부 사항 하나일 뿐, 비교 단락 전체를 소개하지 못합니다." },
          { text: "Living in the city and living in the countryside are very different.", why: "정답. 무엇을 비교할지 분명히 밝히는 주제문입니다." },
          { text: "I like coffee.", why: "주제와 관계가 없습니다." },
        ],
        answer: 1,
        feedback: fb("주제문은 무엇과 무엇을 비교할지 첫 문장에서 밝힙니다.", "A and B are very different. / A and B have some things in common.", "주제문 → 비교 2~3개 → 결론(내 선택) 순서로 쓰세요.", "There are big differences between Seoul and Jeju.", "서울과 제주 사이에는 큰 차이가 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "mcq", tags: ["writing", "grammar:comparatives"], prompt: "Which linking word shows a CONTRAST between two sentences?",
        options: [
          { text: "However,", why: "정답. However는 앞 문장과 반대되는 내용을 이끕니다." },
          { text: "Also,", why: "Also는 비슷한 내용을 추가합니다." },
          { text: "For example,", why: "For example은 예시를 듭니다." },
        ],
        answer: 0,
        feedback: fb("비교 글에서는 However, On the other hand로 대조를 분명히 합니다.", "However, / On the other hand,", "문장 중간에서는 but, 문장 시작에서는 However,를 쓰세요.", "The city is exciting. However, it's very expensive.", "도시는 신난다. 하지만 아주 비싸다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:comparatives", "grammar:as-as"],
        prompt: "Write a paragraph (5–7 sentences) comparing life in the city and life in the countryside.",
        promptKo: "도시 생활과 시골 생활을 비교하는 단락을 5~7문장으로 쓰세요. 비교급 + than, as … as, 대조 표현(However / but)을 넣고 마지막에 당신의 선택을 쓰세요.",
        minWords: 50,
        requirements: [
          { pattern: "\\bthan\\b", label: "비교급 + than" },
          { pattern: "\\bas [a-z]+ as\\b", label: "as … as" },
          { pattern: "\\b(however|but|on the other hand)\\b", label: "대조 (However / but)" },
          { pattern: "\\b(prefer|i'd rather|i would rather|i'd choose|i would choose|i'd like)\\b", label: "나의 선택 (I prefer …)" },
        ],
        sample: "Living in the city and living in the countryside are very different. The city is more convenient than the countryside because there are more buses and shops. However, it is noisier and more crowded. The countryside is much more peaceful, and there is less pollution. On the other hand, houses in the countryside are not as modern as city apartments. I prefer the countryside because I love nature.",
        feedback: fb("비교 단락은 주제문 → 장점과 단점 비교 → 결론(선택)의 흐름이 분명해야 합니다.", "Topic → 비교급 + than / not as … as → However → I prefer …", "같은 비교 형태만 쓰지 말고 -er, more, less, as … as를 섞어 쓰세요.", "The city is exciting. However, the countryside is healthier.", "도시는 신난다. 하지만 시골이 더 건강하다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 3 exam", titleKo: "3단원 시험",
    objective: "A2 3단원의 비교 형용사, 비교급, as … as, 도시·시골 어휘, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:comparatives"], sentence: "Today is ___ than yesterday. (hot)",
        answers: ["hotter", "much hotter", "a lot hotter", "a bit hotter"], traps: { hoter: "단모음 + 단자음은 자음을 겹칩니다: hotter.", "more hot": "1음절 형용사는 -er입니다." },
        feedback: fb("hot은 자음을 겹쳐 hotter입니다.", "hot → hotter, big → bigger, thin → thinner", "모음 두 개(cheap, cool)면 겹치지 않습니다: cheaper, cooler.", "It's getting hotter every year.", "해마다 더워지고 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:comparatives"], prompt: "This road is ___ than the highway.",
        options: [
          { text: "more dangerous", why: "정답. 3음절 형용사는 more." },
          { text: "dangerouser", why: "긴 형용사에는 -er을 붙이지 않습니다." },
          { text: "more dangerouser", why: "more와 -er을 함께 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("dangerous는 3음절이라 more dangerous입니다.", "more + 긴 형용사", "반대는 safer입니다.", "Cycling at night is more dangerous.", "밤에 자전거 타는 것은 더 위험하다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:comparatives"], sentence: "My new job is more better than my old one.",
        answers: ["My new job is better than my old one", "My new job is much better than my old one"],
        feedback: fb("better는 이미 비교급입니다. more를 함께 쓰지 않습니다.", "good → better (more ✗)", "강조하려면 much better.", "Your idea is much better.", "네 생각이 훨씬 낫다."),
      },
      {
        id: `${U}-ex-e4`, type: "transform", tags: ["grammar:as-as"], instruction: "Rewrite with 'not as … as'.", source: "The city is noisier than the countryside.",
        answers: ["The countryside isn't as noisy as the city", "The countryside is not as noisy as the city"],
        feedback: fb("주어를 바꾸고 원급 noisy를 as … as 사이에 넣습니다.", "A is 비교급 than B = B isn't as 원급 as A", "as noisier as ✗. as … as 사이에는 원급입니다.", "The bus isn't as quick as the subway.", "버스는 지하철만큼 빠르지 않다."),
      },
      {
        id: `${U}-ex-e5`, type: "fill", tags: ["vocab:pollution"], sentence: "There's ___ traffic in my town, so the air is cleaner.",
        answers: ["less"], traps: { fewer: "traffic은 셀 수 없는 명사라 less입니다.", more: "공기가 더 깨끗한 이유이므로 차가 적어야 합니다." },
        feedback: fb("셀 수 없는 명사(traffic, pollution, noise)에는 less를 씁니다.", "less + 셀 수 없는 명사", "fewer는 cars, people 같은 복수 명사에 씁니다.", "There's less noise at night.", "밤에는 소음이 덜하다."),
      },
      {
        id: `${U}-ex-e6`, type: "mcq", tags: ["grammar:as-as"], prompt: "My phone is ___ yours. We bought the same model.",
        options: [
          { text: "the same as", why: "정답. 같은 모델이니 완전히 같습니다." },
          { text: "the same than", why: "the same은 as와 짝입니다." },
          { text: "different from", why: "같은 모델이므로 다르지 않습니다." },
        ],
        answer: 0,
        feedback: fb("완전히 같을 때는 the same as를 씁니다.", "the same as ↔ different from", "same 앞의 the를 빼지 마세요.", "Your shoes are the same as mine!", "네 신발 내 거랑 똑같다!"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:comparatives"],
        audio: "Living in the countryside is much more peaceful.",
        answers: ["Living in the countryside is much more peaceful"],
        feedback: fb("much more peaceful에서 much는 차이가 크다는 강조입니다. -ing 주어(Living …)는 단수 취급입니다.", "much more + 형용사", "동명사 주어 뒤에는 is를 씁니다.", "Cooking at home is much cheaper.", "집에서 요리하는 것이 훨씬 싸다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: PHONES, question: "Which phone is easier to repair?",
        options: [
          { text: "The Nova 9", why: "Nova의 수리 이야기는 나오지 않습니다." },
          { text: "The Zeta X", why: "정답: 'it's easier to repair if you drop it.'" },
          { text: "Both are equally easy.", why: "Zeta에 대해서만 easier to repair라고 말합니다." },
        ],
        answer: 1,
        feedback: fb("easier to + 동사원형 = ~하기 더 쉬운.", "easy → easier to repair", "-y 형용사의 비교급 규칙(y → ier)도 다시 확인하세요.", "This app is easier to use.", "이 앱이 사용하기 더 쉽다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:weak-than", "speaking"],
        target: "It's much cheaper than the other one.",
        feedback: fb("cheaper than the를 [치퍼던디]처럼 이어 말하고, CHEAP-와 OTHer에 강세를 두세요.", "much CHEAPer than the OTHer one", "than은 /ðən/으로 약하게 말합니다.", "It's much better than the old one.", "예전 것보다 훨씬 낫다."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:comparatives"],
        prompt: "Compare two places you know in 3–4 sentences.",
        promptKo: "아는 장소 두 곳을 3~4문장으로 비교하세요. 비교급 + than과 not as … as를 각각 한 번 이상 쓰세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\bthan\\b", label: "비교급 + than" },
          { pattern: "\\bnot as [a-z]+ as\\b|\\bisn't as [a-z]+ as\\b|\\baren't as [a-z]+ as\\b", label: "not as … as" },
        ],
        sample: "My hometown is smaller than Seoul, and it is much quieter. Seoul is more exciting, but the rent is higher. My hometown isn't as convenient as Seoul, but I feel more relaxed there.",
        feedback: fb("than 비교와 not as … as를 모두 써서 같은 차이를 다양하게 표현했는지 확인하세요.", "비교급 + than / isn't as … as", "장점과 단점을 but으로 이어 균형 있게 비교하세요.", "Busan isn't as big as Seoul, but it's warmer.", "부산은 서울만큼 크지 않지만 더 따뜻하다."),
      },
    ],
  },
];
