import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u16";

const PLANTS =
  "How does a plant grow?\nEvery plant starts as a small seed. A seed looks dead, but it is full of life. If you put a seed in dry soil, nothing happens. But when it gets water, the seed starts to grow. First, a small root goes down into the soil. Then a green shoot goes up toward the light.\nPlants need three things to grow: water, sunlight and air. The roots take water from the soil, and the leaves take in sunlight and air. With these, the leaves make food for the plant. This is why leaves are usually green and wide: they catch as much light as possible.\nIf a plant doesn't get enough sunlight, its leaves turn yellow. If it gets too much water, its roots can die. Unless the temperature is right, many seeds don't grow at all. For example, tomato seeds need warm soil, so farmers usually plant them in spring.\nWhen a plant is fully grown, it makes flowers. The flowers turn into fruit, and the fruit has new seeds inside. Then the whole process starts again.";

export const a2Unit16: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Science and nature", titleKo: "과학과 자연 어휘",
    objective: "물질의 상태와 변화를 말하는 단어(freeze, melt, heat, liquid, solid, float)를 익혀 간단한 과학 사실을 설명합니다.",
    vocabIds: ["freeze", "melt", "heat", "liquid", "solid", "float"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:melt"], prompt: "What happens to ice in the sun?",
        options: [
          { text: "It freezes.", why: "얼음은 이미 언 상태입니다. 햇빛에서는 반대로 녹습니다." },
          { text: "It melts.", why: "정답. 열 때문에 녹습니다." },
          { text: "It floats.", why: "물에 뜨는 것은 맞지만 햇빛과는 관계가 없습니다." },
        ],
        answer: 1,
        feedback: fb("열 때문에 고체가 액체로 바뀌는 것은 melt.", "Ice melts in the sun.", "반대말은 freeze.", "The snow is melting.", "눈이 녹고 있어."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:freeze"], sentence: "Water ___ at zero degrees Celsius.",
        answers: ["freezes"], traps: { freeze: "주어 water는 3인칭 단수이므로 -s가 필요합니다.", froze: "일반적인 사실은 현재시제로 말합니다." },
        feedback: fb("과학적 사실 = 현재시제, 3인칭 단수 -s.", "Water freezes at 0°C.", "freeze - froze - frozen.", "Water boils at 100°C.", "물은 100도에서 끓는다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:float"], sentence: "Wood doesn't sink. It ___ on water.",
        answers: ["floats"], traps: { float: "주어 it은 3인칭 단수입니다.", flies: "물 위에 떠 있는 것은 float입니다." },
        feedback: fb("물에 뜨다 = float, 가라앉다 = sink.", "It floats on water.", "float ↔ sink.", "Ice floats on water.", "얼음은 물에 뜬다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:heat"], sentence: "Be careful. The pan is very heat.",
        answers: ["Be careful. The pan is very hot", "Be careful The pan is very hot"],
        feedback: fb("형용사 '뜨거운'은 hot, heat는 명사(열)나 동사(가열하다)입니다.", "The pan is hot. / Heat the pan.", "very 뒤에는 형용사.", "Heat the oil, then add the onions.", "기름을 달군 다음 양파를 넣어."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:liquid", "vocab:solid"], prompt: "Which list goes from solid → liquid?",
        options: [
          { text: "ice → water", why: "정답. 얼음(고체)이 녹아 물(액체)이 됩니다." },
          { text: "water → ice", why: "액체 → 고체 순서입니다." },
          { text: "water → steam", why: "액체 → 기체 순서입니다." },
        ],
        answer: 0,
        feedback: fb("solid(고체) → liquid(액체) → gas(기체).", "Ice is a solid. Water is a liquid.", "steam = 수증기.", "Butter is a solid in the fridge.", "버터는 냉장고에서 고체다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:freeze"], ko: "다음 주에 먹으려고 수프를 얼렸어.",
        words: ["I", "froze", "the", "soup", "for", "next", "week"], answers: ["I froze the soup for next week"],
        feedback: fb("freeze의 과거형은 froze.", "I froze the soup.", "freezed ✗.", "Frozen food is easy to cook.", "냉동식품은 요리하기 쉽다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:melt", "vocab:liquid"], source: "버터는 녹으면 액체가 된다.",
        answers: ["When butter melts, it becomes a liquid", "If butter melts, it becomes a liquid", "Butter becomes a liquid when it melts", "Butter turns into a liquid when it melts", "When butter melts, it turns into a liquid", "Butter becomes liquid when it melts", "When butter melts, it becomes liquid"],
        feedback: fb("become / turn into + 명사 = ~이 되다.", "it becomes a liquid", "일반적 사실 → 현재시제.", "Water turns into ice when it freezes.", "물은 얼면 얼음이 된다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Zero conditional", titleKo: "제로 조건문",
    objective: "If + 현재, 현재 구조로 과학적 사실, 규칙, 개인적인 습관처럼 항상 같은 결과가 나오는 일을 말합니다.",
    grammarTopicId: "zero-conditional",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:zero-conditional"], sentence: "If you heat water to 100°C, it ___.",
        answers: ["boils"], traps: { boil: "주어 it은 3인칭 단수: boils.", "will boil": "항상 참인 사실은 현재시제가 기본입니다." },
        feedback: fb("제로 조건문: If + 현재, 현재.", "If you heat water, it boils.", "결과절도 현재시제.", "If you heat ice, it melts.", "얼음을 가열하면 녹는다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:zero-conditional"], prompt: "Choose the correct sentence.",
        options: [
          { text: "If you will mix red and white, you get pink.", why: "if절에는 will을 쓰지 않습니다." },
          { text: "If you mix red and white, you get pink.", why: "정답." },
          { text: "If you mixed red and white, you get pink.", why: "항상 참인 사실은 현재시제입니다." },
        ],
        answer: 1,
        feedback: fb("두 절 모두 현재시제.", "If you mix …, you get …", "if절 + will ✗.", "If you mix blue and yellow, you get green.", "파랑과 노랑을 섞으면 초록이 된다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:zero-conditional"], sentence: "If plants don't get water, they died.",
        answers: ["If plants don't get water, they die", "If plants don't get water they die", "If plants do not get water, they die"],
        feedback: fb("결과절도 현재시제입니다.", "If plants don't get water, they die.", "과거형 ✗.", "If you don't water it, it dies.", "물을 안 주면 죽어."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:zero-conditional"], prompt: "Which sentence is a zero conditional (always true)?",
        options: [
          { text: "If it's sunny tomorrow, we'll go hiking.", why: "내일이라는 특정 미래 상황이므로 1형 조건문입니다." },
          { text: "If I drink coffee at night, I can't sleep.", why: "정답. 항상 그렇게 되는 개인적인 패턴입니다." },
          { text: "If I see him, I'll tell him.", why: "한 번의 미래 가능성이라 1형 조건문입니다." },
        ],
        answer: 1,
        feedback: fb("항상 같은 결과(습관·사실) = 제로 조건문.", "If I drink coffee at night, I can't sleep.", "특정 미래 = If + 현재, will.", "If I'm tired, I get angry easily.", "피곤하면 쉽게 화가 나."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:zero-conditional"], instruction: "Put the if-clause at the beginning.", source: "Ice melts if you heat it.",
        answers: ["If you heat ice, it melts", "If you heat it, ice melts"],
        feedback: fb("if절이 앞에 오면 쉼표를 찍습니다.", "If you heat ice, it melts.", "뒤에 올 때는 쉼표 없음.", "Water freezes if it's very cold. → If it's very cold, water freezes.", "아주 추우면 물이 언다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:zero-conditional"], ko: "불이 깜빡이면 배터리가 부족한 거예요.",
        words: ["If", "the", "light", "flashes,", "the", "battery", "is", "low"], answers: ["If the light flashes, the battery is low", "If the light flashes the battery is low"],
        feedback: fb("설명서에서 자주 쓰는 제로 조건문입니다.", "If the light flashes, the battery is low.", "flash = 깜빡이다.", "If the light is green, it's ready.", "불이 초록색이면 준비된 거예요."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:zero-conditional"], source: "얼음을 물에 넣으면 뜬다.",
        answers: ["If you put ice in water, it floats", "If you put ice into water, it floats", "When you put ice in water, it floats", "Ice floats if you put it in water", "If you put ice in water it floats", "When you put ice in water it floats"],
        feedback: fb("항상 참인 사실 = If + 현재, 현재.", "If you put ice in water, it floats.", "일반 주어 you = 누구든지.", "If you drop it, it breaks.", "떨어뜨리면 깨져."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: if-sentences", titleKo: "발음: 조건문의 억양",
    objective: "if절 끝에서 살짝 올리고 쉰 뒤 결과절에서 내리는 억양으로, 듣는 사람이 문장의 구조를 알 수 있게 말합니다.",
    pronunciationId: "if-clause-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:if-clause-intonation"], prompt: "Where do you usually pause? 'If it rains we stay inside.'",
        options: [
          { text: "After 'If'", why: "if 바로 뒤에서는 쉬지 않습니다." },
          { text: "After 'rains'", why: "정답. if절이 끝나는 곳(쉼표 자리)에서 쉽니다." },
          { text: "After 'stay'", why: "결과절 중간에서는 쉬지 않습니다." },
        ],
        answer: 1,
        feedback: fb("if절이 끝나는 곳에서 살짝 올리고 쉽니다.", "If it RAINS ↗ | we STAY inSIDE ↘", "글에서는 그 자리에 쉼표를 찍습니다.", "If you're HUNgry ↗ | EAT something ↘", "배고프면 뭐 좀 먹어."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:if-clause-intonation"], prompt: "Where is the stress in 'unless'?",
        options: [
          { text: "UN-less", why: "첫 음절은 약한 /ən/입니다." },
          { text: "un-LESS", why: "정답." },
          { text: "Both syllables equally", why: "영어 단어는 보통 한 음절에 강세가 있습니다." },
        ],
        answer: 1,
        feedback: fb("unless /ənˈles/: 둘째 음절에 강세.", "unLESS you HURry", "첫 음절은 [언]보다 약한 [은]에 가깝습니다.", "Unless it rains, we'll go.", "비가 안 오면 갈 거야."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:if-clause-intonation", "listening"],
        audio: "If you heat ice, it melts.",
        answers: ["If you heat ice, it melts.", "If you heat ice, it melts", "If you heat ice it melts"],
        feedback: fb("heat_ice [히라이스]처럼 이어지고, ice 뒤에서 짧게 쉽니다.", "If you HEAT ICE ↗ | it MELTS ↘", "모음 사이 t가 [ㄹ]처럼 됩니다.", "If you drop it, it breaks.", "떨어뜨리면 깨져."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:if-clause-intonation", "listening"],
        audio: "When the water boils, add the salt.", options: ["If the water boils, add the salt.", "When the water boils, add the salt."], answers: ["When the water boils, add the salt."],
        feedback: fb("when [웬]은 /w/로 시작하고, if [이프]는 모음으로 시작합니다.", "WHEN the WAter BOILS ↗ | ADD the SALT ↘", "첫 소리를 잘 들으세요.", "When it's ready, call me.", "준비되면 불러."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:if-clause-intonation", "speaking"],
        target: "If you smell gas, leave the building.",
        feedback: fb("gas에서 살짝 올리고 쉰 다음, LEAVE를 강하게 말하며 내리세요.", "If you SMELL GAS ↗ | LEAVE the BUILDing ↘", "경고문은 결과절의 명령을 분명하게.", "If you see a fire, call 119.", "불을 보면 119에 전화하세요."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:if-clause-intonation", "speaking"],
        target: "Unless you hurry, you'll miss the bus.",
        feedback: fb("unLESS의 둘째 음절에 강세, hurry 뒤에서 쉬고 MISS와 BUS를 강하게.", "unLESS you HURry ↗ | you'll MISS the BUS ↘", "you'll은 [유울]보다 [율]로 짧게.", "Unless you study, you'll fail.", "공부 안 하면 떨어질 거야."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Explain a process", titleKo: "말하기: 과정 설명하기",
    objective: "간단한 요리나 일상 작업의 과정을 순서어와 명령문, if / when 조건문으로 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:if-vs-when"],
        target: "Can you explain how to make your favorite drink?",
        feedback: fb("과정을 설명해 달라는 질문입니다.", "Can you explain how to …?", "how to + 동사 = ~하는 방법.", "Can you explain how to make kimchi?", "김치 만드는 법 설명해 줄래?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:pour"],
        target: "What do you need, and what do you do first?", promptKo: "필요한 재료와 첫 단계를 말하세요. You need … First, …",
        requirements: [
          { pattern: "\\b(need|needs)\\b", label: "You need …" },
          { pattern: "\\b(first|first of all|to start)\\b", label: "First" },
        ],
        feedback: fb("재료 → 첫 단계 순서로 시작합니다.", "You need … First, …", "명령문으로 단계를 말합니다.", "You need tea bags and hot water. First, boil the water.", "티백과 뜨거운 물이 필요해. 먼저 물을 끓여."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:if-vs-when"],
        target: "What do you do next?", promptKo: "다음 단계를 When … 으로 시작해서 말하세요. 예: When the water boils, …",
        requirements: [
          { pattern: "\\bwhen\\b", label: "when" },
          { pattern: "\\b(pour|add|put|mix|wait|remove|fill|press|stir|cook|leave|take)\\b", label: "과정 동사 (pour / add …)" },
        ],
        feedback: fb("확실히 일어나는 다음 단계는 when으로 연결합니다.", "When the water boils, pour it into a cup.", "when절에는 현재시제.", "When it's ready, add some milk.", "준비되면 우유를 좀 넣어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:zero-conditional"],
        target: "What happens if you do it wrong?", promptKo: "잘못하면 어떻게 되는지 If + 현재, 현재(제로 조건문)로 말하세요.",
        requirements: [
          { pattern: "\\bif\\b", label: "if" },
          { pattern: "\\b(it|you|the \\w+) (is|are|gets?|becomes?|tastes?|turns?|burns?|breaks?|can't|doesn't)\\b", label: "현재시제 결과" },
        ],
        feedback: fb("항상 같은 결과는 If + 현재, 현재.", "If you leave it too long, it tastes bitter.", "결과절에 will 없이 현재시제.", "If you use cold water, it doesn't taste good.", "찬물을 쓰면 맛이 없어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:unless"],
        target: "Any final tips?", promptKo: "마지막 팁을 unless나 Don't … 로 말하세요.",
        requirements: [
          { pattern: "\\b(unless|don't|do not|never|always|make sure)\\b", label: "unless / Don't / Always" },
        ],
        feedback: fb("팁과 경고는 unless, Don't, Always로 짧고 분명하게.", "Don't add sugar unless you like it sweet.", "unless 뒤에는 긍정문.", "Always use fresh water.", "항상 신선한 물을 쓰세요."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:if-vs-when"],
        audio: "When the water boils, put the noodles in and wait three minutes.",
        answers: ["When the water boils, put the noodles in and wait three minutes", "When the water boils put the noodles in and wait three minutes", "When the water boils, put the noodles in and wait 3 minutes"],
        feedback: fb("put the noodles in: 명사 목적어가 구동사 가운데에 들어갔습니다.", "When the water boils, put … in", "라면 끓이는 법으로 연습해 보세요.", "When it's soft, turn off the heat.", "면이 부드러워지면 불을 꺼."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Instructions", titleKo: "안내와 지시 어휘",
    objective: "설명서와 안전 안내에서 자주 쓰는 단어(press, remove, pour, fill, warning, emergency exit)를 익힙니다.",
    vocabIds: ["press", "remove", "pour", "fill", "warning", "emergency-exit"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:press"], prompt: "To start the machine, ___ the green button.",
        options: [
          { text: "press", why: "정답. 버튼은 press 합니다." },
          { text: "pour", why: "pour는 액체를 붓는 것입니다." },
          { text: "fill", why: "fill은 그릇을 채우는 것입니다." },
        ],
        answer: 0,
        feedback: fb("버튼을 누르다 = press (a button).", "Press the button.", "press and hold = 길게 누르다.", "Press Enter to continue.", "계속하려면 엔터를 누르세요."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:fill"], sentence: "___ the pot with water and put it on the stove.",
        answers: ["Fill", "fill"], traps: { Pour: "pour 뒤에는 물(액체)이 옵니다: Pour water into the pot.", Put: "with water와 어울리는 동사는 fill입니다." },
        feedback: fb("fill + 그릇 + with + 내용물.", "Fill the pot with water.", "Pour water into the pot.과 구조를 비교하세요.", "Fill the bottle with juice.", "병에 주스를 채워."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:pour"], sentence: "Pour the glass with milk.",
        answers: ["Pour the milk into the glass", "Pour milk into the glass", "Fill the glass with milk"],
        feedback: fb("pour + 액체 + into + 그릇 / fill + 그릇 + with + 액체.", "Pour the milk into the glass.", "목적어가 무엇인지 확인하세요.", "Pour the sauce over the rice.", "소스를 밥 위에 부어."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:remove"], sentence: "Please ___ the plastic cover before you use the phone.",
        answers: ["remove", "take off"], traps: { removed: "please 뒤에는 동사원형입니다.", fill: "비닐을 '제거하다'는 remove입니다." },
        feedback: fb("제거하다 = remove (안내문), take off (일상).", "Remove the cover.", "강세: re-MOVE.", "Remove the pan from the heat.", "팬을 불에서 내리세요."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:emergency-exit"], prompt: "Where should you go if there's a fire in a building?",
        options: [
          { text: "The elevator", why: "화재 시에는 엘리베이터를 쓰면 안 됩니다." },
          { text: "The nearest emergency exit", why: "정답." },
          { text: "The roof", why: "일반적인 안전 지침은 가장 가까운 비상구입니다." },
        ],
        answer: 1,
        feedback: fb("화재 시에는 가장 가까운 비상구(the nearest emergency exit)로.", "Use the nearest emergency exit.", "Don't use the elevator.", "Where's the fire exit?", "비상구가 어디예요?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:warning"], ko: "상자에 있는 경고 문구를 먼저 읽으세요.",
        words: ["Read", "the", "warning", "on", "the", "box", "first"], answers: ["Read the warning on the box first"],
        feedback: fb("명령문 + 목적어 + 장소 + first.", "Read the warning first.", "warning = 경고 / warn = 경고하다.", "There's a warning sign on the door.", "문에 경고 표지가 있어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:pour", "vocab:fill"], source: "컵에 뜨거운 물을 부으세요.",
        answers: ["Pour hot water into the cup", "Pour the hot water into the cup", "Pour hot water into a cup", "Fill the cup with hot water", "Pour some hot water into the cup", "Pour hot water in the cup"],
        feedback: fb("pour A into B = A를 B에 붓다.", "Pour hot water into the cup.", "Fill the cup with hot water.도 가능.", "Pour the batter into the pan.", "반죽을 팬에 부어."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "if vs when", titleKo: "if와 when",
    objective: "반드시 일어날 일은 when, 일어날지 모르는 일은 if로 구별하고, 두 절 모두 미래라도 현재시제를 씁니다.",
    grammarTopicId: "if-vs-when",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:if-vs-when"], sentence: "___ the movie finishes, let's get dinner.",
        answers: ["When", "when", "After", "after"], traps: { If: "영화는 반드시 끝납니다. 확실한 일은 when.", if: "영화는 반드시 끝납니다. 확실한 일은 when." },
        feedback: fb("확실히 일어날 일의 '때' = when.", "When the movie finishes, …", "if를 쓰면 끝날지 모른다는 뜻이 됩니다.", "When I get home, I'll call you.", "집에 도착하면 전화할게."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:if-vs-when"], prompt: "___ I win the lottery, I'll travel around the world.",
        options: [
          { text: "When", why: "복권 당첨은 확실하지 않으므로 if가 자연스럽습니다." },
          { text: "If", why: "정답. 일어날지 모르는 일입니다." },
          { text: "Unless", why: "'당첨되지 않으면 여행한다'는 이상한 뜻이 됩니다." },
        ],
        answer: 1,
        feedback: fb("불확실한 조건 = if.", "If I win the lottery, …", "when이라고 하면 당첨이 확실하다는 농담처럼 들립니다.", "If I have time, I'll help you.", "시간 있으면 도와줄게."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:if-vs-when"], sentence: "When I will arrive, I'll text you.",
        answers: ["When I arrive, I'll text you", "When I arrive I'll text you", "When I arrive, I will text you", "When I get there, I'll text you"],
        feedback: fb("when절에는 미래라도 현재시제.", "When I arrive, I'll text you.", "will은 결과절에만.", "When you finish, call me.", "다 끝나면 전화해."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:if-vs-when"], prompt: "In which sentence can you use BOTH 'if' and 'when'?",
        options: [
          { text: "___ you press this button, the door opens.", why: "정답. 항상 참인 일반적 사실이라 둘 다 가능합니다." },
          { text: "___ I win the lottery, I'll buy a car.", why: "불확실한 일이라 if만 자연스럽습니다." },
          { text: "___ the sun goes down tonight, we'll light a fire.", why: "해는 반드시 지므로 when이 자연스럽습니다." },
        ],
        answer: 0,
        feedback: fb("일반적 사실(제로 조건문)에서는 if = when.", "If/When you press this, the door opens.", "특정 상황에서는 확실성으로 구별합니다.", "If/When water boils, it turns into steam.", "물이 끓으면 수증기가 된다."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:if-vs-when"], sentence: "If it will rain tomorrow, we'll stay home.",
        answers: ["If it rains tomorrow, we'll stay home", "If it rains tomorrow we'll stay home", "If it rains tomorrow, we will stay home"],
        feedback: fb("if절에도 미래라도 현재시제.", "If it rains tomorrow, …", "will은 결과절에만.", "If it snows, the school closes.", "눈이 오면 학교가 문을 닫는다."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:if-vs-when"], instruction: "Change 'if' to the better word (the class definitely ends at 3).", source: "If the class ends, we'll go to the cafe.",
        answers: ["When the class ends, we'll go to the cafe", "When the class ends, we will go to the cafe"],
        feedback: fb("수업은 반드시 끝나므로 when.", "When the class ends, …", "확실 = when, 불확실 = if.", "When summer comes, we'll go to the beach.", "여름이 오면 바다에 갈 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:if-vs-when"], source: "질문이 있으면 저에게 물어보세요.",
        answers: ["If you have any questions, ask me", "If you have any questions, please ask me", "If you have questions, ask me", "If you have a question, ask me", "Ask me if you have any questions", "If you have any questions, you can ask me"],
        feedback: fb("질문이 있을지 모르므로 if.", "If you have any questions, …", "any questions = 질문이 조금이라도.", "If you need help, let me know.", "도움이 필요하면 알려 줘."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: how plants grow", titleKo: "읽기: 식물은 어떻게 자랄까",
    objective: "식물이 자라는 과정을 설명하는 글을 읽고, 순서와 조건(if / when / unless)에 따른 결과를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:zero-conditional"], passage: PLANTS, question: "What happens if you put a seed in dry soil?",
        options: [
          { text: "It grows quickly.", why: "물이 없으면 자라지 않습니다." },
          { text: "Nothing happens.", why: "정답: 'If you put a seed in dry soil, nothing happens.'" },
          { text: "It turns yellow.", why: "노랗게 되는 것은 햇빛이 부족한 잎입니다." },
        ],
        answer: 1,
        feedback: fb("제로 조건문으로 항상 일어나는 결과를 설명합니다.", "If you put a seed in dry soil, nothing happens.", "If + 현재, 현재.", "If you don't water it, it doesn't grow.", "물을 안 주면 안 자라."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: PLANTS, question: "What grows first from a seed?",
        options: [
          { text: "A flower", why: "꽃은 다 자란 뒤에 핍니다." },
          { text: "A root", why: "정답: 'First, a small root goes down into the soil.'" },
          { text: "A leaf", why: "뿌리 다음에 새싹이 올라옵니다." },
        ],
        answer: 1,
        feedback: fb("순서어 First, Then이 과정을 알려 줍니다.", "First, a root … Then a shoot …", "과정 글은 순서어를 찾으며 읽으세요.", "First, the root grows. Then the leaves appear.", "먼저 뿌리가 자라고 그다음 잎이 나온다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: PLANTS, question: "What three things do plants need?",
        options: [
          { text: "Water, soil and flowers", why: "꽃은 필요한 것이 아니라 결과입니다." },
          { text: "Water, sunlight and air", why: "정답: 'Plants need three things to grow: water, sunlight and air.'" },
          { text: "Sunlight, fruit and seeds", why: "열매와 씨는 식물이 만들어 내는 것입니다. 필요한 것은 물, 햇빛, 공기입니다." },
        ],
        answer: 1,
        feedback: fb("콜론(:) 뒤에 목록이 나옵니다.", "need three things: water, sunlight and air", "목록은 A, B and C 형식.", "You need three things: flour, eggs and milk.", "세 가지가 필요해: 밀가루, 달걀, 우유."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:unless"], passage: PLANTS, question: "Why do farmers plant tomato seeds in spring?",
        options: [
          { text: "Because tomato seeds need warm soil", why: "정답: 'tomato seeds need warm soil, so farmers usually plant them in spring.'" },
          { text: "Because it rains a lot in spring", why: "봄비 이야기는 없습니다. tomato seeds need warm soil, so에서 so 앞이 이유입니다." },
          { text: "Because tomatoes need cold weather", why: "따뜻한 흙이 필요하다고 했습니다." },
        ],
        answer: 0,
        feedback: fb("Unless the temperature is right, … 다음 문장이 예시입니다.", "Unless the temperature is right, many seeds don't grow.", "unless = if … not.", "Seeds don't grow unless it's warm.", "따뜻하지 않으면 씨앗이 자라지 않는다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:heat"], passage: PLANTS, question: "What does the last paragraph describe?",
        options: [
          { text: "How to cook tomatoes", why: "토마토는 씨를 심는 예로만 나옵니다. 마지막 문단은 꽃, 열매, 씨로 과정이 다시 시작됨을 설명합니다." },
          { text: "How the life cycle of a plant starts again", why: "정답. 꽃 → 열매 → 새 씨앗 → 다시 시작." },
          { text: "Why leaves are green", why: "그것은 둘째 문단입니다." },
        ],
        answer: 1,
        feedback: fb("마지막 문단은 꽃, 열매, 씨앗으로 이어지는 순환을 설명합니다.", "Then the whole process starts again.", "process = 과정.", "The process takes about two months.", "그 과정은 약 두 달 걸린다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:zero-conditional"], source: "If a plant doesn't get enough sunlight, its leaves turn yellow.",
        answers: ["식물이 햇빛을 충분히 받지 못하면 잎이 노랗게 변한다", "식물이 충분한 햇빛을 받지 못하면 잎이 노랗게 된다", "식물이 햇빛을 충분히 못 받으면 잎이 노래진다", "식물은 햇빛을 충분히 받지 못하면 잎이 노랗게 변한다", "만약 식물이 햇빛을 충분히 받지 못하면 그 잎이 노랗게 변한다"],
        feedback: fb("turn + 색깔 = ~색으로 변하다.", "its leaves turn yellow", "its = 그것의 (it's와 구별).", "The leaves turn red in autumn.", "가을에 잎이 빨갛게 변한다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: safety instructions", titleKo: "듣기: 안전 안내 방송",
    objective: "호텔의 화재 안전 안내 방송을 듣고 조건별 행동 지침(if / when / unless)을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:warning"],
        audio: "Welcome to the hotel. Please listen to these safety instructions.",
        answers: ["Welcome to the hotel. Please listen to these safety instructions", "Welcome to the hotel Please listen to these safety instructions", "Welcome to the hotel. Please listen to these safety instructions."],
        feedback: fb("safety instructions = 안전 수칙.", "listen to these safety instructions", "listen to + 대상.", "Please read the instructions.", "설명서를 읽어 주세요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:if-vs-when"],
        audio: "When you hear the fire alarm, leave your room immediately.", options: ["Wait in your room.", "Leave your room right away.", "Call the front desk first."], answers: ["Leave your room right away."],
        feedback: fb("immediately = right away (즉시).", "When you hear the alarm, leave immediately.", "결과절이 명령문입니다.", "Leave the building immediately.", "즉시 건물을 떠나세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:emergency-exit"],
        audio: "Don't use the elevator. Use the stairs and go to the nearest emergency exit.", options: ["Use the elevator.", "Use the stairs.", "Stay on your floor."], answers: ["Use the stairs."],
        feedback: fb("Don't use … / Use …: 금지와 지시를 대비해서 들으세요.", "Use the stairs and go to the nearest exit.", "nearest = 가장 가까운.", "Take the stairs, not the elevator.", "엘리베이터 말고 계단을 이용하세요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:zero-conditional"],
        audio: "If there's smoke, stay low and cover your mouth.",
        answers: ["If there's smoke, stay low and cover your mouth", "If there's smoke stay low and cover your mouth", "If there is smoke, stay low and cover your mouth"],
        feedback: fb("If + 현재, 명령문: 조건별 행동 지침.", "If there's smoke, stay low.", "stay low = 몸을 낮추다.", "If you feel dizzy, sit down.", "어지러우면 앉으세요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:unless"],
        audio: "Do not go back into the building unless a firefighter tells you it's safe.", options: ["You can go back in when you want.", "You can go back in only if a firefighter says it's safe.", "You can never go back in."], answers: ["You can go back in only if a firefighter says it's safe."],
        feedback: fb("unless = if … not: 소방관이 안전하다고 하지 않으면 들어가지 마세요.", "Don't go back unless a firefighter tells you it's safe.", "unless 뒤 긍정문.", "Don't open the door unless you know who it is.", "누군지 모르면 문을 열지 마."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:zero-conditional"],
        target: "What should people do if there's an earthquake?", promptKo: "지진이 났을 때의 행동 수칙을 If + 현재, 명령문 또는 unless를 써서 두 가지 말하세요.",
        requirements: [
          { pattern: "\\b(if|when|unless)\\b", label: "if / when / unless" },
          { pattern: "\\b(get|go|stay|hold|cover|don't|do not|move|use|turn|leave|protect|wait)\\b", label: "명령문 동사" },
        ],
        feedback: fb("If + 현재, 명령문으로 행동 지침을 말합니다.", "If the ground shakes, get under a table.", "Don't … unless …로 금지를 덧붙여 보세요.", "If the ground shakes, get under a table and hold on. Don't go outside unless it stops.", "땅이 흔들리면 탁자 밑에 들어가 꽉 잡으세요. 멈추지 않으면 밖에 나가지 마세요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a how-to guide", titleKo: "쓰기: 방법 안내문",
    objective: "간단한 일(요리, 식물 키우기, 기기 사용 등)의 방법을 순서어, 명령문, 조건문을 사용해 단계별 안내문으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:if-vs-when"], prompt: "Which is the best step for a how-to guide?",
        options: [
          { text: "Maybe you can boil some water if you want.", why: "안내문은 짧고 분명한 명령문이 좋습니다." },
          { text: "When the water boils, add the pasta.", why: "정답. 시점(when) + 명령문으로 분명합니다." },
          { text: "I boiled water and added pasta.", why: "경험담이지 안내문이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("안내문 = 순서어 / when / if + 명령문.", "When …, add … / If …, …", "주어 없이 동사로 시작합니다.", "When it's golden, turn it over.", "노릇해지면 뒤집으세요."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:unless"], sentence: "Don't add salt unless you don't like it salty.",
        answers: ["Don't add salt unless you like it salty", "Do not add salt unless you like it salty"],
        feedback: fb("unless 뒤에는 긍정문.", "Don't add salt unless you like it salty.", "unless = if … not.", "Don't call me unless it's important.", "중요한 일 아니면 전화하지 마."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:zero-conditional", "grammar:if-vs-when", "grammar:unless"],
        prompt: "Write a short how-to guide (6–8 sentences).",
        promptKo: "간단한 일을 하는 방법을 6~8문장의 안내문으로 쓰세요. 순서어(First / Then / Finally), 명령문, when 또는 if 조건문, unless나 Don't로 된 주의 사항을 넣으세요.",
        minWords: 50,
        requirements: [
          { pattern: "\\b(first|then|next|after that|finally)\\b", label: "순서어" },
          { pattern: "\\b(when|if)\\b", label: "when / if" },
          { pattern: "\\b(unless|don't|do not|never)\\b", label: "주의 사항 (unless / Don't)" },
          { pattern: "\\b(pour|add|put|press|remove|fill|mix|wait|cut|boil|turn|water|leave|take|open)\\b", label: "명령문 동사" },
        ],
        sample: "How to make perfect instant noodles. First, fill a small pot with 550 ml of water and heat it. When the water boils, add the noodles and the soup powder. Then cook them for about four minutes. If you like soft noodles, cook them for one more minute. Don't add cold water unless the soup is too salty. When the noodles are ready, remove the pot from the heat. Finally, pour everything into a big bowl and enjoy!",
        feedback: fb("제목 → 순서어 + 명령문 → 조건(when / if) → 주의 사항(Don't / unless) 순서로 쓰면 따라 하기 쉬운 안내문이 됩니다.", "First, … When …, … If …, … Don't … unless …", "when / if / unless절에는 미래라도 현재시제.", "If the soil is dry, water the plant.", "흙이 마르면 식물에 물을 주세요."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "unless", titleKo: "unless (~하지 않으면)",
    objective: "unless를 if … not의 뜻으로 쓰고, unless 뒤에는 긍정문을 써서 규칙과 경고를 말합니다.",
    grammarTopicId: "unless",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:unless"], sentence: "You can't log in ___ you have a password.",
        answers: ["unless"], traps: { if: "'비밀번호가 있으면 로그인 못 한다'는 반대 뜻이 됩니다.", when: "뜻이 맞지 않습니다. 비밀번호가 없으면 = unless." },
        feedback: fb("unless = if … not: 비밀번호가 없으면 로그인 못 한다.", "You can't log in unless you have a password.", "unless 뒤 긍정문.", "You can't enter unless you have a ticket.", "표가 없으면 들어갈 수 없어."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:unless"], prompt: "Which means the same as 'Unless you hurry, you'll be late'?",
        options: [
          { text: "If you hurry, you'll be late.", why: "unless는 '~하지 않으면'이므로 If you don't hurry로 바꿔야 합니다. not이 빠져 뜻이 반대입니다." },
          { text: "If you don't hurry, you'll be late.", why: "정답. unless = if … not." },
          { text: "When you hurry, you'll be late.", why: "when으로 바꾸면 '서두를 때 늦는다'가 됩니다. unless는 if … not입니다." },
        ],
        answer: 1,
        feedback: fb("unless + 긍정 = if + 부정.", "unless you hurry = if you don't hurry", "not을 빼고 바꿉니다.", "Unless it rains = If it doesn't rain", "비가 오지 않으면"),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:unless"], sentence: "Unless you don't study, you won't pass.",
        answers: ["Unless you study, you won't pass", "Unless you study you won't pass", "If you don't study, you won't pass", "Unless you study, you will not pass"],
        feedback: fb("unless 안에 이미 not의 뜻이 있습니다.", "Unless you study, …", "이중 부정을 피하세요.", "Unless you practice, you won't improve.", "연습하지 않으면 늘지 않아."),
      },
      {
        id: `${U}-l10-e4`, type: "fill", tags: ["grammar:unless"], sentence: "We'll eat outside unless it ___ tomorrow.",
        answers: ["rains"], traps: { "will rain": "unless절에는 미래라도 현재시제입니다.", rain: "주어 it은 3인칭 단수: rains." },
        feedback: fb("unless절 = 미래라도 현재시제.", "unless it rains", "unless it will rain ✗.", "I'll go unless I'm busy.", "바쁘지 않으면 갈게."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:unless"], prompt: "Which sign uses 'unless' correctly?",
        options: [
          { text: "Do not enter unless you are staff.", why: "정답. 직원이 아니면 들어오지 마세요." },
          { text: "Do not enter unless you aren't staff.", why: "이중 부정으로 뜻이 이상해집니다." },
          { text: "Do not enter unless staff will come.", why: "unless절에 will을 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("안내문: Don't … unless + 긍정문.", "Do not enter unless you are staff.", "= if you are not staff.", "No parking unless you have a permit.", "허가증이 없으면 주차 금지."),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:unless"], instruction: "Rewrite with 'unless'.", source: "Plants die if they don't get water.",
        answers: ["Plants die unless they get water", "Unless plants get water, they die", "Unless they get water, plants die"],
        feedback: fb("if they don't get → unless they get.", "Plants die unless they get water.", "not을 빼는 것을 잊지 마세요.", "I can't sleep if it isn't dark. → I can't sleep unless it's dark.", "어둡지 않으면 잠을 못 자."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:unless"], source: "응급 상황이 아니면 이 버튼을 누르지 마세요.",
        answers: ["Don't press this button unless it's an emergency", "Do not press this button unless it's an emergency", "Don't press this button unless it is an emergency", "Do not press this button unless it is an emergency", "Unless it's an emergency, don't press this button", "Unless it is an emergency, do not press this button", "Don't push this button unless it's an emergency"],
        feedback: fb("Don't + 동사 + unless + 긍정문.", "Don't press … unless it's an emergency.", "if it's not an emergency도 같은 뜻.", "Don't call me unless it's urgent.", "급한 일 아니면 전화하지 마."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 16 exam", titleKo: "16단원 시험",
    objective: "A2 16단원의 과학·안내 어휘, 제로 조건문, if와 when, unless, 조건문 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:zero-conditional"], sentence: "If you mix blue and yellow, you ___ green.",
        answers: ["get", "make"], traps: { got: "항상 참인 사실은 현재시제입니다.", "will get": "제로 조건문은 현재 + 현재가 기본입니다." },
        feedback: fb("제로 조건문: If + 현재, 현재.", "If you mix …, you get …", "과학적 사실, 일반적 진리.", "If you heat ice, it melts.", "얼음을 가열하면 녹는다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:if-vs-when"], prompt: "___ I get home tonight, I'll send you the file.",
        options: [
          { text: "When", why: "정답. 오늘 밤 집에 가는 것은 확실합니다." },
          { text: "Unless", why: "'집에 가지 않으면'이라는 이상한 뜻이 됩니다." },
          { text: "If", why: "집에 가는 것은 확실한 일이라 when이 자연스럽습니다." },
        ],
        answer: 0,
        feedback: fb("확실한 일 = when.", "When I get home, …", "when절에는 현재시제.", "When I finish work, I'll call you.", "일 끝나면 전화할게."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:unless"], sentence: "Don't open the door unless you don't know the person.",
        answers: ["Don't open the door unless you know the person", "Do not open the door unless you know the person", "Don't open the door if you don't know the person"],
        feedback: fb("unless 뒤에는 긍정문.", "unless you know the person", "= if you don't know the person.", "Don't touch it unless you're sure.", "확실하지 않으면 만지지 마."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:float"], sentence: "Ice ___ on water because it is lighter.",
        answers: ["floats"], traps: { sinks: "얼음은 물보다 가벼워 가라앉지 않습니다.", float: "주어 ice는 3인칭 단수입니다." },
        feedback: fb("float ↔ sink.", "Ice floats on water.", "과학적 사실 = 현재시제 + -s.", "Stones sink in water.", "돌은 물에 가라앉는다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:pour"], prompt: "Choose the correct instruction.",
        options: [
          { text: "Pour the cup with tea.", why: "pour 뒤에는 액체가 옵니다." },
          { text: "Fill the cup with tea.", why: "정답. fill + 그릇 + with + 내용물." },
          { text: "Fill tea into the cup.", why: "fill의 목적어는 그릇입니다." },
        ],
        answer: 1,
        feedback: fb("fill + 그릇 + with / pour + 액체 + into.", "Fill the cup with tea. / Pour tea into the cup.", "목적어 자리를 확인하세요.", "Fill the bottle with water.", "병에 물을 채워."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:unless"], instruction: "Rewrite with 'unless'.", source: "If you don't hurry, you'll miss the train.",
        answers: ["Unless you hurry, you'll miss the train", "You'll miss the train unless you hurry", "Unless you hurry, you will miss the train", "You will miss the train unless you hurry"],
        feedback: fb("if you don't hurry → unless you hurry.", "Unless you hurry, …", "앞에 오면 쉼표.", "Unless you leave now, you'll be late.", "지금 안 나가면 늦을 거야."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:if-clause-intonation"],
        audio: "Unless it rains, we'll play outside.", options: ["If it rains, we'll play outside.", "Unless it rains, we'll play outside."], answers: ["Unless it rains, we'll play outside."],
        feedback: fb("unLESS의 둘째 음절 강세와 [언레싯] 연음을 들으세요.", "unLESS it RAINS ↗ | we'll PLAY outSIDE ↘", "if와 unless는 뜻이 반대입니다.", "If it rains, we'll stay inside.", "비가 오면 안에 있을 거야."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: PLANTS, question: "What can happen if a plant gets too much water?",
        options: [
          { text: "Its roots can die.", why: "정답: 'If it gets too much water, its roots can die.'" },
          { text: "It grows faster.", why: "더 빨리 자란다는 말은 없습니다. If it gets too much water 뒤에 its roots can die가 나옵니다." },
          { text: "Its flowers turn into fruit.", why: "그것은 다 자란 식물의 과정입니다." },
        ],
        answer: 0,
        feedback: fb("too much = 너무 많은 (부정적).", "If it gets too much water, its roots can die.", "water를 너무 많이 줘도 문제입니다.", "Don't water it too much.", "물을 너무 많이 주지 마."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:if-clause-intonation", "speaking"],
        target: "If you hear the alarm, use the nearest exit.",
        feedback: fb("alarm 뒤에서 살짝 올리고 쉰 다음, 결과절은 내려 말하세요.", "If you HEAR the aLARM ↗ | USE the NEARest EXit ↘", "nearest_exit [니어리스텍싯]으로 연결.", "If you smell smoke, call 119.", "연기 냄새가 나면 119에 전화하세요."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:zero-conditional", "vocab:freeze"], source: "물은 너무 추우면 언다.",
        answers: ["Water freezes if it's too cold", "Water freezes if it is too cold", "If it's too cold, water freezes", "If it is too cold, water freezes", "Water freezes when it's too cold", "Water freezes when it is too cold", "When it's too cold, water freezes", "If it's very cold, water freezes", "Water freezes if it's very cold"],
        feedback: fb("과학적 사실 = 제로 조건문.", "Water freezes if it's too cold.", "if와 when 둘 다 가능합니다.", "Ice melts if it's warm.", "따뜻하면 얼음이 녹는다."),
      },
    ],
  },
];
