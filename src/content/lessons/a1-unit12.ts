import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u12";

const REPORT =
  "WEEKEND WEATHER — SOUTH COAST\nSaturday: A cloudy morning, but the sun comes out in the afternoon. Warm, with a high of 24 degrees. A light wind from the west.\nSunday: Heavy rain in the morning, and it's very windy by the sea, so ferries to the islands may not run. The rain stops in the evening. Cooler: a high of only 17 degrees.\nNext week: Dry and sunny from Monday. A great week for the beach!";

export const a1Unit12: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Weather", titleKo: "날씨 어휘",
    objective: "날씨를 말하는 기본 단어(sunny, rain, snow, windy, cloudy, temperature)를 명사·형용사·동사 형태와 함께 익힙니다.",
    vocabIds: ["sunny", "rain", "snow", "windy", "cloudy", "temperature"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:sunny"], prompt: "Which sentence is correct?",
        options: [
          { text: "It's sun today.", why: "sun은 명사 '해'입니다. 날씨를 말하는 It's 뒤에는 형용사 sunny가 필요합니다." },
          { text: "It's sunny today.", why: "정답." },
          { text: "It's sunning today.", why: "sun은 날씨 동사로 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("명사 + -y = 날씨 형용사: sun → sunny, cloud → cloudy, wind → windy.", "It's sunny.", "sun → sunny는 n을 겹칩니다.", "It's foggy this morning.", "오늘 아침 안개가 꼈다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:rain"], sentence: "Take your umbrella. It's ___ outside.",
        answers: ["raining"], traps: { rain: "It's 뒤에는 raining(진행형) 또는 rainy(형용사).", rainy: "rainy도 맞지만 '지금 비가 오는 중'은 raining이 더 자연스럽습니다." },
        feedback: fb("지금 비가 오고 있으면 It's raining.", "It's raining.", "rain은 동사이므로 It's rain ✗.", "It's snowing!", "눈 온다!"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:temperature"], sentence: "The temperature is very hot today.",
        answers: ["The temperature is very high today", "It's very hot today", "It is very hot today"],
        feedback: fb("기온(temperature)은 high/low, 날씨는 hot/cold.", "The temperature is high. / It's hot.", "price와 같은 원리: 수치는 high/low.", "The temperature is low at night.", "밤에는 기온이 낮다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:snow"], prompt: "Choose the correct sentence.",
        options: [
          { text: "There were many snows last winter.", why: "snow(명사)는 셀 수 없습니다." },
          { text: "There was a lot of snow last winter.", why: "정답." },
          { text: "It was a lot of snow last winter.", why: "양을 말할 때는 There was …." },
        ],
        answer: 1,
        feedback: fb("snow, rain은 셀 수 없는 명사: a lot of snow / much rain.", "a lot of snow", "동사로 쓰면 It snowed a lot.", "We had a lot of rain in July.", "7월에 비가 많이 왔다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:windy"], sentence: "Hold your hat! It's very ___ today.",
        answers: ["windy"], traps: { wind: "wind는 명사. It's 뒤에는 형용사 windy." },
        feedback: fb("바람이 불면 windy.", "It's windy.", "모자를 잡으라는 건 바람 때문입니다.", "It's cold and windy.", "춥고 바람이 분다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:cloudy"], ko: "흐리지만 비는 안 와.",
        words: ["It's", "cloudy", "but", "it", "isn't", "raining"], answers: ["It's cloudy but it isn't raining"],
        feedback: fb("형용사 cloudy + 진행형 부정 isn't raining.", "It's cloudy, but it isn't raining.", "but 앞에 쉼표를 넣어도 됩니다.", "It's sunny but cold.", "화창하지만 추워."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:temperature"], source: "오늘 기온은 영하 5도야.",
        answers: ["The temperature is minus five degrees today", "It's minus five degrees today", "Today the temperature is minus five degrees", "It is minus five degrees today", "The temperature today is minus five degrees", "It's minus 5 degrees today"],
        feedback: fb("영하 = minus. 기온은 The temperature is … 또는 It's … degrees.", "It's minus five degrees.", "five below zero라고도 합니다.", "It's 35 degrees in Daegu!", "대구는 35도야!"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "It's + weather", titleKo: "날씨의 it",
    objective: "날씨·기온을 말할 때 주어 it을 쓰고, 지금의 날씨(It's raining)와 평소의 날씨(It rains)를 구별합니다.",
    grammarTopicId: "weather-it",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:weather-it"], sentence: "Is very hot in August.",
        answers: ["It's very hot in August", "It is very hot in August"],
        feedback: fb("영어 문장에는 주어가 꼭 필요합니다. 날씨는 It.", "It's hot.", "'더워'를 영어로 옮길 때 It을 잊지 마세요.", "It's very humid in July.", "7월은 아주 습하다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:weather-it"], prompt: "Look out of the window — snow is falling now. You say:",
        options: [
          { text: "It snows!", why: "It snows는 평소에 눈이 온다는 일반적인 사실입니다." },
          { text: "It's snowing!", why: "정답. 지금 오는 눈 → 진행형." },
          { text: "It's snow!", why: "snow는 동사로 써야 합니다." },
        ],
        answer: 1,
        feedback: fb("지금 눈앞에서 일어나는 날씨는 현재진행형.", "It's snowing!", "It snows in winter. = 겨울엔 눈이 온다(일반).", "It's raining again.", "또 비 와."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:weather-it"], sentence: "___ it rain a lot in London?",
        answers: ["Does"], traps: { Is: "일반적인 날씨를 묻는 현재시제 의문문은 Does it rain …?", Do: "it은 3인칭 단수라 Does." },
        feedback: fb("일반적인 날씨 질문: Does it + 동사원형?", "Does it rain a lot …?", "지금 비가 오는지 물으면 Is it raining?", "Does it snow in Jeju?", "제주에 눈 와?"),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:weather-it"], prompt: "How do you ask about the weather?",
        options: [
          { text: "How is the weather like?", why: "like는 What과 함께 씁니다." },
          { text: "What's the weather like?", why: "정답." },
          { text: "What weather is it?", why: "한국어 '무슨 날씨'를 그대로 옮긴 말입니다. 날씨는 What's the weather like?로 묻습니다." },
        ],
        answer: 1,
        feedback: fb("날씨 묻기: What's the weather like? = How's the weather?", "What's the weather like?", "How …like? ✗", "What's the weather like in Seoul?", "서울 날씨 어때?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:weather-it"], instruction: "부정문으로 바꾸세요.",
        source: "It's raining now.", answers: ["It isn't raining now", "It's not raining now", "It is not raining now"],
        feedback: fb("be동사 뒤에 not: It isn't raining.", "It isn't / It's not raining.", "두 축약형 모두 맞습니다.", "It isn't cold today.", "오늘은 안 추워."),
      },
      {
        id: `${U}-l2-e6`, type: "fill", tags: ["grammar:weather-it"], sentence: "In Korea, it ___ (snow) a lot in January.",
        answers: ["snows"], traps: { snowing: "일반적인 사실은 현재시제.", snow: "it은 3인칭 단수 → snows." },
        feedback: fb("일반적인 날씨 → 현재시제, it → -s.", "it snows", "in January가 '평소'라는 단서.", "It rains a lot in summer.", "여름에 비가 많이 온다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:weather-it"], source: "밖에 바람 불고 추워.",
        answers: ["It's windy and cold outside", "It's cold and windy outside", "It is windy and cold outside", "It is cold and windy outside"],
        feedback: fb("It's + 형용사 + and + 형용사.", "It's windy and cold.", "outside는 문장 끝에.", "It's hot and sunny outside.", "밖에 덥고 화창해."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: the /w/ sound", titleKo: "발음: /w/",
    objective: "입술을 둥글게 내미는 /w/를 정확히 내고, woman·wood처럼 한국어에 없는 /wʊ/ 결합과 /v/와의 차이를 연습합니다.",
    pronunciationId: "w-sound",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:w-sound"], prompt: "How do you make /w/?",
        options: [
          { text: "Round your lips and push them forward", why: "정답." },
          { text: "Touch your bottom lip with your top teeth", why: "그건 /v/와 /f/입니다." },
          { text: "Put your tongue between your teeth", why: "그건 /θ/와 /ð/입니다." },
        ],
        answer: 0,
        feedback: fb("/w/는 입술을 '우' 모양으로 둥글게 내밀고 시작합니다.", "/w/ = 둥근 입술", "윗니가 입술에 닿으면 /v/가 됩니다.", "WEA-ther, WIN-ter", "날씨, 겨울"),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:w-sound", "listening"],
        audio: "west", options: ["west", "vest"], answers: ["west"],
        feedback: fb("west(서쪽)는 둥근 입술 /w/, vest(조끼)는 윗니와 입술의 /v/.", "west /w/ vs vest /v/", "입술이 떨리는 소리가 있으면 /v/.", "The wind is from the west.", "서풍이 분다."),
      },
      {
        id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:w-sound", "speaking"],
        target: "What's the weather like this week?",
        feedback: fb("What, weather, week 세 단어 모두 입술을 둥글게 내밀고 시작하세요.", "WHAT's the WEA-ther like this WEEK?", "weather의 th는 유성 /ð/.", "Wear warm clothes in winter.", "겨울엔 따뜻한 옷을 입어."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:w-sound", "listening"],
        audio: "It's wet and windy.", answers: ["It's wet and windy", "It is wet and windy"],
        feedback: fb("wet, windy 모두 /w/로 시작. and는 [언]으로 약해집니다.", "It's WET and WIN-dy.", "wet = 젖은, 비가 많이 오는.", "It's warm and wet.", "따뜻하고 습해."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:w-sound", "speaking"],
        target: "The woman would like a wool sweater.",
        feedback: fb("woman, would, wool의 /wʊ/: 입술을 내밀었다가 짧은 '우'로.", "WOO-mən · wʊd · wʊl", "[우먼]이 되지 않게 /w/를 먼저 만드세요.", "Would you like some water?", "물 좀 드릴까요?"),
      },
      {
        id: `${U}-l3-e6`, type: "mcq", tags: ["pron:w-sound"], prompt: "Which word starts with a /w/ SOUND but not the letter w?",
        options: [
          { text: "one", why: "정답. one /wʌn/." },
          { text: "write", why: "write의 w는 소리 나지 않습니다(/raɪt/)." },
          { text: "very", why: "very는 /v/입니다." },
        ],
        answer: 0,
        feedback: fb("one, once는 철자에 w가 없지만 /w/로 시작하고, write, wrong의 w는 묵음입니다.", "one /wʌn/ · write /raɪt/", "철자보다 소리를 기억하세요.", "Once a week.", "일주일에 한 번."),
      },
      {
        id: `${U}-l3-e7`, type: "listen", mode: "choose", tags: ["pron:w-sound", "listening"],
        audio: "It's very warm.", options: ["It's very warm.", "It's wery warm.", "It's very vorm."], answers: ["It's very warm."],
        feedback: fb("very는 /v/(윗니+입술), warm은 /w/(둥근 입술).", "VER-y /v/ · WARM /w/", "두 소리를 번갈아 천천히 연습하세요.", "We visit every winter.", "우리는 매년 겨울에 방문한다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: talk about the weather", titleKo: "말하기: 날씨 이야기",
    objective: "날씨로 가볍게 대화를 시작하고, 지금 날씨와 자기 지역의 평소 날씨를 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:weather-it"],
        target: "Lovely day, isn't it?",
        feedback: fb("날씨로 말을 거는 대표 표현. isn't it?에서 끝을 내리면 동의를 구하는 말이 됩니다.", "Lovely day, isn't it? ↘", "대답: Yes, it's beautiful!", "Cold today, isn't it?", "오늘 춥죠?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:weather-it"],
        target: "What's the weather like today where you are?", promptKo: "오늘 날씨를 It's로 시작해 형용사 2개 이상으로 말하세요.",
        requirements: [
          { pattern: "\\bit('s| is)\\b", label: "It's …" },
          { pattern: "\\b(sunny|cloudy|windy|rainy|snowy|foggy|hot|cold|warm|cool|freezing|humid|raining|snowing)\\b[\\s\\S]*\\b(sunny|cloudy|windy|rainy|snowy|foggy|hot|cold|warm|cool|freezing|humid|raining|snowing)\\b", label: "날씨 표현 2개" },
        ],
        feedback: fb("It's + 형용사 + and/but + 형용사.", "It's sunny but a bit cold.", "but으로 대비를 주면 더 자연스럽습니다.", "It's cloudy and humid.", "흐리고 습해."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:weather-it"],
        target: "What's the weather like in your country in summer?", promptKo: "여름의 '평소' 날씨를 현재시제로 설명하세요. 예: It rains a lot in July.",
        requirements: [
          { pattern: "\\bit('s| is| gets| rains| snows| can be)\\b", label: "It + 날씨" },
          { pattern: "\\b(in (summer|july|august|june)|usually|often|always|a lot)\\b", label: "평소를 나타내는 표현" },
        ],
        feedback: fb("평소 날씨는 현재시제: It's usually hot. / It rains a lot.", "In summer it's hot and it rains a lot.", "지금 날씨처럼 진행형을 쓰지 않습니다.", "It's usually very humid in August.", "8월은 보통 아주 습하다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:temperature"],
        target: "How hot does it get in summer?", promptKo: "여름 최고 기온을 It's … degrees / It can be … degrees로 말하세요.",
        requirements: [
          { pattern: "\\b(\\d+|twenty|thirty|forty|thirty-\\w+)\\s+degrees\\b", label: "숫자 + degrees" },
        ],
        feedback: fb("기온은 숫자 + degrees.", "It can be 35 degrees.", "can be = ~일 수도 있다(가능성).", "It can be minus 15 in winter.", "겨울엔 영하 15도까지 내려가기도 해."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:like-ing"],
        target: "Do you like rainy days?", promptKo: "비 오는 날을 좋아하는지 말하고, 그날 하는 일을 -ing나 I usually …로 덧붙이세요.",
        requirements: [
          { pattern: "\\b(i (like|love|hate|don't like|do not like|enjoy)|yes|no)\\b", label: "좋아함/싫어함" },
          { pattern: "\\b(because|i usually|i often|i stay|i read|i watch|so)\\b", label: "이유나 하는 일" },
        ],
        feedback: fb("Yes, I love rainy days because I can …", "I love rainy days because …", "비 오는 날 하는 일: stay at home, read, watch movies.", "I don't like rainy days because my shoes get wet.", "신발이 젖어서 비 오는 날이 싫어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:weather-it"],
        audio: "It's sunny now, but it's going to rain this afternoon.", options: ["It's raining now.", "It's sunny now, but rain is coming later.", "It's sunny all day."], answers: ["It's sunny now, but rain is coming later."],
        feedback: fb("now = 지금 화창, going to rain this afternoon = 오후에 비 예정.", "going to rain = 비가 올 것이다", "but 뒤 정보가 바뀝니다.", "It's going to snow tonight.", "오늘 밤 눈이 올 거야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Seasons and activities", titleKo: "계절과 활동",
    objective: "사계절 이름과 warm, cold를 익히고, 계절마다 하는 활동을 in + 계절로 말합니다.",
    vocabIds: ["spring", "summer", "autumn", "winter", "warm", "cold"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:autumn"], prompt: "Which season comes after summer?",
        options: [
          { text: "spring", why: "spring은 winter 다음입니다." },
          { text: "autumn", why: "정답. 미국에서는 fall." },
          { text: "winter", why: "winter는 autumn 다음입니다." },
        ],
        answer: 1,
        feedback: fb("spring → summer → autumn(fall) → winter.", "autumn = fall", "autumn의 n은 묵음 [오텀].", "I love autumn leaves.", "가을 단풍이 좋아."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:winter"], sentence: "We go skiing ___ winter.",
        answers: ["in"], traps: { on: "계절 앞에는 in.", at: "계절 앞에는 in." },
        feedback: fb("계절 → in.", "in winter", "this winter, every winter 앞에는 전치사 없음.", "We go to the beach in summer.", "여름엔 바다에 가."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:cold"], sentence: "I have cold, so I can't go out.",
        answers: ["I have a cold, so I can't go out", "I have a cold so I can't go out"],
        feedback: fb("감기는 a cold(셀 수 있음).", "have a cold", "'춥다'는 I'm cold.", "I caught a cold last week.", "지난주에 감기에 걸렸다."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:warm"], prompt: "Put these in order from coldest to hottest.",
        options: [
          { text: "freezing → cold → cool → warm → hot", why: "정답." },
          { text: "cold → freezing → warm → cool → hot", why: "freezing이 가장 춥고, cool은 warm보다 낮습니다." },
          { text: "cool → cold → freezing → hot → warm", why: "freezing(몹시 추운)이 가장 앞, hot이 가장 뒤여야 합니다. cool은 cold보다 덜 춥습니다." },
        ],
        answer: 0,
        feedback: fb("freezing(꽁꽁 추운) < cold < cool(선선한) < warm < hot.", "freezing < cold < cool < warm < hot", "cool은 기분 좋은 서늘함입니다.", "It's cool in the evening.", "저녁엔 선선해."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:spring"], sentence: "Cherry blossoms come out in ___.",
        answers: ["spring", "April", "early spring", "the spring"], traps: { summer: "벚꽃은 봄에 핍니다.", autumn: "벚꽃은 봄에 핍니다." },
        feedback: fb("벚꽃 = cherry blossoms, 봄 = spring.", "in spring", "come out = (꽃이) 피다.", "Flowers come out in spring.", "봄에 꽃이 핀다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:summer"], ko: "한국의 여름은 덥고 습해.",
        words: ["Summer", "in", "Korea", "is", "hot", "and", "humid"], answers: ["Summer in Korea is hot and humid"],
        feedback: fb("계절이 주어일 때는 관사 없이 Summer is ….", "Summer is hot and humid.", "humid = 습한.", "Winter in Seoul is cold and dry.", "서울의 겨울은 춥고 건조하다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:autumn"], source: "가을은 등산하기에 가장 좋은 계절이야.",
        answers: ["Autumn is the best season for hiking", "Fall is the best season for hiking", "Autumn is the best season to go hiking", "Fall is the best season to go hiking", "Autumn is the best season to hike"],
        feedback: fb("the best season for + -ing / to + 동사.", "the best season for hiking", "최상급 앞에는 the.", "Spring is the best time for picnics.", "봄은 소풍 가기 가장 좋은 때야."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Adjective order basics", titleKo: "형용사 위치",
    objective: "형용사를 명사 앞과 be동사 뒤에 바르게 놓고, 복수형을 만들지 않으며, 의견 → 크기 → 나이 → 색 순서를 지킵니다.",
    grammarTopicId: "adjective-position",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:adjective-position"], prompt: "Choose the correct phrase.",
        options: [
          { text: "a red big umbrella", why: "크기가 색보다 앞에 옵니다." },
          { text: "a big red umbrella", why: "정답. 크기 → 색." },
          { text: "an umbrella big red", why: "형용사는 명사 앞에 옵니다." },
        ],
        answer: 1,
        feedback: fb("형용사 순서: 의견 → 크기 → 나이 → 색 → 명사.", "a big red umbrella", "색은 명사에 가장 가깝게.", "a small black cat", "작은 검은 고양이"),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:adjective-position"], sentence: "I need warms clothes for winter.",
        answers: ["I need warm clothes for winter"],
        feedback: fb("형용사에는 복수 -s가 붙지 않습니다.", "warm clothes", "-s는 명사(clothes)에만.", "They are good friends.", "그들은 좋은 친구들이다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:adjective-position", "grammar:articles"], sentence: "It's beautiful day today.",
        answers: ["It's a beautiful day today", "It is a beautiful day today"],
        feedback: fb("형용사가 있어도 단수 명사 앞 관사는 필요합니다.", "a beautiful day", "관사 → 형용사 → 명사.", "It's a cold morning.", "추운 아침이다."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:adjective-position"], instruction: "형용사를 명사 앞으로 옮겨 한 구로 바꾸세요: The coat is warm. → a …",
        source: "The coat is warm.", answers: ["a warm coat"],
        feedback: fb("be동사 뒤 형용사 → 명사 앞으로: a warm coat.", "The coat is warm. → a warm coat", "관사 a를 앞에 붙입니다.", "The sky is blue. → a blue sky", "하늘이 파랗다 → 파란 하늘"),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:adjective-position"], prompt: "\"You look ___.\"",
        options: [
          { text: "tiredly", why: "look(~해 보이다) 뒤에는 형용사가 옵니다." },
          { text: "tired", why: "정답." },
          { text: "tireds", why: "형용사에는 -s가 없습니다." },
        ],
        answer: 1,
        feedback: fb("look, feel, seem, get 뒤에는 형용사.", "You look tired.", "부사(-ly)를 쓰지 않습니다.", "The soup smells good.", "수프 냄새가 좋다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:adjective-position"], ko: "그녀는 예쁜 작은 하얀 개를 키워.",
        words: ["She", "has", "a", "lovely", "little", "white", "dog"], answers: ["She has a lovely little white dog"],
        feedback: fb("의견(lovely) → 크기(little) → 색(white).", "a lovely little white dog", "세 개 이상 겹치는 일은 드뭅니다.", "a nice old wooden table", "멋진 오래된 나무 탁자"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:adjective-position"], source: "바람이 강하고 차가워.",
        answers: ["The wind is strong and cold", "The wind is cold and strong"],
        feedback: fb("be동사 뒤에서는 형용사를 and로 잇습니다.", "The wind is strong and cold.", "명사 앞이면 a strong cold wind.", "The water is clear and blue.", "물이 맑고 파랗다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a weather report", titleKo: "읽기: 일기예보",
    objective: "주말 일기예보를 읽고 요일별 날씨, 기온, 생활에 미치는 영향(배 운항 등)을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: REPORT, question: "What is the weather like on Saturday afternoon?",
        options: [
          { text: "Cloudy and cold", why: "흐린 것은 아침이고, 따뜻합니다." },
          { text: "Sunny and warm", why: "정답: the sun comes out in the afternoon. Warm." },
          { text: "Rainy and windy", why: "비와 강풍은 일요일입니다." },
        ],
        answer: 1,
        feedback: fb("A cloudy morning, but the sun comes out in the afternoon.", "the sun comes out = 해가 나다", "but 뒤가 오후의 날씨입니다.", "The sun came out after lunch.", "점심 후 해가 났다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:temperature"], passage: REPORT, question: "What is the highest temperature on Sunday?",
        options: [
          { text: "24 degrees", why: "24도는 토요일입니다." },
          { text: "17 degrees", why: "정답: a high of only 17 degrees." },
          { text: "It isn't in the report.", why: "보고서에 나와 있습니다." },
        ],
        answer: 1,
        feedback: fb("a high of = 최고 기온, a low of = 최저 기온.", "a high of 17 degrees", "only는 '겨우'라는 느낌을 더합니다.", "A low of minus 3 tonight.", "오늘 밤 최저 영하 3도."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:windy"], passage: REPORT, question: "Why may the ferries not run on Sunday?",
        options: [
          { text: "Because it's very windy by the sea", why: "정답." },
          { text: "Because it's too hot", why: "일요일은 오히려 서늘합니다." },
          { text: "Because it's foggy", why: "안개는 언급되지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("so 앞이 원인: it's very windy by the sea, so ferries may not run.", "…, so … (그래서)", "may not = ~하지 않을 수도 있다.", "It's snowing, so the school may close.", "눈이 와서 학교가 쉴 수도 있다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: REPORT, question: "When is a good time to go to the beach?",
        options: [
          { text: "Sunday morning", why: "일요일 아침은 폭우입니다." },
          { text: "Next week", why: "정답: Dry and sunny from Monday. A great week for the beach!" },
          { text: "Sunday evening", why: "비는 그치지만 서늘합니다." },
        ],
        answer: 1,
        feedback: fb("from Monday = 월요일부터, dry = 비가 안 오는.", "Dry and sunny from Monday.", "dry ↔ wet.", "It's dry and sunny today.", "오늘은 맑고 건조하다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:rain"], source: "Heavy rain in the morning. The rain stops in the evening.",
        answers: ["아침에 비가 많이 옵니다 비는 저녁에 그칩니다", "오전에 폭우가 내립니다 저녁에 비가 그칩니다", "아침에 폭우 저녁에 비가 그침", "아침에는 비가 많이 오고 저녁에 그칩니다", "오전에 비가 많이 내리고 저녁에 비가 그칩니다"],
        feedback: fb("heavy rain = 많은 비(폭우), stop = 그치다.", "heavy rain / the rain stops", "'비가 세다'를 strong rain이라고 하지 않습니다.", "There was heavy snow last night.", "어젯밤 폭설이 내렸다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: weekend forecast", titleKo: "듣기: 주말 날씨",
    objective: "라디오 일기예보와 날씨에 관한 짧은 대화를 듣고 날씨, 기온, 준비물을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:weather-it"],
        audio: "What's the weather like tomorrow?", answers: ["What's the weather like tomorrow?", "What's the weather like tomorrow", "What is the weather like tomorrow?"],
        feedback: fb("What's the weather like는 [왓츠더웨더라익]으로 이어집니다.", "What's the weather like …?", "/w/가 세 번 나옵니다.", "What was the weather like yesterday?", "어제 날씨 어땠어?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:snow"],
        audio: "Tomorrow will be freezing, with snow in the mountains.", options: ["Very cold, snow in the mountains", "Warm and sunny", "Rain in the city"], answers: ["Very cold, snow in the mountains"],
        feedback: fb("freezing = 꽁꽁 얼 만큼 추운, snow in the mountains = 산간 지역 눈.", "freezing / snow", "with + 명사로 날씨를 덧붙입니다.", "Cold, with rain in the evening.", "춥고 저녁에 비."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:temperature"],
        audio: "Temperatures will reach thirty-two degrees on Saturday.", options: ["32°C on Saturday", "23°C on Saturday", "32°C on Sunday"], answers: ["32°C on Saturday"],
        feedback: fb("thirty-two = 32. reach = (기온이) ~까지 오르다.", "reach 32 degrees", "숫자와 요일을 둘 다 확인하세요.", "It will reach 35 degrees.", "35도까지 오를 거예요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:cloudy"],
        audio: "It's cloudy now, but it isn't cold.", answers: ["It's cloudy now, but it isn't cold", "It's cloudy now but it isn't cold", "It is cloudy now, but it is not cold", "It's cloudy now, but it's not cold"],
        feedback: fb("isn't cold의 t는 거의 들리지 않습니다: [이즌콜드].", "It's cloudy, but it isn't cold.", "부정을 놓치면 뜻이 반대가 됩니다.", "It's sunny, but it isn't warm.", "화창하지만 따뜻하진 않아."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:rain"],
        audio: "Should I take an umbrella? Yes, it's going to rain all afternoon.", options: ["Take an umbrella.", "Don't take an umbrella.", "Take sunglasses."], answers: ["Take an umbrella."],
        feedback: fb("Should I …? = ~할까? / Yes, it's going to rain = 비 올 거야.", "Should I take …?", "all afternoon = 오후 내내.", "Should I wear a coat? — Yes, it's cold.", "코트 입을까? — 응, 추워."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:adjective-position"],
        audio: "I'm wearing my big black coat and a warm wool hat.", options: ["A big black coat and a wool hat", "A black big coat and no hat", "A small white coat"], answers: ["A big black coat and a wool hat"],
        feedback: fb("big black coat(크기 → 색), warm wool hat(의견·성질 → 재료).", "big black coat / warm wool hat", "재료(wool)도 명사 가까이 옵니다.", "a long blue silk dress", "긴 파란 실크 드레스"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my favourite season", titleKo: "쓰기: 좋아하는 계절",
    objective: "가장 좋아하는 계절의 날씨와 그 계절에 하는 일을 형용사와 It's 날씨 표현을 써서 짧은 글로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:weather-it"], sentence: "In winter is very cold and snows a lot.",
        answers: ["In winter it's very cold and it snows a lot", "In winter it is very cold and it snows a lot", "In winter, it's very cold and it snows a lot", "In winter it's very cold and snows a lot"],
        feedback: fb("날씨 문장마다 주어 it이 필요합니다.", "In winter it's cold and it snows a lot.", "in winter는 주어가 아닙니다.", "In spring it's warm and it rains sometimes.", "봄에는 따뜻하고 가끔 비가 와."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:adjective-position"], ko: "나는 화창한 가을날 긴 산책을 좋아해.",
        words: ["I", "love", "long", "walks", "on", "sunny", "autumn", "days"], answers: ["I love long walks on sunny autumn days"],
        feedback: fb("형용사는 명사 앞, 복수형 없음. '날에'는 on + days.", "long walks on sunny autumn days", "autumn이 명사 앞에서 형용사처럼 쓰였습니다.", "I like cold winter mornings.", "나는 추운 겨울 아침이 좋다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:weather-it", "grammar:adjective-position"],
        prompt: "Write about your favourite season (5–7 sentences).",
        promptKo: "가장 좋아하는 계절에 대해 5~7문장으로 쓰세요. 계절 이름, It + 날씨 표현 2번 이상, 명사 앞 형용사 2개 이상, 그 계절에 하는 활동, because로 이유를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(spring|summer|autumn|fall|winter)\\b", label: "계절 이름" },
          { pattern: "\\bit('s| is| gets| rains| snows)\\b[\\s\\S]*\\bit('s| is| gets| rains| snows| doesn't)\\b", label: "It + 날씨 (2번)" },
          { pattern: "\\b(warm|cold|cool|hot|sunny|long|short|beautiful|lovely|fresh|blue|red|yellow|white|clear|dry|big|little|bright|green)\\s+(days?|evenings?|nights?|mornings?|leaves|sky|weather|air|clothes|coat|food|flowers|fruit|breeze)\\b", label: "형용사 + 명사" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        sample: "My favourite season is autumn. In Korea it's cool and dry, and it doesn't rain much. The sky is clear and blue, and the mountains are full of red and yellow leaves. I love long walks in the park on sunny afternoons. I also enjoy eating sweet hot potatoes from street stalls. I like autumn best because it isn't too hot or too cold.",
        feedback: fb("계절 글은 '계절 소개 → 날씨(It's …) → 풍경(형용사 + 명사) → 활동 → 이유' 순서로 쓰면 자연스럽습니다.", "It's cool and dry. / red and yellow leaves / because …", "날씨 문장마다 주어 it을 넣었는지, 형용사에 -s가 없는지 확인하세요.", "My favourite season is spring because it's warm.", "따뜻해서 봄이 제일 좋아."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 12 exam", titleKo: "12단원 시험",
    objective: "날씨·계절 어휘, 날씨의 it, 형용사 위치와 순서, /w/ 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:weather-it"], sentence: "Look! ___ snowing!",
        answers: ["It's", "It is"], traps: { "Is": "주어 It이 필요합니다.", "There's": "날씨에는 It을 씁니다." },
        feedback: fb("지금 눈이 오는 중 → It's snowing.", "It's snowing!", "주어 it을 빼지 마세요.", "It's raining again!", "또 비 와!"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["vocab:cloudy"], prompt: "There are a lot of grey clouds. It's ___.",
        options: [
          { text: "sunny", why: "구름이 많으면 화창하지 않습니다." },
          { text: "cloudy", why: "정답." },
          { text: "cloud", why: "cloud는 명사입니다." },
        ],
        answer: 1,
        feedback: fb("cloud(명사) → cloudy(형용사).", "It's cloudy.", "It's 뒤에는 형용사.", "It's foggy.", "안개가 꼈어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:adjective-position"], sentence: "She bought a dress red new.",
        answers: ["She bought a new red dress"],
        feedback: fb("형용사는 명사 앞, 나이(new) → 색(red).", "a new red dress", "관사 → 형용사들 → 명사.", "a beautiful old house", "아름다운 오래된 집"),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:w-sound"],
        audio: "We went for a walk in the woods.", options: ["walk / woods", "vok / voods", "work / words"], answers: ["walk / woods"],
        feedback: fb("walk /wɔːk/(l 묵음), woods /wʊdz/: 둘 다 둥근 입술 /w/.", "walk · woods", "work /wɜːrk/와 walk /wɔːk/는 모음이 다릅니다.", "Let's walk to work.", "걸어서 출근하자."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:weather-it"], prompt: "Talking about the usual weather in July:",
        options: [
          { text: "It's raining a lot in July.", why: "평소 날씨는 진행형이 아닌 현재시제입니다." },
          { text: "It rains a lot in July.", why: "정답." },
          { text: "It's rain a lot in July.", why: "rain은 동사입니다." },
        ],
        answer: 1,
        feedback: fb("평소·일반적인 날씨 → 현재시제.", "It rains a lot in July.", "지금 오는 비만 진행형.", "It snows in December.", "12월엔 눈이 와."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["vocab:temperature"], sentence: "The ___ today is 28 degrees.",
        answers: ["temperature"], traps: { weather: "숫자(degrees)를 말하는 것은 temperature." },
        feedback: fb("기온 = temperature.", "The temperature is 28 degrees.", "철자 tem-per-a-ture.", "The temperature dropped at night.", "밤에 기온이 떨어졌다."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: REPORT, question: "Where does the wind come from on Saturday?",
        options: [
          { text: "The west", why: "정답: A light wind from the west." },
          { text: "The sea", why: "바닷가 강풍은 일요일입니다." },
          { text: "The north", why: "north는 나오지 않습니다. A light wind from the west에서 from 뒤가 바람이 오는 방향입니다." },
        ],
        answer: 0,
        feedback: fb("a light wind from the west = 약한 서풍.", "from the west", "방향: north, south, east, west.", "A cold wind from the north.", "차가운 북풍."),
      },
      {
        id: `${U}-ex-e8`, type: "correct", tags: ["grammar:adjective-position"], sentence: "Autumn days are cools and dry.",
        answers: ["Autumn days are cool and dry"],
        feedback: fb("형용사에는 복수 -s를 붙이지 않습니다.", "are cool and dry", "주어가 복수여도 형용사는 그대로.", "The nights are long.", "밤이 길다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:w-sound"],
        target: "It's windy and wet this winter.",
        feedback: fb("windy, wet, winter: 세 번 모두 입술을 둥글게 내밀고 시작.", "WIN-dy · WET · WIN-ter", "this의 th는 유성 /ð/.", "We walk to work every week.", "우리는 매주 걸어서 출근한다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:weather-it", "vocab:winter"], source: "겨울에는 춥고 가끔 눈이 와.",
        answers: ["In winter it's cold and it sometimes snows", "It's cold in winter and it sometimes snows", "In winter it is cold and it sometimes snows", "In winter, it's cold and it sometimes snows", "It's cold and it sometimes snows in winter", "In winter it's cold and sometimes it snows", "In winter it's cold and sometimes snows"],
        feedback: fb("평소 날씨 → 현재시제. 빈도부사 sometimes는 동사 앞.", "it's cold and it sometimes snows", "두 날씨 문장 모두 주어 it.", "In summer it's hot and it often rains.", "여름엔 덥고 비가 자주 와."),
      },
    ],
  },
];
