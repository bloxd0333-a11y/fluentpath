import type { GrammarTopic } from "./types";
import { extraGrammar } from "./extra";

export const grammarTopics: GrammarTopic[] = [
  {
    id: "be-verb",
    level: "A1",
    title: "The verb be (am / is / are)",
    titleKo: "be동사 (am / is / are)",
    concept:
      "be동사는 영어에서 가장 기본이 되는 동사로, '~이다', '~에 있다', '~한 상태이다'라는 뜻을 나타냅니다. 무언가가 '무엇인지', '어떤 상태인지', '어디에 있는지'를 말할 때 사용하며, 자기소개처럼 아주 처음 배우는 문장부터 바로 필요합니다.",
    structure: {
      formulas: [
        "주어 + am / is / are + 명사 (I am a student.)",
        "주어 + am / is / are + 형용사 (She is tired.)",
        "주어 + am / is / are + 장소 표현 (They are at home.)",
      ],
      parts: [
        { label: "Subject (주어)", ko: "문장의 주인공: I, you, he, she, it, we, they, 또는 명사" },
        { label: "be verb (동사)", ko: "주어에 따라 am / is / are 중 하나를 고릅니다" },
        { label: "Complement (보어)", ko: "주어가 무엇인지, 어떤 상태인지 설명하는 명사나 형용사" },
      ],
      wordOrder:
        "영어는 '주어 → 동사 → 나머지'의 순서가 고정되어 있습니다. 한국어처럼 '나는 학생이다'에서 '이다'가 맨 끝에 오는 것이 아니라, 'I am a student'처럼 동사가 주어 바로 뒤에 옵니다.",
    },
    explanation: [
      {
        heading: "주어에 따라 모양이 바뀝니다",
        body:
          "be동사는 주어에 따라 형태가 정해집니다. I 뒤에는 항상 am, he·she·it이나 단수 명사(my mom, the book) 뒤에는 is, you·we·they나 복수 명사(my friends) 뒤에는 are를 씁니다. 한국어의 '~이다'는 주어가 누구든 모양이 같지만, 영어는 주어와 동사의 짝을 반드시 맞춰야 합니다. 이것을 '주어-동사 일치'라고 하며, 앞으로 배울 거의 모든 문법의 기초가 됩니다. 특히 you는 한 명이든 여러 명이든 항상 are를 쓴다는 점을 기억하세요.",
      },
      {
        heading: "한국어에는 없는 '이다'가 꼭 필요합니다",
        body:
          "한국어에서는 '나 피곤해', '그녀는 집에'처럼 '이다'나 '있다'를 생략하거나 형용사 자체가 서술어 역할을 합니다. 하지만 영어의 형용사(tired, happy)나 장소 표현(at home)은 혼자서 서술어가 될 수 없습니다. 그래서 'I tired'가 아니라 반드시 'I am tired'라고 해야 합니다. 한국인 학습자가 가장 자주 빠뜨리는 것이 바로 이 be동사이므로, 형용사로 상태를 말할 때는 '주어 + be + 형용사'를 하나의 덩어리로 기억하는 것이 좋습니다.",
      },
      {
        heading: "be동사의 세 가지 의미",
        body:
          "be동사는 문맥에 따라 세 가지 의미로 해석됩니다. 첫째, '~이다'라는 정체나 신분입니다(He is a doctor.). 둘째, '~하다'라는 상태나 감정입니다(I am happy.). 셋째, '~에 있다'라는 위치입니다(The bank is on the corner.). 한국어에서는 이 세 가지를 '이다', '하다', '있다'처럼 서로 다른 말로 표현하지만, 영어에서는 모두 같은 be동사 하나로 해결됩니다. 그래서 문장을 영어로 옮길 때 '이다/하다/있다' 중 무엇이든 주어의 상태나 위치를 설명하는 말이라면 먼저 be동사를 떠올리면 됩니다. 반대로 '먹다, 가다, 좋아하다'처럼 구체적인 행동을 나타내는 말은 일반동사를 쓰고 be동사를 함께 쓰지 않습니다.",
      },
      {
        heading: "부정문, 의문문, 줄임말",
        body:
          "부정문은 be동사 바로 뒤에 not을 붙입니다(I am not busy. / He is not here.). 의문문은 be동사를 주어 앞으로 보내면 됩니다(Are you a student? / Is she Korean?). 다른 동사처럼 do를 쓰지 않는다는 점이 중요합니다. 일상 대화에서는 I'm, you're, he's, isn't, aren't 같은 줄임말을 훨씬 많이 씁니다. 단, 'am not'은 'amn't'로 줄이지 않고 I'm not으로만 줄입니다. 짧게 대답할 때는 'Yes, I am.'처럼 줄이지 않은 형태를 쓰며 'Yes, I'm.'은 틀린 표현입니다.",
      },
    ],
    examples: [
      { en: "I am a student.", ko: "나는 학생이다.", note: "주어가 I이므로 am을 씁니다. 직업·신분은 'be + a/an + 명사'로 말합니다." },
      { en: "She is from Busan.", ko: "그녀는 부산 출신이다.", note: "출신은 'be from + 장소'로 표현합니다. 주어가 she이므로 is." },
      { en: "We are tired today.", ko: "우리는 오늘 피곤하다.", note: "형용사 tired는 혼자 서술어가 될 수 없어 are가 필요합니다." },
      { en: "My keys are on the table.", ko: "내 열쇠는 탁자 위에 있다.", note: "복수 명사 주어(keys) → are. 위치를 말할 때도 be동사를 씁니다." },
      { en: "Is he your brother?", ko: "그가 너의 형(오빠)이니?", note: "의문문은 be동사를 주어 앞으로 옮깁니다. do를 쓰지 않습니다." },
      { en: "I'm not hungry.", ko: "나는 배고프지 않다.", note: "부정은 be 뒤에 not. I am not은 I'm not으로 줄입니다." },
    ],
    mistakes: [
      { wrong: "I tired.", right: "I am tired.", why: "형용사는 혼자 동사 역할을 할 수 없습니다. be동사가 꼭 필요합니다." },
      { wrong: "She are my friend.", right: "She is my friend.", why: "he/she/it과 단수 명사 뒤에는 is를 씁니다." },
      { wrong: "Do you are a teacher?", right: "Are you a teacher?", why: "be동사 의문문에는 do를 쓰지 않고 be동사를 앞으로 보냅니다." },
      { wrong: "Yes, I'm.", right: "Yes, I am.", why: "짧은 대답의 끝에서는 줄임말을 쓰지 않습니다." },
    ],
    comparison: {
      title: "be동사 vs 일반동사",
      headers: ["be동사 (am/is/are)", "일반동사 (like, go, have…)"],
      rows: [
        { a: "상태·정체·위치: I am happy.", b: "행동·습관: I like music." },
        { a: "의문문: Are you busy?", b: "의문문: Do you like coffee?" },
        { a: "부정문: She is not here.", b: "부정문: She does not live here." },
        { a: "한 문장에 하나만: I am study ✗", b: "be와 함께 쓰지 않음: I am like ✗" },
      ],
      summary:
        "한 문장에는 기본적으로 동사가 하나입니다. '무엇이다/어떤 상태이다'면 be동사, '무엇을 한다'면 일반동사를 고르세요. 'I am like coffee'처럼 둘을 섞는 실수가 매우 흔합니다.",
    },
  },
  {
    id: "present-simple",
    level: "A1",
    title: "Present simple (habits and facts)",
    titleKo: "현재시제 (습관과 사실)",
    concept:
      "현재시제(present simple)는 지금 이 순간의 행동보다는 반복되는 습관, 일상, 변하지 않는 사실, 일정표를 말할 때 쓰는 시제입니다. '나는 매일 아침 커피를 마신다', '물은 100도에서 끓는다'처럼 시간에 크게 상관없이 '늘 그렇다'는 내용을 표현합니다.",
    structure: {
      formulas: [
        "I / you / we / they + 동사원형 (I work.)",
        "he / she / it + 동사원형 + -s / -es (She works.)",
        "부정: 주어 + do not / does not + 동사원형",
        "의문: Do / Does + 주어 + 동사원형 ~?",
      ],
      parts: [
        { label: "Subject (주어)", ko: "행동하는 사람이나 사물" },
        { label: "Verb (동사)", ko: "3인칭 단수 주어일 때만 -s/-es를 붙입니다" },
        { label: "Object / Adverb", ko: "목적어(coffee)와 빈도부사(always, usually, often)" },
      ],
      wordOrder:
        "빈도부사(always, usually, often, sometimes, never)는 일반동사 앞, be동사 뒤에 둡니다: I usually walk. / She is always late.",
    },
    explanation: [
      {
        heading: "언제 쓰나요?",
        body:
          "현재시제는 크게 세 가지 상황에서 씁니다. 첫째, 습관과 일상입니다(I get up at seven.). 둘째, 일반적인 사실이나 진리입니다(The sun rises in the east.). 셋째, 정해진 일정입니다(The train leaves at 9.). 한국어로 '~한다'라고 번역되지만, 한국어의 '~한다'는 지금 하고 있는 일에도 쓰기 때문에 주의해야 합니다. '나 지금 밥 먹어'는 영어로 현재진행형 'I'm eating now'가 자연스럽고, 'I eat now'는 어색합니다. 현재시제는 '지금 이 순간'이 아니라 '평소에'라는 느낌이라고 기억하세요.",
      },
      {
        heading: "3인칭 단수 -s 규칙",
        body:
          "주어가 he, she, it이거나 단수 명사(my father, the shop)일 때 동사 끝에 -s를 붙입니다. 대부분은 -s만 붙이지만(work → works), -s, -sh, -ch, -x, -o로 끝나면 -es(watch → watches, go → goes), '자음 + y'로 끝나면 y를 i로 바꾸고 -es(study → studies)를 붙입니다. have는 예외로 has가 됩니다. 이 -s는 의미에는 큰 영향이 없지만, 빠뜨리면 원어민에게 바로 문법 오류로 들리기 때문에 정확도를 보여주는 중요한 표시입니다.",
      },
      {
        heading: "빈도부사와 시간 표현",
        body:
          "현재시제는 얼마나 자주 하는지를 알려 주는 빈도부사와 함께 쓰일 때 가장 자연스럽습니다. always(항상), usually(보통), often(자주), sometimes(가끔), rarely(드물게), never(절대 ~않다) 순서로 빈도가 줄어듭니다. 빈도부사는 일반동사 앞(I often cook.), be동사 뒤(He is often late.)에 둡니다. every day, on Mondays, twice a week 같은 시간 표현은 보통 문장 끝에 옵니다(I go swimming twice a week.). never는 그 자체가 부정의 뜻이므로 don't와 함께 쓰지 않습니다. 'I don't never eat breakfast'가 아니라 'I never eat breakfast'라고 해야 합니다. 이런 표현들이 보이면 현재시제를 쓰라는 강력한 신호라고 생각하세요.",
      },
      {
        heading: "부정문과 의문문에서는 do / does",
        body:
          "일반동사의 부정문과 의문문에는 조동사 do 또는 does가 필요합니다. 주어가 3인칭 단수이면 does를 쓰는데, 이때 -s는 does가 가져가므로 뒤의 동사는 원형으로 돌아갑니다. 즉 'She doesn't works'가 아니라 'She doesn't work', 'Does he likes?'가 아니라 'Does he like?'입니다. -s는 한 문장에 한 번만 붙는다고 생각하면 쉽습니다. 대답은 'Yes, she does. / No, she doesn't.'처럼 do/does로 짧게 합니다.",
      },
    ],
    examples: [
      { en: "I drink coffee every morning.", ko: "나는 매일 아침 커피를 마신다.", note: "every morning이 반복되는 습관을 보여 줍니다." },
      { en: "My sister works at a hospital.", ko: "내 여동생은 병원에서 일한다.", note: "3인칭 단수 주어 → works. 현재의 직업·상황도 현재시제." },
      { en: "Water boils at 100 degrees.", ko: "물은 100도에서 끓는다.", note: "변하지 않는 과학적 사실입니다." },
      { en: "He doesn't eat meat.", ko: "그는 고기를 먹지 않는다.", note: "does가 -s를 가져가므로 eat은 원형." },
      { en: "Do you live near here?", ko: "이 근처에 사세요?", note: "일반동사 의문문은 Do + 주어 + 동사원형." },
      { en: "The bus leaves at 8:15.", ko: "버스는 8시 15분에 출발한다.", note: "정해진 시간표는 현재시제로 말합니다." },
    ],
    mistakes: [
      { wrong: "She work in Seoul.", right: "She works in Seoul.", why: "3인칭 단수 주어에는 동사에 -s를 붙입니다." },
      { wrong: "He doesn't likes pizza.", right: "He doesn't like pizza.", why: "does 뒤에는 동사원형. -s는 한 번만." },
      { wrong: "I am go to school every day.", right: "I go to school every day.", why: "be동사와 일반동사를 함께 쓰지 않습니다." },
      { wrong: "I eat lunch now.", right: "I'm eating lunch now.", why: "지금 진행 중인 일은 현재진행형을 씁니다." },
    ],
    comparison: {
      title: "현재시제 vs 현재진행형",
      headers: ["현재시제 (I work)", "현재진행형 (I am working)"],
      rows: [
        { a: "평소의 습관: I walk to work.", b: "지금 하는 중: I'm walking to work now." },
        { a: "영구적 사실: She lives in Seoul.", b: "일시적 상황: She's living with friends this month." },
        { a: "신호어: always, usually, every day", b: "신호어: now, right now, at the moment" },
      ],
      summary: "'평소에 늘'이면 현재시제, '지금 이 순간 또는 잠시 동안'이면 현재진행형입니다.",
    },
  },
  {
    id: "present-perfect",
    level: "B1",
    title: "Present perfect",
    titleKo: "현재완료 (have / has + 과거분사)",
    concept:
      "현재완료는 과거에 일어난 일이 현재와 연결되어 있을 때 쓰는 시제입니다. 이름은 '현재'완료이지만, 실제로 말하는 내용은 '과거의 일 + 지금의 관점'입니다. 언제 일어났는지보다 그 일이 지금 어떤 의미를 갖는지에 초점을 둡니다.",
    structure: {
      formulas: [
        "주어 + have / has + 과거분사(p.p.)",
        "부정: 주어 + have / has + not + 과거분사",
        "의문: Have / Has + 주어 + 과거분사 ~?",
      ],
      parts: [
        { label: "Subject (주어)", ko: "I/you/we/they → have, he/she/it → has" },
        { label: "Auxiliary have/has (조동사)", ko: "시제를 만드는 조동사. '가지다'라는 뜻이 아닙니다" },
        { label: "Past participle (과거분사)", ko: "규칙동사는 -ed(worked), 불규칙동사는 따로 외웁니다(go → gone, see → seen)" },
      ],
      wordOrder:
        "ever, never, already, just는 보통 have/has와 과거분사 사이에 들어갑니다: I have just finished. / Have you ever been to Jeju? yet은 문장 끝에 옵니다.",
    },
    explanation: [
      {
        heading: "과거와 현재를 잇는 시제",
        body:
          "한국어에는 현재완료에 정확히 대응하는 시제가 없어서 많은 한국인 학습자가 어려워합니다. 'I lost my key'와 'I have lost my key'는 모두 '열쇠를 잃어버렸다'로 번역되지만 느낌이 다릅니다. 과거시제는 '과거에 잃어버렸다'는 사실만 말하고 지금은 찾았는지 알 수 없습니다. 현재완료는 '잃어버려서 지금 열쇠가 없다'는 현재 상황을 함께 전달합니다. 즉, 현재완료를 쓰는 사람의 시선은 과거가 아니라 지금에 있습니다.",
      },
      {
        heading: "네 가지 주요 용법: 경험, 완료, 계속, 결과",
        body:
          "첫째, 경험은 '지금까지 살면서 ~해 본 적이 있다'는 뜻으로 ever, never, before, once 등과 자주 씁니다(I have been to Japan twice.). 둘째, 완료는 '방금·이미 ~했다'로 just, already, yet과 어울립니다(She has already left.). 셋째, 계속은 과거에 시작된 일이 지금까지 이어지는 경우로 for와 since가 핵심입니다(I have lived here for three years.). 넷째, 결과는 과거 행동의 결과가 지금 남아 있는 경우입니다(He has gone to London. → 그래서 지금 여기 없다). 특히 has been to(가 본 적이 있다, 지금은 돌아옴)와 has gone to(가 버렸다, 지금 거기 있음)의 차이는 시험에도 자주 나옵니다.",
      },
      {
        heading: "since와 for, 그리고 함께 쓸 수 없는 표현",
        body:
          "for 뒤에는 기간(for two hours, for ten years)이, since 뒤에는 시작 시점(since 2020, since Monday, since I was a child)이 옵니다. 또 하나 중요한 규칙은 현재완료가 yesterday, last week, in 2019, ago처럼 '끝난 과거 시점'을 나타내는 표현과 함께 쓰일 수 없다는 점입니다. 'I have seen him yesterday'는 틀린 문장입니다. 특정한 과거 시점을 말하는 순간 시선이 과거로 이동하므로 과거시제(I saw him yesterday)를 써야 합니다. 반대로 today, this week처럼 아직 끝나지 않은 시간과는 현재완료를 쓸 수 있습니다.",
      },
    ],
    examples: [
      { en: "I have lived in Germany for three years.", ko: "나는 3년째 독일에 살고 있다.", note: "계속 용법: 3년 전에 시작해 지금도 살고 있습니다. for + 기간." },
      { en: "Have you ever tried kimchi stew?", ko: "김치찌개 먹어 본 적 있어요?", note: "경험 용법: 지금까지의 인생 전체를 묻습니다. 언제인지는 중요하지 않습니다." },
      { en: "She has just finished her report.", ko: "그녀는 방금 보고서를 끝냈다.", note: "완료 용법: just가 '바로 조금 전'을 강조하며 결과가 지금 중요합니다." },
      { en: "They haven't arrived yet.", ko: "그들은 아직 도착하지 않았다.", note: "완료 용법의 부정. yet은 부정문·의문문 끝에 옵니다." },
      { en: "He has gone to Busan.", ko: "그는 부산에 가 버렸다(지금 여기 없다).", note: "결과 용법: 간 결과로 지금 부산에 있습니다. has been to와 비교하세요." },
      { en: "We have known each other since 2015.", ko: "우리는 2015년부터 알고 지냈다.", note: "since + 시작 시점. know처럼 상태 동사는 진행형 대신 현재완료로 '계속'을 나타냅니다." },
    ],
    mistakes: [
      { wrong: "I have seen that movie last week.", right: "I saw that movie last week.", why: "last week처럼 끝난 과거 시점이 있으면 과거시제를 씁니다." },
      { wrong: "I live here since 2020.", right: "I have lived here since 2020.", why: "과거부터 지금까지의 계속은 현재시제가 아니라 현재완료입니다." },
      { wrong: "She has went home.", right: "She has gone home.", why: "have/has 뒤에는 과거형(went)이 아니라 과거분사(gone)가 옵니다." },
      { wrong: "I have lived here since three years.", right: "I have lived here for three years.", why: "기간에는 for, 시작 시점에는 since를 씁니다." },
    ],
    comparison: {
      title: "has been to vs has gone to",
      headers: ["has been to", "has gone to"],
      rows: [
        { a: "가 본 적이 있다 (경험)", b: "가 버렸다 (결과)" },
        { a: "지금은 돌아와 있음", b: "지금 그곳에 있거나 가는 중" },
        { a: "She has been to Paris twice.", b: "She has gone to Paris. (그래서 지금 없음)" },
      ],
      summary: "been은 '다녀온' 경험, gone은 '떠나서 아직 안 돌아온' 결과입니다.",
    },
  },
  {
    id: "pp-vs-past",
    level: "B1",
    title: "Present perfect vs past simple",
    titleKo: "현재완료 vs 과거시제",
    concept:
      "현재완료와 과거시제는 모두 과거에 일어난 일을 말하지만, 말하는 사람의 시선이 다릅니다. 과거시제는 이미 끝나 버린 과거의 한 시점을 바라보고, 현재완료는 지금의 시점에서 과거를 되돌아봅니다. 이 차이를 이해하면 두 시제를 자연스럽게 구별할 수 있습니다.",
    structure: {
      formulas: [
        "과거시제: 주어 + 동사의 과거형 (+ 끝난 시점)",
        "현재완료: 주어 + have / has + 과거분사 (+ 지금까지)",
      ],
      parts: [
        { label: "Finished time", ko: "yesterday, last year, in 2010, two days ago, when I was a child → 과거시제" },
        { label: "Unfinished time", ko: "today, this week, so far, ever, since, for (지금까지) → 현재완료 가능" },
        { label: "No time mentioned", ko: "시점 없이 경험·결과를 말하면 보통 현재완료" },
      ],
      wordOrder:
        "대화는 흔히 현재완료로 주제를 꺼낸 뒤, 구체적인 내용은 과거시제로 이어 갑니다: Have you been to Jeju? — Yes, I went there last summer.",
    },
    explanation: [
      {
        heading: "핵심은 '시점'과 '현재와의 관련성'",
        body:
          "가장 확실한 기준은 문장에 끝난 과거 시점이 있는지입니다. yesterday, last month, in 2019, two years ago, when I was young 같은 표현이 있으면 무조건 과거시제를 씁니다. 반대로 시점을 밝히지 않고 '그런 일이 있었다'는 사실이나 그 결과가 지금 중요하다면 현재완료를 씁니다. 예를 들어 'I've lost my phone'은 '휴대폰을 잃어버려서 지금 없다'는 현재 상황을 알리는 말이고, 'I lost my phone last week'는 지난주에 일어난 사건을 보고하는 말입니다.",
      },
      {
        heading: "기간과 사람의 생존 여부",
        body:
          "for와 함께 쓸 때도 의미가 달라집니다. 'I lived in Seoul for five years'는 서울에서 5년 살았지만 지금은 살지 않는다는 뜻이고, 'I have lived in Seoul for five years'는 5년 전부터 지금까지 계속 서울에 산다는 뜻입니다. 경험을 말할 때도 비슷합니다. 'My grandfather visited Paris three times'는 할아버지가 돌아가셨거나 더 이상 그런 경험을 추가할 수 없는 상황을 암시할 수 있고, 'My grandfather has visited Paris three times'는 앞으로도 경험이 늘어날 수 있는 살아 있는 시간 범위를 말합니다.",
      },
      {
        heading: "질문 패턴과 미국·영국 영어의 차이",
        body:
          "When으로 시작하는 질문은 특정 시점을 묻기 때문에 현재완료와 함께 쓰지 않습니다. 'When have you arrived?'가 아니라 'When did you arrive?'가 맞습니다. 또한 미국 영어에서는 just, already, yet과 함께 과거시제를 쓰는 경우도 흔합니다(Did you eat yet? / I already did it.). 영국 영어에서는 현재완료를 더 엄격하게 씁니다. 시험이나 격식 있는 글에서는 현재완료를 쓰는 것이 안전하지만, 미국식 대화에서 과거시제를 들어도 틀린 것은 아니라는 점을 알아 두세요.",
      },
    ],
    examples: [
      { en: "I've lost my wallet. Can you lend me some money?", ko: "지갑을 잃어버렸어. 돈 좀 빌려줄래?", note: "잃어버린 결과(지금 지갑이 없음)가 중요하므로 현재완료." },
      { en: "I lost my wallet on the subway yesterday.", ko: "어제 지하철에서 지갑을 잃어버렸어.", note: "yesterday라는 끝난 시점이 있어 과거시제." },
      { en: "She has worked here since March.", ko: "그녀는 3월부터 여기서 일하고 있다.", note: "3월부터 지금까지 계속 → 현재완료." },
      { en: "She worked here for two years before she moved.", ko: "그녀는 이사하기 전에 여기서 2년 일했다.", note: "이미 끝난 기간 → 과거시제." },
      { en: "Have you seen the new Korean film everyone is talking about? — Yes, I saw it on Friday.", ko: "다들 이야기하는 그 새 한국 영화 봤어? — 응, 금요일에 봤어.", note: "주제를 꺼낼 때는 현재완료, 구체적 시점을 말하면 과거시제." },
      { en: "When did you start learning English?", ko: "언제 영어 공부를 시작했어요?", note: "When은 특정 시점을 묻기 때문에 과거시제." },
    ],
    mistakes: [
      { wrong: "When have you finished?", right: "When did you finish?", why: "When 질문은 시점을 묻기 때문에 과거시제를 씁니다." },
      { wrong: "I have visited Jeju in 2022.", right: "I visited Jeju in 2022.", why: "in 2022는 끝난 시점이므로 현재완료를 쓸 수 없습니다." },
      { wrong: "I didn't see him since Monday.", right: "I haven't seen him since Monday.", why: "since는 '그때부터 지금까지'를 뜻하므로 현재완료와 씁니다." },
    ],
    comparison: {
      title: "한눈에 비교",
      headers: ["과거시제 (Past simple)", "현재완료 (Present perfect)"],
      rows: [
        { a: "끝난 시점: yesterday, last year, ago", b: "지금까지: ever, never, so far, since, yet" },
        { a: "사건 보고: I broke my arm in 2020.", b: "현재 결과: I've broken my arm. (지금 깁스 중)" },
        { a: "끝난 기간: I lived there for 5 years.", b: "계속 중: I've lived here for 5 years." },
        { a: "When did you…?", b: "Have you ever…?" },
      ],
      summary: "시점이 보이면 과거시제, '지금'과 연결되면 현재완료. 대화는 현재완료로 시작해 과거시제로 이어지는 경우가 많습니다.",
    },
  },
  {
    id: "past-simple-irregular",
    level: "A2",
    title: "Past simple: irregular verbs",
    titleKo: "과거시제: 불규칙동사",
    concept:
      "과거시제(past simple)는 이미 끝난 과거의 일을 말할 때 씁니다. 대부분의 동사는 -ed를 붙여 과거형을 만들지만(walk → walked), 자주 쓰는 동사 상당수는 모양이 완전히 바뀌는 불규칙동사입니다(go → went, eat → ate). 일상 대화에서 가장 많이 쓰는 동사가 바로 이 불규칙동사들이라서, 여행·주말·경험 이야기를 하려면 꼭 익혀야 합니다.",
    structure: {
      formulas: [
        "긍정: 주어 + 과거형 (I went to Jeju.)",
        "부정: 주어 + did not (didn't) + 동사원형 (I didn't go.)",
        "의문: Did + 주어 + 동사원형 ~? (Did you go?)",
        "의문사: 의문사 + did + 주어 + 동사원형 ~? (Where did you go?)",
      ],
      parts: [
        { label: "Past form (과거형)", ko: "긍정문에서만 씁니다: went, saw, ate" },
        { label: "did / didn't", ko: "부정문·의문문에서 과거 표시를 대신 가져갑니다" },
        { label: "Time expression (시간 표현)", ko: "yesterday, last week, two days ago, in 2020" },
      ],
      wordOrder:
        "과거 시간 표현은 보통 문장 끝에 둡니다(I saw her yesterday.). 강조하고 싶으면 문장 맨 앞에 쓸 수 있습니다(Last summer, we went to Busan.).",
    },
    explanation: [
      {
        heading: "언제 쓰나요?",
        body:
          "과거시제는 '언제 일어났는지'가 분명한, 이미 끝난 일에 씁니다. yesterday, last weekend, three years ago, in 2019, when I was a child 같은 표현이 함께 나오면 과거시제를 쓰라는 신호입니다. 여행 이야기, 어제 있었던 일, 어린 시절 추억처럼 이야기를 순서대로 풀어 갈 때 거의 모든 문장이 과거시제로 이어집니다. 한국어의 '~했다'와 대부분 일치하지만, 영어에서는 과거 시점이 분명할 때 현재완료(have + p.p.)를 쓰지 않는다는 점이 다릅니다. 'I have gone to Jeju last year'는 틀리고 'I went to Jeju last year'가 맞습니다.",
      },
      {
        heading: "불규칙동사를 묶어서 외우기",
        body:
          "불규칙동사는 무작정 외우기보다 모양이 바뀌는 방식으로 묶으면 훨씬 쉽습니다. 첫째, 모음만 바뀌는 동사: sit → sat, drink → drank, swim → swam, begin → began. 둘째, i 소리가 o로 바뀌는 동사: write → wrote, drive → drove, ride → rode. 셋째, -ought / -aught로 끝나는 동사: buy → bought, think → thought, bring → brought, teach → taught, catch → caught. 넷째, 모양이 그대로인 동사: put → put, cut → cut, cost → cost, hit → hit. 다섯째, 완전히 다른 동사: go → went, be → was/were, have → had, do → did, make → made, see → saw. 하루에 한 묶음씩 소리 내어 읽으면 귀와 입이 함께 기억합니다.",
      },
      {
        heading: "부정문과 의문문에서는 did",
        body:
          "과거 부정문과 의문문에는 조동사 did가 필요합니다. did가 이미 '과거'라는 정보를 가져갔기 때문에 뒤에 오는 동사는 반드시 원형으로 돌아갑니다. 즉 'I didn't went'가 아니라 'I didn't go', 'Did you saw it?'이 아니라 'Did you see it?'입니다. 현재시제에서 does가 -s를 가져가던 것과 같은 원리입니다. 과거 표시는 한 문장에 한 번만 붙는다고 기억하세요. 짧은 대답은 주어와 상관없이 'Yes, I did. / No, she didn't.'처럼 did로 합니다. be동사(was/were)는 예외로 did를 쓰지 않습니다: Were you tired? / I wasn't hungry.",
      },
      {
        heading: "발음과 철자에 주의할 점",
        body:
          "불규칙 과거형 중에는 철자와 발음이 다른 것이 많습니다. read의 과거형은 철자가 똑같은 read지만 발음은 /red/(레드)입니다. bought, thought, brought, caught, taught는 gh를 발음하지 않고 모두 /ɔːt/ 소리로 끝납니다. said는 [세이드]가 아니라 /sed/(세드), ate는 미국식 /eɪt/(에잇)으로 발음합니다. 과거형을 외울 때 철자만 눈으로 보지 말고, 발음 기호와 함께 소리 내어 익혀야 듣기에서도 바로 알아들을 수 있습니다.",
      },
    ],
    examples: [
      { en: "We went to Gangneung last weekend.", ko: "우리는 지난 주말에 강릉에 갔다.", note: "last weekend가 끝난 과거 시점이므로 과거형 went." },
      { en: "I saw the sunrise at the beach.", ko: "해변에서 일출을 봤다.", note: "see → saw (완전히 다른 형태)." },
      { en: "She bought a lot of souvenirs.", ko: "그녀는 기념품을 많이 샀다.", note: "buy → bought, gh는 발음하지 않습니다." },
      { en: "We didn't take a taxi. We took the bus.", ko: "택시를 타지 않고 버스를 탔다.", note: "부정문은 didn't + 원형(take), 긍정문은 과거형(took)." },
      { en: "Did you eat anything special?", ko: "뭔가 특별한 거 먹었어?", note: "Did가 과거를 표시하므로 eat은 원형." },
      { en: "Where did you stay?", ko: "어디에서 묵었어?", note: "의문사 + did + 주어 + 동사원형." },
    ],
    mistakes: [
      { wrong: "I goed to Busan.", right: "I went to Busan.", why: "go는 불규칙동사라 -ed를 붙이지 않습니다." },
      { wrong: "I didn't went there.", right: "I didn't go there.", why: "didn't 뒤에는 동사원형을 씁니다." },
      { wrong: "Did you saw the movie?", right: "Did you see the movie?", why: "Did가 과거를 표시하므로 동사는 원형입니다." },
      { wrong: "I have visited Jeju last year.", right: "I visited Jeju last year.", why: "last year처럼 끝난 시점이 있으면 현재완료가 아니라 과거시제입니다." },
    ],
    comparison: {
      title: "규칙동사 vs 불규칙동사",
      headers: ["규칙동사 (-ed)", "불규칙동사"],
      rows: [
        { a: "visit → visited", b: "go → went" },
        { a: "stay → stayed", b: "see → saw" },
        { a: "부정: I didn't visit", b: "부정: I didn't go (원형은 똑같이)" },
        { a: "발음 규칙: /t/ /d/ /ɪd/", b: "발음을 하나씩 익혀야 함: read /red/, said /sed/" },
      ],
      summary: "긍정문에서만 형태가 다르고, 부정문·의문문에서는 규칙·불규칙 상관없이 did + 동사원형입니다.",
    },
  },
  {
    id: "have-has",
    level: "A1",
    title: "have and has",
    titleKo: "have와 has (가지고 있다)",
    concept:
      "have는 '가지고 있다, 있다'라는 뜻으로 소유·가족·특징을 말할 때 씁니다. 한국어에서는 '나는 오빠가 있다', '그녀는 머리가 길다'처럼 '있다'나 형용사로 말하는 내용을 영어는 have 한 단어로 표현합니다. 주어가 he, she, it이면 has로 바뀝니다.",
    structure: {
      formulas: [
        "I / you / we / they + have (I have a sister.)",
        "he / she / it + has (She has two brothers.)",
        "부정: 주어 + don't / doesn't + have",
        "의문: Do / Does + 주어 + have ~?",
      ],
      parts: [
        { label: "Subject (주어)", ko: "가지고 있는 사람" },
        { label: "have / has", ko: "3인칭 단수만 has" },
        { label: "Object (목적어)", ko: "가족, 물건, 신체 특징: a brother, a car, long hair" },
      ],
      wordOrder: "have 뒤에는 가진 대상이 바로 옵니다. 수량은 명사 앞에: I have two cats. / She has a big family.",
    },
    explanation: [
      {
        heading: "언제 쓰나요?",
        body:
          "have는 세 가지 경우에 특히 많이 씁니다. 첫째, 가족과 사람 관계입니다(I have two brothers. 나는 남자 형제가 둘 있다). 둘째, 물건 소유입니다(We have a small car.). 셋째, 외모와 특징입니다(She has long hair and brown eyes.). 한국어 '~이 있다'를 영어로 옮길 때 There is를 떠올리기 쉽지만, 사람이 무언가를 '가지고' 있으면 have를 씁니다. 'There is a brother to me'가 아니라 'I have a brother'입니다.",
      },
      {
        heading: "has는 3인칭 단수에만",
        body:
          "have는 현재시제 동사이므로 3인칭 단수 주어(he, she, it, my mom, Jimin)에서 형태가 바뀝니다. 그런데 haves가 아니라 has라는 특별한 형태가 됩니다. 다른 동사의 -s 규칙과 같은 원리이지만 모양만 불규칙합니다. 'My father have a car'는 아주 흔한 실수입니다. 주어가 한 사람(또는 하나)이고 I나 you가 아니면 has라고 기억하세요.",
      },
      {
        heading: "부정문과 의문문",
        body:
          "have는 일반동사라서 부정문과 의문문에 do/does를 씁니다. 'I don't have a car.', 'Does she have any children?'처럼 말합니다. 이때 does가 3인칭 표시를 가져가므로 has가 아니라 원형 have를 씁니다. 'Does she has…?'는 틀립니다. 짧은 대답은 'Yes, I do. / No, she doesn't.'입니다. 영국 영어에서는 have got(I've got a sister)도 자주 쓰는데, 뜻은 같습니다.",
      },
      {
        heading: "have의 다른 뜻",
        body:
          "have는 소유 말고도 '먹다, 마시다, 경험하다'의 뜻으로 아주 자주 쓰입니다: have breakfast(아침을 먹다), have coffee(커피를 마시다), have a good time(즐거운 시간을 보내다), have a cold(감기에 걸리다). 이런 표현은 동작을 나타내므로 진행형도 가능합니다(I'm having lunch.). 하지만 '가지고 있다'는 뜻일 때는 상태이므로 진행형을 쓰지 않습니다: I'm having a brother ✗.",
      },
    ],
    examples: [
      { en: "I have one older sister.", ko: "나는 언니(누나)가 한 명 있다.", note: "가족 관계를 have로 말합니다." },
      { en: "My grandfather has a farm in Icheon.", ko: "우리 할아버지는 이천에 농장을 가지고 계신다.", note: "3인칭 단수 주어 → has." },
      { en: "She has short hair and glasses.", ko: "그녀는 머리가 짧고 안경을 썼다.", note: "외모 특징도 have로 표현합니다." },
      { en: "We don't have a pet.", ko: "우리는 반려동물이 없다.", note: "부정문은 don't have." },
      { en: "Does your brother have a girlfriend?", ko: "네 남동생 여자 친구 있어?", note: "Does 뒤에는 원형 have." },
      { en: "They have three children.", ko: "그들은 아이가 셋이다.", note: "복수 주어 → have." },
    ],
    mistakes: [
      { wrong: "My mother have a car.", right: "My mother has a car.", why: "3인칭 단수 주어에는 has를 씁니다." },
      { wrong: "Does he has a sister?", right: "Does he have a sister?", why: "does 뒤에는 동사원형 have." },
      { wrong: "I'm having two brothers.", right: "I have two brothers.", why: "소유·관계의 have는 진행형으로 쓰지 않습니다." },
      { wrong: "I haven't a car.", right: "I don't have a car.", why: "현대 영어에서 소유의 have 부정은 don't have가 일반적입니다." },
    ],
    comparison: {
      title: "have vs There is",
      headers: ["have (누가 가지고 있다)", "There is / are (어디에 있다)"],
      rows: [
        { a: "I have a dog.", b: "There is a dog in the park." },
        { a: "She has a lot of books.", b: "There are a lot of books on the shelf." },
        { a: "주어 = 가진 사람", b: "주어 자리에 there, 장소 표현이 함께 옴" },
      ],
      summary: "'누가' 가졌는지 말하면 have, '어디에' 있는지 말하면 There is/are입니다.",
    },
  },
  {
    id: "possessives",
    level: "A1",
    title: "Possessives: my, his, 's",
    titleKo: "소유격 (my, his, 's)",
    concept:
      "소유격은 '누구의' 것인지 나타내는 말입니다. 한국어는 '나의, 그의, 민수의'처럼 '의'를 붙이지만, 영어는 대명사마다 정해진 소유격(my, your, his, her, its, our, their)이 있고, 사람 이름이나 명사에는 's를 붙입니다(Minsu's bag).",
    structure: {
      formulas: [
        "소유격 대명사 + 명사: my mother, their house",
        "명사 + 's + 명사: my sister's room",
        "복수 명사(-s) + ' : my parents' car",
      ],
      parts: [
        { label: "Possessive (소유격)", ko: "my, your, his, her, its, our, their" },
        { label: "'s", ko: "사람·동물 이름이나 명사 뒤에 붙임" },
        { label: "Noun (명사)", ko: "소유되는 대상. 소유격 뒤에는 a/the를 쓰지 않음" },
      ],
      wordOrder: "소유하는 사람이 먼저, 소유되는 대상이 나중입니다: Jimin's phone(지민의 폰). 한국어 어순과 같아서 쉽습니다.",
    },
    explanation: [
      {
        heading: "인칭별 소유격",
        body:
          "소유격은 주어 대명사와 짝으로 외우면 쉽습니다. I → my, you → your, he → his, she → her, it → its, we → our, they → their. 소유격 뒤에는 반드시 명사가 옵니다: my brother, her job, their kids. 소유격이 이미 '누구의 것'인지 정해 주므로 a나 the를 함께 쓰지 않습니다. 'the my brother'나 'a his friend'는 틀린 표현입니다. '내 친구 중 한 명'은 'a friend of mine' 또는 'one of my friends'라고 합니다.",
      },
      {
        heading: "his와 her 구별",
        body:
          "한국어에서는 '그의', '그녀의'를 자주 생략하거나 '자기'라고 말하기 때문에 his와 her를 헷갈리는 실수가 많습니다. 영어에서는 소유하는 사람의 성별에 맞춰야 합니다. 'Minho loves her mother'라고 하면 민호가 아니라 다른 여성의 어머니를 사랑한다는 뜻이 됩니다. 민호 자신의 어머니라면 'Minho loves his mother'입니다. 소유되는 대상(mother)이 아니라 소유하는 사람(Minho)을 보고 고르세요.",
      },
      {
        heading: "'s 와 s' 쓰는 법",
        body:
          "사람 이름이나 명사에는 's를 붙여 소유를 나타냅니다: Jisoo's bag, my dad's car, the teacher's desk. 이미 -s로 끝나는 복수 명사에는 아포스트로피(')만 붙입니다: my parents' house(부모님의 집), the students' books. 반대로 -s로 끝나지 않는 복수 명사는 's를 씁니다: the children's toys. 발음은 복수형 -s와 같습니다(/s/, /z/, /ɪz/). its(그것의)에는 아포스트로피가 없다는 점도 주의하세요. it's는 it is의 줄임말입니다.",
      },
      {
        heading: "사물에는 of를 쓰기도 합니다",
        body:
          "사람과 동물에는 's를 주로 쓰지만, 사물의 부분을 말할 때는 of를 쓰는 것이 자연스럽습니다: the end of the movie(영화의 끝), the name of the street(거리의 이름). 'the movie's end'도 가능은 하지만 덜 흔합니다. 반대로 사람에게 of를 쓰면 어색합니다: the car of my father보다 my father's car가 자연스럽습니다. 초급 단계에서는 '사람·동물 → 's, 사물 → of'로 기억하면 충분합니다.",
      },
    ],
    examples: [
      { en: "This is my brother. His name is Junho.", ko: "이쪽은 우리 형이에요. 이름은 준호예요.", note: "남성인 brother의 이름 → His." },
      { en: "Her parents live in Gwangju.", ko: "그녀의 부모님은 광주에 사신다.", note: "소유하는 사람이 여성 → Her." },
      { en: "That's my sister's room.", ko: "저기가 우리 언니 방이에요.", note: "명사 + 's." },
      { en: "My parents' house is near the river.", ko: "부모님 집은 강 근처에 있다.", note: "-s로 끝나는 복수 → ' 만 붙임." },
      { en: "The dog is wagging its tail.", ko: "개가 꼬리를 흔들고 있다.", note: "its에는 아포스트로피가 없습니다." },
      { en: "Our kids go to the same school.", ko: "우리 아이들은 같은 학교에 다닌다.", note: "we → our." },
    ],
    mistakes: [
      { wrong: "Minho called her mother.", right: "Minho called his mother.", why: "소유하는 사람(Minho)이 남성이므로 his." },
      { wrong: "This is the my car.", right: "This is my car.", why: "소유격 앞에 the/a를 쓰지 않습니다." },
      { wrong: "The dog wagged it's tail.", right: "The dog wagged its tail.", why: "it's = it is. 소유격은 its." },
      { wrong: "My parent's house is big.", right: "My parents' house is big.", why: "부모님 두 분이면 복수 parents + '." },
    ],
    comparison: {
      title: "주격 대명사 vs 소유격",
      headers: ["주격 (~는)", "소유격 (~의)"],
      rows: [
        { a: "I / you", b: "my / your" },
        { a: "he / she / it", b: "his / her / its" },
        { a: "we / they", b: "our / their" },
        { a: "Jisoo", b: "Jisoo's" },
      ],
      summary: "주어 자리에는 주격, 명사 앞 '누구의' 자리에는 소유격을 씁니다. they're / their / there는 발음이 같으니 철자로 구별하세요.",
    },
  },
  {
    id: "countable-uncountable",
    level: "A1",
    title: "Countable and uncountable nouns",
    titleKo: "셀 수 있는 명사와 셀 수 없는 명사",
    concept:
      "영어 명사는 하나, 둘 셀 수 있는 명사(an apple, two apples)와 셀 수 없는 명사(water, rice, bread)로 나뉩니다. 한국어는 이 구별이 없어서 '물 두 개', '빵 세 개'처럼 말하지만, 영어에서는 셀 수 없는 명사에 a/an이나 복수 -s를 붙이지 않고 a glass of water, two pieces of bread처럼 단위로 셉니다.",
    structure: {
      formulas: [
        "셀 수 있는 명사: a / an + 단수 (an egg) · 숫자 + 복수 (three eggs)",
        "셀 수 없는 명사: 관사·-s 없이 (milk, rice)",
        "셀 수 없는 명사 세기: 단위 + of + 명사 (a cup of coffee)",
      ],
      parts: [
        { label: "Countable (셀 수 있음)", ko: "개별로 나뉘는 것: apple, egg, sandwich, cookie" },
        { label: "Uncountable (셀 수 없음)", ko: "액체·가루·덩어리·추상: water, rice, bread, cheese, money, advice" },
        { label: "Unit (단위)", ko: "a glass of, a bottle of, a slice of, a bowl of, a piece of" },
      ],
      wordOrder: "단위 표현은 '숫자 + 단위(복수) + of + 명사' 순서입니다: two bottles of water (bottles에만 -s).",
    },
    explanation: [
      {
        heading: "어떻게 구별하나요?",
        body:
          "셀 수 있는 명사는 경계가 분명해서 하나씩 떨어진 것입니다: an apple, a banana, a sandwich. 셀 수 없는 명사는 나누어도 같은 이름으로 불리는 것입니다. 물을 반으로 나눠도 여전히 water이고, 쌀 한 줌을 나눠도 rice입니다. 액체(water, milk, coffee, juice), 알갱이·가루(rice, sugar, salt, flour), 덩어리 재료(bread, cheese, meat, butter), 그리고 추상 명사(money, information, advice)가 대표적입니다. 한국어로 '개'를 붙여 셀 수 있을 것 같은 bread, cheese가 영어에서는 셀 수 없다는 점에 주의하세요.",
      },
      {
        heading: "셀 수 없는 명사를 세는 방법",
        body:
          "셀 수 없는 명사는 담는 그릇이나 모양을 나타내는 단위를 이용해 셉니다. a glass of milk(우유 한 잔), a cup of tea(차 한 잔), a bottle of water(물 한 병), a bowl of rice(밥 한 공기), a slice of pizza(피자 한 조각), a piece of cake(케이크 한 조각), a loaf of bread(빵 한 덩어리). 여러 개일 때는 단위에만 -s를 붙입니다: two cups of coffee, three slices of bread. 'two coffees'처럼 카페에서 주문할 때는 셀 수 없는 명사를 '한 잔'의 의미로 세기도 하지만, 초급 단계에서는 단위를 쓰는 것이 안전합니다.",
      },
      {
        heading: "동사와 수 일치",
        body:
          "셀 수 없는 명사는 항상 단수 취급하므로 동사도 단수형을 씁니다: The water is cold. / Rice is cheap here. 'The rice are…'는 틀립니다. 반대로 셀 수 있는 명사의 복수는 복수 동사를 씁니다: The apples are fresh. 수량을 물을 때도 다릅니다. 셀 수 있는 명사에는 How many(How many eggs?), 셀 수 없는 명사에는 How much(How much milk?)를 씁니다. 이 구별은 뒤에서 배울 some/any, much/many의 기초가 됩니다.",
      },
      {
        heading: "두 가지로 쓰이는 명사",
        body:
          "어떤 명사는 뜻에 따라 셀 수도 있고 없기도 합니다. chicken은 살아 있는 닭(a chicken, two chickens)일 때 셀 수 있지만, 음식인 닭고기(I like chicken.)일 때는 셀 수 없습니다. coffee도 재료·음료 전체로는 셀 수 없지만, 주문할 때 '커피 한 잔'을 뜻하면 a coffee라고 말하기도 합니다. room도 '방'은 셀 수 있지만 '공간, 자리'라는 뜻이면 셀 수 없습니다(There's no room in the car.). 처음에는 음식 단어를 '재료로 먹는 것은 셀 수 없다'고 기억하면 대부분 맞습니다.",
      },
    ],
    examples: [
      { en: "I'd like a glass of water, please.", ko: "물 한 잔 주세요.", note: "water는 셀 수 없어 a glass of로 셉니다." },
      { en: "There are three eggs in the fridge.", ko: "냉장고에 계란이 세 개 있다.", note: "egg는 셀 수 있어 three eggs." },
      { en: "Bread is cheap at this bakery.", ko: "이 빵집은 빵이 싸다.", note: "bread는 셀 수 없어 단수 동사 is." },
      { en: "Can I have two slices of pizza?", ko: "피자 두 조각 주시겠어요?", note: "단위(slices)에만 -s." },
      { en: "How much milk do we have?", ko: "우유가 얼마나 있지?", note: "셀 수 없는 명사의 양은 How much." },
      { en: "We need some rice and a few onions.", ko: "쌀이랑 양파 몇 개가 필요해.", note: "rice(셀 수 없음) vs onions(셀 수 있음)." },
    ],
    mistakes: [
      { wrong: "Can I have a water?", right: "Can I have a glass of water?", why: "water는 셀 수 없어 단위로 셉니다(식당 주문에서는 a water도 들리지만 단위가 안전합니다)." },
      { wrong: "I ate two breads.", right: "I ate two pieces of bread.", why: "bread는 셀 수 없습니다." },
      { wrong: "The rice are delicious.", right: "The rice is delicious.", why: "셀 수 없는 명사는 단수 동사." },
      { wrong: "How many sugar do you want?", right: "How much sugar do you want?", why: "sugar는 셀 수 없어 How much." },
    ],
    comparison: {
      title: "셀 수 있는 명사 vs 셀 수 없는 명사",
      headers: ["셀 수 있음 (countable)", "셀 수 없음 (uncountable)"],
      rows: [
        { a: "an apple / two apples", b: "water / two glasses of water" },
        { a: "a sandwich", b: "bread / a slice of bread" },
        { a: "How many cookies?", b: "How much coffee?" },
        { a: "The eggs are fresh.", b: "The milk is fresh." },
      ],
      summary: "a/an과 복수 -s는 셀 수 있는 명사에만 붙습니다. 셀 수 없는 명사는 단위 + of로 셉니다.",
    },
  },
  {
    id: "some-any",
    level: "A1",
    title: "some and any",
    titleKo: "some과 any",
    concept:
      "some과 any는 정확한 수나 양을 말하지 않고 '조금, 몇몇'을 나타냅니다. 셀 수 있는 복수 명사(some eggs)와 셀 수 없는 명사(some milk) 모두에 쓸 수 있습니다. 기본적으로 긍정문에는 some, 부정문과 의문문에는 any를 씁니다.",
    structure: {
      formulas: [
        "긍정: some + 복수/셀 수 없는 명사 (We have some apples.)",
        "부정: not … any (We don't have any milk.)",
        "의문: any (Do you have any questions?)",
        "권유·부탁 의문문: some (Would you like some tea?)",
      ],
      parts: [
        { label: "some", ko: "긍정문, 그리고 권유·부탁의 질문" },
        { label: "any", ko: "부정문과 일반적인 질문" },
        { label: "Noun (명사)", ko: "셀 수 있는 복수 또는 셀 수 없는 명사 (단수 셀 수 있는 명사 X)" },
      ],
      wordOrder: "some/any는 명사 바로 앞에 옵니다. 명사가 이미 나왔으면 생략할 수 있습니다: I need milk. Do we have any?",
    },
    explanation: [
      {
        heading: "기본 규칙",
        body:
          "긍정문에서 '좀, 몇 개'라고 말할 때는 some을 씁니다: I bought some bananas. / There's some juice in the fridge. 부정문에서는 any를 써서 '하나도, 조금도 없다'는 뜻을 만듭니다: I don't have any money. / There aren't any chairs. 일반 의문문에서는 any를 써서 있는지 없는지 묻습니다: Are there any good restaurants near here? some과 any 뒤에는 셀 수 있는 복수 명사나 셀 수 없는 명사가 옵니다. 셀 수 있는 단수 명사 앞에는 a/an을 씁니다: some apple ✗ → an apple / some apples ✓.",
      },
      {
        heading: "질문인데 some을 쓰는 경우",
        body:
          "의문문이라도 상대에게 무언가를 권하거나 부탁할 때는 some을 씁니다. Would you like some coffee?(커피 좀 드릴까요?) / Can I have some water?(물 좀 주시겠어요?) 이런 질문은 '예'라는 대답을 기대하거나 실제로 무언가를 건네려는 상황이기 때문입니다. 반면 순수하게 있는지 없는지 확인할 때는 any입니다: Do you have any water?(물 있어요?). 식당·카페에서 주문할 때 some을 쓰면 훨씬 자연스럽고 공손하게 들립니다.",
      },
      {
        heading: "no와 not any",
        body:
          "'하나도 없다'는 not … any로도, no로도 말할 수 있습니다. We don't have any bread. = We have no bread. 두 문장은 같은 뜻이지만 no가 조금 더 강하게 들립니다. 주의할 점은 no를 쓰면 동사를 부정형으로 만들지 않는다는 것입니다. 'We don't have no bread'는 이중 부정으로 표준 영어에서 틀린 문장입니다. 또 any를 긍정문에서 쓰면 '어떤 ~이든'이라는 다른 뜻이 됩니다: You can choose any dessert.(아무 디저트나 고르셔도 돼요.)",
      },
      {
        heading: "한국어 화자가 자주 하는 실수",
        body:
          "한국어에는 some/any에 정확히 해당하는 단어가 없어서 이 단어를 아예 빼고 말하는 경우가 많습니다. 'Do you have water?'도 틀린 것은 아니지만, 'Do you have any water?'가 더 자연스럽습니다. 또 '몇 개'를 직역해 'a few'와 'some'을 혼동하기도 하는데, some은 수와 양 모두에 쓸 수 있는 가장 넓은 표현이라 초급에서는 some을 기본으로 쓰면 됩니다. 장보기 목록, 냉장고 속 재료, 식당 주문처럼 음식 이야기를 할 때 가장 자주 등장합니다.",
      },
    ],
    examples: [
      { en: "I need some eggs and some flour.", ko: "계란이랑 밀가루가 좀 필요해.", note: "긍정문 + 복수/셀 수 없는 명사 → some." },
      { en: "We don't have any milk.", ko: "우유가 하나도 없어.", note: "부정문 → any." },
      { en: "Are there any vegetarian dishes?", ko: "채식 요리가 있나요?", note: "있는지 묻는 질문 → any." },
      { en: "Would you like some cake?", ko: "케이크 좀 드실래요?", note: "권유 질문 → some." },
      { en: "There's no sugar in this coffee.", ko: "이 커피에는 설탕이 안 들어 있다.", note: "no = not any, 동사는 긍정." },
      { en: "Can I have some napkins, please?", ko: "냅킨 좀 주시겠어요?", note: "부탁 질문 → some." },
    ],
    mistakes: [
      { wrong: "I don't have some money.", right: "I don't have any money.", why: "부정문에는 any." },
      { wrong: "Do you have some questions?", right: "Do you have any questions?", why: "있는지 묻는 일반 질문에는 any." },
      { wrong: "I want some apple.", right: "I want an apple. / I want some apples.", why: "some 뒤에 셀 수 있는 단수 명사는 쓰지 않습니다." },
      { wrong: "We don't have no time.", right: "We don't have any time. / We have no time.", why: "no와 not을 함께 쓰면 이중 부정입니다." },
    ],
    comparison: {
      title: "some vs any",
      headers: ["some", "any"],
      rows: [
        { a: "긍정: I have some ideas.", b: "부정: I don't have any ideas." },
        { a: "권유: Would you like some tea?", b: "질문: Do you have any tea?" },
        { a: "부탁: Can I have some help?", b: "긍정문의 any = 아무 ~나: Take any seat." },
      ],
      summary: "긍정·권유·부탁은 some, 부정·일반 질문은 any. no는 not any와 같은 뜻입니다.",
    },
  },
  {
    id: "there-is-are",
    level: "A1",
    title: "There is / There are",
    titleKo: "There is / There are (~이 있다)",
    concept:
      "There is / There are는 어떤 장소에 무엇이 '있다, 존재한다'고 처음 알려 줄 때 쓰는 구문입니다. 한국어 '우리 동네에 큰 공원이 있다'를 영어로는 'There is a big park in my neighbourhood.'라고 합니다. 여기서 there는 '거기'라는 뜻이 아니라 문장을 시작하는 형식상의 주어입니다.",
    structure: {
      formulas: [
        "There is (There's) + a/an + 단수 명사 + 장소",
        "There is + 셀 수 없는 명사 + 장소 (There's some water.)",
        "There are + 복수 명사 + 장소 (There are two banks.)",
        "부정: There isn't / There aren't · 의문: Is there…? / Are there…?",
      ],
      parts: [
        { label: "There", ko: "형식상 주어 (뜻 없음)" },
        { label: "is / are", ko: "뒤에 오는 명사의 수에 맞춤" },
        { label: "Noun + Place", ko: "있는 것 + 장소 (in, on, near, next to …)" },
      ],
      wordOrder: "'There + be + 무엇 + 어디에' 순서입니다. 한국어(어디에 무엇이 있다)와 반대로, 장소는 보통 문장 끝에 옵니다.",
    },
    explanation: [
      {
        heading: "언제 쓰나요?",
        body:
          "There is/are는 듣는 사람이 아직 모르는 것을 처음 소개할 때 씁니다. 동네 소개(There's a bakery on my street.), 방 묘사(There are two windows in my room.), 길 안내(There's a bank next to the station.)처럼 장소를 설명할 때 거의 빠지지 않습니다. 이미 서로 아는 특정한 대상이라면 There is를 쓰지 않고 그 대상을 주어로 씁니다. 'The bank is next to the station.'(그 은행은 역 옆에 있다)처럼요. 그래서 There is 뒤에는 보통 a/an, some, 숫자 같은 '처음 소개하는' 표현이 오고, the는 잘 오지 않습니다.",
      },
      {
        heading: "is와 are 고르기",
        body:
          "be동사는 There가 아니라 뒤에 오는 명사에 맞춥니다. 단수 명사나 셀 수 없는 명사면 is, 복수 명사면 are입니다: There is a café. / There is some coffee. / There are three cafés. 여러 개를 나열할 때는 바로 뒤 첫 번째 명사에 맞추는 것이 일반적입니다: There is a sofa and two chairs. 구어에서는 복수 명사 앞에서도 There's를 쓰는 사람이 많지만, 글과 시험에서는 are가 정확합니다.",
      },
      {
        heading: "부정문과 의문문",
        body:
          "부정문은 be동사 뒤에 not을 붙입니다: There isn't a gym near here. / There aren't any buses after midnight. 복수·셀 수 없는 명사의 부정에는 보통 any를 함께 씁니다. 'There is no…'도 같은 뜻입니다. 의문문은 be동사를 there 앞으로 옮깁니다: Is there a pharmacy near here? / Are there any good restaurants? 짧은 대답은 'Yes, there is. / No, there aren't.'처럼 there를 그대로 씁니다. 'Yes, it is'라고 대답하지 않도록 주의하세요.",
      },
      {
        heading: "have와 헷갈리지 않기",
        body:
          "한국어 '있다'는 소유(나는 차가 있다)와 존재(공원에 벤치가 있다)를 모두 나타냅니다. 영어는 둘을 구별합니다. 사람이 가지고 있으면 have, 장소에 존재하면 There is/are입니다. 'My town has a big park'와 'There is a big park in my town'은 둘 다 맞지만, 앞 문장은 town을 주어로, 뒤 문장은 공원의 존재를 소개합니다. 반면 'In my room has a desk'처럼 장소를 주어 자리에 두고 has를 쓰는 것은 틀립니다. 장소 표현(in my room)으로 시작하고 싶다면 'In my room, there is a desk.'라고 합니다.",
      },
    ],
    examples: [
      { en: "There's a convenience store on the corner.", ko: "모퉁이에 편의점이 있다.", note: "단수 명사를 처음 소개 → There's a …" },
      { en: "There are two parks near my apartment.", ko: "우리 아파트 근처에 공원이 두 개 있다.", note: "복수 → There are." },
      { en: "There isn't a subway station in my town.", ko: "우리 동네에는 지하철역이 없다.", note: "부정 → There isn't." },
      { en: "Is there a bank near here? — Yes, there is.", ko: "이 근처에 은행 있어요? — 네, 있어요.", note: "의문문과 짧은 대답." },
      { en: "There's some milk in the fridge.", ko: "냉장고에 우유가 좀 있다.", note: "셀 수 없는 명사 → is." },
      { en: "Are there any cafés on this street?", ko: "이 거리에 카페가 있나요?", note: "복수 질문 → Are there any." },
    ],
    mistakes: [
      { wrong: "There are a bank near my house.", right: "There is a bank near my house.", why: "단수 명사(a bank) → is." },
      { wrong: "In my room has two windows.", right: "There are two windows in my room.", why: "장소는 주어가 될 수 없습니다. 존재는 There are." },
      { wrong: "Is there a park? — Yes, it is.", right: "Is there a park? — Yes, there is.", why: "짧은 대답에도 there를 씁니다." },
      { wrong: "There is the hospital next to the school.", right: "The hospital is next to the school.", why: "이미 아는 특정한 것은 There is로 소개하지 않습니다." },
    ],
    comparison: {
      title: "There is/are vs have",
      headers: ["There is / are (존재)", "have / has (소유)"],
      rows: [
        { a: "There's a garden behind the house.", b: "The house has a garden." },
        { a: "There are 30 students in the class.", b: "Our class has 30 students." },
        { a: "주어 = there, 장소가 끝에", b: "주어 = 소유자" },
      ],
      summary: "'어디에 무엇이 있다'면 There is/are, '누가(무엇이) 가지고 있다'면 have입니다.",
    },
  },
  {
    id: "present-continuous",
    level: "A1",
    title: "Present continuous",
    titleKo: "현재진행형 (be + -ing)",
    concept:
      "현재진행형은 '지금 이 순간 하고 있는 일'이나 '요즘 잠시 하고 있는 일'을 말할 때 씁니다. 형태는 be동사(am/is/are) + 동사-ing입니다. 'I'm eating lunch.'(점심 먹고 있어), 'She's studying for an exam this week.'(이번 주에 시험 공부 중이야)처럼, 진행 중이고 곧 끝날 일이라는 느낌을 줍니다.",
    structure: {
      formulas: [
        "주어 + am / is / are + 동사-ing (I'm working.)",
        "부정: 주어 + am / is / are + not + 동사-ing (He isn't sleeping.)",
        "의문: Am / Is / Are + 주어 + 동사-ing ~? (Are you listening?)",
      ],
      parts: [
        { label: "be (am / is / are)", ko: "주어에 맞춰 고름. 빼먹으면 안 됨" },
        { label: "Verb-ing", ko: "동사원형 + ing: work → working" },
        { label: "Time (시간 표현)", ko: "now, right now, at the moment, today, this week" },
      ],
      wordOrder: "now, right now는 문장 끝에, at the moment도 보통 끝에 둡니다: I'm cooking right now.",
    },
    explanation: [
      {
        heading: "언제 쓰나요?",
        body:
          "현재진행형은 두 가지 상황에 씁니다. 첫째, 말하는 바로 지금 진행 중인 동작입니다: Look! It's snowing.(봐! 눈 온다) / I can't talk now. I'm driving.(지금 통화 못 해. 운전 중이야) 둘째, 지금 이 순간은 아니어도 요즘 일시적으로 하고 있는 일입니다: I'm reading a great book these days.(요즘 좋은 책을 읽고 있어) / He's working from home this month.(이번 달엔 재택근무 중이야). 두 경우 모두 '끝이 있는, 진행 중인 일'이라는 공통점이 있습니다.",
      },
      {
        heading: "-ing 만드는 규칙",
        body:
          "대부분의 동사는 원형에 -ing만 붙입니다: work → working, read → reading. 묵음 e로 끝나면 e를 빼고 -ing: make → making, write → writing. 단, see → seeing처럼 ee는 그대로입니다. '단모음 + 단자음'으로 끝나는 짧은 동사는 마지막 자음을 한 번 더 쓰고 -ing: sit → sitting, run → running, swim → swimming, stop → stopping. -ie로 끝나면 y로 바꾸고 -ing: lie → lying, die → dying. 철자 실수가 많은 부분이니 자주 쓰는 동사부터 손으로 써 보며 익히세요.",
      },
      {
        heading: "be동사를 빼먹지 마세요",
        body:
          "한국어 '-고 있다'에는 be동사에 해당하는 말이 따로 없어서 'I eating now', 'She cooking'처럼 be동사를 빼먹는 실수가 아주 흔합니다. 진행형은 반드시 be + -ing 두 부분이 함께 있어야 합니다. 구어에서는 줄여서 I'm, you're, he's, she's, it's, we're, they're로 말합니다. 부정문은 be 뒤에 not(isn't, aren't, I'm not), 의문문은 be를 주어 앞으로 옮깁니다(Is she sleeping?). 짧은 대답은 'Yes, she is. / No, she isn't.'입니다.",
      },
      {
        heading: "진행형으로 쓰지 않는 동사",
        body:
          "상태를 나타내는 동사는 보통 진행형으로 쓰지 않습니다. 대표적으로 know(알다), like/love/hate(좋아하다·사랑하다·싫어하다), want(원하다), need(필요하다), understand(이해하다), believe(믿다), have(가지고 있다)가 있습니다. 'I'm knowing him'이 아니라 'I know him', 'I'm wanting coffee'가 아니라 'I want coffee'입니다. 이 동사들은 '진행 중'이 아니라 계속되는 '상태'이기 때문입니다. 다만 have가 '먹다, 보내다'라는 동작의 뜻이면 진행형이 가능합니다: I'm having lunch.",
      },
    ],
    examples: [
      { en: "I'm cooking dinner right now.", ko: "나 지금 저녁 만들고 있어.", note: "말하는 순간 진행 중인 동작." },
      { en: "Look! The baby is sleeping.", ko: "봐! 아기가 자고 있어.", note: "Look!은 지금 일어나는 일을 가리키는 신호." },
      { en: "We're learning Spanish this year.", ko: "우리는 올해 스페인어를 배우고 있다.", note: "요즘 일시적으로 하는 일." },
      { en: "He isn't listening to me.", ko: "그는 내 말을 안 듣고 있다.", note: "부정 → isn't + -ing." },
      { en: "Are you watching this?", ko: "이거 보고 있어?", note: "의문 → Are + 주어 + -ing." },
      { en: "They're sitting in the garden.", ko: "그들은 정원에 앉아 있다.", note: "sit → sitting (자음 반복)." },
    ],
    mistakes: [
      { wrong: "I eating breakfast now.", right: "I'm eating breakfast now.", why: "진행형에는 be동사가 꼭 필요합니다." },
      { wrong: "She is writeing an email.", right: "She is writing an email.", why: "묵음 e는 빼고 -ing." },
      { wrong: "I'm knowing the answer.", right: "I know the answer.", why: "know는 상태동사라 진행형으로 쓰지 않습니다." },
      { wrong: "He is runing.", right: "He is running.", why: "단모음 + 단자음 → 자음을 겹쳐 씁니다." },
    ],
    comparison: {
      title: "현재진행형 vs 현재시제",
      headers: ["현재진행형 (I'm working)", "현재시제 (I work)"],
      rows: [
        { a: "지금 하는 중: I'm cooking now.", b: "평소 습관: I cook every day." },
        { a: "요즘 잠시: I'm staying with friends.", b: "영구적 사실: I live in Seoul." },
        { a: "now, at the moment, today", b: "always, usually, every day" },
      ],
      summary: "'지금·요즘 잠시'는 진행형, '평소·늘'은 현재시제입니다. 같은 동사도 상황에 따라 시제가 바뀝니다.",
    },
  },
  {
    id: "like-ing",
    level: "A1",
    title: "like / love / hate + -ing",
    titleKo: "좋아함·싫어함 + -ing",
    concept:
      "취미와 취향을 말할 때는 like(좋아하다), love(아주 좋아하다), enjoy(즐기다), don't mind(괜찮다), don't like(좋아하지 않다), hate(아주 싫어하다) 뒤에 동사-ing를 붙입니다. 'I like swimming.'(수영하는 걸 좋아해)처럼 -ing가 '~하는 것'이라는 명사 역할을 합니다.",
    structure: {
      formulas: [
        "주어 + like / love / enjoy / hate + 동사-ing (I love cooking.)",
        "주어 + don't / doesn't like + 동사-ing (She doesn't like running.)",
        "Do you like + 동사-ing? (Do you like dancing?)",
        "like / love / hate + 명사 (I like jazz.)",
      ],
      parts: [
        { label: "Preference verb", ko: "love > like > don't mind > don't like > hate" },
        { label: "Verb-ing (동명사)", ko: "'~하는 것'이라는 명사 역할" },
        { label: "Object", ko: "-ing 뒤에 목적어가 올 수 있음: reading books" },
      ],
      wordOrder: "빈도부사와 함께 쓰면 '주어 + 빈도부사 + like + -ing' 순서입니다: I always enjoy cooking. 강조 부사 really는 동사 앞: I really love hiking.",
    },
    explanation: [
      {
        heading: "취향의 강도",
        body:
          "취향은 강도에 따라 표현이 달라집니다. 가장 강한 긍정은 love(정말 좋아하다), 그다음 like / enjoy(좋아하다, 즐기다), 중간은 don't mind(싫지 않다, 괜찮다), 부정은 don't like(좋아하지 않다), 가장 강한 부정은 hate(정말 싫어하다)입니다. 'I really like…'처럼 really를 붙이면 더 강해지고, 'I don't really like…'처럼 not really를 쓰면 부드러운 부정이 됩니다. 처음 만난 사람과 대화할 때 hate는 너무 강하게 들릴 수 있어, 'I'm not a big fan of…'나 'I don't really like…'가 더 자연스러울 때가 많습니다.",
      },
      {
        heading: "왜 -ing를 쓰나요?",
        body:
          "동사는 그대로 주어나 목적어 자리에 올 수 없습니다. 'I like swim'은 동사 둘(like, swim)이 부딪혀 틀린 문장입니다. 동사에 -ing를 붙이면 '~하는 것'이라는 명사가 되어 like의 목적어가 될 수 있습니다: I like swimming. 이렇게 명사처럼 쓰이는 -ing를 동명사(gerund)라고 합니다. -ing 철자 규칙은 진행형과 같습니다(run → running, dance → dancing). like와 love는 to부정사(I like to swim)도 쓸 수 있고 뜻도 거의 같지만, enjoy와 don't mind 뒤에는 반드시 -ing만 씁니다: I enjoy to cook ✗.",
      },
      {
        heading: "3인칭 단수와 의문문",
        body:
          "like는 일반동사라서 현재시제 규칙을 그대로 따릅니다. 3인칭 단수 주어에는 likes, loves, enjoys, hates로 -s를 붙입니다: My brother loves playing games. 부정문과 의문문에는 do/does를 쓰고, 이때 like는 원형입니다: She doesn't like cooking. / Does he enjoy fishing? 짧은 대답은 'Yes, I do. / No, he doesn't.'입니다. 상대의 취향을 물을 때는 'What do you like doing in your free time?'(쉬는 시간에 뭐 하는 걸 좋아해?)이라는 질문이 가장 흔합니다.",
      },
      {
        heading: "would like와 구별하기",
        body:
          "I like와 I'd like(= I would like)는 모양은 비슷하지만 뜻이 다릅니다. I like는 '평소에 좋아한다'는 취향이고, I'd like는 '지금 ~하고 싶다, ~을 원한다'는 정중한 바람입니다. 'I like coffee.'(나는 커피를 좋아해) / 'I'd like a coffee.'(커피 한 잔 주세요). 또 I'd like 뒤에는 -ing가 아니라 to + 동사원형이 옵니다: I'd like to go home.(집에 가고 싶어요) 음식점에서 'I like pizza'라고 하면 주문이 아니라 취향 이야기가 되니 주의하세요.",
      },
    ],
    examples: [
      { en: "I love hiking on weekends.", ko: "나는 주말에 등산하는 걸 정말 좋아한다.", note: "love + -ing." },
      { en: "My sister enjoys painting.", ko: "우리 언니는 그림 그리는 걸 즐긴다.", note: "3인칭 단수 → enjoys, enjoy 뒤는 -ing만." },
      { en: "I don't mind doing the dishes.", ko: "설거지하는 건 괜찮아.", note: "don't mind = 싫지 않다." },
      { en: "He hates getting up early.", ko: "그는 일찍 일어나는 걸 정말 싫어한다.", note: "-ing 뒤에 다른 말(up early)이 이어질 수 있음." },
      { en: "Do you like dancing?", ko: "춤추는 거 좋아해?", note: "Do + 주어 + like + -ing?" },
      { en: "What do you like doing in your free time?", ko: "쉬는 시간에 뭐 하는 걸 좋아해?", note: "취미를 묻는 대표 질문." },
    ],
    mistakes: [
      { wrong: "I like swim.", right: "I like swimming.", why: "like 뒤 동사는 -ing(또는 to swim)." },
      { wrong: "She enjoy to read.", right: "She enjoys reading.", why: "3인칭 단수 -s, enjoy 뒤는 -ing만." },
      { wrong: "Do you like to playing games?", right: "Do you like playing games?", why: "to와 -ing를 함께 쓰지 않습니다." },
      { wrong: "I'd like playing tennis now.", right: "I'd like to play tennis now.", why: "would like 뒤에는 to + 동사원형." },
    ],
    comparison: {
      title: "like vs would like",
      headers: ["like (평소 취향)", "would like (지금 원함)"],
      rows: [
        { a: "I like coffee.", b: "I'd like a coffee, please." },
        { a: "I like going to the cinema.", b: "I'd like to go to the cinema tonight." },
        { a: "like + -ing / 명사", b: "would like + to 동사 / 명사" },
      ],
      summary: "평소 좋아하는 것은 like + -ing, 지금 하고 싶은 것은 would like + to입니다.",
    },
  },
  {
    id: "demonstratives",
    level: "A1",
    title: "this, that, these, those",
    titleKo: "지시어 this·that·these·those",
    concept:
      "this, that, these, those는 '이것, 저것, 이것들, 저것들'처럼 물건이나 사람을 가리키는 말입니다. 가까이 있으면 this(단수)·these(복수), 멀리 있으면 that(단수)·those(복수)를 씁니다. 혼자 쓰면 대명사(This is my bag.), 명사 앞에 오면 형용사(this bag)처럼 쓰입니다. 쇼핑할 때 'How much is this?', 'Can I see those shoes?'처럼 가장 자주 쓰는 표현입니다.",
    structure: {
      formulas: [
        "This / That + is + 단수 명사 (This is my phone.)",
        "These / Those + are + 복수 명사 (These are my keys.)",
        "this / that + 단수 명사 (this shirt, that bag)",
        "these / those + 복수 명사 (these shoes, those apples)",
        "Is this / that …? / Are these / those …? (Is this yours?)",
      ],
      parts: [
        { label: "Near · 가까이", ko: "this(하나) / these(여러 개)" },
        { label: "Far · 멀리", ko: "that(하나) / those(여러 개)" },
        { label: "Verb", ko: "this/that → is, these/those → are" },
        { label: "Answer", ko: "대답할 때는 it / they로 받음: Is this new? — Yes, it is." },
      ],
      wordOrder: "지시어는 명사 앞, 형용사보다도 앞에 옵니다: these red shoes (O) / red these shoes (X). 'this one / that one'처럼 one으로 명사를 대신할 수도 있습니다.",
    },
    explanation: [
      {
        heading: "거리와 수, 두 가지만 정하면 됩니다",
        body:
          "한국어는 '이·그·저' 세 단계로 거리를 나누지만, 영어는 '가까이(this)'와 '멀리(that)' 두 단계뿐입니다. 한국어의 '그것'은 상황에 따라 that이나 it으로 옮깁니다. 그다음에 수를 정합니다. 하나면 this/that, 둘 이상이면 these/those입니다. 정리하면 '가까이 하나 = this, 가까이 여럿 = these, 멀리 하나 = that, 멀리 여럿 = those'입니다. 손에 들고 있거나 바로 앞에 있으면 this, 손으로 가리켜야 하는 거리면 that을 떠올리면 쉽습니다.",
      },
      {
        heading: "뒤에 오는 동사와 명사도 맞춥니다",
        body:
          "these와 those는 복수이므로 뒤의 be동사도 are, 명사도 복수형이어야 합니다. 'These shoe is nice'는 세 군데가 모두 어긋난 문장이고, 바른 문장은 'These shoes are nice'입니다. 반대로 this와 that 뒤에는 is와 단수 명사가 옵니다. 바지(trousers, jeans), 안경(glasses), 가위(scissors)는 영어에서 항상 복수로 취급하므로 'These jeans are…', 'Those glasses are…'처럼 씁니다. 한국어로는 하나처럼 느껴지지만 영어에서는 두 다리, 두 렌즈로 이루어진 물건이라 복수입니다.",
      },
      {
        heading: "대답할 때는 it과 they",
        body:
          "Is this your bag?이라고 물으면 대답은 'Yes, this is.'가 아니라 'Yes, it is.'입니다. 복수로 물으면 'Are those your keys? — Yes, they are.'처럼 they로 받습니다. 처음 가리킬 때만 지시어를 쓰고, 이미 무엇인지 알게 된 뒤에는 it/they로 바꾸는 것이 자연스럽습니다. 전화로 자기를 소개할 때도 'This is Minji.'(저 민지예요)처럼 this를 쓰고, 사람을 소개할 때도 'This is my friend, Tom.'이라고 합니다. 이때 'He is my friend'로 시작하면 어색합니다.",
      },
      {
        heading: "쇼핑에서 쓰는 this one / that one",
        body:
          "가게에서 같은 종류의 물건 중 하나를 고를 때는 명사를 반복하지 않고 one을 씁니다: 'I like this one.'(이걸로 할게요), 'Can I try that one?'(저거 입어 봐도 될까요?). 복수는 ones를 써서 'these ones / those ones'라고 할 수도 있지만, 보통은 'these / those'만 써도 충분합니다. 시간 표현에도 지시어를 씁니다. this morning(오늘 아침), this week(이번 주), that day(그날)처럼 this는 '지금 속한 시간', that은 '떨어진 과거나 미래의 시간'을 가리킵니다.",
      },
    ],
    examples: [
      { en: "How much is this T-shirt?", ko: "이 티셔츠 얼마예요?", note: "가까이 있는 물건 하나 → this + 단수." },
      { en: "Those shoes are really nice.", ko: "저 신발 정말 멋지다.", note: "멀리 있는 여러 개(신발 한 켤레도 복수) → those + are." },
      { en: "Is that your umbrella? — Yes, it is.", ko: "저거 네 우산이야? — 응, 맞아.", note: "대답은 it으로." },
      { en: "These apples are very sweet.", ko: "이 사과들은 아주 달다.", note: "these + 복수 명사 + are." },
      { en: "Hello, this is Jisoo. Can I speak to Mr. Kim?", ko: "여보세요, 저 지수인데요. 김 선생님과 통화할 수 있을까요?", note: "전화에서 자기를 밝힐 때 this." },
      { en: "I don't like this one. Can I see that one?", ko: "이건 마음에 안 들어요. 저것 좀 볼 수 있을까요?", note: "명사 대신 one." },
    ],
    mistakes: [
      { wrong: "This shoes are cheap.", right: "These shoes are cheap.", why: "shoes는 복수이므로 these를 씁니다." },
      { wrong: "Those is my car.", right: "That is my car.", why: "car는 하나이므로 that + is입니다." },
      { wrong: "Is this your phone? — Yes, this is.", right: "Is this your phone? — Yes, it is.", why: "대답에서는 it으로 받습니다." },
      { wrong: "This jean is too long.", right: "These jeans are too long.", why: "jeans는 항상 복수로 씁니다." },
    ],
    comparison: {
      title: "this/these vs that/those",
      headers: ["가까이 (this / these)", "멀리 (that / those)"],
      rows: [
        { a: "This is my bag.", b: "That is my bag." },
        { a: "These are my keys.", b: "Those are my keys." },
        { a: "this morning (오늘 아침)", b: "that morning (그날 아침)" },
      ],
      summary: "거리(가까이/멀리)와 수(하나/여럿)를 정하면 지시어가 결정되고, 동사와 명사도 그 수에 맞춥니다.",
    },
  },
  {
    id: "can",
    level: "A1",
    title: "can and can't",
    titleKo: "조동사 can (능력·허락·요청)",
    concept:
      "can은 동사 앞에 붙어 '~할 수 있다'(능력), '~해도 된다'(허락), '~해 줄래요?'(요청)라는 뜻을 더하는 조동사입니다. 부정은 cannot / can't, 의문문은 can을 주어 앞으로 보냅니다. 주어가 무엇이든 모양이 변하지 않고, 뒤에는 항상 동사원형이 옵니다. 'I can swim.', 'Can I open the window?', 'Can you help me?'처럼 초급 회화에서 가장 많이 쓰는 조동사입니다.",
    structure: {
      formulas: [
        "주어 + can + 동사원형 (She can drive.)",
        "주어 + can't / cannot + 동사원형 (I can't swim.)",
        "Can + 주어 + 동사원형? (Can you cook?)",
        "Yes, 주어 + can. / No, 주어 + can't.",
        "Can I + 동사원형? (허락) / Can you + 동사원형? (요청)",
      ],
      parts: [
        { label: "Modal verb", ko: "can: 모든 주어에 같은 모양 (cans ✗)" },
        { label: "Base verb", ko: "can 뒤는 동사원형 (can swims ✗, can to swim ✗)" },
        { label: "Negative", ko: "can't = cannot (붙여 씀), can not은 특별한 강조에만" },
        { label: "Degree", ko: "well / a little / at all로 정도 표현" },
      ],
      wordOrder: "정도를 나타내는 말은 문장 끝에 둡니다: I can swim well. / I can't swim at all. 의문문에서는 can이 맨 앞: Can she play the piano?",
    },
    explanation: [
      {
        heading: "능력의 can: 할 수 있는 것과 없는 것",
        body:
          "can은 지금 가지고 있는 능력이나 기술을 말할 때 씁니다. 'I can speak English.'(영어를 할 수 있어), 'My dad can't drive.'(아빠는 운전을 못 해)처럼요. can은 조동사라서 주어가 3인칭 단수여도 -s를 붙이지 않습니다. 'He cans swim'이나 'He can swims'는 모두 틀립니다. 또 can 뒤에 to를 쓰지 않습니다: I can to cook ✗. 정도를 더하고 싶으면 문장 끝에 well(잘), a little(조금), not … at all(전혀 못)을 붙입니다: I can cook a little. / I can't sing at all.",
      },
      {
        heading: "의문문과 짧은 대답",
        body:
          "능력을 물을 때는 can을 주어 앞으로 보내 'Can you swim?'이라고 합니다. do를 쓰지 않습니다(Do you can swim? ✗). 대답은 'Yes, I can.' / 'No, I can't.'처럼 can만 남기고 동사는 반복하지 않습니다. 의문사와 함께 쓰면 'What can you cook?', 'How many languages can you speak?'처럼 의문사 + can + 주어 + 동사원형 순서입니다. 면접이나 자기소개에서 'What can you do?'에 답할 때 능력을 구체적으로 말하는 연습이 중요합니다.",
      },
      {
        heading: "허락과 요청의 can",
        body:
          "Can I …?는 '제가 ~해도 될까요?'라는 허락 요청입니다: Can I use your pen? / Can I go to the bathroom? 대답은 'Sure.', 'Of course.', 'Go ahead.' 또는 'Sorry, you can't.'입니다. Can you …?는 상대에게 '~해 줄래요?'라고 부탁하는 표현입니다: Can you open the window? 더 정중하게 말하고 싶으면 could를 씁니다: Could you help me, please? 선생님이나 처음 만난 어른에게는 could나 please를 붙이는 것이 좋습니다. 이때 could는 과거가 아니라 정중함을 나타냅니다.",
      },
      {
        heading: "can과 can't의 발음",
        body:
          "긍정문의 can은 약하게 [큰] /kən/으로 말하고, 뒤의 동사에 강세를 둡니다: I can SWIM. 부정의 can't는 강하고 길게 [캔트] /kænt/로 말하며, 미국 영어에서는 끝의 t가 거의 들리지 않아 [캔]처럼 들립니다. 그래서 can과 can't는 t 소리보다 모음의 길이와 강세로 구별합니다. 짧은 대답 'Yes, I can.'에서는 can이 문장 끝에 와서 강하게 [캔]으로 발음합니다. 듣기에서 can't를 can으로 잘못 들으면 뜻이 정반대가 되니 주의하세요.",
      },
    ],
    examples: [
      { en: "I can play the guitar, but I can't sing.", ko: "나는 기타는 칠 수 있지만 노래는 못 한다.", note: "능력 / but으로 대조." },
      { en: "My grandma can speak three languages.", ko: "우리 할머니는 3개 국어를 할 수 있다.", note: "3인칭 단수에도 can 그대로." },
      { en: "Can you ride a bike? — Yes, I can.", ko: "자전거 탈 줄 알아? — 응, 탈 줄 알아.", note: "짧은 대답." },
      { en: "Can I borrow your charger?", ko: "충전기 좀 빌려도 될까?", note: "허락 요청." },
      { en: "Could you say that again, please?", ko: "다시 한번 말씀해 주시겠어요?", note: "정중한 요청 could." },
      { en: "He can't swim at all.", ko: "그는 수영을 전혀 못 한다.", note: "not … at all = 전혀." },
    ],
    mistakes: [
      { wrong: "She can dances very well.", right: "She can dance very well.", why: "can 뒤에는 동사원형입니다." },
      { wrong: "Do you can drive?", right: "Can you drive?", why: "can 의문문에는 do를 쓰지 않습니다." },
      { wrong: "I can to speak Chinese.", right: "I can speak Chinese.", why: "can 뒤에 to를 쓰지 않습니다." },
      { wrong: "I can swimming well.", right: "I can swim well.", why: "-ing가 아니라 동사원형입니다." },
    ],
    comparison: {
      title: "Can I …? vs Can you …?",
      headers: ["Can I …? (허락 구하기)", "Can you …? (부탁하기)"],
      rows: [
        { a: "Can I sit here?", b: "Can you move your bag?" },
        { a: "Can I open the window?", b: "Can you open the window?" },
        { a: "제가 ~해도 될까요?", b: "당신이 ~해 줄래요?" },
      ],
      summary: "행동하는 사람이 나면 Can I, 상대면 Can you. 더 정중하게는 Could I / Could you를 씁니다.",
    },
  },
  {
    id: "time-prepositions",
    level: "A1",
    title: "Prepositions of time: in, on, at",
    titleKo: "시간 전치사 in·on·at",
    concept:
      "시간을 말할 때 영어는 '시간의 크기'에 따라 전치사를 고릅니다. 정확한 시각과 짧은 때는 at(at 7 o'clock, at night), 요일과 날짜는 on(on Monday, on 3 May), 월·연도·계절·하루의 긴 부분은 in(in July, in 2025, in the morning)을 씁니다. 한국어는 '에' 하나로 모두 표현하므로, 영어에서는 '점(at) → 하루(on) → 그보다 긴 기간(in)'의 순서로 기억하면 쉽습니다. 그리고 next, last, this, every, tomorrow, yesterday 앞에는 전치사를 쓰지 않습니다.",
    structure: {
      formulas: [
        "at + 시각 / 짧은 때 (at 6:30, at noon, at night, at the weekend(영))",
        "on + 요일 / 날짜 / 특정한 날 (on Friday, on 25 December, on my birthday)",
        "in + 월 / 연도 / 계절 / 하루의 부분 (in March, in 2010, in winter, in the evening)",
        "전치사 없음 + next / last / this / every / tomorrow / yesterday (next Monday, every day)",
      ],
      parts: [
        { label: "at (점)", ko: "시각, noon, midnight, night, the moment" },
        { label: "on (하루)", ko: "요일, 날짜, Monday morning, Christmas Day" },
        { label: "in (긴 기간)", ko: "월, 연도, 계절, 세기, the morning/afternoon/evening" },
        { label: "No preposition", ko: "next/last/this/every + 시간, today, tonight" },
      ],
      wordOrder: "시간 표현은 보통 문장 끝에 오고, 장소와 함께 쓰면 '장소 → 시간' 순서입니다: I met her at the station at 5 p.m. 강조하려면 문장 앞에 둘 수 있습니다: On Sundays, we eat out.",
    },
    explanation: [
      {
        heading: "at: 시계 위의 한 점",
        body:
          "at은 시계에서 바늘이 가리키는 한 점처럼 짧은 순간에 씁니다. at 7 o'clock, at 9:30, at noon(정오), at midnight(자정), at lunchtime(점심시간에)처럼요. 하루의 부분 중 night만은 예외로 at night(밤에)이라고 합니다. in the night는 '한밤중 어느 때'라는 특별한 뜻입니다. 영국 영어에서는 주말도 at the weekend라고 하고, 미국 영어에서는 on the weekend라고 합니다. 둘 다 맞으니 한 가지를 골라 일관되게 쓰면 됩니다.",
      },
      {
        heading: "on: 달력의 하루 칸",
        body:
          "on은 달력에서 하루 칸을 손가락으로 짚는 느낌입니다. 요일(on Monday), 날짜(on 5 June / on June 5th), 특정한 날(on my birthday, on Christmas Day, on New Year's Day)에 씁니다. 요일과 하루의 부분을 합치면 하루가 기준이므로 on을 씁니다: on Monday morning, on Friday night. 요일을 복수로 쓰면 '~요일마다'라는 습관이 됩니다: I play tennis on Saturdays. 날짜는 'the fifth of June'처럼 서수로 읽는다는 점도 기억하세요.",
      },
      {
        heading: "in: 하루보다 긴 기간",
        body:
          "in은 하루보다 긴 기간 '안에'라는 느낌입니다. 월(in May), 연도(in 2024), 계절(in summer), 세기(in the 21st century), 그리고 하루를 크게 나눈 부분(in the morning, in the afternoon, in the evening)에 씁니다. 연도는 두 자리씩 끊어 'in twenty twenty-four'라고 읽습니다. 또 in은 '지금부터 ~후에'라는 뜻도 있습니다: The bus leaves in ten minutes.(10분 후에 출발해요) 이때 'after ten minutes'라고 하지 않습니다.",
      },
      {
        heading: "전치사를 쓰지 않는 시간 표현",
        body:
          "next, last, this, every가 붙으면 그 자체로 시간을 가리키므로 전치사가 필요 없습니다: I'll see you next Friday.(on next Friday ✗), We met last year.(in last year ✗), I go running every morning.(in every morning ✗). today, tonight, tomorrow, yesterday도 전치사 없이 씁니다: See you tomorrow. 한국어로 '다음 주 금요일에'처럼 '에'가 붙어도 영어에서는 빼야 하니, 한국어 조사를 그대로 옮기지 않도록 주의하세요.",
      },
    ],
    examples: [
      { en: "The class starts at nine o'clock.", ko: "수업은 9시에 시작한다.", note: "정확한 시각 → at." },
      { en: "My birthday is on 12 April.", ko: "내 생일은 4월 12일이다.", note: "날짜 → on. 'the twelfth of April'로 읽음." },
      { en: "We usually go skiing in January.", ko: "우리는 보통 1월에 스키를 타러 간다.", note: "월 → in." },
      { en: "I study in the evening and sleep at night.", ko: "나는 저녁에 공부하고 밤에 잔다.", note: "in the evening / at night." },
      { en: "See you next Tuesday!", ko: "다음 주 화요일에 봐!", note: "next 앞에는 전치사 없음." },
      { en: "The film starts in five minutes.", ko: "영화는 5분 후에 시작한다.", note: "in + 시간 = 지금부터 ~후에." },
    ],
    mistakes: [
      { wrong: "I was born in 3 May.", right: "I was born on 3 May.", why: "날짜에는 on." },
      { wrong: "See you on next Monday.", right: "See you next Monday.", why: "next 앞에는 전치사를 쓰지 않습니다." },
      { wrong: "I go to bed in 11 o'clock.", right: "I go to bed at 11 o'clock.", why: "시각에는 at." },
      { wrong: "I work in night.", right: "I work at night.", why: "night는 at night으로 씁니다." },
    ],
    comparison: {
      title: "in · on · at 한눈에",
      headers: ["표현", "예"],
      rows: [
        { a: "at + 시각·짧은 때", b: "at 6 p.m., at noon, at night" },
        { a: "on + 요일·날짜", b: "on Sunday, on 1 March, on my birthday" },
        { a: "in + 월·연도·계절·하루의 부분", b: "in June, in 2030, in spring, in the morning" },
      ],
      summary: "점(at) → 하루(on) → 긴 기간(in). next·last·this·every 앞에는 아무것도 쓰지 않습니다.",
    },
  },
  {
    id: "articles",
    level: "A1",
    title: "a, an and the",
    titleKo: "관사 a·an·the",
    concept:
      "영어에서는 셀 수 있는 명사 하나를 말할 때 앞에 관사를 붙여야 합니다. a/an은 '(여럿 중) 어떤 하나', the는 '말하는 사람과 듣는 사람이 둘 다 아는 바로 그것'을 가리킵니다. 처음 꺼내는 이야기에는 a/an, 다시 언급하거나 하나뿐인 것에는 the를 씁니다: I have a cat. The cat is black. a와 an은 뒤 단어의 첫 '소리'가 자음이면 a, 모음이면 an입니다. 한국어에는 관사가 없어 가장 자주 빠뜨리는 부분이니 명사를 쓸 때마다 '관사가 필요한가?'를 확인하는 습관이 중요합니다.",
    structure: {
      formulas: [
        "a + 자음 소리로 시작하는 단수 명사 (a sofa, a university)",
        "an + 모음 소리로 시작하는 단수 명사 (an apple, an hour)",
        "the + 이미 아는 것 / 하나뿐인 것 (the kitchen in my flat, the sun)",
        "관사 없음 + 일반적인 복수·셀 수 없는 명사 (I like dogs. Water is important.)",
      ],
      parts: [
        { label: "a / an", ko: "처음 말하는 것, 여러 개 중 하나, 직업 (She's a nurse.)" },
        { label: "the", ko: "앞에서 말한 것, 상황상 하나로 정해진 것, 유일한 것" },
        { label: "No article (∅)", ko: "일반적인 복수/불가산, 식사·운동·언어, home/work/school 등" },
      ],
      wordOrder: "관사는 형용사보다 앞에 옵니다: a big kitchen, the old sofa. 형용사가 모음 소리로 시작하면 an으로 바뀝니다: an old sofa, an empty room.",
    },
    explanation: [
      {
        heading: "a인가 an인가: 철자가 아니라 소리",
        body:
          "a와 an은 뜻이 같고, 뒤 단어의 첫 '소리'에 따라 고릅니다. apple, egg, umbrella처럼 모음 소리로 시작하면 an을 씁니다. 중요한 것은 철자가 아니라 소리라는 점입니다. hour는 h가 소리 나지 않아 /aʊ/로 시작하므로 an hour, university는 u로 쓰지만 /juː/(유)로 시작하므로 a university입니다. 마찬가지로 an MP3 player(엠), a one-bedroom flat(원 = /w/)처럼 읽는 소리로 판단합니다. 형용사가 앞에 오면 형용사의 첫소리를 봅니다: an apartment → a big apartment.",
      },
      {
        heading: "처음은 a, 두 번째부터는 the",
        body:
          "이야기에 처음 등장하는 것은 듣는 사람이 아직 모르므로 a/an을 씁니다. 한 번 말한 뒤에는 '아까 그것'이 되므로 the로 바꿉니다: There's a sofa and a table in the living room. The sofa is grey. 또 상황상 무엇인지 분명한 것도 the입니다. 같은 집에 사는 가족에게 'Close the door.'라고 하면 어느 문인지 서로 압니다. 집 안의 방(the kitchen, the bathroom), 하나뿐인 것(the sun, the moon, the internet)도 the를 씁니다.",
      },
      {
        heading: "관사를 쓰지 않는 경우",
        body:
          "어떤 것을 '일반적으로' 말할 때는 복수형이나 셀 수 없는 명사를 관사 없이 씁니다: I like cats.(고양이라는 동물 전체) / Coffee is expensive here. 반면 'I like the cats.'는 특정 고양이들을 가리킵니다. 식사(have breakfast), 운동(play tennis), 언어(speak English), 과목(study maths) 앞에도 관사를 쓰지 않습니다. go home, at home, go to work, go to bed, go to school처럼 장소의 '본래 목적'을 말하는 표현도 관사가 없습니다. 하지만 학교에 다른 목적으로 갈 때는 'I went to the school to meet the teacher.'처럼 the를 씁니다.",
      },
      {
        heading: "직업과 소개, 그리고 단수 명사 규칙",
        body:
          "셀 수 있는 명사가 단수일 때는 관사나 my, this 같은 한정어가 반드시 필요합니다. 'I live in apartment.'는 틀리고 'I live in an apartment.'가 맞습니다. 직업을 말할 때도 a/an을 붙입니다: My mum is a teacher. / He's an engineer. 한국어로는 '선생님이다'로 끝나지만 영어로는 a를 빼면 어색하게 들립니다. 복수(apartments)나 소유격(my apartment)이 있으면 a/an은 쓰지 않습니다: a my room ✗ → my room.",
      },
    ],
    examples: [
      { en: "I live in a small flat near the station.", ko: "나는 역 근처 작은 아파트에 산다.", note: "처음 말하는 집 → a, 근처의 그 역 → the." },
      { en: "There's an old sofa in the living room.", ko: "거실에 오래된 소파가 있다.", note: "old가 모음 소리라 an." },
      { en: "The sofa is very comfortable.", ko: "그 소파는 아주 편하다.", note: "두 번째 언급 → the." },
      { en: "My brother is a university student.", ko: "내 남동생은 대학생이다.", note: "university는 /j/ 소리라 a." },
      { en: "I usually have breakfast at home.", ko: "나는 보통 집에서 아침을 먹는다.", note: "식사·at home → 관사 없음." },
      { en: "Can you turn off the light?", ko: "불 좀 꺼 줄래?", note: "서로 아는 그 불 → the." },
    ],
    mistakes: [
      { wrong: "I have a apartment.", right: "I have an apartment.", why: "모음 소리 앞에는 an." },
      { wrong: "My sister is nurse.", right: "My sister is a nurse.", why: "직업 앞에는 a/an." },
      { wrong: "I go to the bed at 11.", right: "I go to bed at 11.", why: "go to bed는 관사 없이." },
      { wrong: "The dogs are friendly animals. (개 전체)", right: "Dogs are friendly animals.", why: "일반적인 이야기는 관사 없는 복수." },
    ],
    comparison: {
      title: "a/an vs the",
      headers: ["a / an", "the"],
      rows: [
        { a: "There's a key on the table. (어떤 열쇠)", b: "Where's the key? (우리가 아는 그 열쇠)" },
        { a: "처음 말할 때", b: "다시 말할 때, 하나뿐일 때" },
        { a: "I want a new sofa.", b: "The new sofa is in the living room." },
      ],
      summary: "듣는 사람이 '어느 것인지' 알 수 있으면 the, 모르면 a/an입니다. 일반적인 복수·불가산 명사는 관사 없이 씁니다.",
    },
  },
  {
    id: "weather-it",
    level: "A1",
    title: "It's + weather",
    titleKo: "날씨를 말하는 it",
    concept:
      "영어 문장에는 주어가 꼭 필요합니다. 그래서 날씨·기온·시간·거리처럼 특별한 주어가 없는 말을 할 때는 뜻이 없는 it을 주어로 씁니다. 한국어로는 '더워', '비 와'처럼 주어 없이 말하지만 영어로는 It's hot. / It's raining.이라고 해야 합니다. 이 it은 '그것'이라고 해석하지 않습니다. 날씨를 말하는 방법은 크게 두 가지입니다. It's + 형용사(It's sunny), It's + 동사-ing(It's raining)입니다.",
    structure: {
      formulas: [
        "It's + 날씨 형용사 (It's cold. / It's windy.)",
        "It's + 동사-ing: 지금 오는 비·눈 (It's raining. / It's snowing.)",
        "It + 동사(s): 일반적인 날씨 (It rains a lot in July.)",
        "What's the weather like? — It's …",
        "It's + 숫자 + degrees (It's 25 degrees.)",
      ],
      parts: [
        { label: "it", ko: "뜻 없는 형식상 주어 (해석하지 않음)" },
        { label: "Adjective", ko: "sunny, cloudy, windy, foggy, hot, cold, warm" },
        { label: "Verb", ko: "rain, snow (지금 = -ing, 습관 = 현재시제)" },
        { label: "Noun", ko: "There's a lot of rain / snow. (명사로도 가능)" },
      ],
      wordOrder: "정도는 형용사 앞에: It's very hot. / It's a bit cold. 시간 표현은 끝에: It's sunny today. 의문문은 Is it raining? / Is it cold outside?",
    },
    explanation: [
      {
        heading: "주어가 없어 보여도 it을 씁니다",
        body:
          "'추워요'를 영어로 'Is cold'라고 하면 주어가 없어 틀린 문장이 됩니다. 영어는 주어 없이 문장을 시작할 수 없어서, 날씨처럼 특정 주체가 없을 때는 it을 빈 주어로 넣습니다. 이 it은 날씨뿐 아니라 시각(It's 3 o'clock), 요일(It's Monday), 거리(It's 2 km to the station), 상황(It's quiet here)에도 씁니다. 'Weather is cold'처럼 weather를 주어로 쓰면 어색하므로, 날씨 자체를 말할 때는 항상 It으로 시작하세요.",
      },
      {
        heading: "형용사와 동사: sunny와 rain",
        body:
          "날씨 단어는 명사, 형용사, 동사 모양이 다르니 함께 외워야 합니다. sun(해) → sunny(화창한), cloud(구름) → cloudy(흐린), wind(바람) → windy(바람 부는), fog(안개) → foggy(안개 낀)처럼 명사에 -y를 붙이면 형용사가 됩니다. 반면 rain과 snow는 그 자체로 동사입니다. 그래서 '비가 온다'는 It's raining.(진행형) 또는 It rains.(현재시제)이고, 'It's rain.'은 틀립니다. 형용사가 필요하면 rainy, snowy를 씁니다: a rainy day, It's rainy today.",
      },
      {
        heading: "지금의 날씨와 평소의 날씨",
        body:
          "지금 창밖에 비가 오고 있으면 현재진행형을 씁니다: Look! It's snowing! 어떤 계절이나 지역의 일반적인 날씨를 말할 때는 현재시제를 씁니다: It snows a lot in Gangwon-do in winter. / It doesn't rain much in spring. 의문문도 같은 규칙입니다: Is it raining now?(지금 비 와?) / Does it rain a lot in London?(런던은 비가 많이 와?). 형용사는 시제와 상관없이 be동사를 씁니다: It's usually hot in August.",
      },
      {
        heading: "날씨를 묻고 답하기",
        body:
          "날씨를 물을 때 가장 흔한 질문은 'What's the weather like?'입니다. 'How's the weather?'도 같은 뜻입니다. 이때 like는 '좋아하다'가 아니라 '~와 같은'이라는 뜻이라 'What's the weather like?' = '날씨가 어때?'가 됩니다. 대답은 It's로 시작합니다: It's sunny but a bit cold. 기온은 It's 30 degrees.라고 하며, 한국처럼 섭씨를 쓰는 곳에서는 degrees Celsius, 미국은 Fahrenheit입니다. 'It's minus five.'(영하 5도)도 함께 알아 두세요.",
      },
    ],
    examples: [
      { en: "It's really hot today.", ko: "오늘 정말 덥다.", note: "It's + 형용사." },
      { en: "Take an umbrella. It's raining.", ko: "우산 가져가. 비 오고 있어.", note: "지금 오는 비 → 진행형." },
      { en: "It snows a lot here in January.", ko: "여기는 1월에 눈이 많이 온다.", note: "일반적인 날씨 → 현재시제." },
      { en: "What's the weather like in Busan?", ko: "부산은 날씨가 어때?", note: "날씨 묻기." },
      { en: "It's cloudy and windy this morning.", ko: "오늘 아침은 흐리고 바람이 분다.", note: "형용사 두 개를 and로." },
      { en: "It's minus ten degrees outside!", ko: "밖이 영하 10도야!", note: "기온 말하기." },
    ],
    mistakes: [
      { wrong: "Is very cold today.", right: "It's very cold today.", why: "주어 it이 필요합니다." },
      { wrong: "It's rain now.", right: "It's raining now.", why: "rain은 동사이므로 진행형 raining 또는 형용사 rainy." },
      { wrong: "The weather is sun.", right: "It's sunny.", why: "sun은 명사. 형용사는 sunny." },
      { wrong: "How is the weather like?", right: "What's the weather like? / How's the weather?", why: "like는 What과 함께 씁니다." },
    ],
    comparison: {
      title: "It's raining vs It rains",
      headers: ["It's raining (지금)", "It rains (평소)"],
      rows: [
        { a: "Look, it's raining!", b: "It rains a lot in summer." },
        { a: "Is it snowing now?", b: "Does it snow in Jeju?" },
        { a: "지금 눈앞의 날씨", b: "계절·지역의 일반적인 날씨" },
      ],
      summary: "지금 날씨는 진행형, 평소 날씨는 현재시제. 형용사(sunny, cold)는 언제나 It's + 형용사입니다.",
    },
  },
  {
    id: "adjective-position",
    level: "A1",
    title: "Adjective position and order basics",
    titleKo: "형용사의 위치와 기본 순서",
    concept:
      "형용사는 명사를 꾸며 '어떤' 것인지 설명합니다. 영어에서 형용사가 들어가는 자리는 두 곳입니다. 명사 바로 앞(a cold day)과 be동사 같은 연결 동사 뒤(The day is cold)입니다. 영어 형용사는 명사가 복수여도 모양이 바뀌지 않고(cold days, colds days ✗), 형용사 두 개 이상을 쓰면 '의견 → 크기 → 나이 → 색' 같은 기본 순서를 따릅니다: a lovely big old red house.",
    structure: {
      formulas: [
        "a/an/the + 형용사 + 명사 (a sunny day)",
        "주어 + be / look / feel + 형용사 (It looks cold.)",
        "형용사 + and + 형용사 (be동사 뒤) (It's cold and windy.)",
        "의견 + 크기 + 나이 + 색 + 명사 (a nice big new blue coat)",
      ],
      parts: [
        { label: "Before the noun", ko: "관사/소유격 + 형용사 + 명사" },
        { label: "After linking verbs", ko: "be, look, feel, get, become 뒤" },
        { label: "No plural", ko: "형용사는 -s를 붙이지 않음: warm clothes" },
        { label: "Order", ko: "의견(nice) → 크기(big) → 나이(old) → 색(red)" },
      ],
      wordOrder: "명사 앞에 형용사를 둘 이상 쓸 때는 보통 and를 쓰지 않고 순서대로 나열합니다: a big black umbrella. be동사 뒤에서는 and로 잇습니다: The umbrella is big and black.",
    },
    explanation: [
      {
        heading: "두 자리: 명사 앞, 동사 뒤",
        body:
          "형용사는 명사 바로 앞에서 그 명사를 꾸미거나(a warm jacket), be동사·look·feel 같은 연결 동사 뒤에서 주어를 설명합니다(The jacket is warm. / You look tired.). 한국어는 '따뜻한 재킷'처럼 형용사가 앞에 오는 점은 같지만, '재킷이 따뜻하다'에서 영어는 반드시 be동사가 필요합니다. 'The jacket warm.'은 동사가 없어 틀린 문장입니다. 또 look, feel 뒤에는 부사가 아니라 형용사가 옵니다: You look happy.(You look happily ✗)",
      },
      {
        heading: "형용사는 복수형이 없습니다",
        body:
          "영어 형용사는 꾸미는 명사가 하나든 여럿이든 모양이 같습니다. two hot days(hots days ✗), these new shoes(news shoes ✗)처럼요. 한국어 화자는 복수 명사에 맞춰 형용사에도 -s를 붙이는 실수를 하기도 하는데, -s는 명사에만 붙습니다. 마찬가지로 형용사 앞의 관사는 명사의 수를 따릅니다: a cold day / cold days. 단수 명사 앞에 형용사가 있어도 관사는 빠지지 않습니다: It's a beautiful day.(It's beautiful day ✗)",
      },
      {
        heading: "형용사를 여러 개 쓸 때의 순서",
        body:
          "원어민은 형용사를 여러 개 쓸 때 자연스러운 순서를 지킵니다. A1 단계에서는 '의견 → 크기 → 나이 → 색'만 기억하면 충분합니다. a nice small old car(멋지고 작은 오래된 차), a big new red umbrella(크고 새 빨간 우산)처럼요. 의견(nice, lovely, beautiful)은 개인의 판단이라 가장 앞에, 색(red, blue)은 명사에 가장 가까이 옵니다. 순서가 틀려도 뜻은 통하지만 'a red big umbrella'는 원어민에게 매우 어색하게 들립니다. 보통은 형용사를 두세 개 이상 겹쳐 쓰지 않습니다.",
      },
      {
        heading: "날씨와 옷을 묘사할 때",
        body:
          "날씨 형용사는 명사 앞(a rainy day, a cold wind)과 동사 뒤(It's rainy, The wind is cold) 모두에 씁니다. 옷과 계절을 말할 때도 자주 씁니다: In winter I wear a thick warm coat. / Summer days are long and hot. 계절 이름 앞에서는 형용사가 붙어도 관사를 보통 쓰지 않지만(in early spring), 특정한 해의 계절은 the를 씁니다: The summer was very hot last year. 형용사를 잘 쓰면 짧은 문장도 훨씬 생생해집니다.",
      },
    ],
    examples: [
      { en: "It's a beautiful sunny day.", ko: "아름답고 화창한 날이다.", note: "의견(beautiful) → 날씨(sunny) → 명사." },
      { en: "The sky looks dark.", ko: "하늘이 어두워 보인다.", note: "look + 형용사." },
      { en: "I need some warm clothes.", ko: "따뜻한 옷이 좀 필요하다.", note: "형용사는 복수형 없음." },
      { en: "She has a lovely little white dog.", ko: "그녀는 사랑스럽고 작은 흰 개를 키운다.", note: "의견 → 크기 → 색." },
      { en: "The wind is strong and cold.", ko: "바람이 강하고 차갑다.", note: "be동사 뒤 형용사 두 개는 and." },
      { en: "Autumn days are cool and dry.", ko: "가을날은 서늘하고 건조하다.", note: "복수 명사 + are + 형용사." },
    ],
    mistakes: [
      { wrong: "I bought a umbrella red.", right: "I bought a red umbrella.", why: "형용사는 명사 앞. 관사도 형용사 첫소리에 맞춰 a." },
      { wrong: "They are kinds people.", right: "They are kind people.", why: "형용사에는 -s를 붙이지 않습니다." },
      { wrong: "It's beautiful day.", right: "It's a beautiful day.", why: "단수 명사 앞 관사가 필요합니다." },
      { wrong: "a red big car", right: "a big red car", why: "크기 → 색 순서." },
    ],
    comparison: {
      title: "명사 앞 vs 동사 뒤",
      headers: ["명사 앞 (attributive)", "동사 뒤 (predicative)"],
      rows: [
        { a: "a cold day", b: "The day is cold." },
        { a: "a big black umbrella", b: "The umbrella is big and black." },
        { a: "tired students", b: "The students look tired." },
      ],
      summary: "명사 앞에서는 형용사를 순서대로 나열하고, 동사 뒤에서는 and로 잇습니다. 형용사 모양은 절대 바뀌지 않습니다.",
    },
  },
  {
    id: "wh-questions",
    level: "A1",
    title: "Wh- questions",
    titleKo: "의문사 의문문",
    concept:
      "의문사 의문문은 Yes/No가 아니라 구체적인 정보를 묻는 질문입니다. what(무엇), who(누구), where(어디), when(언제), why(왜), which(어느 것), whose(누구의), how(어떻게)를 문장 맨 앞에 두고, 그 뒤는 일반 의문문 어순(be동사/조동사/do + 주어 + 동사)을 따릅니다: Where do you live? / What is your name? / When can you come? 단, 의문사 자체가 주어일 때(Who called you?)는 do를 쓰지 않습니다.",
    structure: {
      formulas: [
        "의문사 + be동사 + 주어? (Where is the station?)",
        "의문사 + do/does/did + 주어 + 동사원형? (What do you do?)",
        "의문사 + can/will 등 + 주어 + 동사원형? (When can you start?)",
        "How + 형용사/부사 …? (How old / How often / How long / How far)",
        "의문사(주어) + 동사? (Who lives here? / What happened?)",
      ],
      parts: [
        { label: "Question word", ko: "what, who, where, when, why, which, whose, how" },
        { label: "Auxiliary", ko: "be / do / does / did / can …" },
        { label: "Subject", ko: "you, she, your brother …" },
        { label: "Main verb", ko: "조동사 뒤에는 동사원형" },
      ],
      wordOrder: "Wh- + 조동사 + 주어 + 동사 순서(QASV)가 기본입니다. 'Where you live?'처럼 조동사를 빼거나 'Where you do live?'처럼 순서를 바꾸면 틀립니다.",
    },
    explanation: [
      {
        heading: "의문사의 뜻과 짝",
        body:
          "what은 사물·행동(What do you want?), who는 사람(Who is she?), where는 장소, when은 시간, why는 이유(대답은 because), which는 정해진 몇 개 중 선택(Which colour, red or blue?), whose는 소유(Whose bag is this?)를 묻습니다. how는 방법(How do you go to school?)과 상태(How are you?)를 묻고, 형용사·부사와 결합해 How old(나이), How much(가격·양), How many(수), How often(빈도), How long(기간·길이), How far(거리)처럼 쓰입니다. what time, what kind of처럼 what 뒤에 명사를 붙이기도 합니다.",
      },
      {
        heading: "어순: 의문사 + 조동사 + 주어 + 동사",
        body:
          "의문사 의문문은 Yes/No 의문문 앞에 의문사를 붙인 모양입니다. Do you live in Seoul? → Where do you live? / Is she your sister? → Who is she? / Can you start? → When can you start? 이처럼 조동사(do, does, is, can)가 주어 앞에 와야 합니다. 3인칭 단수 현재는 does, 과거는 did를 쓰고, 이때 본동사는 원형입니다: Where does she work?(works ✗) / What did you eat?(ate ✗). be동사 문장에는 do를 쓰지 않습니다: Where are you from?(Where do you are from ✗)",
      },
      {
        heading: "주어를 묻는 질문: do를 쓰지 않아요",
        body:
          "Who와 What이 문장의 '주어'를 물을 때는 평서문 어순을 그대로 쓰고 do/does/did를 넣지 않습니다. 'Mina called Tom.'에서 전화한 사람(주어)을 물으면 'Who called Tom?'이고, 전화를 받은 사람(목적어)을 물으면 'Who did Mina call?'입니다. 주어 질문에서 현재시제는 3인칭 단수 동사를 씁니다: Who lives here? / What makes you happy? 'Who did call you?'는 강조가 아닌 한 틀린 문장입니다. 대답의 주어가 무엇인지를 먼저 생각하면 구별하기 쉽습니다.",
      },
      {
        heading: "질문과 대답을 짝으로",
        body:
          "의문사 의문문에는 Yes/No로 대답하지 않고, 의문사가 묻는 정보를 줍니다. Where? → 장소(In Busan.), When? → 시간(At six.), Why? → 이유(Because I was tired.), How often? → 빈도(Twice a week.), How long? → 기간(For two years. / About an hour.) 일상 대화에서는 짧게 정보만 말해도 됩니다. 처음 만난 사람에게 질문할 때는 Why를 연달아 쓰면 따지는 것처럼 들릴 수 있어, 'What brings you to Korea?'처럼 부드럽게 바꿔 묻기도 합니다.",
      },
    ],
    examples: [
      { en: "Where do you work?", ko: "어디서 일하세요?", note: "의문사 + do + 주어 + 동사원형." },
      { en: "What time does the class start?", ko: "수업은 몇 시에 시작해요?", note: "what + 명사, 3인칭 단수 → does." },
      { en: "Whose phone is this?", ko: "이거 누구 휴대폰이야?", note: "whose + 명사." },
      { en: "How often do you exercise?", ko: "얼마나 자주 운동하세요?", note: "빈도 묻기." },
      { en: "Who made this cake?", ko: "이 케이크 누가 만들었어?", note: "주어 질문 → did 없음." },
      { en: "Why are you learning English? — Because I want to travel.", ko: "왜 영어를 배워요? — 여행하고 싶어서요.", note: "why ↔ because." },
    ],
    mistakes: [
      { wrong: "Where you live?", right: "Where do you live?", why: "조동사 do가 필요합니다." },
      { wrong: "What does she likes?", right: "What does she like?", why: "does 뒤에는 동사원형." },
      { wrong: "Who did break the window?", right: "Who broke the window?", why: "주어를 묻는 질문에는 did를 쓰지 않습니다." },
      { wrong: "How many years do you have?", right: "How old are you?", why: "나이는 How old + be동사." },
    ],
    comparison: {
      title: "목적어 질문 vs 주어 질문",
      headers: ["목적어 질문 (do 있음)", "주어 질문 (do 없음)"],
      rows: [
        { a: "Who did you call? (네가 누구에게 전화했어?)", b: "Who called you? (누가 너에게 전화했어?)" },
        { a: "What did she buy?", b: "What happened?" },
        { a: "Who does he live with?", b: "Who lives here?" },
      ],
      summary: "대답이 문장의 주어가 되면 do 없이 평서문 어순, 그 밖의 모든 의문사 질문은 의문사 + 조동사 + 주어 + 동사입니다.",
    },
  },
  {
    id: "was-were",
    level: "A1",
    title: "was and were",
    titleKo: "be동사 과거형 was·were",
    concept:
      "be동사(am, is, are)의 과거형은 was와 were 두 가지뿐입니다. I, he, she, it과 단수 명사에는 was, you, we, they와 복수 명사에는 were를 씁니다. '~이었다, ~에 있었다, ~한 상태였다'를 말할 때 쓰며, 부정은 wasn't / weren't, 의문문은 Was/Were를 주어 앞으로 보냅니다. 일반동사 과거와 달리 did를 쓰지 않는다는 점이 중요합니다: Were you tired?(Did you tired ✗)",
    structure: {
      formulas: [
        "I / He / She / It + was + 형용사·명사·장소 (I was tired.)",
        "You / We / They + were + … (They were at home.)",
        "주어 + wasn't / weren't + … (It wasn't cold.)",
        "Was / Were + 주어 + …? (Were you at school?)",
        "Yes, I was. / No, they weren't.",
      ],
      parts: [
        { label: "was", ko: "I, he, she, it, 단수 명사 (am, is의 과거)" },
        { label: "were", ko: "you, we, they, 복수 명사 (are의 과거)" },
        { label: "Negative", ko: "was not = wasn't, were not = weren't" },
        { label: "There was / were", ko: "There was a problem. / There were many people." },
      ],
      wordOrder: "과거 시간 표현은 보통 문장 끝에: I was at home yesterday. 의문사 의문문은 Wh- + was/were + 주어: Where were you last night?",
    },
    explanation: [
      {
        heading: "현재형에서 과거형으로",
        body:
          "현재형 be동사를 과거로 바꾸는 규칙은 간단합니다. am과 is는 was로, are는 were로 바뀝니다. I am tired → I was tired. / She is at work → She was at work. / They are happy → They were happy. 주의할 점은 you입니다. you는 한 사람이어도 항상 were를 씁니다: You were right.(You was ✗) 복수 명사 주어(My parents, The children)도 were입니다. 한국어로는 '피곤했다, 집에 있었다, 학생이었다'처럼 다양하게 해석되지만 영어로는 모두 was/were 하나로 표현합니다.",
      },
      {
        heading: "부정문과 의문문",
        body:
          "부정문은 was/were 뒤에 not을 붙이고, 말할 때는 wasn't, weren't로 줄입니다: The test wasn't difficult. / We weren't late. 의문문은 was/were를 주어 앞으로 보냅니다: Was the film good? / Were you at the party? 짧은 대답은 Yes, it was. / No, I wasn't.처럼 was/were로 답합니다. 일반동사 과거 질문(Did you go?)과 섞어 'Did you tired?', 'Were you go?'처럼 쓰지 않도록 주의하세요. 형용사·명사·장소가 오면 was/were, 동작 동사가 오면 did입니다.",
      },
      {
        heading: "의문사와 함께, There was/were",
        body:
          "의문사 질문은 Wh- + was/were + 주어 순서입니다: Where were you yesterday? / How was your weekend? / Why was he angry? 특히 'How was …?'(어땠어?)는 여행, 시험, 주말, 영화 등의 소감을 묻는 매우 흔한 질문입니다. 과거에 무엇이 '있었다'고 할 때는 There was + 단수/불가산, There were + 복수를 씁니다: There was a lot of traffic. / There were twenty people at the party. 부정은 There wasn't / There weren't any …입니다.",
      },
      {
        heading: "was born: 태어나다",
        body:
          "'태어났다'는 영어에서 항상 be born의 과거형으로 말합니다: I was born in 2002. / My parents were born in Daegu. 'I born in …'이나 'I am born …'은 틀립니다. 태어난 연도·월에는 in, 날짜에는 on, 장소에는 in을 씁니다: I was born on 3 March in Gwangju. 생년월일을 묻는 질문은 'When were you born?', 'Where were you born?'입니다. 이렇게 was/were는 자기소개에서도 꼭 필요한 표현입니다.",
      },
    ],
    examples: [
      { en: "I was very tired last night.", ko: "어젯밤 나는 아주 피곤했다.", note: "I → was." },
      { en: "My friends were at the cinema.", ko: "내 친구들은 영화관에 있었다.", note: "복수 주어 → were." },
      { en: "The exam wasn't difficult.", ko: "시험은 어렵지 않았다.", note: "부정 wasn't." },
      { en: "Were you at home on Sunday? — Yes, I was.", ko: "일요일에 집에 있었어? — 응, 있었어.", note: "의문문과 짧은 대답." },
      { en: "How was your trip?", ko: "여행 어땠어?", note: "소감 묻기." },
      { en: "I was born in Jeonju in 2003.", ko: "나는 2003년에 전주에서 태어났다.", note: "be born의 과거." },
    ],
    mistakes: [
      { wrong: "You was late.", right: "You were late.", why: "you는 항상 were." },
      { wrong: "Did you tired yesterday?", right: "Were you tired yesterday?", why: "형용사 앞에는 be동사 과거 was/were." },
      { wrong: "I born in 2001.", right: "I was born in 2001.", why: "'태어나다'는 be born." },
      { wrong: "There was many people.", right: "There were many people.", why: "복수 명사 → There were." },
    ],
    comparison: {
      title: "was/were vs did",
      headers: ["was / were (be동사 과거)", "did (일반동사 과거)"],
      rows: [
        { a: "Were you tired? (상태)", b: "Did you sleep well? (동작)" },
        { a: "I wasn't at home.", b: "I didn't go home." },
        { a: "Where were you?", b: "Where did you go?" },
      ],
      summary: "뒤에 형용사·명사·장소가 오면 was/were, 동작을 나타내는 동사가 오면 did를 씁니다. 둘을 한 문장에서 섞지 않습니다.",
    },
  },
  {
    id: "past-simple-regular",
    level: "A1",
    title: "Past simple: regular verbs, did and didn't",
    titleKo: "규칙동사 과거형과 did",
    concept:
      "이미 끝난 과거의 동작을 말할 때는 과거시제를 씁니다. 대부분의 동사는 끝에 -ed를 붙여 과거형을 만듭니다: play → played, watch → watched, visit → visited. 과거형은 주어가 누구든 같은 모양입니다(I/She/They played). 부정문과 의문문에서는 did가 과거를 대신 표시하므로 본동사는 원형으로 돌아갑니다: I didn't play. / Did you play? 이 '긍정은 -ed, 부정·의문은 did + 원형' 규칙이 과거시제의 핵심입니다.",
    structure: {
      formulas: [
        "주어 + 동사-ed (We watched a film.)",
        "주어 + didn't + 동사원형 (She didn't call me.)",
        "Did + 주어 + 동사원형? (Did you enjoy it?)",
        "Yes, 주어 + did. / No, 주어 + didn't.",
        "의문사 + did + 주어 + 동사원형? (What did you cook?)",
      ],
      parts: [
        { label: "-ed", ko: "규칙동사 과거형, 모든 주어에 같은 모양" },
        { label: "Spelling", ko: "e로 끝나면 -d / 자음+y → -ied / 단모음+자음 → 자음 겹침" },
        { label: "did / didn't", ko: "부정·의문에서 과거를 표시, 뒤에는 동사원형" },
        { label: "Time words", ko: "yesterday, last …, … ago, in 2020" },
      ],
      wordOrder: "과거 시간 표현은 문장 끝이나 맨 앞에 둡니다: I visited my aunt last Sunday. / Last Sunday, I visited my aunt.",
    },
    explanation: [
      {
        heading: "-ed 철자 규칙",
        body:
          "대부분은 그냥 -ed를 붙이면 됩니다: walk → walked, clean → cleaned. e로 끝나는 동사는 -d만: live → lived, dance → danced. '자음 + y'로 끝나면 y를 i로 바꾸고 -ed: study → studied, try → tried. 그러나 '모음 + y'는 그대로: play → played, enjoy → enjoyed. 강세가 있는 '짧은 모음 + 자음 하나'로 끝나면 자음을 겹칩니다: stop → stopped, plan → planned, chat → chatted. 진행형 -ing 철자 규칙과 비슷하니 함께 정리해 두면 좋습니다.",
      },
      {
        heading: "부정문: didn't + 동사원형",
        body:
          "과거 부정문은 did not(줄여서 didn't)을 동사 앞에 넣고, 본동사는 원형으로 돌려놓습니다. 'I didn't watched'처럼 과거를 두 번 표시하면 틀립니다. did가 이미 과거를 나타내기 때문입니다: I didn't watch TV last night. / He didn't like the food. 주어가 3인칭 단수여도 doesn't가 아니라 didn't입니다. 과거에는 does/do 구분이 사라지고 모든 주어에 did 하나만 쓰므로 현재시제보다 오히려 간단합니다.",
      },
      {
        heading: "의문문과 짧은 대답",
        body:
          "Yes/No 의문문은 Did를 문장 맨 앞에 두고 동사원형을 씁니다: Did you call her? / Did it rain? 대답은 Yes, I did. / No, I didn't.처럼 did로 받습니다. 의문사 질문은 의문사 + did + 주어 + 동사원형: Where did you stay? / What did she cook? / When did they arrive? 단, 앞 단원에서 배운 것처럼 의문사가 주어일 때는 did 없이 과거형을 씁니다: Who cooked dinner? 또 be동사(was/were)는 did와 함께 쓰지 않습니다: Were you tired?(Did you tired ✗)",
      },
      {
        heading: "이야기를 과거로 이어 가기",
        body:
          "주말이나 여행 이야기를 할 때는 모든 동작 동사를 과거로 맞춰야 합니다. 한국어로는 '토요일에 친구를 만나서 영화를 보고 저녁을 먹었다'처럼 마지막 동사만 과거로 해도 되지만, 영어는 각 동사가 모두 과거형입니다: On Saturday I met a friend, watched a film and had dinner. 순서를 나타내는 First, Then, After that, Finally를 쓰면 이야기가 자연스럽게 이어집니다. 규칙동사와 함께 자주 쓰는 불규칙동사(went, had, saw, ate, got, came)도 함께 익혀 두세요.",
      },
    ],
    examples: [
      { en: "We played badminton in the park.", ko: "우리는 공원에서 배드민턴을 쳤다.", note: "play → played (모음 + y)." },
      { en: "She studied all weekend.", ko: "그녀는 주말 내내 공부했다.", note: "study → studied (자음 + y)." },
      { en: "I didn't watch the match.", ko: "나는 그 경기를 보지 않았다.", note: "didn't + 원형." },
      { en: "Did you enjoy the concert? — Yes, I did.", ko: "콘서트 재밌었어? — 응.", note: "Did + 주어 + 원형?" },
      { en: "What did you cook for dinner?", ko: "저녁으로 뭘 요리했어?", note: "의문사 + did." },
      { en: "They stopped at a café and chatted for hours.", ko: "그들은 카페에 들러 몇 시간 동안 수다를 떨었다.", note: "자음 겹침: stopped, chatted." },
    ],
    mistakes: [
      { wrong: "I didn't visited my aunt.", right: "I didn't visit my aunt.", why: "didn't 뒤에는 원형." },
      { wrong: "Did she called you?", right: "Did she call you?", why: "Did 뒤에는 원형." },
      { wrong: "He studyed English.", right: "He studied English.", why: "자음 + y → -ied." },
      { wrong: "We planed a trip.", right: "We planned a trip.", why: "단모음 + 자음 → 자음 겹침." },
    ],
    comparison: {
      title: "현재 vs 과거",
      headers: ["현재 (do/does)", "과거 (did)"],
      rows: [
        { a: "She works. / She doesn't work.", b: "She worked. / She didn't work." },
        { a: "Does he cook?", b: "Did he cook?" },
        { a: "주어에 따라 do/does", b: "모든 주어에 did" },
      ],
      summary: "긍정은 -ed 하나로, 부정·의문은 did + 동사원형으로. 과거 표시는 한 번만 합니다.",
    },
  },
  {
    id: "want-would-like",
    level: "A1",
    title: "want to and would like to",
    titleKo: "want to와 would like to",
    concept:
      "하고 싶은 일을 말할 때는 want to + 동사원형 또는 would like to + 동사원형을 씁니다. 둘 다 '~하고 싶다'는 뜻이지만, want는 직접적이고 일상적이며, would like(줄여서 'd like)는 더 정중하고 부드럽습니다. 친구에게는 'I want to see that film.', 가게·식당이나 처음 만난 사람에게는 'I'd like to book a table.'처럼 상황에 따라 고릅니다. 상대의 바람을 묻거나 초대할 때는 'Would you like to …?'를 씁니다.",
    structure: {
      formulas: [
        "주어 + want(s) to + 동사원형 (I want to go home.)",
        "주어 + would ('d) like to + 동사원형 (I'd like to try it.)",
        "주어 + don't / doesn't want to + 동사원형 (She doesn't want to come.)",
        "Do you want to …? / Would you like to …? (초대·제안)",
        "want / would like + 명사 (I want a coffee. / I'd like a coffee.)",
      ],
      parts: [
        { label: "want to", ko: "직접적인 바람, 3인칭 단수 wants" },
        { label: "would like to", ko: "정중한 바람, 모든 주어에 같은 모양" },
        { label: "to + base verb", ko: "to 뒤에는 동사원형 (to go, to see)" },
        { label: "Invitation", ko: "Would you like to …? — I'd love to! / Sorry, I can't." },
      ],
      wordOrder: "시간 표현은 문장 끝: I'd like to go to the beach this weekend. 부정은 want 앞에 don't/doesn't, would like는 보통 부정 대신 'I'd rather not' 또는 'I don't want to'를 씁니다.",
    },
    explanation: [
      {
        heading: "want to: 가장 기본적인 바람",
        body:
          "want to + 동사원형은 '~하고 싶다'를 가장 직접적으로 말합니다: I want to learn Spanish. / We want to go camping. 주어가 3인칭 단수면 wants: My son wants to be a pilot. 부정은 don't/doesn't want to, 의문은 Do/Does … want to …?입니다. want 뒤에 -ing를 쓰지 않으니 주의하세요: I want going ✗. 또 want는 직설적이라 식당에서 'I want a steak.'라고 하면 아이처럼 들릴 수 있습니다. 이럴 때는 would like가 좋습니다.",
      },
      {
        heading: "would like to: 정중한 바람",
        body:
          "would like to는 want to의 정중한 표현입니다. 말할 때는 I'd, you'd, we'd처럼 줄여 씁니다: I'd like to make a reservation. / We'd like to see the menu. would는 모든 주어에 같은 모양이어서 'She would likes'처럼 -s를 붙이지 않습니다. 명사가 오면 to 없이 씁니다: I'd like a window seat. A1 단원 7에서 배운 I like(평소 취향)와 I'd like(지금 원함)를 꼭 구별하세요. 'I like to dance'는 춤추는 걸 좋아한다는 뜻이고, 'I'd like to dance'는 지금 춤추고 싶다는 뜻입니다.",
      },
      {
        heading: "초대하고 대답하기",
        body:
          "누군가를 초대하거나 함께하자고 할 때는 'Would you like to + 동사원형?'이 가장 정중하고, 친한 사이에서는 'Do you want to …?'도 자주 씁니다: Would you like to come to my party? / Do you want to grab lunch? 수락은 'I'd love to!', 'Sure, that sounds great!', 거절은 'I'd love to, but I can't. I'm busy on Saturday.'처럼 이유를 덧붙여 부드럽게 합니다. 'Would you like …?'에 'Yes, I would like.'처럼 대답하면 어색하고, 'Yes, please.'나 'I'd love to.'가 자연스럽습니다.",
      },
      {
        heading: "want와 would like 비교 정리",
        body:
          "의미는 거의 같지만 상황과 관계에 따라 고릅니다. 가족·친구와 편하게: I want to stay home tonight. 가게·회사·처음 만난 사람에게: I'd like to ask a question. 과거에 원했던 일은 wanted to: I wanted to call you, but I forgot. would like의 과거는 A1 단계에서는 wanted to로 말하면 충분합니다. 원하는 것이 다른 사람의 행동이면 want + 사람 + to: I want you to come.(네가 왔으면 좋겠어) / I'd like you to meet my sister.(내 여동생을 소개할게)",
      },
    ],
    examples: [
      { en: "I want to go to the cherry blossom festival.", ko: "벚꽃 축제에 가고 싶어.", note: "want to + 원형." },
      { en: "My brother doesn't want to come.", ko: "내 남동생은 오고 싶어 하지 않아.", note: "doesn't want to." },
      { en: "I'd like to book two tickets, please.", ko: "표 두 장 예매하고 싶어요.", note: "정중한 would like to." },
      { en: "Would you like to have dinner with us?", ko: "저희랑 저녁 드실래요?", note: "정중한 초대." },
      { en: "I'd love to, but I'm busy tonight.", ko: "정말 그러고 싶은데 오늘 밤엔 바빠.", note: "부드러운 거절." },
      { en: "I'd like you to meet my friend Jae.", ko: "내 친구 재를 소개할게.", note: "would like + 사람 + to." },
    ],
    mistakes: [
      { wrong: "I want go to the park.", right: "I want to go to the park.", why: "want 뒤에 to가 필요합니다." },
      { wrong: "She would likes to come.", right: "She would like to come.", why: "would 뒤에는 원형 like." },
      { wrong: "Would you like to coming?", right: "Would you like to come?", why: "to 뒤에는 동사원형." },
      { wrong: "Would you like some tea? — Yes, I would like.", right: "Yes, please. / I'd love some.", why: "would like 뒤를 비워 두지 않습니다." },
    ],
    comparison: {
      title: "want to vs would like to",
      headers: ["want to (직접적)", "would like to (정중)"],
      rows: [
        { a: "I want to sit here.", b: "I'd like to sit here, please." },
        { a: "Do you want to come?", b: "Would you like to come?" },
        { a: "가족·친구, 편한 상황", b: "가게·식당·처음 만난 사람" },
      ],
      summary: "뜻은 같고 정중함이 다릅니다. 두 표현 모두 뒤에 to + 동사원형이 옵니다.",
    },
  },
  {
    id: "suggestions",
    level: "A1",
    title: "Let's… / Why don't we…? / How about…?",
    titleKo: "제안하기",
    concept:
      "함께 무언가를 하자고 제안할 때 영어는 몇 가지 정해진 틀을 씁니다. Let's + 동사원형(~하자), Why don't we + 동사원형?(~하는 게 어때?), How about / What about + -ing 또는 명사?(~는 어때?), Shall we + 동사원형?(~할까?)입니다. 각 틀마다 뒤에 오는 동사 모양이 달라서 섞어 쓰면 틀리기 쉽습니다. 대답할 때는 동의(Good idea! / Sounds great!)와 거절(I'm not sure… / Maybe another time.)을 정중하게 하는 표현도 함께 익힙니다.",
    structure: {
      formulas: [
        "Let's + 동사원형 (Let's take the bus.)",
        "Let's not + 동사원형 (Let's not go by taxi.)",
        "Why don't we + 동사원형? (Why don't we meet at six?)",
        "How about / What about + -ing / 명사? (How about going to the beach?)",
        "Shall we + 동사원형? (Shall we start?)",
      ],
      parts: [
        { label: "Let's = Let us", ko: "말하는 사람을 포함한 제안" },
        { label: "Why don't we …?", ko: "이유를 묻는 게 아니라 부드러운 제안" },
        { label: "How about + -ing", ko: "about은 전치사라 뒤에 -ing나 명사" },
        { label: "Replies", ko: "Good idea! / Sounds good! / I'd rather … / Maybe another time." },
      ],
      wordOrder: "제안 뒤에 시간·장소를 덧붙입니다: Let's meet at the station at ten. 의문문 형태(Why don't we …? / How about …?)는 끝에 물음표를 붙입니다.",
    },
    explanation: [
      {
        heading: "Let's: 가장 짧고 직접적인 제안",
        body:
          "Let's는 Let us의 줄임말로 '(우리) ~하자'라는 뜻입니다. 뒤에는 반드시 동사원형이 옵니다: Let's go! / Let's have lunch. 'Let's going'이나 'Let's to go'는 틀립니다. 하지 말자고 할 때는 Let's not + 동사원형: Let's not take the car. It's hard to park. 대답은 동의하면 'OK, let's do that!', 'Great idea!', 다른 생각이 있으면 'Hmm, how about …?'으로 새 제안을 합니다. Let's는 친구나 동료 사이에서 가장 많이 쓰는 표현입니다.",
      },
      {
        heading: "Why don't we …? 는 질문이 아니에요",
        body:
          "Why don't we + 동사원형?은 글자 그대로는 '왜 우리는 ~하지 않나요?'지만 실제로는 '~하는 게 어때?'라는 부드러운 제안입니다: Why don't we take the subway? 상대에게만 권할 때는 Why don't you …?를 씁니다: Why don't you take a break?(좀 쉬는 게 어때?) 한국어 화자가 이 표현을 '왜'의 질문으로 오해하고 'Because …'로 대답하면 대화가 어색해집니다. 대답은 제안에 대한 동의나 거절입니다: That's a good idea.",
      },
      {
        heading: "How about / What about + -ing",
        body:
          "How about과 What about은 뒤에 명사나 동사-ing가 옵니다. about이 전치사이기 때문입니다: How about Saturday? / What about going by bike? 'How about go'처럼 원형을 쓰면 틀립니다. 이 표현은 앞의 제안이나 질문에 다른 선택지를 내놓을 때 특히 자연스럽습니다: A: Let's meet on Friday. B: I'm busy on Friday. How about Saturday? 또 상대의 의견을 물을 때도 씁니다: I'm having pizza. What about you?(너는?)",
      },
      {
        heading: "Shall we …? 와 대답 표현",
        body:
          "Shall we + 동사원형?은 '~할까요?'라는 제안으로, 영국 영어에서 특히 많이 쓰고 약간 정중합니다: Shall we go? / Shall we order now? 미국 영어에서는 'Should we …?'도 비슷하게 씁니다. 제안에 대한 대답은 다양하게 익혀 두면 좋습니다. 동의: Sounds great! / Good idea! / Sure, why not? 부분 동의: OK, but … 거절: I'm not sure. / I'd rather stay home. / Maybe another time. 거절할 때는 이유를 덧붙이는 것이 예의입니다.",
      },
    ],
    examples: [
      { en: "Let's go to the festival on Saturday.", ko: "토요일에 축제 가자.", note: "Let's + 원형." },
      { en: "Let's not take a taxi. It's expensive.", ko: "택시 타지 말자. 비싸.", note: "Let's not." },
      { en: "Why don't we meet at the station?", ko: "역에서 만나는 게 어때?", note: "제안 (이유 질문 아님)." },
      { en: "How about taking the train?", ko: "기차 타는 건 어때?", note: "How about + -ing." },
      { en: "What about Sunday instead?", ko: "대신 일요일은 어때?", note: "What about + 명사." },
      { en: "Shall we order now? — Good idea.", ko: "이제 주문할까? — 좋아.", note: "Shall we + 원형." },
    ],
    mistakes: [
      { wrong: "Let's going to the cinema.", right: "Let's go to the cinema.", why: "Let's 뒤에는 원형." },
      { wrong: "How about go to the park?", right: "How about going to the park?", why: "How about 뒤에는 -ing." },
      { wrong: "Why don't we to meet later?", right: "Why don't we meet later?", why: "to 없이 원형." },
      { wrong: "Why don't we eat out? — Because I'm hungry.", right: "Why don't we eat out? — Good idea!", why: "제안에는 이유가 아니라 동의/거절로 답합니다." },
    ],
    comparison: {
      title: "제안 표현과 뒤에 오는 형태",
      headers: ["표현", "뒤에 오는 형태"],
      rows: [
        { a: "Let's / Why don't we / Shall we", b: "동사원형 (go, meet, take)" },
        { a: "How about / What about", b: "-ing 또는 명사 (going, Sunday)" },
        { a: "Would you like to", b: "to + 동사원형 (to come)" },
      ],
      summary: "about 뒤에만 -ing가 오고, 나머지 제안 표현은 동사원형입니다.",
    },
  },
  {
    id: "be-going-to",
    level: "A2",
    title: "be going to",
    titleKo: "be going to (계획과 근거 있는 예측)",
    concept:
      "be going to + 동사원형은 미래를 말하는 가장 흔한 방법 중 하나입니다. 두 가지 경우에 씁니다. 첫째, 말하기 전에 이미 정해 둔 계획이나 의도(I'm going to study abroad next year.), 둘째, 지금 눈앞의 증거를 보고 하는 예측(Look at those clouds. It's going to rain.)입니다. be동사는 주어에 맞춰 am/is/are로 바꾸고, going to 뒤에는 항상 동사원형을 씁니다. 구어에서는 going to를 gonna로 줄여 말하는 경우가 많습니다.",
    structure: {
      formulas: [
        "주어 + am/is/are + going to + 동사원형 (She's going to start a new job.)",
        "주어 + am not / isn't / aren't + going to + 동사원형 (We aren't going to move.)",
        "Am/Is/Are + 주어 + going to + 동사원형? (Are you going to apply?)",
        "의문사 + am/is/are + 주어 + going to + 동사원형? (What are you going to do?)",
      ],
      parts: [
        { label: "be", ko: "주어에 맞춘 am / is / are (시제 표시)" },
        { label: "going to", ko: "고정된 덩어리, 구어로 gonna" },
        { label: "Base verb", ko: "동사원형 (to 뒤)" },
        { label: "Time", ko: "tomorrow, next …, this …, in 2030, soon" },
      ],
      wordOrder: "미래 시간 표현은 보통 문장 끝: I'm going to visit my parents next weekend. 장소로 '가다'를 말할 때도 그대로 씁니다: I'm going to go to Japan.(구어에서는 I'm going to Japan.도 가능)",
    },
    explanation: [
      {
        heading: "이미 정한 계획과 의도",
        body:
          "be going to의 가장 중요한 쓰임은 '말하기 전에 이미 마음먹은 일'입니다. 'I'm going to learn to drive this summer.'라고 하면 운전을 배우기로 이미 결정했다는 뜻입니다. 그래서 새해 결심, 진로 계획, 여행 계획을 말할 때 자연스럽습니다. 반대로 말하는 순간에 즉석에서 결정한 일에는 will을 씁니다(이 차이는 다음 문법 레슨에서 자세히 다룹니다). 계획을 물을 때는 'What are you going to do after graduation?', 'Are you going to apply for that job?'처럼 묻습니다.",
      },
      {
        heading: "눈앞의 증거로 하는 예측",
        body:
          "be going to는 지금 보이는 증거나 상황을 바탕으로 곧 일어날 일을 예측할 때도 씁니다. 하늘에 먹구름이 잔뜩 끼었으면 'It's going to rain.', 아이가 식탁 끝에 컵을 두면 'That glass is going to fall!', 친구 배가 많이 나왔으면(임신) 'She's going to have a baby.'라고 합니다. 이 경우 '내 생각에는'이라는 의견보다는 '증거로 보아 확실하다'는 느낌이 강합니다. 개인적인 생각이나 믿음에 근거한 예측에는 주로 will을 씁니다: I think it'll be sunny tomorrow.",
      },
      {
        heading: "형태: be동사를 잊지 마세요",
        body:
          "한국어 화자가 가장 자주 하는 실수는 be동사를 빼는 것입니다: I going to buy a car ✗ → I'm going to buy a car. be동사가 시제와 주어를 표시하므로 반드시 필요합니다. 부정문은 be 뒤에 not: He isn't going to come. 의문문은 be를 주어 앞으로: Is it going to be cold? 짧은 대답도 be동사로: Yes, it is. / No, I'm not. 또 going to 뒤에 -ing나 과거형을 쓰지 않습니다: I'm going to studying ✗ → I'm going to study.",
      },
      {
        heading: "과거의 계획: was/were going to",
        body:
          "be going to를 과거형으로 바꾸면 '~하려고 했다(그런데 못 했다)'라는 뜻이 됩니다: I was going to call you, but I forgot.(전화하려고 했는데 잊어버렸어) We were going to go camping, but it rained. 계획이 바뀌었거나 이루어지지 않은 상황을 설명할 때 아주 유용합니다. 사과하거나 변명할 때도 자주 씁니다. 이처럼 be동사의 시제만 바꾸면 '과거에서 본 미래'를 표현할 수 있습니다.",
      },
    ],
    examples: [
      { en: "I'm going to study design in Milan.", ko: "나는 밀라노에서 디자인을 공부할 거야.", note: "이미 정한 계획." },
      { en: "Look at the sky! It's going to snow.", ko: "하늘 좀 봐! 눈이 오겠다.", note: "증거에 근거한 예측." },
      { en: "We aren't going to buy a house this year.", ko: "올해는 집을 사지 않을 거야.", note: "부정." },
      { en: "What are you going to do after graduation?", ko: "졸업 후에 뭐 할 거야?", note: "의문사 의문문." },
      { en: "Is your sister going to move to Seoul?", ko: "네 언니 서울로 이사 와?", note: "Yes/No 의문문." },
      { en: "I was going to call you, but my phone died.", ko: "전화하려고 했는데 휴대폰이 꺼졌어.", note: "이루지 못한 과거 계획." },
    ],
    mistakes: [
      { wrong: "I going to start a business.", right: "I'm going to start a business.", why: "be동사가 필요합니다." },
      { wrong: "She is going to visits Paris.", right: "She is going to visit Paris.", why: "to 뒤에는 동사원형." },
      { wrong: "Are you going to studying tonight?", right: "Are you going to study tonight?", why: "-ing가 아니라 동사원형." },
      { wrong: "Do you going to come?", right: "Are you going to come?", why: "의문문은 be동사를 앞으로." },
    ],
    comparison: {
      title: "현재진행형 vs be going to",
      headers: ["현재진행형 (확정된 일정)", "be going to (의도·계획)"],
      rows: [
        { a: "I'm meeting Jun at six. (약속이 잡혀 있음)", b: "I'm going to talk to Jun about it. (마음먹음)" },
        { a: "We're flying to Osaka on Friday. (표 예매됨)", b: "We're going to travel more next year. (의도)" },
        { a: "시간·장소가 정해진 약속", b: "결심·의도, 증거에 근거한 예측" },
      ],
      summary: "가까운 미래의 확정된 일정은 현재진행형, 결심이나 의도는 be going to로 표현하는 경우가 많습니다. 둘 다 '미리 정한 일'이라는 공통점이 있습니다.",
    },
  },
  {
    id: "will-going-to",
    level: "A2",
    title: "will vs be going to",
    titleKo: "will과 be going to 구별",
    concept:
      "will과 be going to는 둘 다 미래를 나타내지만 쓰임이 다릅니다. will은 말하는 순간 즉석에서 내린 결정(I'll get it!), 개인적인 의견이나 믿음에 근거한 예측(I think you'll love it.), 약속·제안·거절(I'll help you. / I won't tell anyone.)에 씁니다. be going to는 미리 세운 계획과 눈앞의 증거에 근거한 예측에 씁니다. 같은 상황이라도 '언제 결정했는가'와 '무엇을 근거로 예측하는가'에 따라 선택이 달라집니다.",
    structure: {
      formulas: [
        "주어 + will ('ll) + 동사원형 (I'll call you later.)",
        "주어 + won't (will not) + 동사원형 (It won't take long.)",
        "Will + 주어 + 동사원형? (Will you help me?)",
        "I think / I don't think + 주어 + will … (I don't think he'll come.)",
        "probably / definitely: will 뒤, won't 앞 (She'll probably win. / She probably won't win.)",
      ],
      parts: [
        { label: "will", ko: "모든 주어에 같은 모양, 뒤에 동사원형" },
        { label: "won't", ko: "will not의 축약, 발음 /woʊnt/ (want와 구별)" },
        { label: "Decision now", ko: "즉석 결정: The phone's ringing. — I'll answer it." },
        { label: "Opinion", ko: "I think / I hope / probably + will" },
      ],
      wordOrder: "부정 예측은 'I think he won't …'보다 'I don't think he'll …'이 자연스럽습니다. 부사 probably, definitely는 will 뒤, won't 앞에 둡니다.",
    },
    explanation: [
      {
        heading: "즉석 결정은 will, 미리 정한 계획은 going to",
        body:
          "말하는 그 순간 결정한 일에는 will을 씁니다. 식당에서 메뉴를 보다가 'I'll have the bibimbap.', 친구가 짐이 무거워 보일 때 'I'll carry that for you.', 전화가 울릴 때 'I'll get it.'처럼요. 반면 이미 결정해서 말하는 일은 be going to입니다: 'I'm going to have bibimbap tonight. I bought all the vegetables yesterday.' 대화에서 A가 'We need milk.'라고 하면 B는 즉석에서 'I'll buy some.'이라고 하고, 나중에 C가 B에게 묻자 'I'm going to buy some milk.'라고 대답합니다. 결정의 시점이 핵심입니다.",
      },
      {
        heading: "의견에 근거한 예측은 will, 증거는 going to",
        body:
          "둘 다 예측에 쓸 수 있지만 근거가 다릅니다. 개인적인 생각·경험·믿음으로 예측할 때는 will을 쓰고, 보통 I think, I'm sure, probably, maybe와 함께 씁니다: I think Korea will win the match. / You'll probably like this film. 지금 보이는 증거가 있으면 be going to: Watch out! You're going to fall! 미래에 관한 일반적인 사실도 will로 말합니다: I'll be thirty next year. / The sun will rise at 6:12 tomorrow.",
      },
      {
        heading: "약속, 제안, 부탁, 거절",
        body:
          "will은 사람의 의지를 나타내기 때문에 약속(I'll always remember this.), 제안(I'll help you with your homework.), 부탁(Will you open the door, please?), 거절(I won't do it!)에 씁니다. 특히 won't는 '절대 ~하지 않겠다'는 강한 거절이나, 물건이 작동하지 않는다는 뜻으로도 씁니다: The car won't start.(차 시동이 안 걸려) 'Shall I …?'(제가 ~할까요?)도 제안 표현으로 함께 익혀 두면 좋습니다: Shall I open the window? — Yes, please.",
      },
      {
        heading: "자주 하는 실수와 발음",
        body:
          "will 뒤에는 to를 쓰지 않습니다: I will to call ✗. 주어가 3인칭이어도 wills ✗. 또 'I will going to'처럼 두 미래 형태를 섞지 마세요. 말할 때는 대부분 'll로 줄입니다: I'll [아일], you'll [율], it'll [이를], we'll [윌]. won't /woʊnt/는 want /wɑːnt/와 모음이 달라 [워운트]처럼 입술을 둥글게 오므리며 발음합니다. 듣기에서 'll이 너무 약해 들리지 않을 수 있으니 문맥(tomorrow, later)으로 미래를 확인하세요.",
      },
    ],
    examples: [
      { en: "It's cold in here. — I'll close the window.", ko: "여기 춥다. — 내가 창문 닫을게.", note: "즉석 결정 → will." },
      { en: "I'm going to paint my room this weekend.", ko: "이번 주말에 방을 칠할 거야.", note: "미리 세운 계획 → going to." },
      { en: "I think it'll be a great year.", ko: "멋진 한 해가 될 것 같아.", note: "의견에 근거한 예측." },
      { en: "Look out! That car is going to hit the bin!", ko: "조심해! 저 차가 쓰레기통 박겠다!", note: "눈앞의 증거." },
      { en: "Don't worry. I won't tell anyone.", ko: "걱정 마. 아무한테도 말 안 할게.", note: "약속 (won't)." },
      { en: "She probably won't come to the meeting.", ko: "그녀는 아마 회의에 안 올 거야.", note: "probably는 won't 앞." },
    ],
    mistakes: [
      { wrong: "I will to visit you.", right: "I'll visit you.", why: "will 뒤에 to를 쓰지 않습니다." },
      { wrong: "The phone is ringing. — I'm going to answer it.", right: "The phone is ringing. — I'll answer it.", why: "즉석 결정은 will." },
      { wrong: "I think he won't come.", right: "I don't think he'll come.", why: "부정은 think 쪽에 두는 것이 자연스럽습니다." },
      { wrong: "She wills be here soon.", right: "She'll be here soon.", why: "will에는 -s가 없습니다." },
    ],
    comparison: {
      title: "will vs be going to",
      headers: ["will", "be going to"],
      rows: [
        { a: "즉석 결정: I'll take this one.", b: "미리 정한 계획: I'm going to buy a new laptop." },
        { a: "의견 예측: I think it'll rain.", b: "증거 예측: Look at the clouds — it's going to rain." },
        { a: "약속·제안: I'll help you.", b: "의도: I'm going to help her move on Saturday." },
      ],
      summary: "결정을 '지금' 했으면 will, '전에' 했으면 going to. 예측의 근거가 '생각'이면 will, '눈앞의 증거'면 going to입니다.",
    },
  },
  {
    id: "comparatives",
    level: "A2",
    title: "Comparatives",
    titleKo: "비교급 (-er than / more … than)",
    concept:
      "비교급은 두 대상을 비교해 '더 ~하다'라고 말하는 형태입니다. 짧은 형용사(1음절, -y로 끝나는 2음절)는 끝에 -er을 붙이고, 긴 형용사(2음절 이상)는 앞에 more를 둡니다. 비교 대상은 than 뒤에 씁니다: Seoul is bigger than Busan. / The subway is more convenient than the bus. good → better, bad → worse, far → farther/further처럼 형태가 완전히 바뀌는 불규칙 비교급도 꼭 외워야 합니다. '훨씬 더'는 much, a lot, far로, '조금 더'는 a bit, a little로 강조합니다.",
    structure: {
      formulas: [
        "A + be + 형용사-er + than + B (My room is smaller than yours.)",
        "A + be + more + 긴 형용사 + than + B (This phone is more expensive than that one.)",
        "A + be + much / a lot / a bit + 비교급 + than + B (The train is much faster than the bus.)",
        "A + be + less + 형용사 + than + B (The countryside is less crowded than the city.)",
      ],
      parts: [
        { label: "-er", ko: "1음절 형용사: cheap → cheaper, old → older" },
        { label: "-ier", ko: "자음 + y로 끝나는 형용사: busy → busier, easy → easier" },
        { label: "more", ko: "2음절 이상: modern → more modern, expensive → more expensive" },
        { label: "than", ko: "비교 대상 앞에 붙는 말 (약하게 /ðən/)" },
      ],
      wordOrder: "비교급 + than + 비교 대상의 순서입니다. than 뒤에 대명사가 오면 구어에서는 목적격(than me), 격식체에서는 주격 + 동사(than I am)를 씁니다. 강조어 much / a lot / a bit은 비교급 바로 앞에 둡니다.",
    },
    explanation: [
      {
        heading: "-er과 more: 음절 수로 결정",
        body:
          "형용사의 길이가 비교급 형태를 정합니다. 1음절 형용사는 -er을 붙입니다: cheap → cheaper, fast → faster, old → older. 철자 규칙도 있습니다. -e로 끝나면 -r만 붙이고(safe → safer, large → larger), '단모음 + 단자음'으로 끝나면 자음을 한 번 더 씁니다(big → bigger, hot → hotter, thin → thinner). 자음 + y로 끝나는 2음절 형용사는 y를 i로 바꾸고 -er을 붙입니다: busy → busier, noisy → noisier, easy → easier. 그 밖의 2음절 이상 형용사는 앞에 more를 둡니다: modern → more modern, crowded → more crowded, expensive → more expensive, dangerous → more dangerous. 한 단어에 -er과 more를 동시에 쓰는 more bigger는 틀린 형태입니다.",
      },
      {
        heading: "불규칙 비교급",
        body:
          "아주 자주 쓰는 몇몇 형용사는 규칙을 따르지 않습니다. good → better(더 좋은), bad → worse(더 나쁜), far → farther / further(더 먼)입니다. 부사 well도 better, badly도 worse가 됩니다. 'gooder'나 'badder'는 쓰지 않습니다. 양을 나타내는 many/much → more, little → less도 함께 기억하세요. 예를 들어 'Living in the city is better for my career, but the air is worse.'처럼 장단점을 비교할 때 better와 worse를 한 문장 안에서 짝지어 쓰면 자연스럽고 정확한 문장이 됩니다.",
      },
      {
        heading: "than 뒤에 오는 말",
        body:
          "than 뒤에는 비교하는 대상이 옵니다. 명사(than Busan), 대명사(than me / than I am), 또는 문장(than I expected, than it was last year)이 모두 가능합니다. 비교 대상이 문맥에서 분명하면 than 이하를 생략합니다: 'Which is cheaper, the bus or the train?' — 'The bus is cheaper.' 한국어는 '부산보다 서울이 더 크다'처럼 비교 대상이 앞에 오지만, 영어는 비교급 뒤에 than + 대상이 옵니다. 또한 than을 that으로 잘못 쓰는 실수가 많으니 철자에 주의하세요.",
      },
      {
        heading: "차이의 크기와 반대 방향 비교",
        body:
          "비교급 앞에 강조어를 두면 차이의 크기를 표현할 수 있습니다. 차이가 클 때는 much, a lot, far: 'Seoul is much bigger than Daejeon.' 차이가 작을 때는 a bit, a little, slightly: 'This flat is a bit cheaper.' very는 비교급 앞에 쓸 수 없습니다(very bigger ✗). 반대 방향의 비교는 less + 원급 + than입니다: 'The countryside is less crowded than the city.'(덜 붐빈다) 다만 일상 대화에서는 less보다 반대말 형용사의 비교급(quieter)이나 not as … as(다음 레슨)를 더 자주 씁니다.",
      },
    ],
    examples: [
      { en: "Busan is warmer than Seoul in winter.", ko: "겨울에는 부산이 서울보다 따뜻하다.", note: "1음절 + -er." },
      { en: "The city is noisier than the countryside.", ko: "도시는 시골보다 시끄럽다.", note: "-y → -ier." },
      { en: "Taxis are more expensive than buses.", ko: "택시는 버스보다 비싸다.", note: "긴 형용사 + more." },
      { en: "My new job is much better than my old one.", ko: "새 직장이 예전 직장보다 훨씬 낫다.", note: "불규칙 + much." },
      { en: "The traffic is worse than it was last year.", ko: "교통이 작년보다 나빠졌다.", note: "than + 문장." },
      { en: "This neighborhood is a bit safer than ours.", ko: "이 동네가 우리 동네보다 조금 더 안전하다.", note: "safe → safer, a bit." },
    ],
    mistakes: [
      { wrong: "Seoul is more bigger than Busan.", right: "Seoul is bigger than Busan.", why: "-er과 more를 함께 쓰지 않습니다." },
      { wrong: "This bag is expensiver than that one.", right: "This bag is more expensive than that one.", why: "긴 형용사는 more." },
      { wrong: "My English is gooder than before.", right: "My English is better than before.", why: "good → better (불규칙)." },
      { wrong: "The subway is very faster than the bus.", right: "The subway is much faster than the bus.", why: "비교급 강조는 much / a lot." },
    ],
    comparison: {
      title: "-er vs more",
      headers: ["-er (짧은 형용사)", "more (긴 형용사)"],
      rows: [
        { a: "cheap → cheaper, old → older", b: "modern → more modern" },
        { a: "big → bigger, hot → hotter (자음 겹침)", b: "crowded → more crowded" },
        { a: "busy → busier, noisy → noisier (-y → -ier)", b: "convenient → more convenient" },
      ],
      summary: "1음절과 -y로 끝나는 2음절은 -er, 나머지 2음절 이상은 more. 둘을 함께 쓰지 않고, good/bad/far는 따로 외웁니다.",
    },
  },
  {
    id: "as-as",
    level: "A2",
    title: "as … as",
    titleKo: "as … as (동등 비교)",
    concept:
      "as + 형용사(원급) + as는 두 대상이 '같은 정도로 ~하다'라는 동등 비교입니다: My brother is as tall as my father. 부정형 not as … as는 '~만큼 ~하지 않다'라는 뜻으로, 비교급보다 부드럽게 차이를 말할 수 있어 일상 대화에서 아주 자주 씁니다: The bus isn't as fast as the subway. 이 구조에서는 형용사를 비교급(-er)으로 바꾸지 않고 원래 형태 그대로 씁니다. just as(똑같이), nearly / almost as(거의 ~만큼), not nearly as(~에 훨씬 못 미치는)로 정도를 조절할 수 있습니다.",
    structure: {
      formulas: [
        "A + be + as + 형용사 + as + B (This flat is as big as that one.)",
        "A + be + not as + 형용사 + as + B (Daegu isn't as big as Seoul.)",
        "A + be + just / almost / nearly + as + 형용사 + as + B (She's almost as tall as her mum.)",
        "the same + 명사 + as B / the same as B (My phone is the same as yours.)",
      ],
      parts: [
        { label: "as … as", ko: "같은 정도 (=)" },
        { label: "not as … as", ko: "~만큼 ~하지 않다 (<)" },
        { label: "원급 형용사", ko: "-er / more를 붙이지 않음" },
        { label: "the same as", ko: "완전히 같다 (명사·전체 비교)" },
      ],
      wordOrder: "두 번째 as 뒤에 비교 대상을 씁니다. 대명사가 오면 구어체는 목적격(as tall as me), 격식체는 주격 + 동사(as tall as I am)입니다. 강조어 just, almost, nearly는 첫 번째 as 앞에 둡니다.",
    },
    explanation: [
      {
        heading: "as … as: 같은 정도",
        body:
          "두 대상이 어떤 성질에서 같은 정도일 때 as + 원급 + as를 씁니다. 'Gwangju is as hot as Daegu in summer.'는 두 도시가 여름에 비슷하게 덥다는 뜻입니다. 이때 형용사는 비교급이 아닌 원래 형태(hot)를 씁니다. as hotter as처럼 비교급을 넣는 실수가 많으니 주의하세요. 완전히 똑같다는 것을 강조하려면 just as: 'The new model is just as expensive as the old one.' 거의 같으면 almost / nearly as: 'My Korean is almost as good as my English.' 부사도 같은 구조로 쓸 수 있습니다: She runs as fast as her brother.",
      },
      {
        heading: "not as … as: 부드럽게 차이 말하기",
        body:
          "not as … as는 'A는 B만큼 ~하지 않다', 즉 A가 덜하다는 뜻입니다. 'The countryside isn't as convenient as the city.'는 '시골은 도시만큼 편리하지 않다'입니다. 같은 내용을 비교급으로 말하면 'The city is more convenient than the countryside.'인데, not as … as가 상대를 덜 직접적으로 평가해서 공손하게 들립니다. 예를 들어 친구의 집을 말할 때 'Your flat is smaller than mine.'보다 'My flat isn't as big as yours.'가 더 배려 있게 들립니다. 차이가 아주 클 때는 not nearly as: 'Busan isn't nearly as crowded as Seoul.'",
      },
      {
        heading: "the same as와 different from",
        body:
          "두 대상이 형용사 하나가 아니라 전체적으로 같을 때는 the same as를 씁니다: 'Your phone is the same as mine.' 특정한 면을 말하려면 the same + 명사 + as: 'She's the same age as me.', 'This bag is the same color as that one.' 반대로 다르다고 할 때는 different from: 'Life in the country is very different from life in the city.' the same 앞의 the를 빼거나(same as ✗), the same than이라고 쓰는 것은 흔한 실수입니다. similar to(~와 비슷한)도 함께 익혀 두면 비교 표현이 풍부해집니다.",
      },
      {
        heading: "한국어 화자가 헷갈리는 점",
        body:
          "한국어 '~만큼'은 한 번만 말하지만 영어는 as를 두 번 씁니다. 첫 번째 as는 정도(그만큼), 두 번째 as는 비교 대상 앞(~만큼)입니다. 그래서 'He is tall as me'처럼 첫 as를 빼면 틀립니다. 또 not as … as에서 than을 섞어 'not as big than'으로 쓰는 실수도 자주 나옵니다. as … as와 than은 서로 짝이 다릅니다: as와 as, 비교급과 than. 마지막으로, 발음에서 as는 보통 약하게 /əz/[어즈]로 말하고 형용사에 강세를 둡니다: as BIG as.",
      },
    ],
    examples: [
      { en: "My son is as tall as me now.", ko: "아들이 이제 나만큼 키가 크다.", note: "동등 비교." },
      { en: "The bus isn't as fast as the subway.", ko: "버스는 지하철만큼 빠르지 않다.", note: "not as … as." },
      { en: "This café is just as good as the famous one.", ko: "이 카페도 그 유명한 곳만큼 좋다.", note: "just as 강조." },
      { en: "Rent here is almost as high as in Seoul.", ko: "여기 월세는 거의 서울만큼 비싸다.", note: "almost as." },
      { en: "She's the same age as my sister.", ko: "그녀는 내 여동생과 나이가 같다.", note: "the same + 명사 + as." },
      { en: "City life is very different from country life.", ko: "도시 생활은 시골 생활과 매우 다르다.", note: "different from." },
    ],
    mistakes: [
      { wrong: "My room is as bigger as yours.", right: "My room is as big as yours.", why: "as … as 사이에는 원급." },
      { wrong: "The bus isn't as fast than the train.", right: "The bus isn't as fast as the train.", why: "as와 짝은 as." },
      { wrong: "He is tall as his father.", right: "He is as tall as his father.", why: "첫 번째 as가 필요합니다." },
      { wrong: "My bag is same as yours.", right: "My bag is the same as yours.", why: "the same as (the 필수)." },
    ],
    comparison: {
      title: "비교급 vs not as … as",
      headers: ["비교급 + than", "not as … as"],
      rows: [
        { a: "Seoul is bigger than Busan.", b: "Busan isn't as big as Seoul." },
        { a: "Taxis are more expensive than buses.", b: "Buses aren't as expensive as taxis." },
        { a: "직접적이고 분명한 비교", b: "부드럽고 공손한 비교" },
      ],
      summary: "같은 사실을 두 가지로 말할 수 있습니다. 상대방의 물건이나 상황을 낮춰 말할 때는 not as … as가 더 배려 있게 들립니다.",
    },
  },
  {
    id: "superlatives",
    level: "A2",
    title: "Superlatives",
    titleKo: "최상급 (the -est / the most …)",
    concept:
      "최상급은 셋 이상의 대상 가운데 '가장 ~하다'라고 말하는 형태입니다. 짧은 형용사는 the + 형용사-est(the tallest, the biggest), 긴 형용사는 the most + 형용사(the most beautiful)로 만듭니다. 비교급과 같은 규칙으로 -e로 끝나면 -st만(the largest), 단모음 + 단자음이면 자음을 겹치고(the hottest), 자음 + y면 y를 i로 바꿉니다(the busiest). good → the best, bad → the worst, far → the farthest / furthest는 불규칙입니다. 범위는 in + 장소·집단(in the world, in my family), of + 복수·기간(of all, of the year)으로 나타냅니다.",
    structure: {
      formulas: [
        "A + be + the + 형용사-est + (명사) + in/of … (Everest is the highest mountain in the world.)",
        "A + be + the most + 긴 형용사 + (명사) + in/of … (It's the most popular café in town.)",
        "A + be + the best / the worst + 명사 (That was the worst day of my life.)",
        "A + be + one of the + 최상급 + 복수 명사 (Seoul is one of the biggest cities in Asia.)",
      ],
      parts: [
        { label: "the", ko: "최상급 앞에는 거의 항상 the (또는 소유격 my/our)" },
        { label: "-est", ko: "1음절과 -y 2음절: tall → the tallest, busy → the busiest" },
        { label: "the most", ko: "2음절 이상: famous → the most famous" },
        { label: "in / of", ko: "in + 장소·집단, of + 복수·기간" },
      ],
      wordOrder: "최상급 + 명사 + 범위(in/of)의 순서입니다: the oldest building in Seoul. 범위를 앞으로 보낼 수도 있습니다: In my family, my grandmother is the oldest. one of the 뒤에는 반드시 복수 명사가 옵니다.",
    },
    explanation: [
      {
        heading: "-est와 the most: 비교급과 같은 기준",
        body:
          "최상급을 만드는 기준은 비교급과 똑같습니다. 비교급이 -er이면 최상급은 -est, 비교급이 more면 최상급은 the most입니다. 1음절: tall → taller → the tallest, cheap → cheaper → the cheapest. -e로 끝나는 말: large → the largest, safe → the safest. 자음 겹침: big → the biggest, hot → the hottest. -y로 끝나는 2음절: busy → the busiest, happy → the happiest, easy → the easiest. 그 밖의 긴 형용사: famous → the most famous, expensive → the most expensive, beautiful → the most beautiful. 비교급과 마찬가지로 the most biggest처럼 두 방식을 섞으면 틀립니다.",
      },
      {
        heading: "the를 잊지 마세요",
        body:
          "최상급은 '여럿 중 단 하나'를 가리키므로 앞에 the를 붙입니다. 'Seoul is biggest city in Korea'처럼 the를 빼는 것은 한국어 화자에게 아주 흔한 실수입니다. 소유격이 있으면 the 대신 소유격을 씁니다: my best friend, Korea's highest mountain. 불규칙 최상급도 the와 함께 씁니다: the best, the worst. 'the best'는 일상 대화에서 매우 자주 나오므로 덩어리로 익히세요: It's the best pizza in town. / That was the worst film I've seen.",
      },
      {
        heading: "범위: in과 of",
        body:
          "최상급 뒤에는 '어떤 범위 안에서 가장 ~한지'를 덧붙이는 경우가 많습니다. 장소나 집단은 in을 씁니다: the longest river in the world, the tallest student in my class, the cheapest restaurant in this area. 복수 명사나 기간은 of를 씁니다: the best of all, the coldest day of the year, the youngest of my three brothers. 한국어 '세계에서'를 직역해 'from the world'나 'of the world'로 쓰는 실수가 많으니 in the world를 덩어리로 기억하세요.",
      },
      {
        heading: "one of the + 최상급 + 복수 명사",
        body:
          "'가장 ~한 것들 중 하나'라고 말할 때는 one of the + 최상급 + 복수 명사를 씁니다: 'Busan is one of the biggest cities in Korea.' 여기서 명사는 반드시 복수(cities)입니다. 'one of the biggest city'는 틀립니다. 또한 주어가 one이므로 동사는 단수입니다: 'One of the most popular dishes is bibimbap.' 이 표현은 '최고'라고 단정하지 않고 부드럽게 말할 수 있어 리뷰, 발표, 소개 글에서 아주 자주 쓰입니다.",
      },
    ],
    examples: [
      { en: "Hallasan is the highest mountain in South Korea.", ko: "한라산은 남한에서 가장 높은 산이다.", note: "-est + in." },
      { en: "August is the hottest month of the year.", ko: "8월은 일 년 중 가장 더운 달이다.", note: "자음 겹침 + of." },
      { en: "Myeongdong is one of the busiest areas in Seoul.", ko: "명동은 서울에서 가장 붐비는 지역 중 하나다.", note: "one of the + 복수." },
      { en: "It's the most famous palace in Korea.", ko: "그것은 한국에서 가장 유명한 궁이다.", note: "the most + 긴 형용사." },
      { en: "This is the best kimchi I've ever eaten.", ko: "이건 내가 먹어 본 김치 중 최고다.", note: "불규칙 + ever." },
      { en: "My grandmother is the oldest person in our family.", ko: "할머니가 우리 가족 중 가장 나이가 많으시다.", note: "in + 집단." },
    ],
    mistakes: [
      { wrong: "Seoul is biggest city in Korea.", right: "Seoul is the biggest city in Korea.", why: "최상급 앞 the." },
      { wrong: "It's the most cheapest hotel.", right: "It's the cheapest hotel.", why: "-est와 most를 함께 쓰지 않습니다." },
      { wrong: "the longest river of the world", right: "the longest river in the world", why: "장소 범위는 in." },
      { wrong: "one of the best restaurant", right: "one of the best restaurants", why: "one of the 뒤는 복수 명사." },
    ],
    comparison: {
      title: "비교급 vs 최상급",
      headers: ["비교급 (둘 비교)", "최상급 (셋 이상 중 최고)"],
      rows: [
        { a: "taller than", b: "the tallest (in / of …)" },
        { a: "more famous than", b: "the most famous" },
        { a: "better / worse than", b: "the best / the worst" },
      ],
      summary: "두 대상을 비교하면 비교급 + than, 여럿 가운데 하나를 고르면 the + 최상급 + in/of입니다. 형태 규칙(-er/-est, more/most)은 같은 기준을 따릅니다.",
    },
  },
  {
    id: "superlative-ever",
    level: "A2",
    title: "the + superlative + I've ever …",
    titleKo: "최상급 + I've ever + 과거분사",
    concept:
      "'내가 지금까지 ~해 본 것 중 가장 ~한'이라는 뜻은 the + 최상급 + 명사 + (that) I've ever + 과거분사로 말합니다: 'It's the best film I've ever seen.' 여기서 I've ever seen은 현재완료로, 태어나서 지금까지의 경험 전체를 범위로 삼습니다. ever는 '지금까지 한 번이라도'라는 뜻이며 have와 과거분사 사이에 둡니다. 경험을 묻는 질문 'What's the most beautiful place you've ever visited?'에도 같은 구조를 씁니다. 이 표현은 감상, 리뷰, 여행 이야기에서 매우 자주 쓰입니다.",
    structure: {
      formulas: [
        "the + 최상급 + 명사 + I've ever + 과거분사 (the best pizza I've ever had)",
        "the + 최상급 + 명사 + 주어 + has/have ever + 과거분사 (the funniest movie she's ever watched)",
        "What's the + 최상급 + 명사 + you've ever + 과거분사? (What's the scariest thing you've ever done?)",
        "It was the + 최상급 + 명사 + I've ever + 과거분사. (It was the longest flight I've ever taken.)",
      ],
      parts: [
        { label: "the + 최상급", ko: "the best / the most beautiful …" },
        { label: "I've", ko: "I have의 축약, 현재완료" },
        { label: "ever", ko: "지금까지 한 번이라도 (have와 과거분사 사이)" },
        { label: "과거분사", ko: "seen, eaten, been, visited, had, read …" },
      ],
      wordOrder: "명사 뒤의 관계대명사 that은 보통 생략합니다: the best book (that) I've ever read. ever는 반드시 have 뒤, 과거분사 앞에 옵니다: I've ever seen (I ever have seen ✗).",
    },
    explanation: [
      {
        heading: "구조 이해하기",
        body:
          "'the best film I've ever seen'은 두 부분으로 나눌 수 있습니다. 앞부분 'the best film'은 최상급 + 명사, 뒷부분 'I've ever seen'은 그 영화를 설명하는 문장입니다. 원래 'the best film that I've ever seen'인데 that을 생략한 형태입니다. 한국어로는 '내가 지금까지 본 영화 중 최고'처럼 범위가 앞에 오지만, 영어는 최상급 명사가 먼저 나오고 범위(내 경험 전체)가 뒤에 붙습니다. 이 순서를 그대로 익히면 'the most delicious food I've ever eaten'처럼 다양한 문장을 쉽게 만들 수 있습니다.",
      },
      {
        heading: "왜 현재완료(have + 과거분사)인가",
        body:
          "ever는 '태어나서 지금 이 순간까지'라는 기간 전체를 가리킵니다. 그래서 과거의 한 시점이 아니라 과거부터 현재까지 이어지는 경험을 말하는 현재완료와 함께 씁니다. 'the best film I ever saw'도 미국 구어에서 들리지만, 표준적이고 안전한 형태는 I've ever seen입니다. 과거분사를 정확히 알아야 하므로 자주 쓰는 동사를 함께 익혀 두세요: see → seen, eat → eaten, be → been, have → had, read → read, take → taken, meet → met, do → done, go → been(다녀온 경험).",
      },
      {
        heading: "다른 주어와 질문",
        body:
          "주어가 3인칭 단수면 has를 씁니다: 'It's the hardest test she's ever taken.' 복수 주어는 have: 'the biggest crowd they've ever played for.' 질문은 you've ever를 씁니다: 'What's the best concert you've ever been to?', 'Who's the most interesting person you've ever met?' 대답은 'The best concert I've ever been to was …'처럼 질문의 구조를 그대로 받아 시작하면 쉽습니다. been to(다녀오다)는 장소 경험에 자주 쓰입니다: the most beautiful beach I've ever been to.",
      },
      {
        heading: "자주 하는 실수",
        body:
          "첫째, the를 빠뜨리는 실수: 'It's best movie I've ever seen' ✗. 둘째, 과거분사 대신 과거형을 쓰는 실수: 'the best food I've ever ate' ✗ → eaten. 셋째, ever의 위치: 'I ever have seen' ✗. 넷째, 'in my life'를 ever와 중복해 쓰는 것은 틀리지는 않지만, ever만으로도 '평생'의 의미가 담겨 있으니 간결하게 쓰는 것이 좋습니다. 마지막으로 'never'와 혼동하지 마세요. 'the best film I've never seen'은 '내가 본 적 없는 최고의 영화'라는 엉뚱한 뜻이 됩니다.",
      },
    ],
    examples: [
      { en: "This is the best coffee I've ever had.", ko: "이건 내가 마셔 본 커피 중 최고다.", note: "have → had." },
      { en: "It was the longest flight I've ever taken.", ko: "내가 타 본 비행 중 가장 긴 비행이었다.", note: "take → taken." },
      { en: "She's the kindest person I've ever met.", ko: "그녀는 내가 만나 본 사람 중 가장 친절하다.", note: "meet → met." },
      { en: "What's the most beautiful place you've ever visited?", ko: "가 본 곳 중 가장 아름다운 곳은 어디야?", note: "질문." },
      { en: "That's the funniest show he's ever watched.", ko: "그가 본 쇼 중 가장 웃긴 쇼다.", note: "3인칭 has." },
      { en: "It's the worst cold I've ever had.", ko: "이렇게 심한 감기는 처음이야.", note: "the worst." },
    ],
    mistakes: [
      { wrong: "It's the best food I've ever ate.", right: "It's the best food I've ever eaten.", why: "현재완료에는 과거분사." },
      { wrong: "It's best book I've ever read.", right: "It's the best book I've ever read.", why: "최상급 앞 the." },
      { wrong: "the best movie I ever have seen", right: "the best movie I've ever seen", why: "ever는 have 뒤." },
      { wrong: "the most beautiful place I've ever went", right: "the most beautiful place I've ever been to", why: "go의 경험은 been to." },
    ],
    comparison: {
      title: "I've ever vs I've never",
      headers: ["the + 최상급 + I've ever …", "I've never + 과거분사 + such …"],
      rows: [
        { a: "It's the best pizza I've ever had.", b: "I've never had such good pizza." },
        { a: "It's the tallest building I've ever seen.", b: "I've never seen such a tall building." },
        { a: "최고의 경험을 강조", b: "처음 겪는 일임을 강조" },
      ],
      summary: "두 문장은 거의 같은 뜻입니다. ever는 최상급과 함께, never는 '한 번도 ~해 본 적 없다'는 부정문에 씁니다.",
    },
  },
  {
    id: "should",
    level: "A2",
    title: "should and shouldn't",
    titleKo: "should / shouldn't (조언)",
    concept:
      "should는 '~하는 게 좋겠다, ~해야 한다'라는 뜻으로 상대에게 조언하거나 내 생각에 옳은 일을 말할 때 씁니다. must나 have to처럼 강한 의무가 아니라, 말하는 사람의 의견에 가까운 부드러운 표현입니다. should는 조동사라서 주어가 무엇이든 모양이 바뀌지 않고, 뒤에는 항상 동사원형이 옵니다: You should see a doctor. / She should rest. 부정형 shouldn't는 '~하지 않는 게 좋겠다'입니다: You shouldn't eat so late. 질문은 should를 주어 앞으로 보냅니다: Should I take this medicine?",
    structure: {
      formulas: [
        "주어 + should + 동사원형 (You should drink more water.)",
        "주어 + shouldn't (should not) + 동사원형 (You shouldn't go to work today.)",
        "Should + 주어 + 동사원형? (Should I call a doctor?)",
        "의문사 + should + 주어 + 동사원형? (What should I do?)",
      ],
      parts: [
        { label: "should", ko: "모든 주어에 같은 모양 (shoulds ✗)" },
        { label: "동사원형", ko: "to 없이 바로 원형 (should to ✗)" },
        { label: "shouldn't", ko: "should not의 축약, 발음 [슈든트]" },
        { label: "I think / I don't think", ko: "조언을 부드럽게: I think you should …" },
      ],
      wordOrder: "부드럽게 말하려면 I think you should …를 쓰고, 부정 조언은 I think you shouldn't …보다 I don't think you should …가 더 자연스럽습니다. really를 넣어 강조할 수 있습니다: You really should try it.",
    },
    explanation: [
      {
        heading: "조언과 의견을 말하는 should",
        body:
          "should는 상대에게 무엇이 좋을지 조언할 때 가장 많이 쓰는 표현입니다. 친구가 머리가 아프다고 하면 'You should take a break.', 잠을 못 잔다고 하면 'You shouldn't drink coffee after 3 p.m.'이라고 말할 수 있습니다. 또한 일반적으로 옳다고 생각하는 일을 말할 때도 씁니다: 'People should wash their hands before meals.' 한국어 '~해야 한다'로 번역되지만 must보다 훨씬 약하며, 듣는 사람이 따르지 않아도 되는 제안에 가깝습니다. 그래서 병원에서 의사가 하는 조언, 친구 사이의 충고, 여행 팁 등에 두루 쓰입니다.",
      },
      {
        heading: "형태: to를 넣지 마세요",
        body:
          "should는 can, will과 같은 조동사입니다. 그래서 세 가지 규칙을 지켜야 합니다. 첫째, 주어가 3인칭 단수여도 -s를 붙이지 않습니다: He should rest (He shoulds ✗). 둘째, 뒤에 to 없이 동사원형이 옵니다: You should see a doctor (should to see ✗). 셋째, 부정문과 의문문에 do/does를 쓰지 않습니다: You shouldn't worry (You don't should ✗), Should I go? (Do I should ✗). 한국어 화자는 have to, want to에 익숙해서 should to라고 말하는 실수가 특히 많으니 주의하세요.",
      },
      {
        heading: "조언을 구하는 질문",
        body:
          "도움이 필요할 때는 should로 질문합니다. 'What should I do?'(어떻게 해야 할까?)는 아주 자주 쓰는 표현입니다. 'Should I take this medicine before or after meals?'처럼 선택지를 묻거나, 'Where should we meet?', 'How often should I take it?'처럼 의문사와 함께 쓸 수도 있습니다. 대답은 'Yes, you should. / No, you shouldn't.'로 짧게 하거나, 'I think you should …'로 구체적인 조언을 줍니다. 약국이나 병원에서 복용법을 물을 때 꼭 필요한 표현이므로 덩어리로 익혀 두세요.",
      },
      {
        heading: "부드럽게, 또는 강하게",
        body:
          "조언은 상대의 기분을 상하게 할 수 있어서, 원어민은 should 앞에 I think나 maybe를 붙여 부드럽게 말합니다: 'Maybe you should talk to your boss.' 'I think you should get some rest.' 부정 조언은 'I think you shouldn't …'보다 'I don't think you should …'가 자연스럽습니다: 'I don't think you should drive today.' 반대로 꼭 해야 한다고 강조하고 싶을 때는 really를 넣습니다: 'You really should see a doctor.' 그보다 더 강한 경고는 다음 단원의 must나 had better로 표현합니다.",
      },
    ],
    examples: [
      { en: "You should drink more water.", ko: "물을 더 마시는 게 좋겠어.", note: "기본 조언." },
      { en: "You shouldn't go to work with a fever.", ko: "열이 있으면 출근하지 않는 게 좋아.", note: "부정 조언." },
      { en: "Should I take this medicine after meals?", ko: "이 약은 식후에 먹어야 하나요?", note: "의문문." },
      { en: "What should I do about my back pain?", ko: "허리 통증은 어떻게 해야 할까요?", note: "의문사 + should." },
      { en: "I think you should take a day off.", ko: "하루 쉬는 게 좋을 것 같아.", note: "I think로 부드럽게." },
      { en: "I don't think you should lift that box.", ko: "그 상자는 안 드는 게 좋겠어.", note: "자연스러운 부정 조언." },
    ],
    mistakes: [
      { wrong: "You should to see a doctor.", right: "You should see a doctor.", why: "should 뒤에 to를 쓰지 않습니다." },
      { wrong: "She shoulds rest.", right: "She should rest.", why: "조동사에는 -s가 붙지 않습니다." },
      { wrong: "Do I should take it?", right: "Should I take it?", why: "의문문은 should를 앞으로." },
      { wrong: "You should drinking water.", right: "You should drink water.", why: "should 뒤에는 동사원형." },
    ],
    comparison: {
      title: "should vs must",
      headers: ["should (조언·의견)", "must (강한 의무·필요)"],
      rows: [
        { a: "You should rest. (쉬는 게 좋겠어)", b: "You must rest. (반드시 쉬어야 해)" },
        { a: "따르지 않아도 되는 제안", b: "말하는 사람이 강하게 요구" },
        { a: "친구·동료 사이 조언에 적당", b: "규칙, 의사의 강한 지시, 경고" },
      ],
      summary: "일상적인 조언은 should, 꼭 지켜야 하는 일은 must입니다. 친구에게 must를 쓰면 명령처럼 들릴 수 있습니다.",
    },
  },
  {
    id: "giving-advice",
    level: "A2",
    title: "Giving advice",
    titleKo: "다양한 조언 표현",
    concept:
      "should 외에도 영어에는 조언하는 표현이 여러 가지 있습니다. 'Why don't you + 동사원형?'은 '~하는 게 어때?'라는 친근한 제안, 'If I were you, I'd + 동사원형'은 '내가 너라면 ~할 거야'라는 공감 섞인 조언, 'You'd better + 동사원형'은 '~하는 게 좋을 거야(안 그러면 문제가 생겨)'라는 강한 경고입니다. 'Try + -ing'는 '~해 봐'라는 시도 제안입니다. 상황과 관계에 맞는 표현을 고르면 같은 조언도 훨씬 자연스럽고 공손하게 들립니다.",
    structure: {
      formulas: [
        "Why don't you + 동사원형? (Why don't you lie down?)",
        "If I were you, I'd + 동사원형 (If I were you, I'd see a dentist.)",
        "You'd better (not) + 동사원형 (You'd better not miss the bus.)",
        "Try + -ing / Have you tried + -ing? (Try drinking warm tea.)",
      ],
      parts: [
        { label: "Why don't you …?", ko: "친근한 제안 (질문 형태지만 이유를 묻는 게 아님)" },
        { label: "If I were you", ko: "공감하며 하는 조언, I'd = I would" },
        { label: "You'd better", ko: "You had better, 강한 경고" },
        { label: "Try + -ing", ko: "해결 방법을 시도해 보라는 제안" },
      ],
      wordOrder: "You'd better의 부정은 You'd better not + 동사원형입니다(You'd not better ✗). If I were you는 주어가 I여도 were를 씁니다.",
    },
    explanation: [
      {
        heading: "Why don't you …? — 친근한 제안",
        body:
          "'Why don't you take a nap?'은 문자 그대로 '왜 낮잠을 안 자니?'라고 이유를 묻는 것이 아니라 '낮잠 좀 자는 게 어때?'라는 제안입니다. should보다 덜 직접적이고 친근하게 들려서 친구나 가족 사이에서 아주 많이 씁니다. 대답은 'That's a good idea.'나 'Maybe I will.'처럼 합니다. 자기 자신을 포함하면 'Why don't we …?'(우리 ~하는 게 어때?)가 됩니다. 이 표현을 '왜 ~안 해?'라는 비난으로 오해하지 않도록 억양을 부드럽게, 끝을 내려서 말하세요.",
      },
      {
        heading: "If I were you — 내가 너라면",
        body:
          "'If I were you, I'd go to bed early.'는 상대의 입장이 되어 보는 조언이라 공감하는 느낌을 줍니다. 여기서 주어가 I인데도 was가 아니라 were를 쓰는 것은 '실제로는 내가 네가 아니지만'이라는 가정이기 때문입니다(일상 대화에서 If I was you도 들리지만 were가 표준입니다). 뒤에는 I'd(= I would) + 동사원형이 옵니다. 순서를 바꿔 'I'd see a doctor if I were you.'라고 해도 됩니다. 이 구조는 B1에서 배울 2차 조건문의 대표 표현이므로 지금은 통째로 외워 두면 됩니다.",
      },
      {
        heading: "You'd better — 강한 경고",
        body:
          "'You'd better take an umbrella.'는 '우산 가져가는 게 좋을 거야(안 그러면 비 맞아)'처럼 따르지 않으면 나쁜 결과가 생긴다는 경고가 담겨 있습니다. 그래서 should보다 강하고, 윗사람에게 쓰면 무례할 수 있습니다. You'd는 You had의 축약인데, 과거의 뜻은 전혀 없고 지금이나 가까운 미래의 일에 씁니다. 부정은 not을 better 뒤에 둡니다: 'You'd better not be late again.' 말할 때는 'd가 거의 들리지 않아 'You better …'처럼 들리기도 하지만, 글에서는 You'd better로 씁니다.",
      },
      {
        heading: "상황에 맞는 표현 고르기",
        body:
          "같은 조언도 표현에 따라 느낌이 다릅니다. 두통이 있는 친구에게 'Why don't you lie down for a bit?'은 다정하고, 'You should take some medicine.'은 평범한 조언, 'You'd better see a doctor.'는 걱정 섞인 강한 경고입니다. 해결책을 하나 제안할 때는 'Try putting some ice on it.', 이미 시도했는지 물을 때는 'Have you tried drinking ginger tea?'라고 합니다. 직장 상사나 처음 보는 사람에게는 'Maybe you could …'처럼 더 조심스러운 표현이 안전합니다. 여러 표현을 섞어 쓰면 대화가 단조롭지 않습니다.",
      },
    ],
    examples: [
      { en: "Why don't you lie down for a while?", ko: "잠깐 누워 있는 게 어때?", note: "친근한 제안." },
      { en: "If I were you, I'd see a dentist.", ko: "내가 너라면 치과에 가겠어.", note: "공감하는 조언." },
      { en: "You'd better take an umbrella.", ko: "우산 가져가는 게 좋을 거야.", note: "경고." },
      { en: "You'd better not eat that. It smells bad.", ko: "그거 안 먹는 게 좋겠어. 냄새가 이상해.", note: "부정 경고." },
      { en: "Try drinking warm water with honey.", ko: "꿀 탄 따뜻한 물을 마셔 봐.", note: "Try + -ing." },
      { en: "Have you tried going to bed earlier?", ko: "더 일찍 자 봤어?", note: "시도했는지 묻기." },
    ],
    mistakes: [
      { wrong: "Why don't you to rest?", right: "Why don't you rest?", why: "Why don't you 뒤에는 동사원형." },
      { wrong: "If I am you, I'd stay home.", right: "If I were you, I'd stay home.", why: "가정이므로 were." },
      { wrong: "You'd not better go out.", right: "You'd better not go out.", why: "not은 better 뒤." },
      { wrong: "You'd better to hurry.", right: "You'd better hurry.", why: "had better 뒤에 to를 쓰지 않습니다." },
    ],
    comparison: {
      title: "조언의 세기",
      headers: ["부드러움", "강함"],
      rows: [
        { a: "Maybe you could … / Why don't you …?", b: "You should …" },
        { a: "If I were you, I'd …", b: "You'd better …" },
        { a: "Try + -ing", b: "You must …" },
      ],
      summary: "친구에게는 Why don't you나 should, 걱정되는 상황에서는 You'd better를 씁니다. 공손함이 필요할수록 부드러운 쪽을 고르세요.",
    },
  },
  {
    id: "have-to",
    level: "A2",
    title: "have to / don't have to",
    titleKo: "have to (의무)와 don't have to (불필요)",
    concept:
      "have to + 동사원형은 '~해야 한다'라는 의무나 필요를 나타냅니다. 규칙이나 상황 때문에 어쩔 수 없이 해야 하는 일에 주로 씁니다: I have to wear a uniform at work. 주어가 3인칭 단수면 has to, 과거는 had to입니다. 가장 중요한 점은 부정형 don't have to가 '~하면 안 된다'가 아니라 '~할 필요가 없다'라는 뜻이라는 것입니다: You don't have to come early.(일찍 올 필요 없어) 의문문은 Do/Does로 만듭니다: Do I have to pay?",
    structure: {
      formulas: [
        "주어 + have to / has to + 동사원형 (She has to work on Saturdays.)",
        "주어 + don't / doesn't have to + 동사원형 (You don't have to bring anything.)",
        "Do / Does + 주어 + have to + 동사원형? (Do we have to wear a tie?)",
        "주어 + had to + 동사원형 (과거) (I had to wait for an hour.)",
      ],
      parts: [
        { label: "have to", ko: "일반동사처럼 변함: has to, had to, will have to" },
        { label: "don't have to", ko: "필요 없음 (금지 아님!)" },
        { label: "Do … have to?", ko: "의문문은 do/does 사용" },
        { label: "had to", ko: "must에는 과거형이 없어서 과거 의무는 had to" },
      ],
      wordOrder: "have to는 조동사가 아니라 일반동사처럼 움직입니다. 그래서 부정과 의문에 do/does/did가 필요합니다: She doesn't have to …, Did you have to …?",
    },
    explanation: [
      {
        heading: "have to: 규칙과 상황이 만든 의무",
        body:
          "have to는 말하는 사람의 생각보다 외부의 규칙, 법, 상황 때문에 해야 하는 일에 씁니다. 'I have to get up at six because my train leaves at 6:40.'(기차 시간 때문에), 'Students have to wear a uniform.'(학교 규칙), 'You have to show your passport.'(공항 규정)처럼요. 한국어 '~해야 한다'와 거의 같아서 이해하기 쉽지만, 형태가 일반동사처럼 바뀐다는 점에 주의하세요. 주어가 he, she, it이면 has to [해스터], 과거는 had to, 미래는 will have to입니다: 'He has to work late tonight.' 'We had to cancel the trip.'",
      },
      {
        heading: "don't have to: 할 필요가 없다",
        body:
          "한국어 화자가 가장 많이 틀리는 부분입니다. don't have to는 '하면 안 된다'가 아니라 '안 해도 된다, 할 필요가 없다'입니다. 'You don't have to wear a suit.'는 정장을 입어도 되고 안 입어도 된다는 뜻이지, 입으면 안 된다는 뜻이 아닙니다. 'It's free. You don't have to pay.'(무료라서 돈 낼 필요 없어) 반대로 '~하면 안 된다'는 금지는 mustn't나 can't로 말합니다: You mustn't smoke here. 이 차이를 모르면 상대를 크게 오해하게 만들 수 있으니 꼭 구별해서 기억하세요.",
      },
      {
        heading: "의문문과 짧은 대답",
        body:
          "have to는 일반동사처럼 do/does로 의문문을 만듭니다. 'Do I have to fill in this form?'(이 양식을 작성해야 하나요?), 'Does she have to work tomorrow?'(그녀는 내일 일해야 해?) 대답은 'Yes, you do. / No, you don't.' 또는 'Yes, she does. / No, she doesn't.'입니다. 의문사와 함께: 'What time do we have to be there?', 'How long do I have to wait?' 이런 질문은 새 직장, 학교, 기숙사, 관공서에서 규칙을 확인할 때 매우 유용합니다. Have I to …?처럼 have를 앞으로 보내는 형태는 쓰지 않습니다.",
      },
      {
        heading: "과거와 미래의 의무",
        body:
          "must에는 과거형이 없기 때문에, 과거에 해야 했던 일은 항상 had to로 말합니다: 'Yesterday I had to stay late at the office.' 'When I was at school, we had to clean the classroom every day.' 부정 과거는 didn't have to(~할 필요가 없었다): 'I didn't have to cook because my mom made dinner.' 미래는 will have to: 'You'll have to change trains at Seoul Station.' 이렇게 have to는 시제를 자유롭게 바꿀 수 있어서, 의무를 말하는 가장 기본적이고 활용도 높은 표현입니다. 발음은 보통 [해프터]로 v가 f처럼 들립니다.",
      },
    ],
    examples: [
      { en: "I have to wear a uniform at work.", ko: "나는 직장에서 유니폼을 입어야 한다.", note: "규칙에 따른 의무." },
      { en: "She has to leave at five.", ko: "그녀는 5시에 나가야 한다.", note: "3인칭 has to." },
      { en: "You don't have to bring food. We have lots.", ko: "음식 안 가져와도 돼. 많이 있어.", note: "불필요." },
      { en: "Do we have to book in advance?", ko: "미리 예약해야 하나요?", note: "의문문." },
      { en: "We had to wait two hours at the airport.", ko: "공항에서 두 시간을 기다려야 했다.", note: "과거 had to." },
      { en: "You'll have to change trains.", ko: "기차를 갈아타야 할 거예요.", note: "미래." },
    ],
    mistakes: [
      { wrong: "She have to work today.", right: "She has to work today.", why: "3인칭 단수는 has to." },
      { wrong: "Have I to pay now?", right: "Do I have to pay now?", why: "의문문은 do를 씁니다." },
      { wrong: "You don't have to smoke here. (금지의 뜻으로)", right: "You mustn't smoke here.", why: "금지는 mustn't, don't have to는 불필요." },
      { wrong: "I must went to the bank yesterday.", right: "I had to go to the bank yesterday.", why: "과거 의무는 had to." },
    ],
    comparison: {
      title: "don't have to vs mustn't",
      headers: ["don't have to (필요 없음)", "mustn't (금지)"],
      rows: [
        { a: "You don't have to come. (와도 되고 안 와도 됨)", b: "You mustn't come. (오면 안 됨)" },
        { a: "You don't have to pay. (무료)", b: "You mustn't take photos. (촬영 금지)" },
        { a: "선택은 상대에게", b: "선택의 여지 없음" },
      ],
      summary: "긍정문 have to와 must는 비슷하지만, 부정문은 뜻이 완전히 다릅니다. don't have to = 안 해도 된다, mustn't = 하면 안 된다.",
    },
  },
  {
    id: "must-have-to",
    level: "A2",
    title: "must vs have to",
    titleKo: "must와 have to, mustn't",
    concept:
      "must와 have to는 긍정문에서 둘 다 '~해야 한다'이지만 느낌이 다릅니다. must는 말하는 사람이 스스로 중요하다고 느끼는 의무나 강한 권고(I must call my mom tonight.), 그리고 공식 규칙과 표지판(Passengers must wear seatbelts.)에 씁니다. have to는 외부 상황이나 규칙 때문에 어쩔 수 없는 의무에 더 자주 씁니다. 부정형 mustn't는 '~하면 안 된다'는 금지로, '할 필요 없다'는 don't have to와 뜻이 완전히 다릅니다. must는 조동사라서 -s, to, do가 붙지 않습니다.",
    structure: {
      formulas: [
        "주어 + must + 동사원형 (You must wear a helmet.)",
        "주어 + mustn't (must not) + 동사원형 (You mustn't park here.)",
        "주어 + have to + 동사원형 (I have to work this weekend.)",
        "주어 + don't have to + 동사원형 (You don't have to wait.)",
      ],
      parts: [
        { label: "must", ko: "말하는 사람의 판단·공식 규칙, 조동사" },
        { label: "mustn't", ko: "금지, 발음 [머선트] (t 묵음)" },
        { label: "have to", ko: "외부 상황의 의무, 일반동사처럼 변함" },
        { label: "can't", ko: "일상 대화의 금지: You can't park here." },
      ],
      wordOrder: "must 뒤에는 바로 동사원형: must go (must to go ✗). must에는 과거형이 없으므로 과거 의무는 had to로 바꿉니다.",
    },
    explanation: [
      {
        heading: "must: 내가 중요하다고 느끼는 의무",
        body:
          "must는 말하는 사람이 '꼭 해야겠다'고 판단할 때 씁니다. 'I must remember to buy a birthday card.'(꼭 기억해야지), 'You must try this cake. It's amazing!'(꼭 먹어 봐)처럼 강한 권유에도 쓰입니다. 반면 'I have to work on Saturday.'는 회사 규칙 때문에 어쩔 수 없다는 느낌입니다. 같은 상황이라도 'I must study tonight.'는 '내가 스스로 공부해야겠다', 'I have to study tonight.'는 '시험이 있어서 해야 한다'에 가깝습니다. 다만 실제 대화에서는 have to가 훨씬 자주 쓰이고, must는 다소 강하고 격식 있게 들립니다.",
      },
      {
        heading: "공식 규칙과 표지판의 must",
        body:
          "공문서, 안내문, 표지판, 규정에서는 must가 자주 등장합니다: 'All visitors must sign in at reception.', 'Passengers must not leave bags unattended.', 'Applications must be received by May 1.' 이런 문장은 의견이 아니라 공식적인 요구 사항입니다. 하지만 이 규칙을 다른 사람에게 말로 전할 때는 보통 have to로 바꿉니다: 'We have to sign in at reception.' 즉, 글로 된 규칙은 must, 그 규칙을 이야기할 때는 have to가 자연스럽습니다. 이 차이를 알면 공식 문서를 읽을 때와 대화할 때 모두 정확하게 이해할 수 있습니다.",
      },
      {
        heading: "mustn't: 금지",
        body:
          "mustn't(must not)는 '절대 ~하면 안 된다'라는 강한 금지입니다: 'You mustn't use your phone during the exam.' 'You mustn't touch the paintings.' 발음은 [머선트]로 첫 번째 t가 소리 나지 않습니다. 일상 대화에서는 can't를 더 많이 씁니다: 'You can't smoke in here.' 가장 중요한 것은 mustn't와 don't have to를 혼동하지 않는 것입니다. 'You mustn't come to the meeting.'은 회의에 오면 안 된다는 뜻이고, 'You don't have to come to the meeting.'은 올 필요가 없다(와도 괜찮다)는 뜻입니다.",
      },
      {
        heading: "형태 정리",
        body:
          "must는 조동사입니다. 그래서 He musts ✗, must to ✗, Do I must ✗는 모두 틀립니다. 의문문은 'Must I …?'도 가능하지만 오래되고 딱딱하게 들려서, 보통 'Do I have to …?'로 묻습니다. 과거는 must의 형태가 없으므로 had to, 미래는 will have to를 씁니다: 'Last year I had to take the bus.', 'Next year you'll have to pay more.' 정리하면, 현재 긍정에서만 must와 have to가 경쟁하고, 나머지 시제와 의문문은 have to가 담당합니다. 금지는 mustn't / can't, 불필요는 don't have to로 기억하세요.",
      },
    ],
    examples: [
      { en: "I must call my grandmother tonight.", ko: "오늘 밤에 할머니께 꼭 전화드려야겠어.", note: "내 판단." },
      { en: "All staff must wear ID cards.", ko: "전 직원은 사원증을 착용해야 합니다.", note: "공식 규칙." },
      { en: "You mustn't use your phone in the exam.", ko: "시험 중에 휴대폰을 사용하면 안 됩니다.", note: "금지." },
      { en: "You don't have to print the ticket.", ko: "표를 출력할 필요는 없어요.", note: "불필요." },
      { en: "We had to show our passports twice.", ko: "여권을 두 번 보여 줘야 했다.", note: "과거는 had to." },
      { en: "You must try the kimchi stew here!", ko: "여기 김치찌개 꼭 먹어 봐!", note: "강한 권유." },
    ],
    mistakes: [
      { wrong: "You must to show your ID.", right: "You must show your ID.", why: "must 뒤에 to를 쓰지 않습니다." },
      { wrong: "He musts finish today.", right: "He must finish today.", why: "조동사에 -s를 붙이지 않습니다." },
      { wrong: "Yesterday I must work late.", right: "Yesterday I had to work late.", why: "과거 의무는 had to." },
      { wrong: "You mustn't bring a gift. It's not necessary.", right: "You don't have to bring a gift.", why: "불필요는 don't have to." },
    ],
    comparison: {
      title: "must / have to / mustn't / don't have to",
      headers: ["의무·금지", "뜻"],
      rows: [
        { a: "must / have to", b: "~해야 한다 (의무)" },
        { a: "mustn't / can't", b: "~하면 안 된다 (금지)" },
        { a: "don't have to", b: "~할 필요 없다 (선택)" },
      ],
      summary: "긍정문은 must와 have to가 비슷하지만, 부정문은 mustn't(금지)와 don't have to(불필요)로 뜻이 완전히 갈립니다.",
    },
  },
  {
    id: "imperatives",
    level: "A2",
    title: "Imperatives",
    titleKo: "명령문 (지시·안내·부탁)",
    concept:
      "명령문은 주어 You를 생략하고 동사원형으로 시작하는 문장입니다: Turn left. / Take the subway. / Wait here. 이름은 '명령문'이지만 실제로는 길 안내, 요리법, 사용 설명, 경고, 부탁 등 아주 다양한 상황에서 씁니다. 부정 명령은 Don't + 동사원형(Don't cross here.)이고, 함께 하자는 제안은 Let's + 동사원형(Let's take a taxi.)입니다. please를 붙이거나 억양을 부드럽게 하면 공손해지고, Always / Never를 앞에 두면 습관적인 지시가 됩니다.",
    structure: {
      formulas: [
        "동사원형 + … (Go straight on.)",
        "Don't + 동사원형 + … (Don't miss the turn.)",
        "Please + 동사원형 / 동사원형 + …, please. (Please wait here.)",
        "Let's (not) + 동사원형 (Let's walk. / Let's not take the bus.)",
      ],
      parts: [
        { label: "동사원형", ko: "주어 You 생략, 문장 첫머리" },
        { label: "Don't", ko: "부정 명령 (Not go ✗)" },
        { label: "please", ko: "앞이나 뒤에 붙여 공손하게" },
        { label: "Let's", ko: "Let us의 축약, 나를 포함한 제안" },
      ],
      wordOrder: "주어 없이 동사원형으로 시작합니다. 강조할 때 Do를 앞에 둘 수 있습니다: Do come in!(꼭 들어오세요) 길 안내에서는 순서대로 명령문을 나열하고 then, and으로 연결합니다.",
    },
    explanation: [
      {
        heading: "명령문은 무례하지 않다",
        body:
          "한국어 화자는 '명령문'이라는 이름 때문에 무례하게 들릴까 걱정하지만, 영어에서 명령문은 정보를 전달하는 가장 일반적인 방법입니다. 길을 알려 줄 때 'Go straight and turn right at the bank.', 요리법에서 'Boil the water. Add the noodles.', 공항 안내에서 'Show your boarding pass at the gate.'처럼 씁니다. 상대가 도움을 청한 상황에서 명령문은 전혀 무례하지 않고 오히려 간결하고 분명합니다. 다만 상대에게 무언가를 부탁할 때는 please를 붙이거나 Could you …?처럼 질문 형태로 바꾸면 더 공손합니다.",
      },
      {
        heading: "Don't로 부정 명령",
        body:
          "하지 말라는 명령은 Don't + 동사원형입니다: 'Don't turn left here.', 'Don't forget your passport.', 'Don't worry!' 'Not go'나 'No turn' 같은 형태는 틀립니다. be 동사도 같은 규칙을 따릅니다: 'Be careful!', 'Don't be late!' 강한 금지나 일반 규칙은 Never를 쓸 수 있습니다: 'Never leave your bag alone at the airport.' 표지판에서는 짧게 No + 명사/-ing를 쓰기도 합니다: No entry, No parking. 하지만 말로 할 때는 Don't를 쓰세요.",
      },
      {
        heading: "공손하게 만들기",
        body:
          "명령문에 please를 앞이나 뒤에 붙이면 공손해집니다: 'Please take a seat.', 'Wait here, please.' 뒤에 붙일 때는 쉼표를 찍고 끝을 살짝 올리면 부드럽게 들립니다. 낯선 사람에게 부탁할 때는 명령문보다 질문이 더 자연스럽습니다: 'Could you show me the way?', 'Can you tell me where the station is?' 반대로 친한 사람에게 강하게 권할 때는 Do를 앞에 둡니다: 'Do try the cake!'(꼭 먹어 봐) 'Just + 동사원형'은 '그냥 ~해'라는 편한 느낌입니다: 'Just follow the signs.'",
      },
      {
        heading: "Let's: 함께 하자",
        body:
          "Let's + 동사원형은 나와 상대가 함께 하자는 제안입니다: 'Let's take the subway. It's faster.' 부정은 Let's not + 동사원형: 'Let's not walk. It's too far.' Let's 뒤에도 동사원형이 오며 to를 쓰지 않습니다(Let's to go ✗). 대답은 'OK, let's do that.' 'Good idea.' 또는 'Actually, I'd rather …'입니다. 길 찾기나 여행 계획에서 'Let's ask someone.', 'Let's check the map.'처럼 아주 자주 씁니다. 명령문과 Let's를 구별하면 '너 혼자 해'와 '같이 하자'를 정확히 표현할 수 있습니다.",
      },
    ],
    examples: [
      { en: "Go straight on and turn left at the lights.", ko: "쭉 가다가 신호등에서 왼쪽으로 도세요.", note: "길 안내." },
      { en: "Don't cross the road here.", ko: "여기서 길을 건너지 마세요.", note: "부정 명령." },
      { en: "Please show your passport.", ko: "여권을 보여 주세요.", note: "공손한 요청." },
      { en: "Be careful. The floor is wet.", ko: "조심하세요. 바닥이 젖었어요.", note: "be 명령문." },
      { en: "Let's take a taxi. It's raining.", ko: "택시 타자. 비 온다.", note: "함께 하자는 제안." },
      { en: "Never leave your bag alone.", ko: "가방을 절대 혼자 두지 마세요.", note: "Never로 강한 금지." },
    ],
    mistakes: [
      { wrong: "You turn left at the bank.", right: "Turn left at the bank.", why: "명령문은 주어 없이 동사원형으로 시작합니다." },
      { wrong: "Not cross the street here.", right: "Don't cross the street here.", why: "부정 명령은 Don't." },
      { wrong: "Don't be worry.", right: "Don't worry.", why: "worry는 동사라 be가 필요 없습니다." },
      { wrong: "Let's to go by bus.", right: "Let's go by bus.", why: "Let's 뒤에 to를 쓰지 않습니다." },
    ],
    comparison: {
      title: "명령문 vs Let's",
      headers: ["명령문 (너에게)", "Let's (우리 함께)"],
      rows: [
        { a: "Take the subway.", b: "Let's take the subway." },
        { a: "Don't walk. It's far.", b: "Let's not walk. It's far." },
        { a: "말하는 사람은 하지 않음", b: "말하는 사람도 함께 함" },
      ],
      summary: "동사원형으로 시작하면 상대에게 하는 지시, Let's로 시작하면 함께 하자는 제안입니다.",
    },
  },
  {
    id: "sequencing-directions",
    level: "A2",
    title: "Sequencing directions",
    titleKo: "순서대로 안내하기",
    concept:
      "길이나 방법을 안내할 때는 단계를 순서대로 연결하는 표현이 필요합니다. First(먼저), Then / Next(그다음), After that(그 후에), Finally(마지막으로)로 단계를 나누고, until(~까지), when(~하면), as soon as(~하자마자)로 조건을 붙입니다: Go straight until you see the post office. When you get to the corner, turn right. 위치를 확인시키는 You'll see …(~이 보일 거예요), It's on your left(왼쪽에 있어요)도 길 안내의 핵심 표현입니다.",
    structure: {
      formulas: [
        "First, … Then … After that, … Finally, … (단계 연결)",
        "Go along … until you + 동사 (Go along this road until you reach the bridge.)",
        "When you get to …, turn left / right. (When you get to the lights, turn left.)",
        "You'll see … / It's on your left / right. (You'll see a big park. The station is on your right.)",
      ],
      parts: [
        { label: "First / Then / Finally", ko: "단계 순서" },
        { label: "until", ko: "~할 때까지 계속" },
        { label: "when you get to", ko: "~에 도착하면" },
        { label: "You'll see / on your left", ko: "목적지 확인" },
      ],
      wordOrder: "until, when 뒤에는 미래의 일이라도 현재시제를 씁니다: When you get to the bank (When you will get ✗). 시간 표현이 앞에 오면 쉼표를 찍습니다.",
    },
    explanation: [
      {
        heading: "단계 나누기: First, Then, After that, Finally",
        body:
          "긴 안내를 한꺼번에 말하면 듣는 사람이 기억하기 어렵습니다. 그래서 First, Then, After that, Finally로 단계를 나눕니다. 'First, take Line 2 to City Hall. Then change to Line 1. After that, get off at Jonggak. Finally, take exit 3.' Then 뒤에는 보통 쉼표를 찍지 않고, First, After that, Finally 뒤에는 쉼표를 찍는 경우가 많습니다. Next도 Then과 같은 뜻입니다. 이 표현들은 길 안내뿐 아니라 요리법, 앱 사용법, 업무 설명에서도 그대로 쓸 수 있어서 활용도가 매우 높습니다.",
      },
      {
        heading: "until과 when으로 조건 붙이기",
        body:
          "'Go straight until you see a big church.'는 '큰 교회가 보일 때까지 직진하세요'라는 뜻으로, 언제 멈춰야 할지 알려 줍니다. 'When you get to the lights, turn left.'는 '신호등에 도착하면 왼쪽으로 도세요'입니다. 중요한 문법 규칙은 until, when, as soon as 뒤에는 미래의 일이라도 현재시제를 쓴다는 것입니다: 'When you arrive, call me.'(When you will arrive ✗) 한국어 '~하면, ~할 때까지'를 영어로 옮길 때 will을 넣고 싶어지지만, 시간 접속사 뒤에는 현재형이 원칙입니다.",
      },
      {
        heading: "목적지 확인 표현",
        body:
          "안내의 마지막에는 목적지가 어디에 있는지 분명히 알려 줍니다. 'You'll see the museum on your left.'(왼쪽에 박물관이 보일 거예요), 'It's opposite the bank.'(은행 맞은편에 있어요), 'It's next to a convenience store.', 'You can't miss it.'(쉽게 찾을 수 있어요) on your left / right는 듣는 사람 기준의 방향이라 'on the left'보다 분명합니다. 'It's about five minutes on foot.'(걸어서 5분쯤)처럼 거리와 시간을 덧붙이면 더 친절한 안내가 됩니다.",
      },
      {
        heading: "확인하고 되묻기",
        body:
          "안내를 들은 사람은 정확히 이해했는지 확인하는 것이 좋습니다. 'So, I go straight, then turn right at the bank?'처럼 평서문에 끝을 올려 되묻거나, 'Sorry, could you say that again?', 'Is it far from here?', 'How long does it take?'라고 묻습니다. 안내하는 사람도 'Is that clear?', 'Got it?'으로 확인할 수 있습니다. 이렇게 순서 표현과 확인 질문을 함께 쓰면 길 찾기 대화가 훨씬 매끄러워집니다. 실제 여행에서 가장 자주 쓰게 될 대화 패턴입니다.",
      },
    ],
    examples: [
      { en: "First, go out of the station from exit 5.", ko: "먼저 5번 출구로 역을 나가세요.", note: "첫 단계." },
      { en: "Then walk along the river for about 200 metres.", ko: "그다음 강을 따라 200미터쯤 걸으세요.", note: "Then." },
      { en: "Go straight until you see a big bookshop.", ko: "큰 서점이 보일 때까지 직진하세요.", note: "until + 현재." },
      { en: "When you get to the crossroads, turn right.", ko: "사거리에 도착하면 오른쪽으로 도세요.", note: "when + 현재." },
      { en: "Finally, the café is on your left.", ko: "마지막으로, 카페는 왼쪽에 있어요.", note: "목적지." },
      { en: "It takes about ten minutes. You can't miss it.", ko: "10분쯤 걸려요. 쉽게 찾을 거예요.", note: "확인 표현." },
    ],
    mistakes: [
      { wrong: "When you will get to the bank, turn left.", right: "When you get to the bank, turn left.", why: "when 뒤에는 현재시제." },
      { wrong: "Go straight until you will see a church.", right: "Go straight until you see a church.", why: "until 뒤에도 현재시제." },
      { wrong: "The station is in your right.", right: "The station is on your right.", why: "방향은 on your right." },
      { wrong: "At finally, turn left.", right: "Finally, turn left.", why: "Finally 앞에 전치사가 필요 없습니다." },
    ],
    comparison: {
      title: "until vs when",
      headers: ["until (~까지 계속)", "when (~하면 그때)"],
      rows: [
        { a: "Walk until you see the bridge.", b: "When you see the bridge, turn left." },
        { a: "행동을 계속하는 끝 지점", b: "새 행동을 시작하는 시점" },
        { a: "뒤에 현재시제", b: "뒤에 현재시제" },
      ],
      summary: "until은 '거기까지 계속 가', when은 '거기 도착하면 다음 행동을 해'라는 뜻입니다. 둘 다 뒤에는 현재시제를 씁니다.",
    },
  },
  {
    id: "past-continuous",
    level: "A2",
    title: "Past continuous",
    titleKo: "과거진행형 (was / were + -ing)",
    concept:
      "과거진행형은 과거의 어느 한 순간에 '진행 중이던' 일을 말합니다: At 9 p.m. last night, I was watching TV.(어젯밤 9시에 나는 TV를 보고 있었다) 형태는 was / were + 동사-ing입니다. 과거형(I watched TV)이 '봤다'라는 끝난 사건 하나를 말한다면, 과거진행형은 그 순간에 화면 앞에 앉아 '보는 중이었다'는 장면을 그립니다. 그래서 이야기의 배경을 깔거나, 어떤 일이 일어났을 때 무엇을 하고 있었는지 말할 때 아주 자주 씁니다: I was walking home when it started to rain.",
    structure: {
      formulas: [
        "I / He / She / It + was + 동사-ing (I was cooking.)",
        "You / We / They + were + 동사-ing (They were playing football.)",
        "부정: wasn't / weren't + 동사-ing (She wasn't listening.)",
        "의문: Was / Were + 주어 + 동사-ing? (What were you doing at 8?)",
      ],
      parts: [
        { label: "was / were", ko: "주어에 맞춘 be동사 과거형" },
        { label: "동사-ing", ko: "진행 중이던 동작" },
        { label: "at + 시각 / when + 과거형", ko: "어느 순간이었는지" },
        { label: "wasn't / weren't", ko: "부정 축약" },
      ],
      wordOrder: "주어 + was/were + 동사-ing + 나머지. 의문문은 Was/Were를 주어 앞으로 보냅니다: Were you sleeping? 짧은 대답: Yes, I was. / No, I wasn't.",
    },
    explanation: [
      {
        heading: "과거의 한 순간을 사진처럼",
        body:
          "과거진행형은 과거의 특정 시각을 정해 두고 그 순간의 장면을 사진처럼 보여 줍니다. 'What were you doing at 7 o'clock yesterday?' 'I was having dinner with my family.' 이 대답은 7시 정각에 저녁 식사가 '진행 중'이었다는 뜻입니다. 식사는 6시 반에 시작해서 7시 반에 끝났을 수도 있지만, 7시라는 순간에는 한가운데였습니다. 한국어로는 '~하고 있었다', '~하던 중이었다'에 해당합니다. at 7 o'clock, at midnight, this time last week처럼 시각을 함께 말하면 뜻이 더 분명해집니다.",
      },
      {
        heading: "배경과 사건: 과거진행형 + 과거형",
        body:
          "이야기에서는 과거진행형이 배경(길게 이어지던 일)을, 과거형이 그 배경을 끊고 들어온 사건(짧게 일어난 일)을 맡습니다. 'I was walking to work when I saw the accident.'에서 걷기는 배경, 사고를 본 것은 갑자기 일어난 사건입니다. 'It was raining and people were running to the station. Suddenly, a car hit the wall.'처럼 앞부분에서 장면을 깔고 Suddenly로 사건을 넣으면 이야기가 생생해집니다. 사건 쪽에 진행형을 쓰면(When I was seeing the accident ✗) 어색하니, 짧은 사건은 과거형으로 두세요.",
      },
      {
        heading: "was와 were 고르기, 진행형으로 쓰지 않는 동사",
        body:
          "주어가 I, he, she, it 또는 단수 명사이면 was, you, we, they 또는 복수 명사이면 were입니다: My brother was sleeping. / My parents were cooking. 한국어 화자가 자주 하는 실수는 be동사를 빼는 것(I watching TV ✗)과 -ing를 빼는 것(I was watch TV ✗)입니다. 두 부분이 모두 있어야 합니다. 또 know, like, want, need, believe 같은 상태 동사는 진행형으로 잘 쓰지 않습니다: I knew the answer.(I was knowing ✗) 상태는 '진행 중'이 아니라 그냥 '그랬던 것'이기 때문입니다.",
      },
      {
        heading: "질문과 짧은 대답",
        body:
          "사건이 일어났을 때 무엇을 하고 있었는지 묻는 질문은 'What were you doing when …?'입니다. 경찰이나 보험 회사가 목격자에게 묻는 대표적인 질문이기도 합니다: 'What were you doing when the fire started?' 'I was sleeping.' 예/아니요 질문은 Was/Were로 시작합니다: 'Were you driving fast?' 'No, I wasn't.' 짧은 대답에서는 -ing를 반복하지 않고 Yes, I was. / No, I wasn't.로 끝냅니다. 길게 대답하고 싶으면 'No, I wasn't. I was driving slowly because it was raining.'처럼 이유를 덧붙이세요.",
      },
    ],
    examples: [
      { en: "At 10 p.m. I was reading in bed.", ko: "밤 10시에 나는 침대에서 책을 읽고 있었다.", note: "특정 시각에 진행 중." },
      { en: "We were having lunch when the phone rang.", ko: "전화가 울렸을 때 우리는 점심을 먹고 있었다.", note: "배경 + 끼어든 사건." },
      { en: "She wasn't listening to the teacher.", ko: "그녀는 선생님 말을 듣고 있지 않았다.", note: "부정." },
      { en: "What were you doing at midnight?", ko: "자정에 뭐 하고 있었어?", note: "의문문." },
      { en: "It was snowing, and the roads were icy.", ko: "눈이 오고 있었고 길이 얼어 있었다.", note: "이야기의 배경." },
      { en: "Were they waiting for a long time? Yes, they were.", ko: "그들이 오래 기다리고 있었어? 응, 그랬어.", note: "짧은 대답." },
    ],
    mistakes: [
      { wrong: "I watching TV at 9 last night.", right: "I was watching TV at 9 last night.", why: "be동사(was)가 꼭 필요합니다." },
      { wrong: "They was playing outside.", right: "They were playing outside.", why: "they에는 were를 씁니다." },
      { wrong: "When I was seeing the accident, I called 119.", right: "When I saw the accident, I called 119.", why: "짧게 일어난 사건은 과거형으로 씁니다." },
      { wrong: "I was knowing his name.", right: "I knew his name.", why: "know 같은 상태 동사는 진행형으로 쓰지 않습니다." },
    ],
    comparison: {
      title: "과거형 vs 과거진행형",
      headers: ["과거형 (끝난 사건)", "과거진행형 (진행 중이던 장면)"],
      rows: [
        { a: "I cooked dinner. (요리를 했다)", b: "I was cooking dinner. (요리하는 중이었다)" },
        { a: "The phone rang. (짧은 사건)", b: "I was taking a shower. (길게 이어지던 배경)" },
        { a: "She called me at 8. (8시에 전화함)", b: "She was calling me at 8. (8시에 통화 중이었음)" },
      ],
      summary: "끝난 사건 하나는 과거형, 그 순간 진행 중이던 장면은 과거진행형입니다. 이야기에서는 둘을 함께 씁니다.",
    },
  },
  {
    id: "when-while",
    level: "A2",
    title: "when vs while",
    titleKo: "when과 while (과거진행형과 함께)",
    concept:
      "when과 while은 둘 다 '~할 때'로 번역되지만, 과거진행형과 함께 쓸 때 역할이 다릅니다. while 뒤에는 보통 길게 이어지던 일(과거진행형)이 옵니다: While I was cooking, the lights went out.(요리하는 동안 불이 나갔다) when 뒤에는 보통 짧게 일어난 사건(과거형)이 옵니다: I was cooking when the lights went out.(요리하고 있는데 불이 나갔다) 두 문장은 같은 상황을 말하지만, 어느 쪽에 접속사를 붙이느냐에 따라 형태가 달라집니다. 또 while은 두 가지 일이 동시에 진행 중일 때도 씁니다: While I was washing the dishes, my sister was doing her homework.",
    structure: {
      formulas: [
        "While + 과거진행형, 과거형 (While I was jogging, I saw a deer.)",
        "과거진행형 + when + 과거형 (I was jogging when I saw a deer.)",
        "When + 과거형, 과거형 (When the alarm rang, we left. = 순서대로 일어남)",
        "While + 과거진행형, 과거진행형 (While he was driving, I was sleeping. = 동시 진행)",
      ],
      parts: [
        { label: "while", ko: "~하는 동안 (긴 배경)" },
        { label: "when", ko: "~했을 때 (짧은 사건, 시점)" },
        { label: "쉼표", ko: "접속사 절이 문장 앞에 오면 쉼표" },
        { label: "as", ko: "while과 비슷한 '~하는데' (격식)" },
      ],
      wordOrder: "When/While 절은 문장 앞이나 뒤에 둘 수 있습니다. 앞에 오면 쉼표를 찍고, 뒤에 오면 쉼표를 보통 생략합니다: While I was sleeping, someone knocked. / Someone knocked while I was sleeping.",
    },
    explanation: [
      {
        heading: "while = 길게 이어지던 시간",
        body:
          "while은 '~하는 동안'이라는 뜻이라 그 뒤에는 시간이 걸리는 일이 옵니다. 그래서 while 뒤에는 과거진행형이 가장 자연스럽습니다: 'While I was waiting for the bus, I met an old friend.' 버스를 기다리던 긴 시간 중 어느 순간에 친구를 만났다는 뜻입니다. 'While I met …'처럼 while 뒤에 순간적인 동작을 쓰면 '만나는 동안'이라는 이상한 뜻이 되어 어색합니다. 한국어 '~하는데', '~하던 중에'가 나오면 while + 과거진행형을 떠올리세요.",
      },
      {
        heading: "when = 짧은 순간, 끼어든 사건",
        body:
          "when은 시점을 가리킵니다. 과거진행형 문장 뒤에 when + 과거형을 붙이면 '~하고 있는데 (갑자기) ~했다'라는 뜻이 됩니다: 'I was taking a shower when the doorbell rang.' 이 구조는 이야기에서 놀라운 일이 일어나는 장면에 아주 자주 쓰입니다. 또 when + 과거형, 과거형은 두 사건이 차례로 일어났다는 뜻입니다: 'When the fire alarm rang, everyone left the building.' 알람이 울리고 나서 사람들이 나갔습니다. 이때는 진행형이 아니라 둘 다 과거형입니다.",
      },
      {
        heading: "동시에 진행된 두 가지 일",
        body:
          "두 가지 일이 같은 시간 동안 함께 진행되고 있었다면 양쪽 모두 과거진행형을 쓰고 while로 연결합니다: 'While my dad was driving, my mom was reading the map.' 둘 다 배경이고 끼어든 사건은 없습니다. 반면 한쪽만 진행형이면 '배경 + 사건' 구조입니다. 문장을 쓰기 전에 '이건 길게 이어진 일인가, 짧게 일어난 일인가?'를 먼저 따져 보면 시제를 쉽게 고를 수 있습니다. 목격자 진술이나 사고 보고서에서 이 구분이 특히 중요합니다.",
      },
      {
        heading: "쉼표와 어순",
        body:
          "When이나 While로 시작하는 절이 문장 맨 앞에 오면 그 절이 끝나는 곳에 쉼표를 찍습니다: 'While we were having dinner, the power went out.' 절이 뒤에 오면 쉼표 없이 씁니다: 'The power went out while we were having dinner.' 뜻은 같습니다. 말할 때는 앞에 온 절의 끝을 살짝 올려 '아직 끝나지 않았다'는 신호를 주고, 문장 끝에서 내립니다. 글에서는 이 쉼표 하나로 문장이 훨씬 읽기 쉬워집니다.",
      },
    ],
    examples: [
      { en: "While I was cooking, I cut my finger.", ko: "요리하다가 손가락을 베였다.", note: "while + 긴 배경." },
      { en: "I was cooking when my friend called.", ko: "요리하고 있는데 친구가 전화했다.", note: "when + 끼어든 사건." },
      { en: "When the bell rang, the students left.", ko: "종이 울리자 학생들이 나갔다.", note: "두 사건이 차례로." },
      { en: "While I was studying, my brother was playing games.", ko: "내가 공부하는 동안 형은 게임을 하고 있었다.", note: "동시 진행." },
      { en: "The accident happened while we were crossing the road.", ko: "그 사고는 우리가 길을 건너는 중에 일어났다.", note: "절이 뒤에 오면 쉼표 없음." },
      { en: "She fell asleep while she was watching the movie.", ko: "그녀는 영화를 보다가 잠들었다.", note: "while + 과거진행형." },
    ],
    mistakes: [
      { wrong: "While I saw my teacher, I was shopping.", right: "While I was shopping, I saw my teacher.", why: "while 뒤에는 길게 이어지던 일(과거진행형)이 옵니다." },
      { wrong: "I was sleeping when the phone was ringing.", right: "I was sleeping when the phone rang.", why: "끼어든 짧은 사건은 과거형입니다." },
      { wrong: "While I was walking home I saw a cat.", right: "While I was walking home, I saw a cat.", why: "While 절이 앞에 오면 쉼표를 찍습니다." },
    ],
    comparison: {
      title: "when vs while",
      headers: ["when (짧은 순간)", "while (긴 시간)"],
      rows: [
        { a: "I was reading when he arrived.", b: "While I was reading, he arrived." },
        { a: "뒤에 보통 과거형", b: "뒤에 보통 과거진행형" },
        { a: "When I was a child … (시기를 말할 때는 예외)", b: "While she was talking, I was taking notes. (동시 진행)" },
      ],
      summary: "while 뒤에는 길게 이어지던 배경, when 뒤에는 짧게 일어난 사건을 둡니다.",
    },
  },
  {
    id: "simple-vs-continuous",
    level: "A2",
    title: "Present simple vs present continuous",
    titleKo: "현재시제와 현재진행형 (일과 직업)",
    concept:
      "일과 직업에 대해 말할 때 영어는 두 가지 현재 시제를 나눠 씁니다. 현재시제(present simple)는 늘 그런 일, 직업, 반복되는 일과를 말합니다: I work in a hospital. She starts work at 9. 현재진행형(present continuous)은 지금 이 순간 진행 중인 일, 또는 요즘 잠깐 하고 있는 일을 말합니다: I'm working from home today. He's training a new colleague this week. 한국어는 '일해요' 하나로 둘 다 말할 수 있지만, 영어에서는 '평소'인지 '지금·요즘'인지에 따라 형태가 달라집니다.",
    structure: {
      formulas: [
        "현재시제: 주어 + 동사(-s) (I work / She works in sales.)",
        "현재진행형: 주어 + am / is / are + 동사-ing (I'm working on a big project.)",
        "평소: usually, every day, on Mondays, always",
        "지금·요즘: now, at the moment, today, this week, these days",
      ],
      parts: [
        { label: "현재시제", ko: "직업, 습관, 늘 사실인 일" },
        { label: "현재진행형", ko: "지금 진행 중, 일시적인 일" },
        { label: "시간 표현", ko: "시제를 고르는 힌트" },
        { label: "What do you do?", ko: "직업을 묻는 질문 (현재시제)" },
      ],
      wordOrder: "현재시제 의문문은 Do/Does + 주어 + 동사원형?(What does she do?), 현재진행형 의문문은 Am/Is/Are + 주어 + -ing?(What are you working on?)입니다.",
    },
    explanation: [
      {
        heading: "What do you do? vs What are you doing?",
        body:
          "'What do you do?'는 '직업이 뭐예요?'라는 뜻이고, 'What are you doing?'은 '지금 뭐 하고 있어요?'라는 뜻입니다. 처음 만난 사람에게 직업을 물을 때는 반드시 현재시제를 씁니다: 'What do you do?' 'I'm a nurse. I work at Seoul Hospital.' 반면 친구에게 전화해서 'What are you doing?'이라고 하면 지금 이 순간 하고 있는 일을 묻는 것입니다: 'I'm writing a report.' 두 질문을 바꿔 쓰면 상대가 엉뚱한 대답을 하게 되니, 시제가 질문의 뜻 자체를 바꾼다는 점을 기억하세요.",
      },
      {
        heading: "평소의 일 vs 요즘의 일",
        body:
          "현재진행형은 '바로 지금'뿐 아니라 '요즘 잠깐' 하고 있는 일에도 씁니다. 'I usually work in the office, but this week I'm working from home.' 앞부분은 평소 규칙(현재시제), 뒷부분은 이번 주만의 일시적인 상황(현재진행형)입니다. 'She teaches English. At the moment, she's teaching a business class.'처럼 직업은 현재시제, 지금 맡고 있는 특별한 일은 현재진행형입니다. this week, this month, these days, at the moment 같은 표현이 보이면 진행형을 먼저 떠올리세요.",
      },
      {
        heading: "3인칭 -s와 be동사 빠뜨리지 않기",
        body:
          "현재시제에서 주어가 he, she, it, my boss처럼 3인칭 단수이면 동사에 -s를 붙입니다: 'My boss works long hours.', 'She doesn't work on Fridays.' 현재진행형에서는 be동사(am/is/are)를 빠뜨리지 않아야 합니다: 'He is meeting a client now.'(He meeting ✗) 한국어 화자가 자주 하는 실수는 두 형태를 섞어 'I am work in a bank'처럼 말하는 것입니다. be동사와 일반동사를 동시에 쓰지 않으니, 직업은 'I work in a bank.' 또는 'I'm a bank clerk.'로 말하세요.",
      },
      {
        heading: "시간 표현이 주는 힌트",
        body:
          "시제를 고르기 어렵다면 문장 속 시간 표현을 보세요. always, usually, often, every day, on weekdays는 반복되는 일과라 현재시제와 어울립니다: 'I always check my email first.' now, right now, at the moment, today, this week, currently는 지금이나 요즘의 일이라 현재진행형과 어울립니다: 'I'm currently looking for a new job.' 자기소개를 할 때는 두 가지를 섞으면 자연스럽습니다: 'I work for a game company. I'm designing a new mobile game at the moment.'",
      },
    ],
    examples: [
      { en: "What do you do? I'm an accountant.", ko: "직업이 뭐예요? 회계사예요.", note: "직업 질문은 현재시제." },
      { en: "She works in a factory near Incheon.", ko: "그녀는 인천 근처 공장에서 일한다.", note: "3인칭 -s." },
      { en: "I'm working from home today.", ko: "오늘은 재택근무 중이에요.", note: "오늘만의 일 = 진행형." },
      { en: "He usually drives to work, but this week he's taking the bus.", ko: "그는 보통 차로 출근하는데 이번 주는 버스를 탄다.", note: "평소 vs 이번 주." },
      { en: "What are you working on at the moment?", ko: "요즘 무슨 일 하고 있어요?", note: "진행 중인 프로젝트." },
      { en: "Our team doesn't work on weekends.", ko: "우리 팀은 주말에 일하지 않는다.", note: "현재시제 부정." },
    ],
    mistakes: [
      { wrong: "I am work in a bank.", right: "I work in a bank.", why: "be동사와 일반동사를 함께 쓰지 않습니다." },
      { wrong: "What are you doing? I'm a teacher.", right: "What do you do? I'm a teacher.", why: "직업은 What do you do?로 묻습니다." },
      { wrong: "This week I work from home.", right: "This week I'm working from home.", why: "이번 주만의 일시적인 일은 현재진행형입니다." },
      { wrong: "My manager work late every day.", right: "My manager works late every day.", why: "3인칭 단수 주어에는 -s가 붙습니다." },
    ],
    comparison: {
      title: "현재시제 vs 현재진행형",
      headers: ["현재시제 (평소·직업)", "현재진행형 (지금·요즘)"],
      rows: [
        { a: "I work in marketing.", b: "I'm working on a new ad campaign." },
        { a: "She usually starts at 9.", b: "She's starting early this week." },
        { a: "What do you do?", b: "What are you doing?" },
      ],
      summary: "늘 그런 일과 직업은 현재시제, 지금 이 순간이나 요즘 잠깐 하는 일은 현재진행형입니다.",
    },
  },
  {
    id: "stative-verbs",
    level: "A2",
    title: "Stative verbs",
    titleKo: "상태 동사 (진행형으로 쓰지 않는 동사)",
    concept:
      "어떤 동사는 '동작'이 아니라 '상태'를 나타내서 보통 진행형(-ing)으로 쓰지 않습니다. 생각과 지식(know, understand, believe, remember), 감정과 선호(like, love, hate, want, need, prefer), 소유(have = 가지다, own, belong), 감각과 인상(seem, look like) 등이 대표적입니다. 그래서 지금 이 순간의 일이라도 'I know the answer.'(I'm knowing ✗), 'I need a break.'(I'm needing ✗)처럼 현재시제를 씁니다. 상태는 시작과 끝이 있는 '진행 중인 동작'이 아니라 그냥 '그런 것'이기 때문입니다.",
    structure: {
      formulas: [
        "상태 동사 + 현재시제 (I understand. / She wants a raise.)",
        "생각: know, understand, believe, remember, think(= 의견)",
        "감정·바람: like, love, hate, want, need, prefer",
        "소유·관계: have(= 가지다), own, belong to, cost",
      ],
      parts: [
        { label: "상태 동사", ko: "진행형으로 잘 쓰지 않음" },
        { label: "동작 동사", ko: "work, write, meet: 진행형 가능" },
        { label: "think / have", ko: "뜻에 따라 둘 다 가능" },
        { label: "지금이라도", ko: "상태는 현재시제" },
      ],
      wordOrder: "상태 동사도 일반동사이므로 부정은 don't / doesn't, 의문은 Do / Does를 씁니다: Do you understand? / She doesn't remember his name.",
    },
    explanation: [
      {
        heading: "동작과 상태 구별하기",
        body:
          "동작 동사(work, type, meet, call)는 시작하고 진행되다가 끝나는 '움직임'이라서 진행형이 자연스럽습니다: 'I'm typing an email.' 반면 상태 동사는 머릿속이나 마음속의 '상태'라서 '진행 중'이라는 개념이 어울리지 않습니다. 회의 중에 상사가 'Do you understand?'라고 물으면 'Yes, I understand.'라고 답합니다(I'm understanding ✗). 'I need more time.', 'This bag belongs to Mina.', 'The new laptop costs two million won.'도 모두 지금의 일이지만 현재시제를 씁니다.",
      },
      {
        heading: "think와 have: 뜻에 따라 달라진다",
        body:
          "think가 '~라고 생각하다(의견)'일 때는 상태라서 현재시제: 'I think the plan is good.' 하지만 '곰곰이 생각하는 중'이라는 동작일 때는 진행형이 가능합니다: 'I'm thinking about changing jobs.'(이직을 고민 중이야) have도 '가지고 있다'라는 소유는 상태: 'I have two monitors.'(I'm having two monitors ✗). 하지만 '먹다, 하다, 보내다' 같은 동작일 때는 진행형이 가능합니다: 'We're having a meeting.', 'I'm having lunch with a client.'",
      },
      {
        heading: "직장에서 자주 틀리는 문장",
        body:
          "업무 이메일과 회의에서 한국어 화자가 자주 하는 실수는 정중하게 보이려고 진행형을 쓰는 것입니다. 'I'm wanting to ask a question.'이나 'We are needing your help.'는 어색합니다. 'I want to ask a question.' 또는 더 공손하게 'I'd like to ask a question.', 'We need your help.'가 자연스럽습니다. 또 'I'm knowing him.' 대신 'I know him.'이라고 합니다. 이런 동사는 '지금'을 강조하고 싶을 때도 right now를 붙여 현재시제로 씁니다: 'I don't need it right now.'",
      },
      {
        heading: "예외와 자연스러운 구어",
        body:
          "광고 문구 'I'm loving it.'처럼 구어에서는 상태 동사를 진행형으로 써서 '지금 이 순간 특히 그렇다'는 느낌을 주기도 합니다. 하지만 이것은 일부러 규칙을 비튼 표현이라 A2 단계에서는 따라 하지 않는 것이 안전합니다. 시험과 업무 영어에서는 '상태 동사는 진행형 불가'를 기본 규칙으로 기억하세요. 판단이 어려울 때는 '이 동사를 몇 분 동안 하다가 멈출 수 있나?'라고 스스로 물어보세요. 멈출 수 있으면 동작, 그냥 그런 상태라면 상태 동사입니다.",
      },
    ],
    examples: [
      { en: "I don't understand the new system.", ko: "새 시스템을 이해 못 하겠어요.", note: "understand = 상태." },
      { en: "She wants a pay rise.", ko: "그녀는 월급 인상을 원한다.", note: "want = 상태." },
      { en: "This laptop belongs to the company.", ko: "이 노트북은 회사 소유다.", note: "belong = 소유." },
      { en: "I think your idea is great.", ko: "네 아이디어가 좋다고 생각해.", note: "think = 의견." },
      { en: "I'm thinking about my presentation.", ko: "발표에 대해 생각하는 중이야.", note: "think = 고민하는 동작." },
      { en: "We're having a meeting at the moment.", ko: "지금 회의 중이에요.", note: "have a meeting = 동작." },
    ],
    mistakes: [
      { wrong: "I'm knowing the answer.", right: "I know the answer.", why: "know는 상태 동사라 진행형으로 쓰지 않습니다." },
      { wrong: "We are needing more staff.", right: "We need more staff.", why: "need는 상태 동사입니다." },
      { wrong: "I'm having two computers.", right: "I have two computers.", why: "소유의 have는 진행형으로 쓰지 않습니다." },
      { wrong: "I'm wanting to ask something.", right: "I'd like to ask something.", why: "want는 진행형 불가. 공손하게는 I'd like to." },
    ],
    comparison: {
      title: "상태 vs 동작 (같은 동사)",
      headers: ["상태 (현재시제)", "동작 (진행형 가능)"],
      rows: [
        { a: "I think it's a good idea. (의견)", b: "I'm thinking about it. (고민 중)" },
        { a: "I have a car. (소유)", b: "I'm having lunch. (먹는 중)" },
        { a: "She looks tired. (~해 보이다)", b: "She's looking at the report. (보는 중)" },
      ],
      summary: "같은 동사라도 상태를 뜻하면 현재시제, 동작을 뜻하면 진행형을 씁니다.",
    },
  },
  {
    id: "much-many",
    level: "A2",
    title: "much, many, a lot of",
    titleKo: "much / many / a lot of (양 말하기)",
    concept:
      "'많은'을 영어로 말할 때는 명사가 셀 수 있는지에 따라 단어가 달라집니다. 셀 수 있는 명사의 복수형(eggs, bottles, people)에는 many, 셀 수 없는 명사(water, sugar, money, time)에는 much를 씁니다. a lot of(= lots of)는 두 종류 모두에 쓸 수 있어서 가장 편리합니다. 양을 묻는 질문은 How many + 복수 명사?(How many eggs do we need?), How much + 셀 수 없는 명사?(How much milk is there?)입니다. 가격을 물을 때도 How much를 씁니다: How much is it?",
    structure: {
      formulas: [
        "many + 셀 수 있는 복수 명사 (many eggs, many people)",
        "much + 셀 수 없는 명사 (much sugar, much time)",
        "a lot of / lots of + 둘 다 (a lot of eggs, a lot of sugar)",
        "How many + 복수 명사 …? / How much + 셀 수 없는 명사 …?",
      ],
      parts: [
        { label: "many", ko: "셀 수 있는 것 (개수)" },
        { label: "much", ko: "셀 수 없는 것 (양)" },
        { label: "a lot of", ko: "둘 다, 긍정문에서 특히 자연스러움" },
        { label: "too much / too many", ko: "너무 많은 (부정적)" },
      ],
      wordOrder: "much와 many는 주로 부정문과 의문문에 씁니다: We don't have much time. / Are there many people? 긍정문에서는 a lot of가 더 자연스럽습니다: There's a lot of rice. (There's much rice는 어색함)",
    },
    explanation: [
      {
        heading: "셀 수 있는지 먼저 확인하기",
        body:
          "much와 many를 고르려면 먼저 명사가 셀 수 있는지 확인합니다. egg, tomato, bottle, onion은 하나, 둘 셀 수 있어서 복수형이 있습니다: many eggs. water, milk, rice, sugar, flour, money, time, information은 하나씩 세지 않고 덩어리나 양으로 생각해서 복수형이 없습니다: much water. 한국어에서는 '쌀이 많다', '계란이 많다'처럼 구별이 없어서 헷갈리기 쉽습니다. 특히 rice, bread, fruit, advice, homework, furniture는 한국어 감각으로는 셀 수 있을 것 같지만 영어에서는 셀 수 없는 명사입니다.",
      },
      {
        heading: "긍정문에서는 a lot of",
        body:
          "원어민은 긍정문에서 much를 거의 쓰지 않습니다. 'There is much milk in the fridge.'는 문법적으로 틀리지는 않아도 매우 딱딱하게 들립니다. 대신 'There's a lot of milk in the fridge.' 또는 'There's lots of milk.'라고 합니다. many는 긍정문에도 쓰지만 a lot of가 더 일상적입니다: 'We have a lot of eggs.' 반대로 부정문과 의문문에서는 much와 many가 아주 자연스럽습니다: 'We don't have much flour.', 'Do you need many onions?' 이 감각만 익혀도 문장이 훨씬 자연스러워집니다.",
      },
      {
        heading: "How much? How many?",
        body:
          "요리나 장보기에서 양을 물을 때 가장 많이 쓰는 질문입니다. 'How many potatoes do we need?' 'Four.' 'How much butter do we need?' 'About 100 grams.' How many 뒤에는 반드시 복수형이 오고(How many potato ✗), How much 뒤에는 단수 형태의 셀 수 없는 명사가 옵니다. 셀 수 없는 명사의 개수를 말하고 싶으면 용기나 단위를 씁니다: 'How many bottles of water?', 'two slices of bread', 'a packet of rice'. 이렇게 하면 셀 수 없는 것도 셀 수 있게 됩니다.",
      },
      {
        heading: "too much와 too many",
        body:
          "too much, too many는 '너무 많아서 문제'라는 부정적인 뜻입니다. 'There's too much salt in this soup.'(소금이 너무 많아 짜다), 'I bought too many tomatoes.'(토마토를 너무 많이 샀다) a lot of는 중립적이지만 too much / too many는 불만이나 문제를 말합니다. 동사 뒤에서 '많이'라는 부사로 쓸 때는 a lot을 씁니다: 'He eats a lot.'(He eats much ✗) 이때 of는 붙이지 않습니다. 'I don't eat much.'처럼 부정문에서는 much도 부사로 자연스럽습니다.",
      },
    ],
    examples: [
      { en: "How many eggs do we need?", ko: "계란이 몇 개 필요해?", note: "셀 수 있는 명사." },
      { en: "How much sugar is there?", ko: "설탕이 얼마나 있어?", note: "셀 수 없는 명사." },
      { en: "We don't have much time.", ko: "시간이 별로 없어.", note: "부정문 + much." },
      { en: "There are a lot of people at the market.", ko: "시장에 사람이 많다.", note: "긍정문 + a lot of." },
      { en: "There's too much salt in this soup.", ko: "이 국에 소금이 너무 많아.", note: "too much = 문제." },
      { en: "He doesn't eat much, but he drinks a lot of coffee.", ko: "그는 많이 먹지 않지만 커피는 많이 마신다.", note: "부사 much / a lot of." },
    ],
    mistakes: [
      { wrong: "How many milk do you want?", right: "How much milk do you want?", why: "milk는 셀 수 없는 명사라 how much입니다." },
      { wrong: "How many potato do we need?", right: "How many potatoes do we need?", why: "How many 뒤에는 복수형이 옵니다." },
      { wrong: "There is much rice.", right: "There's a lot of rice.", why: "긍정문에서는 a lot of가 자연스럽습니다." },
      { wrong: "I have many homeworks.", right: "I have a lot of homework.", why: "homework는 셀 수 없는 명사입니다." },
    ],
    comparison: {
      title: "many vs much",
      headers: ["many (셀 수 있음)", "much (셀 수 없음)"],
      rows: [
        { a: "How many onions?", b: "How much oil?" },
        { a: "not many people", b: "not much money" },
        { a: "too many cups", b: "too much coffee" },
      ],
      summary: "개수는 many, 양은 much, 긍정문과 둘 다에는 a lot of를 씁니다.",
    },
  },
  {
    id: "a-few-a-little",
    level: "A2",
    title: "a few, a little, few, little",
    titleKo: "a few / a little / few / little",
    concept:
      "'조금'을 말할 때도 셀 수 있는지에 따라 단어가 다릅니다. 셀 수 있는 복수 명사에는 a few(몇 개), 셀 수 없는 명사에는 a little(조금)을 씁니다: a few eggs, a little milk. 그런데 a를 빼면 뜻이 달라집니다. few, little은 '거의 없는, 별로 없는'이라는 부정적인 뜻입니다. 'I have a few friends here.'는 '여기 친구가 몇 명 있다(괜찮다)', 'I have few friends here.'는 '여기 친구가 거의 없다(외롭다)'입니다. a 하나로 긍정과 부정의 느낌이 바뀝니다.",
    structure: {
      formulas: [
        "a few + 셀 수 있는 복수 명사 (a few tomatoes = 몇 개 있음)",
        "a little + 셀 수 없는 명사 (a little salt = 조금 있음)",
        "few + 복수 명사 (few people = 거의 없음)",
        "little + 셀 수 없는 명사 (little time = 거의 없음)",
      ],
      parts: [
        { label: "a few / a little", ko: "조금 있다 (긍정적)" },
        { label: "few / little", ko: "거의 없다 (부정적)" },
        { label: "only a few / only a little", ko: "조금밖에 없다" },
        { label: "very few / very little", ko: "아주 조금 (부정 강조)" },
      ],
      wordOrder: "a few / a little은 명사 앞에 둡니다. 명사 없이 대명사처럼도 씁니다: Do you want some sugar? Just a little, please. / Any questions? A few.",
    },
    explanation: [
      {
        heading: "a few vs a little: 셀 수 있는지",
        body:
          "a few는 셀 수 있는 명사의 복수형과 함께 '몇 개'를 뜻합니다: 'Add a few mushrooms.', 'I need a few minutes.' a little은 셀 수 없는 명사와 함께 '약간, 조금'을 뜻합니다: 'Add a little salt.', 'Can I have a little water?' 요리법에서 가장 자주 쓰는 표현 중 하나라서 'a little oil', 'a few drops of sauce', 'a little sugar'처럼 익혀 두면 좋습니다. 헷갈리면 many와 짝을 이루는 것은 a few, much와 짝을 이루는 것은 a little이라고 기억하세요.",
      },
      {
        heading: "a가 빠지면 '거의 없다'",
        body:
          "a few와 few는 비슷해 보이지만 말하는 사람의 느낌이 정반대입니다. 'There are a few eggs left, so we can make an omelet.'은 '계란이 몇 개 남아 있어서 오믈렛을 만들 수 있다'는 긍정적인 말입니다. 'There are few eggs left, so we can't make a cake.'는 '계란이 거의 없어서 케이크를 못 만든다'는 부정적인 말입니다. 마찬가지로 'We have a little time.'은 '시간이 조금 있다(여유가 있다)', 'We have little time.'은 '시간이 거의 없다(서둘러야 한다)'입니다.",
      },
      {
        heading: "일상 회화에서는 not many / not much",
        body:
          "few와 little(a 없이)은 조금 격식 있는 표현이라 일상 대화에서는 not many, not much를 더 자주 씁니다. 'There aren't many eggs.'와 'There are few eggs.'는 비슷한 뜻이지만 앞의 문장이 더 자연스럽게 들립니다. 'I don't have much money.'도 'I have little money.'보다 일상적입니다. 하지만 글이나 뉴스에서는 'Few people came to the event.'처럼 few, little을 자주 쓰니 뜻을 알아 두어야 합니다. only a few, only a little은 '조금밖에 없다'로 아쉬움을 나타냅니다.",
      },
      {
        heading: "공손하게 양 말하기",
        body:
          "음식을 권할 때 'Would you like some more?'라고 물으면 'Just a little, please.'(조금만 주세요)나 'Just a few, thanks.'처럼 대답합니다. 물건 종류에 맞춰 a little(국물, 밥, 커피)과 a few(쿠키, 딸기, 만두)를 고르면 됩니다. 'a bit of'도 a little과 같은 뜻으로 구어에서 많이 씁니다: 'Can I have a bit of cake?' 반대로 더 달라고 할 때는 'A bit more, please.'라고 합니다. 이런 짧은 대답은 식사 자리에서 아주 유용합니다.",
      },
    ],
    examples: [
      { en: "Add a little salt and a few onions.", ko: "소금 조금과 양파 몇 개를 넣으세요.", note: "a little + 셀 수 없음 / a few + 복수." },
      { en: "There are a few cookies left. Do you want one?", ko: "쿠키가 몇 개 남았어. 하나 먹을래?", note: "긍정적." },
      { en: "Few people came to the party.", ko: "파티에 온 사람이 거의 없었다.", note: "부정적." },
      { en: "We have very little time. Hurry!", ko: "시간이 거의 없어. 서둘러!", note: "very little = 아주 조금." },
      { en: "Just a little, please.", ko: "조금만 주세요.", note: "음식 권유에 대한 대답." },
      { en: "I only have a few minutes.", ko: "몇 분밖에 없어요.", note: "only a few = 조금밖에." },
    ],
    mistakes: [
      { wrong: "Add a few salt.", right: "Add a little salt.", why: "salt는 셀 수 없는 명사라 a little입니다." },
      { wrong: "I need a little eggs.", right: "I need a few eggs.", why: "eggs는 셀 수 있는 복수라 a few입니다." },
      { wrong: "I have few money, so I can buy a coffee.", right: "I have a little money, so I can buy a coffee.", why: "'조금 있어서 할 수 있다'는 긍정이라 a little입니다." },
    ],
    comparison: {
      title: "a few / a little vs few / little",
      headers: ["a few / a little (조금 있다)", "few / little (거의 없다)"],
      rows: [
        { a: "I have a few friends here. 😊", b: "I have few friends here. 😢" },
        { a: "There's a little milk. (조금 있음)", b: "There's little milk. (거의 없음)" },
        { a: "긍정적, 충분한 느낌", b: "부정적, 부족한 느낌" },
      ],
      summary: "a가 있으면 '조금 있다', a가 없으면 '거의 없다'입니다. 셀 수 있으면 few, 셀 수 없으면 little.",
    },
  },
  {
    id: "would-you-like-to",
    level: "A2",
    title: "Would you like to …? (invitations)",
    titleKo: "Would you like to …? (초대하고 답하기)",
    concept:
      "누군가를 정중하게 초대할 때 가장 기본이 되는 표현은 Would you like to + 동사원형?입니다: Would you like to come to my birthday party?(내 생일 파티에 올래요?) Do you want to …?보다 공손하고, 처음 만난 사람이나 직장 동료에게도 쓸 수 있습니다. 친한 친구에게는 Do you want to …?, How about …ing?, Why don't we …?처럼 더 가벼운 표현을 씁니다. 대답할 때는 수락(I'd love to!, That sounds great.)과 거절(I'd love to, but …, I'm afraid I can't.)을 구별해서 상대 기분을 배려하는 것이 중요합니다.",
    structure: {
      formulas: [
        "Would you like to + 동사원형? (Would you like to join us for dinner?)",
        "Would you like + 명사? (Would you like a drink?)",
        "수락: I'd love to. / That sounds great. / Sure, why not?",
        "거절: I'd love to, but I can't. / I'm afraid I'm busy. / Sorry, I have other plans.",
      ],
      parts: [
        { label: "Would you like to", ko: "~할래요? (정중한 초대)" },
        { label: "I'd love to", ko: "좋아요, 꼭 갈게요" },
        { label: "I'm afraid …", ko: "유감이지만 … (부드러운 거절)" },
        { label: "Maybe another time", ko: "다음에 꼭 (관계 유지)" },
      ],
      wordOrder: "Would + 주어 + like to + 동사원형? 대답의 I'd love to 뒤에는 동사를 반복하지 않습니다: I'd love to (come). 거절할 때는 감사 → 거절 → 이유 순서가 자연스럽습니다: Thanks for asking, but I can't. I'm working that day.",
    },
    explanation: [
      {
        heading: "Would you like to vs Do you like to",
        body:
          "Would you like to …?는 '~하고 싶어요? ~할래요?'라는 초대나 제안이고, Do you like to …?는 '평소에 ~하는 걸 좋아해요?'라는 취향 질문입니다. 'Would you like to go hiking on Saturday?'는 토요일에 같이 가자는 초대, 'Do you like to go hiking?'은 등산을 좋아하는지 묻는 질문입니다. 한국어 화자는 would를 빼고 'Do you like to come to my party?'라고 말하는 실수를 자주 하는데, 그러면 초대가 아니라 이상한 질문이 됩니다. 초대할 때는 반드시 Would를 쓰세요.",
      },
      {
        heading: "수락하는 말",
        body:
          "초대를 받아들일 때는 'I'd love to!'가 가장 따뜻하고 자연스럽습니다. I'd love to 뒤에 동사를 다시 쓰지 않고 to에서 끝납니다. 'That sounds great!', 'That sounds like fun!', 'Sure, I'd be happy to.'도 좋습니다. 짧게 'Yes, I would.'라고만 하면 조금 딱딱하게 들립니다. 수락한 뒤에는 시간과 장소를 확인하는 질문을 덧붙이면 대화가 자연스럽게 이어집니다: 'I'd love to. What time does it start?', 'Great! Should I bring anything?'",
      },
      {
        heading: "부드럽게 거절하는 말",
        body:
          "영어에서도 'No, I can't.'처럼 짧게만 거절하면 차갑게 들립니다. 부드러운 거절은 보통 세 부분으로 이루어집니다. 먼저 고마움이나 아쉬움을 표현하고(Thanks for inviting me. / I'd love to, but …), 다음에 거절하고(I'm afraid I can't make it.), 마지막으로 이유를 말합니다(I'm visiting my parents that weekend.). 끝에 'Maybe another time?'이나 'Have a great time!'을 덧붙이면 관계를 지킬 수 있습니다. I'm afraid는 '무섭다'가 아니라 '유감이지만'이라는 정중한 표현입니다.",
      },
      {
        heading: "친구 사이의 가벼운 초대",
        body:
          "가까운 친구에게는 더 편한 표현을 씁니다. 'Do you want to grab a coffee?', 'How about going to the movies tonight?', 'Why don't we have a picnic?', 'Let's go for a walk!' How about 뒤에는 -ing나 명사가 오고, Why don't we 뒤에는 동사원형이 옵니다. 대답도 가볍게 'Sure!', 'Sounds good!', 'Sorry, I can't tonight.'처럼 합니다. 상대와의 거리에 따라 Would you like to(정중)와 Do you want to(친근)를 골라 쓰면 영어가 훨씬 자연스러워집니다.",
      },
    ],
    examples: [
      { en: "Would you like to come to my housewarming party?", ko: "우리 집들이에 올래요?", note: "정중한 초대." },
      { en: "I'd love to! What time should I come?", ko: "좋아요! 몇 시에 가면 돼요?", note: "수락 + 확인 질문." },
      { en: "I'd love to, but I'm afraid I'm busy that day.", ko: "가고 싶은데 아쉽게도 그날 바빠요.", note: "부드러운 거절." },
      { en: "Would you like a cup of tea?", ko: "차 한 잔 드릴까요?", note: "Would you like + 명사." },
      { en: "Do you want to grab lunch?", ko: "점심 먹을래?", note: "친근한 초대." },
      { en: "Thanks for asking. Maybe another time?", ko: "물어봐 줘서 고마워. 다음에 할까?", note: "관계를 지키는 마무리." },
    ],
    mistakes: [
      { wrong: "Do you like to come to my party?", right: "Would you like to come to my party?", why: "초대는 Would you like to입니다. Do you like to는 취향 질문." },
      { wrong: "Would you like to coming?", right: "Would you like to come?", why: "to 뒤에는 동사원형이 옵니다." },
      { wrong: "Yes, I'd love to come to come.", right: "Yes, I'd love to.", why: "I'd love to 뒤에 동사를 반복하지 않습니다." },
      { wrong: "No. I can't.", right: "I'd love to, but I can't. I'm working that day.", why: "짧은 거절은 차갑게 들리니 아쉬움과 이유를 덧붙입니다." },
    ],
    comparison: {
      title: "Would you like to vs Do you like to",
      headers: ["Would you like to …? (초대)", "Do you like to …? (취향)"],
      rows: [
        { a: "Would you like to dance? (춤출래요?)", b: "Do you like to dance? (춤추는 거 좋아해요?)" },
        { a: "대답: I'd love to. / Sorry, I can't.", b: "대답: Yes, I do. / Not really." },
        { a: "지금·특정한 때의 제안", b: "평소의 습관·취향" },
      ],
      summary: "초대와 제안은 Would you like to, 평소 좋아하는지 물을 때는 Do you like to입니다.",
    },
  },
  {
    id: "present-continuous-future",
    level: "A2",
    title: "Present continuous for future arrangements",
    titleKo: "미래 약속을 말하는 현재진행형",
    concept:
      "현재진행형(am / is / are + -ing)은 '지금 하고 있는 일'뿐 아니라 이미 정해 둔 가까운 미래의 약속과 일정도 나타냅니다: I'm meeting Jisu on Saturday.(토요일에 지수 만나기로 했어) 날짜, 시간, 상대가 정해져 있고 달력에 적어 둘 수 있는 일이라면 현재진행형이 가장 자연스럽습니다. 그래서 초대를 거절할 때 이유를 말하는 데 아주 유용합니다: Sorry, I can't. I'm having dinner with my parents on Friday. 미래를 말하지만 형태는 현재진행형이라는 점이 핵심입니다.",
    structure: {
      formulas: [
        "주어 + am / is / are + 동사-ing + 미래 시간 (We're flying to Jeju next Friday.)",
        "What are you doing + 미래 시간? (What are you doing this weekend?)",
        "Are you doing anything + 미래 시간? (Are you doing anything tonight?)",
        "부정: I'm not working tomorrow.",
      ],
      parts: [
        { label: "am / is / are + -ing", ko: "현재진행형 형태" },
        { label: "미래 시간 표현", ko: "tonight, tomorrow, on Saturday, next week" },
        { label: "정해진 약속", ko: "상대·시간·장소가 정해진 일" },
        { label: "be going to", ko: "계획·의도 (아직 예약 전)" },
      ],
      wordOrder: "미래 시간 표현을 꼭 함께 쓰거나 문맥으로 미래임을 알 수 있어야 합니다. 시간 표현이 없으면 '지금 하고 있다'로 들립니다: I'm meeting Tom.(지금 만나는 중?) → I'm meeting Tom tomorrow.(내일 만나기로 했어)",
    },
    explanation: [
      {
        heading: "달력에 적힌 약속",
        body:
          "현재진행형으로 미래를 말할 때는 '이미 준비가 끝난 약속'이라는 느낌이 있습니다. 'I'm seeing the dentist at 3 tomorrow.'는 치과 예약이 이미 되어 있다는 뜻이고, 'We're having a party on Saturday.'는 파티 날짜가 정해졌고 사람들도 초대했다는 뜻입니다. 이런 약속은 다이어리나 휴대폰 달력에 적어 둘 수 있는 일들입니다. 반대로 '언젠가 하고 싶은 일'이나 '아직 정하지 않은 계획'에는 쓰지 않습니다. 'I'm visiting Paris one day.'보다 'I want to visit Paris one day.'가 자연스럽습니다.",
      },
      {
        heading: "주말 계획 묻고 답하기",
        body:
          "친구의 주말 계획을 물을 때는 'What are you doing this weekend?'가 가장 자연스러운 질문입니다. 'What do you do this weekend?'는 틀린 질문이 되고, 'What will you do this weekend?'는 조금 어색하게 들립니다. 대답도 현재진행형으로 합니다: 'I'm going to a concert on Saturday, and I'm visiting my grandma on Sunday.' 상대를 초대하기 전에 'Are you doing anything on Friday night?'(금요일 밤에 뭐 해?)라고 먼저 물어보면 상대가 편하게 대답할 수 있어서 좋은 대화 순서가 됩니다.",
      },
      {
        heading: "be going to와의 차이",
        body:
          "be going to도 미래 계획을 말하지만 '마음먹은 의도'에 초점이 있습니다: 'I'm going to buy a new phone.'(새 폰을 살 생각이야) 현재진행형은 '다른 사람과 정해 둔 약속·일정'에 초점이 있습니다: 'I'm meeting Mina at 6.'(6시에 미나랑 만나기로 했어) 많은 경우 둘 다 가능하고 뜻도 비슷하지만, 시간과 상대가 확정된 약속이라면 현재진행형이 더 자연스럽습니다. will은 말하는 순간 정한 일에 씁니다: 'OK, I'll come!'(좋아, 갈게!)",
      },
      {
        heading: "거절할 때의 이유로 쓰기",
        body:
          "초대를 거절할 때 현재진행형으로 이유를 말하면 '이미 다른 약속이 잡혀 있어서 어쩔 수 없다'는 느낌이 전해져 상대가 덜 서운합니다. 'I'd love to, but I'm working late on Thursday.', 'Sorry, I can't. We're visiting my in-laws that weekend.', 'I'm afraid I'm flying to Busan on Friday morning.' 'I don't want to'처럼 의지를 말하는 것보다 훨씬 부드럽습니다. 거절 이유를 말한 뒤 'How about next week?'처럼 다른 날을 제안하면 더욱 좋습니다.",
      },
    ],
    examples: [
      { en: "I'm meeting my friends at 7 tonight.", ko: "오늘 밤 7시에 친구들 만나기로 했어.", note: "정해진 약속." },
      { en: "What are you doing this weekend?", ko: "이번 주말에 뭐 해?", note: "주말 계획 질문." },
      { en: "We're having a barbecue on Sunday.", ko: "일요일에 바비큐 파티를 해.", note: "준비된 행사." },
      { en: "Are you doing anything on Friday night?", ko: "금요일 밤에 뭐 할 거 있어?", note: "초대 전 확인." },
      { en: "Sorry, I can't. I'm working late on Thursday.", ko: "미안, 안 돼. 목요일에 야근해.", note: "거절 이유." },
      { en: "She isn't coming to the wedding.", ko: "그녀는 결혼식에 안 온대.", note: "부정." },
    ],
    mistakes: [
      { wrong: "What do you do this weekend?", right: "What are you doing this weekend?", why: "주말 계획은 현재진행형으로 묻습니다." },
      { wrong: "I meet my friends tomorrow.", right: "I'm meeting my friends tomorrow.", why: "정해진 미래 약속은 현재진행형이 자연스럽습니다." },
      { wrong: "I'm meeting him.", right: "I'm meeting him on Saturday.", why: "미래 시간 표현이 없으면 '지금'으로 들립니다." },
    ],
    comparison: {
      title: "현재진행형 (약속) vs be going to (의도)",
      headers: ["현재진행형 (정해진 약속)", "be going to (마음먹은 계획)"],
      rows: [
        { a: "I'm meeting Jisu at 6.", b: "I'm going to call Jisu later." },
        { a: "We're flying to Jeju on Friday. (표 예약함)", b: "We're going to visit Jeju this summer. (계획 중)" },
        { a: "상대·시간·장소가 확정", b: "의도·결심이 중심" },
      ],
      summary: "달력에 적힌 약속은 현재진행형, 하려고 마음먹은 계획은 be going to가 자연스럽습니다.",
    },
  },
  {
    id: "story-sequencers",
    level: "A2",
    title: "Sequencers in stories",
    titleKo: "이야기의 순서 표현 (first, then, after that, in the end)",
    concept:
      "과거의 이야기를 들려줄 때는 사건이 일어난 순서를 분명히 보여 주는 표현이 필요합니다. 이야기의 시작은 First, / At first, / One day,로, 중간은 Then / Next / After that / Later로, 끝은 Finally, / In the end, / Eventually,로 이어 갑니다: One day, I lost my wallet. Then I went to the police station. In the end, a kind woman found it. 이런 표현은 길 안내의 First, Then과 비슷하지만, 이야기에서는 모두 과거시제와 함께 쓰이고, 결말을 말하는 In the end와 Eventually처럼 이야기에만 어울리는 표현이 있습니다.",
    structure: {
      formulas: [
        "시작: One day, / Last summer, / First, + 과거시제",
        "중간: Then / Next / After that, / Later, / Suddenly,",
        "끝: Finally, / In the end, / Eventually, + 과거시제",
        "After + 명사/시간: After lunch, … / Two hours later, …",
      ],
      parts: [
        { label: "One day / Once", ko: "이야기의 시작" },
        { label: "Then / After that", ko: "다음 사건" },
        { label: "Suddenly", ko: "예상 밖의 사건" },
        { label: "In the end / Eventually", ko: "결국, 마침내 (결말)" },
      ],
      wordOrder: "순서 표현은 보통 문장 맨 앞에 두고, Then을 제외한 대부분은 뒤에 쉼표를 찍습니다: After that, we went home. / Then we went home. Later와 Eventually는 문장 끝에도 올 수 있습니다: I understood later.",
    },
    explanation: [
      {
        heading: "이야기를 시작하는 표현",
        body:
          "영어 이야기는 흔히 시간 배경으로 시작합니다. 'One day, …'(어느 날), 'Last summer, …'(지난여름), 'When I was ten, …'(열 살 때), 'A few years ago, …'(몇 년 전에)처럼 시작하면 듣는 사람이 곧바로 이야기의 시간 속으로 들어갑니다. 동화에서는 'Once upon a time, …'(옛날 옛적에)을 씁니다. 그다음 문장에서 과거진행형으로 배경을 깔면 더 생생합니다: 'One day, I was walking home from school. It was raining.' 'First,'는 단계가 여러 개인 이야기의 첫 행동에 씁니다.",
      },
      {
        heading: "Then, After that, Later: 사건 잇기",
        body:
          "Then과 After that은 '그다음에'라는 뜻으로 사건을 차례대로 이어 줍니다. 같은 표현만 반복하면 단조로우니 섞어서 쓰세요: 'Then we took a taxi. After that, we had dinner. Later, we watched a movie.' Later는 '나중에, 시간이 좀 지나서', Two hours later는 '두 시간 후에'입니다. 놀라운 사건 앞에는 Suddenly를 씁니다. 한국어 화자는 '그리고'를 and then으로 매번 옮기는 경향이 있는데, 문장마다 and then을 붙이기보다 문장을 끊고 다양한 순서 표현을 쓰는 편이 읽기 좋습니다.",
      },
      {
        heading: "In the end, Finally, Eventually: 결말",
        body:
          "세 표현 모두 '마지막에'로 번역되지만 느낌이 조금씩 다릅니다. Finally는 목록의 마지막 단계나 '드디어'(기다리던 일이 일어남)를 뜻합니다: 'Finally, the bus came!' In the end는 여러 일이 있은 뒤의 '결국'이라는 결과를 말합니다: 'In the end, we stayed at home.' Eventually는 '오랜 시간이나 어려움 끝에 마침내'라는 뜻입니다: 'Eventually, she found a job.' 이야기의 마지막 문장에 In the end를 쓰면 '그래서 결국 어떻게 됐는지'를 깔끔하게 정리할 수 있습니다.",
      },
      {
        heading: "at the end와 in the end 구별",
        body:
          "in the end는 '결국'이라는 뜻의 결말 표현이고, at the end of …는 '~의 끝에(시간·장소)'라는 뜻입니다. 'At the end of the movie, everyone cried.'(영화가 끝날 때 모두 울었다)는 시점, 'In the end, we didn't go.'(결국 우리는 가지 않았다)는 결과입니다. at the end는 거의 항상 뒤에 of + 명사가 옵니다: at the end of the day, at the end of the street. 이 둘을 바꿔 쓰는 실수가 아주 흔하니, 이야기의 결론에는 In the end를 쓰세요.",
      },
    ],
    examples: [
      { en: "One day, I found a small cat in the park.", ko: "어느 날, 공원에서 작은 고양이를 발견했다.", note: "시작." },
      { en: "Then I took it to the vet.", ko: "그다음 동물병원에 데려갔다.", note: "다음 사건 (쉼표 없음)." },
      { en: "After that, I put up posters in my neighborhood.", ko: "그 후에 동네에 전단을 붙였다.", note: "After that + 쉼표." },
      { en: "Two days later, a girl called me.", ko: "이틀 후에 한 여자아이가 전화했다.", note: "시간 + later." },
      { en: "In the end, the cat went home to its family.", ko: "결국 고양이는 가족에게 돌아갔다.", note: "결말." },
      { en: "We waited for hours. Eventually, the rain stopped.", ko: "몇 시간을 기다렸다. 마침내 비가 그쳤다.", note: "긴 기다림 끝에." },
    ],
    mistakes: [
      { wrong: "At the end, we went home.", right: "In the end, we went home.", why: "'결국'은 in the end, at the end는 뒤에 of + 명사." },
      { wrong: "After, we had dinner.", right: "After that, we had dinner.", why: "after 혼자로는 '그 후에'가 되지 않습니다. After that / Afterwards." },
      { wrong: "Then, then, then …", right: "Then … After that, … Later, …", why: "같은 표현을 반복하지 말고 섞어 씁니다." },
    ],
    comparison: {
      title: "Finally vs In the end vs Eventually",
      headers: ["표현", "느낌"],
      rows: [
        { a: "Finally, the bus came!", b: "드디어 (기다리던 일)" },
        { a: "In the end, we took a taxi.", b: "결국 (여러 일 끝의 결과)" },
        { a: "Eventually, he passed the test.", b: "마침내 (오랜 시간·노력 끝에)" },
      ],
      summary: "이야기의 결론에는 In the end, 기다리던 순간에는 Finally, 오랜 노력 끝에는 Eventually가 잘 어울립니다.",
    },
  },
  {
    id: "time-clauses-past",
    level: "A2",
    title: "before, after, when + clause",
    titleKo: "before / after / when + 절 (과거 이야기)",
    concept:
      "before, after, when 뒤에 '주어 + 동사'로 된 절을 붙이면 두 사건의 시간 관계를 한 문장으로 말할 수 있습니다. After I finished work, I went to the gym.(일을 끝낸 후에 헬스장에 갔다) Before she left, she turned off the lights.(떠나기 전에 그녀는 불을 껐다) When I opened the door, the dog ran out.(내가 문을 열자 개가 뛰어나갔다) 이야기를 짧은 문장으로만 나열하는 것보다 이렇게 연결하면 훨씬 자연스럽고 수준 높은 영어가 됩니다.",
    structure: {
      formulas: [
        "After + 주어 + 과거형, 주어 + 과거형 (After we ate, we went for a walk.)",
        "Before + 주어 + 과거형, 주어 + 과거형 (Before I went to bed, I brushed my teeth.)",
        "When + 주어 + 과거형, 주어 + 과거형 (When the movie ended, we left.)",
        "before / after + -ing (Before leaving, she said goodbye.)",
      ],
      parts: [
        { label: "before", ko: "~하기 전에 (뒤의 일이 먼저)" },
        { label: "after", ko: "~한 후에 (뒤의 일이 나중)" },
        { label: "when", ko: "~했을 때 / ~하자 (거의 동시 또는 바로 다음)" },
        { label: "쉼표", ko: "시간 절이 앞에 오면 쉼표" },
      ],
      wordOrder: "시간 절은 문장 앞이나 뒤 어디에나 올 수 있습니다. 앞에 오면 쉼표를 찍습니다: After I graduated, I moved to Seoul. / I moved to Seoul after I graduated. 뜻은 같습니다.",
    },
    explanation: [
      {
        heading: "어느 사건이 먼저인지",
        body:
          "before와 after는 어느 쪽이 먼저 일어났는지 정확히 알려 줍니다. 'After I had breakfast, I left home.'에서는 아침 식사가 먼저, 집을 나선 것이 나중입니다. 'Before I left home, I had breakfast.'도 같은 순서를 반대 방향에서 말한 것입니다. 즉 after 뒤의 사건이 먼저, before 뒤의 사건이 나중입니다. 한국어 '~한 후에', '~하기 전에'와 같은 논리라서 이해는 쉽지만, 영어에서는 접속사가 절의 맨 앞에 온다는 점(After I ate ✓ / I ate after ✗)에 주의하세요.",
      },
      {
        heading: "when + 과거형: '~하자, ~했을 때'",
        body:
          "when + 과거형, 과거형은 두 사건이 거의 동시에 또는 바로 이어서 일어났음을 말합니다. 'When I saw the price, I was shocked.'(가격을 보자 깜짝 놀랐다), 'When the teacher came in, everyone stopped talking.'(선생님이 들어오자 모두 말을 멈췄다). 앞에서 배운 '과거진행형 + when + 과거형'(I was cooking when the phone rang)과 구별하세요. 그 구조는 긴 배경 속에 사건이 끼어든 것이고, 여기서는 사건 두 개가 차례로 일어난 것입니다.",
      },
      {
        heading: "시간 절에는 will을 쓰지 않는다",
        body:
          "과거 이야기에서는 두 절 모두 과거형을 쓰면 되어서 어렵지 않습니다. 다만 같은 접속사를 미래에 쓸 때는 시간 절 안에 will을 쓰지 않고 현재형을 씁니다: 'After I finish this, I'll call you.'(After I will finish ✗) 'Before you go, close the window.' 이 규칙은 길 안내 단원에서 배운 when, until과 같습니다. 이야기와 계획 모두에서 이 패턴을 쓰게 되니, '시간 접속사 뒤에는 will 금지'를 꼭 기억해 두세요.",
      },
      {
        heading: "before / after + -ing로 짧게",
        body:
          "두 절의 주어가 같으면 before나 after 뒤에 -ing를 써서 문장을 짧게 만들 수 있습니다. 'Before I went to bed, I set an alarm.' → 'Before going to bed, I set an alarm.' 'After she finished university, she traveled for a year.' → 'After finishing university, she traveled for a year.' 이 형태는 글에서 특히 자주 쓰여 문장을 세련되게 만듭니다. 주어가 다르면 줄일 수 없으니 주의하세요: 'After my mom left, I cleaned the kitchen.'(After leaving ✗ — 떠난 사람과 청소한 사람이 다름)",
      },
    ],
    examples: [
      { en: "After I finished my homework, I played games.", ko: "숙제를 끝낸 후에 게임을 했다.", note: "after + 절." },
      { en: "Before the class started, I bought a coffee.", ko: "수업이 시작하기 전에 커피를 샀다.", note: "before + 절." },
      { en: "When I heard the news, I called my mom.", ko: "그 소식을 듣자 엄마에게 전화했다.", note: "when + 과거형." },
      { en: "We went home after the concert ended.", ko: "콘서트가 끝난 후 우리는 집에 갔다.", note: "절이 뒤에 오면 쉼표 없음." },
      { en: "Before leaving, he locked the door.", ko: "떠나기 전에 그는 문을 잠갔다.", note: "before + -ing." },
      { en: "After I finish this report, I'll take a break.", ko: "이 보고서를 끝내면 쉴 거야.", note: "미래에도 시간 절은 현재형." },
    ],
    mistakes: [
      { wrong: "After I will finish, I'll call you.", right: "After I finish, I'll call you.", why: "시간 절 안에는 will을 쓰지 않습니다." },
      { wrong: "Before go to bed, I read a book.", right: "Before going to bed, I read a book.", why: "before 뒤에는 절이나 -ing가 옵니다." },
      { wrong: "After my sister left, cleaned the room.", right: "After my sister left, I cleaned the room.", why: "주절에도 주어가 필요합니다." },
    ],
    comparison: {
      title: "when + 과거형 vs 과거진행형 + when",
      headers: ["When + 과거형, 과거형", "과거진행형 + when + 과거형"],
      rows: [
        { a: "When I opened the door, the cat ran out.", b: "I was opening the door when the phone rang." },
        { a: "사건 → 바로 다음 사건", b: "긴 배경 속에 사건이 끼어듦" },
        { a: "~하자 (차례로)", b: "~하고 있는데 (도중에)" },
      ],
      summary: "두 사건이 차례로 일어나면 둘 다 과거형, 진행 중인 일 도중에 끼어들면 과거진행형 + when입니다.",
    },
  },
  {
    id: "pp-ever-never",
    level: "A2",
    title: "Present perfect: ever and never",
    titleKo: "현재완료로 경험 말하기 (ever / never)",
    concept:
      "'~해 본 적 있어?'처럼 살면서 한 번이라도 경험했는지를 물을 때 영어는 현재완료(have / has + 과거분사)를 씁니다: Have you ever eaten sannakji?(산낙지 먹어 본 적 있어?) 여기서 ever는 '지금까지 살면서 한 번이라도'라는 뜻입니다. 대답은 Yes, I have. / No, I haven't.이고, '한 번도 ~한 적 없다'는 never를 씁니다: I've never been to Japan. 언제 했는지는 중요하지 않고, 지금까지의 인생 전체에서 그런 경험이 있는지가 핵심입니다.",
    structure: {
      formulas: [
        "Have / Has + 주어 + ever + 과거분사? (Have you ever tried surfing?)",
        "Yes, I have. / No, I haven't. (짧은 대답)",
        "주어 + have / has + never + 과거분사 (I've never seen snow.)",
        "주어 + have / has + 과거분사 + 횟수 (She's been to Jeju three times.)",
      ],
      parts: [
        { label: "have / has", ko: "I/you/we/they는 have, he/she/it은 has" },
        { label: "ever", ko: "의문문: 지금까지 한 번이라도" },
        { label: "never", ko: "평서문: 한 번도 ~ 않다 (not과 함께 쓰지 않음)" },
        { label: "과거분사", ko: "eaten, seen, been, done, tried …" },
      ],
      wordOrder: "ever와 never는 have / has와 과거분사 사이에 둡니다: Have you ever been …? / I have never been … 축약형: I've, you've, she's, he's, we've, they've, haven't, hasn't.",
    },
    explanation: [
      {
        heading: "인생 경험은 현재완료",
        body:
          "'유럽에 가 본 적 있어요?'를 영어로 'Did you go to Europe?'라고 하면 '(특정한 그때) 유럽에 갔어요?'라는 뜻이 되어 상대가 '언제 말이에요?'라고 되물을 수 있습니다. 인생 전체에서의 경험을 물을 때는 현재완료를 써서 'Have you ever been to Europe?'이라고 합니다. 현재완료는 '과거의 일이 지금의 나에게 경험으로 남아 있다'는 관점입니다. 그래서 자기소개나 취미 대화에서 'I've been to ten countries.', 'I've tried bungee jumping once.'처럼 아주 자주 씁니다.",
      },
      {
        heading: "ever와 never",
        body:
          "ever는 주로 의문문에서 '한 번이라도'라는 뜻으로 씁니다: 'Have you ever met a famous person?' 평서문에서 '한 번도 없다'라고 할 때는 never를 씁니다: 'I've never met a famous person.' never 자체가 부정이므로 not과 함께 쓰지 않습니다(I haven't never ✗). 반대로 'I haven't ever …'는 가능하지만 never가 더 자연스럽습니다. 짧은 대답에서는 과거분사를 반복하지 않고 'Yes, I have.', 'No, I haven't.', 'No, never.'라고 합니다. 'Yes, I have ever.'처럼 ever를 붙이지 않습니다.",
      },
      {
        heading: "have와 has, 그리고 축약",
        body:
          "주어가 he, she, it, 또는 단수 명사이면 has를 씁니다: 'Has your brother ever lived abroad?', 'My mom has never driven a car.' 말할 때는 거의 항상 축약형을 씁니다: I've, you've, we've, they've, she's, he's. 주의할 점은 she's가 she is의 축약일 수도, she has의 축약일 수도 있다는 것입니다. 뒤에 과거분사(been, seen)가 오면 has, -ing나 형용사가 오면 is입니다: 'She's been to London.'(has) / 'She's going to London.'(is)",
      },
      {
        heading: "횟수 말하기",
        body:
          "경험한 횟수는 once(한 번), twice(두 번), three times(세 번), many times(여러 번)로 말하고 문장 끝에 둡니다: 'I've been to Busan twice.', 'He's seen that movie five times!' 질문은 'How many times have you been to Jeju?'입니다. 횟수 표현은 현재완료와 아주 잘 어울리지만, 특정 과거 시점(last year, in 2019)은 현재완료와 함께 쓸 수 없다는 점을 꼭 기억하세요. 'I've been to Jeju last year.'는 틀린 문장입니다. 그 규칙은 다음 레슨에서 자세히 다룹니다.",
      },
    ],
    examples: [
      { en: "Have you ever been to Japan?", ko: "일본에 가 본 적 있어?", note: "경험 질문." },
      { en: "Yes, I have. I've been there twice.", ko: "응, 있어. 두 번 가 봤어.", note: "짧은 대답 + 횟수." },
      { en: "I've never eaten durian.", ko: "두리안을 한 번도 안 먹어 봤어.", note: "never." },
      { en: "Has your sister ever lived alone?", ko: "언니는 혼자 살아 본 적 있어?", note: "3인칭 has." },
      { en: "She's never seen the sea.", ko: "그녀는 바다를 본 적이 없다.", note: "she's = she has." },
      { en: "We've tried Indian food many times.", ko: "우리는 인도 음식을 여러 번 먹어 봤다.", note: "many times." },
    ],
    mistakes: [
      { wrong: "Did you ever go to Europe?", right: "Have you ever been to Europe?", why: "인생 경험은 현재완료로 묻습니다." },
      { wrong: "I haven't never tried it.", right: "I've never tried it.", why: "never는 이미 부정이라 not과 함께 쓰지 않습니다." },
      { wrong: "Have you ever eat sushi?", right: "Have you ever eaten sushi?", why: "have 뒤에는 과거분사(eaten)가 옵니다." },
      { wrong: "She have been to Paris.", right: "She has been to Paris.", why: "3인칭 단수에는 has입니다." },
    ],
    comparison: {
      title: "Have you ever …? vs Did you …?",
      headers: ["Have you ever …? (인생 경험)", "Did you …? (특정 과거)"],
      rows: [
        { a: "Have you ever been to Jeju?", b: "Did you go to Jeju last summer?" },
        { a: "Yes, I have. / No, I haven't.", b: "Yes, I did. / No, I didn't." },
        { a: "언제인지 중요하지 않음", b: "특정한 때를 묻거나 말함" },
      ],
      summary: "살면서 한 번이라도 해 봤는지는 현재완료, 특정한 과거 시점의 일은 과거시제입니다.",
    },
  },
  {
    id: "experience-vs-past",
    level: "A2",
    title: "Present perfect vs past simple (experiences)",
    titleKo: "경험의 현재완료 vs 구체적인 과거시제",
    concept:
      "경험에 대한 대화는 보통 두 단계로 진행됩니다. 먼저 현재완료로 '해 본 적이 있는지'를 묻고 답한 뒤, 이야기가 구체적인 과거로 넘어가면 과거시제로 바꿉니다. A: Have you ever been to Japan? B: Yes, I have. A: When did you go? B: I went there in 2022. It was amazing. 첫 대답까지는 '경험 유무'라서 현재완료, When / Where / Who with / How was it처럼 구체적인 내용을 묻는 순간부터는 특정 과거의 일이라서 과거시제입니다. 이 전환이 자연스러운 영어 대화의 핵심입니다.",
    structure: {
      formulas: [
        "경험 유무: Have you ever + 과거분사? → Yes, I have.",
        "구체적 내용: When / Where / How did you …? → I + 과거형 …",
        "특정 시간 표현(yesterday, last year, in 2020, ago) → 과거시제만",
        "횟수·경험(ever, never, once, twice) → 현재완료",
      ],
      parts: [
        { label: "현재완료", ko: "언제인지 말하지 않는 경험" },
        { label: "과거시제", ko: "언제·어디서·어땠는지 구체적인 사건" },
        { label: "시간 표현", ko: "시제를 고르는 결정적 힌트" },
        { label: "It was …", ko: "경험의 감상은 과거시제" },
      ],
      wordOrder: "특정 과거 시간 표현은 현재완료와 함께 쓸 수 없습니다: I've been there last year ✗ → I went there last year ✓. 반대로 ever / never는 과거시제보다 현재완료와 어울립니다.",
    },
    explanation: [
      {
        heading: "대화의 흐름: 현재완료 → 과거시제",
        body:
          "영어 원어민의 경험 대화를 들어 보면 거의 항상 같은 흐름이 나옵니다. 'Have you ever tried skydiving?' 'Yes, I have!' 'Really? When did you do it?' 'I did it in Australia two years ago. I was so scared, but it was amazing.' 첫 질문과 대답은 인생 경험이라서 현재완료, 그 뒤의 When did you …?부터는 '호주에서, 2년 전에'라는 특정한 사건이 되므로 과거시제입니다. 한 번 과거시제로 넘어가면 그 경험에 관한 이야기는 계속 과거시제로 이어집니다.",
      },
      {
        heading: "시간 표현이 시제를 정한다",
        body:
          "yesterday, last week, in 2019, two years ago, when I was a child처럼 '언제'인지 분명한 시간 표현은 과거시제와만 쓸 수 있습니다. 'I have visited Gyeongju last year.'는 틀린 문장이고 'I visited Gyeongju last year.'가 맞습니다. 한국어 화자는 '가 봤다'라는 한국어 때문에 현재완료를 쓰고 싶어지지만, 영어에서는 시간 표현이 붙는 순간 과거시제가 됩니다. 반대로 시간 표현 없이 '경험이 있다'는 사실만 말할 때는 현재완료를 씁니다: 'I've visited Gyeongju.'",
      },
      {
        heading: "감상과 세부 내용도 과거시제",
        body:
          "경험이 어땠는지 말할 때도 그 경험은 과거의 특정 사건이므로 과거시제를 씁니다: 'It was delicious.', 'The people were very kind.', 'I didn't like the food.' 'How was it?'(어땠어?)라는 질문 자체가 과거시제입니다. 그래서 경험 대화에서 현재완료는 보통 첫 한두 문장에만 나오고, 나머지는 과거시제로 채워집니다. 글로 쓸 때도 'I've been to Vietnam. I went there with my family in 2023. We ate pho every day.'처럼 흐름을 만들면 자연스럽습니다.",
      },
      {
        heading: "자주 하는 실수 바로잡기",
        body:
          "첫째, 경험 질문에 과거시제로 대답하는 실수: 'Have you ever been to China?' 'Yes, I went.'보다 'Yes, I have. I went there in 2018.'이 자연스럽습니다. 둘째, ago와 현재완료를 함께 쓰는 실수: 'I've seen him two days ago ✗' → 'I saw him two days ago.' 셋째, When으로 시작하는 질문에 현재완료를 쓰는 실수: 'When have you been there? ✗' → 'When did you go there?' When은 특정 시점을 묻기 때문에 항상 과거시제와 함께 씁니다.",
      },
    ],
    examples: [
      { en: "Have you ever been to Vietnam? Yes, I went there last spring.", ko: "베트남 가 봤어? 응, 작년 봄에 갔어.", note: "현재완료 → 과거." },
      { en: "When did you go?", ko: "언제 갔어?", note: "When은 과거시제." },
      { en: "I've tried surfing. I tried it in Yangyang in 2022.", ko: "서핑 해 봤어. 2022년에 양양에서 했어.", note: "경험 → 구체적 사건." },
      { en: "How was it? It was hard, but fun.", ko: "어땠어? 어려웠지만 재밌었어.", note: "감상은 과거." },
      { en: "I saw that movie two weeks ago.", ko: "그 영화 2주 전에 봤어.", note: "ago = 과거시제." },
      { en: "She's never been on a plane.", ko: "그녀는 비행기를 타 본 적이 없다.", note: "never = 현재완료." },
    ],
    mistakes: [
      { wrong: "I have been to Jeju last year.", right: "I went to Jeju last year.", why: "last year 같은 특정 시간은 과거시제입니다." },
      { wrong: "When have you visited London?", right: "When did you visit London?", why: "When 질문은 과거시제입니다." },
      { wrong: "I've met her three days ago.", right: "I met her three days ago.", why: "ago는 현재완료와 쓰지 않습니다." },
    ],
    comparison: {
      title: "현재완료 vs 과거시제",
      headers: ["현재완료 (경험 유무)", "과거시제 (구체적 사건)"],
      rows: [
        { a: "I've been to Paris.", b: "I went to Paris in 2021." },
        { a: "Have you ever …?", b: "When / Where / How did you …?" },
        { a: "ever, never, once, twice", b: "yesterday, last …, ago, in 2020" },
      ],
      summary: "경험이 있는지는 현재완료로 말하고, 언제·어디서·어땠는지 구체적으로 말할 때는 과거시제로 바꿉니다.",
    },
  },
  {
    id: "been-gone",
    level: "A2",
    title: "been vs gone",
    titleKo: "been과 gone의 차이",
    concept:
      "go의 과거분사는 gone이지만, 경험을 말할 때는 been을 씁니다. He has been to Paris.는 '파리에 가 본 적이 있다(그리고 지금은 돌아왔다)'는 뜻이고, He has gone to Paris.는 '파리에 갔다(그래서 지금 여기 없다)'는 뜻입니다. been은 '갔다가 돌아온 왕복', gone은 '가서 아직 거기 있는 편도'라고 생각하면 쉽습니다. 친구를 찾는 사람에게 'She's gone to the bank.'라고 하면 '은행 가서 지금 없어'라는 뜻이 됩니다.",
    structure: {
      formulas: [
        "have / has been to + 장소 (가 본 적 있다, 다녀왔다)",
        "have / has gone to + 장소 (가 버렸다, 지금 거기 있다)",
        "Where have you been? (어디 갔다 왔어?)",
        "Where has he gone? (그는 어디 갔어? 지금 없음)",
      ],
      parts: [
        { label: "been to", ko: "왕복: 갔다가 돌아옴 / 경험" },
        { label: "gone to", ko: "편도: 가서 지금 없음" },
        { label: "I've gone ✗", ko: "말하는 나는 여기 있으므로 보통 쓰지 않음" },
        { label: "been + to", ko: "장소 앞에 to (been in은 머무름)" },
      ],
      wordOrder: "been / gone 뒤에는 to + 장소가 옵니다: She's been to Japan. home, there, here 앞에는 to를 쓰지 않습니다: He's gone home. / I've been there.",
    },
    explanation: [
      {
        heading: "왕복 been, 편도 gone",
        body:
          "'I've been to Japan three times.'는 일본에 세 번 다녀왔다는 경험입니다. 지금 나는 한국에 있습니다. 반면 'Minho has gone to Japan.'은 민호가 일본으로 떠났고 지금 일본에 있다는 뜻입니다. 그래서 민호를 찾는 사람에게 'He's gone to Japan. He's coming back next month.'라고 말할 수 있습니다. 같은 '갔다'라도 지금 돌아와 있으면 been, 아직 거기 있으면 gone입니다. 경험(ever, never, 횟수)과 함께 쓸 때는 거의 항상 been입니다.",
      },
      {
        heading: "왜 I've gone은 어색한가",
        body:
          "'I've gone to the store.'는 '나는 가게에 가서 지금 여기 없다'는 뜻인데, 말하고 있는 나는 여기 있으므로 논리적으로 어색합니다. 그래서 일상 대화에서 I've gone은 거의 쓰지 않습니다. 대신 메모나 문자에서는 가능합니다: 'Mom, I've gone to the gym. Back at 8.'(엄마, 헬스장 갔어요. 8시에 와요) 이때는 메모를 읽는 순간 내가 그곳에 없기 때문입니다. 대화에서는 'I'm going to the store.'(가는 중이야/갈 거야)나 'I went to the store.'를 씁니다.",
      },
      {
        heading: "Where have you been?",
        body:
          "오랜만에 만난 친구나 늦게 들어온 사람에게 'Where have you been?'이라고 하면 '어디 갔다 왔어? 어디 있었어?'라는 뜻입니다. 상대가 이미 돌아와 내 앞에 있으니 been입니다. 반대로 누군가가 사라져서 찾을 때는 'Where has she gone?'(그녀 어디 갔어?)이라고 합니다. 'I've been to the bank.'(은행 다녀왔어)는 방금 돌아왔다는 뜻으로도 쓰입니다. 일상에서 아주 자주 듣는 표현이니 상황과 함께 익혀 두세요.",
      },
      {
        heading: "to, in, home",
        body:
          "been과 gone 뒤의 장소 앞에는 보통 to를 씁니다: been to Busan, gone to work. 하지만 home, there, here, abroad 앞에는 to를 쓰지 않습니다: 'He's gone home.', 'Have you been there?', 'She's never been abroad.' 또 been in은 '~에 (계속) 있었다, 머물렀다'는 다른 뜻입니다: 'I've been in Seoul for five years.'(서울에서 5년째 살고 있다) 경험을 말할 때는 been to, 머문 기간을 말할 때는 been in이라고 구별하세요.",
      },
    ],
    examples: [
      { en: "I've been to Jeju twice.", ko: "제주에 두 번 가 봤어.", note: "경험 (왕복)." },
      { en: "Jisu isn't here. She's gone to the post office.", ko: "지수 여기 없어. 우체국 갔어.", note: "지금 없음 (편도)." },
      { en: "Where have you been? I called you three times!", ko: "어디 갔다 왔어? 세 번이나 전화했잖아!", note: "돌아온 사람에게." },
      { en: "Has he gone home already?", ko: "그 사람 벌써 집에 갔어?", note: "home 앞에 to 없음." },
      { en: "We've never been abroad.", ko: "우리는 해외에 가 본 적이 없다.", note: "abroad 앞에 to 없음." },
      { en: "Mom, I've gone to the library. Back at 6.", ko: "엄마, 도서관 갔어요. 6시에 와요.", note: "메모의 I've gone." },
    ],
    mistakes: [
      { wrong: "I've gone to London three times.", right: "I've been to London three times.", why: "경험(횟수)은 been입니다." },
      { wrong: "He's been to the bank. He'll be back soon.", right: "He's gone to the bank. He'll be back soon.", why: "아직 돌아오지 않았으면 gone입니다." },
      { wrong: "She's gone to home.", right: "She's gone home.", why: "home 앞에는 to를 쓰지 않습니다." },
    ],
    comparison: {
      title: "been vs gone",
      headers: ["been (갔다 왔음)", "gone (가서 없음)"],
      rows: [
        { a: "She's been to the gym. (지금 돌아옴)", b: "She's gone to the gym. (지금 헬스장에 있음)" },
        { a: "Where have you been?", b: "Where has he gone?" },
        { a: "경험: I've been to Japan.", b: "부재: He's gone to Japan." },
      ],
      summary: "돌아왔거나 경험을 말하면 been, 떠나서 아직 거기 있으면 gone입니다.",
    },
  },
  {
    id: "adverbs-of-manner",
    level: "A2",
    title: "Adverbs of manner",
    titleKo: "방법 부사 (어떻게 하는지)",
    concept:
      "방법 부사(adverb of manner)는 동작을 '어떻게' 하는지 설명합니다: She speaks quietly.(그녀는 조용히 말한다) He drives carefully.(그는 조심스럽게 운전한다) 대부분 형용사에 -ly를 붙여 만듭니다: quiet → quietly, careful → carefully, slow → slowly. 형용사가 사람이나 사물이 '어떤지'를 말한다면, 부사는 동작이 '어떻게' 이루어지는지를 말합니다. 한국어의 '-게, -히'(조용하게, 조심히)와 비슷한 역할입니다.",
    structure: {
      formulas: [
        "형용사 + -ly (slow → slowly, careful → carefully)",
        "-y로 끝나면 y → i + ly (easy → easily, happy → happily)",
        "-le로 끝나면 e → y (gentle → gently, terrible → terribly)",
        "동사 (+ 목적어) + 부사 (She sings beautifully. / He opened the door quietly.)",
      ],
      parts: [
        { label: "형용사", ko: "명사를 꾸밈: a careful driver" },
        { label: "부사", ko: "동사를 꾸밈: drive carefully" },
        { label: "-ly", ko: "대부분의 방법 부사 어미" },
        { label: "불규칙", ko: "good → well, fast → fast, hard → hard" },
      ],
      wordOrder: "방법 부사는 보통 동사 뒤, 목적어가 있으면 목적어 뒤에 둡니다: He speaks English fluently. (He speaks fluently English ✗) 동사와 목적어 사이에 넣지 않습니다.",
    },
    explanation: [
      {
        heading: "형용사는 명사, 부사는 동사",
        body:
          "같은 뜻이라도 꾸미는 대상에 따라 형태가 다릅니다. 'She is a careful driver.'에서 careful은 driver(명사)를 꾸미는 형용사입니다. 'She drives carefully.'에서 carefully는 drives(동사)를 꾸미는 부사입니다. 두 문장은 거의 같은 뜻이지만 구조가 다릅니다. 한국어 화자는 'She drives careful.'처럼 형용사를 동사 뒤에 그대로 쓰는 실수를 자주 합니다. 동사가 '어떻게' 이루어지는지 말할 때는 반드시 부사 형태를 쓰세요.",
      },
      {
        heading: "-ly 만드는 규칙",
        body:
          "대부분은 형용사 끝에 -ly만 붙이면 됩니다: quick → quickly, polite → politely, honest → honestly. 형용사가 -l로 끝나면 l이 두 개가 됩니다: careful → carefully, beautiful → beautifully. 자음 + y로 끝나면 y를 i로 바꿉니다: easy → easily, angry → angrily, happy → happily. -le로 끝나면 e를 y로 바꿉니다: gentle → gently, simple → simply. -ic로 끝나면 -ally를 붙입니다: automatic → automatically. 철자 실수가 많은 부분이니 쓰기 연습을 꼭 하세요.",
      },
      {
        heading: "부사의 위치",
        body:
          "방법 부사는 보통 동사 바로 뒤에 둡니다: 'He laughed loudly.' 동사 뒤에 목적어가 있으면 목적어 다음에 둡니다: 'She closed the door quietly.', 'He speaks Korean fluently.' 한국어 어순대로 'He fluently speaks Korean.'이나 'He speaks fluently Korean.'이라고 하면 어색하거나 틀립니다. 강조하거나 이야기에서 분위기를 만들 때는 문장 맨 앞에 둘 수도 있습니다: 'Slowly, the door opened.' 이 경우 뒤에 쉼표를 찍습니다.",
      },
      {
        heading: "-ly 없는 불규칙 부사",
        body:
          "몇몇 부사는 -ly를 붙이지 않습니다. good의 부사는 well입니다: 'She sings well.'(She sings good ✗) fast, hard, late, early는 형용사와 부사의 형태가 같습니다: 'He runs fast.', 'She works hard.', 'The train arrived late.' 여기에 -ly를 붙이면 전혀 다른 단어가 되거나 틀린 말이 됩니다: fastly(✗), hardly(거의 ~않다), lately(최근에). 이 불규칙 부사들은 마지막 레슨에서 자세히 다룹니다.",
      },
    ],
    examples: [
      { en: "Please speak slowly.", ko: "천천히 말해 주세요.", note: "동사 뒤 부사." },
      { en: "She closed the door quietly.", ko: "그녀는 문을 조용히 닫았다.", note: "목적어 뒤 부사." },
      { en: "He answered the question easily.", ko: "그는 그 질문에 쉽게 답했다.", note: "easy → easily." },
      { en: "The baby smiled happily.", ko: "아기가 행복하게 웃었다.", note: "happy → happily." },
      { en: "Hold the cup gently.", ko: "컵을 살살 잡아.", note: "gentle → gently." },
      { en: "Slowly, the sun went down.", ko: "천천히 해가 졌다.", note: "문장 앞 부사 + 쉼표." },
    ],
    mistakes: [
      { wrong: "She drives very careful.", right: "She drives very carefully.", why: "동사(drives)를 꾸미는 것은 부사입니다." },
      { wrong: "He speaks fluently English.", right: "He speaks English fluently.", why: "부사는 목적어 뒤에 둡니다." },
      { wrong: "She answered easyly.", right: "She answered easily.", why: "자음 + y는 y → i + ly." },
      { wrong: "Speak more quiet, please.", right: "Speak more quietly, please.", why: "동사를 꾸미므로 부사가 필요합니다." },
    ],
    comparison: {
      title: "형용사 vs 부사",
      headers: ["형용사 (명사를 꾸밈)", "부사 (동사를 꾸밈)"],
      rows: [
        { a: "He's a slow walker.", b: "He walks slowly." },
        { a: "She has a beautiful voice.", b: "She sings beautifully." },
        { a: "a polite answer", b: "answer politely" },
      ],
      summary: "누가·무엇이 어떤지는 형용사, 동작이 어떻게 이루어지는지는 부사입니다.",
    },
  },
  {
    id: "adjective-or-adverb",
    level: "A2",
    title: "Adjective or adverb?",
    titleKo: "형용사일까, 부사일까?",
    concept:
      "문장에서 형용사와 부사 중 무엇을 써야 할지 헷갈릴 때는 '무엇을 꾸미는지' 확인하면 됩니다. 명사를 꾸미거나 be동사 뒤에서 주어의 상태를 말하면 형용사: She is quiet. / a quiet room. 일반동사의 동작 방식을 말하면 부사: She talks quietly. 특히 까다로운 것은 look, feel, sound, smell, taste, seem 같은 '감각·상태 동사'입니다. 이 동사들 뒤에는 부사가 아니라 형용사가 옵니다: You look tired. / This sounds great. / I feel bad.",
    structure: {
      formulas: [
        "be + 형용사 (He is careful.)",
        "일반동사 + 부사 (He works carefully.)",
        "look / feel / sound / smell / taste / seem + 형용사 (It smells good.)",
        "부사 + 형용사 (really good, very quiet, extremely tired)",
      ],
      parts: [
        { label: "be동사 뒤", ko: "형용사 (상태)" },
        { label: "일반동사 뒤", ko: "부사 (방식)" },
        { label: "감각 동사 뒤", ko: "형용사 (look happy)" },
        { label: "형용사 앞", ko: "부사 (really, very, extremely)" },
      ],
      wordOrder: "부사는 형용사나 다른 부사 앞에서 정도를 나타내기도 합니다: She's incredibly kind. / He speaks really slowly. 이때 형용사 앞에 형용사를 쓰지 않습니다: real good ✗ → really good.",
    },
    explanation: [
      {
        heading: "be동사 뒤에는 형용사",
        body:
          "be동사(am, is, are, was, were)는 '~이다, ~하다'라는 상태를 연결하는 동사라서 뒤에 형용사가 옵니다: 'The test was easy.', 'My boss is very patient.', 'They were angry.' 여기에 부사를 쓰면 틀립니다: 'The test was easily.'(✗) 반대로 일반동사 뒤에서 방식을 말할 때는 부사입니다: 'I passed the test easily.' 같은 easy라는 의미가 문장 구조에 따라 easy와 easily로 나뉘는 것입니다. 문장의 동사가 be동사인지 일반동사인지 먼저 확인하는 습관을 들이세요.",
      },
      {
        heading: "look, feel, sound + 형용사",
        body:
          "look(~해 보이다), feel(~한 기분이다), sound(~하게 들리다), smell(~한 냄새가 나다), taste(~한 맛이 나다), seem(~인 것 같다)은 be동사처럼 주어의 상태를 말합니다. 그래서 뒤에 형용사가 옵니다: 'You look tired.', 'I feel sick.', 'That sounds fun!', 'This soup tastes delicious.' 한국어로 '피곤하게 보인다', '맛있게 난다'처럼 번역되어서 부사를 쓰고 싶어지지만 'You look tiredly.'(✗), 'It tastes deliciously.'(✗)는 틀립니다. 이 동사들은 꼭 따로 기억하세요.",
      },
      {
        heading: "같은 동사, 다른 뜻",
        body:
          "look은 '~해 보이다'일 때는 형용사와, '바라보다'라는 동작일 때는 부사와 씁니다. 'She looked angry.'(그녀는 화나 보였다 — 상태) vs 'She looked at me angrily.'(그녀는 나를 화난 듯이 쳐다봤다 — 동작의 방식) feel도 마찬가지입니다: 'I feel bad.'(기분이 안 좋다) vs 'He felt the wall carefully.'(그는 벽을 조심스럽게 더듬었다). 이렇게 동사가 상태를 말하는지 동작을 말하는지에 따라 뒤에 오는 말의 품사가 결정됩니다.",
      },
      {
        heading: "정도를 나타내는 부사",
        body:
          "really, very, so, extremely, quite, a bit 같은 부사는 형용사나 다른 부사 앞에서 정도를 조절합니다: 'She's really nice.', 'He drives extremely carefully.' 구어에서 'It's real good.'이라고 하는 원어민도 있지만, 표준 영어에서는 'really good'이 맞습니다. 또 'very'는 동사를 직접 꾸미지 않습니다: 'I very like it.'(✗) → 'I really like it.' / 'I like it very much.' 정도 부사와 방법 부사를 함께 쓰면 표현이 훨씬 풍부해집니다.",
      },
    ],
    examples: [
      { en: "The exam was easy. I passed it easily.", ko: "시험은 쉬웠다. 나는 쉽게 통과했다.", note: "be + 형용사 / 동사 + 부사." },
      { en: "You look tired. Are you OK?", ko: "피곤해 보여. 괜찮아?", note: "look + 형용사." },
      { en: "This pasta tastes amazing.", ko: "이 파스타 맛이 끝내줘.", note: "taste + 형용사." },
      { en: "She looked at me angrily.", ko: "그녀는 나를 화난 듯 쳐다봤다.", note: "look at = 동작 → 부사." },
      { en: "He's a really patient teacher.", ko: "그는 정말 인내심 있는 선생님이다.", note: "부사 + 형용사." },
      { en: "I really like your idea.", ko: "네 아이디어 정말 좋아.", note: "very like ✗." },
    ],
    mistakes: [
      { wrong: "You look sadly.", right: "You look sad.", why: "look(~해 보이다) 뒤에는 형용사입니다." },
      { wrong: "The food smells deliciously.", right: "The food smells delicious.", why: "smell 뒤에는 형용사입니다." },
      { wrong: "I very like K-pop.", right: "I really like K-pop.", why: "very는 동사를 직접 꾸미지 않습니다." },
      { wrong: "He was very quietly.", right: "He was very quiet.", why: "be동사 뒤에는 형용사입니다." },
    ],
    comparison: {
      title: "상태 vs 동작",
      headers: ["상태 (형용사)", "동작 (부사)"],
      rows: [
        { a: "She looks happy.", b: "She smiled happily." },
        { a: "The music sounds loud.", b: "He played the music loudly." },
        { a: "I feel nervous.", b: "I waited nervously." },
      ],
      summary: "be, look, feel, sound, smell, taste 뒤에서 상태를 말하면 형용사, 일반동사의 방식을 말하면 부사입니다.",
    },
  },
  {
    id: "good-well-hard-hardly",
    level: "A2",
    title: "good vs well, hard vs hardly",
    titleKo: "good과 well, hard와 hardly",
    concept:
      "몇몇 부사는 -ly 규칙을 따르지 않아 실수가 잦습니다. good(형용사)의 부사는 well입니다: She's a good singer. → She sings well. hard는 형용사와 부사가 같은 형태입니다: It's hard work. / He works hard. 여기에 -ly를 붙인 hardly는 '열심히'가 아니라 '거의 ~않다'라는 전혀 다른 뜻입니다: I hardly slept.(거의 못 잤다) fast, late, early도 형용사와 부사가 같고, lately는 '최근에'라는 다른 뜻입니다.",
    structure: {
      formulas: [
        "good (형용사) → well (부사): a good cook / cook well",
        "hard = hard: hard work / work hard",
        "hardly = 거의 ~않다: I can hardly hear you.",
        "fast = fast, late = late (lately = 최근에), early = early",
      ],
      parts: [
        { label: "well", ko: "good의 부사; 건강한(형용사)" },
        { label: "hard", ko: "열심히, 세게" },
        { label: "hardly", ko: "거의 ~않다 (부정의 뜻)" },
        { label: "fast / late", ko: "-ly를 붙이지 않음" },
      ],
      wordOrder: "hardly는 보통 동사 앞이나 can / could 뒤에 둡니다: I hardly know him. / I could hardly breathe. hardly 자체가 부정이므로 not과 함께 쓰지 않습니다.",
    },
    explanation: [
      {
        heading: "good과 well",
        body:
          "'그는 영어를 잘한다'를 'He speaks English good.'이라고 하는 실수가 아주 흔합니다. good은 형용사라서 명사를 꾸미거나 be동사 뒤에 옵니다: 'He's a good speaker.', 'His English is good.' 동작을 '잘' 한다고 할 때는 부사 well을 씁니다: 'He speaks English well.' 'You did well!'(잘했어!) 'Well done!'도 같은 well입니다. 단, 'I'm well.'처럼 be동사 뒤의 well은 '건강한'이라는 형용사입니다: 'How are you?' 'I'm well, thanks.'",
      },
      {
        heading: "hard와 hardly",
        body:
          "hard는 형용사(어려운, 딱딱한, 열심인)와 부사(열심히, 세게)의 형태가 같습니다: 'This is a hard question.', 'She studies hard.', 'It's raining hard.' 여기에 -ly를 붙인 hardly는 완전히 다른 단어로 '거의 ~않다'라는 부정의 뜻입니다: 'I hardly studied.'는 '열심히 공부했다'가 아니라 '거의 공부하지 않았다'입니다. 정반대의 뜻이 되므로 매우 조심해야 합니다. 'I could hardly hear the teacher.'(선생님 말이 거의 안 들렸다)처럼 can / could와 자주 씁니다.",
      },
      {
        heading: "fast, late, early",
        body:
          "fast는 형용사와 부사가 같습니다: 'a fast car', 'He drives fast.' fastly라는 단어는 없습니다. late도 같습니다: 'The bus was late.', 'I got up late.' lately는 '최근에'라는 뜻으로 현재완료와 자주 쓰입니다: 'Have you seen Mina lately?' early 역시 형용사·부사가 같습니다: 'an early flight', 'I woke up early.' 이 단어들에 습관적으로 -ly를 붙이지 않도록 주의하세요. 실수하기 쉬운 단어 목록을 따로 만들어 두면 좋습니다.",
      },
      {
        heading: "hardly와 부정어를 함께 쓰지 않기",
        body:
          "hardly는 이미 부정의 뜻을 갖고 있어서 not, never 같은 부정어와 함께 쓰지 않습니다: 'I can't hardly see.'(✗) → 'I can hardly see.' 또 hardly ever(거의 ~않다, 빈도), hardly any(거의 없는)라는 표현도 자주 씁니다: 'I hardly ever eat fast food.'(패스트푸드를 거의 안 먹는다), 'There's hardly any milk left.'(우유가 거의 안 남았다) 빈도부사 never와 sometimes 사이에 hardly ever를 놓으면 위치를 기억하기 쉽습니다.",
      },
    ],
    examples: [
      { en: "She's a good dancer. She dances well.", ko: "그녀는 춤을 잘 춘다.", note: "good → well." },
      { en: "You did really well on the test!", ko: "시험 정말 잘 봤구나!", note: "do well." },
      { en: "He works hard every day.", ko: "그는 매일 열심히 일한다.", note: "hard = 열심히." },
      { en: "I was so tired that I could hardly walk.", ko: "너무 피곤해서 거의 걸을 수가 없었다.", note: "hardly = 거의 ~않다." },
      { en: "I hardly ever drink coffee.", ko: "나는 커피를 거의 안 마신다.", note: "hardly ever = 빈도." },
      { en: "Have you been busy lately?", ko: "요즘 바빴어?", note: "lately = 최근에." },
    ],
    mistakes: [
      { wrong: "He speaks English very good.", right: "He speaks English very well.", why: "동작을 꾸미는 부사는 well입니다." },
      { wrong: "I studied hardly for the exam.", right: "I studied hard for the exam.", why: "hardly는 '거의 ~않다'입니다. 열심히는 hard." },
      { wrong: "She runs very fastly.", right: "She runs very fast.", why: "fast는 부사도 fast입니다." },
      { wrong: "I can't hardly hear you.", right: "I can hardly hear you.", why: "hardly는 not과 함께 쓰지 않습니다." },
    ],
    comparison: {
      title: "헷갈리는 짝",
      headers: ["단어", "뜻"],
      rows: [
        { a: "hard / hardly", b: "열심히·세게 / 거의 ~않다" },
        { a: "late / lately", b: "늦게 / 최근에" },
        { a: "good / well", b: "좋은(형용사) / 잘(부사)" },
      ],
      summary: "well, hard, fast, late는 -ly 없이 부사로 쓰고, hardly와 lately는 뜻이 완전히 다른 단어입니다.",
    },
  },
  {
    id: "object-pronouns",
    level: "A2",
    title: "Object pronouns: me, him, them",
    titleKo: "목적격 대명사 (me, him, her, them)",
    concept:
      "목적격 대명사는 동사나 전치사 뒤에서 '~를, ~에게'의 대상이 되는 대명사입니다. 주어 자리에는 I, he, she, we, they를 쓰지만, 동사나 전치사 뒤에는 me, him, her, us, them을 씁니다: I called him.(나는 그에게 전화했다) Send it to me.(그거 나한테 보내 줘) 한국어는 '나는, 나를, 나에게'처럼 조사만 바꾸지만, 영어는 단어 자체가 바뀝니다. you와 it은 주어와 목적어의 형태가 같아서 헷갈리지 않지만, I/me, he/him, she/her, we/us, they/them은 반드시 자리에 맞게 골라야 합니다. 이미 말한 사람이나 물건을 다시 이름으로 부르지 않고 짧게 가리킬 때 매우 자주 씁니다.",
    structure: {
      formulas: [
        "주어 + 동사 + 목적격 대명사 (She helped me.)",
        "동사 + 목적어 + 전치사 + 목적격 대명사 (Give it to her.)",
        "전치사 + 목적격 대명사 (with us, for them, about him)",
        "동사 + 사람(목적격) + 물건 (Show me the photo.)",
      ],
      parts: [
        { label: "I → me", ko: "나를, 나에게" },
        { label: "he → him / she → her", ko: "그를 / 그녀를" },
        { label: "we → us / they → them", ko: "우리를 / 그들을, 그것들을" },
        { label: "you → you / it → it", ko: "형태가 같음" },
      ],
      wordOrder: "목적격 대명사는 동사 바로 뒤나 전치사 바로 뒤에 옵니다. 'Me and my sister went …'처럼 주어 자리에 목적격을 쓰는 것은 구어에서 들리지만 시험과 글에서는 'My sister and I went …'가 맞습니다.",
    },
    explanation: [
      {
        heading: "주어 자리 vs 목적어 자리",
        body:
          "문장에서 '누가' 하는지를 말하는 자리는 주어, '누구를·누구에게' 하는지 말하는 자리는 목적어입니다. 'She called him.'에서 she는 전화를 건 사람(주어), him은 전화를 받은 사람(목적어)입니다. 자리를 바꾸면 형태도 바뀝니다: 'He called her.' 한국어 화자는 'She called he.'나 'He helped I.'처럼 주격을 목적어 자리에 그대로 쓰는 실수를 자주 합니다. 동사 바로 뒤에 사람이 오면 목적격인지 먼저 확인하세요.",
      },
      {
        heading: "전치사 뒤에도 목적격",
        body:
          "to, with, for, about, at, from 같은 전치사 뒤에는 항상 목적격을 씁니다: 'Come with us.', 'This message is for them.', 'I'm worried about him.' 'between you and I'는 원어민도 가끔 쓰지만 문법적으로는 'between you and me'가 맞습니다. 전치사 뒤에 사람 두 명이 오더라도 둘 다 목적격입니다: 'She sent a photo to him and me.'",
      },
      {
        heading: "it과 them으로 물건 가리키기",
        body:
          "목적격 대명사는 사람뿐 아니라 물건에도 씁니다. 물건 하나는 it, 여러 개는 them입니다: 'Where's my phone? I can't find it.', 'I bought new earphones, but I lost them.' 한국어에서는 목적어를 생략하는 경우가 많아서 'I can't find.'처럼 it을 빠뜨리는 실수가 흔합니다. 영어에서 find, like, use, buy 같은 동사는 대부분 목적어가 꼭 필요합니다. 앞에서 말한 물건이라도 it이나 them으로 반드시 받아 주세요.",
      },
      {
        heading: "동사 + 사람 + 물건",
        body:
          "give, send, show, tell, buy 같은 동사는 '사람에게 물건을' 주는 구조를 만듭니다. 사람을 먼저 쓰면 전치사 없이 목적격만 씁니다: 'Send me the link.', 'Show her your new phone.' 물건을 먼저 쓰면 사람 앞에 to나 for를 붙입니다: 'Send the link to me.' 물건이 대명사 it이면 보통 'Send it to me.'라고 하고, 'Send me it.'은 어색하게 들립니다.",
      },
    ],
    examples: [
      { en: "Can you help me with this app?", ko: "이 앱 좀 도와줄 수 있어?", note: "동사 뒤 me." },
      { en: "I texted him, but he didn't answer.", ko: "그에게 문자했는데 답이 없었어.", note: "목적어 him / 주어 he." },
      { en: "My phone is old. I want to replace it.", ko: "내 폰이 오래됐어. 바꾸고 싶어.", note: "물건 하나 = it." },
      { en: "These earphones are great. I use them every day.", ko: "이 이어폰 좋아. 매일 써.", note: "물건 여러 개 = them." },
      { en: "Please send the file to us.", ko: "그 파일을 우리에게 보내 주세요.", note: "전치사 뒤 us." },
      { en: "Show her the photos.", ko: "그녀에게 사진을 보여 줘.", note: "동사 + 사람 + 물건." },
    ],
    mistakes: [
      { wrong: "She called he yesterday.", right: "She called him yesterday.", why: "동사 뒤 목적어 자리에는 him." },
      { wrong: "Where's my charger? I can't find.", right: "Where's my charger? I can't find it.", why: "find는 목적어가 필요합니다. 물건은 it으로 받습니다." },
      { wrong: "This is a secret between you and I.", right: "This is a secret between you and me.", why: "전치사 뒤에는 목적격입니다." },
      { wrong: "Me and Minsu fixed the computer.", right: "Minsu and I fixed the computer.", why: "주어 자리에는 I. 보통 다른 사람을 먼저 씁니다." },
    ],
    comparison: {
      title: "주격 vs 목적격",
      headers: ["주격 (주어 자리)", "목적격 (동사·전치사 뒤)"],
      rows: [
        { a: "I / he / she", b: "me / him / her" },
        { a: "we / they", b: "us / them" },
        { a: "He called me.", b: "I called him." },
      ],
      summary: "동사 앞(누가)은 주격, 동사나 전치사 뒤(누구를·누구에게)는 목적격입니다.",
    },
  },
  {
    id: "separable-phrasal-verbs",
    level: "A2",
    title: "Separable phrasal verbs",
    titleKo: "분리 가능한 구동사 (turn it on)",
    concept:
      "구동사(phrasal verb)는 동사와 on, off, up, down, in, out 같은 작은 단어가 합쳐져 새로운 뜻을 만드는 표현입니다: turn on(켜다), turn off(끄다), plug in(꽂다), set up(설치하다, 설정하다), back up(백업하다). 이 중 많은 구동사는 목적어를 가운데에 넣을 수 있어서 '분리 가능한 구동사'라고 부릅니다. 목적어가 명사이면 두 가지 순서가 모두 가능합니다: turn on the TV / turn the TV on. 그런데 목적어가 it, them 같은 대명사이면 반드시 가운데에 넣어야 합니다: turn it on (turn on it ✗). 기술과 기계에 관한 말에서 아주 자주 쓰이므로 이 규칙을 정확히 익혀야 합니다.",
    structure: {
      formulas: [
        "동사 + 부사 + 명사 (Turn off the light.)",
        "동사 + 명사 + 부사 (Turn the light off.)",
        "동사 + 대명사 + 부사 (Turn it off.) ← 대명사는 반드시 가운데",
        "동사 + 부사 + 대명사 ✗ (Turn off it.)",
      ],
      parts: [
        { label: "turn on / off", ko: "켜다 / 끄다" },
        { label: "plug in", ko: "(플러그를) 꽂다" },
        { label: "set up", ko: "설치하다, 설정하다" },
        { label: "back up", ko: "백업하다" },
      ],
      wordOrder: "it, them, him, her 같은 짧은 대명사는 동사와 부사 사이에 넣습니다: Pick it up. / Turn them off. 반대로 log in, look after 같은 분리할 수 없는 구동사는 목적어가 항상 뒤에 옵니다: log in to the app (log the app in ✗).",
    },
    explanation: [
      {
        heading: "구동사란?",
        body:
          "영어는 동사 하나에 on, off, up 같은 단어를 붙여 아주 다양한 뜻을 만듭니다. turn은 '돌리다'지만 turn on은 '켜다', turn off는 '끄다', turn up은 '(소리를) 키우다', turn down은 '줄이다'입니다. 뒤에 붙는 단어의 원래 뜻이 힌트가 되기도 합니다: on은 작동 중, off는 멈춤, up은 위로·완전히, down은 아래로·줄이는 느낌입니다. 한국어의 '켜다, 끄다'처럼 단어 하나로 외우기보다 동사 + 작은 단어를 한 덩어리로 기억하세요.",
      },
      {
        heading: "명사 목적어는 두 자리 모두 가능",
        body:
          "목적어가 명사(the TV, your phone, the printer)일 때는 구동사 뒤에 두어도 되고 가운데에 넣어도 됩니다. 'Please turn off your phones.'와 'Please turn your phones off.'는 같은 뜻입니다. 목적어가 길면 뒤에 두는 것이 자연스럽습니다: 'Set up the new wireless printer in the office.' 목적어가 짧으면 가운데에 넣는 것도 흔합니다: 'Turn the music down.'",
      },
      {
        heading: "대명사는 반드시 가운데",
        body:
          "가장 중요한 규칙입니다. 목적어가 it, them, him, her 같은 대명사이면 반드시 동사와 부사 사이에 둡니다: 'Where's the charger? Plug it in.', 'The lights are on. Turn them off.' 'Plug in it.'이나 'Turn off them.'은 틀린 문장입니다. 대명사는 짧고 약하게 발음되므로 동사에 붙여 [터니로프]처럼 한 덩어리로 말하면 자연스럽습니다. 앞에서 배운 목적격 대명사가 여기서 다시 쓰입니다.",
      },
      {
        heading: "분리할 수 없는 구동사",
        body:
          "모든 구동사가 분리되는 것은 아닙니다. log in (to), look after, get on (버스 등에 타다)처럼 목적어가 항상 뒤에 오는 구동사도 있습니다: 'I can't log in to my account.', 'Can you look after my laptop?' 이런 구동사는 대명사가 와도 뒤에 둡니다: 'look after it'. 사전에서 'turn sth on'처럼 sth이 가운데에 표시되어 있으면 분리 가능, 'look after sb/sth'처럼 뒤에 있으면 분리 불가능입니다.",
      },
    ],
    examples: [
      { en: "Turn on the TV. / Turn the TV on.", ko: "TV를 켜.", note: "명사는 두 자리 모두 가능." },
      { en: "The TV is too loud. Turn it down.", ko: "TV가 너무 시끄러워. 소리 좀 줄여.", note: "대명사 it은 가운데." },
      { en: "Plug the charger in, please.", ko: "충전기 좀 꽂아 줘.", note: "plug in." },
      { en: "Don't forget to back up your photos.", ko: "사진 백업하는 거 잊지 마.", note: "back up + 명사." },
      { en: "I bought a new printer, but I can't set it up.", ko: "새 프린터를 샀는데 설치를 못 하겠어.", note: "set it up." },
      { en: "Your phones are ringing. Please switch them off.", ko: "휴대폰이 울리네요. 꺼 주세요.", note: "복수 대명사 them." },
    ],
    mistakes: [
      { wrong: "The light is on. Turn off it.", right: "The light is on. Turn it off.", why: "대명사는 동사와 부사 사이에 넣습니다." },
      { wrong: "I set up it yesterday.", right: "I set it up yesterday.", why: "set up + 대명사 → set it up." },
      { wrong: "Please open the TV.", right: "Please turn on the TV.", why: "전자 기기를 '켜다'는 open이 아니라 turn on / switch on." },
      { wrong: "I can't log my account in.", right: "I can't log in to my account.", why: "log in은 분리할 수 없고 to + 대상을 씁니다." },
    ],
    comparison: {
      title: "명사 목적어 vs 대명사 목적어",
      headers: ["명사 (두 자리 OK)", "대명사 (가운데만 OK)"],
      rows: [
        { a: "Turn off the light. / Turn the light off.", b: "Turn it off. (Turn off it ✗)" },
        { a: "Plug in the cable. / Plug the cable in.", b: "Plug it in. (Plug in it ✗)" },
        { a: "Back up your files. / Back your files up.", b: "Back them up. (Back up them ✗)" },
      ],
      summary: "명사는 앞뒤 어디든, 대명사는 반드시 동사와 부사 사이입니다.",
    },
  },
  {
    id: "possessive-pronouns",
    level: "A2",
    title: "Possessive pronouns: mine, yours, theirs",
    titleKo: "소유대명사 (mine, yours, his)",
    concept:
      "소유대명사는 '~의 것'이라는 뜻으로, 소유격 + 명사를 한 단어로 줄인 말입니다: my phone → mine(내 것), your charger → yours(네 것), their laptops → theirs(그들의 것). 'Is this your phone?' 'No, it isn't mine. Mine is black.'처럼 같은 명사를 반복하지 않으려고 씁니다. 소유격(my, your, her)은 반드시 뒤에 명사가 와야 하지만, 소유대명사(mine, yours, hers)는 혼자 쓰이고 뒤에 명사를 붙이지 않습니다. his는 소유격과 소유대명사의 형태가 같고, it은 소유대명사로 거의 쓰지 않습니다. 누구의 것인지 물을 때는 Whose를 씁니다: Whose phone is this? It's hers.",
    structure: {
      formulas: [
        "소유격 + 명사 = 소유대명사 (my bag = mine)",
        "This / It is + 소유대명사 (It's mine.)",
        "소유대명사 + 동사 (Mine is black.)",
        "Whose + 명사 + is this? (Whose charger is this?)",
      ],
      parts: [
        { label: "my → mine / your → yours", ko: "내 것 / 네 것" },
        { label: "his → his / her → hers", ko: "그의 것 / 그녀의 것" },
        { label: "our → ours / their → theirs", ko: "우리 것 / 그들의 것" },
        { label: "명사's → 명사's", ko: "Minsu's (민수 것)" },
      ],
      wordOrder: "소유대명사는 명사 자리에 혼자 씁니다: That laptop is mine. (That laptop is mine laptop ✗) 소유대명사에는 아포스트로피(')를 쓰지 않습니다: yours, hers, ours, theirs (your's, her's ✗).",
    },
    explanation: [
      {
        heading: "소유격과 소유대명사의 차이",
        body:
          "소유격(my, your, his, her, our, their)은 형용사처럼 명사 앞에 붙어 '누구의 무엇'인지 말합니다: my phone, her password. 소유대명사(mine, yours, his, hers, ours, theirs)는 명사 없이 혼자서 '누구의 것'을 뜻합니다: 'This phone is mine.' 따라서 'This is mine phone.'은 틀리고 'This is my phone.' 또는 'This phone is mine.'이 맞습니다. 뒤에 명사가 있으면 소유격, 없으면 소유대명사라고 기억하세요.",
      },
      {
        heading: "반복을 피하는 말",
        body:
          "소유대명사는 대화에서 같은 명사를 반복하지 않으려고 씁니다. 'My battery is dead. Can I use your charger?' 'Sure, but mine is a different type.' 여기서 mine은 my charger입니다. 비교할 때도 자주 씁니다: 'Your phone is newer than mine.', 'Their Wi-Fi is faster than ours.' 한국어의 '내 거, 네 거'와 거의 같은 느낌이라 익숙해지면 아주 편합니다.",
      },
      {
        heading: "철자와 아포스트로피",
        body:
          "소유대명사 대부분은 -s로 끝나지만 아포스트로피(')를 붙이지 않습니다: yours, hers, ours, theirs. 'your's'나 'her's'는 틀린 철자입니다. 반면 사람 이름이나 명사에는 's를 붙이면 소유격과 '~의 것'이 모두 됩니다: 'This is Minsu's laptop.' / 'This laptop is Minsu's.' mine만 -s가 아니라 -ne로 끝나는 불규칙 형태입니다. its는 소유격(its battery)으로만 쓰고 it's(it is)와 혼동하지 마세요.",
      },
      {
        heading: "Whose로 묻고 답하기",
        body:
          "누구의 것인지 물을 때는 Whose를 씁니다. 'Whose phone is this?'(이거 누구 폰이야?) 또는 짧게 'Whose is this?'(이거 누구 거야?) 대답은 소유대명사나 이름's로 합니다: 'It's mine.', 'I think it's Jisu's.', 'It's not ours.' Whose와 Who's(Who is)는 발음이 같으니 철자를 구별하세요: 'Who's calling?'(누가 전화해?) / 'Whose phone is ringing?'(누구 폰이 울려?)",
      },
    ],
    examples: [
      { en: "Is this your charger? No, mine is white.", ko: "이거 네 충전기야? 아니, 내 건 흰색이야.", note: "mine = my charger." },
      { en: "Whose laptop is this? It's hers.", ko: "이거 누구 노트북이야? 그녀 거야.", note: "Whose + 소유대명사 대답." },
      { en: "Your phone is newer than mine.", ko: "네 폰이 내 것보다 새거야.", note: "비교에서 반복 피하기." },
      { en: "Their Wi-Fi is faster than ours.", ko: "그들의 와이파이가 우리 것보다 빨라.", note: "ours = our Wi-Fi." },
      { en: "That password isn't his. It's Mina's.", ko: "그 비밀번호는 그의 것이 아니야. 미나 거야.", note: "his / 이름's." },
      { en: "Can I borrow yours? My battery is dead.", ko: "네 거 빌려도 돼? 내 배터리가 다 됐어.", note: "yours = your phone/charger." },
    ],
    mistakes: [
      { wrong: "This is mine phone.", right: "This is my phone. / This phone is mine.", why: "명사 앞에는 소유격 my, 혼자 쓸 때는 mine." },
      { wrong: "Is this charger your's?", right: "Is this charger yours?", why: "소유대명사에는 아포스트로피가 없습니다." },
      { wrong: "Who's phone is this?", right: "Whose phone is this?", why: "Who's = Who is. 소유는 Whose." },
      { wrong: "Her phone is cheaper than my.", right: "Her phone is cheaper than mine.", why: "뒤에 명사가 없으므로 소유대명사 mine." },
    ],
    comparison: {
      title: "소유격 vs 소유대명사",
      headers: ["소유격 + 명사", "소유대명사 (혼자)"],
      rows: [
        { a: "It's my phone.", b: "It's mine." },
        { a: "Is that your laptop?", b: "Is that yours?" },
        { a: "This is their car.", b: "This car is theirs." },
      ],
      summary: "뒤에 명사가 오면 my, your, their / 명사 없이 혼자 쓰면 mine, yours, theirs.",
    },
  },
  {
    id: "zero-conditional",
    level: "A2",
    title: "Zero conditional: If you heat ice, it melts.",
    titleKo: "제로 조건문 (항상 참인 사실)",
    concept:
      "제로 조건문은 '~하면 (항상) …한다'처럼 언제나 같은 결과가 나오는 사실, 과학적 진리, 일반적인 규칙과 습관을 말할 때 씁니다: If you heat ice, it melts.(얼음을 가열하면 녹는다) If you mix red and blue, you get purple.(빨강과 파랑을 섞으면 보라색이 된다) 이름이 '제로'인 이유는 결과가 상황에 따라 달라지지 않고 늘 같기 때문입니다. 형태는 아주 간단합니다. if절과 결과절 모두 현재시제를 씁니다. 미래(will)나 과거를 쓰지 않는다는 점이 핵심입니다. 한국어의 '물은 100도에서 끓으면…'처럼 일반적인 사실을 설명할 때와 같은 느낌입니다.",
    structure: {
      formulas: [
        "If + 주어 + 현재시제, 주어 + 현재시제 (If you heat water, it boils.)",
        "주어 + 현재시제 + if + 주어 + 현재시제 (Water boils if you heat it.)",
        "If + 주어 + 현재시제, 명령문 (If the alarm rings, leave the building.)",
      ],
      parts: [
        { label: "if절 (조건)", ko: "If you heat ice" },
        { label: "결과절 (항상 일어나는 일)", ko: "it melts" },
        { label: "현재시제 + 현재시제", ko: "두 절 모두 현재" },
        { label: "쉼표", ko: "if절이 앞에 오면 쉼표" },
      ],
      wordOrder: "if절은 앞이나 뒤에 올 수 있습니다. if절이 앞에 오면 쉼표를 찍고(If you press this, it stops.), 뒤에 오면 쉼표를 찍지 않습니다(It stops if you press this.).",
    },
    explanation: [
      {
        heading: "언제나 같은 결과",
        body:
          "제로 조건문은 '조건이 맞으면 결과는 항상 같다'는 것을 말합니다. 'If you drop a glass, it breaks.'는 유리를 떨어뜨리면 깨진다는 일반적인 사실입니다. 'If plants don't get water, they die.'도 과학적 사실입니다. 이런 문장에서 if는 when(~할 때마다)으로 바꿔도 뜻이 거의 같습니다. 반대로 '내일 비가 오면 집에 있을 거야'처럼 한 번의 특정한 미래 상황은 제로 조건문이 아니라 다음 단계에서 배울 1형 조건문(If it rains, I'll stay home.)을 씁니다.",
      },
      {
        heading: "두 절 모두 현재시제",
        body:
          "가장 흔한 실수는 결과절에 will을 넣는 것입니다. 'If you heat ice, it will melt.'도 틀린 것은 아니지만, 항상 참인 사실을 말할 때는 'it melts'라고 현재시제를 쓰는 것이 기본입니다. 또 if절에는 절대 will을 쓰지 않습니다: 'If you will heat ice …'(✗). 주어가 3인칭 단수이면 동사에 -s를 붙이는 것도 잊지 마세요: 'If the temperature goes below zero, water freezes.'",
      },
      {
        heading: "설명서와 규칙에서",
        body:
          "제로 조건문은 과학뿐 아니라 사용 설명서, 규칙, 안내문에서 아주 자주 쓰입니다. 'If the light is red, the battery is low.'(불이 빨간색이면 배터리가 부족한 것입니다) 'If you press this button, the machine stops.' 결과 자리에 명령문을 쓰면 지시 사항이 됩니다: 'If the machine stops, check the power.', 'If you feel sick, call a doctor.' 이 형태는 조건에 따라 무엇을 해야 하는지 알려 줄 때 매우 유용합니다.",
      },
      {
        heading: "개인적인 습관",
        body:
          "나에게 늘 일어나는 일이나 습관을 말할 때도 제로 조건문을 씁니다. 'If I drink coffee at night, I can't sleep.'(밤에 커피를 마시면 잠을 못 자) 'If I'm stressed, I eat chocolate.' 이것은 과학적 사실은 아니지만, 나에게는 항상 같은 결과가 나오는 패턴이기 때문입니다. 친구와 생활 습관이나 건강에 대해 이야기할 때 자연스럽게 활용해 보세요.",
      },
    ],
    examples: [
      { en: "If you heat ice, it melts.", ko: "얼음을 가열하면 녹는다.", note: "과학적 사실." },
      { en: "Water freezes if the temperature drops below zero.", ko: "기온이 영하로 떨어지면 물이 언다.", note: "if절이 뒤 = 쉼표 없음." },
      { en: "If you mix yellow and blue, you get green.", ko: "노랑과 파랑을 섞으면 초록이 된다.", note: "항상 같은 결과." },
      { en: "If plants don't get sunlight, they die.", ko: "식물은 햇빛을 못 받으면 죽는다.", note: "부정문 조건." },
      { en: "If the light flashes, the battery is low.", ko: "불이 깜빡이면 배터리가 부족한 것이다.", note: "설명서 문장." },
      { en: "If I drink coffee at night, I can't sleep.", ko: "밤에 커피를 마시면 잠을 못 자.", note: "개인적인 습관." },
    ],
    mistakes: [
      { wrong: "If you will heat ice, it melts.", right: "If you heat ice, it melts.", why: "if절에는 will을 쓰지 않습니다." },
      { wrong: "If you heat water, it boil.", right: "If you heat water, it boils.", why: "주어 it은 3인칭 단수이므로 -s." },
      { wrong: "If you mixed red and white, you got pink.", right: "If you mix red and white, you get pink.", why: "항상 참인 사실은 현재시제로 말합니다." },
      { wrong: "It melts, if you heat it.", right: "It melts if you heat it.", why: "if절이 뒤에 오면 쉼표를 쓰지 않습니다." },
    ],
    comparison: {
      title: "제로 조건문 vs 1형 조건문",
      headers: ["제로 (항상 참인 사실)", "1형 (특정한 미래 상황)"],
      rows: [
        { a: "If you heat ice, it melts.", b: "If it's sunny tomorrow, we'll go to the beach." },
        { a: "If + 현재, 현재", b: "If + 현재, will + 동사" },
        { a: "언제나 같은 결과", b: "한 번의 가능성 있는 결과" },
      ],
      summary: "늘 일어나는 일은 현재 + 현재, 앞으로 한 번 일어날 수 있는 일은 현재 + will입니다.",
    },
  },
  {
    id: "if-vs-when",
    level: "A2",
    title: "if vs when",
    titleKo: "if와 when의 차이",
    concept:
      "if와 when은 둘 다 '~하면'으로 번역될 때가 많아 한국어 화자에게 헷갈리는 단어입니다. 핵심 차이는 '일어날지 확실한가'입니다. when은 반드시 일어날 일이나 언제 일어나는지만 문제인 일에 씁니다: When I get home, I'll call you.(집에 도착하면 전화할게, 집에는 꼭 감) if는 일어날지 안 일어날지 모르는 일에 씁니다: If I see Minji, I'll tell her.(민지를 보게 되면 말해 줄게, 볼지 모름) 단, 제로 조건문처럼 항상 참인 사실에서는 if와 when이 거의 같은 뜻으로 바뀌어 쓰입니다: If/When you heat ice, it melts.",
    structure: {
      formulas: [
        "When + 확실한 일, … (When the class ends, we'll have lunch.)",
        "If + 불확실한 일, … (If it rains, we'll stay inside.)",
        "If / When + 현재, 현재 (일반적 사실에서는 둘 다 가능)",
        "When / If 절에는 미래라도 현재시제 (When I finish, …)",
      ],
      parts: [
        { label: "when", ko: "확실히 일어남, 시간이 문제" },
        { label: "if", ko: "일어날지 불확실" },
        { label: "일반적 사실", ko: "if = when (거의 같음)" },
        { label: "시제", ko: "두 절 모두 미래라도 현재시제" },
      ],
      wordOrder: "if절과 when절 모두 문장 앞이나 뒤에 올 수 있고, 앞에 오면 쉼표를 찍습니다. 두 절 모두 미래의 일이라도 will 대신 현재시제를 씁니다: When I arrive, I'll text you. (When I will arrive ✗)",
    },
    explanation: [
      {
        heading: "확실하면 when",
        body:
          "앞으로 반드시 일어날 일은 when을 씁니다. 해가 지는 것, 수업이 끝나는 것, 집에 도착하는 것은 언제일지가 문제일 뿐 일어나는 것은 확실합니다: 'When the sun goes down, it gets cold.', 'When the movie finishes, let's get dinner.' 이런 문장에 if를 쓰면 '영화가 끝날지 안 끝날지 모르지만…'처럼 이상한 뉘앙스가 됩니다. 한국어의 '~하면'이 '~할 때'의 뜻인지 먼저 생각해 보세요.",
      },
      {
        heading: "불확실하면 if",
        body:
          "일어날 수도, 안 일어날 수도 있는 일에는 if를 씁니다: 'If you have any questions, ask me.'(질문이 있을지 없을지 모름) 'If the bus is late, I'll take a taxi.'(버스가 늦을 수도 있고 아닐 수도 있음) 'When I win the lottery …'는 복권에 꼭 당첨된다는 뜻이 되어 농담처럼 들리고, 보통은 'If I win the lottery …'라고 합니다. 'If you see a fire, call 119.'처럼 안전 안내문에도 if가 자주 쓰입니다.",
      },
      {
        heading: "일반적인 사실에서는 둘 다",
        body:
          "앞에서 배운 제로 조건문처럼 '~할 때마다 항상 …한다'는 일반적인 사실에서는 if와 when이 거의 같은 뜻입니다: 'If/When you press this button, the door opens.', 'If/When water reaches 100°C, it boils.' when을 쓰면 '~할 때마다'의 느낌이 조금 더 강하고, if를 쓰면 '~하는 경우에는'의 느낌이 조금 더 강합니다. 시험에서는 두 답이 모두 맞는 경우가 많으니 문맥을 확인하세요.",
      },
      {
        heading: "미래라도 현재시제",
        body:
          "if절과 when절은 미래의 일을 말해도 will 대신 현재시제를 씁니다. 'When I will get home, I'll call you.'(✗)가 아니라 'When I get home, I'll call you.'가 맞습니다. 'If it will rain …'(✗) → 'If it rains …'. will은 결과절에만 씁니다. as soon as, before, after, until 같은 시간 접속사도 같은 규칙을 따릅니다: 'Call me as soon as you arrive.'",
      },
    ],
    examples: [
      { en: "When I get home, I'll call you.", ko: "집에 도착하면 전화할게.", note: "확실한 일 = when." },
      { en: "If I see Minji, I'll tell her.", ko: "민지를 보게 되면 말해 줄게.", note: "불확실 = if." },
      { en: "If you have any questions, please ask.", ko: "질문이 있으면 물어보세요.", note: "있을지 모름 = if." },
      { en: "When the water boils, add the pasta.", ko: "물이 끓으면 파스타를 넣어.", note: "물은 반드시 끓음 = when." },
      { en: "If/When you press this button, the door opens.", ko: "이 버튼을 누르면 문이 열린다.", note: "일반적 사실 = 둘 다." },
      { en: "If it rains tomorrow, the game is cancelled.", ko: "내일 비가 오면 경기는 취소된다.", note: "비가 올지 모름 = if." },
    ],
    mistakes: [
      { wrong: "If the movie ends, let's get dinner.", right: "When the movie ends, let's get dinner.", why: "영화는 반드시 끝납니다. 확실한 일은 when." },
      { wrong: "When I will arrive, I'll text you.", right: "When I arrive, I'll text you.", why: "when절에는 미래라도 현재시제." },
      { wrong: "When I win the lottery, I'll buy a house.", right: "If I win the lottery, I'll buy a house.", why: "복권 당첨은 불확실하므로 if." },
      { wrong: "If it will rain, we'll stay home.", right: "If it rains, we'll stay home.", why: "if절에는 will을 쓰지 않습니다." },
    ],
    comparison: {
      title: "if vs when",
      headers: ["if (일어날지 모름)", "when (반드시 일어남)"],
      rows: [
        { a: "If I see her, I'll say hi.", b: "When I see her tomorrow, I'll say hi." },
        { a: "If it snows, the roads are dangerous.", b: "When winter comes, it gets cold." },
        { a: "If you're hungry, eat something.", b: "When you finish, close the door." },
      ],
      summary: "확실한 일의 '때'는 when, 일어날지 모르는 '조건'은 if입니다. 일반적 사실에서는 둘 다 됩니다.",
    },
  },
  {
    id: "unless",
    level: "A2",
    title: "unless = if … not",
    titleKo: "unless (~하지 않으면)",
    concept:
      "unless는 '~하지 않으면, ~하는 경우가 아니면'이라는 뜻으로, if … not과 같은 의미입니다: Plants die unless they get water. = Plants die if they don't get water.(식물은 물을 받지 않으면 죽는다) You can't log in unless you have a password. = You can't log in if you don't have a password. unless 자체에 부정의 뜻이 들어 있으므로 unless절에 not을 또 쓰면 뜻이 반대가 되거나 어색해집니다. 경고, 규칙, 안전 수칙, 조건을 강조할 때 자주 쓰여 짧고 강한 느낌을 줍니다.",
    structure: {
      formulas: [
        "unless + 긍정문 = if + 부정문 (unless you hurry = if you don't hurry)",
        "결과절 + unless + 주어 + 현재시제 (Don't open it unless you're sure.)",
        "Unless + 주어 + 현재시제, 결과절 (Unless it rains, we'll play.)",
      ],
      parts: [
        { label: "unless", ko: "~하지 않으면 (= if … not)" },
        { label: "unless절", ko: "긍정 형태로 씀" },
        { label: "시제", ko: "미래라도 현재시제" },
        { label: "쉼표", ko: "unless절이 앞에 오면 쉼표" },
      ],
      wordOrder: "unless절은 보통 문장 뒤에 와서 조건을 덧붙입니다: You'll be late unless you leave now. 앞에 오면 쉼표를 찍습니다: Unless you leave now, you'll be late.",
    },
    explanation: [
      {
        heading: "unless = if … not",
        body:
          "unless는 if와 not을 합친 단어라고 생각하면 쉽습니다. 'I'll go to the party if I don't have to work.'는 'I'll go to the party unless I have to work.'로 바꿀 수 있습니다. 둘 다 '일을 해야 하지 않으면 파티에 갈게'라는 뜻입니다. if … not 문장을 unless로 바꿀 때는 not을 빼고 동사를 긍정 형태로 바꾸는 것이 핵심입니다: if you don't study → unless you study, if it doesn't rain → unless it rains.",
      },
      {
        heading: "unless 뒤에 not을 쓰지 않기",
        body:
          "한국어 화자가 가장 많이 하는 실수는 unless 뒤에 부정문을 쓰는 것입니다. 'Unless you don't hurry, you'll miss the bus.'는 부정이 두 번 들어가 '서두르지 않지 않으면'이 되어 뜻이 이상해집니다. 올바른 문장은 'Unless you hurry, you'll miss the bus.'입니다. unless를 쓸 때는 '이미 not이 들어 있다'는 것을 기억하고, 뒤의 동사는 긍정으로 쓰세요.",
      },
      {
        heading: "경고와 규칙에서",
        body:
          "unless는 경고나 규칙을 짧고 강하게 말할 때 특히 많이 쓰입니다. 'Don't touch the machine unless you're trained.'(교육을 받지 않았으면 기계를 만지지 마세요) 'Visitors can't enter unless they have a pass.' 'Don't call 119 unless it's an emergency.' 안내문, 설명서, 회사 규칙에서 자주 볼 수 있습니다. 결과절에는 명령문(Don't …), can't, won't 같은 부정이 자주 옵니다.",
      },
      {
        heading: "시제와 if와의 차이",
        body:
          "unless절도 if절처럼 미래의 일이라도 현재시제를 씁니다: 'We'll play outside unless it rains tomorrow.'(unless it will rain ✗) 모든 if … not 문장을 unless로 바꿀 수 있는 것은 아닙니다. 감정의 결과를 말할 때는 if … not이 자연스럽습니다: 'I'll be sad if you don't come.'(unless you come은 어색함) 처음에는 규칙과 조건을 말하는 문장에서 unless를 연습해 보세요.",
      },
    ],
    examples: [
      { en: "Plants die unless they get water.", ko: "식물은 물을 받지 않으면 죽는다.", note: "= if they don't get water." },
      { en: "You can't log in unless you have a password.", ko: "비밀번호가 없으면 로그인할 수 없다.", note: "규칙." },
      { en: "Don't open the door unless you know the person.", ko: "아는 사람이 아니면 문을 열지 마.", note: "경고 + 명령문." },
      { en: "Unless you hurry, you'll miss the bus.", ko: "서두르지 않으면 버스를 놓칠 거야.", note: "앞에 오면 쉼표." },
      { en: "We'll eat outside unless it rains.", ko: "비가 오지 않으면 밖에서 먹을 거야.", note: "미래라도 현재시제." },
      { en: "Don't call 119 unless it's an emergency.", ko: "응급 상황이 아니면 119에 전화하지 마세요.", note: "안내문." },
    ],
    mistakes: [
      { wrong: "Unless you don't hurry, you'll be late.", right: "Unless you hurry, you'll be late.", why: "unless에 이미 not의 뜻이 있습니다." },
      { wrong: "We'll go unless it will rain.", right: "We'll go unless it rains.", why: "unless절에는 미래라도 현재시제." },
      { wrong: "You can't enter unless you don't have a ticket.", right: "You can't enter unless you have a ticket.", why: "unless + 긍정 = if … not." },
      { wrong: "Unless you study you won't pass.", right: "Unless you study, you won't pass.", why: "unless절이 앞에 오면 쉼표를 찍습니다." },
    ],
    comparison: {
      title: "if … not vs unless",
      headers: ["if … not", "unless"],
      rows: [
        { a: "If you don't hurry, you'll be late.", b: "Unless you hurry, you'll be late." },
        { a: "Plants die if they don't get water.", b: "Plants die unless they get water." },
        { a: "Don't come in if you don't have a pass.", b: "Don't come in unless you have a pass." },
      ],
      summary: "unless = if … not. unless 뒤에는 긍정문을 씁니다.",
    },
  },
  {
    id: "giving-reasons",
    level: "B1",
    title: "Giving reasons: because, so, as, since",
    titleKo: "이유와 결과 접속사 (because, so, as, since)",
    concept:
      "의견을 말할 때 이유가 없으면 설득력이 떨어집니다. 영어에서는 이유를 because, as, since로, 결과를 so로 연결합니다: I think public transport should be free because it reduces traffic.(교통량을 줄이기 때문에 대중교통은 무료여야 한다고 생각한다) Traffic is terrible, so more people should take the subway.(교통이 끔찍하니까 더 많은 사람이 지하철을 타야 한다) because 뒤에는 '이유', so 뒤에는 '결과'가 온다는 방향을 꼭 기억하세요. as와 since는 because와 비슷하지만 듣는 사람도 이미 알 만한 이유를 말할 때, 그리고 문장 앞에 둘 때 자주 씁니다: As it's raining, let's stay inside.",
    structure: {
      formulas: [
        "결과 + because + 이유 (I stayed home because I was sick.)",
        "이유 + , so + 결과 (I was sick, so I stayed home.)",
        "As / Since + 이유, 결과 (As I was sick, I stayed home.)",
        "Because + 이유, 결과 (Because I was sick, I stayed home.)",
      ],
      parts: [
        { label: "because", ko: "~때문에 (새로운 이유, 가장 일반적)" },
        { label: "so", ko: "그래서 (결과)" },
        { label: "as / since", ko: "~이니까 (알려진 이유, 문장 앞에 자주)" },
        { label: "쉼표", ko: "so 앞, 이유절이 앞에 올 때 뒤" },
      ],
      wordOrder: "because절은 문장 뒤에 오는 것이 가장 자연스럽고, 문장 앞에 오면 쉼표를 찍습니다. so는 항상 두 번째 절 앞에 오며 보통 앞에 쉼표를 찍습니다. 한 문장에 because와 so를 함께 쓰지 않습니다: Because it rained, so we stayed home. (✗)",
    },
    explanation: [
      {
        heading: "because는 이유, so는 결과",
        body:
          "두 접속사는 방향이 반대입니다. 'I'm tired because I worked late.'에서 because 뒤는 피곤한 '이유'입니다. 'I worked late, so I'm tired.'에서 so 뒤는 늦게까지 일한 '결과'입니다. 한국어로는 둘 다 '~해서'로 번역될 수 있어서 방향을 헷갈리기 쉽습니다. 문장을 만들기 전에 '원인 → 결과'의 순서를 먼저 정하세요. 원인을 먼저 말하면 so, 결과를 먼저 말하면 because입니다.",
      },
      {
        heading: "because와 so를 함께 쓰지 않기",
        body:
          "한국어의 '~때문에, 그래서 …'를 그대로 옮겨 'Because the price is high, so people don't buy it.'이라고 말하는 실수가 아주 흔합니다. 영어에서는 한 문장에 접속사 하나만 씁니다. 'Because the price is high, people don't buy it.' 또는 'The price is high, so people don't buy it.' 중 하나를 고르세요. although와 but도 같은 규칙입니다. 접속사가 두 개 들어가면 원어민 귀에는 문장이 꼬여 들립니다.",
      },
      {
        heading: "as와 since",
        body:
          "as와 since도 '~이니까, ~때문에'라는 뜻으로 쓸 수 있습니다. because보다 조금 더 격식 있고, 듣는 사람이 이미 아는 이유나 당연한 이유를 말할 때 어울립니다: 'As you know, prices have gone up.', 'Since everyone is here, let's start.' 보통 문장 앞에 둡니다. 다만 since는 '~이후로'(I've lived here since 2020)라는 뜻도 있고, as는 '~처럼, ~하면서'라는 뜻도 있으니 문맥으로 구별해야 합니다. 이유가 핵심 정보이고 새롭다면 because가 가장 안전합니다.",
      },
      {
        heading: "의견 + 이유 패턴",
        body:
          "토론이나 에세이에서 가장 기본적인 구조는 '의견 + because + 이유'입니다: 'I think schools should start later because teenagers need more sleep.' 이유를 하나 더 덧붙일 때는 'Also, …'나 'Another reason is that …'을 씁니다. 결과를 강조하고 싶으면 'That's why …'(그래서 …인 거야)를 쓸 수 있습니다: 'Teenagers need more sleep. That's why schools should start later.' 이 패턴들을 익히면 B1 수준의 의견 말하기가 훨씬 자연스러워집니다.",
      },
    ],
    examples: [
      { en: "I think cities need more parks because people need green space.", ko: "사람들에게 녹지가 필요하기 때문에 도시에 공원이 더 필요하다고 생각해.", note: "의견 + because + 이유." },
      { en: "The rent is too high, so many young people live with their parents.", ko: "월세가 너무 비싸서 많은 젊은이들이 부모님과 산다.", note: "이유, so + 결과." },
      { en: "As it's a holiday, the banks are closed.", ko: "공휴일이라서 은행이 문을 닫았다.", note: "알려진 이유 + as." },
      { en: "Since you're busy, I'll call you later.", ko: "바쁘니까 나중에 전화할게.", note: "since = ~이니까." },
      { en: "Because the bus was late, I missed the meeting.", ko: "버스가 늦어서 회의를 놓쳤다.", note: "because절이 앞 = 쉼표." },
      { en: "Teenagers need more sleep. That's why schools should start later.", ko: "십대에게는 잠이 더 필요하다. 그래서 학교가 더 늦게 시작해야 한다.", note: "That's why + 결과." },
    ],
    mistakes: [
      { wrong: "Because it was raining, so we stayed home.", right: "Because it was raining, we stayed home.", why: "한 문장에 because와 so를 함께 쓰지 않습니다." },
      { wrong: "I was tired, because I went to bed early.", right: "I was tired, so I went to bed early.", why: "일찍 잔 것은 결과이므로 so입니다." },
      { wrong: "I like this city. Because it's safe.", right: "I like this city because it's safe.", why: "글에서 because절은 혼자 문장이 될 수 없습니다." },
      { wrong: "So the tickets were expensive, we didn't go.", right: "The tickets were expensive, so we didn't go.", why: "so는 두 번째 절(결과) 앞에 옵니다." },
    ],
    comparison: {
      title: "because vs so",
      headers: ["because (+ 이유)", "so (+ 결과)"],
      rows: [
        { a: "I stayed home because I was sick.", b: "I was sick, so I stayed home." },
        { a: "결과 → 이유 순서", b: "이유 → 결과 순서" },
        { a: "Because …, 결과. (앞에 올 수 있음)", b: "항상 두 번째 절 앞" },
      ],
      summary: "원인을 먼저 말하면 so, 결과를 먼저 말하면 because. 둘을 한 문장에 같이 쓰지 않습니다.",
    },
  },
  {
    id: "because-vs-because-of",
    level: "B1",
    title: "because vs because of",
    titleKo: "because와 because of",
    concept:
      "because와 because of는 둘 다 '~때문에'라는 뜻이지만 뒤에 오는 말의 종류가 다릅니다. because 뒤에는 주어와 동사가 있는 '절'이 옵니다: We stayed inside because it was raining. because of 뒤에는 '명사(구)'만 옵니다: We stayed inside because of the rain. 즉 because는 접속사, because of는 전치사처럼 쓰입니다. 한국어에서는 '비가 와서'와 '비 때문에'가 모두 자연스럽기 때문에 영어로 옮길 때 형태를 헷갈리기 쉽습니다. 뒤에 동사가 있는지 확인하는 습관이 가장 확실한 방법입니다. 격식 있는 글에서는 because of 대신 due to를 쓰기도 합니다.",
    structure: {
      formulas: [
        "because + 주어 + 동사 (because the traffic was heavy)",
        "because of + 명사(구) (because of the heavy traffic)",
        "due to + 명사(구) (격식체: due to bad weather)",
        "because of + 대명사/동명사 (because of him / because of working late)",
      ],
      parts: [
        { label: "because", ko: "접속사: 뒤에 절" },
        { label: "because of", ko: "전치사: 뒤에 명사" },
        { label: "due to", ko: "because of의 격식체" },
        { label: "확인법", ko: "뒤에 동사가 있으면 because" },
      ],
      wordOrder: "두 표현 모두 문장 뒤에 오는 것이 기본이며, 앞에 오면 쉼표를 찍습니다: Because of the strike, the trains are late.",
    },
    explanation: [
      {
        heading: "절이면 because, 명사면 because of",
        body:
          "'The flight was cancelled because the weather was bad.'에서 because 뒤에는 the weather(주어) + was(동사)가 있습니다. 같은 뜻을 명사구로 말하면 'because of the bad weather'가 됩니다. 이처럼 같은 정보를 두 가지 형태로 표현할 수 있으니, 문장을 바꿔 쓰는 연습을 하면 실력이 빨리 늡니다. 'because of the weather was bad'처럼 because of 뒤에 절을 붙이는 실수가 가장 흔합니다.",
      },
      {
        heading: "형용사를 명사로 바꾸기",
        body:
          "because 문장을 because of로 바꾸려면 보통 '형용사 + 명사' 구조로 바꿔야 합니다. 'because it was noisy' → 'because of the noise', 'because he was ill' → 'because of his illness', 'because prices are high' → 'because of high prices'. 이 과정에서 명사형을 알아야 하므로 어휘 공부도 함께 됩니다: noisy → noise, ill → illness, dangerous → danger, late → delay.",
      },
      {
        heading: "because of + 사람·대명사·동명사",
        body:
          "because of 뒤에는 사람이나 대명사도 올 수 있습니다: 'We were late because of you!'(너 때문에 늦었잖아!) 'I passed the exam because of my teacher.' 동사를 쓰고 싶으면 동명사(-ing)로 바꿉니다: 'I'm tired because of working late.' 다만 대화에서는 'because I worked late'처럼 절을 쓰는 것이 더 자연스러운 경우가 많습니다.",
      },
      {
        heading: "due to와 thanks to",
        body:
          "공지나 뉴스 같은 격식 있는 글에서는 because of 대신 due to를 자주 씁니다: 'The train is delayed due to a technical problem.' 좋은 결과의 원인을 말할 때는 thanks to(~덕분에)를 씁니다: 'Thanks to your help, we finished early.' 나쁜 결과에 thanks to를 쓰면 비꼬는 느낌이 됩니다. 세 표현 모두 뒤에는 명사가 온다는 점이 같습니다.",
      },
    ],
    examples: [
      { en: "The game was cancelled because it was raining.", ko: "비가 와서 경기가 취소되었다.", note: "because + 절." },
      { en: "The game was cancelled because of the rain.", ko: "비 때문에 경기가 취소되었다.", note: "because of + 명사." },
      { en: "I couldn't sleep because of the noise.", ko: "소음 때문에 잠을 못 잤다.", note: "noisy → noise." },
      { en: "We were late because of you!", ko: "너 때문에 늦었잖아!", note: "because of + 대명사." },
      { en: "The train is delayed due to a technical problem.", ko: "기술적인 문제로 열차가 지연되고 있습니다.", note: "격식체 due to." },
      { en: "Thanks to your help, we finished early.", ko: "네 도움 덕분에 일찍 끝냈어.", note: "좋은 결과 = thanks to." },
    ],
    mistakes: [
      { wrong: "I stayed home because of I was sick.", right: "I stayed home because I was sick.", why: "뒤에 주어 + 동사가 있으면 because." },
      { wrong: "The road is closed because the accident.", right: "The road is closed because of the accident.", why: "뒤에 명사만 있으면 because of." },
      { wrong: "Because of the traffic was heavy, I was late.", right: "Because the traffic was heavy, I was late.", why: "절 앞에는 because." },
      { wrong: "Thanks to the storm, our flight was cancelled.", right: "Because of the storm, our flight was cancelled.", why: "나쁜 결과에 thanks to를 쓰면 비꼬는 뜻이 됩니다." },
    ],
    comparison: {
      title: "because vs because of",
      headers: ["because + 절", "because of + 명사"],
      rows: [
        { a: "because it was noisy", b: "because of the noise" },
        { a: "because he was ill", b: "because of his illness" },
        { a: "because the weather was bad", b: "because of the bad weather" },
      ],
      summary: "뒤에 동사가 있으면 because, 명사만 있으면 because of입니다.",
    },
  },
  {
    id: "although-however",
    level: "B1",
    title: "although and however",
    titleKo: "although와 however (대조)",
    concept:
      "although와 however는 둘 다 '~이지만, 그러나'라는 대조를 나타내지만 문장 안에서 쓰는 방법이 다릅니다. although는 접속사라서 두 절을 한 문장으로 연결합니다: Although the city is expensive, I love living here.(도시가 비싸지만 나는 여기 사는 게 좋다) however는 부사라서 두 문장을 따로 쓰고, 두 번째 문장 앞에서 연결합니다: The city is expensive. However, I love living here. 의견을 말할 때 반대쪽 의견을 인정하고 내 주장을 펼치는 데 꼭 필요한 표현입니다. but보다 조금 더 격식 있어서 에세이와 발표에서 특히 자주 쓰입니다.",
    structure: {
      formulas: [
        "Although + 절, 주절 (Although it was cold, we went out.)",
        "주절 + although + 절 (We went out although it was cold.)",
        "문장. However, 문장. (It was cold. However, we went out.)",
        "문장; however, 문장. (격식체)",
      ],
      parts: [
        { label: "although", ko: "접속사: 한 문장 안에서 연결" },
        { label: "however", ko: "부사: 두 문장을 연결, 뒤에 쉼표" },
        { label: "though", ko: "although의 구어체" },
        { label: "but", ko: "가장 일반적인 대조 접속사" },
      ],
      wordOrder: "although절은 문장 앞이나 뒤에 올 수 있고, 앞에 오면 쉼표를 찍습니다. however는 보통 새 문장의 맨 앞에 쓰고 뒤에 쉼표를 찍습니다. although와 but을 한 문장에 함께 쓰지 않습니다.",
    },
    explanation: [
      {
        heading: "although: 한 문장 안에서",
        body:
          "although는 '~이긴 하지만'이라는 뜻의 접속사입니다. 예상과 다른 결과를 말할 때 씁니다: 'Although he studied hard, he failed the test.'(열심히 공부했지만 시험에 떨어졌다) 공부했으면 합격할 것이라는 예상과 반대되는 결과입니다. although절이 앞에 오면 쉼표를 찍고, 뒤에 오면 보통 쉼표 없이 씁니다: 'He failed the test although he studied hard.' 구어에서는 though를 더 자주 씁니다.",
      },
      {
        heading: "however: 두 문장 사이에서",
        body:
          "however는 앞 문장과 대조되는 새 문장을 시작할 때 씁니다. 'Online shopping is convenient. However, it can be bad for small shops.' however 뒤에는 쉼표를 찍습니다. however는 접속사가 아니므로 'Online shopping is convenient, however it can be bad …'처럼 쉼표 하나로 두 절을 잇는 것은 틀립니다. 한 문장으로 쓰고 싶으면 세미콜론(;)을 쓰거나 but을 씁니다.",
      },
      {
        heading: "although + but ✗",
        body:
          "한국어의 '~이지만, 그러나'를 그대로 옮겨 'Although it was expensive, but I bought it.'이라고 쓰는 실수가 매우 흔합니다. although 자체에 '하지만'의 뜻이 있으므로 but을 또 쓰면 안 됩니다. 'Although it was expensive, I bought it.' 또는 'It was expensive, but I bought it.' 중 하나를 고르세요. because와 so를 함께 쓰지 않는 것과 같은 원리입니다.",
      },
      {
        heading: "의견 글에서 양보하기",
        body:
          "좋은 의견 글은 반대 의견을 먼저 인정한 뒤 내 주장을 펼칩니다. 이것을 '양보'라고 합니다: 'Although some people say tourism damages the environment, I believe it helps the local economy.' 또는 'Some people say tourism damages the environment. However, I believe it helps the local economy.' 반대 의견을 인정하면 글이 공정하고 설득력 있게 들립니다. B1 쓰기와 말하기 시험에서 높은 점수를 받는 핵심 기술입니다.",
      },
    ],
    examples: [
      { en: "Although it was raining, we went for a walk.", ko: "비가 오고 있었지만 우리는 산책을 갔다.", note: "although절 앞 + 쉼표." },
      { en: "I enjoyed the movie although it was very long.", ko: "아주 길었지만 그 영화가 재미있었다.", note: "although절 뒤." },
      { en: "Cars are convenient. However, they cause pollution.", ko: "자동차는 편리하다. 그러나 오염을 일으킨다.", note: "However + 쉼표." },
      { en: "Although some people disagree, I think it's a good idea.", ko: "동의하지 않는 사람도 있지만 나는 좋은 생각이라고 본다.", note: "양보 + 주장." },
      { en: "The plan sounds good. However, it's too expensive.", ko: "그 계획은 좋아 보인다. 하지만 너무 비싸다.", note: "두 문장 대조." },
      { en: "It was cheap, though.", ko: "그래도 싸긴 했어.", note: "구어체 though (문장 끝)." },
    ],
    mistakes: [
      { wrong: "Although it was expensive, but I bought it.", right: "Although it was expensive, I bought it.", why: "although와 but을 함께 쓰지 않습니다." },
      { wrong: "It's cheap, however it's slow.", right: "It's cheap. However, it's slow.", why: "however는 접속사가 아니므로 새 문장으로 시작합니다." },
      { wrong: "However it was late, we kept working.", right: "Although it was late, we kept working.", why: "한 문장 안에서 절을 연결하는 것은 although입니다." },
      { wrong: "Although I was tired I finished the report.", right: "Although I was tired, I finished the report.", why: "although절이 앞에 오면 쉼표를 찍습니다." },
    ],
    comparison: {
      title: "although vs however",
      headers: ["although (한 문장)", "however (두 문장)"],
      rows: [
        { a: "Although it's old, it works well.", b: "It's old. However, it works well." },
        { a: "접속사, 절을 연결", b: "부사, 새 문장 앞 + 쉼표" },
        { a: "although + but ✗", b: ", however + 절 ✗" },
      ],
      summary: "한 문장 안에서 두 절을 이으면 although, 마침표로 나뉜 두 문장을 이으면 However, 입니다.",
    },
  },
  {
    id: "first-conditional",
    level: "B1",
    title: "First conditional: If it rains, we'll stay home.",
    titleKo: "1차 조건문 (현실적인 미래 가정)",
    concept:
      "1차 조건문은 앞으로 실제로 일어날 수 있는 상황과 그 결과를 말할 때 씁니다: If we recycle more, we'll reduce waste.(우리가 재활용을 더 하면 쓰레기가 줄 것이다) If you don't hurry, you'll miss the train. 형태는 If + 현재시제, will + 동사원형입니다. 앞에서 배운 제로 조건문(If you heat ice, it melts)이 '항상 참인 사실'이라면, 1차 조건문은 '특정한 미래에 일어날 가능성이 있는 일'입니다. 핵심 규칙은 if절에 미래의 일이라도 will을 쓰지 않는다는 것입니다. 약속, 경고, 협상, 계획을 말할 때 매일 쓰는 가장 실용적인 조건문입니다.",
    structure: {
      formulas: [
        "If + 주어 + 현재시제, 주어 + will + 동사원형",
        "주어 + will + 동사원형 + if + 주어 + 현재시제",
        "If + 현재시제, 명령문 (If you see him, tell him.)",
        "If + 현재시제, can / may / might + 동사원형",
      ],
      parts: [
        { label: "if절", ko: "조건: 현재시제 (will ✗)" },
        { label: "주절", ko: "결과: will / won't + 동사원형" },
        { label: "unless", ko: "= if … not" },
        { label: "쉼표", ko: "if절이 앞에 오면 쉼표" },
      ],
      wordOrder: "if절이 앞에 오면 쉼표를 찍습니다: If it rains, we'll stay home. 뒤에 오면 쉼표가 필요 없습니다: We'll stay home if it rains. 대화에서는 축약형 I'll, you'll, it'll, won't를 씁니다.",
    },
    explanation: [
      {
        heading: "현실적인 미래 가능성",
        body:
          "1차 조건문은 일어날 가능성이 충분한 일에 씁니다. 'If it's sunny tomorrow, we'll go to the beach.'는 내일 날씨가 맑을 수 있다는 현실적인 계획입니다. 'If I win the lottery …'처럼 거의 불가능한 일은 나중에 배울 2차 조건문(If I won …, I would …)으로 말하는 것이 자연스럽습니다. 따라서 1차와 2차 조건문의 선택은 말하는 사람이 그 일을 얼마나 현실적으로 보는지에 달려 있습니다.",
      },
      {
        heading: "if절에는 will을 쓰지 않는다",
        body:
          "한국어로 '내일 비가 오면'은 미래의 일이니 'If it will rain tomorrow'라고 말하고 싶어집니다. 하지만 영어에서는 if절이 이미 미래 상황을 가정하고 있으므로 현재시제를 씁니다: 'If it rains tomorrow, …' will은 결과를 말하는 주절에만 씁니다. 이 규칙은 when, as soon as, before, after, until, unless로 시작하는 절에도 똑같이 적용됩니다. B1 시험에서 가장 자주 나오는 실수 중 하나입니다.",
      },
      {
        heading: "약속, 경고, 협상",
        body:
          "1차 조건문은 실생활에서 기능이 분명합니다. 약속: 'If you help me, I'll buy you dinner.' 경고: 'If you touch that, you'll get burned.' 협상: 'If you lower the price, I'll buy two.' 위협이나 경고는 unless로도 자주 말합니다: 'Unless you leave now, you'll be late.' 상황에 맞게 억양을 바꾸면 같은 문장도 친절한 약속이 되거나 강한 경고가 됩니다.",
      },
      {
        heading: "will 대신 다른 조동사",
        body:
          "결과가 확실하지 않으면 will 대신 may, might, could를 쓸 수 있습니다: 'If we don't act now, the problem might get worse.' 가능하다는 뜻이면 can: 'If you finish early, you can go home.' 지시나 조언이면 명령문이나 should: 'If you feel sick, see a doctor.' / 'If you're tired, you should rest.' 기본 틀(If + 현재시제)은 그대로 두고 결과 부분만 바꾸면 됩니다.",
      },
    ],
    examples: [
      { en: "If we recycle more, we'll reduce waste.", ko: "재활용을 더 하면 쓰레기가 줄 것이다.", note: "현실적인 결과." },
      { en: "If it rains tomorrow, the festival will be cancelled.", ko: "내일 비가 오면 축제가 취소될 것이다.", note: "if절은 현재시제." },
      { en: "You'll miss the bus if you don't hurry.", ko: "서두르지 않으면 버스를 놓칠 거야.", note: "if절이 뒤 = 쉼표 없음." },
      { en: "If you help me, I'll buy you dinner.", ko: "도와주면 저녁 살게.", note: "약속." },
      { en: "If we don't act now, it might be too late.", ko: "지금 행동하지 않으면 너무 늦을지도 모른다.", note: "will 대신 might." },
      { en: "If you see Jisu, tell her to call me.", ko: "지수를 보면 나한테 전화하라고 해 줘.", note: "결과 = 명령문." },
    ],
    mistakes: [
      { wrong: "If it will rain, we'll stay home.", right: "If it rains, we'll stay home.", why: "if절에는 will을 쓰지 않습니다." },
      { wrong: "If you study hard, you pass the exam.", right: "If you study hard, you'll pass the exam.", why: "특정한 미래 결과에는 will이 필요합니다." },
      { wrong: "If I will see her, I tell her.", right: "If I see her, I'll tell her.", why: "will의 위치가 반대입니다." },
      { wrong: "If we don't hurry we'll be late.", right: "If we don't hurry, we'll be late.", why: "if절이 앞에 오면 쉼표." },
    ],
    comparison: {
      title: "제로 조건문 vs 1차 조건문",
      headers: ["제로 (항상 사실)", "1차 (특정한 미래)"],
      rows: [
        { a: "If you heat ice, it melts.", b: "If it's hot tomorrow, the ice cream will melt." },
        { a: "If + 현재, 현재", b: "If + 현재, will + 동사" },
        { a: "과학, 규칙, 습관", b: "계획, 약속, 경고" },
      ],
      summary: "늘 그런 일은 현재 + 현재, 앞으로 일어날 수 있는 한 번의 일은 현재 + will입니다.",
    },
  },
  {
    id: "future-time-clauses",
    level: "B1",
    title: "Future time clauses: when, as soon as, before, until",
    titleKo: "미래 시간절 (when, as soon as, until)",
    concept:
      "미래의 일을 말하면서 '~하면, ~하자마자, ~하기 전에, ~할 때까지' 같은 시간 표현을 붙일 때도 if절과 같은 규칙이 적용됩니다. 시간 접속사(when, as soon as, before, after, until) 뒤에는 미래의 일이라도 현재시제를 씁니다: I'll call you as soon as I arrive.(도착하자마자 전화할게) We'll wait until the rain stops.(비가 그칠 때까지 기다릴 거야) 주절에는 will, be going to, 명령문을 씁니다. 한국어의 '도착하면, 끝나면'을 그대로 미래형으로 옮기는 실수를 막는 것이 이 단원의 목표입니다. 완료된 뒤를 강조하고 싶으면 현재완료를 쓸 수도 있습니다: I'll call you when I've finished.",
    structure: {
      formulas: [
        "will + 동사, when + 현재시제 (I'll tell him when he arrives.)",
        "As soon as + 현재시제, will + 동사 (As soon as I get home, I'll text you.)",
        "명령문 + before / after + 현재시제 (Turn off the lights before you leave.)",
        "will + 동사 + until + 현재시제 (I'll wait until you come.)",
      ],
      parts: [
        { label: "when", ko: "~할 때, ~하면 (확실한 일)" },
        { label: "as soon as", ko: "~하자마자" },
        { label: "before / after", ko: "~하기 전에 / ~한 후에" },
        { label: "until", ko: "~할 때까지" },
      ],
      wordOrder: "시간절은 앞이나 뒤에 올 수 있고, 앞에 오면 쉼표를 찍습니다. 시간절 안에는 will을 쓰지 않습니다: as soon as I will arrive (✗) → as soon as I arrive.",
    },
    explanation: [
      {
        heading: "시간절도 현재시제",
        body:
          "'I'll call you when I will get home.'은 한국어 '집에 도착하면 전화할게'를 그대로 옮긴 틀린 문장입니다. 영어에서는 when 뒤에 현재시제를 써서 'when I get home'이라고 합니다. 미래라는 정보는 주절의 will이 이미 전달하고 있기 때문입니다. as soon as, before, after, until, once도 마찬가지입니다. 'Wait here until I come back.', 'I'll start dinner after the guests arrive.'",
      },
      {
        heading: "if와 when의 차이 복습",
        body:
          "미래 문장에서 if와 when의 차이는 확실성입니다. 'When I finish work, I'll call you.'는 일이 끝나는 것이 확실하다는 뜻입니다. 'If I finish work early, I'll call you.'는 일찍 끝날지 모른다는 뜻입니다. 두 경우 모두 절 안에는 현재시제를 씁니다. 실수로 if와 when을 바꾸면 '일이 끝날지 모르겠지만…'처럼 이상한 뉘앙스가 생길 수 있으니 주의하세요.",
      },
      {
        heading: "as soon as와 until",
        body:
          "as soon as는 '~하자마자 곧바로'라는 뜻으로 when보다 빠르고 급한 느낌입니다: 'Text me as soon as you land.' until은 어떤 상태가 계속되다가 멈추는 시점을 말합니다: 'Stay inside until the storm passes.' until 뒤에는 긍정문을 씁니다. 'until the storm doesn't pass'(✗)처럼 부정을 넣지 않습니다. '~할 때까지 ~하지 않다'는 주절을 부정으로 만듭니다: 'I won't leave until you say sorry.'",
      },
      {
        heading: "현재완료로 '다 끝낸 뒤'",
        body:
          "시간절에서 어떤 일이 완전히 끝난 뒤라는 점을 강조하고 싶으면 현재완료를 쓸 수 있습니다: 'I'll lend you the book when I've finished it.'(다 읽고 나면 빌려줄게) 'You can go out after you've done your homework.' 현재시제를 써도 뜻은 거의 같지만, 현재완료는 '완료'를 더 분명하게 보여 줍니다. 이것도 미래의 일이지만 will을 쓰지 않는다는 점은 같습니다.",
      },
    ],
    examples: [
      { en: "I'll call you as soon as I arrive.", ko: "도착하자마자 전화할게.", note: "as soon as + 현재." },
      { en: "When the meeting finishes, we'll have lunch.", ko: "회의가 끝나면 점심 먹을 거야.", note: "확실한 일 = when." },
      { en: "Turn off the lights before you leave.", ko: "나가기 전에 불을 꺼.", note: "명령문 + before." },
      { en: "We'll wait here until the rain stops.", ko: "비가 그칠 때까지 여기서 기다릴 거야.", note: "until + 긍정문." },
      { en: "I won't leave until you say sorry.", ko: "네가 사과할 때까지 안 갈 거야.", note: "~할 때까지 ~않다." },
      { en: "I'll lend you the book when I've finished it.", ko: "다 읽으면 책 빌려줄게.", note: "완료 강조." },
    ],
    mistakes: [
      { wrong: "I'll call you when I will get home.", right: "I'll call you when I get home.", why: "시간절에는 미래라도 현재시제." },
      { wrong: "As soon as she will arrive, we'll start.", right: "As soon as she arrives, we'll start.", why: "as soon as 뒤에는 현재시제." },
      { wrong: "Wait here until I don't come back.", right: "Wait here until I come back.", why: "until 뒤에는 긍정문." },
      { wrong: "Before you will go, close the window.", right: "Before you go, close the window.", why: "before 뒤에도 현재시제." },
    ],
    comparison: {
      title: "시간절 vs 주절",
      headers: ["시간절 (현재시제)", "주절 (will / 명령문)"],
      rows: [
        { a: "when I get home", b: "I'll call you" },
        { a: "as soon as it stops raining", b: "we'll go out" },
        { a: "until you finish", b: "don't leave" },
      ],
      summary: "when, as soon as, before, after, until 뒤에는 현재시제, 미래는 주절에서만 표현합니다.",
    },
  },
  {
    id: "may-might",
    level: "B1",
    title: "may and might for possibility",
    titleKo: "may와 might (가능성)",
    concept:
      "may와 might는 '~일지도 모른다, ~할 수도 있다'는 가능성을 나타냅니다: It might rain this afternoon.(오후에 비가 올지도 몰라) I may be late tonight.(오늘 밤 늦을 수도 있어) will이 '확실히 ~할 것이다'라면, may와 might는 '확실하지 않지만 가능성이 있다'는 뜻입니다. 두 단어의 차이는 아주 작아서 대부분의 경우 바꿔 써도 됩니다. 일반적으로 might가 조금 더 불확실하고 구어에서 더 자주 쓰이며, may는 조금 더 격식 있게 들립니다. 조동사이므로 뒤에 동사원형이 오고, 3인칭 단수에도 -s를 붙이지 않습니다. 환경 문제처럼 미래를 예측할 때 확신의 정도를 조절하는 데 꼭 필요합니다.",
    structure: {
      formulas: [
        "주어 + may / might + 동사원형 (It might rain.)",
        "주어 + may not / might not + 동사원형 (He might not come.)",
        "If + 현재시제, 주어 + might + 동사원형",
        "확신의 정도: will > probably will > may / might > probably won't > won't",
      ],
      parts: [
        { label: "will", ko: "확실함 (100%)" },
        { label: "may", ko: "가능성 있음 (약 50%), 조금 격식" },
        { label: "might", ko: "가능성 있음 (50% 이하), 구어에서 흔함" },
        { label: "may not / might not", ko: "~하지 않을지도 모른다" },
      ],
      wordOrder: "may / might 뒤에는 동사원형을 씁니다(She might comes ✗). 부정은 may not, might not이고 축약형 mayn't는 쓰지 않습니다. 의문문에서 가능성을 물을 때는 보통 'Do you think …?'를 씁니다: Do you think it'll rain?",
    },
    explanation: [
      {
        heading: "will과 may / might의 차이",
        body:
          "'It will rain tomorrow.'는 비가 온다고 확신하는 말입니다. 'It may rain tomorrow.'나 'It might rain tomorrow.'는 비가 올 가능성이 있지만 확실하지 않다는 말입니다. 일기 예보나 미래 예측에서 확신의 정도를 정확하게 표현하는 것이 중요합니다. 너무 확신하는 표현(will)만 쓰면 과장처럼 들리고, 반대로 모든 문장에 might를 쓰면 자신감 없게 들립니다. 증거가 얼마나 강한지에 따라 선택하세요.",
      },
      {
        heading: "may와 might, 무엇이 다를까?",
        body:
          "현대 영어에서 가능성을 말할 때 may와 might는 거의 같은 뜻입니다. 'I may go.' = 'I might go.' 다만 might가 조금 더 약한 가능성을 나타내고, 일상 대화에서는 might를 더 자주 씁니다. may는 공식 발표나 글에서 자주 보입니다: 'Some flights may be delayed.' 또 may는 '~해도 된다'는 허락의 뜻도 있습니다: 'You may leave now.' 따라서 가능성을 말할 때 헷갈림을 피하고 싶으면 might가 더 안전합니다.",
      },
      {
        heading: "부정과 형태",
        body:
          "may와 might는 조동사이므로 형태가 변하지 않습니다. 'She mights come'(✗), 'He may comes'(✗)가 아니라 'She might come', 'He may come'입니다. 부정은 not을 붙입니다: 'I might not have time.', 'It may not be true.' might not은 '~하지 않을지도 모른다'는 뜻이고, can't(~일 리가 없다)처럼 강한 부정이 아닙니다. 'He might not come.'은 '그는 안 올지도 몰라'입니다.",
      },
      {
        heading: "조건문과 함께",
        body:
          "1차 조건문의 결과가 확실하지 않을 때 will 대신 might를 쓰면 더 정확합니다: 'If we don't reduce plastic, many sea animals might die.' 'If you leave now, you might catch the last bus.' 이렇게 하면 결과가 가능성일 뿐이라는 점을 보여 줄 수 있습니다. 환경, 건강, 경제처럼 미래가 불확실한 주제를 토론할 때 특히 유용합니다.",
      },
    ],
    examples: [
      { en: "It might rain this afternoon. Take an umbrella.", ko: "오후에 비가 올지도 몰라. 우산 가져가.", note: "구어체 might." },
      { en: "Some trains may be delayed due to the snow.", ko: "눈 때문에 일부 열차가 지연될 수 있습니다.", note: "공식 안내 may." },
      { en: "I might not come to the party. I'm really busy.", ko: "파티에 못 갈지도 몰라. 정말 바빠.", note: "might not." },
      { en: "If we don't act now, some animals might disappear.", ko: "지금 행동하지 않으면 일부 동물이 사라질지도 모른다.", note: "조건문 + might." },
      { en: "She may be at home. Try calling her.", ko: "그녀는 집에 있을지도 몰라. 전화해 봐.", note: "현재 가능성." },
      { en: "We'll probably go, but we might change our plans.", ko: "아마 갈 텐데 계획이 바뀔 수도 있어.", note: "확신의 정도 조절." },
    ],
    mistakes: [
      { wrong: "It mights rain tomorrow.", right: "It might rain tomorrow.", why: "조동사에는 -s를 붙이지 않습니다." },
      { wrong: "She may comes later.", right: "She may come later.", why: "조동사 뒤에는 동사원형." },
      { wrong: "Maybe it will might rain.", right: "It might rain. / Maybe it will rain.", why: "will과 might를 함께 쓰지 않습니다." },
      { wrong: "I might to go to the gym.", right: "I might go to the gym.", why: "might 뒤에 to를 쓰지 않습니다." },
    ],
    comparison: {
      title: "maybe vs may / might",
      headers: ["maybe (부사, 문장 앞)", "may / might (조동사, 동사 앞)"],
      rows: [
        { a: "Maybe it will rain.", b: "It might rain." },
        { a: "Maybe I'm wrong.", b: "I may be wrong." },
        { a: "Maybe he won't come.", b: "He might not come." },
      ],
      summary: "maybe는 문장 앞에 오는 부사, may / might는 동사 앞에 오는 조동사입니다. 뜻은 비슷합니다.",
    },
  },
  {
    id: "defining-relative-clauses",
    level: "B1",
    title: "Defining relative clauses: who, which, that",
    titleKo: "제한적 관계절 (who, which, that)",
    concept:
      "관계절은 명사 뒤에 붙어 '어떤' 사람이나 사물인지 설명하는 문장 조각입니다: A dishwasher is a machine that washes dishes.(식기세척기는 접시를 씻는 기계다) The woman who lives next door is a doctor.(옆집에 사는 여자는 의사다) 한국어는 '접시를 씻는 기계'처럼 꾸미는 말이 명사 앞에 오지만, 영어는 명사를 먼저 말하고 그 뒤에 who, which, that으로 시작하는 설명을 붙입니다. 사람은 who 또는 that, 사물과 동물은 which 또는 that을 씁니다. '제한적'이라는 말은 이 정보가 없으면 누구·무엇을 말하는지 알 수 없는 필수 정보라는 뜻이라서 쉼표를 찍지 않습니다.",
    structure: {
      formulas: [
        "사람 + who / that + 동사 (the man who fixed my car)",
        "사물 + which / that + 동사 (a phone that has two screens)",
        "사람·사물 + who / which / that + 주어 + 동사 (the book that I bought)",
        "관계절 안에서는 대명사를 반복하지 않음 (the book that I bought it ✗)",
      ],
      parts: [
        { label: "who", ko: "사람" },
        { label: "which", ko: "사물, 동물" },
        { label: "that", ko: "사람·사물 모두 (구어에서 가장 흔함)" },
        { label: "쉼표 없음", ko: "필수 정보 = 제한적 관계절" },
      ],
      wordOrder: "관계절은 꾸미는 명사 바로 뒤에 옵니다. 주어를 꾸미면 관계절이 끝난 뒤에 본동사가 옵니다: The man who called you is my boss. 이때 관계절 끝에서 문장이 끝난 것처럼 끊지 않도록 주의하세요.",
    },
    explanation: [
      {
        heading: "명사 먼저, 설명은 뒤에",
        body:
          "한국어는 '어제 내가 산 책'처럼 설명이 명사 앞에 오지만, 영어는 'the book (that) I bought yesterday'처럼 명사가 먼저 나오고 설명이 뒤따릅니다. 이 순서가 익숙하지 않아 한국어 화자는 관계절을 피하고 짧은 문장을 여러 개 쓰는 경향이 있습니다: 'I have a friend. She lives in Busan.' 관계절을 쓰면 'I have a friend who lives in Busan.'처럼 한 문장으로 자연스럽게 연결할 수 있습니다. 정의와 설명이 필요한 B1 수준에서 꼭 익혀야 할 구조입니다.",
      },
      {
        heading: "who, which, that 고르기",
        body:
          "사람에게는 who, 사물과 동물에게는 which를 씁니다. that은 사람과 사물 모두에 쓸 수 있고 대화에서 가장 흔합니다. 'a person who/that helps others', 'a tool which/that opens bottles'. 사물에 who를 쓰거나('a phone who …') 사람에게 which를 쓰는('a teacher which …') 실수를 주의하세요. 애완동물처럼 사람처럼 여기는 동물에는 who를 쓰기도 합니다.",
      },
      {
        heading: "관계절 안의 주어와 목적어",
        body:
          "관계대명사가 관계절의 주어 역할을 할 수도 있고 목적어 역할을 할 수도 있습니다. 주어일 때: 'the man who called me'(그 남자가 전화했다). 목적어일 때: 'the man (who) I called'(내가 그 남자에게 전화했다). 목적어 역할을 할 때 가장 흔한 실수는 대명사를 한 번 더 쓰는 것입니다: 'the book that I bought it'(✗). 관계대명사 that이 이미 it의 역할을 하므로 it을 빼야 합니다.",
      },
      {
        heading: "쉼표를 찍지 않는 이유",
        body:
          "'The students who studied hard passed.'는 '열심히 공부한 학생들은 합격했다'로, 그렇지 않은 학생도 있다는 뜻을 포함합니다. 관계절이 어떤 학생인지 '제한'해 주므로 쉼표를 쓰지 않습니다. 반대로 'My mother, who is a nurse, works at night.'처럼 이미 누구인지 아는 사람에게 추가 정보를 덧붙일 때는 쉼표를 쓰고 that을 쓸 수 없습니다(비제한적 관계절, 다음 단계에서 배움). B1에서는 먼저 쉼표 없는 제한적 관계절을 정확히 쓰는 데 집중하세요.",
      },
    ],
    examples: [
      { en: "A dishwasher is a machine that washes dishes.", ko: "식기세척기는 접시를 씻는 기계다.", note: "사물 + that (주어)." },
      { en: "The woman who lives next door is a doctor.", ko: "옆집에 사는 여자는 의사다.", note: "사람 + who." },
      { en: "I lost the umbrella which you gave me.", ko: "네가 준 우산을 잃어버렸어.", note: "사물 + which (목적어)." },
      { en: "He's the teacher that everyone likes.", ko: "그는 모두가 좋아하는 선생님이다.", note: "사람 + that (목적어)." },
      { en: "Do you know anyone who speaks Spanish?", ko: "스페인어 하는 사람 알아?", note: "anyone + who." },
      { en: "The bus that goes to the airport leaves every hour.", ko: "공항에 가는 버스는 매시간 출발한다.", note: "주어 + 관계절 + 본동사." },
    ],
    mistakes: [
      { wrong: "This is the phone who I bought.", right: "This is the phone that/which I bought.", why: "사물에는 which / that." },
      { wrong: "This is the book that I read it.", right: "This is the book that I read.", why: "관계대명사가 목적어 역할을 하므로 it을 빼야 합니다." },
      { wrong: "I have a friend lives in Busan.", right: "I have a friend who lives in Busan.", why: "주어 역할의 관계대명사는 생략할 수 없습니다." },
      { wrong: "The man who called you, is my boss.", right: "The man who called you is my boss.", why: "제한적 관계절에는 쉼표를 찍지 않습니다." },
    ],
    comparison: {
      title: "한국어 vs 영어 어순",
      headers: ["한국어 (설명 + 명사)", "영어 (명사 + 관계절)"],
      rows: [
        { a: "옆집에 사는 여자", b: "the woman who lives next door" },
        { a: "접시를 씻는 기계", b: "a machine that washes dishes" },
        { a: "내가 어제 산 책", b: "the book (that) I bought yesterday" },
      ],
      summary: "영어는 명사를 먼저 말하고 who / which / that으로 설명을 뒤에 붙입니다.",
    },
  },
  {
    id: "where-whose",
    level: "B1",
    title: "where and whose in relative clauses",
    titleKo: "관계부사 where와 소유격 whose",
    concept:
      "관계절은 who, which, that 외에도 where와 whose로 시작할 수 있습니다. where는 장소를 꾸미며 '~하는 곳'이라는 뜻입니다: This is the café where we first met.(여기가 우리가 처음 만난 카페야) whose는 소유를 나타내며 '그 사람(것)의 ~가 …한'이라는 뜻입니다: I have a friend whose father is a pilot.(아버지가 조종사인 친구가 있어) where 뒤에는 주어와 동사가 모두 있는 완전한 절이 오고, whose 뒤에는 반드시 명사가 옵니다. 박물관 안내, 정의, 인물 소개처럼 정보를 압축해서 전달할 때 매우 유용합니다.",
    structure: {
      formulas: [
        "장소 + where + 주어 + 동사 (the city where I was born)",
        "사람·사물 + whose + 명사 + 동사 (a woman whose son is famous)",
        "장소 + which/that + 주어 + 동사 + 전치사 (the city that I live in)",
        "the place / the house / the room + where …",
      ],
      parts: [
        { label: "where", ko: "장소: ~하는 곳 (= in which)" },
        { label: "whose", ko: "소유: ~의 (+ 명사)" },
        { label: "who's", ko: "who is의 축약 (whose와 다름)" },
        { label: "완전한 절", ko: "where 뒤에는 주어 + 동사" },
      ],
      wordOrder: "where 뒤에는 빠진 것이 없는 완전한 절이 옵니다: the town where I grew up. 장소 명사라도 관계절에 목적어나 주어가 빠져 있으면 which/that을 씁니다: the museum that we visited (visit의 목적어가 빠짐).",
    },
    explanation: [
      {
        heading: "where: 장소를 꾸미기",
        body:
          "where는 장소 명사 뒤에서 '그곳에서 무슨 일이 일어나는지' 설명합니다. 'This is the hospital where I was born.'(내가 태어난 병원) 'Is there a shop where I can buy stamps?'(우표를 살 수 있는 가게가 있나요?) where는 'in which, at which'와 같은 뜻이라서 'the city in which I live'라고 쓸 수도 있지만, 일상에서는 where나 'the city (that) I live in'이 훨씬 자연스럽습니다.",
      },
      {
        heading: "where vs which: 빠진 것이 있는가?",
        body:
          "장소 명사 뒤라고 무조건 where를 쓰는 것은 아닙니다. 관계절 안에 주어나 목적어가 빠져 있으면 which / that을 씁니다. 'This is the museum which we visited.'에서 visited의 목적어(the museum)가 빠져 있으므로 which입니다. 'This is the museum where we saw the dinosaur.'에서는 we saw the dinosaur가 완전하므로 where입니다. 관계절만 떼어 내서 문장이 완전한지 확인하면 쉽게 고를 수 있습니다.",
      },
      {
        heading: "whose: 소유 관계",
        body:
          "whose는 앞의 명사가 뒤의 명사를 '가지고 있다'는 관계를 나타냅니다. 'I met a man whose car was stolen.'은 'I met a man. His car was stolen.'을 합친 문장입니다. his가 whose로 바뀌고 앞으로 이동했습니다. 사람뿐 아니라 사물에도 쓸 수 있습니다: 'a company whose products are popular'. whose 뒤에는 반드시 명사가 와야 합니다(whose car, whose name, whose idea).",
      },
      {
        heading: "whose vs who's",
        body:
          "whose와 who's는 발음이 /huːz/로 똑같아 철자 실수가 매우 흔합니다. who's는 'who is' 또는 'who has'의 축약입니다: 'Who's calling?'(누가 전화했어?), 'the girl who's been to Japan'. whose는 소유입니다: 'the girl whose brother plays soccer'. 뒤에 명사가 오면 whose, 동사(is, has, -ing)가 오면 who's라고 생각하면 됩니다.",
      },
    ],
    examples: [
      { en: "This is the café where we first met.", ko: "여기가 우리가 처음 만난 카페야.", note: "장소 + where + 완전한 절." },
      { en: "I want to live in a city where I can walk everywhere.", ko: "어디든 걸어갈 수 있는 도시에 살고 싶어.", note: "where + 주어 + 동사." },
      { en: "I have a friend whose father is a pilot.", ko: "아버지가 조종사인 친구가 있어.", note: "whose + 명사." },
      { en: "Edison was the inventor whose light bulb changed the world.", ko: "에디슨은 전구로 세상을 바꾼 발명가였다.", note: "whose + 명사구." },
      { en: "This is the museum that we visited last year.", ko: "이곳이 작년에 우리가 방문한 박물관이다.", note: "목적어가 빠짐 = that." },
      { en: "Who's the man whose bag is on my seat?", ko: "내 자리에 가방을 둔 남자는 누구야?", note: "who's (= who is) vs whose." },
    ],
    mistakes: [
      { wrong: "This is the town which I grew up.", right: "This is the town where I grew up.", why: "I grew up은 완전한 절이므로 where (또는 that I grew up in)." },
      { wrong: "This is the museum where we visited.", right: "This is the museum that/which we visited.", why: "visited의 목적어가 빠졌으므로 which / that." },
      { wrong: "I know a girl who's mother is a singer.", right: "I know a girl whose mother is a singer.", why: "소유는 whose. who's = who is." },
      { wrong: "She's the woman whose is a doctor.", right: "She's the woman who is a doctor.", why: "whose 뒤에는 명사가 필요합니다." },
    ],
    comparison: {
      title: "where vs which / that",
      headers: ["where + 완전한 절", "which / that + 불완전한 절"],
      rows: [
        { a: "the park where we played soccer", b: "the park that we visited" },
        { a: "the hotel where I stayed", b: "the hotel which has a pool" },
        { a: "(in which = where)", b: "(주어나 목적어가 빠짐)" },
      ],
      summary: "관계절이 완전하면 where, 주어나 목적어가 빠져 있으면 which / that입니다. 소유는 whose + 명사.",
    },
  },
  {
    id: "omitting-relative-pronoun",
    level: "B1",
    title: "Omitting the relative pronoun",
    titleKo: "관계대명사 생략",
    concept:
      "관계대명사가 관계절 안에서 목적어 역할을 할 때는 생략할 수 있습니다: The movie (that) we watched was great.(우리가 본 영화는 훌륭했다) the movie 뒤에 바로 주어 we가 오므로 that이 없어도 뜻이 분명합니다. 원어민은 대화에서 목적격 관계대명사를 생략하는 경우가 훨씬 많습니다. 반대로 관계대명사가 주어 역할을 할 때는 생략할 수 없습니다: The man who called me (who 생략 ✗). 듣기에서 명사 바로 뒤에 주어 + 동사가 이어지면 '생략된 관계절'이라고 알아차리는 것이 중요하고, 말하기에서는 생략해서 더 자연스럽고 빠르게 말할 수 있습니다.",
    structure: {
      formulas: [
        "명사 + (that/which/who) + 주어 + 동사 → 생략 가능",
        "명사 + who/which/that + 동사 → 생략 불가",
        "명사 + 주어 + 동사 + 전치사 (the person I talked to)",
        "확인법: 관계사 바로 뒤에 주어가 오면 생략 가능",
      ],
      parts: [
        { label: "목적격", ko: "생략 가능: the book (that) I read" },
        { label: "주격", ko: "생략 불가: the book that changed my life" },
        { label: "전치사 끝", ko: "the girl I sat next to" },
        { label: "whose / where", ko: "생략하지 않음" },
      ],
      wordOrder: "생략된 관계절은 명사 + 주어 + 동사의 순서가 됩니다: the food my mom makes. 전치사가 있는 경우 대화에서는 전치사를 관계절 끝에 둡니다: the music I listen to (the music to which I listen은 아주 격식 있는 표현).",
    },
    explanation: [
      {
        heading: "생략할 수 있는 경우",
        body:
          "관계대명사 바로 뒤에 새로운 주어(I, you, she, my friend 등)가 오면 그 관계대명사는 목적어 역할을 하는 것이므로 생략할 수 있습니다. 'The pizza that we ordered was cold.' → 'The pizza we ordered was cold.' 'Is this the bag which you lost?' → 'Is this the bag you lost?' 'She's the person who I trust most.' → 'She's the person I trust most.' 대화에서는 생략한 형태가 더 자연스럽게 들립니다.",
      },
      {
        heading: "생략할 수 없는 경우",
        body:
          "관계대명사 바로 뒤에 동사가 오면 그 관계대명사는 주어 역할을 하므로 생략할 수 없습니다. 'The man who lives upstairs is noisy.'에서 who를 빼면 'The man lives upstairs is noisy.'가 되어 동사가 두 개인 틀린 문장이 됩니다. 'a machine that makes coffee'에서도 that을 뺄 수 없습니다. 또 whose와 where는 생략하지 않습니다.",
      },
      {
        heading: "전치사가 끝에 오는 관계절",
        body:
          "생략된 관계절에서 전치사는 동사 뒤, 관계절 끝에 남습니다. 'the girl I sat next to'(내가 옆에 앉았던 여자), 'the music I listen to'(내가 듣는 음악), 'the house we live in'(우리가 사는 집). 한국어 화자는 전치사를 빠뜨리기 쉽습니다: 'the music I listen'(✗). listen to, talk to, live in, look for처럼 동사와 짝을 이루는 전치사를 그대로 남겨 두세요.",
      },
      {
        heading: "듣기에서 알아차리기",
        body:
          "원어민 대화에서는 관계대명사가 거의 생략되기 때문에, 명사 뒤에 갑자기 주어 + 동사가 나오면 '관계절이구나'하고 알아차려야 합니다. 'The guy I met yesterday called me.'는 'The guy (that) I met yesterday / called me.'로 끊어 들어야 합니다. 'The guy I met'에서 문장이 끝났다고 생각하면 뒤의 called me를 이해할 수 없습니다. 긴 주어 뒤에서 본동사를 찾는 연습을 하세요.",
      },
    ],
    examples: [
      { en: "The movie we watched last night was amazing.", ko: "어젯밤 우리가 본 영화는 놀라웠어.", note: "that 생략." },
      { en: "Is this the bag you were looking for?", ko: "이게 네가 찾던 가방이야?", note: "전치사 for가 끝에." },
      { en: "She's the person I trust most.", ko: "그녀는 내가 가장 믿는 사람이야.", note: "who 생략." },
      { en: "The man who lives upstairs plays the drums.", ko: "위층에 사는 남자는 드럼을 친다.", note: "주격 = 생략 불가." },
      { en: "Everything you said is true.", ko: "네가 말한 모든 것이 사실이야.", note: "everything + (that) 생략." },
      { en: "The guy I met yesterday called me.", ko: "어제 만난 남자가 나한테 전화했어.", note: "듣기: 본동사 called 찾기." },
    ],
    mistakes: [
      { wrong: "The man lives next door is friendly.", right: "The man who lives next door is friendly.", why: "주격 관계대명사는 생략할 수 없습니다." },
      { wrong: "This is the music I listen.", right: "This is the music I listen to.", why: "listen to의 전치사를 남겨야 합니다." },
      { wrong: "The food my mom makes it is delicious.", right: "The food my mom makes is delicious.", why: "관계절 안에서 목적어(it)를 반복하지 않습니다." },
      { wrong: "I know a girl brother is a chef.", right: "I know a girl whose brother is a chef.", why: "whose는 생략할 수 없습니다." },
    ],
    comparison: {
      title: "생략 가능 vs 불가능",
      headers: ["생략 가능 (뒤에 주어)", "생략 불가 (뒤에 동사)"],
      rows: [
        { a: "the book (that) I bought", b: "the book that won the prize" },
        { a: "the people (who) we met", b: "the people who helped us" },
        { a: "the city (that) she lives in", b: "the city where she lives (where 생략 ✗)" },
      ],
      summary: "관계대명사 바로 뒤에 주어가 있으면 생략할 수 있고, 동사가 있으면 생략할 수 없습니다.",
    },
  },
  {
    id: "for-since-already-yet",
    level: "B1",
    title: "for, since, already, yet, just",
    titleKo: "현재완료와 함께 쓰는 for·since·already·yet·just",
    concept:
      "현재완료(have/has + 과거분사)는 과거와 현재를 연결하는 시제라서, 시간의 길이나 완료 여부를 나타내는 표현과 함께 자주 쓰입니다. for는 기간(for three years), since는 시작 시점(since 2020)을 나타냅니다: I've lived here for five years. = I've lived here since 2021. already는 '이미, 벌써'로 예상보다 빨리 끝난 일에, yet은 '아직 / 벌써'로 부정문과 의문문에 씁니다: I've already finished. / I haven't finished yet. / Have you finished yet? just는 '방금'입니다: I've just arrived. 한국어 '~동안, ~부터, 이미, 아직'과 비슷하지만, 위치와 쓰이는 문장 종류가 정해져 있어 정확히 익혀야 합니다.",
    structure: {
      formulas: [
        "have/has + p.p. + for + 기간 (for two hours, for ten years)",
        "have/has + p.p. + since + 시작 시점 (since Monday, since I was a child)",
        "have/has + already / just + p.p. (I've already eaten.)",
        "haven't + p.p. + yet / Have you + p.p. + yet? (I haven't eaten yet.)",
      ],
      parts: [
        { label: "for", ko: "기간의 길이: for 3 years" },
        { label: "since", ko: "시작 시점: since 2020" },
        { label: "already / just", ko: "긍정문, have와 p.p. 사이" },
        { label: "yet", ko: "부정문·의문문, 문장 끝" },
      ],
      wordOrder: "already와 just는 have와 과거분사 사이에 둡니다: I've already seen it. yet은 문장 맨 끝에 둡니다: Have you seen it yet? since 뒤에는 시점(날짜, 요일, 과거시제 절)이 오고, for 뒤에는 기간이 옵니다.",
    },
    explanation: [
      {
        heading: "for vs since",
        body:
          "for 뒤에는 '얼마나 오래'인지 기간이 옵니다: for two weeks, for a long time, for ages. since 뒤에는 '언제부터'인지 시작 시점이 옵니다: since Monday, since 2019, since last summer. 한국어 '3년 동안'은 for three years, '3년 전부터'는 since three years ago가 아니라 for three years 또는 since 2022처럼 말합니다. since 뒤에 절을 쓸 때는 과거시제를 씁니다: 'I've known her since we were children.'",
      },
      {
        heading: "How long …? 과 현재완료",
        body:
          "'How long have you lived here?'(여기 얼마나 오래 살았어?)처럼 과거에 시작해 지금도 계속되는 일의 기간을 물을 때 현재완료를 씁니다. 한국어로는 '3년째 살고 있어'라고 현재형으로 말하기 때문에 'I live here for three years.'(✗)라고 하기 쉽지만, 'I've lived here for three years.'가 맞습니다. 'How long are you here?'는 '언제까지 여기 있어?'라는 다른 뜻으로 들릴 수 있습니다.",
      },
      {
        heading: "already, just, yet",
        body:
          "already는 긍정문에서 '이미, 벌써'라는 뜻으로 예상보다 빨리 일어난 일을 말합니다: 'I've already booked the tickets.' just는 '방금, 막'입니다: 'She's just left.' yet은 부정문에서 '아직', 의문문에서 '벌써, 이제'라는 뜻입니다: 'I haven't decided yet.', 'Have you decided yet?' yet은 항상 문장 끝에 오고, already와 just는 have와 과거분사 사이에 옵니다.",
      },
      {
        heading: "과거시제와 함께 쓰지 않기",
        body:
          "for, since, already, yet, just가 있다고 무조건 현재완료를 쓰는 것은 아니지만, 이 표현들은 현재와 연결된 시간을 말하기 때문에 현재완료와 가장 잘 어울립니다. 반대로 yesterday, last year, in 2010, ago처럼 끝난 과거 시점을 말하는 표현은 현재완료와 쓰지 않습니다: 'I've seen him yesterday.'(✗) → 'I saw him yesterday.' 미국 영어에서는 대화에서 'Did you eat yet?'처럼 과거시제와 yet을 쓰기도 하지만, 시험과 글에서는 현재완료가 안전합니다.",
      },
    ],
    examples: [
      { en: "I've lived in Seoul for ten years.", ko: "나는 서울에서 10년째 살고 있다.", note: "for + 기간." },
      { en: "She's worked here since 2021.", ko: "그녀는 2021년부터 여기서 일했다.", note: "since + 시점." },
      { en: "I've known him since we were at school.", ko: "학교 다닐 때부터 그를 알았다.", note: "since + 과거시제 절." },
      { en: "We've already booked the hotel.", ko: "우리는 이미 호텔을 예약했다.", note: "already는 have와 p.p. 사이." },
      { en: "I haven't finished my report yet.", ko: "아직 보고서를 다 못 끝냈다.", note: "부정문 yet은 문장 끝." },
      { en: "Have you heard the news yet? He's just got engaged!", ko: "소식 들었어? 그가 막 약혼했대!", note: "의문문 yet / just." },
    ],
    mistakes: [
      { wrong: "I live here for three years.", right: "I've lived here for three years.", why: "과거부터 지금까지 계속된 일은 현재완료." },
      { wrong: "I've worked here since three years.", right: "I've worked here for three years.", why: "기간에는 for, 시작 시점에는 since." },
      { wrong: "I haven't yet finished it yet.", right: "I haven't finished it yet.", why: "yet은 문장 끝에 한 번만." },
      { wrong: "I've already seen it yesterday.", right: "I saw it yesterday.", why: "yesterday 같은 과거 시점은 과거시제." },
    ],
    comparison: {
      title: "for vs since",
      headers: ["for + 기간", "since + 시작 시점"],
      rows: [
        { a: "for three years", b: "since 2023" },
        { a: "for a week", b: "since last Monday" },
        { a: "for a long time", b: "since I was a child" },
      ],
      summary: "얼마나 오래(기간)는 for, 언제부터(시점)는 since. 둘 다 현재완료와 함께 씁니다.",
    },
  },
  {
    id: "present-past-passive",
    level: "B1",
    title: "Present and past passive",
    titleKo: "현재·과거 수동태 (is made / was built)",
    concept:
      "수동태는 '누가 했는지'보다 '무엇이 어떻게 되었는지'가 더 중요할 때 씁니다: Kimchi is made from cabbage.(김치는 배추로 만들어진다) This bridge was built in 1900.(이 다리는 1900년에 지어졌다) 형태는 be동사 + 과거분사(p.p.)이고, be동사로 시제를 나타냅니다. 현재 수동태는 am/is/are + p.p., 과거 수동태는 was/were + p.p.입니다. 능동태 문장의 목적어가 수동태의 주어가 됩니다: People speak English here. → English is spoken here. 뉴스, 과학, 제조 과정, 역사 설명처럼 객관적인 글에서 특히 자주 쓰입니다.",
    structure: {
      formulas: [
        "현재: am / is / are + p.p. (Cars are made in this factory.)",
        "과거: was / were + p.p. (The museum was opened in 1990.)",
        "부정: is not / was not + p.p. (It wasn't finished.)",
        "의문: Is / Was + 주어 + p.p.? (Where was it made?)",
      ],
      parts: [
        { label: "be동사", ko: "시제와 수를 나타냄" },
        { label: "과거분사 (p.p.)", ko: "동사의 3단 변화 마지막 형태" },
        { label: "능동 목적어 → 수동 주어", ko: "They built it. → It was built." },
        { label: "by + 행위자", ko: "필요할 때만" },
      ],
      wordOrder: "수동태의 주어는 동작을 받는 대상입니다. 과거분사는 규칙 동사는 -ed(made는 불규칙), 불규칙 동사는 따로 외워야 합니다: build-built-built, write-wrote-written, steal-stole-stolen, speak-spoke-spoken.",
    },
    explanation: [
      {
        heading: "능동태 vs 수동태",
        body:
          "능동태는 행동하는 사람이 주어입니다: 'Samsung makes these phones.' 수동태는 행동을 받는 대상이 주어입니다: 'These phones are made by Samsung.' 두 문장은 같은 사실을 말하지만 초점이 다릅니다. 휴대폰 자체에 대해 이야기하고 있다면 수동태가 자연스럽습니다. 한국어는 '만들어진다, 지어졌다' 같은 수동 표현이 영어만큼 많지 않아서, 한국어 화자는 영어에서도 능동태만 쓰거나 'They make it in China'처럼 막연한 주어를 넣는 경향이 있습니다.",
      },
      {
        heading: "be동사가 시제를 정한다",
        body:
          "수동태에서 과거분사는 변하지 않고 be동사가 시제를 나타냅니다. 현재: 'Rice is grown in Asia.' 과거: 'The pyramids were built 4,500 years ago.' 주어가 단수이면 is/was, 복수이면 are/were를 씁니다. 가장 흔한 실수는 be동사를 빠뜨리는 것입니다: 'This book written in 1950.'(✗) → 'This book was written in 1950.' 또 과거분사 대신 과거형을 쓰는 실수도 많습니다: 'It was wrote'(✗) → 'It was written'.",
      },
      {
        heading: "언제 수동태를 쓸까?",
        body:
          "수동태는 세 가지 경우에 특히 자연스럽습니다. 첫째, 행위자를 모르는 경우: 'My bike was stolen last night.'(누가 훔쳤는지 모름) 둘째, 행위자가 중요하지 않거나 뻔한 경우: 'The streets are cleaned every morning.'(청소부가 청소하는 것은 당연함) 셋째, 대상에 초점을 맞추고 싶은 경우: 'Hangeul was created in 1443.' 반대로 일상 대화에서 누가 했는지가 중요하면 능동태가 더 자연스럽습니다.",
      },
      {
        heading: "자동사는 수동태가 없다",
        body:
          "목적어를 갖지 않는 동사(happen, arrive, die, rain, seem 등)는 수동태로 만들 수 없습니다. 'The accident was happened.'(✗) → 'The accident happened.' 'He was died in 1990.'(✗) → 'He died in 1990.' 한국어의 '일어났다, 돌아가셨다'를 수동처럼 느껴 be동사를 붙이는 실수가 흔합니다. 수동태로 바꾸기 전에 원래 동사에 목적어가 있는지 확인하세요.",
      },
    ],
    examples: [
      { en: "Kimchi is made from cabbage and red pepper.", ko: "김치는 배추와 고춧가루로 만들어진다.", note: "현재 수동태." },
      { en: "English is spoken in many countries.", ko: "영어는 많은 나라에서 쓰인다.", note: "speak-spoke-spoken." },
      { en: "This bridge was built in 1900.", ko: "이 다리는 1900년에 지어졌다.", note: "과거 수동태." },
      { en: "My bike was stolen last night.", ko: "어젯밤 내 자전거를 도둑맞았다.", note: "행위자를 모름." },
      { en: "The streets are cleaned every morning.", ko: "거리는 매일 아침 청소된다.", note: "행위자가 뻔함." },
      { en: "Where were these photos taken?", ko: "이 사진들은 어디서 찍혔어?", note: "과거 수동태 의문문." },
    ],
    mistakes: [
      { wrong: "This book written in 1950.", right: "This book was written in 1950.", why: "수동태에는 be동사가 필요합니다." },
      { wrong: "The window was broke.", right: "The window was broken.", why: "과거형(broke)이 아니라 과거분사(broken)." },
      { wrong: "The accident was happened at 9 p.m.", right: "The accident happened at 9 p.m.", why: "happen은 목적어가 없어 수동태가 없습니다." },
      { wrong: "These cars is made in Ulsan.", right: "These cars are made in Ulsan.", why: "복수 주어에는 are." },
    ],
    comparison: {
      title: "능동태 vs 수동태",
      headers: ["능동태 (누가 했나)", "수동태 (무엇이 되었나)"],
      rows: [
        { a: "Workers build cars here.", b: "Cars are built here." },
        { a: "Someone stole my wallet.", b: "My wallet was stolen." },
        { a: "King Sejong created Hangeul.", b: "Hangeul was created by King Sejong." },
      ],
      summary: "행동하는 사람이 중요하면 능동태, 행동을 받는 대상이 중요하면 수동태(be + p.p.)입니다.",
    },
  },
  {
    id: "by-agent",
    level: "B1",
    title: "by + agent: when to use it",
    titleKo: "by + 행위자 (언제 쓰고 언제 뺄까)",
    concept:
      "수동태 문장에서 누가 그 행동을 했는지 말하고 싶으면 by + 행위자를 붙입니다: Hamlet was written by Shakespeare.(햄릿은 셰익스피어가 썼다) 하지만 실제로 쓰이는 수동태 문장의 대부분은 by를 쓰지 않습니다. 행위자를 모르거나, 중요하지 않거나, 너무 뻔하기 때문입니다: My phone was stolen.(by someone은 쓸 필요 없음) The suspect was arrested.(by the police는 뻔함) by + 행위자는 그 정보가 새롭거나 중요할 때만 씁니다. 작가, 발명가, 감독, 건축가처럼 '누가 만들었는지'가 핵심인 경우가 대표적입니다.",
    structure: {
      formulas: [
        "be + p.p. + by + 행위자 (The Mona Lisa was painted by da Vinci.)",
        "be + p.p. (행위자 생략) (The road was closed.)",
        "be + p.p. + with + 도구 (The door was opened with a key.)",
        "be made of / from / in / by (재료 / 원료 / 장소 / 만든 사람)",
      ],
      parts: [
        { label: "by + 사람·기관", ko: "누가 했는지 (중요할 때만)" },
        { label: "with + 도구", ko: "무엇으로 했는지" },
        { label: "생략", ko: "모르거나, 뻔하거나, 중요하지 않을 때" },
        { label: "by someone / people", ko: "거의 쓰지 않음" },
      ],
      wordOrder: "by + 행위자는 보통 과거분사 뒤에 옵니다. 시간·장소 표현이 함께 있으면 보통 by구가 먼저 옵니다: It was built by the Romans in the 2nd century.",
    },
    explanation: [
      {
        heading: "by는 새로운 정보일 때",
        body:
          "영어 문장은 새로운 정보를 문장 끝에 두는 경향이 있습니다. 'This song was written by a 15-year-old girl.'에서 듣는 사람이 가장 놀랄 정보는 '15살 소녀'입니다. 그래서 by구가 문장 끝에서 강조됩니다. 'Who painted this?' 'It was painted by my grandfather.'처럼 누가 했는지를 묻고 답할 때도 by를 씁니다. 반대로 행위자가 이미 알려진 정보라면 굳이 말하지 않습니다.",
      },
      {
        heading: "by를 생략하는 경우",
        body:
          "다음과 같은 경우에는 by를 쓰지 않는 것이 자연스럽습니다. 행위자를 모를 때: 'My car was damaged.' 행위자가 일반적인 사람들일 때: 'Rice is eaten all over Asia.'(by people ✗) 행위자가 뻔할 때: 'He was arrested.'(by the police는 당연함), 'The patient was operated on yesterday.'(by a doctor는 당연함) 'by someone', 'by people', 'by them'처럼 아무 정보도 없는 by구는 문장을 어색하게 만듭니다.",
      },
      {
        heading: "by vs with",
        body:
          "by는 행동을 한 사람이나 기관을 나타내고, with는 사용한 도구나 재료를 나타냅니다. 'The letter was written by my sister.'(누가) / 'The letter was written with a fountain pen.'(무엇으로) 'The cake was decorated with strawberries.'(딸기로 장식됨) 'The window was broken by a ball.'처럼 무생물이 원인일 때는 by를 쓰기도 합니다. 도구를 '사용한' 느낌이면 with, 원인이면 by라고 생각하면 됩니다.",
      },
      {
        heading: "made of, made from, made in, made by",
        body:
          "be made 뒤에는 여러 전치사가 올 수 있어 헷갈리기 쉽습니다. made of: 재료가 그대로 보임(made of glass). made from: 원료가 변형됨(made from grapes). made in: 장소(made in Korea). made by: 만든 사람이나 회사(made by hand, made by Hyundai). 제품을 소개하거나 과정을 설명할 때 이 네 가지를 정확히 구별하면 훨씬 자연스러운 영어가 됩니다.",
      },
    ],
    examples: [
      { en: "Hamlet was written by Shakespeare.", ko: "햄릿은 셰익스피어가 썼다.", note: "작가 = 중요한 정보." },
      { en: "My wallet was stolen on the subway.", ko: "지하철에서 지갑을 도둑맞았다.", note: "행위자 모름 = by 생략." },
      { en: "The thief was arrested this morning.", ko: "그 도둑은 오늘 아침 체포되었다.", note: "by the police는 뻔함." },
      { en: "The door was opened with a credit card.", ko: "그 문은 신용카드로 열렸다.", note: "도구 = with." },
      { en: "This bag is made of leather and made in Italy.", ko: "이 가방은 가죽으로 만들어졌고 이탈리아산이다.", note: "재료 of, 장소 in." },
      { en: "These cookies were made by my daughter.", ko: "이 쿠키는 내 딸이 만들었다.", note: "만든 사람 = by." },
    ],
    mistakes: [
      { wrong: "Rice is eaten by people in Asia.", right: "Rice is eaten in Asia.", why: "by people은 정보가 없어 생략합니다." },
      { wrong: "The letter was written by a pen.", right: "The letter was written with a pen.", why: "도구는 with." },
      { wrong: "This shirt is made from cotton by Vietnam.", right: "This shirt is made of cotton in Vietnam.", why: "장소는 in, 보이는 재료는 of." },
      { wrong: "He was arrested from the police.", right: "He was arrested (by the police).", why: "행위자는 by. 보통은 생략합니다." },
    ],
    comparison: {
      title: "by를 쓸까, 뺄까?",
      headers: ["by + 행위자 (중요함)", "생략 (모름·뻔함·일반)"],
      rows: [
        { a: "It was designed by a famous architect.", b: "It was built in 1990." },
        { a: "The song was sung by BTS.", b: "The song is played on the radio a lot." },
        { a: "The cake was made by my mom.", b: "Cakes are sold here." },
      ],
      summary: "누가 했는지가 새롭고 중요하면 by, 아니면 생략합니다. 도구는 with입니다.",
    },
  },
  {
    id: "modal-passive",
    level: "B1",
    title: "Passive with modals: must be done, can be used",
    titleKo: "조동사 수동태 (can be / must be / should be + p.p.)",
    concept:
      "조동사(can, must, should, will, might, have to) 뒤에 수동태를 쓸 때는 조동사 + be + 과거분사의 형태가 됩니다: This app can be used offline.(이 앱은 오프라인에서도 쓸 수 있다) Phones must be turned off during the exam.(시험 중에는 휴대폰을 꺼야 한다) The results will be announced tomorrow.(결과는 내일 발표될 것이다) 조동사 뒤에는 항상 동사원형이 오기 때문에 is, are, was가 아니라 원형 be를 씁니다. 규칙, 안내문, 설명서, 공지 사항에서 아주 자주 볼 수 있는 형태이며, 누가 해야 하는지보다 무엇이 되어야 하는지를 강조합니다.",
    structure: {
      formulas: [
        "can / could + be + p.p. (It can be recycled.)",
        "must / have to + be + p.p. (Tickets must be shown.)",
        "should + be + p.p. (Plastic should be banned.)",
        "will / might + be + p.p. (It will be finished soon.)",
      ],
      parts: [
        { label: "조동사", ko: "가능, 의무, 조언, 미래" },
        { label: "be (원형)", ko: "조동사 뒤라서 항상 be" },
        { label: "과거분사", ko: "done, used, sent, made …" },
        { label: "부정", ko: "can't / mustn't / shouldn't + be + p.p." },
      ],
      wordOrder: "조동사 + be + p.p.의 순서는 바뀌지 않습니다: must be done (must done ✗, must is done ✗). 부정은 조동사 뒤에 not: It must not be opened. 의문은 조동사가 앞으로: Can it be fixed?",
    },
    explanation: [
      {
        heading: "형태: 조동사 + be + p.p.",
        body:
          "능동태 'You must wear a helmet.'을 수동태로 바꾸면 'A helmet must be worn.'이 됩니다. 조동사 must는 그대로 두고, 그 뒤에 be + 과거분사(worn)를 붙입니다. 조동사 뒤에는 항상 원형이 오기 때문에 is나 are가 아니라 be입니다. 'It can is used'(✗), 'It must washed'(✗)처럼 be를 빠뜨리거나 바꾸는 실수가 흔합니다. have to도 같은 방식입니다: 'The form has to be signed.'",
      },
      {
        heading: "규칙과 안내문",
        body:
          "공공장소의 안내문은 거의 조동사 수동태로 쓰여 있습니다. 'Bags must be left at the entrance.'(가방은 입구에 두어야 합니다) 'Food may not be eaten in the library.' 'This medicine should be taken after meals.' 이런 문장에서는 '누가' 해야 하는지(you, visitors)보다 '무엇이' 되어야 하는지가 중요하기 때문에 수동태가 자연스럽습니다. 시험에서도 안내문을 읽고 이해하는 문제로 자주 나옵니다.",
      },
      {
        heading: "가능성과 미래",
        body:
          "can be + p.p.는 '~될 수 있다': 'Glass can be recycled many times.' 'This problem can't be solved easily.' will be + p.p.는 '~될 것이다': 'The new station will be opened next year.' might be + p.p.는 '~될지도 모른다': 'The game might be cancelled because of the rain.' 제품 설명, 뉴스, 계획을 말할 때 매우 유용합니다.",
      },
      {
        heading: "should be + p.p.로 의견 말하기",
        body:
          "사회 문제에 대한 의견을 말할 때 should be + p.p.를 쓰면 객관적이고 격식 있게 들립니다. 'Smoking should be banned in all public places.' 'More money should be spent on education.' 'Young people should be given more chances.' '정부가 ~해야 한다'고 주어를 정하지 않고도 의견을 분명하게 전달할 수 있어서 B1 쓰기 시험의 의견 글에서 특히 좋은 표현입니다.",
      },
    ],
    examples: [
      { en: "This app can be used offline.", ko: "이 앱은 오프라인에서도 사용할 수 있다.", note: "can be + p.p." },
      { en: "Phones must be turned off during the exam.", ko: "시험 중에는 휴대폰을 꺼야 한다.", note: "규칙." },
      { en: "The results will be announced tomorrow.", ko: "결과는 내일 발표될 것이다.", note: "미래 수동." },
      { en: "This medicine should be taken after meals.", ko: "이 약은 식후에 복용해야 한다.", note: "should be + p.p." },
      { en: "The match might be cancelled because of the rain.", ko: "비 때문에 경기가 취소될지도 모른다.", note: "might be + p.p." },
      { en: "More money should be spent on public transport.", ko: "대중교통에 더 많은 돈이 쓰여야 한다.", note: "의견 표현." },
    ],
    mistakes: [
      { wrong: "The form must signed by a parent.", right: "The form must be signed by a parent.", why: "조동사 뒤 수동태에는 be가 필요합니다." },
      { wrong: "It can is recycled.", right: "It can be recycled.", why: "조동사 뒤에는 원형 be." },
      { wrong: "The work will be finish tomorrow.", right: "The work will be finished tomorrow.", why: "be 뒤에는 과거분사." },
      { wrong: "Smoking should ban in parks.", right: "Smoking should be banned in parks.", why: "흡연은 금지'되는' 대상이므로 수동태." },
    ],
    comparison: {
      title: "능동 vs 조동사 수동",
      headers: ["능동태", "조동사 수동태"],
      rows: [
        { a: "You must show your ticket.", b: "Tickets must be shown." },
        { a: "We can recycle glass.", b: "Glass can be recycled." },
        { a: "They will open the station next year.", b: "The station will be opened next year." },
      ],
      summary: "조동사는 그대로, 그 뒤에 be + 과거분사. 규칙·안내·의견에서 자주 씁니다.",
    },
  },
  {
    id: "used-to",
    level: "B1",
    title: "used to for past habits and states",
    titleKo: "used to (예전에는 ~했다)",
    concept:
      "used to + 동사원형은 '예전에는 ~했는데 지금은 아니다'라는 뜻으로, 과거에 반복된 습관이나 계속된 상태를 말할 때 씁니다: I used to play outside every day.(예전엔 매일 밖에서 놀았다) There used to be a cinema here.(여기에 예전엔 영화관이 있었다) 핵심은 '지금은 더 이상 그렇지 않다'는 대비입니다. 과거시제(I played)는 과거의 사실만 말하지만, used to는 과거와 현재가 달라졌다는 느낌을 함께 전합니다. 형태는 모든 주어에 똑같이 used to이고, 부정문과 의문문에서는 did가 시제를 가져가므로 use to가 됩니다.",
    structure: {
      formulas: [
        "긍정: 주어 + used to + 동사원형 (She used to live in Busan.)",
        "부정: 주어 + didn't use to + 동사원형 (I didn't use to like coffee.)",
        "의문: Did + 주어 + use to + 동사원형? (Did you use to wear glasses?)",
        "상태: There used to be + 명사 (There used to be a park here.)",
      ],
      parts: [
        { label: "used to", ko: "과거의 습관·상태 (지금은 아님)" },
        { label: "didn't use to", ko: "did가 과거를 나타내므로 -d 없음" },
        { label: "동사원형", ko: "to 뒤에는 항상 원형" },
        { label: "any more / now", ko: "현재와의 대비를 자주 덧붙임" },
      ],
      wordOrder: "used to는 주어 바로 뒤, 동사원형 앞에 옵니다. 빈도부사는 보통 used to 앞에 둡니다: I never used to eat vegetables. 현재와 대비할 때는 '…, but now …' 또는 '… any more'를 자주 붙입니다.",
    },
    explanation: [
      {
        heading: "used to = 지금은 아닌 과거",
        body:
          "used to는 단순히 '과거에 했다'가 아니라 '예전에는 그랬는데 지금은 달라졌다'는 의미를 담습니다. 'I used to have long hair.'라고 하면 듣는 사람은 자동으로 '지금은 머리가 짧구나'라고 이해합니다. 그래서 어린 시절, 옛 동네, 바뀐 습관을 이야기할 때 아주 자연스럽습니다. 한국어의 '예전엔 ~하곤 했어', '어렸을 때는 ~였어'에 해당합니다. 지금도 계속하는 일에는 쓰지 않습니다: 'I used to live in Seoul and I still live there.'(✗)",
      },
      {
        heading: "습관과 상태 모두 가능",
        body:
          "used to는 반복된 행동(습관)과 계속된 상태 둘 다에 쓸 수 있습니다. 습관: 'We used to go to the beach every summer.' 상태: 'My grandfather used to be a teacher.' 'I used to know all the words to that song.' be, have, know, like, live처럼 상태를 나타내는 동사와 함께 쓸 수 있다는 점이 would와 다른 중요한 차이입니다. 한 번만 일어난 일에는 쓰지 않습니다: 'I used to go to Japan in 2015.'(✗) → 'I went to Japan in 2015.'",
      },
      {
        heading: "부정문과 의문문: use to",
        body:
          "부정문과 의문문에서는 did가 이미 과거를 나타내므로 used가 아니라 use를 씁니다: 'I didn't use to like kimchi.' 'Did you use to play the piano?' 한국어 화자는 'didn't used to'라고 쓰는 실수를 자주 하는데, 원어민도 말할 때 발음이 같아서 헷갈리지만 표준 문법에서는 use to가 맞습니다. 'I never used to …'도 아주 흔한 부정 표현입니다. 짧은 대답은 'Yes, I did. / No, I didn't.'로 합니다.",
      },
      {
        heading: "과거시제와 무엇이 다를까?",
        body:
          "'I played tennis.'는 언제 한 번 했는지, 몇 년 동안 했는지 알려주지 않는 단순한 과거 사실입니다. 'I used to play tennis.'는 '한동안 꾸준히 했지만 지금은 안 한다'는 뜻이 분명합니다. 그래서 정확한 횟수나 기간이 나오면 과거시제를 씁니다: 'I played tennis for ten years.'(기간) 'I visited her three times.'(횟수) 반면 습관의 변화를 강조하고 싶을 때는 used to가 더 자연스럽습니다. 두 형태를 섞어서 '이야기를 시작할 때 used to, 구체적 사건은 과거시제'로 쓰는 것이 일반적입니다.",
      },
    ],
    examples: [
      { en: "I used to play outside until dark.", ko: "예전엔 어두워질 때까지 밖에서 놀았다.", note: "과거의 습관." },
      { en: "There used to be a bookshop on this corner.", ko: "이 모퉁이에 예전엔 서점이 있었다.", note: "There used to be = 과거의 존재." },
      { en: "My dad used to be very strict.", ko: "아빠는 예전엔 아주 엄하셨다.", note: "과거의 상태." },
      { en: "I didn't use to like spicy food.", ko: "예전엔 매운 음식을 좋아하지 않았다.", note: "부정은 didn't use to." },
      { en: "Did you use to wear glasses?", ko: "너 예전에 안경 썼었어?", note: "의문은 Did … use to?" },
      { en: "We never used to have a car.", ko: "우리는 예전엔 차가 없었다.", note: "never used to도 자연스러움." },
    ],
    mistakes: [
      { wrong: "I didn't used to like vegetables.", right: "I didn't use to like vegetables.", why: "did 뒤에는 원형 use." },
      { wrong: "I use to play games every day when I was a kid.", right: "I used to play games every day when I was a kid.", why: "긍정문은 반드시 used (-d)." },
      { wrong: "I used to went to the park.", right: "I used to go to the park.", why: "to 뒤에는 동사원형." },
      { wrong: "I used to visit Jeju in 2019.", right: "I visited Jeju in 2019.", why: "한 번의 사건에는 과거시제." },
    ],
    comparison: {
      title: "과거시제 vs used to",
      headers: ["과거시제", "used to"],
      rows: [
        { a: "I lived in Busan for five years. (기간이 분명한 사실)", b: "I used to live in Busan. (지금은 아님)" },
        { a: "I went to Japan in 2019. (한 번)", b: "I used to go to Japan every summer. (반복 습관)" },
        { a: "He was shy at the party. (그때 한 번)", b: "He used to be shy. (예전 성격, 지금은 아님)" },
      ],
      summary: "한 번의 사건, 정확한 횟수·기간은 과거시제, '예전엔 그랬지만 지금은 아니다'는 used to입니다.",
    },
  },
  {
    id: "would-past-habits",
    level: "B1",
    title: "would for past habits",
    titleKo: "과거 습관의 would (~하곤 했다)",
    concept:
      "would + 동사원형은 과거에 반복된 행동을 이야기처럼 생생하게 말할 때 씁니다: Every Sunday, my grandma would make dumplings.(일요일마다 할머니는 만두를 빚곤 하셨다) used to와 뜻이 비슷하지만 차이가 두 가지 있습니다. 첫째, would는 '행동'에만 쓰고 '상태'(be, have, live, know, like)에는 쓰지 않습니다. 둘째, would는 보통 이야기가 이미 과거라는 것이 분명할 때, 즉 used to나 when I was a child 같은 표현 뒤에 이어서 씁니다. 추억을 부드럽게, 조금 향수 어린 느낌으로 말할 때 자주 쓰입니다.",
    structure: {
      formulas: [
        "주어 + would + 동사원형 (We would swim in the river.)",
        "축약: I'd / we'd / she'd + 동사원형 (She'd sing to us.)",
        "흔한 흐름: used to … 로 시작 → would …로 이어감",
        "상태 동사에는 ✗: She would be shy (✗) → She used to be shy.",
      ],
      parts: [
        { label: "would", ko: "과거의 반복 행동 (이야기체)" },
        { label: "'d", ko: "말할 때는 축약형이 흔함" },
        { label: "시간 표현", ko: "every summer, on Sundays, after school" },
        { label: "상태 동사", ko: "be, have, live, know, like → used to만" },
      ],
      wordOrder: "would는 조동사이므로 주어 뒤, 동사원형 앞에 옵니다. 빈도부사는 would 뒤에 옵니다: She would often tell us stories. 시간 표현(Every summer, After school)은 문장 앞에 두어 장면을 먼저 설정하는 경우가 많습니다.",
    },
    explanation: [
      {
        heading: "would로 추억을 이야기하기",
        body:
          "원어민이 어린 시절을 이야기할 때 흔한 흐름은 이렇습니다: 'When I was little, we used to spend every summer at my grandparents' house. We would get up early and go fishing. My grandpa would tell us scary stories at night.' 처음에 used to나 when I was …로 '과거의 반복된 장면'이라는 틀을 만든 뒤, 이어지는 행동들은 would로 말합니다. 같은 used to를 계속 반복하는 것보다 훨씬 자연스럽고 이야기다운 느낌을 줍니다.",
      },
      {
        heading: "상태 동사에는 would를 쓸 수 없다",
        body:
          "would는 반복된 '행동'에만 씁니다. be, have, live, know, like, love, believe처럼 상태를 나타내는 동사에는 쓸 수 없습니다. 'I would have long hair.'(✗)라고 하면 '머리가 길 텐데'라는 가정으로 들립니다. → 'I used to have long hair.' 'We would live in Daegu.'(✗) → 'We used to live in Daegu.' 판단 기준은 간단합니다. '그 일을 여러 번 했다'면 would가 가능하고, '그런 상태였다'면 used to만 가능합니다.",
      },
      {
        heading: "would의 다른 뜻과 헷갈리지 않기",
        body:
          "would는 가정(If I were rich, I would …), 정중한 요청(Would you …?), 미래의 과거 등 여러 용법이 있습니다. 과거 습관의 would는 문맥에 과거의 시간 표현(when I was a kid, every summer, in those days)이 있어서 구별됩니다. 그래서 이야기의 첫 문장부터 would로 시작하면 듣는 사람이 가정문으로 오해할 수 있습니다. 'I would play soccer.'만 단독으로 말하면 '축구를 할 텐데'로 들리므로, 'When I was in elementary school, I would play soccer every day.'처럼 시간 틀을 먼저 주세요.",
      },
      {
        heading: "used to vs would 정리",
        body:
          "행동의 반복은 둘 다 가능합니다: 'We used to / would play in the street.' 상태는 used to만 가능합니다: 'There used to be a market here.' 'He used to be my best friend.' 부정문은 used to 쪽이 훨씬 자연스럽습니다: 'I didn't use to …' 한 번만 일어난 일에는 둘 다 쓰지 않고 과거시제를 씁니다. 말할 때 would는 주로 'd로 줄여서 [아이드], [위드]처럼 약하게 발음됩니다.",
      },
    ],
    examples: [
      { en: "Every summer, we would swim in the river.", ko: "여름마다 우리는 강에서 수영하곤 했다.", note: "반복된 행동." },
      { en: "My grandma would make dumplings on Sundays.", ko: "할머니는 일요일마다 만두를 빚곤 하셨다.", note: "추억의 장면." },
      { en: "After school, I'd play computer games for hours.", ko: "방과 후엔 몇 시간씩 컴퓨터 게임을 하곤 했다.", note: "I'd = I would." },
      { en: "She would often sing to us at night.", ko: "그녀는 밤에 자주 우리에게 노래를 불러주곤 했다.", note: "빈도부사는 would 뒤." },
      { en: "We used to live near the sea, and we'd go fishing every weekend.", ko: "우리는 바닷가 근처에 살았고, 주말마다 낚시를 가곤 했다.", note: "상태는 used to, 행동은 would." },
      { en: "My dad would always fall asleep in front of the TV.", ko: "아빠는 항상 TV 앞에서 잠드시곤 했다.", note: "always + would." },
    ],
    mistakes: [
      { wrong: "I would have a dog when I was young.", right: "I used to have a dog when I was young.", why: "have(소유)는 상태 동사라 would ✗." },
      { wrong: "We would live in a small apartment.", right: "We used to live in a small apartment.", why: "live는 상태 → used to." },
      { wrong: "She would went to the market.", right: "She would go to the market.", why: "would 뒤에는 동사원형." },
      { wrong: "I would break my arm in 2010.", right: "I broke my arm in 2010.", why: "한 번의 사건은 과거시제." },
    ],
    comparison: {
      title: "used to vs would (과거 습관)",
      headers: ["used to", "would"],
      rows: [
        { a: "행동 O: We used to play outside.", b: "행동 O: We would play outside." },
        { a: "상태 O: I used to be shy.", b: "상태 ✗: I would be shy (가정의 뜻이 됨)" },
        { a: "이야기 시작에 자연스러움", b: "이야기 중간, 장면 묘사에 자연스러움" },
      ],
      summary: "반복된 행동은 둘 다, 과거의 상태는 used to만 씁니다. would는 시간 틀이 정해진 뒤에 씁니다.",
    },
  },
  {
    id: "be-used-to",
    level: "B1",
    title: "be used to vs used to",
    titleKo: "be used to / get used to (~에 익숙하다 / 익숙해지다)",
    concept:
      "be used to + 명사/-ing는 '~에 익숙하다'는 뜻으로, 현재·과거·미래 어느 시제에도 쓸 수 있습니다: I'm used to getting up early.(나는 일찍 일어나는 데 익숙하다) get used to + 명사/-ing는 '~에 익숙해지다'로, 변화의 과정을 말합니다: I'm getting used to the cold weather.(추운 날씨에 익숙해지고 있다) 겉모습은 used to와 비슷하지만 의미와 형태가 완전히 다릅니다. used to(예전엔 ~했다) 뒤에는 동사원형이 오지만, be/get used to의 to는 전치사이므로 뒤에 명사나 동명사(-ing)가 옵니다.",
    structure: {
      formulas: [
        "be used to + 명사 / -ing = ~에 익숙하다 (I'm used to the noise.)",
        "get used to + 명사 / -ing = ~에 익숙해지다 (You'll get used to it.)",
        "부정: I'm not used to + -ing (I'm not used to driving on the left.)",
        "비교: used to + 동사원형 = 예전엔 ~했다 (I used to drive.)",
      ],
      parts: [
        { label: "be동사", ko: "시제를 나타냄 (am / was / will be)" },
        { label: "get", ko: "익숙해지는 과정 (getting / got / will get)" },
        { label: "to (전치사)", ko: "뒤에 명사·대명사·동명사" },
        { label: "-ing", ko: "동사는 반드시 -ing 형태로" },
      ],
      wordOrder: "be used to와 get used to는 일반 동사구처럼 시제가 변합니다: I was used to … / I've got used to … / You'll get used to … 뒤에 동사가 올 때는 반드시 -ing: I'm used to living alone.",
    },
    explanation: [
      {
        heading: "세 가지 used to 구별하기",
        body:
          "영어에는 모양이 비슷한 세 표현이 있습니다. ① used to + 동사원형: 'I used to live alone.'(예전엔 혼자 살았다. 지금은 아님) ② be used to + -ing: 'I'm used to living alone.'(혼자 사는 데 익숙하다. 지금 상태) ③ get used to + -ing: 'I'm getting used to living alone.'(혼자 사는 데 익숙해지는 중이다) be동사나 get이 앞에 있는지, 뒤에 원형이 오는지 -ing가 오는지를 보면 바로 구별됩니다. 한국어 화자는 ②를 말하려다 'I used to live alone'이라고 해서 정반대의 의미를 전하는 실수를 자주 합니다.",
      },
      {
        heading: "to는 전치사: -ing가 온다",
        body:
          "be used to와 get used to의 to는 to부정사가 아니라 전치사입니다. 그래서 뒤에 명사(the weather, spicy food), 대명사(it, him), 또는 동명사(working, driving)가 옵니다. 'I'm used to work late.'(✗) → 'I'm used to working late.' 'Look forward to', 'be interested in'처럼 전치사 뒤에 -ing가 오는 원리와 같습니다. 이 규칙만 기억하면 시험에서 자주 나오는 함정을 대부분 피할 수 있습니다.",
      },
      {
        heading: "get used to: 새로운 환경에 적응할 때",
        body:
          "get used to는 처음엔 어색하거나 힘들었던 것이 점점 익숙해지는 과정을 말합니다. 해외 생활, 새 직장, 새 습관을 이야기할 때 아주 많이 씁니다: 'It took me a month to get used to the food.' 'Don't worry. You'll get used to it.'(걱정 마, 곧 익숙해질 거야) 이 마지막 문장은 위로할 때 원어민이 정말 자주 쓰는 표현입니다. 현재완료로 'I've got used to it.'(영국식) / 'I've gotten used to it.'(미국식)이라고 하면 '이제 익숙해졌다'는 뜻입니다.",
      },
      {
        heading: "시제를 자유롭게 바꿀 수 있다",
        body:
          "used to(예전 습관)는 과거만 나타내지만, be used to와 get used to는 모든 시제에 쓸 수 있습니다. 과거: 'At first, I wasn't used to the cold.' 현재: 'Now I'm used to it.' 미래: 'You'll soon get used to the new system.' 현재진행: 'I'm still getting used to my new glasses.' 그래서 '처음엔 ~에 익숙하지 않았지만 이제는 익숙하다'처럼 변화의 이야기를 할 때 매우 유용한 표현입니다.",
      },
    ],
    examples: [
      { en: "I'm used to getting up at 6 a.m.", ko: "나는 새벽 6시에 일어나는 데 익숙하다.", note: "be used to + -ing." },
      { en: "She isn't used to spicy food.", ko: "그녀는 매운 음식에 익숙하지 않다.", note: "be used to + 명사." },
      { en: "Don't worry. You'll get used to it.", ko: "걱정 마. 곧 익숙해질 거야.", note: "위로할 때 자주 쓰는 표현." },
      { en: "I'm still getting used to driving on the left.", ko: "아직 좌측 운전에 익숙해지는 중이다.", note: "get used to의 진행형." },
      { en: "At first, he wasn't used to the noise.", ko: "처음엔 그는 소음에 익숙하지 않았다.", note: "과거 시제의 be used to." },
      { en: "I used to live alone, so I'm used to cooking for myself.", ko: "예전에 혼자 살아서 혼자 요리하는 데 익숙하다.", note: "두 표현의 대비." },
    ],
    mistakes: [
      { wrong: "I'm used to work late.", right: "I'm used to working late.", why: "be used to의 to는 전치사 → -ing." },
      { wrong: "I used to living in Seoul now.", right: "I'm used to living in Seoul now.", why: "'익숙하다'는 be동사가 필요합니다." },
      { wrong: "I can't get use to this weather.", right: "I can't get used to this weather.", why: "get used to에서 used는 -d가 있는 형태." },
      { wrong: "I'm used to drive on the right.", right: "I'm used to driving on the right.", why: "전치사 to 뒤에 동사원형 ✗." },
    ],
    comparison: {
      title: "used to vs be used to vs get used to",
      headers: ["형태", "의미와 예문"],
      rows: [
        { a: "used to + 동사원형", b: "예전엔 ~했다 (지금은 아님): I used to drink coffee." },
        { a: "be used to + 명사/-ing", b: "~에 익숙하다 (상태): I'm used to drinking coffee." },
        { a: "get used to + 명사/-ing", b: "~에 익숙해지다 (과정): I'm getting used to drinking coffee." },
      ],
      summary: "be나 get이 앞에 있으면 '익숙함'이고 뒤에 -ing가 옵니다. 앞에 아무것도 없으면 '예전 습관'이고 뒤에 동사원형이 옵니다.",
    },
  },
  {
    id: "verb-gerund",
    level: "B1",
    title: "Verb + -ing (gerund)",
    titleKo: "동사 + 동명사 (enjoy doing, avoid doing)",
    concept:
      "영어에서 동사 뒤에 또 다른 동작이 올 때, 앞 동사에 따라 -ing(동명사)를 쓸지 to + 동사원형을 쓸지가 정해집니다. enjoy, finish, avoid, mind, keep, practise, suggest, consider, give up 같은 동사 뒤에는 반드시 -ing가 옵니다: I enjoy learning languages.(나는 언어 배우는 것을 즐긴다) I've finished writing my essay. 또한 전치사(in, at, about, of, for, without) 뒤에도 항상 -ing가 옵니다: I'm good at remembering names. 동명사는 '하는 것'이라는 명사처럼 쓰여 문장의 주어가 되기도 합니다: Speaking English every day is the best practice.",
    structure: {
      formulas: [
        "동사 + -ing: enjoy / finish / avoid / mind / keep / practise / suggest / consider / give up + -ing",
        "전치사 + -ing: good at / interested in / tired of / thank you for / without + -ing",
        "주어 자리: -ing + 단수 동사 (Learning grammar is useful.)",
        "부정: not + -ing (I regret not studying harder.)",
      ],
      parts: [
        { label: "-ing (동명사)", ko: "'~하는 것'이라는 명사 역할" },
        { label: "-ing를 쓰는 동사", ko: "이미 하고 있거나 경험한 일과 관련된 경우가 많음" },
        { label: "전치사", ko: "뒤에는 동사원형이 올 수 없음" },
        { label: "not", ko: "-ing 바로 앞에" },
      ],
      wordOrder: "동명사는 동사 바로 뒤에 옵니다: I keep forgetting new words. 목적어가 있으면 -ing 뒤에: I enjoy watching dramas. 부정은 not + -ing: Try to avoid not sleeping enough(✗ 이중 부정 주의) → Try to avoid staying up late.",
    },
    explanation: [
      {
        heading: "-ing를 쓰는 대표 동사",
        body:
          "-ing만 쓰는 동사는 외우는 것이 가장 빠릅니다. 자주 쓰는 순서대로: enjoy(즐기다), finish(끝내다), mind(꺼리다), avoid(피하다), keep(계속하다), practise(연습하다), suggest(제안하다), consider(고려하다), give up(포기하다), can't stand(못 참다), miss(그리워하다). 'I enjoy to watch movies.'(✗) → 'I enjoy watching movies.' 'He suggested to go out.'(✗) → 'He suggested going out.' 이 동사들은 대체로 '이미 하고 있는 일, 경험하는 일'과 관련된다는 공통점이 있어서, 의미로 연결해 기억하면 도움이 됩니다.",
      },
      {
        heading: "전치사 뒤에는 무조건 -ing",
        body:
          "전치사 뒤에는 명사가 와야 하므로 동사를 쓰려면 -ing로 바꿉니다. 'I'm interested in learn Spanish.'(✗) → 'I'm interested in learning Spanish.' 'Thank you for help me.'(✗) → 'Thank you for helping me.' 'How about going to the café?', 'I'm tired of waiting.', 'She left without saying goodbye.'처럼 일상 표현에서 정말 자주 나옵니다. look forward to처럼 to가 전치사인 표현도 있으니 주의하세요: 'I look forward to hearing from you.'",
      },
      {
        heading: "동명사를 주어로 쓰기",
        body:
          "'~하는 것은'을 영어로 말할 때 한국어 화자는 to부정사를 주어로 쓰는 경향이 있습니다: 'To learn English is hard.' 문법적으로 틀리지는 않지만 딱딱하고 어색하게 들립니다. 원어민은 보통 동명사를 주어로 씁니다: 'Learning English is hard.' 또는 It을 가주어로 씁니다: 'It's hard to learn English.' 동명사 주어는 단수 취급하므로 is, takes처럼 단수 동사를 씁니다: 'Reading books helps you relax.'",
      },
      {
        heading: "자주 하는 실수와 요령",
        body:
          "한국어에는 이런 구별이 없어서 '동사 뒤에는 to'라고 습관적으로 쓰기 쉽습니다. 새로운 동사를 배울 때는 항상 '덩어리'로 외우세요: enjoy doing, avoid doing, finish doing. 또 mind는 의문문과 부정문에서 주로 쓰입니다: 'Do you mind waiting a minute?'(잠깐 기다려 주시겠어요?) 'I don't mind working late.'(늦게까지 일하는 거 괜찮아) 대답할 때 'No, I don't mind.'는 '괜찮다'는 뜻이라는 점도 기억하세요.",
      },
    ],
    examples: [
      { en: "I enjoy learning new languages.", ko: "나는 새로운 언어를 배우는 것을 즐긴다.", note: "enjoy + -ing." },
      { en: "Have you finished writing your report?", ko: "보고서 다 썼어?", note: "finish + -ing." },
      { en: "Try to avoid using your phone before bed.", ko: "자기 전에 휴대폰 사용을 피하도록 해.", note: "avoid + -ing." },
      { en: "I keep forgetting new words.", ko: "새 단어를 자꾸 잊어버린다.", note: "keep + -ing = 계속, 자꾸." },
      { en: "She's good at remembering names.", ko: "그녀는 이름을 잘 기억한다.", note: "전치사 at + -ing." },
      { en: "Speaking every day is the best practice.", ko: "매일 말하는 것이 최고의 연습이다.", note: "동명사 주어 + 단수 동사." },
    ],
    mistakes: [
      { wrong: "I enjoy to watch Korean dramas.", right: "I enjoy watching Korean dramas.", why: "enjoy 뒤에는 -ing만." },
      { wrong: "I'm interested in learn Japanese.", right: "I'm interested in learning Japanese.", why: "전치사 뒤에는 -ing." },
      { wrong: "He suggested to take a taxi.", right: "He suggested taking a taxi.", why: "suggest 뒤에는 -ing." },
      { wrong: "Do you mind to open the window?", right: "Do you mind opening the window?", why: "mind 뒤에는 -ing." },
    ],
    comparison: {
      title: "-ing만 쓰는 동사 vs to만 쓰는 동사",
      headers: ["+ -ing", "+ to 동사원형"],
      rows: [
        { a: "enjoy, finish, avoid, mind", b: "want, decide, hope, plan" },
        { a: "keep, practise, suggest, consider", b: "need, learn, agree, promise" },
        { a: "give up, can't stand, miss", b: "manage, refuse, offer, afford" },
      ],
      summary: "앞 동사가 뒤의 형태를 결정합니다. 새 동사는 enjoy doing / decide to do처럼 덩어리로 외우세요.",
    },
  },
  {
    id: "verb-infinitive",
    level: "B1",
    title: "Verb + to-infinitive",
    titleKo: "동사 + to부정사 (decide to do, hope to do)",
    concept:
      "want, decide, hope, plan, need, learn, agree, promise, manage, refuse, offer, afford, expect, would like 같은 동사 뒤에는 to + 동사원형이 옵니다: I've decided to learn Chinese.(중국어를 배우기로 결심했다) I hope to pass the exam. 이 동사들은 대체로 '아직 일어나지 않은 미래의 일, 목표, 의도'와 관련됩니다. 결심하고(decide), 바라고(hope), 계획하고(plan), 약속하는(promise) 것은 모두 앞으로 할 일이기 때문입니다. 또 형용사 뒤(It's easy to …, I'm happy to …)와 '~하기 위해서'라는 목적(I study hard to pass the test)에도 to부정사를 씁니다.",
    structure: {
      formulas: [
        "동사 + to + 동사원형: want / decide / hope / plan / need / learn / agree / promise + to do",
        "부정: 동사 + not to + 동사원형 (I decided not to go.)",
        "형용사 + to: It's hard to …, I'm glad to …",
        "목적: … to + 동사원형 = ~하기 위해 (I went to Canada to study.)",
      ],
      parts: [
        { label: "to + 동사원형", ko: "미래의 행동·목표" },
        { label: "not to", ko: "부정은 to 앞에 not" },
        { label: "manage to", ko: "어렵게 해내다" },
        { label: "would like to", ko: "want to의 정중한 표현" },
      ],
      wordOrder: "부정문에서 not의 위치에 주의하세요. 'I decided to not go'보다 'I decided not to go'가 표준입니다. 'I didn't decide to go'는 '가기로 결정하지 않았다'로 의미가 다릅니다.",
    },
    explanation: [
      {
        heading: "to부정사 = 앞으로 할 일",
        body:
          "to를 쓰는 동사들은 대부분 미래를 향합니다. 'I want to travel'(아직 안 감), 'I've decided to quit'(앞으로 그만둘 것), 'She promised to call'(앞으로 전화할 것). 반면 -ing를 쓰는 동사는 이미 하고 있거나 경험한 일과 관련된 경우가 많습니다: 'I enjoy traveling'(여행하면서 즐김), 'I finished cleaning'(이미 함). 이 '미래 vs 경험' 감각으로 모든 동사를 설명할 수는 없지만, 처음 보는 동사를 추측할 때 꽤 도움이 됩니다.",
      },
      {
        heading: "자주 쓰는 to 동사들",
        body:
          "일상에서 가장 많이 쓰는 것: want, need, would like, hope, plan, decide, learn, try. 조금 더 수준 높은 것: manage to(간신히 해내다: 'I managed to finish on time'), afford to(~할 여유가 있다: 'I can't afford to buy a car'), refuse to(거절하다), offer to(해주겠다고 제안하다), agree to(동의하다), expect to(예상하다). manage to는 'succeed in -ing'와 뜻이 같지만 대화에서 훨씬 자주 쓰입니다.",
      },
      {
        heading: "목적의 to: ~하기 위해서",
        body:
          "'~하기 위해서'를 for + 동사원형이나 for + -ing로 쓰는 실수가 매우 흔합니다. 'I went to the library for study.'(✗) 'I went to the library for studying.'(✗) → 'I went to the library to study.' 사람의 행동 목적은 to부정사로 씁니다. for 뒤에는 명사가 옵니다: 'I went to the library for a book.' 좀 더 격식 있게는 in order to를 씁니다: 'In order to improve, you need to practise.'",
      },
      {
        heading: "동사 + 목적어 + to부정사",
        body:
          "want, ask, tell, advise, encourage, help 같은 동사는 '누구에게 ~하라고'를 말할 때 목적어 + to부정사 구조를 씁니다: 'My teacher encouraged me to read more.' 'I want you to be honest.' 한국어 식으로 'I want that you come.'(✗)이라고 쓰지 않도록 주의하세요. help는 to 없이도 씁니다: 'She helped me (to) study.' 이 구조를 익히면 조언이나 부탁을 훨씬 자연스럽게 전할 수 있습니다.",
      },
    ],
    examples: [
      { en: "I've decided to learn Chinese.", ko: "중국어를 배우기로 결심했다.", note: "decide + to." },
      { en: "I hope to study abroad next year.", ko: "내년에 유학 가기를 바란다.", note: "hope + to." },
      { en: "She managed to pass the test.", ko: "그녀는 간신히 시험에 통과했다.", note: "manage to = 해내다." },
      { en: "I can't afford to take a year off.", ko: "1년을 쉴 여유가 없다.", note: "afford + to." },
      { en: "I went to Canada to improve my English.", ko: "영어를 늘리려고 캐나다에 갔다.", note: "목적의 to." },
      { en: "My teacher encouraged me to keep a diary.", ko: "선생님은 내게 일기를 써 보라고 권하셨다.", note: "동사 + 목적어 + to." },
    ],
    mistakes: [
      { wrong: "I decided learning French.", right: "I decided to learn French.", why: "decide 뒤에는 to." },
      { wrong: "I went to the gym for exercise more.", right: "I went to the gym to exercise more.", why: "목적은 to + 동사원형." },
      { wrong: "I want that you help me.", right: "I want you to help me.", why: "want + 목적어 + to." },
      { wrong: "She promised not calling me late.", right: "She promised not to call me late.", why: "부정은 not to + 동사원형." },
    ],
    comparison: {
      title: "to부정사 vs 동명사 (의미 감각)",
      headers: ["to + 동사원형 (앞으로 할 일)", "-ing (이미 하고 있는 일)"],
      rows: [
        { a: "I want to learn guitar.", b: "I enjoy playing guitar." },
        { a: "I decided to quit my job.", b: "I finished writing my report." },
        { a: "I hope to see you soon.", b: "I miss seeing you every day." },
      ],
      summary: "목표·의도·결심은 to, 즐김·완료·회피·지속은 -ing가 오는 경우가 많습니다.",
    },
  },
  {
    id: "verbs-change-meaning",
    level: "B1",
    title: "stop, remember, try: -ing or to?",
    titleKo: "의미가 바뀌는 동사 (stop / remember / forget / try)",
    concept:
      "몇몇 동사는 뒤에 -ing와 to를 모두 쓸 수 있지만 의미가 완전히 달라집니다. stop smoking은 '담배를 끊다', stop to smoke는 '담배를 피우려고 멈추다'입니다. remember locking the door는 '문을 잠근 것을 기억하다(과거)', remember to lock the door는 '문 잠그는 것을 잊지 않고 하다(미래)'입니다. 원리는 앞에서 배운 감각과 같습니다. -ing는 이미 일어난 일, to는 앞으로 할 일을 가리킵니다. 이 차이를 모르면 정반대의 뜻을 전할 수 있어 시험과 실제 대화 모두에서 중요합니다.",
    structure: {
      formulas: [
        "stop + -ing = 하던 것을 그만두다 / stop + to = ~하려고 멈추다",
        "remember / forget + -ing = (과거에) ~한 것을 기억하다 / 잊다",
        "remember / forget + to = (앞으로) ~할 것을 기억하다 / 잊다",
        "try + -ing = 시험 삼아 해 보다 / try + to = (어려운 것을) 하려고 애쓰다",
      ],
      parts: [
        { label: "-ing", ko: "이미 했거나 하고 있던 일" },
        { label: "to", ko: "앞으로 해야 할 일, 목적" },
        { label: "try doing", ko: "해결책으로 한번 시도" },
        { label: "try to do", ko: "어렵지만 노력" },
      ],
      wordOrder: "형태는 일반 동사 + -ing / to와 같습니다. 의미 차이는 시간의 방향으로 판단하세요: 동작이 동사보다 먼저 일어났으면 -ing, 나중에 일어날 일이면 to.",
    },
    explanation: [
      {
        heading: "stop: 그만두다 vs 멈춰서 ~하다",
        body:
          "'I stopped eating meat.'는 고기를 먹던 습관을 그만두었다는 뜻입니다. 'I stopped to eat.'는 하던 일(운전, 걷기 등)을 멈추고 무언가를 먹었다는 뜻입니다. 여기서 to는 목적('먹기 위해')을 나타냅니다. 'We stopped to take a photo.'(사진 찍으려고 멈췄다) 'Stop talking!'(그만 떠들어!) 한국어 화자가 '담배 끊었어'를 'I stopped to smoke.'라고 말하면 정반대로 '담배 피우려고 멈췄어'가 되니 주의하세요.",
      },
      {
        heading: "remember / forget: 과거 vs 미래",
        body:
          "remember + -ing는 과거에 한 일을 지금 기억한다는 뜻입니다: 'I remember meeting her at a party.'(파티에서 그녀를 만났던 게 기억나) remember + to는 해야 할 일을 잊지 않고 한다는 뜻입니다: 'Remember to call your mum.'(엄마한테 전화하는 거 잊지 마) forget도 같습니다. 'I'll never forget seeing the ocean for the first time.'(처음 바다를 본 것을 잊지 못할 거야) 'I forgot to bring my umbrella.'(우산 가져오는 걸 잊었다) 일상에서는 remember to, forget to가 훨씬 자주 쓰입니다.",
      },
      {
        heading: "try: 시험 삼아 vs 애써서",
        body:
          "try + to는 어려운 일을 하려고 노력한다는 뜻으로, 성공했는지는 불확실합니다: 'I tried to open the window, but it was stuck.'(열려고 했는데 안 열렸다) try + -ing는 문제를 해결하기 위해 한 가지 방법을 시험 삼아 해 본다는 뜻입니다: 'If you can't sleep, try drinking warm milk.'(따뜻한 우유를 한번 마셔 봐) 조언할 때는 try + -ing가 자연스럽고, 노력을 말할 때는 try to가 자연스럽습니다.",
      },
      {
        heading: "의미가 거의 같은 동사도 있다",
        body:
          "like, love, hate, prefer, start, begin, continue는 -ing와 to를 모두 쓰며 의미 차이가 거의 없습니다: 'It started raining. = It started to rain.' 'I like cooking. = I like to cook.' (미국 영어에서는 like to가 조금 더 흔합니다.) 그러니 '의미가 바뀌는 동사'로 꼭 외워야 할 것은 stop, remember, forget, try, regret 정도입니다. 이 다섯 개만 확실히 구별해도 대부분의 상황에서 정확하게 말할 수 있습니다.",
      },
    ],
    examples: [
      { en: "I stopped eating sugar last year.", ko: "작년에 설탕을 끊었다.", note: "stop + -ing = 그만두다." },
      { en: "We stopped to buy some water.", ko: "우리는 물을 사려고 멈췄다.", note: "stop + to = ~하려고 멈추다." },
      { en: "I remember meeting him in Busan.", ko: "부산에서 그를 만났던 게 기억난다.", note: "과거의 기억." },
      { en: "Remember to lock the door.", ko: "문 잠그는 거 잊지 마.", note: "앞으로 할 일." },
      { en: "I forgot to send the email.", ko: "이메일 보내는 걸 잊었다.", note: "해야 할 일을 잊음." },
      { en: "Try turning it off and on again.", ko: "껐다가 다시 켜 봐.", note: "try + -ing = 시험 삼아." },
    ],
    mistakes: [
      { wrong: "I stopped to smoke two years ago. (끊었다는 뜻으로)", right: "I stopped smoking two years ago.", why: "끊다 = stop + -ing." },
      { wrong: "Don't forget calling me tomorrow.", right: "Don't forget to call me tomorrow.", why: "앞으로 할 일은 forget to." },
      { wrong: "I remember to visit this place as a child.", right: "I remember visiting this place as a child.", why: "과거의 기억은 remember + -ing." },
      { wrong: "If you have a headache, try to drink more water. (해결책 제안)", right: "If you have a headache, try drinking more water.", why: "시험 삼아 해 보라는 조언은 try + -ing." },
    ],
    comparison: {
      title: "-ing vs to: 의미가 바뀌는 동사",
      headers: ["+ -ing", "+ to"],
      rows: [
        { a: "stop smoking (끊다)", b: "stop to smoke (피우려고 멈추다)" },
        { a: "remember meeting (만난 걸 기억)", b: "remember to meet (만나는 걸 잊지 않다)" },
        { a: "try drinking tea (시험 삼아 마셔 보다)", b: "try to drink less (덜 마시려고 애쓰다)" },
      ],
      summary: "동작이 이미 일어났으면 -ing, 앞으로 할 일이나 목적이면 to입니다.",
    },
  },
  {
    id: "deduction-present",
    level: "B1",
    title: "must, might, can't for deduction (present)",
    titleKo: "현재 추측: must / might / can't",
    concept:
      "must, might, can't는 '해야 한다, 해도 된다, 할 수 없다'라는 뜻 말고도, 증거를 보고 현재 상황을 추측할 때 씁니다. must be는 '분명히 ~일 것이다'(거의 확실), might be / may be / could be는 '~일지도 모른다'(가능성), can't be는 '~일 리가 없다'(불가능하다고 확신)입니다: The lights are off. They must be asleep.(불이 꺼져 있네. 분명 자고 있을 거야) He can't be hungry. He just ate.(그가 배고플 리 없어. 방금 먹었잖아) 추측의 강도는 내가 가진 증거가 얼마나 강한지에 따라 고릅니다.",
    structure: {
      formulas: [
        "확실한 추측: must + 동사원형 (She must be tired.)",
        "가능성: might / may / could + 동사원형 (It might be in the car.)",
        "부정적 확신: can't / couldn't + 동사원형 (That can't be true.)",
        "진행 중인 일: must / might / can't + be + -ing (He must be sleeping.)",
      ],
      parts: [
        { label: "must", ko: "약 90% 확신 (증거가 강함)" },
        { label: "might / may / could", ko: "약 50% 가능성" },
        { label: "can't", ko: "불가능하다고 확신 (약 90% 확신의 부정)" },
        { label: "be + -ing", ko: "지금 하고 있는 일을 추측" },
      ],
      wordOrder: "추측의 조동사 뒤에는 항상 동사원형이 옵니다. 상태는 be, 진행 중인 동작은 be + -ing를 씁니다: She must be at work. / She must be working. 부정 추측에 mustn't는 쓰지 않고 can't를 씁니다.",
    },
    explanation: [
      {
        heading: "must = 증거가 있는 확신",
        body:
          "추측의 must는 '틀림없이 ~일 거야'라는 뜻으로, 눈앞의 증거를 근거로 논리적인 결론을 내릴 때 씁니다. 'You've been working all day. You must be exhausted.'(하루 종일 일했으니 틀림없이 녹초겠다) 'There's a queue outside. The food must be good.' 한국어의 '~겠다, ~인가 보다'에 가깝습니다. 의무의 must(You must wear a seatbelt)와 형태는 같지만, 주어가 사람의 의지로 바꿀 수 없는 상태(tired, rich, at home)이면 대부분 추측입니다.",
      },
      {
        heading: "can't = 그럴 리가 없다",
        body:
          "must의 반대는 mustn't가 아니라 can't입니다. 'She can't be at home. Her car isn't here.'(집에 있을 리가 없어. 차가 없잖아) 'You can't be serious!'(설마 진심은 아니지!) 'That can't be right.'(그게 맞을 리 없어) 한국어 화자는 '~가 아닐 거야'를 'He mustn't be at home.'(✗)이라고 말하는 실수를 자주 합니다. mustn't는 '~하면 안 된다'는 금지라서 추측에 쓰면 의미가 이상해집니다.",
      },
      {
        heading: "might, may, could = 가능성",
        body:
          "증거가 약하거나 여러 가능성이 있을 때는 might, may, could를 씁니다. 세 단어는 추측에서 의미 차이가 거의 없습니다. 'Where's Jin?' – 'He might be in the library, or he could be at the gym.' 부정은 might not / may not을 씁니다: 'She might not know about the meeting.'(회의에 대해 모를 수도 있어) could not은 can't처럼 '불가능'의 뜻이 되므로 가능성의 부정에는 쓰지 않습니다.",
      },
      {
        heading: "진행 중인 일을 추측할 때",
        body:
          "지금 이 순간 하고 있는 일을 추측할 때는 조동사 + be + -ing를 씁니다. 'He isn't answering. He must be driving.'(전화를 안 받네. 운전 중인가 봐) 'They might be having lunch.' 'She can't be sleeping. I can hear music.' 'He must drive'라고 하면 '운전해야 한다'(의무)로 들리므로, 진행 중인 동작은 꼭 be -ing 형태로 추측하세요.",
      },
    ],
    examples: [
      { en: "You've been running for an hour. You must be tired.", ko: "한 시간이나 뛰었으니 분명 피곤하겠다.", note: "must = 확실한 추측." },
      { en: "She can't be at home. Her car's gone.", ko: "그녀가 집에 있을 리 없어. 차가 없잖아.", note: "can't = 불가능." },
      { en: "My keys might be in my other bag.", ko: "열쇠가 다른 가방에 있을지도 몰라.", note: "might = 가능성." },
      { en: "He isn't answering. He must be driving.", ko: "전화를 안 받네. 운전 중인가 봐.", note: "must be + -ing." },
      { en: "That can't be true!", ko: "그게 사실일 리가 없어!", note: "놀람의 can't." },
      { en: "They may not know the way.", ko: "그들은 길을 모를 수도 있어.", note: "가능성의 부정." },
    ],
    mistakes: [
      { wrong: "He mustn't be at home. The lights are off.", right: "He can't be at home. The lights are off.", why: "부정 추측은 can't." },
      { wrong: "She must to be tired.", right: "She must be tired.", why: "조동사 뒤에 to ✗." },
      { wrong: "He isn't answering. He must drive.", right: "He isn't answering. He must be driving.", why: "진행 중인 일은 be + -ing." },
      { wrong: "It couldn't be in the car, I'm not sure.", right: "It might not be in the car, I'm not sure.", why: "불확실한 부정은 might not." },
    ],
    comparison: {
      title: "추측의 강도",
      headers: ["표현", "의미와 예문"],
      rows: [
        { a: "must be", b: "거의 확실: He must be rich. Look at his car!" },
        { a: "might / may / could be", b: "가능성: He might be rich. I'm not sure." },
        { a: "can't be", b: "불가능 확신: He can't be rich. He always borrows money." },
      ],
      summary: "증거가 강하면 must, 확신이 없으면 might, 그럴 리 없으면 can't를 씁니다.",
    },
  },
  {
    id: "certainty-degrees",
    level: "B1",
    title: "Degrees of certainty",
    titleKo: "확신의 정도 (definitely, probably, perhaps)",
    concept:
      "조동사 말고도 영어에는 확신의 정도를 나타내는 부사와 표현이 많습니다. definitely / certainly(확실히), probably(아마), perhaps / maybe(어쩌면), probably not(아마 아닐 것), definitely not(절대 아님) 순서로 확신이 약해집니다: She'll probably be late.(아마 늦을 거야) 또 I'm sure (that) …, I doubt (that) …, There's a good chance (that) … 같은 표현도 자주 씁니다. 이 표현들을 must / might / can't와 섞어 쓰면 추측을 훨씬 정확하고 자연스럽게 전할 수 있습니다.",
    structure: {
      formulas: [
        "확실: definitely / certainly / I'm sure (that) …",
        "높은 가능성: probably / I think … / It's likely that …",
        "중간: perhaps / maybe / possibly",
        "낮은 가능성: probably not / I doubt (that) … / It's unlikely that …",
      ],
      parts: [
        { label: "probably / definitely", ko: "조동사·be동사 뒤, 일반동사 앞" },
        { label: "maybe / perhaps", ko: "주로 문장 맨 앞" },
        { label: "I doubt (that)", ko: "~일 것 같지 않다 (부정의 의미)" },
        { label: "likely / unlikely", ko: "It's likely that … / be likely to …" },
      ],
      wordOrder: "probably, definitely는 will, be동사 뒤, 일반동사 앞에 옵니다: She'll probably come. / He's definitely right. / I probably left it at home. 부정문에서는 won't 앞: He probably won't come. maybe와 perhaps는 보통 문장 맨 앞에 둡니다.",
    },
    explanation: [
      {
        heading: "확신의 사다리",
        body:
          "영어 화자는 추측할 때 확신의 정도를 세밀하게 표시합니다. 100%에 가까우면 definitely, 80% 정도면 probably, 50%면 maybe / perhaps / might, 20% 정도면 probably not / I doubt, 0%에 가까우면 definitely not / can't입니다. 'Will it rain tomorrow?'라는 질문에 'Definitely.', 'Probably.', 'Maybe.', 'Probably not.', 'Definitely not.'으로 대답하는 것만으로도 확신의 정도가 분명히 전달됩니다. 한국어의 '아마'를 모두 maybe로 번역하면 확신이 너무 약하게 들릴 수 있으니, 꽤 확실하면 probably를 쓰세요.",
      },
      {
        heading: "probably와 definitely의 위치",
        body:
          "한국어 화자가 가장 많이 틀리는 부분은 부사의 위치입니다. 'He will come probably.'(✗)보다 'He will probably come.'이 자연스럽습니다. 규칙: be동사·조동사 뒤, 일반동사 앞. 'She's probably at work.' 'I'll definitely call you.' 'They probably know.' 부정문에서는 won't / isn't 앞에 옵니다: 'He probably won't agree.' 'It definitely isn't mine.' 이 순서는 always, never 같은 빈도부사와 같습니다.",
      },
      {
        heading: "I doubt와 I'm sure",
        body:
          "I'm sure (that) …는 강한 확신입니다: 'I'm sure she'll love it.' 반대로 I doubt (that) …는 '~일 것 같지 않다'라는 부정적 추측입니다: 'I doubt he'll come.'(그가 올 것 같지 않아) 한국어 '의심하다'와 연결해 'I doubt he is a liar'를 '그가 거짓말쟁이라고 의심한다'로 해석하는 실수가 많지만, 실제 의미는 '그가 거짓말쟁이일 것 같지 않다'입니다. '~라고 의심하다(그럴 것 같다)'는 I suspect (that) …를 씁니다.",
      },
      {
        heading: "likely / unlikely",
        body:
          "조금 더 격식 있게 가능성을 말할 때는 likely와 unlikely를 씁니다. 'It's likely to rain this afternoon.'(오후에 비가 올 가능성이 높다) 'Prices are unlikely to fall.'(가격이 떨어질 것 같지 않다) 'It's likely that …' 형태도 가능합니다. likely는 부사처럼 보이지만 형용사이므로 be동사와 함께 씁니다: 'He likely will come.'(미국 구어에서는 쓰이지만 일반적으로는) → 'He's likely to come.' 뉴스나 보고서에서 자주 보이는 표현입니다.",
      },
    ],
    examples: [
      { en: "She'll definitely be there. She promised.", ko: "그녀는 분명히 올 거야. 약속했거든.", note: "definitely = 확실." },
      { en: "He's probably stuck in traffic.", ko: "그는 아마 차가 막혀서 꼼짝 못 하고 있을 거야.", note: "be동사 뒤 probably." },
      { en: "Maybe she forgot about the meeting.", ko: "어쩌면 그녀가 회의를 잊었을지도 몰라.", note: "maybe는 문장 앞." },
      { en: "It probably won't rain today.", ko: "오늘은 아마 비가 안 올 거야.", note: "부정문: probably won't." },
      { en: "I doubt he knows the answer.", ko: "그가 답을 알 것 같지 않아.", note: "doubt = ~일 것 같지 않다." },
      { en: "Prices are likely to rise next year.", ko: "내년에 물가가 오를 가능성이 높다.", note: "be likely to." },
    ],
    mistakes: [
      { wrong: "He will come probably.", right: "He will probably come.", why: "probably는 조동사 뒤, 동사 앞." },
      { wrong: "He won't probably come.", right: "He probably won't come.", why: "부정문에서는 won't 앞." },
      { wrong: "I doubt that he is honest. (그가 정직하지 않을 거라고 의심한다는 뜻으로)", right: "I suspect that he isn't honest.", why: "doubt = ~일 것 같지 않다 / suspect = ~일 것 같다." },
      { wrong: "Maybe he is probably at home.", right: "He's probably at home.", why: "maybe와 probably를 함께 쓰지 않습니다." },
    ],
    comparison: {
      title: "maybe vs probably",
      headers: ["maybe / perhaps (약 50%)", "probably (약 80%)"],
      rows: [
        { a: "Maybe it'll snow. (모르겠어)", b: "It'll probably snow. (거의 그럴 것 같아)" },
        { a: "문장 맨 앞", b: "조동사·be동사 뒤, 일반동사 앞" },
        { a: "Maybe he's right.", b: "He's probably right." },
      ],
      summary: "확신이 꽤 있으면 probably, 반반이면 maybe를 쓰세요. 위치도 다릅니다.",
    },
  },
  {
    id: "look-seem-appear",
    level: "B1",
    title: "look like, seem, appear",
    titleKo: "look / look like / seem / appear (~처럼 보이다)",
    concept:
      "겉모습이나 인상을 근거로 추측할 때는 look, seem, appear를 씁니다. look + 형용사(She looks tired.), look like + 명사(He looks like a doctor.), look like / look as if + 문장(It looks like it's going to rain.)으로 형태가 나뉩니다. seem은 겉모습뿐 아니라 행동, 말투, 전체적인 느낌에서 받은 인상을 말합니다: He seems nice.(그 사람 괜찮은 것 같아) appear는 seem과 비슷하지만 더 격식 있고 뉴스나 보고서에서 많이 씁니다: The driver appears to have fallen asleep. 이 동사들은 '~인 것 같다'로 자신의 판단을 부드럽게 전달합니다.",
    structure: {
      formulas: [
        "look + 형용사: You look tired.",
        "look like + 명사: She looks like her mother. / It looks like a cat.",
        "look like / look as if + 주어 + 동사: It looks like it's going to rain.",
        "seem / appear + 형용사 / to + 동사원형: He seems happy. / She seems to know him.",
      ],
      parts: [
        { label: "look", ko: "눈에 보이는 겉모습" },
        { label: "look like", ko: "뒤에 명사 또는 문장" },
        { label: "seem", ko: "전체적인 인상, 판단" },
        { label: "appear", ko: "seem의 격식체" },
      ],
      wordOrder: "look, seem, appear는 연결동사라서 뒤에 부사가 아니라 형용사가 옵니다: You look happily(✗) → You look happy. 뒤에 명사가 오면 like가 필요합니다: He looks a teacher(✗) → He looks like a teacher.",
    },
    explanation: [
      {
        heading: "look vs look like",
        body:
          "look 뒤에는 형용사, look like 뒤에는 명사가 옵니다. 'You look tired.'(피곤해 보여) 'You look like a model.'(모델 같아) 한국어 '~처럼 보이다'를 그대로 옮기면 'You look like tired.'(✗)라고 말하기 쉬운데, 형용사 앞에는 like를 넣지 않습니다. 또 'look like'는 '닮다'라는 뜻도 있습니다: 'You look like your father.'(너 아빠 닮았다) 'What does she look like?'는 '그녀는 어떻게 생겼어?'라는 외모 질문입니다.",
      },
      {
        heading: "look like + 문장: 상황 추측",
        body:
          "구어에서는 look like 뒤에 문장을 붙여 상황을 추측합니다. 'It looks like it's going to rain.'(비가 올 것 같아) 'Looks like we're lost.'(우리 길 잃은 것 같네) 'It looks like nobody's home.' 더 격식 있게는 look as if / look as though를 씁니다: 'It looks as if the meeting has been cancelled.' 이 표현은 must나 might처럼 증거(눈에 보이는 것)를 바탕으로 추측한다는 점에서 이 단원의 추측 표현과 함께 쓰기 좋습니다.",
      },
      {
        heading: "seem: 겉모습 이상의 인상",
        body:
          "seem은 보이는 것뿐 아니라 들은 말, 행동, 분위기 등 여러 정보로 받은 인상을 말합니다. 'He seems nice.'(만나 보니 좋은 사람 같아) 'The plan seems a bit risky.' 'She seems to like you.'(그녀가 너를 좋아하는 것 같아) seem to + 동사원형 구조가 특히 유용합니다. 'It seems that …' 형태도 자주 씁니다: 'It seems that the shop is closed today.' 한국어의 '~인 것 같다'를 I think로만 표현하지 말고 seem을 써 보면 훨씬 자연스러운 영어가 됩니다.",
      },
      {
        heading: "appear: 격식 있는 seem",
        body:
          "appear는 seem과 뜻이 거의 같지만 더 격식 있고 객관적인 느낌을 줍니다. 뉴스, 보고서, 공식 발표에서 자주 씁니다: 'The suspect appears to be in his thirties.'(용의자는 30대로 보인다) 'There appears to be a problem with your account.'(고객님 계정에 문제가 있는 것 같습니다) 일상 대화에서는 seem이나 look이 더 자연스럽습니다. appear에는 '나타나다'라는 뜻도 있으니 문맥으로 구별하세요: 'A man appeared at the door.'(한 남자가 문 앞에 나타났다)",
      },
    ],
    examples: [
      { en: "You look tired. Did you sleep well?", ko: "피곤해 보여. 잘 잤어?", note: "look + 형용사." },
      { en: "He looks like a professional chef.", ko: "그는 전문 요리사 같아 보여.", note: "look like + 명사." },
      { en: "It looks like it's going to snow.", ko: "눈이 올 것 같아.", note: "look like + 문장." },
      { en: "Your new boss seems really friendly.", ko: "새 상사분 정말 친절한 것 같아.", note: "seem = 전체적인 인상." },
      { en: "She seems to know everyone here.", ko: "그녀는 여기 있는 모두를 아는 것 같아.", note: "seem to + 동사원형." },
      { en: "There appears to be a problem with the system.", ko: "시스템에 문제가 있는 것 같습니다.", note: "appear = 격식체." },
    ],
    mistakes: [
      { wrong: "You look like tired.", right: "You look tired.", why: "형용사 앞에는 like ✗." },
      { wrong: "He looks a teacher.", right: "He looks like a teacher.", why: "명사 앞에는 like가 필요." },
      { wrong: "She looks happily.", right: "She looks happy.", why: "연결동사 뒤에는 형용사." },
      { wrong: "He seems knowing the answer.", right: "He seems to know the answer.", why: "seem + to부정사." },
    ],
    comparison: {
      title: "look vs seem",
      headers: ["look (눈에 보이는 것)", "seem (전체적인 인상)"],
      rows: [
        { a: "She looks angry. (표정이)", b: "She seems angry. (말투·행동으로 보아)" },
        { a: "It looks expensive. (겉보기에)", b: "It seems expensive for what it is. (판단해 보니)" },
        { a: "look like + 명사 / 문장", b: "seem to + 동사원형 / seem like + 명사" },
      ],
      summary: "겉모습은 look, 여러 정보로 내린 판단은 seem, 격식 있는 글에서는 appear를 씁니다.",
    },
  },
  {
    id: "reported-statements",
    level: "B1",
    title: "Reported statements",
    titleKo: "간접화법 평서문 (He said that …)",
    concept:
      "다른 사람이 한 말을 그대로 따옴표로 옮기는 것을 직접화법(\"I'm tired,\" she said.), 내 말로 바꿔 전달하는 것을 간접화법(She said (that) she was tired.)이라고 합니다. 간접화법에서는 세 가지가 바뀝니다. 첫째, 시제가 한 단계 과거로 갑니다(am → was, will → would, can → could). 둘째, 대명사가 전달하는 사람 입장으로 바뀝니다(I → she, my → her). 셋째, 시간과 장소 표현이 바뀝니다(tomorrow → the next day, here → there). 한국어의 '~라고 했어'에 해당하지만, 영어는 시제까지 맞춰 바꾼다는 점이 가장 큰 차이입니다.",
    structure: {
      formulas: [
        "주어 + said (that) + 주어 + 동사(한 시제 과거로)",
        "현재 → 과거: \"I'm busy.\" → He said he was busy.",
        "현재완료 / 과거 → 과거완료: \"I've finished.\" → She said she had finished.",
        "will → would, can → could: \"I'll call.\" → He said he would call.",
      ],
      parts: [
        { label: "said (that)", ko: "that은 생략 가능 (구어에서 흔함)" },
        { label: "시제 후퇴", ko: "현재 → 과거, 과거 → 과거완료" },
        { label: "대명사 변화", ko: "I / my → he / his, she / her" },
        { label: "시간·장소", ko: "today → that day, tomorrow → the next day, here → there" },
      ],
      wordOrder: "간접화법은 평서문 어순(주어 + 동사)을 씁니다. 따옴표와 쉼표는 사라집니다. that은 대화에서 자주 생략합니다: She said she was tired.",
    },
    explanation: [
      {
        heading: "시제를 한 단계 뒤로",
        body:
          "전달하는 시점(said)이 과거이므로, 원래 말의 시제도 한 단계 과거로 옮기는 것이 기본입니다. 'I live in Busan.' → He said he lived in Busan. 'I'm watching TV.' → She said she was watching TV. 'I've lost my keys.' → He said he had lost his keys. 'I'll be late.' → She said she would be late. 'I can swim.' → He said he could swim. 한국어에서는 '부산에 산다고 했어'처럼 시제를 그대로 두기 때문에, 한국어 화자는 'He said he lives in Busan'처럼 시제를 바꾸지 않는 경우가 많습니다.",
      },
      {
        heading: "시제를 바꾸지 않아도 될 때",
        body:
          "말한 내용이 지금도 여전히 사실이면 시제를 바꾸지 않아도 됩니다. 'She said she lives in Busan.'(지금도 부산에 산다) 'He told me the earth goes around the sun.'(항상 사실) 또 방금 들은 말을 바로 전할 때도 현재시제를 많이 씁니다: 'Mum says dinner's ready!' 'The weather forecast says it'll rain.' 시험에서는 시제 후퇴가 기본이지만, 실제 대화에서는 '지금도 사실인가?'를 기준으로 자연스럽게 선택합니다.",
      },
      {
        heading: "대명사와 시간 표현 바꾸기",
        body:
          "말한 사람과 전달하는 사람이 다르므로 대명사가 바뀝니다. 민수가 \"I love my job.\"이라고 했다면 → 'Minsu said he loved his job.' 또 말한 날과 전달하는 날이 다르면 시간 표현도 바뀝니다: today → that day, tomorrow → the next day / the following day, yesterday → the day before, next week → the following week, here → there, this → that. 단, 같은 날 바로 전하는 경우에는 tomorrow를 그대로 써도 됩니다.",
      },
      {
        heading: "전달 동사 고르기",
        body:
          "said가 가장 기본이지만, 내용에 맞는 동사를 쓰면 훨씬 생생해집니다. explained(설명했다), mentioned(언급했다), complained(불평했다), admitted(인정했다), announced(발표했다), promised(약속했다), replied(대답했다). 'He admitted (that) he had made a mistake.' 'She complained that the room was too cold.' 이 동사들도 모두 that절을 이끌며, said와 같은 시제 규칙을 따릅니다.",
      },
    ],
    examples: [
      { en: "\"I'm tired.\" → She said she was tired.", ko: "그녀는 피곤하다고 했다.", note: "현재 → 과거." },
      { en: "\"I've finished.\" → He said he had finished.", ko: "그는 다 끝냈다고 했다.", note: "현재완료 → 과거완료." },
      { en: "\"I'll call you tomorrow.\" → She said she would call me the next day.", ko: "그녀는 다음 날 나에게 전화하겠다고 했다.", note: "will → would, tomorrow → the next day." },
      { en: "\"I can't come.\" → He said he couldn't come.", ko: "그는 올 수 없다고 했다.", note: "can → could." },
      { en: "He admitted that he had broken the window.", ko: "그는 창문을 깼다고 인정했다.", note: "전달 동사 admit." },
      { en: "Mum says dinner's ready.", ko: "엄마가 저녁 준비됐대.", note: "방금 들은 말은 현재시제도 가능." },
    ],
    mistakes: [
      { wrong: "She said me that she was busy.", right: "She told me that she was busy.", why: "said 뒤에 바로 사람 목적어 ✗ (say vs tell)." },
      { wrong: "He said that \"he was tired\".", right: "He said that he was tired.", why: "간접화법에는 따옴표를 쓰지 않습니다." },
      { wrong: "She said she will come tomorrow. (지난주에 한 말)", right: "She said she would come the next day.", why: "시제와 시간 표현을 바꿉니다." },
      { wrong: "Jin said I was hungry. (진이 'I'm hungry'라고 함)", right: "Jin said he was hungry.", why: "대명사를 전달자 입장으로." },
    ],
    comparison: {
      title: "직접화법 vs 간접화법",
      headers: ["직접화법", "간접화법"],
      rows: [
        { a: "\"I work here,\" he said.", b: "He said (that) he worked there." },
        { a: "\"I'm leaving tomorrow,\" she said.", b: "She said she was leaving the next day." },
        { a: "\"We'll help,\" they said.", b: "They said they would help." },
      ],
      summary: "간접화법은 따옴표를 없애고, 시제를 한 단계 과거로, 대명사와 시간·장소 표현을 전달자 기준으로 바꿉니다.",
    },
  },
  {
    id: "say-tell",
    level: "B1",
    title: "say vs tell",
    titleKo: "say와 tell의 차이",
    concept:
      "say와 tell은 둘 다 '말하다'이지만 구조가 다릅니다. tell은 반드시 '누구에게'(사람 목적어)가 바로 뒤에 옵니다: She told me (that) she was busy. say는 사람 목적어 없이 쓰거나, 사람을 넣고 싶으면 to를 씁니다: She said (that) she was busy. / She said to me that … 'She said me …'(✗)와 'She told that …'(✗)은 한국어 화자가 가장 많이 하는 실수입니다. 또 tell은 tell a story, tell the truth, tell a lie, tell a joke처럼 정해진 표현과 '~하라고 말하다'(tell someone to do)에도 씁니다.",
    structure: {
      formulas: [
        "say (that) + 문장: He said (that) he was hungry.",
        "say something to someone: She said hello to me.",
        "tell + 사람 + (that) + 문장: He told me (that) he was hungry.",
        "tell + 사람 + to + 동사원형: She told me to wait.",
      ],
      parts: [
        { label: "say", ko: "말의 내용에 초점, 사람은 to로" },
        { label: "tell", ko: "듣는 사람이 바로 뒤에 (told me)" },
        { label: "tell + to부정사", ko: "명령·부탁 전달" },
        { label: "고정 표현", ko: "tell the truth / a lie / a story / a joke" },
      ],
      wordOrder: "tell 뒤에는 '사람 → 내용' 순서입니다: tell me the answer, tell her that … say 뒤에는 바로 내용이 옵니다: say that …, say something. 'Say me'는 틀린 표현이고, 'Tell me'가 맞습니다.",
    },
    explanation: [
      {
        heading: "tell 뒤에는 사람이 온다",
        body:
          "tell을 쓸 때는 항상 '누구에게'가 바로 뒤에 와야 합니다. 'He told me the news.' 'Did you tell your parents?' 'Tell me about your trip.' 사람 없이 'He told that he was sick.'(✗)이라고 하면 문법적으로 틀립니다. 반대로 say는 사람을 바로 뒤에 둘 수 없어서 'He said me …'(✗)는 틀리고 'He said (to me) that …'이 맞습니다. 간단한 요령: told 뒤에 me/him/her/them이 보이는지 확인하세요.",
      },
      {
        heading: "tell someone to do: 명령과 부탁",
        body:
          "누군가 시킨 일이나 부탁한 일을 전할 때는 tell / ask + 사람 + to + 동사원형을 씁니다. 'The doctor told me to rest.'(의사가 쉬라고 했어) 'My boss told us not to be late.'(상사가 늦지 말라고 했어) 'She asked me to close the door.'(그녀가 문을 닫아 달라고 했어) 부정은 not to입니다. 'She said me to wait.'(✗)처럼 say로 명령을 전하지 않도록 주의하세요.",
      },
      {
        heading: "say와 tell의 고정 표현",
        body:
          "일부 표현은 짝이 정해져 있어서 통째로 외우는 것이 좋습니다. say: say hello / goodbye, say sorry, say thank you, say yes / no, say something / nothing, say a word. tell: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference. 'Don't say a lie.'(✗) → 'Don't tell a lie.' 'He told goodbye.'(✗) → 'He said goodbye.' 한국어로는 모두 '말하다'라서 섞어 쓰기 쉽습니다.",
      },
      {
        heading: "직접화법에서는 say가 기본",
        body:
          "따옴표를 쓰는 직접화법에서는 주로 say를 씁니다: '\"I'm sorry,\" he said.' '\"Where are you?\" she said.' tell은 직접화법에서 거의 쓰지 않습니다. 또 '~라고 쓰여 있다'도 say를 씁니다: 'The sign says \"No parking.\"' 'What does the message say?'(메시지에 뭐라고 쓰여 있어?) 이 용법은 일상에서 매우 자주 쓰이니 함께 기억하세요.",
      },
    ],
    examples: [
      { en: "She said she was busy.", ko: "그녀는 바쁘다고 했다.", note: "say + 내용." },
      { en: "She told me she was busy.", ko: "그녀는 나에게 바쁘다고 했다.", note: "tell + 사람 + 내용." },
      { en: "The doctor told me to get some rest.", ko: "의사가 나에게 좀 쉬라고 했다.", note: "tell + 사람 + to." },
      { en: "He said goodbye and left.", ko: "그는 작별 인사를 하고 떠났다.", note: "say goodbye." },
      { en: "Always tell the truth.", ko: "항상 진실을 말해라.", note: "tell the truth." },
      { en: "What does the sign say?", ko: "표지판에 뭐라고 쓰여 있어?", note: "say = ~라고 쓰여 있다." },
    ],
    mistakes: [
      { wrong: "He said me the answer.", right: "He told me the answer.", why: "사람 목적어는 tell." },
      { wrong: "She told that she was hungry.", right: "She said that she was hungry. / She told me that she was hungry.", why: "tell 뒤에는 사람이 필요합니다." },
      { wrong: "My mum said me to clean my room.", right: "My mum told me to clean my room.", why: "명령 전달은 tell + 사람 + to." },
      { wrong: "Don't say lies.", right: "Don't tell lies.", why: "tell a lie / tell lies." },
    ],
    comparison: {
      title: "say vs tell",
      headers: ["say", "tell"],
      rows: [
        { a: "He said (that) he was late.", b: "He told me (that) he was late." },
        { a: "say hello / sorry / goodbye", b: "tell the truth / a lie / a story" },
        { a: "say something to someone", b: "tell someone to do something" },
      ],
      summary: "듣는 사람이 바로 뒤에 오면 tell, 말의 내용이 바로 오면 say입니다.",
    },
  },
  {
    id: "reported-questions",
    level: "B1",
    title: "Reported questions",
    titleKo: "간접화법 의문문 (She asked if …)",
    concept:
      "질문을 전달할 때는 asked를 쓰고, 질문 어순(동사 + 주어)을 평서문 어순(주어 + 동사)으로 바꿉니다. 의문사가 있는 질문은 asked + 의문사 + 주어 + 동사: \"Where do you live?\" → She asked where I lived. Yes/No 질문은 asked + if / whether + 주어 + 동사: \"Are you OK?\" → He asked if I was OK. 이때 do / does / did는 사라지고 물음표도 쓰지 않습니다. 시제 후퇴와 대명사 변화는 평서문과 같은 규칙을 따릅니다. 한국어 화자는 'She asked where did I live'처럼 질문 어순을 그대로 두는 실수를 가장 많이 합니다.",
    structure: {
      formulas: [
        "의문사 질문: asked (+ 사람) + 의문사 + 주어 + 동사 (He asked me what I wanted.)",
        "Yes/No 질문: asked (+ 사람) + if / whether + 주어 + 동사 (She asked if I was ready.)",
        "do / does / did 삭제: \"Do you like it?\" → He asked if I liked it.",
        "물음표 없음, 시제 한 단계 과거로",
      ],
      parts: [
        { label: "asked", ko: "질문 전달 동사 (wanted to know, wondered)" },
        { label: "의문사 / if / whether", ko: "질문의 종류에 따라" },
        { label: "주어 + 동사", ko: "평서문 어순으로" },
        { label: "시제 후퇴", ko: "평서문과 같은 규칙" },
      ],
      wordOrder: "핵심은 '주어가 먼저, 동사가 나중'입니다: asked where she was (✓) / asked where was she (✗). 의문사가 주어인 경우는 순서가 그대로입니다: \"Who called?\" → He asked who had called.",
    },
    explanation: [
      {
        heading: "질문 어순을 평서문 어순으로",
        body:
          "직접 질문은 'Where do you work?'처럼 조동사가 주어 앞에 옵니다. 하지만 전달할 때는 더 이상 질문이 아니라 문장의 일부이므로, 평서문 어순으로 바꿉니다: 'He asked me where I worked.' 'What time is it?' → 'She asked what time it was.' 'Why are you crying?' → 'He asked why I was crying.' 'Where is the station?' → 'She asked where the station was.' 이 원리는 다음 단원의 간접 의문문(Could you tell me where the station is?)과 같으니 함께 연습하면 좋습니다.",
      },
      {
        heading: "Yes/No 질문은 if / whether",
        body:
          "의문사가 없는 질문은 if나 whether를 넣어 전달합니다. 'Do you speak English?' → 'He asked if I spoke English.' 'Have you finished?' → 'She asked whether I had finished.' 'Can you help me?' → 'He asked if I could help him.' whether는 조금 더 격식 있고, 'whether or not'처럼 두 가지 가능성을 강조할 때도 씁니다. 대화에서는 if가 훨씬 흔합니다. if를 빠뜨리고 'She asked I was OK'(✗)라고 하지 않도록 주의하세요.",
      },
      {
        heading: "do / does / did는 사라진다",
        body:
          "직접 질문의 do, does, did는 질문을 만들기 위한 장치일 뿐이라, 평서문 어순으로 바꾸면 필요 없어집니다. 대신 시제는 본동사에 표시합니다. 'Where did you go?' → 'She asked where I had gone.' 'Does he like coffee?' → 'She asked if he liked coffee.' 'What do you want?' → 'He asked what I wanted.' 'He asked what did I want'(✗)는 한국어 화자에게 아주 흔한 실수이니 특히 신경 쓰세요.",
      },
      {
        heading: "다양한 전달 동사",
        body:
          "asked 외에도 질문을 전할 때 쓰는 표현이 있습니다. wanted to know: 'The teacher wanted to know why I was late.' wondered: 'I wondered if she was angry.'(그녀가 화났는지 궁금했다) enquired / inquired는 격식 있는 표현으로 업무 메일에 씁니다. 또 명령이나 부탁은 asked + 사람 + to부정사로 전합니다: 'Can you open the window?' → 'She asked me to open the window.' 질문인지 부탁인지에 따라 구조가 달라진다는 점도 기억하세요.",
      },
    ],
    examples: [
      { en: "\"Where do you live?\" → She asked me where I lived.", ko: "그녀는 내가 어디 사는지 물었다.", note: "의문사 + 주어 + 동사." },
      { en: "\"Are you OK?\" → He asked if I was OK.", ko: "그는 내가 괜찮은지 물었다.", note: "Yes/No → if." },
      { en: "\"What did you buy?\" → She asked what I had bought.", ko: "그녀는 내가 뭘 샀는지 물었다.", note: "did 삭제, 과거 → 과거완료." },
      { en: "\"Can you drive?\" → He asked whether I could drive.", ko: "그는 내가 운전할 수 있는지 물었다.", note: "whether = if (격식)." },
      { en: "The teacher wanted to know why I was late.", ko: "선생님은 내가 왜 늦었는지 알고 싶어 하셨다.", note: "wanted to know." },
      { en: "\"Can you help me?\" → She asked me to help her.", ko: "그녀는 나에게 도와 달라고 했다.", note: "부탁 = asked + 사람 + to." },
    ],
    mistakes: [
      { wrong: "She asked where did I live.", right: "She asked where I lived.", why: "평서문 어순, did 삭제." },
      { wrong: "He asked me was I tired.", right: "He asked me if I was tired.", why: "Yes/No 질문은 if / whether." },
      { wrong: "She asked what time is it?", right: "She asked what time it was.", why: "평서문 어순 + 시제 후퇴 + 물음표 없음." },
      { wrong: "He asked me that where I worked.", right: "He asked me where I worked.", why: "의문사 앞에 that ✗." },
    ],
    comparison: {
      title: "직접 질문 vs 간접 질문",
      headers: ["직접 질문", "간접 질문 (전달)"],
      rows: [
        { a: "\"Where is the bank?\"", b: "He asked where the bank was." },
        { a: "\"Do you like sushi?\"", b: "She asked if I liked sushi." },
        { a: "\"Why did you leave?\"", b: "They asked why I had left." },
      ],
      summary: "질문을 전달할 때는 '주어 + 동사' 어순으로 바꾸고, 의문사가 없으면 if / whether를 넣습니다.",
    },
  },
  {
    id: "second-conditional",
    level: "B1",
    title: "Second conditional",
    titleKo: "2차 조건문 (If I had …, I would …)",
    concept:
      "2차 조건문은 현재나 미래에 사실이 아니거나 일어날 가능성이 거의 없는 일을 상상할 때 씁니다: If I won the lottery, I would travel around the world.(복권에 당첨된다면 세계 여행을 할 텐데) 형태는 If + 과거시제, would + 동사원형입니다. 여기서 과거시제는 과거의 시간을 뜻하는 것이 아니라 '현실과 거리가 멀다'는 신호입니다. 그래서 'If I had a car'는 '지금 차가 없지만, 있다면'이라는 의미입니다. 한국어의 '~라면 ~할 텐데'에 해당하며, 꿈, 상상, 조언, 정중한 거절 등 다양한 상황에서 쓰입니다.",
    structure: {
      formulas: [
        "If + 주어 + 과거시제, 주어 + would + 동사원형",
        "If I had more time, I would learn to cook.",
        "순서 바꾸기: I would learn to cook if I had more time. (쉼표 없음)",
        "would 대신: could (할 수 있을 텐데), might (할지도 모를 텐데)",
      ],
      parts: [
        { label: "If + 과거시제", ko: "현재의 비현실 조건" },
        { label: "would + 동사원형", ko: "상상한 결과" },
        { label: "'d", ko: "would의 축약 (I'd, she'd)" },
        { label: "could / might", ko: "가능성이나 능력을 상상" },
      ],
      wordOrder: "if절이 앞에 오면 쉼표를 찍고, 뒤에 오면 쉼표 없이 씁니다. would는 if절에 쓰지 않습니다: If I would have money(✗) → If I had money. 의문문: What would you do if you saw a ghost?",
    },
    explanation: [
      {
        heading: "과거시제 = 현실과의 거리",
        body:
          "2차 조건문의 if절은 과거형이지만 시간은 현재나 미래입니다. 'If I lived in Jeju, I would go to the beach every day.'는 '지금 제주에 살지 않지만, 산다면'이라는 뜻입니다. 영어는 과거시제를 써서 '이건 현실이 아니다'라는 거리감을 표현합니다. 한국어 화자는 '지금' 이야기를 하는데 왜 과거형을 쓰는지 헷갈려서 'If I have money, I would buy …'처럼 시제를 섞는 실수를 자주 합니다. if절은 과거, 결과절은 would로 짝을 맞추세요.",
      },
      {
        heading: "if절에는 would를 쓰지 않는다",
        body:
          "가장 흔한 실수는 if절에도 would를 넣는 것입니다. 'If I would be rich, I would buy a house.'(✗) → 'If I were rich, I would buy a house.' 'If she would know, she would tell us.'(✗) → 'If she knew, she would tell us.' would는 결과절에만 씁니다. 반대로 결과절에 과거형만 쓰는 것도 틀립니다: 'If I had time, I helped you.'(✗) → 'I would help you.' 공식을 문장 덩어리로 여러 번 소리 내어 연습하면 자연스럽게 익힐 수 있습니다.",
      },
      {
        heading: "could와 might로 뉘앙스 바꾸기",
        body:
          "결과절에 would 대신 could나 might를 쓸 수 있습니다. could는 '~할 수 있을 텐데'(능력·가능): 'If I had a car, I could drive you home.' might는 '~할지도 모를 텐데'(불확실): 'If you asked him nicely, he might say yes.' if절에 could를 쓰면 '~할 수 있다면'이 됩니다: 'If I could speak Japanese, I would work in Tokyo.' 이렇게 조동사를 바꾸면 상상의 확신 정도를 세밀하게 표현할 수 있습니다.",
      },
      {
        heading: "질문과 대화에서 쓰기",
        body:
          "2차 조건문은 '만약 ~라면 어떻게 할래?' 같은 가상 질문에 아주 자주 쓰입니다. 'What would you do if you found a wallet in the street?' 'Where would you live if you could live anywhere?' 대답은 주로 would / I'd로 시작합니다: 'I'd take it to the police.' 'I'd probably live in Lisbon.' 대화에서는 결과절만 말하는 경우도 많습니다: 'I'd love that!'(그러면 정말 좋겠다) 'That would be great.'(그러면 좋겠어요)",
      },
    ],
    examples: [
      { en: "If I won the lottery, I would quit my job.", ko: "복권에 당첨된다면 일을 그만둘 텐데.", note: "비현실적인 상상." },
      { en: "If I had more time, I'd learn to play the guitar.", ko: "시간이 더 있다면 기타를 배울 텐데.", note: "I'd = I would." },
      { en: "What would you do if you saw a ghost?", ko: "유령을 본다면 어떻게 할 거야?", note: "가상 질문." },
      { en: "If I had a car, I could drive you home.", ko: "차가 있다면 집까지 태워다 줄 수 있을 텐데.", note: "could = 할 수 있을 텐데." },
      { en: "She would be happier if she lived near the sea.", ko: "그녀는 바닷가 근처에 산다면 더 행복할 텐데.", note: "if절이 뒤 = 쉼표 없음." },
      { en: "If you asked him, he might help you.", ko: "네가 부탁하면 그가 도와줄지도 몰라.", note: "might = 불확실." },
    ],
    mistakes: [
      { wrong: "If I would have money, I would buy a car.", right: "If I had money, I would buy a car.", why: "if절에 would ✗." },
      { wrong: "If I have more time, I would travel.", right: "If I had more time, I would travel.", why: "2차 조건문의 if절은 과거시제." },
      { wrong: "If I knew the answer, I told you.", right: "If I knew the answer, I would tell you.", why: "결과절은 would + 동사원형." },
      { wrong: "I would buy a house, if I was rich.", right: "I would buy a house if I was rich.", why: "if절이 뒤에 오면 쉼표 없음." },
    ],
    comparison: {
      title: "현실 vs 상상",
      headers: ["현실 (현재시제)", "상상 (2차 조건문)"],
      rows: [
        { a: "I don't have a car.", b: "If I had a car, I would drive to work." },
        { a: "I'm not rich.", b: "If I were rich, I would buy a house in Jeju." },
        { a: "I can't speak French.", b: "If I could speak French, I'd move to Paris." },
      ],
      summary: "현실과 반대되는 현재·미래를 상상할 때 If + 과거, would + 동사원형을 씁니다.",
    },
  },
  {
    id: "if-i-were-you",
    level: "B1",
    title: "If I were you",
    titleKo: "If I were you (내가 너라면)",
    concept:
      "If I were you, I would/I'd …는 '내가 너라면 ~할 거야'라는 뜻으로, 상대방에게 부드럽게 조언할 때 씁니다: If I were you, I'd talk to your manager.(내가 너라면 매니저랑 얘기해 볼 거야) 내가 상대방이 되는 것은 불가능하므로 2차 조건문을 씁니다. 여기서 주어가 I인데도 was가 아니라 were를 쓰는 것이 특징입니다. 2차 조건문에서는 모든 주어에 were를 쓸 수 있고, 특히 If I were you는 고정 표현이라 was보다 were가 훨씬 자연스럽습니다. You should …보다 부드럽고 공감하는 느낌을 줍니다.",
    structure: {
      formulas: [
        "If I were you, I would / I'd + 동사원형",
        "If I were you, I wouldn't + 동사원형 (하지 않을 거야)",
        "줄여서: I'd … if I were you. / I wouldn't … if I were you.",
        "If I were in your shoes / in your position = If I were you",
      ],
      parts: [
        { label: "were", ko: "모든 주어에 가능 (특히 If I were you)" },
        { label: "I'd", ko: "I would 축약, 대화에서 거의 항상" },
        { label: "I wouldn't", ko: "부정 조언" },
        { label: "in your shoes", ko: "네 입장이라면 (관용 표현)" },
      ],
      wordOrder: "대화에서는 if절을 뒤에 두거나 아예 생략하는 경우가 많습니다: I'd call her if I were you. / I wouldn't worry about it. 조언의 핵심(동사)을 먼저 말하면 더 자연스럽습니다.",
    },
    explanation: [
      {
        heading: "조언을 부드럽게 하는 방법",
        body:
          "You should …는 직접적인 조언이고, If I were you, I'd …는 '내가 네 입장이라면'이라고 공감하며 제안하는 느낌입니다. 'You should quit your job.'(그만둬야 해)보다 'If I were you, I'd look for another job.'(나라면 다른 일을 찾아볼 거야)이 훨씬 부드럽습니다. 특히 상대가 고민을 털어놓을 때, 상사나 어른에게 조심스럽게 의견을 말할 때 유용합니다. 결정은 상대에게 맡기면서 내 의견을 전하는 표현입니다.",
      },
      {
        heading: "왜 was가 아니라 were인가?",
        body:
          "2차 조건문에서 be동사는 전통적으로 모든 주어에 were를 씁니다: If I were rich, If she were here, If it were possible. 현대 영어 대화에서는 'If I was rich'도 많이 쓰지만, 'If I were you'는 고정 표현이라 거의 항상 were를 씁니다. 시험이나 격식 있는 글에서는 were가 안전합니다. 'If I was you'라고 해도 의미는 통하지만 교육받은 화자에게는 어색하게 들릴 수 있습니다.",
      },
      {
        heading: "부정 조언: I wouldn't …",
        body:
          "'하지 마'라고 부드럽게 말할 때는 I wouldn't …를 씁니다. 'If I were you, I wouldn't lend him any more money.'(나라면 그에게 더 이상 돈을 빌려주지 않을 거야) 'I wouldn't worry about it.'(나라면 그거 걱정 안 하겠어 = 걱정하지 마) 'I wouldn't eat that if I were you.'(나라면 그거 안 먹겠어) Don't …라는 명령보다 훨씬 공손하고 친근하게 들립니다.",
      },
      {
        heading: "비슷한 조언 표현들",
        body:
          "같은 의미로 쓸 수 있는 표현을 함께 알아 두면 대화가 풍부해집니다. If I were in your shoes, I'd … (네 입장이라면), If I were in your position, I'd … (조금 더 격식), Why don't you …? (~하는 게 어때?), Have you thought about -ing? (~하는 거 생각해 봤어?), It might be a good idea to … (~하는 게 좋을지도 몰라). 상대와 상황에 따라 직접적인 should와 부드러운 If I were you를 골라 쓰세요.",
      },
    ],
    examples: [
      { en: "If I were you, I'd talk to your manager.", ko: "내가 너라면 매니저랑 얘기해 볼 거야.", note: "부드러운 조언." },
      { en: "If I were you, I wouldn't buy that phone.", ko: "나라면 그 폰 안 살 거야.", note: "부정 조언." },
      { en: "I'd see a doctor if I were you.", ko: "나라면 병원에 가 보겠어.", note: "if절을 뒤로." },
      { en: "I wouldn't worry about it.", ko: "그거 걱정 안 해도 돼.", note: "if절 생략." },
      { en: "If I were in your shoes, I'd take the job.", ko: "네 입장이라면 나는 그 일을 맡겠어.", note: "in your shoes." },
      { en: "If she were here, she'd know what to do.", ko: "그녀가 여기 있다면 뭘 해야 할지 알 텐데.", note: "she + were." },
    ],
    mistakes: [
      { wrong: "If I am you, I will call her.", right: "If I were you, I'd call her.", why: "불가능한 가정 → 2차 조건문." },
      { wrong: "If I were you, I will apologize.", right: "If I were you, I would apologize.", why: "결과절은 would." },
      { wrong: "If I were you, I don't go.", right: "If I were you, I wouldn't go.", why: "부정 조언은 wouldn't." },
      { wrong: "If I would be you, I'd study more.", right: "If I were you, I'd study more.", why: "if절에 would ✗." },
    ],
    comparison: {
      title: "should vs If I were you",
      headers: ["You should … (직접적)", "If I were you, I'd … (부드러움)"],
      rows: [
        { a: "You should apologize.", b: "If I were you, I'd apologize." },
        { a: "You shouldn't eat that.", b: "I wouldn't eat that if I were you." },
        { a: "You should take a break.", b: "If I were in your shoes, I'd take a break." },
      ],
      summary: "should는 분명한 조언, If I were you는 공감하며 제안하는 부드러운 조언입니다.",
    },
  },
  {
    id: "first-vs-second",
    level: "B1",
    title: "First vs second conditional",
    titleKo: "1차 조건문 vs 2차 조건문",
    concept:
      "1차 조건문(If + 현재, will)과 2차 조건문(If + 과거, would)의 차이는 '시간'이 아니라 '가능성'입니다. 둘 다 현재나 미래에 관한 이야기지만, 1차는 실제로 일어날 수 있는 일, 2차는 일어날 가능성이 낮거나 현실과 다른 일입니다: If it rains tomorrow, I'll stay home.(내일 비가 올 수도 있다) If it snowed in Busan, I'd build a snowman.(부산엔 눈이 거의 안 온다) 같은 상황도 말하는 사람이 가능성을 어떻게 보느냐에 따라 형태가 달라집니다.",
    structure: {
      formulas: [
        "1차 (현실적 가능성): If + 현재, will + 동사원형",
        "2차 (낮은 가능성·비현실): If + 과거, would + 동사원형",
        "If I get the job, I'll buy a car. (면접을 봤고 붙을 수도 있음)",
        "If I got the job, I'd buy a car. (붙을 가능성이 낮다고 생각함)",
      ],
      parts: [
        { label: "1차: will", ko: "실제로 일어날 수 있음" },
        { label: "2차: would", ko: "상상, 가능성 낮음, 현실과 반대" },
        { label: "현재 / 과거", ko: "if절의 시제가 가능성을 표시" },
        { label: "같은 상황", ko: "화자의 판단에 따라 선택" },
      ],
      wordOrder: "두 조건문 모두 if절이 앞이면 쉼표, 뒤면 쉼표 없음. 두 형태를 섞지 않습니다: If I have time, I would …(✗) / If I had time, I will …(✗).",
    },
    explanation: [
      {
        heading: "기준은 가능성",
        body:
          "많은 학생이 '1차는 미래, 2차는 현재'라고 외우지만, 정확한 기준은 가능성입니다. 'If I see Jin, I'll tell him.'은 진을 만날 가능성이 실제로 있을 때입니다. 'If I saw a tiger in the street, I'd run.'은 거리에서 호랑이를 볼 가능성이 거의 없기 때문에 2차입니다. 'If I lose my job, I'll look for another one.'(현실적 걱정) vs 'If I lost my job, I'd travel for a year.'(가볍게 상상) 같은 미래 이야기도 말하는 사람의 판단에 따라 둘 다 가능합니다.",
      },
      {
        heading: "현실과 반대인 현재는 2차만",
        body:
          "지금의 사실과 반대되는 상황은 항상 2차 조건문입니다. 'I don't have a dog.' → 'If I had a dog, I'd walk it every day.' 'I'm not tall.' → 'If I were taller, I'd play basketball.' 이런 경우 1차 조건문(If I have a dog, I'll …)을 쓰면 '개가 생기면 ~하겠다'는 현실적인 계획처럼 들립니다. 이미 개를 키울 계획이 있다면 1차가 맞고, 단순한 상상이라면 2차가 맞습니다.",
      },
      {
        heading: "같은 문장, 다른 느낌",
        body:
          "같은 내용도 조건문 종류에 따라 듣는 사람이 받는 인상이 달라집니다. 친구가 'If I pass the exam, I'll have a party.'라고 하면 자신감이 있다는 뜻이고, 'If I passed the exam, I'd have a party.'라고 하면 합격 가능성을 낮게 본다는 뜻입니다. 업무 상황에서 'If you send it today, we'll process it tomorrow.'는 실제 절차 안내이고, 'If you sent it today, we'd process it tomorrow.'는 좀 더 조심스럽고 공손한 제안처럼 들립니다.",
      },
      {
        heading: "혼동하기 쉬운 실수",
        body:
          "두 조건문을 섞는 것이 가장 흔한 실수입니다. 'If I have money, I would buy it.'(✗) 'If I had money, I will buy it.'(✗) 조건절과 결과절의 짝을 맞추세요: 현재 + will, 과거 + would. 또 2차 조건문에서 if절의 과거시제를 보고 과거 이야기로 착각하지 마세요. 과거의 일을 상상할 때는 B2에서 배울 3차 조건문(If I had known, I would have …)을 씁니다.",
      },
    ],
    examples: [
      { en: "If it rains tomorrow, I'll stay home.", ko: "내일 비가 오면 집에 있을 거야.", note: "1차: 실제 가능성." },
      { en: "If it snowed in Busan, I'd build a snowman.", ko: "부산에 눈이 온다면 눈사람을 만들 텐데.", note: "2차: 거의 불가능." },
      { en: "If I get the job, I'll move to Seoul.", ko: "그 일자리를 얻으면 서울로 이사할 거야.", note: "1차: 자신 있음." },
      { en: "If I got the job, I'd be amazed.", ko: "그 일자리를 얻는다면 깜짝 놀랄 거야.", note: "2차: 가능성 낮게 봄." },
      { en: "If you study, you'll pass.", ko: "공부하면 합격할 거야.", note: "1차: 현실적 조언." },
      { en: "If I were a bird, I'd fly to Jeju.", ko: "내가 새라면 제주로 날아갈 텐데.", note: "2차: 불가능." },
    ],
    mistakes: [
      { wrong: "If I have money, I would buy a new laptop.", right: "If I had money, I would buy a new laptop. / If I have money, I'll buy a new laptop.", why: "현재 + will 또는 과거 + would로 짝 맞추기." },
      { wrong: "If I was a bird, I will fly.", right: "If I were a bird, I would fly.", why: "불가능한 상상 = 2차 조건문." },
      { wrong: "If it will rain, I'll stay home.", right: "If it rains, I'll stay home.", why: "1차 조건문의 if절에도 will ✗." },
      { wrong: "If I lived in London last year, I would see you.", right: "(과거 상상은 3차 조건문: If I had lived …, I would have seen you.)", why: "2차 조건문은 현재·미래만." },
    ],
    comparison: {
      title: "1차 vs 2차 조건문",
      headers: ["1차: If + 현재, will", "2차: If + 과거, would"],
      rows: [
        { a: "If I have time, I'll call you. (시간이 날 수도 있음)", b: "If I had time, I'd call you. (시간이 없음)" },
        { a: "If she comes, we'll start. (올 수도 있음)", b: "If she came, we'd be surprised. (안 올 것 같음)" },
        { a: "현실적인 계획, 경고, 약속", b: "상상, 꿈, 부드러운 조언" },
      ],
      summary: "일어날 수 있으면 1차, 가능성이 낮거나 현실과 반대면 2차를 씁니다.",
    },
  },
  {
    id: "pp-continuous",
    level: "B1",
    title: "Present perfect continuous",
    titleKo: "현재완료진행형 (have been -ing)",
    concept:
      "현재완료진행형(have / has been + -ing)은 과거에 시작해서 지금까지 계속되고 있는 동작, 또는 방금 전까지 계속되어 그 흔적이 지금 보이는 동작을 말할 때 씁니다: I've been learning English for three years.(3년째 영어를 배우고 있다) You look tired. Have you been running?(피곤해 보여. 뛰고 있었어?) 한국어의 '~해 오고 있다, ~하던 중이었다'에 해당합니다. 현재완료(have + p.p.)가 결과나 경험에 초점을 둔다면, 현재완료진행형은 동작이 얼마나 오래, 계속해서 이어졌는지에 초점을 둡니다.",
    structure: {
      formulas: [
        "긍정: 주어 + have / has been + -ing (She has been working all day.)",
        "부정: 주어 + haven't / hasn't been + -ing (I haven't been sleeping well.)",
        "의문: Have / Has + 주어 + been + -ing? (Have you been waiting long?)",
        "기간: for + 기간 / since + 시작 시점 (for two hours, since 9 a.m.)",
      ],
      parts: [
        { label: "have / has", ko: "주어에 따라 (he/she/it → has)" },
        { label: "been", ko: "항상 been (변하지 않음)" },
        { label: "-ing", ko: "계속되는 동작" },
        { label: "for / since", ko: "얼마나 오래 / 언제부터" },
      ],
      wordOrder: "축약형이 대화에서 일반적입니다: I've been, she's been, we've been. 의문문은 Have / Has를 앞으로: Has it been raining? 기간 표현은 문장 끝에 둡니다: I've been studying since 8 a.m.",
    },
    explanation: [
      {
        heading: "지금까지 계속되는 동작",
        body:
          "현재완료진행형의 첫 번째 쓰임은 과거에 시작해 지금도 계속되는 동작입니다. 'I've been waiting for you for an hour!'(한 시간째 너를 기다리고 있어!) 'She's been living in London since 2020.' 'We've been working on this project all week.' 한국어 화자는 이런 상황에서 현재진행형을 써서 'I'm waiting for an hour'(✗)라고 하는 실수를 자주 합니다. 영어에서는 '얼마나 오래'를 말하는 순간(for / since / all day) 현재완료(진행)형이 필요합니다.",
      },
      {
        heading: "방금까지 하던 일의 흔적",
        body:
          "두 번째 쓰임은 동작이 방금 끝났거나 잠시 멈췄지만 그 결과나 흔적이 지금 보일 때입니다. 'Your eyes are red. Have you been crying?'(눈이 빨개. 울었어?) 'I'm sweaty because I've been running.'(뛰어서 땀이 나) 'The ground is wet. It's been raining.'(땅이 젖었어. 비가 왔나 봐) 이때는 기간 표현 없이도 씁니다. 지금 보이는 증거를 보고 직전의 계속된 동작을 설명한다는 점이 핵심입니다.",
      },
      {
        heading: "상태 동사에는 쓰지 않는다",
        body:
          "know, like, love, want, believe, own, belong 같은 상태 동사는 진행형을 쓰지 않으므로 현재완료진행형도 쓰지 않습니다. 이런 동사로 '얼마나 오래'를 말할 때는 현재완료를 씁니다. 'I've been knowing him for ten years.'(✗) → 'I've known him for ten years.' 'She's been having a car since May.'(✗) → 'She's had a car since May.' live, work, study처럼 동작과 상태 중간의 동사는 두 형태 모두 가능하며 의미 차이가 거의 없습니다.",
      },
      {
        heading: "근황을 말할 때 유용하다",
        body:
          "오랜만에 만난 친구에게 근황을 말할 때 현재완료진행형이 아주 자주 쓰입니다. 'What have you been doing lately?'(요즘 뭐 하고 지냈어?) 'I've been working a lot, and I've been going to the gym.' 'I've been meaning to call you.'(전화하려고 계속 마음먹고 있었어) 이렇게 최근 한동안 계속해 온 일을 말할 때 lately, recently, these days와 함께 씁니다. 근황 이메일이나 메시지에서도 빠지지 않는 표현입니다.",
      },
    ],
    examples: [
      { en: "I've been learning English for three years.", ko: "3년째 영어를 배우고 있다.", note: "지금도 계속." },
      { en: "She's been working here since 2021.", ko: "그녀는 2021년부터 여기서 일하고 있다.", note: "since + 시작 시점." },
      { en: "You look tired. Have you been running?", ko: "피곤해 보여. 뛰고 있었어?", note: "흔적 → 직전 동작." },
      { en: "It's been raining all morning.", ko: "아침 내내 비가 오고 있다.", note: "all morning = 계속." },
      { en: "I haven't been sleeping well lately.", ko: "요즘 잠을 잘 못 자고 있다.", note: "부정 + lately." },
      { en: "What have you been doing recently?", ko: "요즘 뭐 하고 지냈어?", note: "근황 질문." },
    ],
    mistakes: [
      { wrong: "I'm waiting here for 30 minutes.", right: "I've been waiting here for 30 minutes.", why: "기간과 함께 → 현재완료진행형." },
      { wrong: "She has been work all day.", right: "She has been working all day.", why: "been 뒤에는 -ing." },
      { wrong: "I've been knowing him since school.", right: "I've known him since school.", why: "상태 동사는 현재완료." },
      { wrong: "He have been studying for hours.", right: "He has been studying for hours.", why: "3인칭 단수는 has." },
    ],
    comparison: {
      title: "현재진행형 vs 현재완료진행형",
      headers: ["현재진행형 (지금 이 순간)", "현재완료진행형 (과거부터 지금까지)"],
      rows: [
        { a: "I'm waiting for the bus.", b: "I've been waiting for the bus for 20 minutes." },
        { a: "It's raining.", b: "It's been raining since this morning." },
        { a: "She's studying in the library.", b: "She's been studying all afternoon." },
      ],
      summary: "지금 하고 있는 동작이 '얼마나 오래' 이어졌는지 말하는 순간 have been + -ing가 필요합니다.",
    },
  },
  {
    id: "pp-simple-vs-continuous",
    level: "B1",
    title: "Present perfect simple vs continuous",
    titleKo: "현재완료 vs 현재완료진행형",
    concept:
      "현재완료(have + p.p.)와 현재완료진행형(have been + -ing)은 둘 다 과거와 현재를 잇지만 초점이 다릅니다. 현재완료는 결과, 완성, 횟수, 양에 초점을 둡니다: I've written three emails.(이메일 세 통을 썼다, 결과) 현재완료진행형은 동작 자체, 지속 시간, 아직 끝나지 않음에 초점을 둡니다: I've been writing emails all morning.(아침 내내 이메일을 쓰고 있었다, 과정) 그래서 '몇 개, 몇 번'이 나오면 현재완료, '얼마나 오래'가 나오면 현재완료진행형이 자연스러운 경우가 많습니다.",
    structure: {
      formulas: [
        "결과·완성: have + p.p. (I've painted the room. → 다 칠했다)",
        "과정·지속: have been + -ing (I've been painting the room. → 칠하는 중이었다)",
        "횟수·양: have + p.p. (She's read five books this month.)",
        "시간의 길이: have been + -ing (She's been reading for two hours.)",
      ],
      parts: [
        { label: "How many / How much", ko: "→ 현재완료" },
        { label: "How long", ko: "→ 현재완료진행형 (상태 동사는 현재완료)" },
        { label: "끝난 결과", ko: "→ 현재완료" },
        { label: "아직 진행 중 / 흔적", ko: "→ 현재완료진행형" },
      ],
      wordOrder: "두 형태 모두 for / since와 쓸 수 있습니다. 숫자로 양을 말할 때는 현재완료진행형을 쓰지 않습니다: I've been drinking three cups of coffee(✗) → I've drunk three cups of coffee.",
    },
    explanation: [
      {
        heading: "결과 vs 과정",
        body:
          "같은 동사라도 무엇을 강조하느냐에 따라 형태가 달라집니다. 'I've painted the kitchen.'은 페인트칠이 끝났고 부엌이 새로 칠해졌다는 결과를 말합니다. 'I've been painting the kitchen.'은 한동안 칠하는 일을 해 왔다는 과정을 말하며, 아직 끝나지 않았을 수도 있고 옷에 페인트가 묻은 이유를 설명할 수도 있습니다. 'Why are your hands blue?' – 'I've been painting.'(과정) / 'Do you like the kitchen?' – 'Yes, I've painted it blue.'(결과)",
      },
      {
        heading: "숫자가 나오면 현재완료",
        body:
          "몇 개, 몇 번, 얼마만큼처럼 양을 말할 때는 현재완료를 씁니다. 'I've written three reports today.'(✓) 'I've been writing three reports.'(✗) 'She's visited Japan five times.'(✓) 반면 시간의 길이는 현재완료진행형이 자연스럽습니다: 'I've been writing reports all day.' 'She's been travelling for two months.' 한 문장 안에서 두 형태를 함께 쓸 수도 있습니다: 'I've been studying all morning, and I've finished two chapters.'",
      },
      {
        heading: "끝났는가, 계속되는가",
        body:
          "현재완료는 동작이 완료되었음을 나타낼 수 있지만, 현재완료진행형은 동작이 아직 계속되거나 막 멈췄음을 나타냅니다. 'I've read your book.'(다 읽었다) vs 'I've been reading your book.'(읽는 중이다, 아직 다 못 읽음) 'Someone has eaten my cake!'(케이크가 없어졌다) vs 'Someone has been eating my cake!'(케이크가 조금 줄었다) 이 차이는 동화나 일상 대화에서 자주 드러나니 문맥으로 익히세요.",
      },
      {
        heading: "둘 다 가능한 경우",
        body:
          "live, work, study, teach처럼 오랫동안 지속되는 동사는 for / since와 함께 쓸 때 두 형태 모두 자연스럽고 의미 차이가 거의 없습니다. 'I've lived here for ten years.' = 'I've been living here for ten years.' 다만 현재완료진행형이 조금 더 '일시적'인 느낌을 줄 수 있습니다: 'I've been living with my parents since I lost my job.'(잠시 함께 사는 중) 상태 동사(know, like, have)는 항상 현재완료만 씁니다.",
      },
    ],
    examples: [
      { en: "I've painted the living room. Do you like it?", ko: "거실을 다 칠했어. 마음에 들어?", note: "결과." },
      { en: "I've been painting all day, so I'm exhausted.", ko: "하루 종일 페인트칠을 해서 녹초야.", note: "과정·지속." },
      { en: "She's read five books this month.", ko: "그녀는 이번 달에 책 다섯 권을 읽었다.", note: "양 → 현재완료." },
      { en: "She's been reading for two hours.", ko: "그녀는 두 시간째 책을 읽고 있다.", note: "시간 → 진행형." },
      { en: "Someone has been using my laptop.", ko: "누가 내 노트북을 쓰고 있었어.", note: "흔적." },
      { en: "I've known Hana for fifteen years.", ko: "하나를 안 지 15년 됐다.", note: "상태 동사 → 현재완료." },
    ],
    mistakes: [
      { wrong: "I've been drinking four cups of coffee today.", right: "I've drunk four cups of coffee today.", why: "양(four cups) → 현재완료." },
      { wrong: "Look! I've been finishing my homework!", right: "Look! I've finished my homework!", why: "완성된 결과 → 현재완료." },
      { wrong: "I've had this headache since I've been waking up.", right: "I've had this headache since I woke up.", why: "since 뒤의 시작 시점은 과거시제." },
      { wrong: "How many hours have you been sleeping last night?", right: "How many hours did you sleep last night?", why: "끝난 과거 시점(last night)은 과거시제." },
    ],
    comparison: {
      title: "현재완료 vs 현재완료진행형",
      headers: ["have + p.p. (결과·횟수)", "have been + -ing (과정·지속)"],
      rows: [
        { a: "I've cleaned the house. (깨끗해졌다)", b: "I've been cleaning. (그래서 피곤하다)" },
        { a: "He's run three marathons.", b: "He's been running for an hour." },
        { a: "We've finished the project.", b: "We've been working on the project for months." },
      ],
      summary: "'몇 개·다 했다'는 현재완료, '얼마나 오래·하는 중'은 현재완료진행형입니다.",
    },
  },
  {
    id: "how-long-questions",
    level: "B1",
    title: "How long …?",
    titleKo: "How long 질문 (얼마나 오래 ~했어?)",
    concept:
      "How long으로 기간을 물을 때는 동작이 지금도 계속되는지, 이미 끝났는지에 따라 시제가 달라집니다. 지금도 계속되는 일: How long have you been learning English?(영어 배운 지 얼마나 됐어?) 상태 동사: How long have you known each other?(서로 안 지 얼마나 됐어?) 이미 끝난 과거의 일: How long did you live in Japan?(일본에 얼마나 살았어? 지금은 안 삶) 미래의 일: How long will you stay?(얼마나 머물 거야?) 대답은 for + 기간, since + 시작 시점으로 합니다.",
    structure: {
      formulas: [
        "계속 중: How long have / has + 주어 + been + -ing?",
        "상태 동사: How long have / has + 주어 + p.p.? (known, had, been)",
        "끝난 과거: How long did + 주어 + 동사원형?",
        "대답: for + 기간 (for six months) / since + 시점 (since March)",
      ],
      parts: [
        { label: "How long have you been …?", ko: "지금도 하고 있는 일" },
        { label: "How long have you had / known …?", ko: "지금도 계속되는 상태" },
        { label: "How long did you …?", ko: "이미 끝난 일" },
        { label: "It's been + 기간 + since …", ko: "~한 지 …가 됐다" },
      ],
      wordOrder: "질문 어순: How long + have + 주어 + been + -ing? 대답은 짧게 'For two years.' 'Since 2022.' 또는 'About three months.'로 할 수 있습니다. It's been two years since we met. = We met two years ago.",
    },
    explanation: [
      {
        heading: "한국어 '~한 지 얼마나 됐어?'",
        body:
          "한국어의 '영어 배운 지 얼마나 됐어?'는 지금도 배우고 있다는 뜻이므로 영어로는 'How long have you been learning English?'입니다. 한국어 화자는 이를 'How long did you learn English?'(✗, 지금은 안 배운다는 뜻이 됨)나 'How long are you learning English?'(✗)로 말하는 실수를 자주 합니다. 지금도 계속된다면 have been -ing, 끝난 일이라면 did를 쓴다는 기준을 기억하세요.",
      },
      {
        heading: "상태 동사와 How long",
        body:
          "know, have, be처럼 상태를 나타내는 동사는 진행형을 쓰지 않으므로 현재완료로 묻습니다. 'How long have you known Minho?'(민호를 안 지 얼마나 됐어?) 'How long have you had that bag?'(그 가방 산 지 얼마나 됐어?) 'How long have you been married?'(결혼한 지 얼마나 됐어요?) 특히 married, here, in Korea와 함께 쓰는 have been은 매우 자주 쓰는 질문입니다: 'How long have you been in Korea?'",
      },
      {
        heading: "for와 since로 대답하기",
        body:
          "for 뒤에는 기간(얼마 동안), since 뒤에는 시작 시점(언제부터)이 옵니다. for: for ten minutes, for three years, for ages, for a long time. since: since Monday, since 2019, since I was a child, since I moved here. 'since three years'(✗)는 흔한 실수입니다. since 뒤에 문장이 오면 과거시제를 씁니다: 'I've been playing the piano since I was seven.' 대답할 때는 'For about two years.'처럼 짧게 말해도 자연스럽습니다.",
      },
      {
        heading: "It's been … since: 오랜만이야",
        body:
          "'~한 지 …가 됐다'는 It's been + 기간 + since + 과거시제로도 말합니다. 'It's been ages since I saw you!'(너 본 지 진짜 오래됐다!) 'It's been three years since we graduated.'(졸업한 지 3년 됐어) 'How long has it been since you last went home?'(마지막으로 집에 간 지 얼마나 됐어?) 이 표현은 오랜만에 만난 친구와의 대화, 근황 이메일의 첫 문장으로 아주 자연스럽습니다.",
      },
    ],
    examples: [
      { en: "How long have you been learning English?", ko: "영어 배운 지 얼마나 됐어?", note: "지금도 배우는 중." },
      { en: "How long have you known each other?", ko: "서로 안 지 얼마나 됐어요?", note: "상태 동사 know." },
      { en: "How long did you live in Japan?", ko: "일본에 얼마나 살았어?", note: "끝난 일 → did." },
      { en: "I've been working here since March.", ko: "3월부터 여기서 일하고 있다.", note: "since + 시점." },
      { en: "We've been waiting for over an hour.", ko: "한 시간 넘게 기다리고 있다.", note: "for + 기간." },
      { en: "It's been ages since I saw you!", ko: "너 본 지 진짜 오래됐다!", note: "It's been … since." },
    ],
    mistakes: [
      { wrong: "How long are you living in Seoul?", right: "How long have you been living in Seoul?", why: "지금까지의 기간 → 현재완료(진행)형." },
      { wrong: "How long did you know him? (지금도 아는 사이)", right: "How long have you known him?", why: "지금도 계속되는 상태 → 현재완료." },
      { wrong: "I've been studying here since three months.", right: "I've been studying here for three months.", why: "기간 앞에는 for." },
      { wrong: "It's been two years since I have seen her.", right: "It's been two years since I saw her.", why: "since 뒤는 과거시제." },
    ],
    comparison: {
      title: "How long 질문의 시제",
      headers: ["질문", "의미"],
      rows: [
        { a: "How long have you been studying here?", b: "지금도 공부 중 → 지금까지 얼마나" },
        { a: "How long did you study there?", b: "이미 끝남 → 그때 얼마 동안" },
        { a: "How long will you study here?", b: "앞으로 얼마 동안" },
      ],
      summary: "지금도 계속되면 have (been), 끝났으면 did, 앞으로면 will로 묻습니다.",
    },
  },
  {
    id: "indirect-questions",
    level: "B1",
    title: "Indirect questions",
    titleKo: "간접 의문문 (Could you tell me where …?)",
    concept:
      "간접 의문문은 질문을 다른 문장 안에 넣어 더 정중하게 묻는 방법입니다: Where is the station? → Could you tell me where the station is?(역이 어디 있는지 알려주시겠어요?) Do you know …?, Could you tell me …?, I was wondering …, Can I ask …? 같은 표현 뒤에 질문을 붙이면 됩니다. 이때 질문 부분은 평서문 어순(주어 + 동사)으로 바뀌고, do / does / did는 사라집니다. 의문사가 없는 Yes/No 질문은 if 또는 whether를 넣습니다: Do you know if the shop is open? 낯선 사람, 손님, 상사에게 질문할 때 꼭 필요한 표현입니다.",
    structure: {
      formulas: [
        "Could you tell me + 의문사 + 주어 + 동사? (Could you tell me what time it is?)",
        "Do you know + 의문사 + 주어 + 동사? (Do you know where she lives?)",
        "Yes/No: Do you know if / whether + 주어 + 동사? (Do you know if it's open?)",
        "I was wondering if / whether + 주어 + could … (I was wondering if you could help.)",
      ],
      parts: [
        { label: "도입 표현", ko: "Could you tell me / Do you know / I wonder" },
        { label: "의문사 / if", ko: "질문의 종류에 따라" },
        { label: "주어 + 동사", ko: "평서문 어순 (do / does / did 삭제)" },
        { label: "물음표", ko: "도입 표현이 질문이면 ?, I wonder …면 ." },
      ],
      wordOrder: "직접 질문 'What time does the train leave?' → 간접 질문 'Do you know what time the train leaves?' does가 사라지고, leave에 -s가 붙습니다. 'I wonder where he is.'처럼 도입이 평서문이면 마침표를 씁니다.",
    },
    explanation: [
      {
        heading: "왜 간접 의문문을 쓰는가",
        body:
          "'Where is the toilet?'은 문법적으로 맞지만 낯선 사람에게 하면 조금 직접적으로 들립니다. 'Excuse me, could you tell me where the toilet is?'라고 하면 훨씬 정중합니다. 한국어에서 '화장실 어디예요?'와 '화장실이 어디 있는지 여쭤봐도 될까요?'의 차이와 비슷합니다. 호텔, 가게, 공항, 회사 같은 공적인 장소나 처음 만난 사람과 대화할 때 간접 의문문을 쓰면 예의 바른 인상을 줍니다.",
      },
      {
        heading: "어순이 바뀐다: 주어 + 동사",
        body:
          "간접 의문문에서 가장 중요한 규칙은 질문 부분이 평서문 어순이 된다는 것입니다. 'Where is the bank?' → 'Could you tell me where the bank is?' (is가 뒤로) 'When does the shop open?' → 'Do you know when the shop opens?' (does 삭제, open → opens) 'Why did he leave?' → 'Do you know why he left?' (did 삭제, leave → left) 한국어 화자는 'Could you tell me where is the bank?'처럼 질문 어순을 그대로 두는 실수를 가장 많이 합니다.",
      },
      {
        heading: "Yes/No 질문은 if / whether",
        body:
          "의문사가 없는 질문을 간접 의문문으로 만들 때는 if나 whether를 넣습니다. 'Is the museum open today?' → 'Do you know if the museum is open today?' 'Does this bus go to the airport?' → 'Could you tell me whether this bus goes to the airport?' 'Can I pay by card?' → 'I was wondering if I could pay by card.' whether는 if보다 조금 더 격식 있습니다. if를 빠뜨리고 'Do you know the museum is open?'이라고 하면 '박물관이 연 거 알아?'라는 다른 뜻이 됩니다.",
      },
      {
        heading: "I was wondering if …: 가장 정중한 부탁",
        body:
          "I was wondering if …는 '혹시 ~해 주실 수 있을까 해서요'라는 아주 정중한 부탁 표현입니다. 'I was wondering if you could send me the file.' 'I was wondering if I could leave early today.' 과거진행형을 쓰지만 시간은 현재이며, 과거형을 쓸수록 더 조심스럽고 공손한 느낌을 줍니다. 상사에게 부탁할 때, 이메일에서 요청할 때, 호텔이나 가게에서 특별한 요청을 할 때 매우 유용합니다.",
      },
    ],
    examples: [
      { en: "Could you tell me where the station is?", ko: "역이 어디 있는지 알려주시겠어요?", note: "where + 주어 + 동사." },
      { en: "Do you know what time the shop opens?", ko: "가게가 몇 시에 여는지 아세요?", note: "does 삭제, opens." },
      { en: "Do you know if this seat is free?", ko: "이 자리 비어 있는지 아세요?", note: "Yes/No → if." },
      { en: "Can I ask how much this costs?", ko: "이게 얼마인지 여쭤봐도 될까요?", note: "Can I ask + 의문사." },
      { en: "I was wondering if you could help me.", ko: "혹시 도와주실 수 있을까 해서요.", note: "아주 정중한 부탁." },
      { en: "I wonder why she didn't call.", ko: "그녀가 왜 전화를 안 했는지 궁금하다.", note: "평서문 도입 → 마침표." },
    ],
    mistakes: [
      { wrong: "Could you tell me where is the bank?", right: "Could you tell me where the bank is?", why: "평서문 어순: the bank is." },
      { wrong: "Do you know what time does the train leave?", right: "Do you know what time the train leaves?", why: "does 삭제, leaves." },
      { wrong: "Do you know is the shop open?", right: "Do you know if the shop is open?", why: "Yes/No 질문은 if." },
      { wrong: "I wonder where is she?", right: "I wonder where she is.", why: "평서문 어순 + 마침표." },
    ],
    comparison: {
      title: "직접 질문 vs 간접 질문",
      headers: ["직접 질문", "간접 질문 (더 정중함)"],
      rows: [
        { a: "Where is the lift?", b: "Could you tell me where the lift is?" },
        { a: "How much does it cost?", b: "Do you know how much it costs?" },
        { a: "Is breakfast included?", b: "Could you tell me if breakfast is included?" },
      ],
      summary: "도입 표현 + 의문사(또는 if) + 주어 + 동사. 질문 어순과 do / does / did는 사라집니다.",
    },
  },
  {
    id: "polite-requests",
    level: "B1",
    title: "Could you …? / Would you mind …?",
    titleKo: "정중한 요청 (Could you / Would you / Do you think you could)",
    concept:
      "영어에는 부탁의 정중함 단계가 있습니다. 친한 사람에게는 Can you …?, 조금 더 정중하게는 Could you …? / Would you …?, 매우 정중하게는 Would you mind -ing? / Do you think you could …? / I was wondering if you could …를 씁니다. 같은 부탁이라도 상대(친구, 직원, 상사, 처음 보는 사람)와 부탁의 크기(작은 일, 큰 일)에 따라 표현을 바꾸면 훨씬 자연스럽고 예의 바르게 들립니다. 한국어의 '~해 줘', '~해 주세요', '~해 주실 수 있을까요?'처럼 단계를 생각하면 쉽습니다.",
    structure: {
      formulas: [
        "편함: Can you + 동사원형? (Can you pass the salt?)",
        "정중: Could you / Would you + 동사원형? (Could you open the window?)",
        "매우 정중: Do you think you could + 동사원형? / Would you mind + -ing?",
        "허락 구하기: Can I / Could I / May I + 동사원형? (Could I use your phone?)",
      ],
      parts: [
        { label: "Can you", ko: "친구, 가족 (편함)" },
        { label: "Could you / Would you", ko: "직원, 동료 (기본 정중)" },
        { label: "Do you think you could", ko: "큰 부탁, 상사 (매우 정중)" },
        { label: "please", ko: "끝이나 동사 앞에 (Could you please …?)" },
      ],
      wordOrder: "please는 문장 끝이나 동사 바로 앞에 둡니다: Could you help me, please? / Could you please help me? 'Please could you …'도 영국 영어에서 쓰입니다. 대답: Sure. / Of course. / No problem. / I'm afraid I can't.",
    },
    explanation: [
      {
        heading: "Can you vs Could you",
        body:
          "Can you …?는 친구나 가족에게 자연스럽고, Could you …?는 모르는 사람이나 직원, 동료에게 기본적으로 쓰는 정중한 표현입니다. 'Can you pass me the remote?'(리모컨 좀 줘) 'Could you tell me the Wi-Fi password, please?'(와이파이 비밀번호 좀 알려주시겠어요?) 한국어 화자는 어디서나 Can you를 쓰거나 반대로 명령문 + please(Give me water, please)를 쓰는 경우가 많은데, 명령문은 please를 붙여도 꽤 직접적으로 들립니다. 식당이나 가게에서는 Could I have …? / Could you …?가 가장 안전합니다.",
      },
      {
        heading: "큰 부탁은 더 부드럽게",
        body:
          "상대에게 시간이나 노력이 많이 드는 부탁일수록 더 간접적인 표현을 씁니다. 'Do you think you could cover my shift on Saturday?'(토요일 근무 대신 서 줄 수 있을 것 같아?) 'I was wondering if you could look at my CV.'(제 이력서를 봐 주실 수 있을까 해서요) 이런 표현은 상대에게 거절할 여지를 남겨 주기 때문에 부담을 덜어 줍니다. 부탁 앞에 'Sorry to bother you, but …'(번거롭게 해서 죄송하지만)을 붙이면 더 정중합니다.",
      },
      {
        heading: "허락을 구할 때: Could I / May I",
        body:
          "상대에게 무언가를 해 달라는 것이 아니라 내가 해도 되는지 물을 때는 주어가 I입니다. 'Can I sit here?'(편함) 'Could I borrow your pen?'(정중) 'May I ask a question?'(격식) 식당에서 주문할 때도 'Could I have the steak, please?'가 'I want steak.'보다 훨씬 자연스럽습니다. 'Can you give me …?'보다 'Could I have …?'가 손님으로서 더 공손한 표현입니다.",
      },
      {
        heading: "요청에 대답하기",
        body:
          "요청을 들어줄 때: 'Sure.', 'Of course.', 'No problem.', 'Certainly.'(격식) 거절할 때는 이유와 함께 부드럽게: 'I'm afraid I can't. I'm busy that day.', 'Sorry, I'd love to, but …' 단, Would you mind …?로 물으면 대답이 반대가 됩니다. 'Would you mind opening the window?' – 'No, not at all.'(전혀 안 꺼려요 = 열어 드릴게요) 이 부분은 다음 문법에서 자세히 다룹니다.",
      },
    ],
    examples: [
      { en: "Can you pass me the salt?", ko: "소금 좀 건네줄래?", note: "친한 사이." },
      { en: "Could you tell me the Wi-Fi password, please?", ko: "와이파이 비밀번호 좀 알려주시겠어요?", note: "기본 정중." },
      { en: "Would you close the door, please?", ko: "문 좀 닫아 주시겠어요?", note: "Would you = Could you." },
      { en: "Do you think you could help me move on Saturday?", ko: "토요일에 이사 좀 도와줄 수 있을 것 같아?", note: "큰 부탁." },
      { en: "Could I have the bill, please?", ko: "계산서 좀 주시겠어요?", note: "Could I have = 주문·요청." },
      { en: "Sorry to bother you, but could you check my room?", ko: "번거롭게 해서 죄송한데 제 방 좀 확인해 주시겠어요?", note: "부드러운 도입." },
    ],
    mistakes: [
      { wrong: "Give me a coffee.", right: "Could I have a coffee, please?", why: "명령문은 손님으로서 무례하게 들립니다." },
      { wrong: "Could you to help me?", right: "Could you help me?", why: "could 뒤에 to ✗." },
      { wrong: "Do you think could you help me?", right: "Do you think you could help me?", why: "Do you think 뒤는 평서문 어순." },
      { wrong: "Can you please to wait?", right: "Can you please wait?", why: "please 뒤에도 동사원형." },
    ],
    comparison: {
      title: "요청의 정중함 단계",
      headers: ["표현", "상황"],
      rows: [
        { a: "Can you …?", b: "친구, 가족에게 작은 부탁" },
        { a: "Could you … / Would you …?", b: "직원, 동료, 모르는 사람에게 일반적인 부탁" },
        { a: "Do you think you could …? / I was wondering if you could …", b: "상사, 큰 부탁, 이메일" },
      ],
      summary: "상대와의 거리, 부탁의 크기가 커질수록 더 길고 간접적인 표현을 씁니다.",
    },
  },
  {
    id: "would-you-mind",
    level: "B1",
    title: "Would you mind + -ing",
    titleKo: "Would you mind + -ing (~해 주시겠어요?)",
    concept:
      "Would you mind + -ing?는 '~하는 것을 꺼리시나요?'라는 뜻으로, 상대에게 정중하게 부탁하는 표현입니다: Would you mind closing the window?(창문 좀 닫아 주시겠어요?) 허락을 구할 때는 Would you mind if I + 과거시제?를 씁니다: Would you mind if I opened the window?(창문 좀 열어도 될까요?) mind가 '꺼리다'이므로 대답이 반대가 됩니다. 들어줄 때는 'No, not at all.' 'No, of course not.'(전혀 안 꺼려요 = 괜찮아요), 거절할 때는 'Sorry, I'd rather you didn't.' 또는 'Actually, I do mind.'라고 합니다.",
    structure: {
      formulas: [
        "부탁: Would you mind + -ing? (Would you mind waiting a moment?)",
        "허락: Would you mind if I + 과거시제? (Would you mind if I sat here?)",
        "덜 격식: Do you mind if I + 현재시제? (Do you mind if I sit here?)",
        "수락: No, not at all. / No, of course not. / Go ahead.",
      ],
      parts: [
        { label: "mind", ko: "꺼리다, 싫어하다" },
        { label: "-ing", ko: "mind 뒤에는 항상 동명사" },
        { label: "if I + 과거", ko: "내가 해도 되는지 (would와 짝)" },
        { label: "No", ko: "'괜찮다'는 뜻의 수락" },
      ],
      wordOrder: "부정 부탁은 not + -ing: Would you mind not smoking here?(여기서 담배 안 피워 주시겠어요?) 다른 사람이 하는 것을 물을 때: Would you mind me asking a question? (격식, 덜 흔함)",
    },
    explanation: [
      {
        heading: "mind 뒤에는 -ing",
        body:
          "mind는 동명사를 목적어로 가지는 동사입니다. 그래서 'Would you mind to open the door?'(✗)가 아니라 'Would you mind opening the door?'입니다. 앞에서 배운 enjoy, avoid, finish와 같은 그룹입니다. 'Would you mind speaking more slowly?'(조금 천천히 말씀해 주시겠어요?)는 외국어로 대화할 때 정말 유용한 문장이니 통째로 외워 두세요. 'Would you mind repeating that?'(다시 말씀해 주시겠어요?)도 마찬가지입니다.",
      },
      {
        heading: "대답이 반대가 되는 이유",
        body:
          "Would you mind …?는 '~하는 게 싫으세요?'라는 질문이므로, 부탁을 들어줄 때는 'No'(안 싫어요)라고 대답합니다. 'Would you mind helping me?' – 'No, not at all!'(전혀요, 도와드릴게요) 여기서 'Yes'라고 하면 '네, 싫어요'라는 뜻이 되어 거절로 들립니다. 한국어 화자는 '네, 해 드릴게요'라는 생각으로 'Yes, sure.'라고 대답하는 실수를 자주 하는데, 원어민은 문맥으로 이해하기도 하지만 'No problem.', 'Not at all.', 'Sure, no problem.'처럼 대답하는 것이 안전합니다.",
      },
      {
        heading: "Would you mind if I …?: 허락 구하기",
        body:
          "내가 무언가를 해도 되는지 물을 때는 Would you mind if I + 과거시제를 씁니다. 'Would you mind if I opened the window?' 'Would you mind if I left a bit early?' 과거시제를 쓰는 이유는 2차 조건문처럼 가정의 거리감을 주어 더 공손하게 들리기 때문입니다. 덜 격식 있게는 Do you mind if I + 현재시제: 'Do you mind if I sit here?' 대답은 똑같이 'No, go ahead.'(괜찮아요, 그러세요)입니다.",
      },
      {
        heading: "부정 부탁: not + -ing",
        body:
          "'~하지 말아 달라'고 정중하게 부탁할 때는 not을 -ing 앞에 붙입니다. 'Would you mind not talking during the film?'(영화 상영 중에는 대화를 자제해 주시겠어요?) 'Would you mind not parking here?'(여기 주차하지 말아 주시겠어요?) 직접적인 'Don't talk!'보다 훨씬 부드럽지만, 상황에 따라 약간의 불만이나 짜증이 담긴 정중한 경고로 들릴 수도 있습니다. 호텔이나 공공장소에서 다른 사람에게 불편을 이야기할 때 유용합니다.",
      },
    ],
    examples: [
      { en: "Would you mind closing the window?", ko: "창문 좀 닫아 주시겠어요?", note: "mind + -ing." },
      { en: "Would you mind speaking more slowly?", ko: "조금 천천히 말씀해 주시겠어요?", note: "유용한 표현." },
      { en: "Would you mind if I sat here?", ko: "여기 앉아도 될까요?", note: "허락 + 과거시제." },
      { en: "Do you mind if I open the window?", ko: "창문 열어도 돼요?", note: "덜 격식 + 현재." },
      { en: "No, not at all. Go ahead.", ko: "전혀요. 그러세요.", note: "수락 = No." },
      { en: "Would you mind not using your phone here?", ko: "여기서 휴대폰 사용을 자제해 주시겠어요?", note: "not + -ing." },
    ],
    mistakes: [
      { wrong: "Would you mind to wait here?", right: "Would you mind waiting here?", why: "mind + -ing." },
      { wrong: "Would you mind if I open the door? (would와 짝)", right: "Would you mind if I opened the door?", why: "Would you mind if I + 과거시제." },
      { wrong: "Would you mind helping me? – Yes, of course! (도와준다는 뜻으로)", right: "No, not at all! / Sure, no problem.", why: "Yes = 싫다는 뜻이 될 수 있습니다." },
      { wrong: "Would you mind don't smoke?", right: "Would you mind not smoking?", why: "부정은 not + -ing." },
    ],
    comparison: {
      title: "Could you vs Would you mind",
      headers: ["Could you …?", "Would you mind …?"],
      rows: [
        { a: "Could you close the door?", b: "Would you mind closing the door?" },
        { a: "Yes, sure. (수락)", b: "No, not at all. (수락)" },
        { a: "Could I sit here?", b: "Would you mind if I sat here?" },
      ],
      summary: "Would you mind는 -ing / if I + 과거와 쓰고, 수락할 때는 No로 대답합니다.",
    },
  },
  {
    id: "present-tenses-future",
    level: "B1",
    title: "Present tenses for the future",
    titleKo: "미래를 나타내는 현재시제 (일정표 vs 약속)",
    concept:
      "영어는 미래를 말할 때 will과 be going to 외에도 현재시제를 자주 씁니다. 현재진행형(be + -ing)은 이미 정해진 개인적인 약속이나 일정에 씁니다: I'm meeting the client on Friday.(금요일에 고객을 만나기로 되어 있다) 현재시제(동사원형/-s)는 시간표, 운행표, 공식 일정처럼 정해진 시간에 맞춰 일어나는 일에 씁니다: The train leaves at 7:15.(기차는 7시 15분에 출발한다) The conference starts on Monday. A2에서 배운 현재진행형 미래를 넘어, 이 단원에서는 개인 약속(진행형)과 공식 시간표(현재)를 구별하고, will·going to와 어떻게 다른지 비교합니다.",
    structure: {
      formulas: [
        "개인 약속·일정: be + -ing (We're flying to Tokyo on Monday.)",
        "시간표·공식 일정: 현재시제 (The flight leaves at 9:40.)",
        "결정·의도: be going to (I'm going to ask for a raise.)",
        "즉석 결정·예측: will (I'll call you back.)",
      ],
      parts: [
        { label: "be + -ing", ko: "사람이 정한 약속 (상대·시간·장소가 정해짐)" },
        { label: "현재시제", ko: "시간표, 프로그램, 운행 일정" },
        { label: "시간 표현", ko: "tomorrow, on Friday, next week, at 3 p.m." },
        { label: "질문", ko: "What are you doing this weekend? / What time does it start?" },
      ],
      wordOrder: "미래를 나타내는 현재시제에는 반드시 미래의 시간 표현이 함께 오거나 문맥상 미래임이 분명해야 합니다: I'm seeing Jisu tomorrow. / The shop opens at 10 tomorrow.",
    },
    explanation: [
      {
        heading: "약속은 현재진행형",
        body:
          "달력이나 다이어리에 적어 둔 일, 다른 사람과 이미 약속한 일은 현재진행형으로 말하는 것이 가장 자연스럽습니다. 'I'm having lunch with my boss tomorrow.' 'We're getting married in June.' 'What are you doing on Saturday?'(토요일에 뭐 해? = 약속 있어?) 이 질문에 'I will meet my friends'라고 대답하면 지금 막 결정한 것처럼 들립니다. 'I'm meeting some friends.'라고 해야 이미 정해진 계획으로 들립니다.",
      },
      {
        heading: "시간표는 현재시제",
        body:
          "기차, 비행기, 버스 운행 시간, 수업 시간표, 영화 상영 시간, 회의나 행사의 공식 일정은 현재시제로 말합니다. 개인의 의지와 상관없이 정해진 시간에 일어나는 일이기 때문입니다. 'The film starts at 8:30.' 'My flight lands at 6 a.m.' 'The museum opens at 10 tomorrow.' 'When does the next bus leave?' 한국어 화자는 'The train will leave at 7'이라고 하기 쉬운데, 틀리지는 않지만 시간표를 말할 때는 현재시제가 훨씬 자연스럽습니다.",
      },
      {
        heading: "going to와 will과의 차이",
        body:
          "be going to는 이미 마음먹은 의도에 초점이 있습니다: 'I'm going to learn Spanish next year.'(결심) 현재진행형은 날짜, 장소, 상대가 정해진 구체적인 약속에 초점이 있습니다: 'I'm starting a Spanish class on Monday.'(이미 등록함) will은 말하는 순간 결정한 일이나 예측, 제안, 약속에 씁니다: 'It's raining. I'll take an umbrella.' 실제로는 going to와 현재진행형이 겹치는 경우가 많지만, '구체적으로 정해졌는가'를 기준으로 고르면 됩니다.",
      },
      {
        heading: "업무 일정에서 자주 쓰는 패턴",
        body:
          "업무 상황에서는 두 형태를 섞어서 일정을 설명합니다. 'I'm flying to Singapore on Tuesday. The conference starts on Wednesday at 9, and I'm meeting the client on Thursday. My flight back leaves at 6 p.m. on Friday.' 개인 일정(flying, meeting)은 진행형, 공식 일정(starts, leaves)은 현재시제입니다. 이렇게 구별해서 쓰면 일정 안내 메일이나 회의 조율에서 훨씬 전문적으로 들립니다.",
      },
    ],
    examples: [
      { en: "I'm meeting the client on Friday.", ko: "금요일에 고객을 만나기로 했다.", note: "개인 약속." },
      { en: "The train leaves at 7:15 tomorrow morning.", ko: "기차는 내일 아침 7시 15분에 출발한다.", note: "시간표." },
      { en: "What are you doing this weekend?", ko: "이번 주말에 뭐 해?", note: "약속을 묻는 질문." },
      { en: "The conference starts on Monday and finishes on Wednesday.", ko: "학회는 월요일에 시작해서 수요일에 끝난다.", note: "공식 일정." },
      { en: "We're flying to Jeju next Saturday.", ko: "우리는 다음 주 토요일에 제주로 간다.", note: "예약된 계획." },
      { en: "What time does the meeting start?", ko: "회의가 몇 시에 시작해?", note: "일정 질문 = 현재시제." },
    ],
    mistakes: [
      { wrong: "I meet my dentist tomorrow at 3.", right: "I'm seeing my dentist tomorrow at 3.", why: "개인 약속은 현재진행형." },
      { wrong: "The flight is leaving at 9:40 according to the timetable.", right: "The flight leaves at 9:40.", why: "시간표는 현재시제가 자연스러움." },
      { wrong: "What do you do tonight?", right: "What are you doing tonight?", why: "현재시제는 직업·습관을 묻는 질문이 됩니다." },
      { wrong: "I will have dinner with Jin tonight. We booked a table last week.", right: "I'm having dinner with Jin tonight.", why: "이미 예약한 약속 → 현재진행형." },
    ],
    comparison: {
      title: "미래 표현 고르기",
      headers: ["형태", "언제 쓰나"],
      rows: [
        { a: "I'm meeting Jin at 6. (be + -ing)", b: "이미 정한 개인 약속" },
        { a: "The film starts at 6. (현재)", b: "시간표, 공식 일정" },
        { a: "I'm going to call him. / I'll call him.", b: "의도 / 즉석 결정" },
      ],
      summary: "약속은 진행형, 시간표는 현재형, 의도는 going to, 즉석 결정은 will입니다.",
    },
  },
  {
    id: "future-continuous-basics",
    level: "B1",
    title: "Future continuous basics",
    titleKo: "미래진행형 기초 (will be -ing)",
    concept:
      "미래진행형(will be + -ing)은 미래의 특정 시점에 진행 중일 동작을 말합니다: This time tomorrow, I'll be flying to London.(내일 이맘때면 런던행 비행기 안에 있을 거야) 또 일정상 자연스럽게 일어날 일을 말하거나, 상대의 계획을 부드럽게 물을 때도 씁니다: Will you be using the car tonight?(오늘 밤에 차 쓸 거야? → 안 쓰면 내가 써도 될까 하는 뜻) 현재진행형이 '지금' 진행 중인 동작이라면, 미래진행형은 '미래의 그 순간'에 진행 중인 동작입니다.",
    structure: {
      formulas: [
        "긍정: 주어 + will be + -ing (I'll be working at 9 p.m.)",
        "부정: 주어 + won't be + -ing (I won't be coming to the party.)",
        "의문: Will + 주어 + be + -ing? (Will you be using the printer?)",
        "시간 표현: this time tomorrow, at 8 p.m. tonight, next week",
      ],
      parts: [
        { label: "will be", ko: "모든 주어에 동일" },
        { label: "-ing", ko: "그 시점에 진행 중인 동작" },
        { label: "this time tomorrow / next week", ko: "미래의 특정 시점" },
        { label: "Will you be -ing?", ko: "상대 계획을 정중하게 묻기" },
      ],
      wordOrder: "축약형: I'll be, you'll be, won't be. 미래의 시점 표현은 문장 앞이나 끝에 둡니다: At 3 p.m. tomorrow, I'll be sitting in an interview.",
    },
    explanation: [
      {
        heading: "미래의 그 순간, 진행 중",
        body:
          "미래진행형은 미래의 어떤 순간을 사진처럼 상상하고, 그때 하고 있을 일을 말합니다. 'Don't call me at 3. I'll be driving.'(3시에는 전화하지 마. 운전 중일 거야) 'This time next week, we'll be lying on a beach in Bali.'(다음 주 이맘때면 발리 해변에 누워 있을 거야) 'At 8 p.m. I'll be having dinner with clients.' 한국어의 '~하고 있을 거야'에 해당합니다. 단순 미래 'I'll drive at 3'은 '3시에 운전을 시작하겠다'는 뜻이라 의미가 다릅니다.",
      },
      {
        heading: "자연스러운 일정의 흐름",
        body:
          "미래진행형은 '특별히 결정한 것은 아니지만 일정상 자연스럽게 그렇게 될 일'을 말할 때도 씁니다. 'I'll be seeing Minho at work tomorrow, so I can give him the book.'(내일 회사에서 어차피 민호를 볼 테니 책을 전해 줄게) 'The plane will be landing in ten minutes.'(비행기는 10분 후에 착륙하겠습니다) 기내 방송이나 공지에서 자주 들을 수 있는 표현입니다.",
      },
      {
        heading: "정중하게 계획 묻기",
        body:
          "Will you be + -ing?는 상대의 계획을 부드럽게 묻는 표현입니다. 'Will you be using the meeting room this afternoon?'(오후에 회의실 쓰실 건가요?) 이 질문은 '안 쓰시면 제가 써도 될까요?'라는 뜻을 담고 있어서, 'Will you use …?'보다 덜 직접적이고 상대를 압박하지 않습니다. 'Will you be joining us for dinner?'(저녁 식사 함께하실 건가요?)처럼 호텔이나 업무 상황에서도 자주 씁니다.",
      },
      {
        heading: "상태 동사와 미래진행형",
        body:
          "다른 진행형처럼 know, like, believe, own 같은 상태 동사는 미래진행형으로 쓰지 않습니다. 'This time next year, I'll be knowing more English.'(✗) → 'I'll know more English.' 또 미래진행형은 동작이 '진행 중'이라는 그림이 있어야 하므로, 순간적으로 끝나는 동작(arrive, start)보다는 지속되는 동작(work, travel, study, wait)과 더 자연스럽게 어울립니다.",
      },
    ],
    examples: [
      { en: "This time tomorrow, I'll be flying to London.", ko: "내일 이맘때면 런던으로 가는 비행기 안에 있을 거야.", note: "미래의 순간." },
      { en: "Don't call at 3. I'll be driving.", ko: "3시에 전화하지 마. 운전 중일 거야.", note: "그때 진행 중." },
      { en: "Will you be using the car tonight?", ko: "오늘 밤 차 쓸 거야?", note: "정중한 계획 질문." },
      { en: "We'll be landing in about twenty minutes.", ko: "약 20분 후 착륙하겠습니다.", note: "기내 방송." },
      { en: "I won't be coming to the meeting tomorrow.", ko: "내일 회의에 못 갈 것 같아.", note: "부정." },
      { en: "At 9 a.m. on Monday, she'll be giving a presentation.", ko: "월요일 오전 9시에 그녀는 발표하고 있을 것이다.", note: "특정 시점." },
    ],
    mistakes: [
      { wrong: "This time tomorrow I will fly to Paris.", right: "This time tomorrow I'll be flying to Paris.", why: "그 순간 진행 중 → will be -ing." },
      { wrong: "I'll be work late tonight.", right: "I'll be working late tonight.", why: "be 뒤에는 -ing." },
      { wrong: "Will you be use the printer?", right: "Will you be using the printer?", why: "Will + 주어 + be + -ing." },
      { wrong: "Next year I'll be knowing the answer.", right: "Next year I'll know the answer.", why: "상태 동사는 진행형 ✗." },
    ],
    comparison: {
      title: "will vs will be -ing",
      headers: ["will + 동사원형", "will be + -ing"],
      rows: [
        { a: "I'll call you at 8. (8시에 전화를 걸겠다)", b: "I'll be cooking at 8. (8시에는 요리하는 중)" },
        { a: "Will you use the car? (직접적)", b: "Will you be using the car? (부드러움)" },
        { a: "The plane will land soon.", b: "The plane will be landing shortly. (안내 방송)" },
      ],
      summary: "미래의 특정 순간에 진행 중인 동작, 또는 상대 계획을 부드럽게 물을 때 will be + -ing를 씁니다.",
    },
  },
  {
    id: "was-going-to",
    level: "B1",
    title: "Future in the past: was going to",
    titleKo: "was going to (~하려고 했는데)",
    concept:
      "was / were going to + 동사원형은 과거에 계획하거나 의도했지만 실제로는 일어나지 않은 일을 말합니다: I was going to call you, but my phone died.(전화하려고 했는데 폰이 꺼졌어) 한국어의 '~하려고 했는데', '~할 생각이었는데'에 정확히 해당합니다. 계획이 바뀌었거나 취소되었을 때, 약속을 못 지킨 것을 사과할 때, 일정 변경을 설명할 때 매우 자주 씁니다. 보통 뒤에 but + 이유가 이어집니다.",
    structure: {
      formulas: [
        "주어 + was / were going to + 동사원형, but …",
        "I was going to + 동사원형 (I was going to email you.)",
        "부정: wasn't going to (I wasn't going to come, but …)",
        "비슷한 표현: was planning to / was thinking of -ing / was supposed to",
      ],
      parts: [
        { label: "was / were", ko: "주어에 따라 (I/he/she → was, you/we/they → were)" },
        { label: "going to + 동사원형", ko: "과거의 계획·의도" },
        { label: "but + 이유", ko: "계획이 실현되지 않은 이유" },
        { label: "was supposed to", ko: "하기로 되어 있었는데 (의무·약속)" },
      ],
      wordOrder: "대화에서는 but 이하를 생략하기도 합니다: 'Did you call her?' – 'I was going to …'(하려고 했는데…) 말끝을 흐리면 '아직 못 했다'는 뜻이 전달됩니다.",
    },
    explanation: [
      {
        heading: "실현되지 않은 계획",
        body:
          "was going to는 과거의 어떤 시점에 '앞으로 할 계획'이었던 일을 말합니다. 대부분 그 계획이 실현되지 않았다는 뉘앙스를 담습니다. 'We were going to have a picnic, but it rained.'(소풍 가려고 했는데 비가 왔다) 'I was going to buy that jacket, but it was sold out.' 한국어 화자는 이 상황에서 'I wanted to …'나 'I planned to …'를 쓰는 경우가 많은데, 둘 다 틀리지 않지만 원어민은 일상 대화에서 was going to를 훨씬 많이 씁니다.",
      },
      {
        heading: "사과와 변명에 유용하다",
        body:
          "약속을 지키지 못했을 때 was going to는 '의도는 있었다'는 것을 보여 주어 부드러운 사과가 됩니다. 'Sorry, I was going to reply to your email, but I got really busy.'(답장하려고 했는데 너무 바빴어, 미안) 'I was going to tell you, I promise!'(말하려고 했어, 진짜야!) 이유를 덧붙이면 더 자연스럽습니다. 단, 너무 자주 쓰면 변명처럼 들릴 수 있습니다.",
      },
      {
        heading: "일정 변경 설명하기",
        body:
          "업무에서는 원래 계획과 바뀐 계획을 설명할 때 was going to를 씁니다. 'The meeting was going to be on Monday, but we've moved it to Tuesday.'(회의는 월요일이었는데 화요일로 옮겼습니다) 'I was going to fly on Friday, but my flight was cancelled, so I'm leaving on Saturday instead.' 원래 계획(was going to) → 변화(but) → 새 계획(현재진행형 / will) 순서로 말하면 명확합니다.",
      },
      {
        heading: "was supposed to와의 차이",
        body:
          "was supposed to는 '~하기로 되어 있었다'로, 규칙·약속·다른 사람의 기대 때문에 해야 했던 일을 말합니다. 'I was supposed to finish the report yesterday.'(어제 보고서를 끝냈어야 했는데) 'The train was supposed to arrive at 5.'(기차가 5시에 도착하기로 되어 있었다) was going to는 내 계획·의도, was supposed to는 정해진 일정·의무라는 차이가 있습니다. 둘 다 '실제로는 그렇게 되지 않았다'는 뉘앙스를 공유합니다.",
      },
    ],
    examples: [
      { en: "I was going to call you, but my phone died.", ko: "전화하려고 했는데 폰이 꺼졌어.", note: "실현되지 않은 계획." },
      { en: "We were going to go camping, but it rained.", ko: "캠핑 가려고 했는데 비가 왔다.", note: "we → were." },
      { en: "Sorry, I was going to reply, but I forgot.", ko: "미안, 답장하려고 했는데 잊어버렸어.", note: "사과." },
      { en: "The meeting was going to be on Monday, but it's been moved.", ko: "회의는 월요일이었는데 옮겨졌어요.", note: "일정 변경." },
      { en: "I wasn't going to come, but Jisu persuaded me.", ko: "안 오려고 했는데 지수가 설득했어.", note: "부정." },
      { en: "The bus was supposed to come at 8.", ko: "버스가 8시에 오기로 되어 있었다.", note: "정해진 일정." },
    ],
    mistakes: [
      { wrong: "I was going to called you.", right: "I was going to call you.", why: "going to 뒤에는 동사원형." },
      { wrong: "They was going to come.", right: "They were going to come.", why: "they → were." },
      { wrong: "I am going to call you yesterday, but I forgot.", right: "I was going to call you yesterday, but I forgot.", why: "과거의 계획 → was." },
      { wrong: "I was going to the meeting, but I was sick. (참석하려 했다는 뜻으로)", right: "I was going to go to the meeting, but I was sick.", why: "계획의 의미는 going to + 동사원형 (go 필요)." },
    ],
    comparison: {
      title: "was going to vs was supposed to",
      headers: ["was going to (내 계획·의도)", "was supposed to (정해진 일·의무)"],
      rows: [
        { a: "I was going to cook, but I was too tired.", b: "I was supposed to cook, but I forgot. (내 차례였는데)" },
        { a: "We were going to meet at 6.", b: "We were supposed to meet at 6. (약속 시간이었는데)" },
        { a: "의도가 바뀜", b: "약속·규칙을 못 지킴" },
      ],
      summary: "둘 다 실현되지 않은 과거의 계획이지만, was going to는 의도, was supposed to는 의무·약속에 초점이 있습니다.",
    },
  },
  {
    id: "both-either-neither",
    level: "B1",
    title: "both, either, neither",
    titleKo: "both / either / neither (둘 다, 둘 중 하나, 둘 다 아닌)",
    concept:
      "두 가지를 비교하거나 고를 때 영어는 both, either, neither를 씁니다. both는 '둘 다(긍정)', either는 '둘 중 어느 하나' 또는 부정문에서 '둘 다 아닌', neither는 '둘 중 어느 것도 아닌'이라는 뜻입니다. 이 세 단어는 '둘'에 대해서만 씁니다. 셋 이상이면 all, any, none을 씁니다. 한국어로는 '둘 다 싫어'처럼 간단하게 말하지만, 영어에서는 both를 부정문에 쓰면 '둘 다 ~인 것은 아니다(부분 부정)'가 되어 의미가 달라지므로 주의해야 합니다. 이 단원에서는 집이나 직장처럼 두 가지 선택지를 비교할 때 이 표현들을 정확히 쓰는 법을 배웁니다.",
    structure: {
      formulas: [
        "both + 복수 명사 / both of the + 복수 명사 / both A and B (동사는 복수)",
        "either + 단수 명사 / either of the + 복수 명사 / either A or B",
        "neither + 단수 명사 / neither of the + 복수 명사 / neither A nor B",
        "부정문의 끝: not … either (I don't like either of them.)",
      ],
      parts: [
        { label: "both", ko: "둘 다 (긍정)" },
        { label: "either", ko: "둘 중 아무거나 / (부정문) 둘 다 아닌" },
        { label: "neither", ko: "둘 중 어느 것도 아닌 (그 자체로 부정)" },
        { label: "A and / or / nor B", ko: "두 대상을 짝으로 연결" },
      ],
      wordOrder: "neither는 이미 부정의 뜻이 있으므로 not과 함께 쓰지 않습니다: Neither of them is cheap. (O) / Neither of them isn't cheap. (X)",
    },
    explanation: [
      {
        heading: "both: 둘 다",
        body:
          "both는 두 대상 모두에 해당할 때 씁니다. 'Both flats are near the station.' 'Both of my sisters live in Seoul.' 'I like both of them.' 대명사 앞에는 반드시 of를 씁니다: both of us, both of them. both A and B는 주어로 쓰이면 동사가 복수입니다: 'Both the kitchen and the bathroom are new.' both는 일반동사 앞, be동사와 조동사 뒤에 올 수도 있습니다: 'They both work from home.' 'We are both tired.'",
      },
      {
        heading: "either: 둘 중 하나, 아무거나",
        body:
          "either는 '둘 중 어느 쪽이든'이라는 뜻입니다. 'You can sit in either chair.' 'Either day is fine for me.' 'Is either of you free tomorrow?' 주로 선택지를 주거나 물을 때 씁니다. either A or B는 '둘 중 하나': 'We can either cook or order a pizza.' 부정문에서는 '둘 다 ~아니다': 'I don't like either of them.'(둘 다 싫어) 이 문장은 'I like neither of them.'과 같은 뜻이지만 일상 대화에서는 not … either가 더 자주 쓰입니다.",
      },
      {
        heading: "neither: 둘 다 아닌",
        body:
          "neither는 그 자체로 부정입니다. 'Neither flat has a garden.'(두 집 모두 정원이 없다) 'Neither of my parents speaks English.' neither A nor B: 'Neither the bus nor the train goes there.' neither of + 복수 명사 뒤의 동사는 격식체에서는 단수를 쓰지만, 일상 대화에서는 복수도 흔히 들립니다: 'Neither of them is / are ready.' 시험이나 이메일에서는 단수를 쓰는 것이 안전합니다.",
      },
      {
        heading: "자주 하는 혼동: both … not",
        body:
          "'Both of them aren't expensive.'는 '둘 다 비싼 것은 아니다(하나는 비쌀 수도 있다)'라는 애매한 문장이 됩니다. '둘 다 안 비싸다'라고 하려면 'Neither of them is expensive.'라고 말합니다. 또 셋 이상에는 쓰지 않습니다: 세 개의 집 중 아무것도 마음에 들지 않으면 'None of them'을 씁니다. 대답할 때는 짧게 'Both.' 'Either.' 'Neither.'라고만 해도 자연스럽습니다: 'Tea or coffee?' – 'Either is fine.'",
      },
    ],
    examples: [
      { en: "Both flats have two bedrooms.", ko: "두 집 모두 방이 두 개다.", note: "both + 복수 명사." },
      { en: "I like both of them.", ko: "둘 다 마음에 들어.", note: "대명사 앞 of." },
      { en: "You can choose either option.", ko: "어느 쪽 선택지든 고를 수 있어.", note: "either + 단수 명사." },
      { en: "Neither of the jobs pays very well.", ko: "두 일 모두 보수가 그다지 좋지 않다.", note: "neither of + 복수 + 단수 동사." },
      { en: "We can either stay here or move to Busan.", ko: "우리는 여기 머물거나 부산으로 이사할 수 있다.", note: "either A or B." },
      { en: "I don't want either of them.", ko: "둘 다 원하지 않아.", note: "not … either = neither." },
    ],
    mistakes: [
      { wrong: "Neither of them isn't cheap.", right: "Neither of them is cheap.", why: "neither는 이미 부정이라 not을 함께 쓰지 않습니다." },
      { wrong: "Both of them aren't expensive. (둘 다 안 비싸다는 뜻으로)", right: "Neither of them is expensive.", why: "both + not은 부분 부정이 됩니다." },
      { wrong: "Either flats are fine.", right: "Either flat is fine.", why: "either 뒤에는 단수 명사." },
      { wrong: "Both of the three options are good.", right: "All three options are good.", why: "both는 둘에만 씁니다." },
    ],
    comparison: {
      title: "둘과 셋 이상",
      headers: ["둘", "셋 이상"],
      rows: [
        { a: "both (둘 다)", b: "all (모두)" },
        { a: "either (어느 쪽이든)", b: "any (어느 것이든)" },
        { a: "neither (둘 다 아닌)", b: "none (아무것도 아닌)" },
      ],
      summary: "두 개면 both / either / neither, 셋 이상이면 all / any / none을 씁니다.",
    },
  },
  {
    id: "so-neither-do-i",
    level: "B1",
    title: "So do I / Neither do I",
    titleKo: "So do I / Neither do I (나도 그래 / 나도 안 그래)",
    concept:
      "상대의 말에 '나도 그래'라고 동의할 때 영어는 Me too 외에 So do I, Neither do I 같은 짧은 대답을 씁니다. 긍정문에 동의할 때는 So + 조동사 + 주어, 부정문에 동의할 때는 Neither + 조동사 + 주어를 씁니다. 핵심은 상대 문장에 쓰인 조동사(be, do, have, can, will 등)와 시제를 그대로 맞추는 것입니다. 한국어의 '나도'는 하나로 끝나지만, 영어에서는 'I'm tired.' → 'So am I.', 'I went home.' → 'So did I.'처럼 앞 문장에 따라 형태가 바뀝니다. 반대 의견은 'Oh, I don't.' 'Really? I do.'처럼 말합니다. 이 표현을 쓰면 대화가 훨씬 자연스럽고 원어민처럼 들립니다.",
    structure: {
      formulas: [
        "긍정 동의: So + 조동사 + 주어 (I love it. → So do I.)",
        "부정 동의: Neither / Nor + 조동사 + 주어 (I can't swim. → Neither can I.)",
        "반대 의견: 주어 + 조동사 (+ not) (I like it. → I don't. / I don't like it. → I do.)",
        "구어체: Me too. / Me neither.",
      ],
      parts: [
        { label: "So", ko: "긍정 문장에 대한 동의" },
        { label: "Neither / Nor", ko: "부정 문장에 대한 동의" },
        { label: "조동사", ko: "상대 문장의 be / do / have / can / will … 과 시제를 그대로" },
        { label: "주어", ko: "맨 뒤에 (도치)" },
      ],
      wordOrder: "So와 Neither 뒤에서는 조동사가 주어 앞에 옵니다(도치): So do I (O) / So I do (X: '정말 그렇다'는 다른 뜻).",
    },
    explanation: [
      {
        heading: "조동사 고르기",
        body:
          "상대 문장에 be동사가 있으면 be를, 조동사가 있으면 그 조동사를, 일반동사만 있으면 do / does / did를 씁니다. 'I'm hungry.' → 'So am I.' 'I can drive.' → 'So can I.' 'I've finished.' → 'So have I.' 'I live in Seoul.' → 'So do I.' 'I moved last year.' → 'So did I.' 'She likes cats.'에 '내 남동생도'라고 하려면 'So does my brother.'처럼 주어에 맞춰 does를 씁니다.",
      },
      {
        heading: "부정에 동의할 때: Neither",
        body:
          "상대가 부정문을 말했을 때 '나도 안 그래'는 Neither를 씁니다. 'I don't like horror films.' → 'Neither do I.' 'I haven't seen it.' → 'Neither have I.' 'I wasn't there.' → 'Neither was I.' Neither 뒤의 조동사는 긍정형입니다: 'Neither don't I'(X). 영국 영어에서는 Nor do I도 같은 뜻으로 씁니다. 가장 흔한 실수는 부정문에 'So do I'나 'Me too'라고 대답하는 것입니다. 'I don't eat meat.' – 'Me too.'는 틀린 것은 아니지만 구어체이고, 더 정확하게는 'Me neither.' 또는 'Neither do I.'입니다.",
      },
      {
        heading: "반대할 때",
        body:
          "상대와 다를 때는 So / Neither 없이 주어 + 조동사로 짧게 말합니다. 'I love spicy food.' → 'Really? I don't.' 'I can't cook.' → 'Oh, I can.' 'I didn't like the film.' → 'I did!' 이때 조동사에 강세를 둡니다: 'I DO.' 'I CAN.' 반대 의견 뒤에 이유를 짧게 덧붙이면 더 자연스럽습니다: 'I don't. It's too hot for me.'",
      },
      {
        heading: "Me too / Me neither와의 차이",
        body:
          "Me too와 Me neither는 짧고 편한 구어체입니다. So do I / Neither do I는 조금 더 정확하고, 문법 시험이나 공식적인 자리에서도 자연스럽습니다. 또한 주어가 'I'가 아닐 때는 Me too를 쓸 수 없습니다: 'Tom likes jazz.' → 'So does Anna.' 친구와 대화할 때는 두 형태를 섞어 써도 됩니다.",
      },
    ],
    examples: [
      { en: "A: I'd prefer a quiet area. B: So would I.", ko: "A: 조용한 동네가 더 좋겠어. B: 나도.", note: "would → would." },
      { en: "A: I don't like big cities. B: Neither do I.", ko: "A: 난 대도시가 싫어. B: 나도.", note: "부정 동의." },
      { en: "A: I'm looking for a flat. B: So am I.", ko: "A: 집을 구하는 중이야. B: 나도.", note: "be동사." },
      { en: "A: I've never lived alone. B: Neither have I.", ko: "A: 혼자 살아 본 적이 없어. B: 나도 없어.", note: "have." },
      { en: "A: I moved here in 2020. B: So did my sister.", ko: "A: 난 2020년에 여기로 이사 왔어. B: 우리 언니도.", note: "주어가 I가 아님." },
      { en: "A: I can't stand noise. B: Really? I can.", ko: "A: 소음은 못 참겠어. B: 그래? 난 괜찮은데.", note: "반대 의견." },
    ],
    mistakes: [
      { wrong: "A: I'm tired. B: So do I.", right: "So am I.", why: "be동사 문장에는 be로 대답합니다." },
      { wrong: "A: I don't drink coffee. B: So do I.", right: "Neither do I.", why: "부정문에 동의할 때는 Neither." },
      { wrong: "A: I can't swim. B: Neither can't I.", right: "Neither can I.", why: "Neither 뒤 조동사는 긍정형." },
      { wrong: "A: I went to Busan. B: So I did.", right: "So did I.", why: "So 뒤에서는 조동사가 주어 앞으로." },
    ],
    comparison: {
      title: "나도 / 나는 아니야",
      headers: ["상대의 말", "동의 / 반대"],
      rows: [
        { a: "I like it.", b: "So do I. / I don't." },
        { a: "I don't like it.", b: "Neither do I. / I do." },
        { a: "I'm ready. / I can't go.", b: "So am I. / Neither can I." },
      ],
      summary: "긍정에는 So, 부정에는 Neither, 반대할 때는 주어 + 조동사만 씁니다.",
    },
  },
  {
    id: "prefer-would-rather",
    level: "B1",
    title: "prefer and would rather",
    titleKo: "prefer / would rather (~를 더 좋아하다, 차라리 ~하겠다)",
    concept:
      "두 가지 중 무엇을 더 좋아하는지 말할 때 영어는 prefer와 would rather를 씁니다. prefer는 일반적인 취향을 말할 때 주로 씁니다: 'I prefer tea to coffee.'(나는 커피보다 차를 좋아한다) would prefer와 would rather는 지금 이 상황에서의 선택을 말할 때 씁니다: 'I'd rather stay in tonight.'(오늘 밤은 그냥 집에 있을래) 세 표현은 뒤에 오는 형태가 모두 다르기 때문에 한국어 화자가 자주 헷갈립니다. prefer A to B, prefer -ing to -ing, would prefer to + 동사원형, would rather + 동사원형 (than + 동사원형)의 구조를 정확히 익히면 식당, 여행, 집 구하기처럼 선택해야 하는 모든 상황에서 자연스럽게 의견을 말할 수 있습니다.",
    structure: {
      formulas: [
        "일반적 취향: prefer + 명사 / -ing + to + 명사 / -ing (I prefer walking to driving.)",
        "지금의 선택: would prefer + to 부정사 (I'd prefer to stay here.)",
        "지금의 선택: would rather + 동사원형 (+ than + 동사원형) (I'd rather walk than take the bus.)",
        "부정: would rather not + 동사원형 (I'd rather not say.)",
      ],
      parts: [
        { label: "prefer A to B", ko: "B보다 A를 더 좋아한다 (than ✗)" },
        { label: "'d prefer to", ko: "would prefer의 축약, 뒤에 to + 원형" },
        { label: "'d rather", ko: "would rather의 축약, 뒤에 동사원형 (to ✗)" },
        { label: "than", ko: "would rather A than B에서만" },
      ],
      wordOrder: "would rather의 부정은 not을 rather 뒤에 둡니다: I'd rather not go. (O) / I wouldn't rather go. (X)",
    },
    explanation: [
      {
        heading: "prefer: 일반적인 취향",
        body:
          "prefer는 평소 무엇을 더 좋아하는지 말할 때 씁니다. 비교 대상 앞에는 than이 아니라 to를 씁니다: 'I prefer cats to dogs.' 'She prefers living in the city to living in the country.' 동사를 비교할 때는 양쪽 모두 -ing 형태입니다. 비교 대상 없이 'I prefer the second flat.'처럼 말해도 됩니다. 질문은 'Which do you prefer, the bus or the subway?'처럼 합니다.",
      },
      {
        heading: "would prefer: 지금 이 상황에서",
        body:
          "would prefer(축약 'd prefer)는 특정 상황에서의 선택을 공손하게 말합니다. 뒤에는 명사나 to 부정사가 옵니다: 'I'd prefer a window seat.' 'I'd prefer to meet on Friday.' 'Would you prefer tea or coffee?' 손님에게 무엇을 원하는지 물을 때도 자주 씁니다. 'I'd prefer not to talk about it.'처럼 부정은 not to를 씁니다.",
      },
      {
        heading: "would rather: 차라리 ~하겠다",
        body:
          "would rather(축약 'd rather)는 would prefer to와 뜻이 거의 같지만 뒤에 to 없이 동사원형이 옵니다: 'I'd rather walk.' 'I'd rather stay at home than go to the party.' 비교할 때는 than을 쓰고, than 뒤에도 동사원형이 옵니다. 부정은 'I'd rather not.'(별로 그러고 싶지 않아요)로, 정중하게 거절할 때 매우 유용합니다. 질문은 'Would you rather live in Seoul or Busan?'처럼 합니다.",
      },
      {
        heading: "세 표현 비교하기",
        body:
          "같은 의미를 세 가지로 말할 수 있습니다. 'I prefer staying in to going out.'(평소 취향) 'I'd prefer to stay in tonight.'(오늘의 선택) 'I'd rather stay in tonight than go out.'(오늘의 선택, than 비교) 가장 흔한 실수는 would rather 뒤에 to를 붙이는 것('I'd rather to stay')과 prefer 뒤에 than을 쓰는 것('I prefer tea than coffee')입니다. 형태를 짝으로 외워 두세요: prefer … to, rather … than.",
      },
    ],
    examples: [
      { en: "I prefer quiet neighbourhoods to busy ones.", ko: "나는 번화한 동네보다 조용한 동네를 좋아한다.", note: "prefer A to B." },
      { en: "She prefers cycling to driving.", ko: "그녀는 운전보다 자전거 타기를 좋아한다.", note: "-ing to -ing." },
      { en: "I'd prefer to see the flat in the morning.", ko: "그 집은 오전에 보고 싶어요.", note: "would prefer to." },
      { en: "I'd rather rent than buy right now.", ko: "지금은 사는 것보다 차라리 세를 사는 게 낫겠어.", note: "rather … than." },
      { en: "Would you rather have a garden or a balcony?", ko: "정원과 발코니 중 뭐가 더 좋아?", note: "would rather 질문." },
      { en: "I'd rather not live too far from work.", ko: "직장에서 너무 멀리 살고 싶지는 않아.", note: "would rather not." },
    ],
    mistakes: [
      { wrong: "I prefer tea than coffee.", right: "I prefer tea to coffee.", why: "prefer A to B." },
      { wrong: "I'd rather to take a taxi.", right: "I'd rather take a taxi.", why: "would rather 뒤에는 동사원형." },
      { wrong: "I'd prefer stay here.", right: "I'd prefer to stay here.", why: "would prefer 뒤에는 to 부정사." },
      { wrong: "I wouldn't rather go.", right: "I'd rather not go.", why: "부정은 rather not." },
    ],
    comparison: {
      title: "선호 표현 정리",
      headers: ["형태", "예시"],
      rows: [
        { a: "prefer A to B (평소)", b: "I prefer buses to trains." },
        { a: "would prefer to + 원형 (지금)", b: "I'd prefer to go by bus." },
        { a: "would rather + 원형 (than + 원형)", b: "I'd rather go by bus than walk." },
      ],
      summary: "prefer는 to와 짝, would rather는 than과 짝이며, would rather 뒤에는 to 없이 동사원형을 씁니다.",
    },
  },
  {
    id: "phrasal-verb-word-order",
    level: "B1",
    title: "Phrasal verb word order",
    titleKo: "구동사의 어순 (분리형 vs 비분리형)",
    concept:
      "구동사(phrasal verb)는 동사 + 불변화사(up, out, off, after 등)가 합쳐져 새로운 뜻을 만드는 표현입니다. A2에서는 turn on, put on처럼 목적어를 가운데 넣을 수 있는 분리형 구동사를 배웠습니다. B1에서는 한 걸음 더 나아가, 어떤 구동사는 목적어를 가운데에 넣을 수 있고(pick up the kids / pick the kids up), 어떤 구동사는 절대 분리할 수 없으며(look after the kids, look the kids after ✗), 어떤 구동사는 목적어를 아예 갖지 않는다(wake up, get up)는 것을 구별합니다. 특히 목적어가 it, them 같은 대명사일 때는 분리형 구동사의 가운데에 반드시 넣어야 하므로, 동사마다 유형을 함께 외우는 것이 중요합니다.",
    structure: {
      formulas: [
        "분리형 + 명사: pick up the kids / pick the kids up (둘 다 가능)",
        "분리형 + 대명사: pick them up (O) / pick up them (X)",
        "비분리형: look after the kids / look after them (항상 붙여서)",
        "자동사형: wake up, get up, eat out (목적어 없음)",
      ],
      parts: [
        { label: "동사", ko: "pick, look, sort, run, wake …" },
        { label: "불변화사", ko: "up, out, off, after, into …" },
        { label: "목적어", ko: "명사(위치 자유) / 대명사(분리형이면 가운데)" },
        { label: "유형", ko: "사전의 sth 위치로 확인: pick sth up = 분리형, look after sb = 비분리형" },
      ],
      wordOrder: "분리형 구동사의 목적어가 대명사이면 반드시 동사와 불변화사 사이: Turn it off. / Sort it out. / Drop me off here.",
    },
    explanation: [
      {
        heading: "분리형: 목적어가 가운데 또는 뒤",
        body:
          "분리형 구동사는 명사 목적어를 가운데나 뒤에 둘 수 있습니다: 'I'll pick up the kids at 4.' = 'I'll pick the kids up at 4.' 'Can you sort out the problem?' = 'Can you sort the problem out?' 하지만 대명사 목적어는 반드시 가운데에 둡니다: 'I'll pick them up.' 'Can you sort it out?' 'pick up them'이나 'sort out it'은 틀린 문장입니다. 대표적인 분리형: pick up, drop off, sort out, tidy up, put off, turn down, throw away, fill in, ask out.",
      },
      {
        heading: "비분리형: 항상 붙어 다니는 구동사",
        body:
          "어떤 구동사는 동사와 전치사가 한 덩어리라서 목적어를 가운데 넣을 수 없습니다: 'She looks after her grandmother.' 'She looks after her.'(O) 'She looks her after.'(X) 'I ran into an old friend.' 'I ran into him.'(O) 대표적인 비분리형: look after, look for, run into, get over, come across, take after. 이런 동사의 불변화사는 사실상 전치사 역할을 하기 때문에 목적어가 항상 뒤에 옵니다.",
      },
      {
        heading: "목적어가 없는 구동사",
        body:
          "일부 구동사는 목적어 없이 혼자 쓰입니다: 'I woke up at six.' 'We ate out last night.' 'The car broke down.' 'My parents grew up in Daegu.' 이런 동사 뒤에 목적어를 바로 붙이면 틀립니다. 다만 wake up은 '다른 사람을 깨우다'라는 분리형으로도 쓰입니다: 'Wake me up at seven.' 같은 구동사가 두 유형으로 쓰이는 경우도 있으니, 예문과 함께 익히세요.",
      },
      {
        heading: "어떻게 구별할까?",
        body:
          "좋은 사전은 'pick sb/sth up'처럼 목적어 위치를 가운데에 표시하면 분리형, 'look after sb'처럼 뒤에 표시하면 비분리형입니다. 공부할 때도 구동사를 'pick sth up', 'look after sb' 형태로 적어 두면 어순 실수를 줄일 수 있습니다. 확실하지 않을 때는 명사 목적어를 뒤에 두는 것이 가장 안전합니다. 단, 대명사일 때는 반드시 유형을 확인하세요.",
      },
    ],
    examples: [
      { en: "Can you pick the kids up from school?", ko: "애들 학교에서 데려올 수 있어?", note: "분리형 + 명사." },
      { en: "I'll pick them up at four.", ko: "4시에 애들 데리러 갈게.", note: "대명사는 가운데." },
      { en: "Who looks after your dog when you travel?", ko: "여행 갈 때 강아지는 누가 돌봐?", note: "비분리형." },
      { en: "This form is wrong. Could you fill it in again?", ko: "이 양식이 잘못됐어요. 다시 작성해 주시겠어요?", note: "fill sth in." },
      { en: "I ran into my old teacher at the supermarket.", ko: "슈퍼에서 옛날 선생님을 우연히 만났다.", note: "run into sb." },
      { en: "The car broke down on the motorway.", ko: "고속도로에서 차가 고장 났다.", note: "목적어 없음." },
    ],
    mistakes: [
      { wrong: "I'll pick up them later.", right: "I'll pick them up later.", why: "분리형의 대명사 목적어는 가운데." },
      { wrong: "She looks her mother after.", right: "She looks after her mother.", why: "look after는 비분리형." },
      { wrong: "Please turn off it.", right: "Please turn it off.", why: "대명사는 가운데." },
      { wrong: "I woke up my alarm at 6.", right: "My alarm woke me up at 6. / I woke up at 6.", why: "자동사 wake up 뒤에 목적어를 바로 붙일 수 없습니다." },
    ],
    comparison: {
      title: "구동사 유형 세 가지",
      headers: ["유형", "예시"],
      rows: [
        { a: "분리형 (sth 가운데 가능)", b: "pick it up, sort it out, drop me off" },
        { a: "비분리형 (항상 붙임)", b: "look after it, run into him, get over it" },
        { a: "목적어 없음", b: "wake up, eat out, break down" },
      ],
      summary: "분리형은 대명사를 가운데에, 비분리형은 항상 뒤에 두고, 자동사형은 목적어를 갖지 않습니다.",
    },
  },
  {
    id: "three-part-phrasal-verbs",
    level: "B1",
    title: "Three-part phrasal verbs",
    titleKo: "세 단어 구동사 (get on with, look forward to)",
    concept:
      "어떤 구동사는 동사 + 부사 + 전치사, 세 단어로 이루어집니다: get on with(~와 잘 지내다), look forward to(~을 기대하다), put up with(~을 참다), run out of(~이 다 떨어지다), catch up with(~을 따라잡다). 이 구동사들은 세 단어가 하나의 동사처럼 움직이기 때문에 목적어를 중간에 넣을 수 없고, 항상 맨 뒤에 둡니다. 특히 look forward to의 to는 전치사이므로 뒤에 동사가 올 때 -ing 형태를 씁니다. 한국어 화자가 'I look forward to see you'라고 자주 실수하는 것도 이 때문입니다. 일상 대화와 이메일에서 매우 자주 쓰이므로 덩어리로 익혀 두면 표현력이 크게 좋아집니다.",
    structure: {
      formulas: [
        "동사 + 부사 + 전치사 + 목적어 (I get on with my flatmates.)",
        "대명사도 맨 뒤: I can't put up with it. (put it up with ✗)",
        "look forward to + 명사 / -ing (I'm looking forward to seeing you.)",
        "목적어 없이 쓰려면 앞 두 단어만: We get on well. / We ran out.",
      ],
      parts: [
        { label: "동사", ko: "get, put, look, run, catch, come …" },
        { label: "부사", ko: "on, up, forward, out …" },
        { label: "전치사", ko: "with, to, of …" },
        { label: "목적어", ko: "항상 맨 뒤" },
      ],
      wordOrder: "세 단어 구동사는 분리하지 않습니다: We've run out of milk. (O) / We've run out milk of. (X)",
    },
    explanation: [
      {
        heading: "자주 쓰는 세 단어 구동사",
        body:
          "get on with sb: ~와 잘 지내다 ('I get on well with my boss.') / put up with sb/sth: 참다, 견디다 ('I can't put up with the noise.') / run out of sth: ~이 다 떨어지다 ('We've run out of coffee.') / look forward to sth: ~을 기대하다 ('I'm looking forward to the holiday.') / catch up with sb: 따라잡다, 근황을 나누다 ('Let's catch up with Jina next week.') / come up with sth: (생각을) 떠올리다 ('She came up with a great idea.') / get rid of sth: 없애다 ('We need to get rid of this old sofa.')",
      },
      {
        heading: "목적어는 항상 맨 뒤",
        body:
          "세 단어 구동사는 대명사 목적어도 맨 뒤에 둡니다. 'I can't put up with him.' 'We've run out of it.' 'I'm looking forward to it.' 두 단어 분리형 구동사처럼 'put him up with'라고 하면 안 됩니다. 목적어가 없을 때는 보통 마지막 전치사를 빼고 말합니다: 'Do you and your sister get on?' 'Sorry, we've run out.'",
      },
      {
        heading: "look forward to + -ing",
        body:
          "look forward to의 to는 to 부정사가 아니라 전치사입니다. 그래서 뒤에 동사가 오면 -ing 형태입니다: 'I'm looking forward to meeting you.' 'We look forward to hearing from you.'(격식 이메일의 맺음말) 'I look forward to see you'는 매우 흔한 실수입니다. 같은 원리로 be used to + -ing, get used to + -ing도 to가 전치사입니다.",
      },
      {
        heading: "일상 vs 격식",
        body:
          "세 단어 구동사는 대부분 일상적인 표현입니다. 격식 있는 글에서는 한 단어 동사로 바꾸는 경우가 많습니다: put up with → tolerate, run out of → use up / exhaust, come up with → suggest / think of, get rid of → remove. 하지만 look forward to는 격식 이메일에서도 그대로 쓰는 예외입니다. 친구와 대화할 때는 세 단어 구동사를 쓰면 훨씬 자연스럽게 들립니다.",
      },
    ],
    examples: [
      { en: "I get on really well with my flatmates.", ko: "나는 룸메이트들과 정말 잘 지낸다.", note: "get on with." },
      { en: "We've run out of milk again.", ko: "우유가 또 다 떨어졌어.", note: "run out of." },
      { en: "I can't put up with his loud music any more.", ko: "그의 시끄러운 음악을 더는 못 참겠어.", note: "put up with." },
      { en: "I'm looking forward to seeing you on Saturday.", ko: "토요일에 만나길 기대하고 있어.", note: "to + -ing." },
      { en: "She came up with a great solution.", ko: "그녀가 좋은 해결책을 떠올렸다.", note: "come up with." },
      { en: "We need to get rid of all this old furniture.", ko: "이 오래된 가구를 다 없애야 해.", note: "get rid of." },
    ],
    mistakes: [
      { wrong: "I look forward to see you.", right: "I look forward to seeing you.", why: "to는 전치사 → -ing." },
      { wrong: "We've run out milk.", right: "We've run out of milk.", why: "of를 빠뜨리지 마세요." },
      { wrong: "I can't put him up with.", right: "I can't put up with him.", why: "세 단어 구동사의 목적어는 맨 뒤." },
      { wrong: "I get on with well my boss.", right: "I get on well with my boss.", why: "well은 get on과 with 사이에." },
    ],
    comparison: {
      title: "두 단어 vs 세 단어",
      headers: ["두 단어", "세 단어"],
      rows: [
        { a: "We get on. (목적어 없음)", b: "I get on with Mina." },
        { a: "We've run out.", b: "We've run out of sugar." },
        { a: "Catch up! (따라와)", b: "Catch up with the others." },
      ],
      summary: "목적어가 있으면 세 단어를 모두 쓰고, 목적어는 항상 맨 뒤에 둡니다.",
    },
  },
  {
    id: "phrasal-vs-one-word",
    level: "B1",
    title: "Phrasal verbs vs one-word verbs",
    titleKo: "구동사 vs 한 단어 동사 (일상체와 격식체)",
    concept:
      "영어에는 같은 뜻을 구동사와 한 단어 동사로 모두 말할 수 있는 경우가 많습니다: find out = discover, put off = postpone, look into = investigate, set up = establish. 구동사는 대부분 일상 대화, 친구와의 메시지, 비격식 이메일에서 자연스럽고, 라틴어에서 온 한 단어 동사는 공문, 보고서, 뉴스, 격식 이메일에서 더 자주 쓰입니다. 한국어 화자는 교과서에서 한 단어 동사를 먼저 배우기 때문에 친구에게 'I will postpone our dinner'처럼 지나치게 딱딱하게 말하는 경우가 많습니다. 반대로 회사 보고서에 'We'll sort it out'이라고 쓰면 너무 가볍게 들립니다. 상황에 맞게 두 가지를 바꿔 쓰는 능력이 B1 수준의 핵심입니다.",
    structure: {
      formulas: [
        "일상: find out / put off / turn down / go up / come back",
        "격식: discover / postpone / reject / increase / return",
        "같은 문장, 다른 느낌: We put off the meeting. ↔ The meeting was postponed.",
        "격식체에서도 그대로 쓰는 구동사: look forward to, carry out, set up",
      ],
      parts: [
        { label: "구동사", ko: "일상 대화, 문자, 친구 이메일" },
        { label: "한 단어 동사", ko: "보고서, 공지, 뉴스, 격식 이메일" },
        { label: "문맥", ko: "누구에게, 어떤 매체로 말하는가" },
        { label: "예외", ko: "격식체에서도 자연스러운 구동사가 있음" },
      ],
      wordOrder: "한 단어 동사로 바꾸면 목적어 어순 문제가 사라집니다: Could you turn it down? → Could you reduce the volume?",
    },
    explanation: [
      {
        heading: "자주 짝을 이루는 표현",
        body:
          "find out = discover(알아내다), put off = postpone(연기하다), turn down = reject / refuse(거절하다), go up = increase(오르다), go down = decrease(내리다), come back = return(돌아오다), look into = investigate(조사하다), set up = establish(설립하다), get in touch with = contact(연락하다), carry on = continue(계속하다), leave out = omit(빼다). 짝으로 묶어서 익히면 말하기와 쓰기 모두에서 표현의 폭이 넓어집니다.",
      },
      {
        heading: "친구에게는 구동사",
        body:
          "일상 대화에서 한 단어 동사만 쓰면 지나치게 딱딱하거나 사무적으로 들립니다. 친구에게 'Prices have increased'보다 'Prices have gone up'이, 'I discovered that she was moving'보다 'I found out she was moving'이 훨씬 자연스럽습니다. 'Let's postpone dinner'도 틀리지 않지만, 'Let's put off dinner'나 'Can we make it another day?'가 더 친근합니다.",
      },
      {
        heading: "공식적인 글에는 한 단어 동사",
        body:
          "보고서, 회사 공지, 고객에게 보내는 이메일에서는 한 단어 동사가 더 전문적으로 보입니다. 'We are investigating the problem.'(We're looking into it.보다 공식적) 'The event has been postponed.' 'Your application has been rejected.' 다만 격식 이메일이라도 'I look forward to hearing from you.'처럼 굳어진 구동사는 그대로 씁니다.",
      },
      {
        heading: "뜻이 하나가 아닌 구동사",
        body:
          "구동사는 뜻이 여러 개인 경우가 많아서 한 단어 동사로 바꿀 때 문맥을 확인해야 합니다. turn down은 '거절하다(reject)'와 '소리를 줄이다(lower)' 두 뜻이 있습니다: 'She turned down the job.' = rejected / 'Turn down the TV.' = lower the volume. pick up도 '데리러 가다(collect)', '줍다', '(언어를) 익히다(learn)' 등 여러 뜻이 있습니다. 문장 전체의 의미를 보고 알맞은 동사를 고르세요.",
      },
    ],
    examples: [
      { en: "I found out that the shop was closing. / We discovered a problem.", ko: "그 가게가 문을 닫는다는 걸 알게 됐다. / 문제를 발견했다.", note: "find out ↔ discover." },
      { en: "They put off the wedding. / The wedding has been postponed.", ko: "그들은 결혼식을 미뤘다. / 결혼식이 연기되었다.", note: "put off ↔ postpone." },
      { en: "She turned down the offer. / Her offer was rejected.", ko: "그녀는 제안을 거절했다. / 그녀의 제안이 거절되었다.", note: "turn down ↔ reject." },
      { en: "Rents have gone up again. / Rents have increased by 5%.", ko: "월세가 또 올랐다. / 월세가 5% 인상되었다.", note: "go up ↔ increase." },
      { en: "We're looking into it. / The company is investigating the complaint.", ko: "알아보는 중이에요. / 회사는 불만 사항을 조사 중이다.", note: "look into ↔ investigate." },
      { en: "I'll get in touch with you soon. / Please contact us.", ko: "곧 연락할게. / 저희에게 연락 주세요.", note: "get in touch with ↔ contact." },
    ],
    mistakes: [
      { wrong: "(친구에게) I will postpone our dinner because I'm sick.", right: "Can we put off dinner? I'm not feeling well.", why: "친구에게는 구동사가 자연스럽습니다." },
      { wrong: "(보고서) The price went up a lot, so we sorted it out.", right: "The price increased significantly, so we resolved the issue.", why: "보고서는 한 단어 동사가 적절합니다." },
      { wrong: "We will investigate into the problem.", right: "We will investigate the problem. / We'll look into the problem.", why: "investigate 뒤에 into ✗." },
      { wrong: "Please return back the book.", right: "Please return the book. / Please give the book back.", why: "return에 이미 back의 뜻이 있습니다." },
    ],
    comparison: {
      title: "같은 뜻, 다른 느낌",
      headers: ["일상 (구동사)", "격식 (한 단어)"],
      rows: [
        { a: "find out", b: "discover" },
        { a: "put off", b: "postpone" },
        { a: "go up / go down", b: "increase / decrease" },
      ],
      summary: "말하기와 친구 메시지에는 구동사, 보고서와 공지에는 한 단어 동사가 자연스럽습니다.",
    },
  },
  {
    id: "wish-past-simple",
    level: "B1",
    title: "I wish + past simple",
    titleKo: "I wish + 과거형 (현재에 대한 아쉬움)",
    concept:
      "I wish + 과거형은 지금 현실과 다른 상황을 바랄 때 씁니다. 형태는 과거형이지만 뜻은 '현재'입니다. 'I wish I had a car.'는 '지금 차가 있으면 좋을 텐데(실제로는 없다)'라는 뜻입니다. 이것은 B1에서 배운 제2조건문(If I had a car, I would …)과 같은 원리로, 과거형을 써서 현실과의 거리를 표현합니다. be동사는 주어와 상관없이 were를 쓰는 것이 원칙이며(I wish I were taller), 일상 대화에서는 was도 흔히 씁니다. 한국어의 '~하면 좋을 텐데', '~라면 좋겠다'에 해당하지만, 한국어처럼 현재형을 쓰면 틀린 문장이 됩니다. 능력은 could, 다른 사람의 행동에 대한 불만은 would를 씁니다.",
    structure: {
      formulas: [
        "I wish + 주어 + 과거형 (I wish I lived closer to work.)",
        "I wish + 주어 + were (I wish it were Friday.)",
        "I wish + 주어 + could + 동사원형 (I wish I could speak Spanish.)",
        "I wish + 사람 + would + 동사원형 (불만: I wish you would stop talking.)",
      ],
      parts: [
        { label: "I wish", ko: "~라면 좋을 텐데" },
        { label: "과거형", ko: "지금의 현실과 반대되는 상황" },
        { label: "were", ko: "be동사는 주어와 상관없이 were (구어체 was)" },
        { label: "could / would", ko: "능력 / 다른 사람의 행동에 대한 바람·불만" },
      ],
      wordOrder: "현실은 반대입니다: I wish I had more time. = I don't have enough time. / I wish I didn't have to work today. = I have to work today.",
    },
    explanation: [
      {
        heading: "형태는 과거, 뜻은 현재",
        body:
          "'I wish I knew the answer.'는 과거에 대한 이야기가 아니라 '지금 답을 모른다'는 아쉬움입니다. 과거형은 현실과 거리가 있다는 신호입니다. 'I wish I lived by the sea.'(지금 바닷가에 살지 않는다) 'I wish my flat was bigger.'(지금 집이 작다) 'I wish I didn't have so much homework.'(지금 숙제가 많다) 부정은 didn't, wasn't / weren't를 씁니다.",
      },
      {
        heading: "I wish I could: 능력",
        body:
          "지금 할 수 없는 일을 바랄 때는 could + 동사원형을 씁니다. 'I wish I could drive.' 'I wish I could come to your party, but I'm working.' 'I wish we could stay longer.' 'I wish I can …'은 틀린 형태입니다. 초대를 거절할 때 'I wish I could!'(그러고 싶은데 못 가요)라고 짧게 말하면 아주 자연스럽고 정중합니다.",
      },
      {
        heading: "I wish you would: 불만과 부탁",
        body:
          "다른 사람의 행동이 바뀌기를 바랄 때는 would를 씁니다. 이 표현에는 짜증이나 불만이 담겨 있습니다. 'I wish you would listen to me.'(내 말 좀 들었으면 좋겠어) 'I wish it would stop raining.' 'I wish my neighbours wouldn't play loud music.' 단, 자기 자신에 대해서는 would를 쓰지 않습니다: 'I wish I would …'(X) → 'I wish I could …' 또는 'I wish I + 과거형'.",
      },
      {
        heading: "hope와의 차이",
        body:
          "hope는 실제로 일어날 수 있는 일을 바랄 때, wish는 현실과 반대되는 상황을 바랄 때 씁니다. 'I hope you pass the exam.'(합격할 가능성이 있음) 'I wish I were better at maths.'(실제로는 못함) 'I hope it doesn't rain tomorrow.' vs 'I wish it weren't raining.'(지금 비가 온다) 한국어로는 둘 다 '바란다'로 번역되지만, 영어에서는 가능성에 따라 구별해야 합니다.",
      },
    ],
    examples: [
      { en: "I wish I had more free time.", ko: "자유 시간이 더 있으면 좋을 텐데.", note: "현실: 시간이 없음." },
      { en: "I wish I lived closer to my parents.", ko: "부모님 가까이 살면 좋을 텐데.", note: "현실: 멀리 삶." },
      { en: "I wish it were the weekend.", ko: "주말이면 좋겠다.", note: "be → were." },
      { en: "I wish I could play the piano.", ko: "피아노를 칠 수 있으면 좋을 텐데.", note: "능력 = could." },
      { en: "I wish you wouldn't leave your socks on the floor.", ko: "양말 좀 바닥에 두지 않았으면 좋겠어.", note: "불만 = would." },
      { en: "I wish I didn't have to get up so early.", ko: "이렇게 일찍 안 일어나도 되면 좋을 텐데.", note: "부정 = didn't." },
    ],
    mistakes: [
      { wrong: "I wish I have a bigger flat.", right: "I wish I had a bigger flat.", why: "현재의 바람이라도 과거형." },
      { wrong: "I wish I can speak Chinese.", right: "I wish I could speak Chinese.", why: "can → could." },
      { wrong: "I wish I would be taller.", right: "I wish I were taller.", why: "자기 자신에 대해 would ✗." },
      { wrong: "I wish you pass your exam.", right: "I hope you pass your exam.", why: "가능한 일에는 hope." },
    ],
    comparison: {
      title: "wish vs hope",
      headers: ["표현", "뜻"],
      rows: [
        { a: "I hope I get the job.", b: "가능성 있음 (현재형)" },
        { a: "I wish I had a job.", b: "현실과 반대 (과거형)" },
        { a: "I wish you would call more.", b: "상대 행동에 대한 불만 (would)" },
      ],
      summary: "가능한 일은 hope + 현재형, 현실과 반대인 일은 wish + 과거형으로 말합니다.",
    },
  },
  {
    id: "if-only",
    level: "B1",
    title: "If only",
    titleKo: "If only (~하기만 하면 좋을 텐데)",
    concept:
      "If only는 I wish보다 감정이 더 강한 표현으로, '~하기만 하면 좋을 텐데!', '~였더라면!'처럼 간절한 바람이나 깊은 후회를 나타냅니다. 문법은 I wish와 똑같습니다. 현재에 대한 바람은 If only + 과거형(If only I had more money!), 과거에 대한 후회는 If only + 과거완료(If only I had listened to you!), 다른 사람이나 상황이 바뀌기를 바랄 때는 If only + would(If only he would call!)를 씁니다. 주로 감탄문처럼 혼자 쓰이고 느낌표로 끝나는 경우가 많습니다. 또한 제2조건문의 if절처럼 뒤에 결과를 붙일 수도 있습니다: 'If only I had a car, I could visit you more often.' 노래 가사, 영화 대사, 일기에서 자주 볼 수 있는 표현입니다.",
    structure: {
      formulas: [
        "현재에 대한 바람: If only + 주어 + 과거형 (If only I knew her number!)",
        "과거에 대한 후회: If only + 주어 + had + 과거분사 (If only I had studied harder!)",
        "변화를 바람: If only + 주어 + would + 동사원형 (If only it would stop raining!)",
        "결과 추가: If only + 과거형, 주어 + could/would … (If only I lived nearer, I could see you every day.)",
      ],
      parts: [
        { label: "If only", ko: "~하기만 하면 (강한 바람)" },
        { label: "과거형", ko: "현재와 반대" },
        { label: "had + p.p.", ko: "과거와 반대 (후회)" },
        { label: "!", ko: "감탄문처럼 쓰이는 경우가 많음" },
      ],
      wordOrder: "If only는 문장 맨 앞에 옵니다. only의 위치를 바꾸면 뜻이 달라집니다: Only if … = ~한 경우에만 (조건).",
    },
    explanation: [
      {
        heading: "I wish보다 강한 감정",
        body:
          "'I wish I had more time.'(시간이 더 있으면 좋을 텐데)와 'If only I had more time!'(시간만 더 있었더라면!)은 뜻은 같지만 If only가 더 간절하고 감정적입니다. 실망, 답답함, 그리움을 표현할 때 씁니다. 'If only you were here!'(네가 여기 있다면 좋을 텐데!) 'If only I could see her again!' 일상 대화에서 자주 쓰지만 너무 자주 쓰면 과장되게 들릴 수 있습니다.",
      },
      {
        heading: "과거에 대한 후회",
        body:
          "이미 일어난 일을 후회할 때는 If only + had + 과거분사를 씁니다. 'If only I had saved some money!'(돈을 좀 모아 뒀더라면!) 'If only we hadn't missed the train!'(기차를 놓치지 않았더라면!) 'If only I had told her the truth.' 이 형태는 이번 단원 마지막에 배울 I wish + 과거완료와 같은 구조입니다.",
      },
      {
        heading: "If only … would",
        body:
          "다른 사람이나 상황이 바뀌기를 간절히 바랄 때 would를 씁니다. 'If only the bus would come!'(버스가 좀 왔으면!) 'If only my brother would help more at home!' 'If only it would stop raining!' 짜증이나 초조함이 함께 느껴지는 표현입니다. 자기 자신에 대해서는 would 대신 could나 과거형을 씁니다.",
      },
      {
        heading: "Only if와 헷갈리지 않기",
        body:
          "If only(~하기만 하면 좋을 텐데)와 Only if(~한 경우에만)는 전혀 다른 뜻입니다. 'If only I had a car!'(차가 있으면 좋을 텐데!) vs 'You can borrow my car only if you drive carefully.'(조심히 운전하는 경우에만 차를 빌려줄 수 있어) Only if는 조건을 제한하는 표현이고, 후회나 바람의 뜻이 없습니다.",
      },
    ],
    examples: [
      { en: "If only I had more money!", ko: "돈만 더 있으면 좋을 텐데!", note: "현재." },
      { en: "If only you were here.", ko: "네가 여기 있다면 좋을 텐데.", note: "were." },
      { en: "If only I had listened to my parents!", ko: "부모님 말씀을 들었더라면!", note: "과거 후회." },
      { en: "If only we hadn't sold the house.", ko: "그 집을 팔지 않았더라면.", note: "과거 부정." },
      { en: "If only the rain would stop!", ko: "비가 좀 그쳤으면!", note: "would = 변화를 바람." },
      { en: "If only I lived nearer, I could visit you every weekend.", ko: "더 가까이 살기만 하면 주말마다 너를 보러 갈 수 있을 텐데.", note: "결과 추가." },
    ],
    mistakes: [
      { wrong: "If only I have a car!", right: "If only I had a car!", why: "현재 바람 → 과거형." },
      { wrong: "If only I studied harder last year!", right: "If only I had studied harder last year!", why: "과거 후회 → 과거완료." },
      { wrong: "If only I would be rich!", right: "If only I were rich!", why: "자기 자신에 대해 would ✗." },
      { wrong: "Only if I had more time! (바람의 뜻으로)", right: "If only I had more time!", why: "Only if는 조건(~한 경우에만)." },
    ],
    comparison: {
      title: "I wish vs If only",
      headers: ["I wish", "If only"],
      rows: [
        { a: "I wish I knew.", b: "If only I knew!" },
        { a: "I wish I had gone.", b: "If only I had gone!" },
        { a: "보통의 아쉬움", b: "더 강하고 감정적인 바람·후회" },
      ],
      summary: "문법은 같고, If only가 더 강한 감정을 표현합니다.",
    },
  },
  {
    id: "wish-past-perfect",
    level: "B1",
    title: "I wish + past perfect",
    titleKo: "I wish + 과거완료 (과거에 대한 후회)",
    concept:
      "I wish + had + 과거분사는 이미 일어난 일에 대한 후회를 말할 때 씁니다. 'I wish I had studied harder.'는 '더 열심히 공부했더라면 좋았을 텐데(실제로는 열심히 하지 않았다)'라는 뜻입니다. 과거는 바꿀 수 없기 때문에 이 표현은 항상 아쉬움과 후회를 담고 있습니다. 반대로 한 일을 후회할 때는 부정형 hadn't + 과거분사를 씁니다: 'I wish I hadn't eaten so much.'(그렇게 많이 먹지 말걸) 앞에서 배운 I wish + 과거형(현재에 대한 아쉬움)과 비교하면, 한 단계 더 과거로 가서 '과거완료 = 과거에 대한 후회'가 됩니다. 한국어의 '~할걸', '~하지 말걸', '~했더라면 좋았을 텐데'에 해당하며, 자기소개서나 인생 이야기, 조언을 할 때 자주 쓰입니다.",
    structure: {
      formulas: [
        "과거에 하지 않은 일 후회: I wish + 주어 + had + p.p. (I wish I had taken the job.)",
        "과거에 한 일 후회: I wish + 주어 + hadn't + p.p. (I wish I hadn't said that.)",
        "능력 후회: I wish + 주어 + could have + p.p. (I wish I could have helped.)",
        "구어체 축약: I wish I'd known. / I wish you'd told me.",
      ],
      parts: [
        { label: "I wish", ko: "~했더라면 좋았을 텐데" },
        { label: "had + p.p.", ko: "과거와 반대되는 상황" },
        { label: "hadn't + p.p.", ko: "하지 말았어야 할 일" },
        { label: "'d", ko: "had의 축약 (would와 구별: 뒤에 p.p.가 오면 had)" },
      ],
      wordOrder: "현실은 반대입니다: I wish I had gone to the party. = I didn't go. / I wish I hadn't bought it. = I bought it.",
    },
    explanation: [
      {
        heading: "현재 vs 과거에 대한 아쉬움",
        body:
          "I wish 뒤의 시제를 한 단계 뒤로 보냅니다. 현재의 아쉬움은 과거형: 'I wish I spoke French.'(지금 프랑스어를 못 한다) 과거의 후회는 과거완료: 'I wish I had learned French at school.'(학교에서 배우지 않았다) 두 문장을 함께 쓸 수도 있습니다: 'I wish I had learned French when I was young. Then I could speak it now.'",
      },
      {
        heading: "하지 말걸: hadn't + p.p.",
        body:
          "이미 한 일을 후회할 때는 부정형을 씁니다. 'I wish I hadn't sent that message.'(그 메시지 보내지 말걸) 'I wish we hadn't moved to this town.' 'She wishes she hadn't quit her job.' 3인칭 주어일 때는 wishes가 되지만, 뒤의 had는 변하지 않습니다.",
      },
      {
        heading: "'d = had? would?",
        body:
          "축약형 'd는 had와 would 둘 다 될 수 있습니다. 뒤에 과거분사가 오면 had입니다: 'I wish I'd known.'(= had known) 'I wish you'd told me earlier.'(= had told) 동사원형이 오면 would입니다: 'I wish you'd stop.'(= would stop) 듣기에서 'd 뒤의 동사 형태를 확인하면 뜻을 구별할 수 있습니다.",
      },
      {
        heading: "should have와 비교",
        body:
          "후회는 'I should have + p.p.'로도 말할 수 있습니다. 'I wish I had saved money.' ≈ 'I should have saved money.' 두 표현은 비슷하지만, should have는 '그렇게 했어야 했다(내 잘못이다)'라는 판단에 초점이 있고, I wish는 '그랬다면 좋았을 텐데'라는 감정과 아쉬움에 초점이 있습니다. 그래서 다른 사람에게 조언하거나 잘못을 지적할 때는 'You should have asked me.'가 자연스럽고, 자신의 아쉬운 마음을 털어놓을 때는 'I wish I had asked her.'가 자연스럽습니다. should have는 B2에서 더 자세히 배웁니다.",
      },
    ],
    examples: [
      { en: "I wish I had studied harder at university.", ko: "대학 때 더 열심히 공부했더라면 좋았을 텐데.", note: "하지 않은 일." },
      { en: "I wish I hadn't eaten so much.", ko: "그렇게 많이 먹지 말걸.", note: "한 일 후회." },
      { en: "I wish you had told me earlier.", ko: "좀 더 일찍 말해 줬으면 좋았을 텐데.", note: "다른 사람." },
      { en: "She wishes she hadn't sold her old car.", ko: "그녀는 예전 차를 팔지 말걸 하고 후회한다.", note: "3인칭 wishes." },
      { en: "I wish I'd known about the party.", ko: "파티가 있는 줄 알았더라면 좋았을 텐데.", note: "'d = had." },
      { en: "I wish I could have helped you.", ko: "내가 도와줄 수 있었더라면 좋았을 텐데.", note: "could have + p.p." },
    ],
    mistakes: [
      { wrong: "I wish I studied harder last year.", right: "I wish I had studied harder last year.", why: "과거 후회 → 과거완료." },
      { wrong: "I wish I didn't say that yesterday.", right: "I wish I hadn't said that yesterday.", why: "과거의 일 → hadn't + p.p." },
      { wrong: "I wish I would have gone.", right: "I wish I had gone.", why: "wish 뒤에 would have ✗." },
      { wrong: "I wish I had went to the concert.", right: "I wish I had gone to the concert.", why: "had + 과거분사 gone." },
    ],
    comparison: {
      title: "I wish + 시제",
      headers: ["형태", "뜻"],
      rows: [
        { a: "I wish I knew. (과거형)", b: "지금 모른다 → 현재의 아쉬움" },
        { a: "I wish I had known. (과거완료)", b: "그때 몰랐다 → 과거의 후회" },
        { a: "I wish you would call. (would)", b: "상대가 바뀌기를 바람" },
      ],
      summary: "현재에 대한 아쉬움은 과거형, 과거에 대한 후회는 과거완료를 씁니다.",
    },
  },
  {
    id: "past-perfect",
    level: "B2",
    title: "Past perfect",
    titleKo: "과거완료 (had + 과거분사)",
    concept:
      "과거완료(had + 과거분사)는 과거의 어느 시점보다 '더 이전에' 일어난 일을 말할 때 씁니다. 이야기를 할 때 우리는 보통 과거형으로 사건을 순서대로 말하지만, 시간을 거슬러 그 전에 있었던 일을 설명해야 할 때 과거완료가 필요합니다. 'When I arrived at the station, the train had left.'는 '내가 도착했을 때 기차는 이미 떠난 뒤였다'라는 뜻으로, 기차가 떠난 것이 내가 도착한 것보다 먼저입니다. 같은 문장을 'the train left'로 바꾸면 '내가 도착하자 기차가 떠났다'는 다른 의미가 됩니다. 한국어에는 과거완료 시제가 따로 없어서 '~했었다', '이미 ~한 뒤였다'로 옮기지만, 영어에서는 사건의 순서를 분명히 하는 중요한 장치입니다. B2에서는 단순히 형태를 아는 것을 넘어, 이야기 속에서 언제 과거완료가 꼭 필요하고 언제 생략할 수 있는지를 판단하는 법을 배웁니다.",
    structure: {
      formulas: [
        "긍정: 주어 + had + 과거분사 (She had already left.)",
        "부정: 주어 + hadn't + 과거분사 (I hadn't seen him before.)",
        "의문: Had + 주어 + 과거분사? (Had you met her before?)",
        "시간 표현: by the time, when, after, before, already, just, never … before",
      ],
      parts: [
        { label: "had", ko: "모든 주어에 had (축약 'd)" },
        { label: "과거분사", ko: "gone, seen, finished, left …" },
        { label: "기준 시점", ko: "과거형으로 표현된 더 나중의 사건" },
        { label: "already / just / never", ko: "had와 과거분사 사이" },
      ],
      wordOrder: "부사 already, just, never는 had와 과거분사 사이에 둡니다: By the time we got there, the film had already started.",
    },
    explanation: [
      {
        heading: "두 개의 과거 사건과 순서",
        body:
          "과거완료는 과거에 일어난 두 사건 중 먼저 일어난 일에 씁니다. 'I couldn't get in because I had lost my keys.'(열쇠를 잃어버린 것이 먼저, 못 들어간 것이 나중) 'She was nervous because she had never flown before.' 'By the time the police arrived, the thief had escaped.' 기준이 되는 나중 사건은 과거형으로 말합니다. 기준 시점 없이 과거완료만 쓰면 어색합니다: 'I had visited Paris.'(언제보다 전인지 불분명)",
      },
      {
        heading: "과거완료가 꼭 필요할 때",
        body:
          "when으로 연결된 문장에서는 과거형과 과거완료의 뜻이 달라집니다. 'When I got home, my wife cooked dinner.'(내가 집에 온 뒤에 요리했다) 'When I got home, my wife had cooked dinner.'(내가 오기 전에 이미 요리를 다 해 두었다) 이처럼 순서가 의미를 바꾸는 경우에는 반드시 과거완료를 씁니다. 또한 이야기 도중 과거를 되돌아보는 플래시백에서도 과거완료가 쓰입니다: 'She looked at the photo. Ten years earlier, they had met in Paris.'",
      },
      {
        heading: "생략할 수 있을 때",
        body:
          "before, after처럼 순서를 분명히 보여 주는 접속사가 있으면 과거형만 써도 됩니다. 'After she finished / had finished her work, she went home.' 둘 다 맞습니다. 또한 사건을 일어난 순서대로 말할 때는 과거형이 자연스럽습니다: 'I woke up, had a shower and left.' 이때 과거완료를 쓰면 오히려 이야기가 무거워집니다. 원어민은 대화에서 과거완료를 생각보다 적게 쓰지만, 글쓰기와 시험에서는 순서를 분명히 하는 것이 중요합니다.",
      },
      {
        heading: "현재완료와의 차이",
        body:
          "현재완료(have + p.p.)는 '지금'을 기준으로 그 전의 일을, 과거완료(had + p.p.)는 '과거의 어느 시점'을 기준으로 그 전의 일을 말합니다. 'I have never seen snow.'(지금까지 본 적 없다) 'Until I moved to Canada, I had never seen snow.'(캐나다에 가기 전까지는 본 적 없었다) 기준점이 현재인지 과거인지를 먼저 확인하면 두 시제를 쉽게 고를 수 있습니다. 또 reported speech에서도 과거형이 과거완료로 바뀝니다: 'She said she had lost her phone.'",
      },
    ],
    examples: [
      { en: "When we got to the cinema, the film had already started.", ko: "우리가 영화관에 도착했을 때 영화는 이미 시작한 뒤였다.", note: "already는 had 뒤." },
      { en: "I didn't recognise him because he had shaved off his beard.", ko: "그가 턱수염을 밀어서 알아보지 못했다.", note: "원인이 먼저." },
      { en: "She had never travelled alone before that trip.", ko: "그녀는 그 여행 전에는 혼자 여행해 본 적이 없었다.", note: "never … before." },
      { en: "By the time the ambulance arrived, he had stopped breathing.", ko: "구급차가 도착했을 때 그는 이미 숨을 멈춘 상태였다.", note: "by the time." },
      { en: "Had you met Jisu before the party?", ko: "파티 전에 지수를 만난 적 있었어?", note: "의문문." },
      { en: "When I got home, my flatmate had eaten all the pizza.", ko: "내가 집에 왔을 때 룸메이트가 피자를 다 먹어 버린 뒤였다.", note: "순서가 의미를 결정." },
    ],
    mistakes: [
      { wrong: "When I arrived, the train left. (이미 떠난 뒤였다는 뜻으로)", right: "When I arrived, the train had left.", why: "도착 전에 떠났으므로 과거완료." },
      { wrong: "I had visited Paris last year.", right: "I visited Paris last year.", why: "기준이 되는 과거 시점이 없으면 과거형." },
      { wrong: "She said she has lost her phone.", right: "She said she had lost her phone.", why: "전달 문장에서 시제를 한 단계 뒤로." },
      { wrong: "He had already went home.", right: "He had already gone home.", why: "had + 과거분사 gone." },
    ],
    comparison: {
      title: "과거형 vs 과거완료",
      headers: ["문장", "순서"],
      rows: [
        { a: "When I arrived, she left.", b: "내가 도착 → 그녀가 떠남" },
        { a: "When I arrived, she had left.", b: "그녀가 떠남 → 내가 도착" },
        { a: "I have never seen it. / I had never seen it until 2020.", b: "현재 기준 / 과거 기준" },
      ],
      summary: "과거의 두 사건 중 먼저 일어난 일을 분명히 할 때 과거완료를 씁니다.",
    },
  },
  {
    id: "past-perfect-continuous",
    level: "B2",
    title: "Past perfect continuous",
    titleKo: "과거완료진행형 (had been + -ing)",
    concept:
      "과거완료진행형(had been + -ing)은 과거의 어느 시점까지 일정 기간 동안 계속된 동작을 말할 때 씁니다. 'She was exhausted because she had been working all night.'(밤새 일하고 있었기 때문에 녹초였다)처럼, 과거의 어떤 상태나 결과의 원인이 '계속된 활동'일 때 특히 자연스럽습니다. 현재완료진행형(have been -ing)을 과거로 한 단계 옮긴 형태라고 생각하면 이해하기 쉽습니다: 'I'm tired because I've been running.' → 'I was tired because I had been running.' 과거완료가 '완료된 사건'에 초점을 둔다면, 과거완료진행형은 '그때까지 이어진 과정과 기간'에 초점을 둡니다. 이야기에서 장면의 배경을 설명하거나, 등장인물이 왜 그런 상태였는지 보여 줄 때 자주 쓰여 글을 훨씬 생생하게 만듭니다.",
    structure: {
      formulas: [
        "긍정: 주어 + had been + -ing (We had been waiting for an hour.)",
        "부정: 주어 + hadn't been + -ing (He hadn't been sleeping well.)",
        "의문: Had + 주어 + been + -ing? (How long had you been living there?)",
        "기간: for + 기간, since + 시작 시점, all day / all night",
      ],
      parts: [
        { label: "had been", ko: "모든 주어에 동일" },
        { label: "-ing", ko: "계속된 동작" },
        { label: "for / since", ko: "얼마나 오래 계속되었는지" },
        { label: "기준 시점", ko: "과거형으로 표현된 나중 사건" },
      ],
      wordOrder: "How long 질문은 Had + 주어 + been + -ing 어순입니다: How long had you been waiting when the bus finally came?",
    },
    explanation: [
      {
        heading: "과거의 결과와 그 원인이 된 활동",
        body:
          "과거에 눈에 보이는 결과가 있었고, 그 원인이 일정 시간 계속된 활동일 때 씁니다. 'The ground was wet. It had been raining.'(땅이 젖어 있었다. 비가 오고 있었던 것이다) 'His eyes were red because he had been crying.' 'I was out of breath because I had been running.' 결과는 과거형, 원인이 된 계속 활동은 과거완료진행형으로 말합니다.",
      },
      {
        heading: "기간 강조: for, since, how long",
        body:
          "어떤 일이 과거의 한 시점까지 얼마나 오래 이어졌는지 강조할 때 씁니다. 'We had been dating for five years when he proposed.' 'She had been working there since 2015 when the company closed.' 'How long had you been waiting when they finally called your name?' 이때 기간 표현이 핵심 정보입니다.",
      },
      {
        heading: "과거완료와의 차이",
        body:
          "과거완료는 완료된 결과와 횟수에, 과거완료진행형은 과정과 지속에 초점을 둡니다. 'I had written three emails by lunchtime.'(세 통을 다 씀 – 결과·횟수) 'I had been writing emails all morning.'(오전 내내 쓰고 있었음 – 과정) 횟수나 양을 말할 때는 진행형을 쓰지 않습니다: 'I had been writing three emails'는 어색합니다. 또한 know, believe, own 같은 상태 동사는 진행형으로 쓰지 않습니다: 'I had known him for years.'(O) 'I had been knowing him'(X)",
      },
      {
        heading: "이야기 속의 과거완료진행형",
        body:
          "서사에서 과거완료진행형은 장면이 시작되기 전까지 무슨 일이 이어지고 있었는지 보여 줍니다. 'When the phone rang, Mina had been staring at the screen for hours, unable to write a single word.' 독자는 이 문장 하나로 등장인물의 상황과 감정을 이해합니다. 과거진행형(was -ing)은 그 순간에 진행 중이던 일, 과거완료진행형은 그 순간까지 계속되어 온 일이라는 차이를 기억하세요.",
      },
    ],
    examples: [
      { en: "The streets were wet because it had been raining all night.", ko: "밤새 비가 와서 거리가 젖어 있었다.", note: "결과 + 원인." },
      { en: "We had been waiting for two hours when the flight was finally cancelled.", ko: "두 시간을 기다렸는데 결국 비행기가 취소되었다.", note: "기간 강조." },
      { en: "She was exhausted because she had been looking after the baby all day.", ko: "하루 종일 아기를 돌봐서 그녀는 지쳐 있었다.", note: "피곤함의 원인." },
      { en: "How long had they been living in Busan before they moved?", ko: "그들은 이사하기 전에 부산에 얼마나 살았었어?", note: "How long 의문." },
      { en: "He hadn't been sleeping well, so he made a lot of mistakes.", ko: "그는 잠을 잘 못 자고 있었기 때문에 실수를 많이 했다.", note: "부정." },
      { en: "I had been learning Spanish for a year before I visited Madrid.", ko: "마드리드에 가기 전에 1년 동안 스페인어를 배우고 있었다.", note: "for + 기간." },
    ],
    mistakes: [
      { wrong: "I had been knowing her for ten years.", right: "I had known her for ten years.", why: "know는 상태 동사라 진행형 ✗." },
      { wrong: "She had been writing four letters by noon.", right: "She had written four letters by noon.", why: "횟수·완료 결과는 과거완료." },
      { wrong: "We had waited for hours, so we were really tired. (과정 강조로)", right: "We had been waiting for hours, so we were really tired.", why: "지친 원인이 계속된 기다림 → 진행형이 더 자연스러움." },
      { wrong: "He had being working all day.", right: "He had been working all day.", why: "had + been + -ing." },
    ],
    comparison: {
      title: "세 가지 과거 시제",
      headers: ["시제", "초점"],
      rows: [
        { a: "was working (과거진행)", b: "그 순간에 진행 중" },
        { a: "had worked (과거완료)", b: "그 전에 완료된 일, 횟수" },
        { a: "had been working (과거완료진행)", b: "그 순간까지 계속된 과정과 기간" },
      ],
      summary: "과거 어느 시점까지 이어진 활동의 기간과 과정을 강조할 때 had been + -ing를 씁니다.",
    },
  },
  {
    id: "narrative-tenses",
    level: "B2",
    title: "Choosing narrative tenses",
    titleKo: "서사 시제 선택 (과거형·과거진행·과거완료)",
    concept:
      "영어로 이야기를 할 때는 네 가지 과거 시제를 섞어 씁니다. 과거형(walked)은 이야기의 주요 사건을 순서대로, 과거진행형(was walking)은 배경과 진행 중인 장면을, 과거완료(had walked)는 이야기 이전에 일어난 일을, 과거완료진행형(had been walking)은 그 시점까지 이어진 활동을 나타냅니다. 이 네 가지를 적절히 조합하면 듣는 사람이 사건의 순서와 장면을 쉽게 그릴 수 있습니다. 한국어 화자는 모든 사건을 과거형 하나로 말하는 경향이 있어서 이야기가 단조롭거나 순서가 헷갈리게 됩니다. 반대로 과거완료를 지나치게 많이 쓰면 이야기가 무겁고 부자연스럽습니다. B2 수준에서는 각 시제의 역할을 이해하고, 일화나 서사 에세이에서 필요한 곳에만 정확히 쓰는 능력이 중요합니다.",
    structure: {
      formulas: [
        "배경: 과거진행형 (It was raining and people were rushing home.)",
        "주요 사건: 과거형 (Suddenly, a man grabbed my bag.)",
        "이전 사건: 과거완료 (I had just taken out my wallet.)",
        "이전의 계속된 활동: 과거완료진행형 (He had been following me since the station.)",
      ],
      parts: [
        { label: "과거진행", ko: "장면 설정, 동시에 진행 중인 일" },
        { label: "과거형", ko: "이야기를 앞으로 진행시키는 사건" },
        { label: "과거완료", ko: "플래시백, 원인" },
        { label: "과거완료진행", ko: "그때까지 이어진 과정" },
      ],
      wordOrder: "while + 과거진행 (긴 동작), when + 과거형 (짧은 사건): I was crossing the road when I heard a scream.",
    },
    explanation: [
      {
        heading: "장면을 여는 과거진행형",
        body:
          "좋은 이야기는 보통 배경으로 시작합니다. 'It was a cold winter evening. Snow was falling, and the streets were almost empty.' 과거진행형은 이야기의 무대를 만들고, 동작이 이미 진행 중이었다는 느낌을 줍니다. 그 위에 과거형으로 사건이 끼어듭니다: 'I was walking home when my phone rang.' 긴 배경 동작에는 while, 짧고 갑작스러운 사건에는 when을 자주 씁니다.",
      },
      {
        heading: "이야기를 움직이는 과거형",
        body:
          "사건의 흐름은 과거형으로 순서대로 이어집니다. 'I picked up the phone, listened for a moment and then dropped it.' 사건을 일어난 순서대로 말할 때는 과거완료가 필요 없습니다. 연결어 then, after that, suddenly, eventually, in the end를 함께 쓰면 이야기에 리듬이 생깁니다.",
      },
      {
        heading: "시간을 거슬러: 과거완료와 과거완료진행형",
        body:
          "이야기 중간에 그 전의 일을 설명해야 할 때 과거완료를 씁니다. 'It was my old friend Minho. We hadn't spoken for ten years.' 'He had moved to Australia after university.' 그 시점까지 계속된 활동이라면 과거완료진행형을 씁니다: 'He had been trying to find my number for months.' 플래시백이 끝나면 다시 과거형으로 돌아옵니다: 'Anyway, he said he was in Seoul and wanted to meet.'",
      },
      {
        heading: "자연스러운 일화를 위한 팁",
        body:
          "원어민은 일화를 말할 때 과거완료를 한두 번만 쓰고, 나머지는 과거형과 과거진행형으로 처리합니다. 모든 문장에 과거완료를 쓰면 오히려 이해하기 어렵습니다. 또한 이야기의 끝에는 결과나 감정을 과거형으로 정리합니다: 'In the end, we talked for hours. I realised how much I had missed him.' 시제는 사건의 '순서'와 '역할'을 보여 주는 도구라는 것을 기억하세요.",
      },
    ],
    examples: [
      { en: "It was getting dark, and I was walking along the river.", ko: "날이 어두워지고 있었고, 나는 강을 따라 걷고 있었다.", note: "배경 = 과거진행." },
      { en: "Suddenly, a dog ran out and knocked me over.", ko: "갑자기 개 한 마리가 뛰어나와 나를 넘어뜨렸다.", note: "사건 = 과거형." },
      { en: "I had forgotten my phone, so I couldn't call anyone.", ko: "휴대폰을 깜빡하고 안 가져와서 아무에게도 전화할 수 없었다.", note: "이전 사건 = 과거완료." },
      { en: "The owner had been looking for the dog all afternoon.", ko: "주인은 오후 내내 그 개를 찾고 있었다.", note: "이전의 계속된 활동." },
      { en: "While we were having dinner, the lights went out.", ko: "우리가 저녁을 먹고 있는데 불이 나갔다.", note: "while + 진행 / 사건 = 과거형." },
      { en: "In the end, I realised I had worried for nothing.", ko: "결국 나는 괜한 걱정을 했다는 걸 깨달았다.", note: "결말." },
    ],
    mistakes: [
      { wrong: "I walked home when it rained. (배경으로)", right: "I was walking home when it started to rain.", why: "배경은 과거진행형, 끼어드는 사건은 과거형." },
      { wrong: "I had woken up, I had had a shower and I had left.", right: "I woke up, had a shower and left.", why: "순서대로 말할 때는 과거형." },
      { wrong: "When I opened the door, I realised someone broke in.", right: "When I opened the door, I realised someone had broken in.", why: "문을 열기 전의 일 → 과거완료." },
      { wrong: "While I walked, I was seeing an accident.", right: "While I was walking, I saw an accident.", why: "while + 진행, 짧은 사건은 과거형; see는 진행형 ✗." },
    ],
    comparison: {
      title: "서사 시제의 역할",
      headers: ["시제", "이야기 속 역할"],
      rows: [
        { a: "was / were -ing", b: "배경, 장면" },
        { a: "과거형", b: "사건의 흐름" },
        { a: "had + p.p. / had been -ing", b: "플래시백, 원인, 그때까지의 과정" },
      ],
      summary: "배경은 진행형, 사건은 과거형, 그 이전 이야기는 과거완료로 말합니다.",
    },
  },
  {
    id: "third-conditional",
    level: "B2",
    title: "Third conditional",
    titleKo: "3차 조건문 (If + had p.p., would have p.p.)",
    concept:
      "3차 조건문은 과거에 실제로 일어난 일과 반대되는 상황을 상상할 때 씁니다. 'If I had left earlier, I would have caught the train.'은 '더 일찍 나왔더라면 기차를 탔을 텐데(실제로는 늦게 나와서 놓쳤다)'라는 뜻입니다. if절에는 과거완료(had + 과거분사), 주절에는 would have + 과거분사를 씁니다. 과거는 바꿀 수 없기 때문에 3차 조건문은 주로 후회, 안도, 비판, 상상을 표현합니다. B1에서 배운 2차 조건문(If I had …, I would …)이 현재의 비현실을 말한다면, 3차 조건문은 한 단계 더 과거로 가서 과거의 비현실을 말합니다. 한국어의 '~했더라면 ~했을 텐데'에 해당하며, 인생의 전환점이나 아슬아슬했던 순간을 이야기할 때 꼭 필요한 문법입니다.",
    structure: {
      formulas: [
        "If + 주어 + had + p.p., 주어 + would have + p.p.",
        "가능성: could have + p.p. / 불확실: might have + p.p.",
        "부정: If I hadn't …, I wouldn't have …",
        "순서 바꾸기: 주어 + would have + p.p. + if + had + p.p. (쉼표 없음)",
      ],
      parts: [
        { label: "if절", ko: "had + 과거분사 (과거 사실의 반대)" },
        { label: "주절", ko: "would / could / might have + 과거분사" },
        { label: "축약", ko: "I'd have, wouldn't have → [우든어브]" },
        { label: "현실", ko: "실제로 일어난 일은 반대" },
      ],
      wordOrder: "if절에 would를 쓰지 않습니다: If I had known (O) / If I would have known (X). 축약 If I'd known에서 'd = had입니다.",
    },
    explanation: [
      {
        heading: "과거 사실의 반대를 상상하기",
        body:
          "3차 조건문은 항상 실제 과거와 반대입니다. 'If you had told me, I would have helped you.'(실제: 말하지 않았고, 돕지 못했다) 'If it hadn't rained, we would have gone to the beach.'(실제: 비가 와서 못 갔다) 문장을 해석할 때 긍정은 부정으로, 부정은 긍정으로 뒤집으면 실제 상황이 됩니다. 이 원리를 이해하면 독해와 듣기에서 사실 관계를 정확히 파악할 수 있습니다.",
      },
      {
        heading: "would, could, might have",
        body:
          "주절의 조동사로 확신의 정도를 조절합니다. would have는 '분명 ~했을 것이다': 'If I had studied, I would have passed.' could have는 '~할 수 있었을 것이다(능력·가능성)': 'If I had had more money, I could have bought it.' might have는 '어쩌면 ~했을지도 모른다': 'If we had asked, they might have said yes.' 결과에 얼마나 확신하는지에 따라 골라 쓰세요.",
      },
      {
        heading: "후회, 안도, 비판",
        body:
          "3차 조건문은 감정과 함께 쓰이는 경우가 많습니다. 후회: 'If I hadn't said that, we would still be friends.'(이 문장은 혼합 조건문) 'If I had listened to my mum, I wouldn't have made that mistake.' 안도: 'If the doctor hadn't come so quickly, he would have died.' 비판: 'If you had checked the address, we wouldn't have got lost!' 억양으로 감정을 함께 전달합니다.",
      },
      {
        heading: "자주 하는 실수",
        body:
          "가장 흔한 실수는 if절에 would have를 쓰는 것입니다: 'If I would have known'(X) → 'If I had known'. 미국 구어에서 들리기도 하지만 표준 문법에서는 틀립니다. 또 had + 과거분사에서 과거형을 쓰는 실수('If I had went')와, 주절에서 have를 빼먹는 실수('I would helped')도 많습니다. 발음에서는 would have가 [우더브]처럼 약해지므로 듣기에서 놓치지 않도록 주의하세요.",
      },
    ],
    examples: [
      { en: "If I had left five minutes earlier, I would have caught the train.", ko: "5분만 일찍 나왔더라면 기차를 탔을 텐데.", note: "실제: 놓침." },
      { en: "If she hadn't missed the bus, she wouldn't have met her husband.", ko: "그녀가 버스를 놓치지 않았더라면 남편을 만나지 못했을 것이다.", note: "운명적인 순간." },
      { en: "We could have won if we had played better in the first half.", ko: "전반전에 더 잘했더라면 이길 수 있었을 텐데.", note: "could have." },
      { en: "If you had asked me, I might have helped.", ko: "나한테 물어봤다면 도와줬을지도 몰라.", note: "might have." },
      { en: "If the firefighters hadn't arrived so quickly, the whole building would have burned down.", ko: "소방관들이 그렇게 빨리 오지 않았다면 건물 전체가 타 버렸을 것이다.", note: "안도." },
      { en: "Would you have accepted the job if they had offered you more money?", ko: "돈을 더 준다고 했다면 그 일을 받아들였을 거야?", note: "의문문." },
    ],
    mistakes: [
      { wrong: "If I would have known, I would have come.", right: "If I had known, I would have come.", why: "if절에는 had + p.p." },
      { wrong: "If I had went to the party, I would have seen her.", right: "If I had gone to the party, I would have seen her.", why: "had + 과거분사 gone." },
      { wrong: "If you had told me, I would helped you.", right: "If you had told me, I would have helped you.", why: "would have + p.p." },
      { wrong: "If I studied harder, I would have passed the exam last year.", right: "If I had studied harder, I would have passed the exam last year.", why: "과거의 가정 → 과거완료." },
    ],
    comparison: {
      title: "2차 vs 3차 조건문",
      headers: ["형태", "시간"],
      rows: [
        { a: "If I had time, I would help. (2차)", b: "현재·미래의 비현실" },
        { a: "If I had had time, I would have helped. (3차)", b: "과거의 비현실" },
        { a: "If I'd known (= had known)", b: "if절의 'd는 had" },
      ],
      summary: "과거에 일어난 일의 반대를 상상할 때 If + had p.p., would have p.p.를 씁니다.",
    },
  },
  {
    id: "should-could-have",
    level: "B2",
    title: "should have / could have",
    titleKo: "should have / could have (했어야 했는데 / 할 수도 있었는데)",
    concept:
      "should have + 과거분사와 could have + 과거분사는 과거에 대한 판단과 아쉬움을 표현합니다. should have는 '~했어야 했다(그런데 안 했다)'는 후회나 비판을, shouldn't have는 '~하지 말았어야 했다(그런데 했다)'를 뜻합니다. could have는 '~할 수도 있었다(가능성이 있었지만 하지 않았다)'는 뜻으로, 놓친 기회나 다행히 피한 위험을 말할 때 씁니다. 이 표현들은 3차 조건문의 if절 없이도 과거의 비현실을 말할 수 있게 해 주기 때문에 일상 대화에서 매우 자주 쓰입니다. 'You should have told me!'(나한테 말했어야지!) 'You could have been killed!'(너 죽을 수도 있었어!) 발음에서는 have가 /əv/로 약해져 [슈더브], [쿠더브]처럼 들리므로, 듣기와 말하기 모두 연습이 필요합니다.",
    structure: {
      formulas: [
        "후회·비판: should have + p.p. (I should have checked the date.)",
        "하지 말았어야: shouldn't have + p.p. (You shouldn't have shouted.)",
        "놓친 가능성: could have + p.p. (We could have taken a taxi.)",
        "피한 위험·비판: could have + p.p. (You could have hurt yourself! / You could have called!)",
      ],
      parts: [
        { label: "should have", ko: "옳은 일을 하지 않았다" },
        { label: "shouldn't have", ko: "잘못된 일을 했다" },
        { label: "could have", ko: "가능했지만 일어나지 않았다" },
        { label: "couldn't have", ko: "불가능했다 (I couldn't have done it without you.)" },
      ],
      wordOrder: "have는 항상 원형이며 주어와 상관없이 같습니다: She should have (O) / She should has (X).",
    },
    explanation: [
      {
        heading: "should have: 했어야 했는데",
        body:
          "should have는 과거의 잘못된 선택에 대한 후회나 비판입니다. 'I should have brought an umbrella.'(우산을 가져왔어야 했는데) 'You should have asked for help.' 'We should have booked earlier – now it's fully booked.' 부정은 반대로 이미 한 일을 후회합니다: 'I shouldn't have eaten so much.' 'He shouldn't have lied to her.' 자기 자신에게 쓰면 후회, 상대에게 쓰면 비판이나 조언이 됩니다.",
      },
      {
        heading: "could have: 할 수도 있었는데",
        body:
          "could have는 과거에 가능했던 선택이나 결과를 말합니다. 'We could have gone by train, but we drove.'(기차로 갈 수도 있었는데 운전했다) 'She could have become a professional singer.' 다행히 일어나지 않은 위험을 말할 때도 씁니다: 'That was dangerous! You could have been hurt.' 또 짜증 섞인 비판으로도 쓰입니다: 'You could have told me you weren't coming!'(안 온다고 말해 줄 수도 있었잖아!)",
      },
      {
        heading: "couldn't have: 불가능했다",
        body:
          "couldn't have + p.p.는 과거에 불가능했던 일을 말합니다. 'I couldn't have finished the project without your help.'(네 도움 없이는 끝낼 수 없었을 거야) 감사 표현에서 아주 자주 쓰입니다. 또 강한 추측 '~했을 리가 없다'의 뜻도 있습니다: 'She couldn't have seen me – I was hiding.' 이 추측 용법은 B2 후반에서 must have와 함께 더 자세히 배웁니다.",
      },
      {
        heading: "3차 조건문과의 관계",
        body:
          "should have와 could have는 if절이 생략된 3차 조건문처럼 생각할 수 있습니다. 'We could have won (if we had played better).' 'You should have told me (and then I would have helped).' 대화에서는 if절 없이 짧게 말하는 경우가 훨씬 많습니다. 발음은 should've [슈더브], could've [쿠더브], shouldn't have [슈든어브]로 약해집니다. 글로 쓸 때 'should of'라고 쓰는 것은 원어민도 하는 철자 실수이니 주의하세요.",
      },
    ],
    examples: [
      { en: "I should have checked the weather before we left.", ko: "출발하기 전에 날씨를 확인했어야 했는데.", note: "후회." },
      { en: "You shouldn't have spent so much money on me.", ko: "나한테 그렇게 많은 돈을 쓰지 말았어야지. (고마움)", note: "선물 받을 때도 씀." },
      { en: "We could have taken the train, but we decided to drive.", ko: "기차를 탈 수도 있었지만 운전하기로 했다.", note: "다른 선택지." },
      { en: "Be careful! You could have fallen off the ladder.", ko: "조심해! 사다리에서 떨어질 수도 있었어.", note: "피한 위험." },
      { en: "You could have told me you'd be late!", ko: "늦는다고 말해 줄 수도 있었잖아!", note: "짜증 섞인 비판." },
      { en: "I couldn't have done it without you.", ko: "너 없이는 해낼 수 없었을 거야.", note: "감사." },
    ],
    mistakes: [
      { wrong: "I should have went to bed earlier.", right: "I should have gone to bed earlier.", why: "have + 과거분사." },
      { wrong: "You should of called me.", right: "You should have called me.", why: "should've의 발음을 of로 잘못 씀." },
      { wrong: "She should has told him.", right: "She should have told him.", why: "조동사 뒤에는 항상 have." },
      { wrong: "I must have studied more. (했어야 했다는 뜻으로)", right: "I should have studied more.", why: "must have는 강한 추측(~했음에 틀림없다)." },
    ],
    comparison: {
      title: "과거에 대한 조동사",
      headers: ["표현", "뜻"],
      rows: [
        { a: "should have + p.p.", b: "했어야 했는데 (안 했다)" },
        { a: "could have + p.p.", b: "할 수도 있었는데 (안 했다/안 일어났다)" },
        { a: "would have + p.p.", b: "(조건이 맞았다면) 했을 것이다" },
      ],
      summary: "should have는 후회·비판, could have는 놓친 가능성이나 피한 위험을 말합니다.",
    },
  },
  {
    id: "past-regret-expressions",
    level: "B2",
    title: "Regret with wish + past perfect",
    titleKo: "과거 후회 표현 (wish, if only, regret, should have)",
    concept:
      "B1에서 I wish + 과거완료로 과거에 대한 후회를 말하는 법을 배웠습니다. B2에서는 같은 후회를 다양한 표현으로 말하며 뉘앙스를 조절하는 법을 배웁니다. I wish I had …(아쉬움), If only I had …(강한 감정), I regret + -ing(격식 있고 진지한 후회), I should have …(판단과 자기 비판), It's a pity / shame (that) …(유감), 그리고 3차 조건문(If I had …, I would have …)으로 결과까지 함께 말할 수 있습니다. 예를 들어 '대학 때 유학을 가지 않은 것'에 대해 'I wish I had studied abroad.' 'I regret not studying abroad.' 'I should have studied abroad.' 'If I had studied abroad, my English would be better now.'처럼 여러 방식으로 말할 수 있습니다. 상황과 듣는 사람에 따라 적절한 표현을 고르면 말과 글이 훨씬 세련되어집니다.",
    structure: {
      formulas: [
        "I wish / If only + 주어 + had (not) + p.p.",
        "I regret + (not) -ing / I regret that + 주어 + 과거형",
        "주어 + should (not) have + p.p.",
        "It's a pity / shame (that) + 주어 + 과거형 / had p.p.",
      ],
      parts: [
        { label: "wish / if only", ko: "아쉬움, 감정" },
        { label: "regret", ko: "진지하고 격식 있는 후회" },
        { label: "should have", ko: "판단, 자기 비판" },
        { label: "It's a pity", ko: "상황에 대한 유감" },
      ],
      wordOrder: "regret의 부정은 not을 -ing 앞에 둡니다: I regret not going (O) / I don't regret going (= 간 것을 후회하지 않는다, 다른 뜻).",
    },
    explanation: [
      {
        heading: "wish와 if only: 감정의 강도",
        body:
          "I wish I had …는 일반적인 아쉬움, If only I had …!는 더 강하고 감정적인 후회입니다. 'I wish I had taken more photos.' 'If only I had taken more photos of my grandfather!' 다른 사람의 행동에 대해서도 씁니다: 'I wish you had told me.' 문법은 같고 감정의 강도만 다릅니다.",
      },
      {
        heading: "regret: 진지한 후회",
        body:
          "regret는 wish보다 진지하고 격식 있는 느낌입니다. 뒤에 -ing나 that절이 옵니다: 'I regret leaving my job so quickly.' 'I regret that I didn't spend more time with my parents.' regret 뒤에서는 과거완료 대신 -ing나 과거형을 씁니다. 'I don't regret anything.'(아무것도 후회하지 않는다) 'My only regret is …'(나의 유일한 후회는 …) 같은 명사 표현도 자주 쓰입니다.",
      },
      {
        heading: "should have vs wish",
        body:
          "should have는 '그게 옳은 선택이었다'는 판단이고, wish는 '그랬다면 좋았을 텐데'라는 감정입니다. 'I should have saved more money.'(내 판단 실수) 'I wish I had saved more money.'(아쉬운 마음) 다른 사람에게 쓸 때 should have는 비판이 될 수 있으므로 조심하세요: 'You should have told me.'는 'I wish you had told me.'보다 더 직접적으로 들립니다.",
      },
      {
        heading: "결과까지 말하기",
        body:
          "후회와 그 결과를 함께 말하려면 3차 조건문이나 혼합 조건문을 씁니다. 'If I had studied harder, I would have got into a better university.'(과거 결과) 'If I had learned to drive, I wouldn't need to take the bus now.'(현재 결과 – 혼합 조건문) 또한 유감을 나타내는 It's a pity / It's a shame도 유용합니다: 'It's a pity we didn't meet earlier.' 'It's a shame you couldn't come.'",
      },
    ],
    examples: [
      { en: "I wish I had spent more time with my grandparents.", ko: "조부모님과 더 많은 시간을 보냈더라면 좋았을 텐데.", note: "아쉬움." },
      { en: "If only I hadn't sent that email!", ko: "그 이메일만 보내지 않았더라면!", note: "강한 감정." },
      { en: "I regret not learning to play an instrument.", ko: "악기를 배우지 않은 것이 후회된다.", note: "regret not + -ing." },
      { en: "He regrets that he didn't apologise sooner.", ko: "그는 더 빨리 사과하지 않은 것을 후회한다.", note: "regret that + 과거형." },
      { en: "We should have booked the tickets months ago.", ko: "몇 달 전에 표를 예매했어야 했는데.", note: "판단." },
      { en: "It's a shame we didn't keep in touch.", ko: "우리가 연락을 이어 가지 못한 게 아쉽다.", note: "유감." },
    ],
    mistakes: [
      { wrong: "I regret to not go to university.", right: "I regret not going to university.", why: "regret not + -ing." },
      { wrong: "I wish I would have studied harder.", right: "I wish I had studied harder.", why: "wish 뒤에 would have ✗." },
      { wrong: "I regret that I hadn't called her.", right: "I regret that I didn't call her. / I regret not calling her.", why: "regret 뒤에는 보통 과거형이나 -ing." },
      { wrong: "If only I didn't eat that fish yesterday!", right: "If only I hadn't eaten that fish yesterday!", why: "과거 후회 → 과거완료." },
    ],
    comparison: {
      title: "같은 후회, 다른 표현",
      headers: ["표현", "느낌"],
      rows: [
        { a: "I wish I had gone.", b: "아쉬움" },
        { a: "I regret not going.", b: "진지함, 격식" },
        { a: "I should have gone.", b: "판단, 자기 비판" },
      ],
      summary: "감정은 wish / if only, 진지한 후회는 regret, 판단은 should have로 말합니다.",
    },
  },
  {
    id: "impersonal-passives",
    level: "B2",
    title: "Impersonal passives",
    titleKo: "비인칭 수동태 (It is said that …, He is believed to …)",
    concept:
      "뉴스나 보고서에서는 정보의 출처가 분명하지 않거나, 말하는 사람이 사실이라고 확신하지 못할 때 비인칭 수동태를 씁니다. 'It is said that …'(~라고 한다), 'It is believed that …'(~라고 여겨진다), 'He is thought to be …'(그는 ~인 것으로 생각된다) 같은 표현입니다. 이렇게 말하면 누가 그렇게 말했는지 밝히지 않고, 정보와 거리를 둘 수 있어서 객관적이고 격식 있게 들립니다. 형태는 두 가지입니다. 첫째, It + be + p.p. + that절. 둘째, 주어 + be + p.p. + to 부정사. 두 번째 형태에서 과거의 일을 말할 때는 to have + p.p.를 씁니다: 'The thief is believed to have escaped through the window.' 한국어의 '~라고 한다', '~로 알려져 있다', '~로 추정된다'에 해당하며, 신문 기사와 학술 글을 읽고 쓰는 데 필수적인 B2 문법입니다.",
    structure: {
      formulas: [
        "It + is/was + said/believed/thought/reported/expected + that + 절",
        "주어 + is/was + said/believed/thought + to + 동사원형 (현재·미래)",
        "주어 + is/was + said/believed/thought + to be + -ing (진행 중)",
        "주어 + is/was + said/believed/thought + to have + p.p. (더 과거)",
      ],
      parts: [
        { label: "It is said that", ko: "~라고 한다 (가장 일반적)" },
        { label: "is believed / thought", ko: "~라고 여겨진다" },
        { label: "is reported / alleged", ko: "~라고 보도된다 / 혐의를 받는다" },
        { label: "to have + p.p.", ko: "보도 시점보다 이전의 일" },
      ],
      wordOrder: "시제는 두 단계로 확인합니다: 말하는 시점(is/was) + 사건의 시점(to + 원형 / to have + p.p.). 'He is said to have been a spy.'(지금 그렇게 말해지는데, 과거에 스파이였다)",
    },
    explanation: [
      {
        heading: "It is said that …",
        body:
          "가장 쉬운 형태는 It + 수동태 + that절입니다. 'It is said that the castle is haunted.'(그 성에 유령이 나온다고 한다) 'It is expected that prices will rise.' 'It was reported that three people had been injured.' 능동태로 바꾸면 'People say that …', 'Experts expect that …'이 됩니다. 비인칭 수동태는 people, experts, they 같은 막연한 주어를 숨기고 정보 자체에 초점을 둡니다.",
      },
      {
        heading: "주어 + be said to …",
        body:
          "사람이나 사물을 주어로 시작할 수도 있습니다. 'The castle is said to be haunted.' 'The president is expected to resign.' 'She is thought to be the richest woman in Asia.' 이 형태는 뉴스 헤드라인과 기사에서 매우 자주 쓰입니다. 지금 진행 중인 일은 to be + -ing: 'The minister is believed to be considering the plan.'",
      },
      {
        heading: "과거의 일: to have + p.p.",
        body:
          "보도하는 시점보다 사건이 먼저 일어났다면 to have + 과거분사를 씁니다. 'The robbers are thought to have left the country.'(지금 그렇게 생각되는데, 이미 떠났다) 'The painting is believed to have been stolen in 1990.'(수동의 완료형) 반면 'The robbers are thought to leave tomorrow.'는 미래의 계획입니다. 시점을 정확히 나누는 것이 핵심입니다.",
      },
      {
        heading: "어떤 동사와 쓸까",
        body:
          "비인칭 수동태와 자주 쓰는 동사: say, believe, think, report, expect, know, consider, allege, claim, estimate, understand. 'He is known to be generous.' 'Over 1,000 people are estimated to have attended.' 'The suspect is alleged to have stolen £2 million.' 단, suggest나 propose는 이 형태로 쓰지 않습니다. 또 말하는 사람의 의견을 분명히 밝히고 싶을 때는 비인칭 수동태 대신 'I believe …'를 쓰세요.",
      },
    ],
    examples: [
      { en: "It is said that the old house is haunted.", ko: "그 오래된 집에는 유령이 나온다고 한다.", note: "It + 수동 + that." },
      { en: "The castle is said to be over 800 years old.", ko: "그 성은 800년이 넘은 것으로 알려져 있다.", note: "주어 + be said to." },
      { en: "It is expected that the new law will be passed next month.", ko: "새 법은 다음 달에 통과될 것으로 예상된다.", note: "미래." },
      { en: "The president is expected to announce the decision today.", ko: "대통령은 오늘 결정을 발표할 것으로 예상된다.", note: "to + 원형." },
      { en: "The thieves are believed to have escaped through the roof.", ko: "도둑들은 지붕을 통해 달아난 것으로 여겨진다.", note: "to have + p.p." },
      { en: "Around 50,000 people are estimated to have attended the concert.", ko: "약 5만 명이 콘서트에 참석한 것으로 추정된다.", note: "estimate." },
    ],
    mistakes: [
      { wrong: "It is said the castle to be haunted.", right: "It is said that the castle is haunted. / The castle is said to be haunted.", why: "두 형태를 섞지 마세요." },
      { wrong: "He is believed to steal the money last year.", right: "He is believed to have stolen the money last year.", why: "과거의 일 → to have + p.p." },
      { wrong: "It says that prices will rise. (보도 문장으로)", right: "It is said that prices will rise.", why: "비인칭 수동태는 is said." },
      { wrong: "She is thought that she is a genius.", right: "She is thought to be a genius. / It is thought that she is a genius.", why: "주어 + be thought + to 부정사." },
    ],
    comparison: {
      title: "같은 정보, 세 가지 방법",
      headers: ["형태", "예시"],
      rows: [
        { a: "능동 (people)", b: "People believe that he left the country." },
        { a: "It + 수동 + that", b: "It is believed that he left the country." },
        { a: "주어 + 수동 + to have p.p.", b: "He is believed to have left the country." },
      ],
      summary: "출처를 밝히지 않고 객관적으로 전달할 때 It is said that … / 주어 + is said to …를 씁니다.",
    },
  },
  {
    id: "have-something-done",
    level: "B2",
    title: "have / get something done",
    titleKo: "have / get + 목적어 + 과거분사 (남에게 시키다, 당하다)",
    concept:
      "have / get + 목적어 + 과거분사는 내가 직접 하지 않고 다른 사람(주로 전문가)에게 맡겨서 어떤 일을 하게 할 때 씁니다. 'I had my hair cut.'은 '내가 직접 머리를 잘랐다'가 아니라 '미용실에서 머리를 잘랐다'는 뜻입니다. 한국어로는 '머리를 잘랐다', '차를 고쳤다', '집에 페인트칠을 했다'처럼 내가 한 것처럼 말하지만, 영어에서 'I cut my hair'라고 하면 정말 스스로 잘랐다는 뜻이 되어 오해가 생깁니다. 그래서 서비스를 이용한 경우에는 반드시 have / get something done을 써야 합니다. 또한 이 구조는 원하지 않는 나쁜 일을 당했을 때도 씁니다: 'I had my wallet stolen.'(지갑을 도둑맞았다) get은 have보다 구어적이고 조금 더 '노력해서 해냈다'는 느낌이 있습니다.",
    structure: {
      formulas: [
        "have + 목적어 + p.p. (I had my car repaired.)",
        "get + 목적어 + p.p. (구어: I got my car repaired.)",
        "모든 시제 가능: I'm having my kitchen painted. / I'll get it fixed.",
        "나쁜 경험: have + 목적어 + p.p. (She had her phone stolen.)",
      ],
      parts: [
        { label: "have / get", ko: "시제에 따라 변화 (had, am having, will get …)" },
        { label: "목적어", ko: "서비스를 받는 대상 (my hair, the car …)" },
        { label: "과거분사", ko: "그 대상에게 행해지는 일 (cut, repaired …)" },
        { label: "by + 사람", ko: "누가 했는지 (필요할 때만)" },
      ],
      wordOrder: "목적어가 과거분사보다 먼저 옵니다: I had my hair cut. (O) / I had cut my hair. (X: 과거완료, 직접 자른 것)",
    },
    explanation: [
      {
        heading: "서비스를 이용할 때",
        body:
          "미용실, 수리점, 세탁소 등 전문가의 서비스를 이용할 때 씁니다. 'I need to have my eyes tested.'(시력 검사를 받아야 한다) 'We're having our kitchen redecorated.' 'Where do you get your nails done?' 'You should get your car serviced before the trip.' 누가 했는지 밝히려면 by를 씁니다: 'I had my portrait painted by a famous artist.'",
      },
      {
        heading: "원하지 않는 일을 당했을 때",
        body:
          "같은 구조로 나쁜 경험을 말할 수 있습니다. 'He had his car broken into last night.'(지난밤 차가 털렸다) 'I had my bag stolen on the subway.' 'She had her flight cancelled.' 이때 주어는 일을 시킨 사람이 아니라 피해를 입은 사람입니다. 수동태 'My bag was stolen.'과 뜻은 비슷하지만, have something done은 피해자인 '나'를 주어로 해서 개인적인 경험을 강조합니다.",
      },
      {
        heading: "have와 get의 차이",
        body:
          "대부분의 경우 have와 get은 바꿔 쓸 수 있습니다. get은 더 구어적입니다: 'I need to get my hair cut.' 또 get은 '해내다, 끝내다'는 느낌으로도 씁니다: 'Let's get this job done.'(이 일을 끝내자) 'I finally got my visa approved.' 격식 있는 글에서는 have를 쓰는 것이 안전합니다.",
      },
      {
        heading: "시제와 형태",
        body:
          "have / get이 시제를 나타내고, 과거분사는 변하지 않습니다. 'I have my hair cut every month.'(습관) 'I'm having my hair cut tomorrow.'(예정) 'I've just had my hair cut.'(방금) 'I'm going to get my phone repaired.' 'You need to have it checked.' 의문문은 have를 일반동사로 취급해서 do를 씁니다: 'Where did you have your hair cut?' 'Have you had your eyes tested recently?'",
      },
    ],
    examples: [
      { en: "I had my hair cut yesterday.", ko: "어제 머리를 잘랐다. (미용실에서)", note: "서비스." },
      { en: "We're having solar panels installed next week.", ko: "다음 주에 태양광 패널을 설치한다.", note: "예정." },
      { en: "You should get your eyes tested.", ko: "시력 검사를 받아 보는 게 좋겠어.", note: "get = 구어." },
      { en: "She had her bag stolen on the train.", ko: "그녀는 기차에서 가방을 도둑맞았다.", note: "나쁜 경험." },
      { en: "Where did you get your nails done?", ko: "네일 어디서 했어?", note: "의문문." },
      { en: "I need to have this document translated by Friday.", ko: "이 서류를 금요일까지 번역받아야 한다.", note: "need to." },
    ],
    mistakes: [
      { wrong: "I cut my hair yesterday. (미용실에서 잘랐다는 뜻으로)", right: "I had my hair cut yesterday.", why: "직접 자른 것이 아니면 have something done." },
      { wrong: "I had repaired my car.", right: "I had my car repaired.", why: "목적어가 과거분사 앞." },
      { wrong: "I'm going to have my car repair.", right: "I'm going to have my car repaired.", why: "과거분사가 필요합니다." },
      { wrong: "Where did you had your hair cut?", right: "Where did you have your hair cut?", why: "did 뒤에는 원형 have." },
    ],
    comparison: {
      title: "직접 vs 남에게",
      headers: ["문장", "뜻"],
      rows: [
        { a: "I cut my hair.", b: "내가 직접 잘랐다" },
        { a: "I had my hair cut.", b: "미용사가 잘라 주었다" },
        { a: "I had my phone stolen.", b: "휴대폰을 도둑맞았다" },
      ],
      summary: "전문가에게 맡기거나 피해를 당했을 때 have / get + 목적어 + 과거분사를 씁니다.",
    },
  },
  {
    id: "passive-infinitives-gerunds",
    level: "B2",
    title: "Passive infinitives and gerunds",
    titleKo: "수동 부정사·수동 동명사 (to be done, being done)",
    concept:
      "to 부정사와 동명사(-ing)에도 수동형이 있습니다. 수동 부정사는 to be + 과거분사, 수동 동명사는 being + 과거분사입니다. 'I want to be told the truth.'(진실을 듣고 싶다 = 누군가 나에게 말해 주기를 원한다) 'I hate being interrupted.'(말이 끊기는 게 싫다 = 누군가 내 말을 끊는 것) 주어가 동작을 하는 것이 아니라 동작을 '받는' 입장일 때 씁니다. 한국어로는 '~받다', '~당하다', '~되다'로 옮겨집니다. 앞에 오는 동사가 to 부정사를 취하는지(want, expect, need, hope, would like) 동명사를 취하는지(enjoy, hate, avoid, remember, mind) 먼저 확인한 다음, 능동인지 수동인지 판단하면 됩니다. 이 형태는 자기소개서, 업무 이메일, 뉴스에서 자주 쓰이며, B2 수준의 자연스러운 문장을 만드는 데 꼭 필요합니다.",
    structure: {
      formulas: [
        "수동 부정사: to be + p.p. (I need to be told. / The report has to be finished today.)",
        "수동 동명사: being + p.p. (I don't like being photographed.)",
        "완료 수동 부정사: to have been + p.p. (He is said to have been arrested.)",
        "조동사 + be + p.p. (It must be done. / It can be fixed.)",
      ],
      parts: [
        { label: "to be + p.p.", ko: "want, expect, hope, need, would like, ask … 뒤" },
        { label: "being + p.p.", ko: "enjoy, hate, avoid, mind, remember, 전치사 뒤" },
        { label: "need + -ing", ko: "영국 구어: The car needs washing (= needs to be washed)" },
        { label: "주어", ko: "동작을 받는 쪽" },
      ],
      wordOrder: "전치사 뒤에는 항상 동명사: She's afraid of being left alone. / He left without being seen.",
    },
    explanation: [
      {
        heading: "to be + 과거분사",
        body:
          "to 부정사를 취하는 동사 뒤에서 주어가 동작을 받을 때 씁니다. 'Everyone wants to be loved.'(사랑받기를 원한다) 'The new hospital is expected to be opened next year.' 'I'd like to be informed of any changes.' 'This medicine needs to be kept in the fridge.' 능동과 비교해 보세요: 'I want to tell him.'(내가 말한다) vs 'I want to be told.'(누군가 나에게 말한다)",
      },
      {
        heading: "being + 과거분사",
        body:
          "동명사를 취하는 동사나 전치사 뒤에서 수동의 뜻일 때 씁니다. 'I hate being kept waiting.'(기다리게 되는 게 싫다) 'She enjoys being praised.' 'He avoided being seen by the press.' 'I'm tired of being treated like a child.' 'After being questioned for hours, he was released.' 특히 감정을 나타내는 동사(love, hate, can't stand, don't mind)와 함께 자주 쓰입니다.",
      },
      {
        heading: "need + -ing (영국식)",
        body:
          "영국 영어에서는 사물이 주어일 때 need + -ing가 수동의 뜻을 가집니다. 'The windows need cleaning.' = 'The windows need to be cleaned.' 'My shoes need repairing.' 이 형태는 수동 부정사와 뜻이 같으므로 둘 다 알아 두면 좋습니다. 단, need being cleaned는 틀린 형태입니다.",
      },
      {
        heading: "완료 수동 부정사",
        body:
          "앞 단원에서 배운 비인칭 수동태와 함께 쓰는 to have been + p.p.는 과거에 동작을 받았던 일을 나타냅니다. 'The bridge is believed to have been built by the Romans.' 'He was lucky to have been chosen.' 'The documents seem to have been destroyed.' 문장이 길어 보이지만 구조는 '시점(is believed) + 이전의 수동(to have been built)'입니다.",
      },
    ],
    examples: [
      { en: "I don't want to be disturbed while I'm working.", ko: "일하는 동안 방해받고 싶지 않다.", note: "want + to be p.p." },
      { en: "This form needs to be signed by your manager.", ko: "이 양식은 매니저의 서명을 받아야 한다.", note: "need + to be p.p." },
      { en: "Nobody likes being criticised in public.", ko: "사람들 앞에서 비판받는 걸 좋아하는 사람은 없다.", note: "like + being p.p." },
      { en: "She's afraid of being left behind.", ko: "그녀는 뒤처지는 것을 두려워한다.", note: "전치사 + being p.p." },
      { en: "The car needs washing.", ko: "차를 세차해야 한다.", note: "need + -ing (영국식)." },
      { en: "The temple is thought to have been built in the 8th century.", ko: "그 사원은 8세기에 지어진 것으로 여겨진다.", note: "완료 수동 부정사." },
    ],
    mistakes: [
      { wrong: "I hate to interrupt when I'm talking. (말이 끊기는 게 싫다는 뜻으로)", right: "I hate being interrupted when I'm talking.", why: "내가 동작을 받으므로 수동 동명사." },
      { wrong: "The report must to be finished today.", right: "The report must be finished today.", why: "조동사 뒤에는 to 없이 be + p.p." },
      { wrong: "He avoided to be seen.", right: "He avoided being seen.", why: "avoid는 동명사를 취합니다." },
      { wrong: "The windows need being cleaned.", right: "The windows need cleaning. / The windows need to be cleaned.", why: "need being p.p. ✗." },
    ],
    comparison: {
      title: "능동 vs 수동 (부정사·동명사)",
      headers: ["능동", "수동"],
      rows: [
        { a: "I want to invite them. (내가 초대)", b: "I want to be invited. (내가 초대받음)" },
        { a: "I love helping people. (내가 도움)", b: "I love being helped. (내가 도움받음)" },
        { a: "They seem to have built it.", b: "It seems to have been built." },
      ],
      summary: "주어가 동작을 받을 때 to be + p.p. 또는 being + p.p.를 씁니다.",
    },
  },
  {
    id: "contrast-linkers",
    level: "B2",
    title: "Contrast: despite, in spite of, whereas",
    titleKo: "대조 연결어 (despite, in spite of, although, whereas, while)",
    concept:
      "두 생각이 서로 반대되거나 예상과 다른 결과가 나올 때 대조 연결어를 씁니다. B1에서 although와 however를 배웠다면, B2에서는 despite / in spite of와 whereas / while을 정확하게 구별해야 합니다. 핵심은 연결어 뒤에 무엇이 오는가입니다. although, even though, whereas, while 뒤에는 주어와 동사가 있는 절이 오고, despite와 in spite of 뒤에는 명사, 대명사, 또는 동명사(-ing)가 옵니다. 또 의미도 두 종류로 나뉩니다. despite와 although는 '~에도 불구하고'라는 양보(예상 밖의 결과)를 나타내고, whereas와 while은 '반면에'라는 단순한 비교(두 대상의 차이)를 나타냅니다. 'Despite the rain, we went out.'(비가 왔는데도 나갔다)와 'My brother loves sport, whereas I prefer reading.'(형은 운동을 좋아하는 반면 나는 독서를 좋아한다)는 전혀 다른 관계입니다. 에세이와 토론에서 생각을 정교하게 연결하려면 이 차이를 꼭 알아야 합니다.",
    structure: {
      formulas: [
        "Despite / In spite of + 명사 / -ing, 주절",
        "Despite / In spite of + the fact that + 주어 + 동사, 주절",
        "Although / Even though + 주어 + 동사, 주절",
        "주절, whereas / while + 주어 + 동사 (두 대상 비교)",
      ],
      parts: [
        { label: "despite / in spite of", ko: "~에도 불구하고 + 명사·동명사" },
        { label: "although / even though", ko: "~이지만 + 절 (even though는 더 강조)" },
        { label: "whereas / while", ko: "~인 반면 + 절 (두 대상의 대조)" },
        { label: "the fact that", ko: "despite 뒤에 절을 쓰고 싶을 때 연결" },
      ],
      wordOrder: "despite는 전치사라서 바로 뒤에 절이 올 수 없습니다: Despite it was raining ✗ → Despite the rain ✓ / Despite the fact that it was raining ✓. despite of ✗ (of 없음), in spite of ✓ (of 필요).",
    },
    explanation: [
      {
        heading: "despite와 in spite of",
        body:
          "despite와 in spite of는 뜻이 같고, 둘 다 전치사입니다. 따라서 뒤에 명사(Despite the traffic), 대명사(in spite of this), 동명사(Despite feeling tired)가 옵니다. 가장 흔한 실수는 despite of라고 쓰는 것입니다. despite에는 of가 없고, in spite에는 of가 반드시 있습니다. 동명사를 쓸 때는 주절과 주어가 같아야 합니다: 'Despite studying hard, she failed the test.'(그녀가 공부했고, 그녀가 떨어졌다). 절을 쓰고 싶다면 the fact that을 넣습니다: 'Despite the fact that she studied hard, she failed.' 문장 앞에 오면 쉼표를 찍고, 문장 뒤에 오면 보통 쉼표가 필요 없습니다: 'We enjoyed the trip despite the bad weather.'",
      },
      {
        heading: "although, even though, though",
        body:
          "although와 even though는 접속사라서 뒤에 '주어 + 동사'가 옵니다. 'Although it was expensive, we bought it.' even though는 although보다 대조를 더 강하게 표현합니다: 'Even though I'd told him three times, he forgot.'(세 번이나 말했는데도) though는 같은 뜻이지만 구어체이고, 문장 끝에 부사처럼 붙을 수도 있습니다: 'It was a good film. A bit long, though.' 한국어 화자는 '~지만'을 Although와 but에 동시에 넣는 실수를 자주 합니다. 'Although it was late, but we continued.' ✗ 둘 중 하나만 씁니다: 'Although it was late, we continued.' 또는 'It was late, but we continued.'",
      },
      {
        heading: "whereas와 while: 두 대상 비교",
        body:
          "whereas와 while은 두 사람, 장소, 생각의 차이를 나란히 보여 줄 때 씁니다. 'Some people work best in the morning, whereas others are more productive at night.' 여기서는 예상 밖의 결과가 아니라 단순한 차이를 말합니다. while은 '~하는 동안'이라는 시간의 뜻도 있으므로, 대조의 뜻임을 분명히 하고 싶다면 격식 있는 글에서는 whereas가 더 안전합니다. whereas 절 앞에는 보통 쉼표를 찍습니다. 문장 맨 앞에 놓을 수도 있습니다: 'Whereas my parents grew up without the internet, my children can't imagine life without it.' 이 구조는 에세이에서 두 관점이나 두 시대를 비교할 때 아주 유용합니다.",
      },
      {
        heading: "however, nevertheless와 비교",
        body:
          "however와 nevertheless는 접속사가 아니라 문장 부사입니다. 그래서 두 개의 문장을 이어 주지 못하고, 새로운 문장(또는 세미콜론 뒤)에서 씁니다. 'The plan was risky. However, it worked.' / 'The plan was risky; nevertheless, it worked.' nevertheless는 '그럼에도 불구하고'로, however보다 격식 있고 '앞의 내용에도 불구하고 결과는 이렇다'는 양보의 의미가 강합니다. 'The plan was risky, however it worked.'처럼 쉼표로만 연결하면 격식 있는 글에서는 틀린 것으로 봅니다. 정리하면, 절과 절을 이을 때는 although / whereas, 명사 앞에는 despite, 문장과 문장 사이에는 however / nevertheless를 씁니다.",
      },
    ],
    examples: [
      { en: "Despite the heavy traffic, we arrived on time.", ko: "교통 체증에도 불구하고 우리는 제시간에 도착했다.", note: "despite + 명사" },
      { en: "In spite of feeling ill, she gave a brilliant speech.", ko: "몸이 안 좋았는데도 그녀는 훌륭한 연설을 했다.", note: "in spite of + -ing (주어 동일)" },
      { en: "Despite the fact that he had no experience, he got the job.", ko: "경험이 없었는데도 그는 그 일자리를 얻었다.", note: "despite the fact that + 절" },
      { en: "Even though I set two alarms, I overslept.", ko: "알람을 두 개나 맞췄는데도 늦잠을 잤다.", note: "even though = 강한 대조" },
      { en: "City life is exciting, whereas country life is more relaxing.", ko: "도시 생활은 신나는 반면 시골 생활은 더 여유롭다.", note: "whereas = 두 대상 비교" },
      { en: "While some students prefer online classes, others miss the classroom.", ko: "어떤 학생들은 온라인 수업을 선호하는 반면, 다른 학생들은 교실을 그리워한다.", note: "while = 반면에" },
    ],
    mistakes: [
      { wrong: "Despite of the rain, we played football.", right: "Despite the rain, we played football. / In spite of the rain, …", why: "despite에는 of가 없습니다. in spite of에만 of가 있습니다." },
      { wrong: "Despite it was cold, we went swimming.", right: "Although it was cold, we went swimming. / Despite the cold, …", why: "despite는 전치사라서 절을 바로 받을 수 없습니다." },
      { wrong: "Although he was tired, but he kept working.", right: "Although he was tired, he kept working.", why: "although와 but을 한 문장에 함께 쓰지 않습니다." },
      { wrong: "The plan was risky, however it worked.", right: "The plan was risky. However, it worked.", why: "however는 접속사가 아니므로 쉼표만으로 두 절을 이을 수 없습니다." },
    ],
    comparison: {
      title: "대조 연결어 한눈에 보기",
      headers: ["뒤에 절 (주어 + 동사)", "뒤에 명사 / -ing"],
      rows: [
        { a: "although / even though it rained", b: "despite / in spite of the rain" },
        { a: "although she felt ill", b: "despite feeling ill" },
        { a: "whereas / while others disagree", b: "unlike others (~와 달리)" },
        { a: "However, … (새 문장)", b: "despite this / in spite of this" },
      ],
      summary: "절이면 although / whereas, 명사나 -ing면 despite / in spite of, 문장과 문장 사이는 However / Nevertheless.",
    },
  },
  {
    id: "purpose-clauses",
    level: "B2",
    title: "Purpose: so that, in order to, so as to",
    titleKo: "목적 표현 (to, in order to, so as to, so that)",
    concept:
      "어떤 행동을 '왜' 하는지, 즉 목적을 말할 때 영어는 여러 가지 표현을 씁니다. 가장 간단한 것은 to 부정사입니다: 'I went to the shop to buy milk.' 조금 더 격식 있게, 또는 목적임을 분명히 하고 싶을 때는 in order to나 so as to를 씁니다. 목적을 부정할 때(~하지 않기 위해)는 not to 하나만 쓰는 것보다 in order not to 또는 so as not to가 자연스럽습니다. 주절과 목적절의 주어가 다르거나, 목적절에 can, could, will, would 같은 조동사가 필요할 때는 so that + 절을 씁니다: 'I'll speak slowly so that everyone can understand.' 한국어의 '~하기 위해', '~하도록', '~하지 않도록'을 상황에 맞게 골라 쓰는 것이 이 단원의 목표이며, 이 구조는 에세이에서 정책이나 해결책의 목적을 설명할 때 자주 쓰입니다.",
    structure: {
      formulas: [
        "주절 + to / in order to / so as to + 동사원형",
        "주절 + in order not to / so as not to + 동사원형",
        "주절 + so that + 주어 + can / could / will / would + 동사원형",
        "명사 + for + 명사 / -ing (물건의 용도)",
      ],
      parts: [
        { label: "to + 원형", ko: "가장 일반적인 목적 (~하려고)" },
        { label: "in order to / so as to", ko: "더 격식 있고 목적이 분명함" },
        { label: "so that + can / will", ko: "현재·미래의 목적, 다른 주어 가능" },
        { label: "so that + could / would", ko: "과거 문장의 목적" },
      ],
      wordOrder: "so that 뒤의 조동사는 주절의 시제를 따릅니다: I'm saving money so that I can travel. / I saved money so that I could travel. for + 동사원형은 목적을 나타내지 못합니다: I came here for study ✗ → to study ✓.",
    },
    explanation: [
      {
        heading: "to, in order to, so as to",
        body:
          "'I got up early to catch the first train.' 이 문장에서 to catch는 일찍 일어난 목적입니다. 같은 뜻을 'in order to catch'나 'so as to catch'로 말하면 더 격식 있고, 목적이라는 점이 분명해집니다. 그래서 보고서, 이메일, 에세이에서는 in order to가 자주 쓰입니다: 'The government raised taxes in order to reduce the deficit.' so as to는 in order to보다 약간 덜 쓰이지만 뜻은 같습니다. 문장 맨 앞에 목적을 놓고 싶다면 In order to를 쓰는 것이 자연스럽습니다: 'In order to apply, you must complete the online form.' to만 문장 앞에 쓰는 것도 가능하지만, in order to가 의미를 더 분명하게 해 줍니다.",
      },
      {
        heading: "부정의 목적: in order not to, so as not to",
        body:
          "'~하지 않기 위해'라고 말할 때, 'I left early not to miss the bus.'는 어색하게 들립니다. 이때는 in order not to 또는 so as not to를 씁니다: 'I left early so as not to miss the bus.' 'He spoke quietly in order not to wake the baby.' not의 위치에 주의하세요. 'in order to not wake'도 구어에서 들리지만, 격식 있는 글에서는 in order not to가 표준입니다. 또 다른 방법은 so that + won't / wouldn't입니다: 'He spoke quietly so that he wouldn't wake the baby.' 이 두 가지 방법을 알면 부정의 목적을 자연스럽게 표현할 수 있습니다.",
      },
      {
        heading: "so that + 절",
        body:
          "so that은 뒤에 주어와 동사가 오므로, 주절과 다른 주어를 쓸 수 있습니다: 'I'll send you the file so that you can check it.'(내가 보내고, 네가 확인한다) 또 can, will, could, would 같은 조동사를 넣어 가능성이나 미래를 표현합니다. 현재나 미래 문장에서는 can / will, 과거 문장에서는 could / would를 씁니다: 'She wrote the number down so that she wouldn't forget it.' 구어에서는 that을 생략하고 so만 쓰기도 합니다: 'Speak up so we can hear you.' 하지만 so만 쓰면 결과(그래서)와 헷갈릴 수 있으므로, 에세이에서는 so that을 끝까지 쓰는 것이 좋습니다.",
      },
      {
        heading: "for + 명사 / -ing와 비교",
        body:
          "for 뒤에는 명사가 와서 목적을 나타낼 수 있습니다: 'I went to the shop for some milk.' 'We stopped for lunch.' 하지만 for 뒤에 동사원형을 쓸 수는 없습니다. 한국어 화자가 자주 하는 'I came to Seoul for study.' ✗ / 'for to study' ✗ 대신 'I came to Seoul to study.' 또는 'for my studies'라고 합니다. for + -ing는 사람의 행동 목적이 아니라 물건의 용도를 설명할 때 씁니다: 'This knife is for cutting bread.'(이 칼은 빵 자르는 용도다) 정리하면, 사람이 하는 행동의 목적은 to / in order to / so that, 물건의 기능은 for + -ing입니다.",
      },
    ],
    examples: [
      { en: "I'm learning English to get a better job.", ko: "나는 더 좋은 직장을 얻으려고 영어를 배우고 있다.", note: "to + 원형" },
      { en: "In order to reduce traffic, the city built a new metro line.", ko: "교통량을 줄이기 위해 시는 새 지하철 노선을 만들었다.", note: "In order to = 격식" },
      { en: "She whispered so as not to disturb the other passengers.", ko: "그녀는 다른 승객들을 방해하지 않으려고 속삭였다.", note: "so as not to = 부정의 목적" },
      { en: "I'll explain it again so that everyone understands.", ko: "모두가 이해하도록 다시 설명할게요.", note: "so that + 다른 주어" },
      { en: "We left early so that we could avoid the rush hour.", ko: "우리는 혼잡 시간을 피하려고 일찍 출발했다.", note: "과거 → could" },
      { en: "This app is for tracking your spending.", ko: "이 앱은 지출을 기록하는 용도다.", note: "for + -ing = 용도" },
    ],
    mistakes: [
      { wrong: "I came to Korea for study Korean.", right: "I came to Korea to study Korean.", why: "for 뒤에 동사원형을 쓸 수 없습니다. 목적은 to + 원형." },
      { wrong: "I took notes so that I can remember it later.", right: "I took notes so that I could remember it later.", why: "과거 문장에서는 so that 뒤에 could / would." },
      { wrong: "He left quietly to not wake anyone.", right: "He left quietly so as not to wake anyone. / … in order not to wake anyone.", why: "격식 있는 글에서는 not을 to 앞에 둡니다." },
      { wrong: "I'll send it now so that you to check it.", right: "I'll send it now so that you can check it.", why: "so that 뒤에는 '주어 + 동사' 절이 옵니다." },
    ],
    comparison: {
      title: "to / in order to vs so that",
      headers: ["to / in order to / so as to", "so that"],
      rows: [
        { a: "뒤에 동사원형", b: "뒤에 주어 + 조동사 + 동사" },
        { a: "주절과 같은 주어", b: "다른 주어도 가능 (so that you can)" },
        { a: "in order not to / so as not to", b: "so that … won't / wouldn't" },
        { a: "I left early to catch the train.", b: "I left early so that I could catch the train." },
      ],
      summary: "같은 주어 + 간단한 목적이면 to / in order to, 다른 주어나 can·could가 필요하면 so that.",
    },
  },
  {
    id: "addition-result-linkers",
    level: "B2",
    title: "Addition and result linkers",
    titleKo: "추가·결과 연결어 (furthermore, moreover, therefore, as a result)",
    concept:
      "좋은 에세이나 발표는 생각과 생각 사이의 관계를 분명하게 보여 줍니다. '게다가'라고 정보를 더할 때는 in addition, furthermore, moreover, what's more, besides를 쓰고, '그 결과', '따라서'라고 결과를 말할 때는 therefore, consequently, as a result, thus, so를 씁니다. 이 단어들 대부분은 접속사가 아니라 문장 부사이므로, 문장 맨 앞에 쓰고 뒤에 쉼표를 찍는 것이 기본입니다: 'The rent is cheap. Furthermore, the flat is close to the station.' and나 so 같은 짧은 접속사만 반복하면 글이 단조롭고 어린아이처럼 들립니다. 반대로 Moreover와 Therefore를 문장마다 넣으면 딱딱하고 부자연스럽습니다. B2 수준에서는 격식(formal)과 구어(informal)를 구별하고, 의미 관계에 꼭 맞는 연결어를 골라 적절한 빈도로 쓰는 것이 중요합니다.",
    structure: {
      formulas: [
        "문장 1. Furthermore / Moreover / In addition, 문장 2.",
        "문장 1. Therefore / Consequently / As a result, 문장 2.",
        "문장 1; therefore, 문장 2. (세미콜론)",
        "주어 + therefore + 동사 … (문장 중간)",
      ],
      parts: [
        { label: "in addition / furthermore / moreover", ko: "게다가 (격식, moreover가 가장 강함)" },
        { label: "what's more / besides / also", ko: "게다가 (구어)" },
        { label: "therefore / consequently / thus", ko: "따라서, 그 결과 (격식)" },
        { label: "as a result (of)", ko: "그 결과 / ~의 결과로" },
      ],
      wordOrder: "therefore는 문장 중간에도 올 수 있습니다: 'The road was closed and we therefore took a different route.' as a result는 문장, as a result of는 명사를 받습니다: 'As a result of the storm, …'",
    },
    explanation: [
      {
        heading: "정보 추가: in addition, furthermore, moreover",
        body:
          "같은 방향의 이유나 장점을 하나 더 말할 때 씁니다. in addition은 가장 중립적이고, furthermore와 moreover는 더 격식 있습니다. moreover는 '게다가 더 중요한 것은'처럼 앞의 내용보다 더 강한 근거를 덧붙일 때 특히 잘 어울립니다. 'Remote work saves time. Moreover, it reduces pollution from commuting.' 구어에서는 what's more, besides, on top of that, also를 많이 씁니다. in addition to는 뒤에 명사나 -ing가 옵니다: 'In addition to saving time, remote work reduces costs.' 주의할 점은 이 연결어들이 '추가'만 표현한다는 것입니다. 반대 의견을 말할 때 Furthermore를 쓰면 논리가 무너집니다.",
      },
      {
        heading: "결과: therefore, consequently, as a result",
        body:
          "앞 문장의 내용이 원인이고, 뒤 문장이 결과일 때 씁니다. 'Prices rose sharply. As a result, many people stopped eating out.' therefore는 논리적인 결론(그러므로)에 잘 어울리고, consequently와 as a result는 실제로 일어난 결과(그 결과)에 잘 어울립니다. thus는 매우 격식 있는 글에서 씁니다. 구어에서는 대부분 so를 씁니다: 'It was raining, so we stayed in.' so는 접속사라서 쉼표 뒤에 바로 절을 이을 수 있지만, therefore는 접속사가 아니므로 'It was raining, therefore we stayed in.'은 격식 있는 글에서 틀린 것으로 봅니다. 마침표나 세미콜론으로 나누어야 합니다.",
      },
      {
        heading: "구두점과 위치",
        body:
          "대부분의 연결 부사는 문장 앞에서 쉼표와 함께 씁니다: 'However, …', 'Therefore, …', 'As a result, …'. 두 문장을 하나로 묶고 싶다면 세미콜론(;)을 쓰고 연결어 뒤에 쉼표를 찍습니다: 'The tickets sold out quickly; consequently, many fans were disappointed.' 문장 중간에 넣을 때는 쉼표 두 개로 감싸거나(The plan, therefore, was cancelled.) 동사 앞에 둡니다(We therefore decided to wait.). 한국어 화자는 연결어를 문장 앞에만 두는 경향이 있는데, 위치를 바꿔 주면 글이 더 세련되어 보입니다. 단, 한 문단에 같은 연결어를 두 번 이상 쓰지 않도록 주의하세요.",
      },
      {
        heading: "격식의 정도와 과용 피하기",
        body:
          "연결어도 격식의 정도가 다릅니다. 친구와의 대화에서 'Moreover, the pizza was cold.'라고 하면 어색하게 들리고, 에세이에서 'Plus, the government should act.'라고 쓰면 너무 가볍게 들립니다. 대화: also, plus, what's more, so, that's why. 에세이: in addition, furthermore, moreover, therefore, consequently, as a result. 또한 모든 문장에 연결어를 넣을 필요는 없습니다. 영어 원어민의 좋은 글은 대명사(this, these), 반복되는 핵심어, 그리고 꼭 필요한 곳의 연결어로 흐름을 만듭니다. 한 문단에 연결어 두세 개 정도가 적당합니다.",
      },
    ],
    examples: [
      { en: "The course is cheap. Furthermore, it's taught by experts.", ko: "그 강좌는 저렴하다. 게다가 전문가들이 가르친다.", note: "furthermore = 정보 추가" },
      { en: "Cycling is good for your health. Moreover, it doesn't pollute the air.", ko: "자전거 타기는 건강에 좋다. 게다가 공기를 오염시키지도 않는다.", note: "moreover = 더 강한 근거" },
      { en: "In addition to the salary, the job offers free training.", ko: "급여 외에도 그 직장은 무료 교육을 제공한다.", note: "in addition to + 명사" },
      { en: "The factory closed. As a result, hundreds of people lost their jobs.", ko: "공장이 문을 닫았다. 그 결과 수백 명이 일자리를 잃었다.", note: "as a result = 실제 결과" },
      { en: "He has no experience; therefore, he is not suitable for the role.", ko: "그는 경험이 없다. 따라서 그 역할에 적합하지 않다.", note: "세미콜론 + therefore" },
      { en: "The flight was cancelled, and we consequently missed the wedding.", ko: "비행기가 취소되었고, 그 결과 우리는 결혼식을 놓쳤다.", note: "문장 중간의 consequently" },
    ],
    mistakes: [
      { wrong: "It was raining, therefore we stayed at home.", right: "It was raining. Therefore, we stayed at home. / It was raining, so we stayed at home.", why: "therefore는 접속사가 아니므로 쉼표만으로 두 절을 이을 수 없습니다." },
      { wrong: "The rent is high. Moreover, the flat is very beautiful.", right: "The rent is high. However, the flat is very beautiful.", why: "moreover는 같은 방향의 정보를 더할 때만 씁니다. 반대 내용은 however." },
      { wrong: "As a result the storm, the roads were closed.", right: "As a result of the storm, the roads were closed.", why: "명사 앞에는 as a result of." },
      { wrong: "In addition to save money, it saves time.", right: "In addition to saving money, it saves time.", why: "in addition to의 to는 전치사이므로 뒤에 -ing가 옵니다." },
    ],
    comparison: {
      title: "구어 vs 격식",
      headers: ["구어 (말하기)", "격식 (에세이·보고서)"],
      rows: [
        { a: "also, plus, what's more", b: "in addition, furthermore, moreover" },
        { a: "so, that's why", b: "therefore, consequently, as a result, thus" },
        { a: "but, though", b: "however, nevertheless" },
        { a: "because of that", b: "as a result of this / for this reason" },
      ],
      summary: "추가는 in addition / furthermore / moreover, 결과는 therefore / consequently / as a result. 대부분 문장 앞 + 쉼표.",
    },
  },
  {
    id: "future-continuous-predictions",
    level: "B2",
    title: "Future continuous for predictions",
    titleKo: "미래진행형 심화 (예측·추세·추측의 will be -ing)",
    concept:
      "B1에서 미래진행형(will be + -ing)을 '미래의 특정 시점에 진행 중인 동작'으로 배웠습니다. B2에서는 이 형태를 더 넓게 씁니다. 첫째, 미래 사회의 추세와 장기적인 변화를 예측할 때 씁니다: 'In twenty years, most people will be driving electric cars.' 이때 will drive보다 will be driving이 '그때가 되면 그런 생활이 일상적으로 이어지고 있을 것'이라는 느낌을 줍니다. 둘째, 지금 이 순간 다른 사람이 하고 있을 일을 추측할 때 씁니다: 'Don't call him now. He'll be having dinner.'(지금 저녁 먹고 있을 거야) 셋째, 계획하지 않았지만 일상적인 흐름에 따라 자연스럽게 일어날 일을 말할 때 씁니다: 'I'll be seeing Mina at work tomorrow, so I can give it to her.' 넷째, still과 함께 '그때도 여전히 ~하고 있을 것'을 말합니다. 미래를 주제로 한 에세이, 발표, 예측 보고서에서 아주 자주 쓰이는 형태입니다.",
    structure: {
      formulas: [
        "주어 + will be + -ing (미래의 진행·추세)",
        "주어 + will still be + -ing (여전히 ~하고 있을 것)",
        "주어 + will / must be + -ing (지금 하고 있을 것이라는 추측)",
        "주어 + may / might / could be + -ing (가능성 있는 미래)",
      ],
      parts: [
        { label: "this time next year / in 20 years", ko: "미래의 특정 시점" },
        { label: "will be -ing", ko: "그때 진행 중·일상화된 상태" },
        { label: "will still be -ing", ko: "그때에도 계속되고 있을 것" },
        { label: "he'll be -ing (now)", ko: "현재에 대한 추측" },
      ],
      wordOrder: "부사는 will과 be 사이에 둡니다: we will probably be living / we will still be using / we won't even be driving. probably는 부정문에서 won't 앞에: we probably won't be using cash.",
    },
    explanation: [
      {
        heading: "추세와 장기 예측",
        body:
          "미래 사회를 예측할 때 will + 동사원형은 한 번의 사건이나 단순한 사실을, will be + -ing는 그 시점에 계속되고 있는 생활 방식이나 추세를 말합니다. 'By 2050, more people will be living in cities than ever before.' 'In ten years, we'll probably be paying for everything with our phones.' 이렇게 말하면 듣는 사람은 그 시점의 모습을 하나의 장면처럼 상상하게 됩니다. 확신의 정도는 부사와 조동사로 조절합니다: will definitely be, will probably be, may well be, might be, probably won't be. 예측 보고서나 에세이에서는 확신이 없는 내용을 단정하지 않도록 이런 표현을 함께 쓰는 것이 중요합니다.",
      },
      {
        heading: "현재에 대한 추측",
        body:
          "미래진행형은 '지금 이 순간 다른 사람이 하고 있을 일'을 추측할 때도 씁니다. 형태는 미래지만 뜻은 현재입니다. 'It's 7 o'clock. Dad will be cooking dinner now.'(지금쯤 아빠가 저녁을 하고 계실 거야) 'Don't phone Jisoo – she'll be sleeping. It's 3 a.m. in London.' 이 용법은 must be -ing와 비슷하지만, will be -ing는 상대방의 일정이나 습관을 알고 있어서 꽤 확신할 때 자연스럽습니다. 한국어의 '~하고 있을 거야'에 정확히 해당하므로, '지금쯤'이라는 말과 함께 쓰는 연습을 하면 금방 익숙해집니다.",
      },
      {
        heading: "자연스러운 흐름 vs 의지",
        body:
          "'I'll see Mina tomorrow.'는 '내가 만나겠다'는 의지나 결정처럼 들릴 수 있습니다. 반면 'I'll be seeing Mina tomorrow.'는 '어차피 내일 만나게 될 것(같은 회사에 다니니까)'이라는 뜻으로, 특별한 결정 없이 자연스럽게 일어날 일을 말합니다. 그래서 상대에게 부탁을 들어줄 때 부담 없이 쓸 수 있습니다: 'I'll be passing the post office anyway, so I can post it for you.' 공항이나 기내 안내 방송에서도 같은 이유로 자주 들립니다: 'We'll be landing in about twenty minutes.' 정해진 흐름에 따라 일어날 일이라는 느낌을 주기 때문입니다.",
      },
      {
        heading: "will still be -ing와 미래완료와의 비교",
        body:
          "still을 넣으면 '그때에도 여전히 진행 중일 것'을 강조합니다: 'In 2040, I'll still be paying off my mortgage.' 'Will people still be reading paper books in fifty years?' 이것은 같은 단원에서 배울 미래완료(will have + p.p.)와 대조됩니다. 미래완료는 그 시점까지 '이미 끝났을 것'을 말합니다: 'By 2040, I'll have paid off my mortgage.'(2040년쯤이면 다 갚았을 것이다) 두 문장의 차이는 동작이 그 시점에 계속되는가, 이미 끝났는가입니다. 예측 보고서를 쓸 때는 두 형태를 섞어 쓰면 훨씬 풍부한 그림을 보여 줄 수 있습니다.",
      },
    ],
    examples: [
      { en: "In twenty years, most people will be working from home at least part of the week.", ko: "20년 후에는 대부분의 사람들이 적어도 일주일의 일부는 재택근무를 하고 있을 것이다.", note: "장기 추세" },
      { en: "We probably won't be using cash at all by then.", ko: "그때쯤이면 우리는 아마 현금을 전혀 쓰지 않고 있을 것이다.", note: "probably won't be -ing" },
      { en: "Don't call her now – she'll be putting the kids to bed.", ko: "지금 전화하지 마. 애들 재우고 있을 거야.", note: "현재에 대한 추측" },
      { en: "I'll be passing the bank anyway, so I can pay it in for you.", ko: "어차피 은행 앞을 지나갈 거니까 내가 대신 입금해 줄게.", note: "자연스러운 흐름" },
      { en: "Will people still be watching TV in 2050?", ko: "2050년에도 사람들이 여전히 TV를 보고 있을까?", note: "still" },
      { en: "Ladies and gentlemen, we'll be landing in about twenty minutes.", ko: "승객 여러분, 약 20분 후에 착륙하겠습니다.", note: "정해진 흐름 (안내 방송)" },
    ],
    mistakes: [
      { wrong: "In the future, people will living on Mars.", right: "In the future, people will be living on Mars.", why: "미래진행형은 will + be + -ing. be를 빠뜨리지 마세요." },
      { wrong: "We will be probably using robots.", right: "We will probably be using robots.", why: "probably는 will과 be 사이에 둡니다." },
      { wrong: "Don't call him. He is sleeping, I guess, now maybe.", right: "Don't call him – he'll be sleeping now.", why: "현재에 대한 확신 있는 추측은 will be -ing로 간단히." },
      { wrong: "By 2040, I'll be finishing paying my loan.", right: "By 2040, I'll have paid off my loan.", why: "그 시점까지 '이미 끝난' 일은 미래완료로 씁니다." },
    ],
    comparison: {
      title: "will do vs will be doing",
      headers: ["will + 원형", "will be + -ing"],
      rows: [
        { a: "한 번의 사건·결정: I'll call you tonight.", b: "그 시점 진행 중: I'll be driving at 8, so text me." },
        { a: "의지: I'll see him tomorrow (and tell him).", b: "자연스러운 흐름: I'll be seeing him tomorrow anyway." },
        { a: "단순 예측: Robots will replace some jobs.", b: "일상화된 모습: Robots will be doing many jobs." },
        { a: "미래의 사실", b: "현재 추측: He'll be having lunch now." },
      ],
      summary: "그 시점의 '장면'이나 계속되는 상태, 또는 '지금쯤 ~하고 있을 것'에는 will be -ing.",
    },
  },
  {
    id: "future-perfect",
    level: "B2",
    title: "Future perfect",
    titleKo: "미래완료 (will have + p.p., will have been -ing)",
    concept:
      "미래완료(will have + 과거분사)는 미래의 어느 시점을 기준으로, 그때까지 이미 끝나 있을 일을 말합니다. 'By 2030, the new airport will have opened.'(2030년쯤이면 새 공항이 이미 문을 열었을 것이다) 핵심은 기준 시점입니다. 그래서 미래완료는 거의 항상 by + 시점(by Friday, by the end of the year, by 2050) 또는 by the time + 현재시제 절과 함께 쓰입니다. 미래완료진행형(will have been + -ing)은 그 시점까지 어떤 일이 얼마나 오래 계속되어 왔을지를 강조합니다: 'Next June, I'll have been working here for ten years.' 현재완료가 '지금까지'를 기준으로 한다면, 미래완료는 '미래의 그때까지'를 기준으로 합니다. 목표, 마감, 장기 계획, 미래 예측을 말할 때 B2 수준에서 꼭 필요한 시제입니다.",
    structure: {
      formulas: [
        "주어 + will have + p.p. + by + 시점",
        "By the time + 주어 + 현재시제, 주어 + will have + p.p.",
        "주어 + will have been + -ing + for + 기간 (+ by / next …)",
        "부정: 주어 + won't have + p.p. / 의문: Will + 주어 + have + p.p.?",
      ],
      parts: [
        { label: "by + 시점", ko: "~까지는 (그 이전에 끝남)" },
        { label: "by the time + 현재시제", ko: "~할 때쯤이면 (will 쓰지 않음)" },
        { label: "will have + p.p.", ko: "~했을 것이다 (완료)" },
        { label: "will have been -ing", ko: "~해 오고 있을 것이다 (기간 강조)" },
      ],
      wordOrder: "by the time 절에는 will을 쓰지 않습니다: By the time you arrive ✓ (By the time you will arrive ✗). 부사는 will과 have 사이: will probably have finished, will already have left.",
    },
    explanation: [
      {
        heading: "by + 시점: 그때까지 끝나 있을 일",
        body:
          "'I'll finish the report on Friday.'는 금요일에 끝낸다는 뜻이지만, 'I'll have finished the report by Friday.'는 금요일 또는 그 전에 이미 끝나 있을 것이라는 뜻입니다. by는 '~까지(는)'로 마감을 나타내고, until은 '~까지 계속'을 나타내므로 미래완료와는 by를 씁니다. 'By the end of this year, I'll have saved enough money for a car.' 'Scientists say that by 2050, many glaciers will have disappeared.' 이처럼 목표, 마감, 장기적인 예측에서 미래완료가 자주 쓰입니다. 부정형 won't have + p.p.는 '그때까지 아직 끝나지 않았을 것'이라는 뜻입니다: 'I won't have finished by six.'",
      },
      {
        heading: "by the time + 현재시제",
        body:
          "'~할 때쯤이면'이라고 말할 때 by the time을 씁니다. 시간 부사절이므로 미래의 일이라도 현재시제를 씁니다. 'By the time you get home, I'll have cooked dinner.'(네가 집에 올 때쯤이면 저녁을 다 해 놓았을 거야) 'By the time the film starts, we'll have missed the trailers.' 한국어 화자가 가장 자주 하는 실수는 by the time 뒤에 will을 넣는 것입니다. 'By the time you will arrive' ✗ when, before, after, until, as soon as와 마찬가지로 시간 접속사 뒤에서는 현재시제가 미래를 대신한다는 규칙을 기억하세요.",
      },
      {
        heading: "미래완료진행형: 기간 강조",
        body:
          "미래완료진행형(will have been + -ing)은 미래의 어느 시점까지 어떤 일이 얼마나 오래 계속되어 왔을지를 말합니다. 'In September, we'll have been living in this flat for five years.' 'By the time the plane lands, we'll have been travelling for almost 24 hours.' 기간을 나타내는 for + 기간과 함께 쓰는 것이 보통이며, 피곤함이나 지루함처럼 그 기간의 결과를 강조할 때 자주 쓰입니다. 단, know, own, believe 같은 상태 동사는 진행형으로 쓰지 않으므로 미래완료를 씁니다: 'Next year, I'll have known her for twenty years.'",
      },
      {
        heading: "미래완료로 하는 추측",
        body:
          "미래완료는 과거에 이미 일어났을 것이라는 추측에도 쓰입니다. 'It's eight o'clock. The guests will have arrived by now.'(손님들이 이제쯤 도착했을 거야) 'Don't worry, she'll have seen your message.' 이것은 미래진행형의 '지금쯤 ~하고 있을 거야'와 짝을 이룹니다. will be -ing는 지금 진행 중인 일에 대한 추측, will have + p.p.는 이미 끝났을 일에 대한 추측입니다. 또 must have + p.p.(~했음이 틀림없다)와 비슷하지만, will have + p.p.는 일정이나 습관을 근거로 한 자신감 있는 추측이라는 느낌이 강합니다.",
      },
    ],
    examples: [
      { en: "By 2030, the new metro line will have opened.", ko: "2030년까지는 새 지하철 노선이 개통되었을 것이다.", note: "by + 시점" },
      { en: "By the time you get here, we'll have finished eating.", ko: "네가 여기 도착할 때쯤이면 우리는 식사를 다 마쳤을 거야.", note: "by the time + 현재시제" },
      { en: "I won't have finished the report by Friday.", ko: "금요일까지 보고서를 다 끝내지 못할 거야.", note: "부정형" },
      { en: "Next month, I'll have been working here for ten years.", ko: "다음 달이면 여기서 일한 지 10년이 된다.", note: "미래완료진행형" },
      { en: "By the end of the course, you will have learned over 2,000 words.", ko: "과정이 끝날 때쯤이면 2,000개가 넘는 단어를 배웠을 것이다.", note: "목표" },
      { en: "It's nine o'clock – the shops will have closed by now.", ko: "9시야. 지금쯤이면 가게들이 문을 닫았을 거야.", note: "과거에 대한 추측" },
    ],
    mistakes: [
      { wrong: "By the time you will arrive, I'll have left.", right: "By the time you arrive, I'll have left.", why: "시간 부사절(by the time)에서는 미래 대신 현재시제를 씁니다." },
      { wrong: "I'll have finished it until Friday.", right: "I'll have finished it by Friday.", why: "마감(~까지는)은 by. until은 계속을 나타냅니다." },
      { wrong: "By next year, I will finish my degree.", right: "By next year, I will have finished my degree.", why: "by + 시점으로 '그때까지 끝나 있을 것'을 말할 때는 미래완료." },
      { wrong: "In June, I'll have been knowing him for ten years.", right: "In June, I'll have known him for ten years.", why: "know는 상태 동사라서 진행형으로 쓰지 않습니다." },
    ],
    comparison: {
      title: "미래진행형 vs 미래완료",
      headers: ["will be + -ing", "will have + p.p."],
      rows: [
        { a: "그 시점에 진행 중", b: "그 시점까지 이미 끝남" },
        { a: "At 9 p.m., I'll be watching the match.", b: "By 9 p.m., the match will have finished." },
        { a: "In 2040, I'll still be paying my mortgage.", b: "By 2040, I'll have paid off my mortgage." },
        { a: "지금 추측: He'll be working now.", b: "지금 추측: He'll have left by now." },
      ],
      summary: "그때 '하는 중'이면 will be -ing, 그때까지 '다 한 상태'면 will have + p.p. (by와 함께).",
    },
  },
  {
    id: "be-about-to-due-to",
    level: "B2",
    title: "be about to, be due to",
    titleKo: "가까운 미래와 예정 (be about to, be due to, be on the point of, be to)",
    concept:
      "will과 be going to 외에도 영어에는 미래를 더 정확하게 표현하는 구조가 있습니다. be about to + 동사원형은 '막 ~하려는 참이다'라는 뜻으로, 바로 몇 초나 몇 분 뒤에 일어날 일을 말합니다: 'Hurry up – the train is about to leave!' be due to + 동사원형은 '~할 예정이다'라는 뜻으로, 시간표나 일정으로 정해진 일을 말합니다: 'The new museum is due to open next spring.' be on the point of / on the verge of + -ing는 '막 ~하기 직전이다'로 about to보다 극적이고 격식 있는 느낌입니다. 마지막으로 be to + 동사원형은 공식적인 계획이나 지시를 나타내며 뉴스 헤드라인과 공지문에서 자주 보입니다: 'The president is to visit Japan next week.' 이 표현들을 알면 뉴스, 공지, 일정 안내를 정확하게 이해하고, 자신의 말과 글도 더 정밀하게 만들 수 있습니다.",
    structure: {
      formulas: [
        "주어 + be about to + 동사원형 (막 ~하려는 참)",
        "주어 + be due to + 동사원형 / be due + 시간 (예정)",
        "주어 + be on the point of / on the verge of + -ing (직전)",
        "주어 + be to + 동사원형 (공식 계획, 뉴스)",
      ],
      parts: [
        { label: "be about to", ko: "아주 가까운 미래 (시간 표현과 함께 쓰지 않음)" },
        { label: "be due to / be due at", ko: "일정·시간표상 예정" },
        { label: "on the point of / verge of", ko: "~하기 직전 (극적인 순간)" },
        { label: "be to", ko: "공식 발표된 계획 (격식)" },
      ],
      wordOrder: "과거형으로 쓰면 '~하려던 참이었는데(실제로는 일어나지 않음)'의 뜻이 됩니다: I was about to call you when you rang. / The plane was due to land at 6, but it was delayed.",
    },
    explanation: [
      {
        heading: "be about to: 막 ~하려는 참",
        body:
          "be about to는 아주 가까운 미래, 보통 몇 초나 몇 분 안에 일어날 일을 말합니다. 'Quick, turn on the TV – the match is about to start!' 'I'm about to go into a meeting. Can I call you back?' 이미 아주 가깝다는 뜻을 담고 있으므로 soon이나 tomorrow 같은 시간 표현과 함께 쓰지 않습니다: 'The shop is about to close tomorrow.' ✗ just를 넣으면 더 임박한 느낌이 됩니다: 'I was just about to say the same thing!' 과거형 was about to는 '막 ~하려던 참이었다'는 뜻으로, 그 순간 다른 일이 끼어들었을 때 자주 씁니다: 'I was about to leave when it started to rain.'",
      },
      {
        heading: "be due to: 일정상 예정",
        body:
          "be due to + 동사원형은 시간표, 계약, 공식 일정 등으로 정해진 일을 말합니다. 'The train is due to arrive at 10:45.' 'The report is due to be published next month.' 동사 없이 be due + 시간 표현만 쓸 수도 있습니다: 'The next bus is due in five minutes.' 'My essay is due on Friday.'(에세이 마감이 금요일이다) 'The baby is due in March.'(출산 예정일이 3월이다) 앞 단원에서 배운 due to + 명사(~때문에)와는 전혀 다른 용법이므로 문맥으로 구별합니다: 'The delay was due to snow.'(원인) vs 'The flight is due to land at six.'(예정)",
      },
      {
        heading: "be on the point of / on the verge of + -ing",
        body:
          "이 표현들은 '막 ~하기 직전'이라는 뜻으로, be about to보다 극적이고 격식 있는 느낌을 줍니다. 뒤에는 동명사(-ing)나 명사가 옵니다: 'She was on the point of giving up when she finally got a job offer.' 'The company is on the verge of collapse.' 'Scientists are on the verge of a breakthrough.' 특히 on the verge of는 tears(눈물), collapse(붕괴), extinction(멸종), success(성공) 같은 명사와 잘 어울립니다: 'Many species are on the verge of extinction.' to + 동사원형을 쓰지 않는다는 점에 주의하세요: 'on the point of to leave' ✗.",
      },
      {
        heading: "be to: 공식 계획과 뉴스",
        body:
          "be to + 동사원형은 공식적으로 발표된 계획이나 결정을 말하며, 뉴스와 공지문에서 자주 보입니다. 'The Prime Minister is to visit Seoul next week.' 'Two hundred jobs are to be cut.' 헤드라인에서는 be동사를 생략하고 to만 쓰기도 합니다: 'PRESIDENT TO VISIT JAPAN'. 또 규칙이나 지시를 나타낼 때도 씁니다: 'All students are to wear their ID cards.'(모든 학생은 학생증을 착용해야 한다) 'You are not to leave this room.' 일상 대화에서는 거의 쓰지 않으므로, 읽기와 듣기에서 의미를 정확히 이해하는 것이 우선입니다.",
      },
    ],
    examples: [
      { en: "Hurry up! The film is about to start.", ko: "서둘러! 영화가 곧 시작해.", note: "be about to" },
      { en: "I was just about to call you when you rang.", ko: "막 너한테 전화하려던 참인데 네가 전화했어.", note: "was about to" },
      { en: "The new stadium is due to open next spring.", ko: "새 경기장은 내년 봄에 개장할 예정이다.", note: "be due to" },
      { en: "The next train is due in ten minutes.", ko: "다음 기차는 10분 후에 도착 예정이다.", note: "be due + 시간" },
      { en: "Many species are on the verge of extinction.", ko: "많은 종이 멸종 직전에 있다.", note: "on the verge of + 명사" },
      { en: "The president is to visit three countries next month.", ko: "대통령은 다음 달 세 나라를 방문할 예정이다.", note: "be to (뉴스)" },
    ],
    mistakes: [
      { wrong: "The shop is about to close tomorrow.", right: "The shop is going to close tomorrow. / The shop is about to close.", why: "be about to는 이미 아주 가까운 미래이므로 tomorrow 같은 시간 표현과 쓰지 않습니다." },
      { wrong: "The train is due arriving at six.", right: "The train is due to arrive at six. / The train is due at six.", why: "be due to + 동사원형, 또는 be due + 시간." },
      { wrong: "She was on the point to leave.", right: "She was on the point of leaving.", why: "on the point of + -ing." },
      { wrong: "I'm about to finishing.", right: "I'm about to finish.", why: "about to의 to는 부정사이므로 동사원형." },
    ],
    comparison: {
      title: "가까운 미래 표현 비교",
      headers: ["표현", "느낌과 쓰임"],
      rows: [
        { a: "be about to + 원형", b: "몇 초·몇 분 뒤, 일상 대화" },
        { a: "be due to + 원형 / be due at", b: "시간표·마감·공식 일정" },
        { a: "be on the point / verge of + -ing", b: "극적인 직전 상황, 격식" },
        { a: "be to + 원형", b: "공식 계획·지시, 뉴스" },
      ],
      summary: "곧 = about to, 일정 = due to, 직전 = on the verge of, 공식 발표 = be to.",
    },
  },
  {
    id: "concession-adverbs",
    level: "B2",
    title: "Concession: admittedly, granted",
    titleKo: "양보 표현 (admittedly, granted, it's true that … but)",
    concept:
      "토론에서 좋은 화자는 상대의 의견을 무조건 부정하지 않습니다. 먼저 상대 주장의 옳은 부분을 인정하고(양보), 그 다음에 자신의 주장으로 돌아옵니다. 이것을 영어로 concession(양보)이라고 합니다. 'Admittedly, exams are stressful. However, they are the fairest way to compare students.'(물론 시험은 스트레스를 준다. 하지만 학생들을 비교하는 가장 공정한 방법이다) 대표적인 양보 표현은 admittedly, granted (that), it's true that, of course, I accept that, while I agree that, there's no doubt that 등이며, 그 뒤에는 거의 항상 but, however, nevertheless, even so 같은 반전 표현이 따라옵니다. 이 '인정 + 반전' 구조를 쓰면 공정하고 설득력 있는 사람처럼 들리고, 상대의 반론을 미리 막을 수 있습니다. B2 말하기와 쓰기 시험의 토론, 에세이 과제에서 높은 점수를 받는 핵심 전략입니다.",
    structure: {
      formulas: [
        "Admittedly, + 인정. However / But + 주장.",
        "Granted, + 인정, but + 주장. / Granted that + 절, …",
        "It's true that + 절, but + 주장.",
        "While I accept / agree that + 절, I still think + 주장.",
      ],
      parts: [
        { label: "Admittedly", ko: "물론, 인정하건대 (격식)" },
        { label: "Granted (that)", ko: "그건 그렇다 치고, 인정하지만" },
        { label: "It's true that … but", ko: "~인 것은 사실이지만" },
        { label: "Even so / That said", ko: "그렇다 하더라도 (반전)" },
      ],
      wordOrder: "양보 표현은 보통 문장 앞에 오고 쉼표를 찍습니다: Admittedly, … / Granted, … 양보 부분이 끝나면 반드시 반전(but / however / even so)으로 자신의 주장을 이어야 합니다. 반전이 없으면 상대 의견에 완전히 동의한 것처럼 들립니다.",
    },
    explanation: [
      {
        heading: "admittedly: 상대의 옳은 점 인정",
        body:
          "admittedly는 '물론, 인정하건대'라는 뜻으로, 자신의 주장에 불리한 사실을 솔직하게 인정할 때 씁니다. 'Admittedly, the new system is more expensive. However, it will save money in the long term.' 이렇게 말하면 듣는 사람은 화자가 반대 측의 논리를 이해하고 있다고 느끼므로, 그 뒤의 주장을 더 신뢰하게 됩니다. admittedly는 문장 중간에도 올 수 있습니다: 'The plan is, admittedly, a little risky, but it's our best option.' 이 단어는 말하기보다 글과 격식 있는 토론에서 더 자주 쓰이며, 발음은 [어드미티들리], 강세는 둘째 음절 MIT에 둡니다.",
      },
      {
        heading: "granted: 그건 인정하지만",
        body:
          "granted는 상대가 방금 한 말을 인정할 때 대화와 토론에서 자주 씁니다. 'Granted, he's very experienced, but he doesn't listen to anyone.' granted that + 절로 쓸 수도 있습니다: 'Granted that the tickets are expensive, the experience is still worth it.' 상대의 말에 짧게 반응할 때는 'Granted. But …' 또는 'OK, I'll grant you that, but …'(그건 인정할게, 하지만)이라고 합니다. take something for granted(~을 당연하게 여기다)와는 다른 용법이므로 혼동하지 마세요. 토론에서 granted를 쓰면 상대를 존중하면서도 대화의 주도권을 되찾을 수 있습니다.",
      },
      {
        heading: "It's true that … / While I accept that …",
        body:
          "더 긴 양보 구조로는 It's true that + 절, but …과 While I accept / agree that + 절, …이 있습니다. 'It's true that social media can spread false information, but it also helps people stay informed.' 'While I accept that exams are stressful, I don't think we should abolish them.' while이 이끄는 절은 쉼표 뒤의 주절에서 자신의 주장을 말합니다. 이때 주절에 but을 또 넣으면 안 됩니다: 'While I agree, but …' ✗. 또 of course도 양보에 자주 쓰입니다: 'Of course, nobody likes paying taxes. But without them, there would be no hospitals.' 이런 구조들을 번갈아 쓰면 글이 단조롭지 않습니다.",
      },
      {
        heading: "반전 표현: however, even so, that said",
        body:
          "양보 다음에는 반드시 반전이 와야 합니다. 가장 일반적인 것은 but과 however이고, even so(그렇다 하더라도), that said / having said that(그렇긴 하지만), nevertheless(그럼에도)도 자주 씁니다. 'Admittedly, the city is expensive. Even so, I'd rather live there than in the countryside.' 'The film is too long. That said, the acting is brilliant.' 반대로 양보 없이 반전만 반복하면 공격적으로 들리고, 양보만 하고 반전이 없으면 자신의 입장이 사라집니다. '인정 한 문장 + 반전 + 근거'의 균형을 지키는 것이 B2 토론의 핵심입니다.",
      },
    ],
    examples: [
      { en: "Admittedly, exams are stressful. However, they motivate students to study.", ko: "물론 시험은 스트레스를 준다. 하지만 학생들이 공부하도록 동기를 준다.", note: "Admittedly + However" },
      { en: "Granted, the hotel was cheap, but the rooms were dirty.", ko: "호텔이 싼 건 인정하지만, 방이 더러웠다.", note: "Granted, … but" },
      { en: "It's true that cars are convenient, but they pollute the air.", ko: "자동차가 편리한 것은 사실이지만, 공기를 오염시킨다.", note: "It's true that … but" },
      { en: "While I accept that the plan is risky, I still think it's worth trying.", ko: "계획이 위험하다는 것은 인정하지만, 그래도 시도할 가치가 있다고 생각한다.", note: "While I accept that …" },
      { en: "OK, I'll grant you that. But it doesn't change my mind.", ko: "좋아요, 그건 인정할게요. 하지만 제 생각은 바뀌지 않아요.", note: "I'll grant you that" },
      { en: "The film is too long. That said, the acting is brilliant.", ko: "영화가 너무 길다. 그렇긴 하지만 연기는 훌륭하다.", note: "That said = 반전" },
    ],
    mistakes: [
      { wrong: "While I agree that it's useful, but it's too expensive.", right: "While I agree that it's useful, it's too expensive.", why: "while 절 뒤의 주절에 but을 또 쓰지 않습니다." },
      { wrong: "Admittedly, exams are stressful.", right: "Admittedly, exams are stressful. However, they are necessary.", why: "양보 뒤에 반전이 없으면 상대 의견에 동의하는 것처럼 들립니다." },
      { wrong: "Admitted, he is clever, but he is lazy.", right: "Admittedly, he is clever, but he is lazy. / Granted, he is clever, …", why: "부사는 admittedly. admitted는 과거분사입니다." },
      { wrong: "It's true what cars are useful, but …", right: "It's true that cars are useful, but …", why: "It's true that + 절." },
    ],
    comparison: {
      title: "양보 + 반전 짝 맞추기",
      headers: ["양보 (인정)", "반전 (내 주장)"],
      rows: [
        { a: "Admittedly, …", b: "However, … / But …" },
        { a: "Granted, …", b: "but … / even so, …" },
        { a: "It's true that …", b: "but … / that said, …" },
        { a: "While I accept that …,", b: "I still think … (but 없이)" },
      ],
      summary: "인정 한 번 + 반전 한 번 + 근거. 양보만 하면 입장이 사라지고, 반전만 하면 공격적으로 들립니다.",
    },
  },
  {
    id: "softening-disagreement",
    level: "B2",
    title: "Softening disagreement",
    titleKo: "반대 의견 부드럽게 말하기 (I'm not sure that …, I see your point, but …)",
    concept:
      "영어권 토론과 회의에서는 상대의 의견에 반대할 때 직접적으로 'You're wrong.'이나 'I disagree.'라고만 말하면 무례하거나 공격적으로 들릴 수 있습니다. 대신 여러 가지 완곡 장치(softener)를 써서 반대 의견을 부드럽게 전합니다. 첫째, 상대의 의견을 먼저 인정합니다: 'I see your point, but …', 'That's a fair point, but …'. 둘째, 확신을 낮추는 표현을 씁니다: 'I'm not sure that's true.', 'I'm not convinced.', 'I'm afraid I don't quite agree.' 셋째, would, might, could 같은 조동사로 말을 부드럽게 만듭니다: 'I would argue that …', 'It might be better to …'. 넷째, 부정 의문문으로 제안합니다: 'Isn't it possible that …?', 'Wouldn't it be better to …?' 이런 표현들은 상대와의 관계를 지키면서도 자신의 입장을 분명히 할 수 있게 해 주며, 회의, 토론, 이메일 등 실제 업무 상황에서 매우 중요합니다.",
    structure: {
      formulas: [
        "I see your point / That's a fair point, but + 주장",
        "I'm not sure (that) + 절 / I'm not convinced (that) + 절",
        "I'm afraid I (don't quite / can't) agree (with …)",
        "Isn't it possible that …? / Wouldn't it be better to …?",
      ],
      parts: [
        { label: "인정 표현", ko: "I see what you mean / That's a fair point" },
        { label: "확신 낮추기", ko: "I'm not sure / I'm not convinced / I doubt" },
        { label: "부드러운 조동사", ko: "would argue / might / could" },
        { label: "quite, entirely, really", ko: "I don't quite / entirely agree (완전히 동의하지는 않음)" },
      ],
      wordOrder: "quite, entirely, completely는 부정어 뒤에 놓아 반대의 강도를 낮춥니다: I don't entirely agree. (일부는 동의함) 반대로 I completely disagree는 매우 강한 반대입니다.",
    },
    explanation: [
      {
        heading: "먼저 인정하고, 그다음 반대",
        body:
          "가장 기본적인 전략은 상대의 의견을 짧게 인정한 뒤 but으로 자신의 의견을 말하는 것입니다. 'I see your point, but I think the cost is too high.' 'That's a fair point. However, we also need to think about safety.' 'I know what you mean, but …'은 대화에서, 'I take your point, but …'은 회의에서 자주 쓰입니다. 이런 표현은 실제로 상대에게 동의한다는 뜻이 아니라, 상대의 말을 들었고 존중한다는 신호입니다. 한국어의 '말씀하신 건 이해하지만'과 비슷한 기능을 하므로, 반대 의견을 말하기 전에 습관적으로 붙이는 연습을 하면 좋습니다.",
      },
      {
        heading: "확신을 낮추는 표현",
        body:
          "'You're wrong.' 대신 'I'm not sure that's right.', 'I'm not convinced that it would work.', 'I'm not so sure about that.'이라고 말하면 같은 반대 의견이 훨씬 부드럽게 들립니다. I'm afraid는 '유감스럽지만'이라는 뜻으로, 'I'm afraid I don't agree.'라고 하면 정중한 반대가 됩니다. quite나 entirely를 부정문에 넣으면 '완전히 동의하지는 않는다', 즉 부분적으로는 동의한다는 뜻이 되어 반대가 더 약해집니다: 'I don't entirely agree with you.' 'I'm not quite sure about that.' 반대로 강하게 반대하고 싶다면 'I completely disagree.' 또는 'I couldn't disagree more.'를 씁니다.",
      },
      {
        heading: "would, might, could로 부드럽게",
        body:
          "조동사의 과거형은 영어에서 말을 부드럽게 만드는 대표적인 장치입니다. 'I think we should …' 대신 'I would suggest that we …', 'It might be better to …', 'We could perhaps …'라고 하면 제안이 덜 강압적으로 들립니다. 토론에서 자신의 주장을 펼칠 때도 'I would argue that …'(~라고 주장하고 싶습니다)이 'I argue that …'보다 자연스럽습니다. 또 seem, appear, tend to를 쓰면 단정을 피할 수 있습니다: 'This approach seems to cause more problems.' 'People tend to forget that …' 이런 표현들은 특히 상사나 고객처럼 조심해야 하는 상대에게 유용합니다.",
      },
      {
        heading: "부정 의문문으로 의견 제시",
        body:
          "Isn't it …?, Wouldn't it …?, Don't you think …? 같은 부정 의문문은 상대에게 생각해 볼 기회를 주는 형태로 자신의 의견을 제시합니다. 'Isn't it possible that the data is wrong?'(데이터가 틀렸을 가능성은 없을까요?) 'Wouldn't it be better to wait until next month?' 'Don't you think it's a bit too risky?' 이 질문들은 실제로 답을 묻는다기보다, '저는 ~라고 생각합니다'라는 뜻을 부드럽게 전합니다. 다음 단원에서 배울 수사 의문문과 비슷하지만, 여기서는 상대를 설득하고 대화를 이어가는 기능이 중심입니다. 억양은 끝을 내리면 의견 제시, 올리면 진짜 질문처럼 들립니다.",
      },
    ],
    examples: [
      { en: "I see your point, but I think it's too expensive.", ko: "말씀하신 건 이해하지만, 너무 비싸다고 생각해요.", note: "인정 + 반대" },
      { en: "I'm not convinced that this plan will work.", ko: "이 계획이 효과가 있을지 확신이 서지 않네요.", note: "확신 낮추기" },
      { en: "I'm afraid I don't entirely agree with you.", ko: "죄송하지만 전적으로 동의하지는 않아요.", note: "I'm afraid + not entirely" },
      { en: "I would argue that the problem is the price, not the quality.", ko: "저는 문제가 품질이 아니라 가격이라고 주장하고 싶어요.", note: "I would argue" },
      { en: "Wouldn't it be better to ask the customers first?", ko: "먼저 고객들에게 물어보는 게 낫지 않을까요?", note: "부정 의문문 제안" },
      { en: "That's a fair point. However, we also need to consider safety.", ko: "타당한 지적이에요. 하지만 안전도 고려해야 해요.", note: "That's a fair point" },
    ],
    mistakes: [
      { wrong: "You are wrong. It won't work.", right: "I'm not sure that's right. I don't think it will work.", why: "직접적인 'You are wrong'은 공격적으로 들립니다." },
      { wrong: "I am not agree with you.", right: "I don't agree with you. / I'm afraid I disagree.", why: "agree는 동사이므로 don't agree. 'be agree' ✗." },
      { wrong: "I don't agree completely with you, I agree a little.", right: "I don't entirely agree with you.", why: "부분 동의는 not entirely / not quite로 간단히 표현합니다." },
      { wrong: "Isn't it better wait until Monday?", right: "Wouldn't it be better to wait until Monday?", why: "Wouldn't it be better + to 부정사." },
    ],
    comparison: {
      title: "직접적 vs 부드러운 반대",
      headers: ["직접적 (강함)", "부드러움 (B2 권장)"],
      rows: [
        { a: "You're wrong.", b: "I'm not sure that's quite right." },
        { a: "I disagree.", b: "I'm afraid I don't entirely agree." },
        { a: "We should wait.", b: "Wouldn't it be better to wait?" },
        { a: "That won't work.", b: "I'm not convinced that would work." },
      ],
      summary: "인정 → 확신 낮추기 → would / might → 부정 의문문. 강한 반대가 필요할 때만 I completely disagree.",
    },
  },
  {
    id: "rhetorical-questions",
    level: "B2",
    title: "Rhetorical questions",
    titleKo: "수사 의문문 (Who wouldn't …? Isn't it time …?)",
    concept:
      "수사 의문문(rhetorical question)은 대답을 기대하지 않고, 듣는 사람의 생각을 이끌거나 자신의 주장을 강조하기 위해 던지는 질문입니다. 'Who doesn't want to live in a cleaner city?'(더 깨끗한 도시에 살고 싶지 않은 사람이 누가 있을까요?)라는 질문의 답은 분명히 '아무도 없다'이므로, 결국 '모두가 원한다'는 주장을 강하게 표현한 것입니다. 연설, 토론, 광고, 칼럼, 에세이의 도입부에서 청중의 관심을 끌고 공감을 얻기 위해 자주 쓰입니다. 대표적인 형태는 Who doesn't / wouldn't …?, Why should …?, What's the point of …?, Isn't it time (that) …?, Do we really want …?, How can we …? 등입니다. 다만 너무 자주 쓰면 과장되거나 감정적으로 들리므로, 글이나 발표 한 편에 한두 번, 가장 중요한 순간에 쓰는 것이 효과적입니다.",
    structure: {
      formulas: [
        "Who doesn't / wouldn't + 동사? (= 모두가 ~한다)",
        "Why should + 주어 + 동사? (= ~할 이유가 없다)",
        "Isn't it time (that) + 주어 + 과거시제? / Isn't it time to + 원형?",
        "What's the point of + -ing? / Do we really want + 명사 / to …?",
      ],
      parts: [
        { label: "Who doesn't …?", ko: "누가 ~하지 않겠는가 (모두 그렇다)" },
        { label: "Why should …?", ko: "왜 ~해야 하는가 (그럴 필요 없다)" },
        { label: "Isn't it time …?", ko: "이제 ~할 때가 되지 않았는가" },
        { label: "What's the point of …?", ko: "~하는 게 무슨 소용인가" },
      ],
      wordOrder: "Isn't it time 뒤에 절이 오면 과거시제를 씁니다(가정의 의미): Isn't it time we changed the rules? (we change ✗가 아니라 we changed). to 부정사도 가능: Isn't it time to change the rules?",
    },
    explanation: [
      {
        heading: "주장을 강조하는 질문",
        body:
          "수사 의문문은 형태는 질문이지만 기능은 강한 주장입니다. 'Who doesn't love a holiday?' = Everyone loves a holiday. 'Why should students pay for something that should be free?' = Students shouldn't pay. 'Do we really want our children to grow up without nature?' = We don't want that. 긍정 질문은 부정의 주장을, 부정 질문은 긍정의 주장을 담는 경우가 많다는 점을 기억하세요. 이렇게 질문 형태로 말하면 듣는 사람이 스스로 답을 떠올리면서 화자의 결론에 함께 도달하게 되므로, 단순한 평서문보다 설득력이 커집니다.",
      },
      {
        heading: "Isn't it time …?과 What's the point of …?",
        body:
          "Isn't it time (that) …?은 '이제 ~해야 할 때가 되지 않았나요?'라는 뜻으로, 변화를 촉구할 때 씁니다. 뒤에 절이 오면 과거시제를 씁니다: 'Isn't it time we stopped using plastic bags?' to 부정사도 가능합니다: 'Isn't it time to rethink our exam system?' What's the point of + -ing?는 '~하는 게 무슨 소용이 있나요?'라는 뜻으로, 어떤 행동이 의미가 없다고 주장할 때 씁니다: 'What's the point of memorising facts that you can find online in seconds?' 두 표현 모두 칼럼, 연설, 토론의 결론 부분에서 특히 효과적입니다.",
      },
      {
        heading: "에세이와 발표에서의 사용",
        body:
          "에세이의 첫 문장을 수사 의문문으로 시작하면 독자의 관심을 끌 수 있습니다: 'How many hours a day do you spend looking at a screen?' 발표에서는 청중에게 질문을 던진 뒤 잠깐 멈추고, 바로 자신이 답을 제시하는 방식도 자주 씁니다: 'So, what can we do about it? The answer is simpler than you think.' 다만 학술적인 에세이에서는 수사 의문문을 너무 많이 쓰면 감정적이고 비논리적으로 보일 수 있습니다. 도입부나 결론에서 한 번 정도 쓰고, 본론에서는 근거와 예시로 주장을 뒷받침하는 것이 좋습니다.",
      },
      {
        heading: "억양과 질문 태그",
        body:
          "수사 의문문은 대답을 기대하지 않으므로 보통 문장 끝을 내립니다(↘). 'Who doesn't want to be happy? ↘' 끝을 올리면(↗) 진짜 질문처럼 들려서 상대가 대답하려고 할 수 있습니다. 비슷한 기능으로 부가 의문문(question tag)을 끝을 내려 말하면 '그렇잖아요'라는 확인과 동의 요청이 됩니다: 'It's a ridiculous idea, isn't it? ↘' 또 'Surely …'로 시작하는 문장은 '설마 ~는 아니겠죠, 분명히 ~겠죠'라는 강한 확신이나 놀라움을 나타냅니다: 'Surely nobody believes that!' 이런 장치들을 조합하면 토론에서 훨씬 생생하게 말할 수 있습니다.",
      },
    ],
    examples: [
      { en: "Who doesn't want to live in a cleaner city?", ko: "더 깨끗한 도시에 살고 싶지 않은 사람이 누가 있겠어요?", note: "= 모두가 원한다" },
      { en: "Why should young people pay for older generations' mistakes?", ko: "왜 젊은 세대가 윗세대의 실수에 대한 대가를 치러야 하나요?", note: "= 그럴 이유가 없다" },
      { en: "Isn't it time we changed the way we teach maths?", ko: "이제 수학을 가르치는 방식을 바꿀 때가 되지 않았나요?", note: "Isn't it time + 과거시제" },
      { en: "What's the point of buying a car if you never drive it?", ko: "운전도 안 하는데 차를 사는 게 무슨 소용이에요?", note: "What's the point of + -ing" },
      { en: "Do we really want our children to spend all day indoors?", ko: "우리는 정말로 아이들이 하루 종일 실내에서 지내기를 원하나요?", note: "= 원하지 않는다" },
      { en: "Surely nobody believes that story!", ko: "설마 그 이야기를 믿는 사람은 없겠죠!", note: "Surely = 강한 확신" },
    ],
    mistakes: [
      { wrong: "Isn't it time we change the rules?", right: "Isn't it time we changed the rules? / Isn't it time to change the rules?", why: "Isn't it time + 주어 뒤에는 과거시제를 씁니다." },
      { wrong: "What's the point to buy it?", right: "What's the point of buying it?", why: "What's the point of + -ing." },
      { wrong: "Who don't want to be rich?", right: "Who doesn't want to be rich?", why: "who가 주어이면 단수 취급: doesn't." },
      { wrong: "Why should we to pay more?", right: "Why should we pay more?", why: "should 뒤에는 동사원형." },
    ],
    comparison: {
      title: "질문 형태 vs 숨은 주장",
      headers: ["수사 의문문", "실제 주장"],
      rows: [
        { a: "Who doesn't like chocolate?", b: "Everyone likes chocolate." },
        { a: "Why should I apologise?", b: "I shouldn't apologise." },
        { a: "Isn't it time we acted?", b: "We should act now." },
        { a: "What's the point of arguing?", b: "Arguing is useless." },
      ],
      summary: "답이 정해진 질문으로 주장을 강조. 끝을 내려 말하고, 한 편에 한두 번만.",
    },
  },
  {
    id: "topic-sentences",
    level: "B2",
    title: "Topic sentences",
    titleKo: "주제문 쓰기 (문단의 첫 문장)",
    concept:
      "영어 에세이의 각 본론 문단은 보통 주제문(topic sentence)으로 시작합니다. 주제문은 그 문단 전체가 무엇에 관한 것인지, 그리고 글쓴이가 그 주제에 대해 어떤 입장을 갖고 있는지를 한 문장으로 알려 줍니다. 'One major advantage of public transport is that it reduces air pollution.' 이 문장을 읽으면 독자는 이 문단이 대중교통의 장점 중 '대기 오염 감소'를 다룰 것이라고 바로 예상할 수 있습니다. 좋은 주제문에는 두 부분이 있습니다. 주제(topic: public transport)와 그 주제에 대한 핵심 생각(controlling idea: reduces air pollution)입니다. 문단의 나머지 문장들은 모두 이 핵심 생각을 설명하고, 예시와 근거로 뒷받침해야 합니다. 한국어 글은 근거를 먼저 쌓고 결론을 마지막에 말하는 경우가 많지만, 영어 에세이는 결론(주장)을 먼저 말하고 근거를 뒤에 놓는 두괄식이 기본입니다. 이 차이를 이해하는 것이 B2 쓰기 시험에서 매우 중요합니다.",
    structure: {
      formulas: [
        "주제 + 핵심 생각: One major advantage of X is that …",
        "순서 표지 + 주제문: Firstly, / Another reason why … is that …",
        "대조 주제문: On the other hand, X also has serious drawbacks.",
        "주제문 → 설명 → 예시·근거 → (마무리 문장)",
      ],
      parts: [
        { label: "topic", ko: "문단의 주제 (무엇에 관해)" },
        { label: "controlling idea", ko: "주제에 대한 핵심 주장 (어떻게 생각하는지)" },
        { label: "supporting sentences", ko: "설명, 예시, 근거" },
        { label: "concluding sentence", ko: "문단 정리 또는 다음 문단 연결 (선택)" },
      ],
      wordOrder: "주제문은 너무 넓지도(Technology is important.) 너무 좁지도(Seoul has 23 subway lines.) 않아야 합니다. 한 문단에서 증명할 수 있는 하나의 주장을 담습니다.",
    },
    explanation: [
      {
        heading: "주제 + 핵심 생각",
        body:
          "좋은 주제문은 주제만 말하지 않고, 그 주제에 대한 글쓴이의 생각을 담습니다. 'This paragraph is about exercise.'나 'Exercise.'는 주제만 있고 핵심 생각이 없어서 좋은 주제문이 아닙니다. 'Regular exercise improves not only physical health but also mental well-being.'처럼 쓰면 독자는 이 문단이 운동의 신체적·정신적 효과를 다룰 것을 알 수 있습니다. 핵심 생각은 보통 형용사, 동사, 또는 '~라는 것'을 나타내는 that절에 담깁니다: 'The main problem with fast fashion is that it creates huge amounts of waste.' 이렇게 쓰면 문단의 방향이 분명해지고, 쓰는 사람도 무엇을 써야 할지 쉽게 정리할 수 있습니다.",
      },
      {
        heading: "너무 넓거나 너무 좁은 주제문",
        body:
          "'Technology has changed the world.'는 너무 넓어서 한 문단으로 증명할 수 없습니다. 반대로 'My phone has 128 GB of storage.'는 단순한 사실이라서 더 설명할 것이 없습니다. 좋은 주제문은 그 중간, 즉 한 문단(4~7문장) 안에서 설명하고 근거를 댈 수 있는 크기의 주장입니다. 'Smartphones have made it easier for small businesses to reach customers.' 이 문장은 범위가 적당하고, 소셜 미디어 광고나 온라인 결제 같은 예시로 뒷받침할 수 있습니다. 주제문을 쓴 뒤 '이 문장을 증명하려면 어떤 예시가 필요할까?'라고 스스로 물어보면 크기를 점검할 수 있습니다.",
      },
      {
        heading: "주제문과 연결어",
        body:
          "주제문은 앞 문단과의 관계도 보여 줍니다. 첫 번째 본론 문단은 'Firstly,'나 'The most obvious benefit of …'로, 두 번째는 'Another important reason …'이나 'In addition to …, '로, 반대 관점은 'On the other hand,'나 'However, critics argue that …'으로 시작할 수 있습니다. 'In addition to reducing pollution, public transport also saves people money.'처럼 앞 문단의 내용을 짧게 언급한 뒤 새 내용을 소개하면 문단 사이의 흐름이 아주 자연스러워집니다. 이것을 '연결형 주제문'이라고 부르며, B2 이상의 에세이에서 높이 평가받는 기술입니다.",
      },
      {
        heading: "뒷받침 문장과의 관계",
        body:
          "주제문 다음 문장들은 모두 주제문의 핵심 생각을 뒷받침해야 합니다. 설명(This is because …), 예시(For example, …), 근거(According to a recent survey, …), 결과(As a result, …) 순서로 쓰면 논리적인 문단이 됩니다. 주제문과 관계없는 문장이 섞이면 문단의 통일성(unity)이 깨집니다. 예를 들어 '대중교통은 오염을 줄인다'는 주제문 아래에 '버스 기사들은 친절하다'는 문장을 넣으면 안 됩니다. 문단을 다 쓴 뒤, 각 문장이 주제문을 뒷받침하는지 하나씩 확인하는 습관을 들이세요.",
      },
    ],
    examples: [
      { en: "One major advantage of public transport is that it reduces air pollution.", ko: "대중교통의 주요 장점 중 하나는 대기 오염을 줄인다는 것이다.", note: "주제 + 핵심 생각" },
      { en: "Regular exercise improves not only physical health but also mental well-being.", ko: "규칙적인 운동은 신체 건강뿐 아니라 정신 건강도 개선한다.", note: "not only … but also" },
      { en: "The main problem with fast fashion is that it creates huge amounts of waste.", ko: "패스트 패션의 주된 문제는 엄청난 양의 쓰레기를 만든다는 것이다.", note: "The main problem with X is that …" },
      { en: "Another reason why people move to cities is the wider range of jobs.", ko: "사람들이 도시로 이주하는 또 다른 이유는 더 다양한 일자리다.", note: "Another reason why …" },
      { en: "In addition to saving time, online shopping often saves money.", ko: "시간을 절약할 뿐 아니라, 온라인 쇼핑은 종종 돈도 절약해 준다.", note: "연결형 주제문" },
      { en: "On the other hand, working from home can make people feel isolated.", ko: "반면에 재택근무는 사람들을 고립감에 빠뜨릴 수 있다.", note: "반대 관점 주제문" },
    ],
    mistakes: [
      { wrong: "This paragraph is about pollution.", right: "Air pollution is one of the most serious problems facing large cities.", why: "'이 문단은 ~에 관한 것이다'가 아니라 주장을 담아야 합니다." },
      { wrong: "Technology is important.", right: "Technology has made it easier for patients to see doctors online.", why: "너무 넓은 주제문은 한 문단으로 증명할 수 없습니다." },
      { wrong: "Seoul has over 300 subway stations.", right: "Seoul's subway system makes it easy to live without a car.", why: "단순한 사실은 주제문이 아니라 뒷받침 근거입니다." },
      { wrong: "For example, many people take the bus. Public transport is good.", right: "Public transport has many benefits. For example, …", why: "영어 문단은 주장(주제문)을 먼저, 예시를 뒤에 씁니다." },
    ],
    comparison: {
      title: "약한 주제문 vs 강한 주제문",
      headers: ["약함", "강함"],
      rows: [
        { a: "I will talk about cars.", b: "Cars cause most of the noise in city centres." },
        { a: "Social media.", b: "Social media can spread false information very quickly." },
        { a: "There are many problems.", b: "The biggest problem with the plan is its cost." },
        { a: "Exercise is good and bad.", b: "Exercise is the cheapest way to reduce stress." },
      ],
      summary: "주제 + 핵심 생각 = 한 문단에서 증명할 수 있는 하나의 주장. 주장 먼저, 근거는 뒤에.",
    },
  },
  {
    id: "paragraph-cohesion",
    level: "B2",
    title: "Paragraph cohesion",
    titleKo: "문단 응집성 (this + 요약 명사, 지시어, 동의어)",
    concept:
      "응집성(cohesion)은 문장과 문장이 자연스럽게 이어져서 글이 하나로 묶여 있는 느낌을 말합니다. 연결어(however, therefore)도 응집성을 만들지만, B2 수준의 좋은 글은 연결어만으로 흐름을 만들지 않습니다. 첫째, this, these, such 같은 지시어와 요약 명사를 씁니다: 'Prices have risen by 20%. This increase has hit poorer families hardest.' 여기서 This increase는 앞 문장 전체를 한 단어로 요약합니다. 둘째, 대명사(it, they, them)로 반복을 피합니다. 셋째, 같은 단어를 반복하는 대신 동의어나 상위어를 씁니다: cars → vehicles, the government → the authorities. 넷째, 앞 문장 끝에 나온 정보(이미 아는 정보)를 다음 문장 앞에 놓고 새 정보를 뒤에 놓는 '구정보 → 신정보' 순서를 지킵니다. 이 네 가지 장치를 쓰면 연결어를 줄이고도 훨씬 매끄럽고 세련된 문단을 쓸 수 있습니다.",
    structure: {
      formulas: [
        "문장 1. This / These + 요약 명사 (problem, change, trend, approach) + 동사 …",
        "문장 1. Such + 명사 + 동사 … (그러한 ~)",
        "명사 반복 대신: 대명사(it, they) / 동의어(cars → vehicles)",
        "구정보(앞 문장의 끝) → 신정보(새 내용)",
      ],
      parts: [
        { label: "this / these + 요약 명사", ko: "앞 내용을 한 단어로 묶음" },
        { label: "such + 명사", ko: "그러한 ~ (격식)" },
        { label: "the former / the latter", ko: "전자 / 후자" },
        { label: "동의어·상위어", ko: "반복 피하기 (bus → vehicle)" },
      ],
      wordOrder: "This 혼자 쓰기보다 This + 명사가 더 분명합니다: 'This is a problem.'보다 'This rise in prices is a problem.'이 무엇을 가리키는지 정확합니다.",
    },
    explanation: [
      {
        heading: "This / These + 요약 명사",
        body:
          "앞 문장의 내용 전체를 하나의 명사로 요약해서 다음 문장의 주어로 쓰는 방법은 영어 학술 글에서 가장 흔한 응집 장치입니다. 'Many young people are leaving rural areas. This trend has led to the closure of many village schools.' 'The government raised taxes and cut spending. These measures were deeply unpopular.' 자주 쓰는 요약 명사로는 problem, issue, trend, change, increase, decrease, decision, approach, situation, development, measure, view 등이 있습니다. 요약 명사를 고르는 과정에서 앞 문장의 성격(문제인지, 변화인지, 결정인지)을 정확히 판단하게 되므로 글의 논리도 더 분명해집니다.",
      },
      {
        heading: "대명사와 지시어",
        body:
          "같은 명사를 계속 반복하면 글이 지루하고 유치하게 들립니다. 'Smartphones are useful. Smartphones help us communicate. Smartphones are also expensive.' 대신 'Smartphones are useful. They help us communicate, but they are also expensive.'라고 씁니다. 다만 대명사가 무엇을 가리키는지 분명해야 합니다. 앞에 명사가 두 개 이상 있으면 it이나 they가 어느 것을 가리키는지 헷갈릴 수 있으므로, 그럴 때는 the former(전자), the latter(후자)를 쓰거나 명사를 다시 씁니다: 'Both cars and bicycles are popular. The latter, however, cause no pollution.' 학술 글에서는 such(그러한)도 자주 씁니다: 'Such policies are rarely successful.'",
      },
      {
        heading: "동의어와 상위어",
        body:
          "핵심 단어를 반복하지 않으려면 동의어(synonym)나 더 넓은 범주의 상위어(hypernym)를 씁니다. cars → vehicles, the government → the authorities / ministers, students → learners / young people, the study → the research / the report. 'Electric cars are becoming cheaper. As a result, these vehicles are now popular with families.' 다만 전문 용어나 핵심 개념은 동의어로 바꾸면 의미가 흐려질 수 있으므로 일관되게 유지하는 것이 좋습니다. 예를 들어 'climate change'를 문단마다 'weather problems'로 바꾸면 정확성이 떨어집니다. 의미가 정확히 같은 경우에만 바꾸세요.",
      },
      {
        heading: "구정보 → 신정보",
        body:
          "영어 문장은 보통 독자가 이미 알고 있는 정보(구정보)로 시작해서 새로운 정보(신정보)로 끝납니다. 그리고 한 문장의 신정보가 다음 문장의 구정보가 되어 이어집니다. 'Many cities now have bike-sharing schemes. These schemes allow people to rent a bicycle for a few minutes using an app. The app also shows where the nearest bikes are.' 각 문장의 끝(schemes, an app)이 다음 문장의 시작(These schemes, The app)으로 연결되어 사슬처럼 이어집니다. 이 원리를 의식하면 수동태가 왜 필요한지도 이해됩니다: 구정보를 주어 자리에 놓기 위해 수동태를 쓰는 경우가 많기 때문입니다.",
      },
    ],
    examples: [
      { en: "House prices rose by 15% last year. This increase has made it harder for young people to buy a home.", ko: "작년에 집값이 15% 올랐다. 이 상승으로 젊은이들이 집을 사기가 더 어려워졌다.", note: "This + 요약 명사" },
      { en: "Many factories have moved abroad. This trend has hit small towns hardest.", ko: "많은 공장이 해외로 이전했다. 이 추세는 작은 도시들에 가장 큰 타격을 주었다.", note: "This trend" },
      { en: "The council closed two libraries and a swimming pool. These decisions angered local residents.", ko: "의회는 도서관 두 곳과 수영장 하나를 폐쇄했다. 이 결정들은 주민들을 화나게 했다.", note: "These decisions" },
      { en: "Both trains and planes are fast. The former, however, produce far less carbon dioxide.", ko: "기차와 비행기 모두 빠르다. 그러나 전자는 이산화탄소를 훨씬 적게 배출한다.", note: "the former" },
      { en: "Electric cars are getting cheaper. As a result, these vehicles are becoming popular with families.", ko: "전기차가 저렴해지고 있다. 그 결과 이 차량들은 가족들 사이에서 인기를 얻고 있다.", note: "동의어 vehicles" },
      { en: "Such measures are unlikely to solve the problem.", ko: "그러한 조치들로는 문제를 해결하기 어려울 것이다.", note: "Such + 명사" },
    ],
    mistakes: [
      { wrong: "Prices have risen. This is affecting families. This is a problem. This must stop.", right: "Prices have risen. This increase is affecting families and needs to be addressed.", why: "This만 반복하면 무엇을 가리키는지 흐려집니다. This + 명사로 분명히 하세요." },
      { wrong: "Students need sleep. Students who don't sleep get worse marks. Students should go to bed early.", right: "Students need sleep. Those who don't sleep enough get worse marks, so they should go to bed earlier.", why: "같은 명사 반복 대신 대명사·지시어를 씁니다." },
      { wrong: "These problem is serious.", right: "This problem is serious. / These problems are serious.", why: "this + 단수, these + 복수." },
      { wrong: "Cars and bikes are popular. It is cheaper.", right: "Cars and bikes are popular. The latter are cheaper.", why: "명사가 두 개면 it이 무엇을 가리키는지 불분명합니다." },
    ],
    comparison: {
      title: "응집 장치 정리",
      headers: ["장치", "예"],
      rows: [
        { a: "This / These + 요약 명사", b: "This change / These measures / This trend" },
        { a: "대명사·지시어", b: "it, they, the former, the latter, such" },
        { a: "동의어·상위어", b: "cars → vehicles, study → research" },
        { a: "구정보 → 신정보", b: "… bike-sharing schemes. These schemes …" },
      ],
      summary: "연결어만 늘리지 말고, This + 명사와 대명사, 동의어로 문장을 사슬처럼 잇습니다.",
    },
  },
  {
    id: "intros-conclusions",
    level: "B2",
    title: "Introductions and conclusions",
    titleKo: "서론과 결론 쓰기 (hook, thesis statement, 요약)",
    concept:
      "영어 에세이의 서론과 결론에는 정해진 기능이 있습니다. 서론은 보통 세 단계로 구성됩니다. 첫째, 독자의 관심을 끄는 문장(hook)으로 시작합니다. 흥미로운 사실, 질문, 짧은 상황 묘사가 좋습니다. 둘째, 주제에 대한 배경(background)을 한두 문장으로 설명합니다. 셋째, 에세이 전체의 주장을 한 문장으로 밝히는 논지문(thesis statement)으로 마무리합니다: 'This essay will argue that cities should ban cars from their centres.' 결론도 세 단계입니다. 논지를 다른 말로 다시 말하고(restate), 본론의 핵심 근거를 간단히 요약하고(summarise), 마지막으로 독자가 생각해 볼 만한 한 문장(제안, 예측, 질문)으로 끝냅니다. 결론에는 새로운 근거나 예시를 넣지 않는 것이 원칙입니다. 이 구조를 지키면 채점자가 글의 논리를 쉽게 따라갈 수 있어 B2 쓰기 시험에서 안정적으로 점수를 받을 수 있습니다.",
    structure: {
      formulas: [
        "서론: hook → background → thesis statement",
        "Thesis: This essay will argue / examine / discuss …",
        "결론: In conclusion, + 논지 재진술 → 핵심 근거 요약 → 마지막 생각",
        "마지막 생각: If …, … / It is time … / Only then will …",
      ],
      parts: [
        { label: "hook", ko: "관심을 끄는 첫 문장 (사실, 질문, 장면)" },
        { label: "background", ko: "주제의 배경, 왜 중요한지" },
        { label: "thesis statement", ko: "에세이 전체의 주장 (서론 마지막 문장)" },
        { label: "final thought", ko: "제안, 예측, 질문으로 마무리" },
      ],
      wordOrder: "논지문은 서론의 마지막 문장에 둡니다. 결론의 첫 문장은 논지를 같은 단어가 아니라 다른 표현으로 다시 말합니다(paraphrase).",
    },
    explanation: [
      {
        heading: "hook: 첫 문장",
        body:
          "서론의 첫 문장은 독자가 계속 읽고 싶게 만들어야 합니다. 'In today's world, technology is very important.'처럼 누구나 쓸 수 있는 일반적인 문장은 효과가 약합니다. 대신 놀라운 사실(If you are reading this on a phone, you probably checked it within an hour of waking up.), 수사 의문문(How many hours a day do you spend looking at a screen?), 짧은 장면(It is 8 a.m., and the main road into the city is completely blocked.)으로 시작해 보세요. 단, 사실을 쓸 때는 정확해야 하며, 확인할 수 없는 통계를 지어내면 안 됩니다. 확실하지 않으면 '많은 사람들이', '대부분의 도시에서'처럼 일반적으로 표현하는 것이 안전합니다.",
      },
      {
        heading: "배경과 논지문",
        body:
          "hook 다음에는 주제의 배경을 한두 문장으로 설명합니다. 왜 이 주제가 지금 중요한지, 사람들이 어떤 점에서 의견이 갈리는지를 보여 줍니다: 'In recent years, several European cities have experimented with car-free zones, and the idea is now being discussed around the world.' 그리고 서론의 마지막 문장이 논지문입니다. 논지문은 에세이의 '지도'와 같아서, 독자는 이 문장을 보고 에세이 전체의 방향을 예측합니다. 'This essay will argue that, despite some disadvantages, banning cars from city centres would greatly improve urban life.' 찬반 에세이라면 'This essay will examine both sides of the argument.'처럼 쓸 수도 있습니다.",
      },
      {
        heading: "결론: 재진술과 요약",
        body:
          "결론은 In conclusion, To sum up, Overall 같은 표현으로 시작하고, 서론의 논지를 다른 말로 다시 말합니다. 같은 문장을 그대로 복사하면 성의 없어 보이므로 paraphrase 기술이 필요합니다: 서론 'banning cars would greatly improve urban life' → 결론 'removing cars from city centres would make cities healthier and more pleasant places to live'. 그다음 본론의 핵심 근거를 한 문장 정도로 요약합니다: 'Cleaner air, safer streets and a stronger local economy clearly outweigh the inconvenience to drivers.' 이때 본론에서 쓰지 않은 새로운 근거나 예시를 넣으면 안 됩니다. 결론은 정리하는 곳이지 새로운 논의를 시작하는 곳이 아닙니다.",
      },
      {
        heading: "마지막 생각으로 끝내기",
        body:
          "결론의 마지막 문장은 독자의 기억에 남도록 씁니다. 몇 가지 방법이 있습니다. 제안: 'City councils should therefore start with small car-free zones and expand them gradually.' 예측: 'If more cities follow this example, our grandchildren may never know what a traffic jam is.' 수사 의문문: 'After all, aren't cities supposed to be built for people, not cars?' 반대로 'That is all I want to say.'나 'Thank you for reading.' 같은 문장은 에세이에서 쓰지 않습니다. 또 'I hope you agree with me.'처럼 독자에게 동의를 구하는 것도 피합니다. 자신감 있게, 그러나 과장 없이 끝내는 것이 좋은 결론입니다.",
      },
    ],
    examples: [
      { en: "How many hours a day do you spend looking at a screen?", ko: "당신은 하루에 몇 시간이나 화면을 보며 지내나요?", note: "hook: 질문" },
      { en: "In recent years, the idea of a four-day working week has attracted a great deal of attention.", ko: "최근 몇 년 동안 주 4일 근무라는 아이디어가 큰 관심을 끌었다.", note: "background" },
      { en: "This essay will argue that, despite some risks, the benefits of a shorter week are greater.", ko: "이 에세이는 몇 가지 위험에도 불구하고 근무일 단축의 이점이 더 크다고 주장할 것이다.", note: "thesis statement" },
      { en: "In conclusion, a shorter working week would make employees healthier and more productive.", ko: "결론적으로 근무일 단축은 직원들을 더 건강하고 생산적으로 만들 것이다.", note: "재진술" },
      { en: "Better health, higher productivity and happier families clearly outweigh the costs.", ko: "더 나은 건강, 더 높은 생산성, 더 행복한 가정이 비용보다 분명히 크다.", note: "요약" },
      { en: "If companies are brave enough to try it, the five-day week may soon be a thing of the past.", ko: "기업들이 시도할 용기를 낸다면, 주 5일 근무는 곧 과거의 일이 될지도 모른다.", note: "마지막 생각: 예측" },
    ],
    mistakes: [
      { wrong: "In this essay I will write about cars. Cars are good and bad.", right: "This essay will argue that cities should reduce the number of cars in their centres.", why: "논지문은 주제만이 아니라 분명한 주장을 담아야 합니다." },
      { wrong: "In conclusion, another advantage is that cars are expensive to repair.", right: "In conclusion, the advantages of reducing car use clearly outweigh the disadvantages.", why: "결론에 새로운 근거를 넣지 않습니다." },
      { wrong: "That's all. Thank you for reading.", right: "If more cities follow this example, our streets will become safer for everyone.", why: "에세이는 마지막 생각(제안·예측)으로 끝냅니다." },
      { wrong: "In conclusion, I think I agree a little bit maybe.", right: "In conclusion, I firmly believe that …", why: "결론에서 입장이 흐려지면 안 됩니다." },
    ],
    comparison: {
      title: "서론 vs 결론",
      headers: ["서론", "결론"],
      rows: [
        { a: "hook (관심 끌기)", b: "In conclusion, + 논지 재진술" },
        { a: "background (배경)", b: "핵심 근거 요약 (새 근거 ✗)" },
        { a: "thesis statement (주장)", b: "마지막 생각 (제안·예측·질문)" },
        { a: "This essay will argue that …", b: "… clearly outweigh … / If …, …" },
      ],
      summary: "서론은 일반 → 구체(논지), 결론은 구체(재진술) → 일반(마지막 생각). 결론에 새 근거 금지.",
    },
  },
  {
    id: "phrasal-verbs-formal",
    level: "B2",
    title: "Phrasal verbs in formal contexts",
    titleKo: "업무·격식 상황의 구동사 (carry out, draw up, put forward)",
    concept:
      "'구동사는 비격식적이니 보고서에서는 쓰지 말라'는 말을 들어 본 적이 있을 것입니다. 하지만 이것은 절반만 맞습니다. get on with, put up with, mess up처럼 구어적인 구동사는 공식 문서에 어울리지 않지만, 업무와 공식 문서에서 표준으로 쓰이는 구동사도 많습니다. carry out(실시하다), draw up(작성하다), set up(설립하다), put forward(제안하다), take on(맡다, 고용하다), point out(지적하다), bring forward(앞당기다), call off(취소하다), step down(사임하다), follow up(후속 조치하다) 등은 회의록, 보고서, 뉴스 기사에서도 자연스럽게 쓰입니다. 오히려 이런 구동사를 억지로 한 단어 동사로 바꾸면 어색해지는 경우도 있습니다. B2 수준에서는 이런 '업무용 구동사'의 뜻뿐만 아니라, 수동태로 쓰는 법(The survey was carried out …), 긴 목적어의 위치(draw up a detailed plan for …), 그리고 명사형(follow-up, set-up)까지 익혀야 합니다.",
    structure: {
      formulas: [
        "주어 + carry out / draw up / set up + 목적어 (능동)",
        "목적어 + be + carried out / drawn up / called off (수동)",
        "동사 + 불변화사 + 긴 목적어: draw up a detailed plan for the project",
        "동사 + 대명사 + 불변화사: draw it up / call it off",
      ],
      parts: [
        { label: "carry out", ko: "(조사·계획을) 실시하다" },
        { label: "draw up", ko: "(계약서·계획을) 작성하다" },
        { label: "put forward", ko: "(의견·안을) 제안하다" },
        { label: "bring forward / call off", ko: "(일정을) 앞당기다 / 취소하다" },
      ],
      wordOrder: "목적어가 길면 불변화사 뒤에 둡니다: put forward a proposal to reduce costs (put a proposal to reduce costs forward ✗). 대명사 목적어는 동사와 불변화사 사이: put it forward ✓, put forward it ✗.",
    },
    explanation: [
      {
        heading: "업무에서 표준인 구동사",
        body:
          "업무 영어에서 자주 쓰이는 구동사는 대부분 격식 있는 문서에도 그대로 쓸 수 있습니다. 'The company carried out a customer survey.'(회사는 고객 설문 조사를 실시했다) 'Our lawyer will draw up the contract.'(변호사가 계약서를 작성할 것이다) 'She put forward a proposal to cut costs.'(그녀는 비용 절감안을 제안했다) 'The CEO stepped down after ten years.'(CEO는 10년 만에 사임했다) 이 동사들을 한 단어로 바꾸면 conduct, prepare, propose, resign처럼 더 딱딱한 표현이 되는데, 어느 쪽도 틀리지 않습니다. 회의, 이메일, 보고서에서는 이런 구동사가 오히려 자연스럽고 명확하게 들립니다.",
      },
      {
        heading: "수동태로 쓰기",
        body:
          "보고서와 회의록에서는 누가 했는지보다 무엇이 일어났는지가 중요하므로, 업무용 구동사를 수동태로 자주 씁니다. 이때 불변화사(out, up, off)를 빠뜨리지 않는 것이 중요합니다. 'The survey was carried out in March.' 'A new plan has been drawn up.' 'The meeting was called off because of the strike.' 'The deadline has been brought forward to Friday.' 한국어 화자는 'The survey was carried in March.'처럼 out을 빠뜨리는 실수를 자주 하는데, 그러면 '운반되었다'라는 전혀 다른 뜻이 됩니다. 구동사는 동사와 불변화사가 하나의 단어라고 생각하고, 수동태에서도 함께 움직인다는 것을 기억하세요.",
      },
      {
        heading: "목적어의 위치",
        body:
          "분리 가능한 구동사는 목적어를 중간에 넣을 수도, 뒤에 놓을 수도 있습니다: draw the contract up / draw up the contract. 하지만 업무 문서에서는 목적어가 긴 경우가 많아서, 이때는 불변화사 뒤에 두는 것이 자연스럽습니다. 'We need to draw up a detailed plan for the next six months.' 목적어가 대명사라면 반드시 중간에 넣습니다: 'Can you draw it up by Monday?' 'They called it off.' 'call off it'이나 'draw up it'은 틀린 표현입니다. take on처럼 '고용하다'와 '맡다'의 두 가지 뜻이 있는 구동사도 같은 규칙을 따릅니다: 'We're taking on three new staff.' / 'I can't take it on right now.'",
      },
      {
        heading: "피해야 할 구어적 구동사",
        body:
          "모든 구동사가 업무 문서에 어울리는 것은 아닙니다. mess up(망치다), screw up(완전히 망치다), get on with(잘 지내다), put up with(참다), chill out(진정하다), hang out(어울리다) 같은 표현은 동료와의 대화에서는 괜찮지만, 보고서나 고객 이메일에서는 너무 가볍게 들립니다. 이런 경우에는 make a mistake, work well with, tolerate, relax 같은 표현으로 바꿉니다. 어떤 구동사가 격식에 맞는지 확실하지 않다면, 뉴스 기사나 공식 보고서에서 그 표현이 쓰이는지 확인해 보세요. 이 단원의 6과에서는 보고서에서 구동사를 한 단어 동사로 바꾸는 방법을 더 자세히 배웁니다.",
      },
    ],
    examples: [
      { en: "The company carried out a survey of 500 customers.", ko: "회사는 고객 500명을 대상으로 설문 조사를 실시했다.", note: "carry out = 실시하다" },
      { en: "Our lawyer has drawn up a new contract.", ko: "우리 변호사가 새 계약서를 작성했다.", note: "draw up = 작성하다" },
      { en: "She put forward a proposal to reduce travel costs.", ko: "그녀는 출장비 절감안을 제안했다.", note: "put forward + 긴 목적어" },
      { en: "The meeting has been brought forward to Tuesday.", ko: "회의가 화요일로 앞당겨졌다.", note: "bring forward (수동)" },
      { en: "The launch was called off at the last minute.", ko: "출시가 마지막 순간에 취소되었다.", note: "call off (수동)" },
      { en: "We're taking on two new developers next month.", ko: "우리는 다음 달에 개발자 두 명을 새로 채용한다.", note: "take on = 고용하다" },
    ],
    mistakes: [
      { wrong: "The survey was carried in March.", right: "The survey was carried out in March.", why: "수동태에서도 불변화사 out을 빠뜨리지 않습니다." },
      { wrong: "Can you draw up it by Friday?", right: "Can you draw it up by Friday?", why: "대명사 목적어는 동사와 불변화사 사이에." },
      { wrong: "She put a proposal to cut costs and improve quality forward.", right: "She put forward a proposal to cut costs and improve quality.", why: "긴 목적어는 불변화사 뒤에 둡니다." },
      { wrong: "The team messed up the presentation, so the client was unhappy. (보고서)", right: "The presentation did not go well, so the client was dissatisfied.", why: "mess up은 구어적이라 공식 보고서에 어울리지 않습니다." },
    ],
    comparison: {
      title: "업무 문서에 괜찮은 구동사 vs 피할 구동사",
      headers: ["괜찮음 (업무 표준)", "피하기 (구어적)"],
      rows: [
        { a: "carry out, draw up, set up", b: "mess up, screw up" },
        { a: "put forward, point out", b: "come up with something crazy" },
        { a: "bring forward, call off", b: "chill out, hang out" },
        { a: "take on, step down, follow up", b: "put up with, get on with" },
      ],
      summary: "업무용 구동사는 보고서에도 OK. 수동태에서 불변화사 유지, 대명사는 가운데, 긴 목적어는 뒤.",
    },
  },
  {
    id: "formal-verb-replacements",
    level: "B2",
    title: "Replacing phrasal verbs in writing",
    titleKo: "보고서에서 구동사 바꾸기 (deal with → address, get rid of → eliminate)",
    concept:
      "B1에서 find out → discover, put off → postpone처럼 기본적인 구동사와 한 단어 동사의 짝을 배웠습니다. B2에서는 보고서, 제안서, 공식 이메일을 쓸 때 더 다양한 구동사를 격식 있는 동사로 바꾸는 법을 익힙니다. 예를 들어 deal with → address / handle, get rid of → eliminate / remove, come up with → devise / propose, bring about → cause / bring, look at → examine, go over → review, figure out → determine, back up → support, cut down on → reduce, take into account → consider입니다. 핵심은 단어만 바꾸는 것이 아니라 문장 전체의 격식을 맞추는 것입니다. 'We need to get rid of these old systems.' → 'These outdated systems should be eliminated.'처럼, 격식 동사로 바꾸면서 수동태나 명사구(the elimination of …)를 함께 쓰면 훨씬 전문적인 문장이 됩니다. 반대로 동료와의 채팅이나 회의 중 대화에서는 구동사가 더 자연스럽다는 점도 함께 기억하세요.",
    structure: {
      formulas: [
        "구어: We need to deal with the problem. → 격식: The problem needs to be addressed.",
        "구어: get rid of + 명사 → 격식: eliminate / remove + 명사",
        "구어: come up with + 아이디어 → 격식: devise / propose / develop",
        "명사화: cut down on costs → a reduction in costs",
      ],
      parts: [
        { label: "deal with → address", ko: "(문제를) 다루다, 해결하다" },
        { label: "look at / go over → examine / review", ko: "살펴보다, 검토하다" },
        { label: "figure out → determine", ko: "알아내다, 결정하다" },
        { label: "back up → support", ko: "뒷받침하다" },
      ],
      wordOrder: "격식 동사 중 다수는 타동사라서 전치사 없이 바로 목적어를 받습니다: address the issue (address to ✗), discuss the plan (discuss about ✗), examine the data.",
    },
    explanation: [
      {
        heading: "자주 바꾸는 구동사 짝",
        body:
          "보고서에서 자주 바꾸는 짝을 의미별로 정리하면 다음과 같습니다. 문제 해결: deal with → address, handle / sort out → resolve. 제거와 감소: get rid of → eliminate, remove / cut down on → reduce / cut back on → reduce, limit. 생각과 조사: come up with → devise, propose / look into → investigate / look at → examine, analyse / go over → review / figure out → determine, establish. 원인과 지지: bring about → cause, lead to / back up → support. 고려: take into account → consider. 'We'll look into why sales went down.' → 'We will investigate the reasons for the decline in sales.' 이렇게 바꾸면 같은 내용이 훨씬 공식적으로 들립니다.",
      },
      {
        heading: "수동태와 함께 쓰기",
        body:
          "격식 있는 문서에서는 행동한 사람보다 행동 자체가 중요할 때가 많아서, 격식 동사를 수동태로 자주 씁니다. 'We dealt with all the complaints quickly.' → 'All complaints were addressed promptly.' 'Someone needs to go over the figures again.' → 'The figures need to be reviewed again.' 'They came up with a new plan.' → 'A new plan has been devised.' 이렇게 쓰면 주어(we, they, someone)를 밝히지 않아도 되므로 문장이 간결하고 객관적으로 들립니다. 다만 모든 문장을 수동태로 쓰면 오히려 읽기 어려워지므로, 책임 소재를 밝혀야 할 때는 능동태를 씁니다: 'The IT team will review the system.'",
      },
      {
        heading: "명사화 (nominalisation)",
        body:
          "격식 있는 글의 또 다른 특징은 동사를 명사로 바꾸는 것입니다. 'Costs went down by 10%.' → 'There was a 10% reduction in costs.' 'We need to cut down on waste.' → 'A reduction in waste is required.' 'The new manager brought about big changes.' → 'The arrival of the new manager led to significant changes.' 명사화를 하면 한 문장에 더 많은 정보를 담을 수 있고, 학술적이고 전문적인 느낌을 줍니다. 자주 쓰는 명사형으로는 reduction, increase, decline, improvement, investigation, review, removal, elimination, consideration 등이 있습니다. 하지만 지나치게 쓰면 문장이 무겁고 이해하기 어려워지므로 균형이 필요합니다.",
      },
      {
        heading: "전치사 실수 주의",
        body:
          "구동사를 격식 동사로 바꿀 때 가장 흔한 실수는 원래 구동사의 전치사를 그대로 남기는 것입니다. deal with → address이지만 'address with the issue'가 아니라 'address the issue'입니다. 마찬가지로 talk about → discuss는 'discuss about' ✗, look at → examine은 'examine at' ✗, get rid of → eliminate는 'eliminate of' ✗입니다. 반대로 consider는 take into account의 뜻이지만 into를 쓰지 않습니다: 'We must consider the cost.' 한국어 '~에 대해 논의하다'에 끌려 discuss about을 쓰는 실수는 특히 많으니 주의하세요.",
      },
    ],
    examples: [
      { en: "All customer complaints were addressed within 48 hours.", ko: "모든 고객 불만은 48시간 이내에 처리되었다.", note: "deal with → address (수동)" },
      { en: "The team devised a new system for tracking orders.", ko: "팀은 주문 추적을 위한 새로운 시스템을 고안했다.", note: "come up with → devise" },
      { en: "We need to eliminate unnecessary meetings.", ko: "불필요한 회의를 없애야 한다.", note: "get rid of → eliminate" },
      { en: "The figures will be reviewed at the end of the month.", ko: "수치는 월말에 검토될 것이다.", note: "go over → review" },
      { en: "The report examines the causes of staff turnover.", ko: "보고서는 직원 이직의 원인을 검토한다.", note: "look at → examine" },
      { en: "There has been a significant reduction in energy costs.", ko: "에너지 비용이 크게 감소했다.", note: "명사화: cut down → reduction" },
    ],
    mistakes: [
      { wrong: "We will discuss about the budget tomorrow.", right: "We will discuss the budget tomorrow.", why: "discuss는 타동사라서 about을 쓰지 않습니다." },
      { wrong: "The issue was addressed with quickly.", right: "The issue was addressed quickly.", why: "deal with의 with를 address에 남기지 않습니다." },
      { wrong: "We need to eliminate of old files.", right: "We need to eliminate old files. / get rid of old files.", why: "eliminate 뒤에는 of가 없습니다." },
      { wrong: "Management came up with to reduce costs.", right: "Management proposed reducing costs. / came up with a plan to reduce costs.", why: "come up with + 명사. 동사로 바꿀 때는 propose + -ing / a plan." },
    ],
    comparison: {
      title: "구동사 → 격식 동사",
      headers: ["구동사 (대화·채팅)", "격식 동사 (보고서·제안서)"],
      rows: [
        { a: "deal with / sort out", b: "address / resolve" },
        { a: "get rid of / cut down on", b: "eliminate / reduce" },
        { a: "come up with / look into", b: "devise / investigate" },
        { a: "go over / figure out / back up", b: "review / determine / support" },
      ],
      summary: "보고서에서는 격식 동사 + 수동태 + 명사화. 남은 전치사를 지우는 것을 잊지 마세요.",
    },
  },
  {
    id: "phrasal-nouns",
    level: "B2",
    title: "Nouns from phrasal verbs",
    titleKo: "구동사에서 온 명사 (breakdown, setback, follow-up, turnout)",
    concept:
      "영어에는 구동사에서 만들어진 명사가 많고, 업무와 뉴스에서 특히 자주 쓰입니다. 동사 break down(고장 나다, 결렬되다)에서 명사 breakdown(고장, 결렬, 분석 내역)이, set back(지연시키다)에서 setback(차질)이, turn out(참석하다)에서 turnout(참석자 수, 투표율)이 나옵니다. 형태는 두 가지입니다. 동사 + 불변화사 순서를 그대로 붙이는 형태(breakdown, setback, takeover, follow-up, workout)와, 불변화사가 앞으로 오는 형태(outcome ← come out, input ← put in, outbreak ← break out, upkeep ← keep up)입니다. 철자는 붙여 쓰거나(breakdown) 하이픈을 쓰거나(follow-up, check-in) 하며, 사전에서 확인하는 것이 안전합니다. 발음에서도 중요한 차이가 있습니다. 동사는 불변화사에 강세가 오지만(break DOWN), 명사는 첫 부분에 강세가 옵니다(BREAKdown). 이런 명사를 쓰면 업무 이메일과 보고서를 간결하고 자연스럽게 쓸 수 있습니다.",
    structure: {
      formulas: [
        "동사 + 불변화사 → 명사: break down → a breakdown",
        "불변화사 + 동사 → 명사: come out → the outcome / put in → input",
        "a + 명사 + in / of: a breakdown in talks / a breakdown of costs",
        "강세: 동사 set UP ↔ 명사 SETup",
      ],
      parts: [
        { label: "breakdown", ko: "고장, (협상) 결렬, 세부 내역" },
        { label: "setback", ko: "차질, 좌절" },
        { label: "turnout", ko: "참석자 수, 투표율" },
        { label: "follow-up / outcome / input", ko: "후속 조치 / 결과 / 의견·투입" },
      ],
      wordOrder: "명사형은 한 단어(breakdown) 또는 하이픈(follow-up)으로 쓰고, 동사형은 띄어 씁니다: We need to follow up (동사) / a follow-up meeting (명사·형용사). 'We need to follow-up' ✗.",
    },
    explanation: [
      {
        heading: "동사 + 불변화사형 명사",
        body:
          "가장 흔한 형태는 동사와 불변화사를 그대로 붙인 것입니다. 'The car had a breakdown on the motorway.'(차가 고속도로에서 고장 났다) 'Losing our biggest client was a major setback.'(가장 큰 고객을 잃은 것은 큰 차질이었다) 'There was a high turnout at the meeting.'(회의 참석률이 높았다) 'The company is facing a takeover bid.'(회사가 인수 제안을 받고 있다) 'We need a follow-up meeting next week.'(다음 주에 후속 회의가 필요하다) 'The government announced cutbacks in spending.'(정부가 지출 삭감을 발표했다) 이 명사들은 동사의 뜻을 그대로 이어받으므로, 구동사를 알고 있다면 명사의 뜻도 쉽게 추측할 수 있습니다.",
      },
      {
        heading: "불변화사 + 동사형 명사",
        body:
          "일부 명사는 불변화사가 앞으로 옵니다. come out(결과가 나오다) → outcome(결과), put in(넣다) → input(의견, 투입), break out(발생하다) → outbreak(발생, 발발), look out(지켜보다) → outlook(전망), keep up(유지하다) → upkeep(유지비)처럼 만들어집니다. 'What was the outcome of the meeting?' 'We'd welcome your input on the proposal.' 'There has been an outbreak of flu in the office.' 'The economic outlook is uncertain.' 이 형태들은 앞의 형태보다 격식 있게 들리며, 보고서와 뉴스에서 특히 자주 쓰입니다.",
      },
      {
        heading: "같은 명사, 다른 뜻",
        body:
          "일부 명사는 문맥에 따라 뜻이 여러 가지입니다. breakdown은 기계의 고장(a breakdown on the motorway), 관계나 협상의 결렬(a breakdown in talks), 정신적 붕괴(a nervous breakdown), 그리고 비용이나 자료의 세부 내역(a breakdown of the costs)을 뜻합니다. 업무에서는 마지막 뜻이 특히 중요합니다: 'Could you send me a breakdown of the budget?'(예산 세부 내역을 보내 주시겠어요?) 마찬가지로 check-in은 호텔·공항의 체크인이지만, 업무에서는 짧은 진행 상황 확인 회의를 뜻하기도 합니다: 'Let's have a quick check-in on Monday.' 문맥을 보고 뜻을 판단하는 연습이 필요합니다.",
      },
      {
        heading: "강세와 철자",
        body:
          "동사와 명사는 강세로 구별됩니다. 동사는 불변화사에 강세: 'The car broke DOWN.' 'We'll follow UP next week.' 명사는 첫 부분에 강세: 'We had a BREAKdown.' 'Send a FOLLow-up email.' 이 차이를 지키지 않으면 듣는 사람이 동사인지 명사인지 헷갈릴 수 있습니다. 철자도 주의해야 합니다. 명사는 붙여 쓰거나 하이픈을 쓰지만, 동사는 반드시 띄어 씁니다: 'I need to set up a meeting.'(동사) / 'The set-up took an hour.'(명사) 영국과 미국의 표기가 다른 경우도 있으므로(setup / set-up), 하나의 문서 안에서 일관되게 쓰는 것이 중요합니다.",
      },
    ],
    examples: [
      { en: "Losing the contract was a major setback for the team.", ko: "계약을 잃은 것은 팀에게 큰 차질이었다.", note: "setback" },
      { en: "Could you send me a breakdown of the costs?", ko: "비용 세부 내역을 보내 주시겠어요?", note: "breakdown = 세부 내역" },
      { en: "There was a record turnout for the staff survey.", ko: "직원 설문 조사 참여율이 사상 최고였다.", note: "turnout" },
      { en: "I'll send a follow-up email after the meeting.", ko: "회의 후에 후속 이메일을 보낼게요.", note: "follow-up (명사·형용사)" },
      { en: "What was the outcome of the negotiations?", ko: "협상 결과는 어떻게 되었나요?", note: "outcome ← come out" },
      { en: "We would welcome your input on the new design.", ko: "새 디자인에 대한 의견을 주시면 감사하겠습니다.", note: "input ← put in" },
    ],
    mistakes: [
      { wrong: "We need to follow-up with the client.", right: "We need to follow up with the client.", why: "동사는 띄어 씁니다. follow-up은 명사·형용사." },
      { wrong: "There was a big break down in the talks.", right: "There was a big breakdown in the talks.", why: "명사는 한 단어 breakdown." },
      { wrong: "The out come of the meeting was positive.", right: "The outcome of the meeting was positive.", why: "outcome은 한 단어입니다." },
      { wrong: "We had a set back last month.", right: "We had a setback last month.", why: "명사 setback은 붙여 씁니다." },
    ],
    comparison: {
      title: "동사 vs 명사",
      headers: ["동사 (띄어 쓰기, 뒤 강세)", "명사 (붙이기, 앞 강세)"],
      rows: [
        { a: "The car broke DOWN.", b: "We had a BREAKdown." },
        { a: "We'll follow UP next week.", b: "a FOLLow-up meeting" },
        { a: "Many people turned OUT.", b: "a high TURNout" },
        { a: "The results came OUT.", b: "the OUTcome" },
      ],
      summary: "구동사를 알면 명사 뜻도 추측 가능. 명사는 붙여 쓰거나 하이픈, 강세는 앞.",
    },
  },
  {
    id: "mixed-conditionals",
    level: "B2",
    title: "Mixed conditionals",
    titleKo: "혼합 가정법 (과거의 조건 → 현재의 결과, 현재의 조건 → 과거의 결과)",
    concept:
      "지금까지 배운 2형식 가정법(If I had more time, I would travel.)은 현재의 비현실을, 3형식 가정법(If I had studied, I would have passed.)은 과거의 비현실을 말합니다. 그런데 실제 삶에서는 과거의 선택이 현재에 영향을 주는 경우가 많습니다. '그때 그 일자리를 받아들였다면, 지금 도쿄에 살고 있을 텐데.' 이처럼 조건은 과거, 결과는 현재일 때 혼합 가정법을 씁니다: 'If I had taken that job, I would be living in Tokyo now.' 반대로 조건은 현재(또는 변하지 않는 성격·사실), 결과는 과거일 때도 있습니다: 'If I weren't so shy, I would have spoken to her at the party.'(내가 이렇게 수줍음이 많지 않다면, 파티에서 그녀에게 말을 걸었을 텐데.) 혼합 가정법의 핵심은 if절과 주절의 '시간'을 따로따로 판단하는 것입니다. 각 절이 과거의 일인지 현재의 일인지 확인한 뒤, 과거면 had + p.p. / would have + p.p., 현재면 과거시제 / would + 원형을 씁니다.",
    structure: {
      formulas: [
        "과거 조건 → 현재 결과: If + had + p.p., 주어 + would + 원형 (now)",
        "현재 조건 → 과거 결과: If + 과거시제, 주어 + would have + p.p.",
        "If I had studied medicine, I would be a doctor now.",
        "If I weren't afraid of flying, I would have visited you last year.",
      ],
      parts: [
        { label: "If + had + p.p.", ko: "과거에 실제와 다른 일" },
        { label: "would + 원형 (now / today)", ko: "그 결과 현재 실제와 다른 상태" },
        { label: "If + 과거시제 (were)", ko: "현재 실제와 다른 성격·상황" },
        { label: "would have + p.p.", ko: "그 결과 과거에 실제와 다른 일" },
      ],
      wordOrder: "now, today, still 같은 현재 시간 표현이 주절에 있으면 'would + 원형'을, yesterday, last year 같은 과거 시간 표현이 있으면 'would have + p.p.'를 씁니다. 'd는 had와 would 모두의 축약이므로 뒤의 동사 형태로 구별합니다: If I'd known(had), I'd be(would).",
    },
    explanation: [
      {
        heading: "과거의 조건 → 현재의 결과",
        body:
          "가장 많이 쓰는 혼합 가정법은 과거에 다르게 행동했다면 지금 상황이 달라졌을 것이라고 말하는 형태입니다. 'If I had saved more money, I wouldn't be in debt now.'(돈을 더 모아 두었다면 지금 빚이 없을 텐데) 'If she hadn't missed the flight, she would be in Paris today.' 'If we had bought that house ten years ago, it would be worth twice as much now.' if절은 3형식 가정법(had + p.p.)과 같고, 주절은 2형식 가정법(would + 원형)과 같습니다. 주절에 now, today, still, at the moment 같은 현재 표현을 넣으면 의미가 분명해집니다. 후회나 다른 삶을 상상할 때 아주 자주 쓰는 표현입니다.",
      },
      {
        heading: "현재의 조건 → 과거의 결과",
        body:
          "두 번째 형태는 현재에도 계속되는 사실, 특히 사람의 성격이나 능력, 변하지 않는 상황이 과거의 결과에 영향을 주었을 때 씁니다. 'If I spoke French, I would have understood what they were saying.'(내가 프랑스어를 할 줄 안다면, 그들이 한 말을 알아들었을 텐데) 'If he weren't so stubborn, he would have apologised by now.' 'If I didn't have a meeting this afternoon, I would have gone with you.' 여기서 if절의 과거시제는 과거가 아니라 '현재의 비현실'을 나타냅니다. 이 형태는 첫 번째보다 덜 쓰이지만, 성격이나 능력에 대해 말할 때 매우 자연스럽습니다.",
      },
      {
        heading: "시간 판단하기",
        body:
          "혼합 가정법을 쓸 때는 두 절의 시간을 따로 판단합니다. 1단계: if절의 일이 과거에 일어난(또는 일어나지 않은) 일인가, 지금도 사실인 일인가? 2단계: 주절의 결과가 과거의 일인가, 지금의 상태인가? 예를 들어 '어제 늦게 자지 않았다면 지금 피곤하지 않을 텐데'라는 문장에서 조건(늦게 잠)은 과거, 결과(피곤함)는 현재입니다. 따라서 'If I hadn't gone to bed so late, I wouldn't be tired now.'가 됩니다. 반면 '내가 키가 더 크다면 그 농구팀에 뽑혔을 텐데'는 조건(키)이 현재, 결과(선발)가 과거이므로 'If I were taller, I would have been chosen for the team.'입니다.",
      },
      {
        heading: "might, could와 축약형",
        body:
          "주절에는 would 대신 might(~일지도 모른다)나 could(~할 수 있을 텐데)를 써서 확신의 정도를 조절할 수 있습니다. 'If I had studied harder, I might have a better job now.' 'If you had told me earlier, I could have helped.' 말할 때는 축약형을 많이 씁니다. 'If I'd known, I'd be there now.'에서 첫 'd는 had, 두 번째 'd는 would입니다. 뒤에 과거분사(known)가 오면 had, 동사원형(be)이 오면 would입니다. 한국어 화자는 'If I would have known'처럼 if절에 would를 넣는 실수를 자주 하는데, 표준 영어에서는 if절에 would를 쓰지 않습니다.",
      },
    ],
    examples: [
      { en: "If I had taken that job, I would be living in Tokyo now.", ko: "그 일자리를 받아들였다면 지금 도쿄에 살고 있을 텐데.", note: "과거 조건 → 현재 결과" },
      { en: "If she hadn't missed the flight, she would be in Paris today.", ko: "그녀가 비행기를 놓치지 않았다면 오늘 파리에 있을 텐데.", note: "today" },
      { en: "If I hadn't gone to bed so late, I wouldn't be so tired now.", ko: "어젯밤 그렇게 늦게 자지 않았다면 지금 이렇게 피곤하지 않을 텐데.", note: "now" },
      { en: "If I spoke Spanish, I would have understood the guide.", ko: "내가 스페인어를 할 줄 안다면 가이드의 말을 알아들었을 텐데.", note: "현재 능력 → 과거 결과" },
      { en: "If he weren't so shy, he would have asked her out years ago.", ko: "그가 그렇게 수줍음이 많지 않다면 몇 년 전에 그녀에게 데이트 신청을 했을 텐데.", note: "현재 성격 → 과거 결과" },
      { en: "If I'd studied harder at school, I might have a better job now.", ko: "학교에서 더 열심히 공부했다면 지금 더 좋은 직장을 갖고 있을지도 모른다.", note: "might" },
    ],
    mistakes: [
      { wrong: "If I would have taken the job, I would be rich now.", right: "If I had taken the job, I would be rich now.", why: "if절에는 would를 쓰지 않습니다." },
      { wrong: "If I had taken the job, I would have been in Tokyo now.", right: "If I had taken the job, I would be in Tokyo now.", why: "결과가 현재(now)이므로 would + 원형." },
      { wrong: "If I was braver, I would speak to her at the party last night.", right: "If I were braver, I would have spoken to her at the party last night.", why: "결과가 과거(last night)이므로 would have + p.p." },
      { wrong: "If I hadn't eaten so much, I wouldn't have felt sick now.", right: "If I hadn't eaten so much, I wouldn't feel sick now.", why: "now = 현재 결과 → would + 원형." },
    ],
    comparison: {
      title: "가정법 형태 비교",
      headers: ["if절", "주절"],
      rows: [
        { a: "2형식: If I had time (현재),", b: "I would go. (현재)" },
        { a: "3형식: If I had had time (과거),", b: "I would have gone. (과거)" },
        { a: "혼합 ①: If I had saved (과거),", b: "I would be rich now. (현재)" },
        { a: "혼합 ②: If I were braver (현재),", b: "I would have asked her. (과거)" },
      ],
      summary: "두 절의 시간을 따로 판단: 과거면 had p.p. / would have p.p., 현재면 과거시제 / would + 원형.",
    },
  },
  {
    id: "conditionals-without-if",
    level: "B2",
    title: "Conditionals without if",
    titleKo: "if 없는 조건문 (provided that, as long as, supposing, otherwise, even if)",
    concept:
      "조건을 말할 때 if만 쓰면 단조롭고, 정확한 뉘앙스를 전달하기 어렵습니다. 영어에는 if를 대신하는 다양한 조건 표현이 있습니다. as long as와 provided / providing (that)은 '~하기만 하면, ~라는 조건으로'라는 뜻으로, 조건을 강조합니다: 'You can borrow my car as long as you bring it back by six.' on condition that은 더 격식 있는 계약·규칙의 조건입니다. unless는 '~하지 않으면'(= if not)으로 이미 배웠습니다. even if는 '설령 ~하더라도'로, 조건이 결과에 영향을 주지 않음을 말합니다: 'Even if it rains, we'll go.' suppose / supposing (that)과 imagine은 '~라고 가정해 보자'로 가상의 상황을 제시합니다. otherwise는 '그렇지 않으면'으로 앞 문장의 반대 상황의 결과를 말합니다: 'Hurry up, otherwise we'll miss the train.' 마지막으로 in case는 조건이 아니라 '~할 경우에 대비해서'라는 뜻이므로 if와 구별해야 합니다. 이 표현들을 알면 협상, 규칙 설명, 조언을 훨씬 정밀하게 할 수 있습니다.",
    structure: {
      formulas: [
        "주절 + as long as / provided (that) / providing + 현재시제",
        "Even if + 절, 주절 (조건과 무관한 결과)",
        "Suppose / Supposing (that) + 과거시제 (가상) / 현재시제 (가능), …?",
        "명령·주장. Otherwise, + 결과. / 주절 + in case + 현재시제 (대비)",
      ],
      parts: [
        { label: "as long as / provided that", ko: "~하기만 하면 (조건 강조)" },
        { label: "on condition that", ko: "~라는 조건으로 (격식, 계약)" },
        { label: "even if", ko: "설령 ~하더라도" },
        { label: "otherwise / in case", ko: "그렇지 않으면 / ~에 대비해서" },
      ],
      wordOrder: "as long as, provided, unless 같은 조건 접속사 뒤에서는 미래의 일도 현재시제로 씁니다: as long as you finish (will finish ✗). otherwise는 접속사가 아니라 부사이므로 보통 앞에 마침표나 쉼표 + and / or를 둡니다.",
    },
    explanation: [
      {
        heading: "as long as, provided (that)",
        body:
          "as long as와 provided (that) / providing (that)은 '오직 그 조건이 충족될 때만'이라는 뜻으로 if보다 조건을 강하게 강조합니다. 'You can stay out late as long as you text me.'(문자만 보내면 늦게 들어와도 돼) 'The company will pay for the course provided that you stay for two years.' provided가 providing보다 조금 더 격식 있고, as long as는 대화에서 가장 자주 씁니다. 더 격식 있는 문서나 계약에서는 on condition that을 씁니다: 'The loan was approved on condition that it is repaid within a year.' 이 표현들 뒤에서는 미래의 일이라도 현재시제를 쓰는 것을 잊지 마세요.",
      },
      {
        heading: "even if와 unless",
        body:
          "even if는 '설령 ~하더라도'라는 뜻으로, 조건이 어떻게 되든 결과는 같다는 것을 강조합니다. 'Even if I won the lottery, I would keep working.' 'I'm going to the beach even if it rains.' even though와 혼동하기 쉬운데, even though는 사실(실제로 비가 오고 있다)을, even if는 가정(비가 올 수도 있다)을 말합니다. unless는 '~하지 않으면'(= if … not)으로, 'You won't pass unless you study.'처럼 씁니다. unless 뒤에는 이미 부정의 의미가 있으므로 not을 또 넣지 않습니다: 'unless you don't study' ✗.",
      },
      {
        heading: "suppose, supposing, imagine",
        body:
          "suppose, supposing, imagine은 '~라고 가정해 보자'라는 뜻으로 가상의 상황을 질문이나 제안의 형태로 제시합니다. 실현 가능성이 있는 상황은 현재시제를, 비현실적인 상황은 과거시제를 씁니다: 'Suppose it rains tomorrow – what will we do?' 'Supposing you lost your job, how would you pay the rent?' 'Imagine you could live anywhere. Where would you go?' 'What if …?'도 같은 기능을 합니다: 'What if we miss the last train?' 이런 표현들은 토론, 인터뷰 질문, 문제 해결 회의에서 아주 유용합니다.",
      },
      {
        heading: "otherwise와 in case",
        body:
          "otherwise는 '그렇지 않으면'이라는 뜻으로, 앞 문장의 조건이 충족되지 않았을 때의 결과를 말합니다. 'Write it down, otherwise you'll forget.'(적어 둬, 안 그러면 잊어버릴 거야) 과거에 대해서는 혼합·3형식 가정법과 함께 씁니다: 'I set an alarm. Otherwise, I would have overslept.' in case는 조건이 아니라 '~할 경우에 대비해서'라는 뜻입니다. 'Take an umbrella in case it rains.'(비가 올 경우에 대비해 우산을 가져가)는 비가 오든 안 오든 우산을 가져가라는 뜻이고, 'Take an umbrella if it rains.'는 비가 오면 그때 가져가라는 뜻이 되어 어색합니다. 한국어 '~하면'으로 둘 다 번역될 수 있으므로 특히 주의해야 합니다.",
      },
    ],
    examples: [
      { en: "You can borrow my car as long as you bring it back by six.", ko: "6시까지 돌려주기만 하면 내 차를 빌려 가도 돼.", note: "as long as" },
      { en: "The company will pay for the course provided that you stay for two years.", ko: "2년간 근무한다는 조건으로 회사가 수강료를 내 줄 것이다.", note: "provided that" },
      { en: "Even if I won the lottery, I would keep working.", ko: "설령 복권에 당첨되더라도 나는 계속 일할 것이다.", note: "even if (가정)" },
      { en: "Supposing you lost your job, how would you pay the rent?", ko: "만약 일자리를 잃는다면 월세를 어떻게 낼 거야?", note: "supposing + 과거시제" },
      { en: "Write it down, otherwise you'll forget.", ko: "적어 둬, 안 그러면 잊어버릴 거야.", note: "otherwise" },
      { en: "Take a jacket in case it gets cold.", ko: "추워질 경우에 대비해 재킷을 가져가.", note: "in case = 대비" },
    ],
    mistakes: [
      { wrong: "You can go as long as you will be home by ten.", right: "You can go as long as you are home by ten.", why: "조건 접속사 뒤에는 미래 대신 현재시제." },
      { wrong: "I'll call you unless I don't have time.", right: "I'll call you unless I'm busy. / I'll call you if I have time.", why: "unless에 이미 부정의 뜻이 있습니다." },
      { wrong: "Take an umbrella if it rains. (미리 챙기라는 뜻)", right: "Take an umbrella in case it rains.", why: "대비해서 미리 하는 행동은 in case." },
      { wrong: "Even though I won the lottery, I would keep working.", right: "Even if I won the lottery, I would keep working.", why: "가정은 even if, 사실은 even though." },
    ],
    comparison: {
      title: "if를 대신하는 표현",
      headers: ["표현", "뉘앙스"],
      rows: [
        { a: "as long as / provided (that)", b: "그 조건만 충족되면 (조건 강조)" },
        { a: "unless", b: "~하지 않으면 (= if not)" },
        { a: "even if", b: "설령 ~하더라도 (결과 불변)" },
        { a: "otherwise / in case", b: "안 그러면 / 대비해서 (조건 아님)" },
      ],
      summary: "조건 강조 = as long as, 결과 불변 = even if, 가상 질문 = supposing, 대비 = in case.",
    },
  },
  {
    id: "inverted-conditionals",
    level: "B2",
    title: "Inverted conditionals: Had I known",
    titleKo: "도치 가정법 (Had I known …, Were I …, Should you …)",
    concept:
      "격식 있는 영어에서는 if를 생략하고 주어와 조동사의 순서를 바꾸어(도치) 조건을 나타낼 수 있습니다. 세 가지 형태가 있습니다. 3형식 가정법의 'If I had known'은 'Had I known'이 됩니다: 'Had I known about the traffic, I would have left earlier.'(교통 체증을 알았더라면 더 일찍 출발했을 텐데) 2형식 가정법의 'If I were'는 'Were I'가 됩니다: 'Were I in your position, I would accept the offer.' 1형식 조건의 'If you should …'(혹시라도 ~하면)는 'Should you …'가 됩니다: 'Should you have any questions, please contact us.'(문의 사항이 있으시면 연락 주세요) 이 구조는 일상 대화에서는 드물지만, 비즈니스 이메일, 공식 안내문, 연설, 소설, 뉴스에서는 자주 보입니다. 특히 'Should you need any help, …'는 고객 응대 이메일의 단골 표현입니다. B2 수준에서는 이 형태를 읽고 이해하는 것은 물론, 격식 있는 글에서 적절히 사용할 수 있어야 합니다.",
    structure: {
      formulas: [
        "Had + 주어 + p.p., 주어 + would have + p.p. (= If 주어 had p.p.)",
        "Were + 주어 + 보어 / to + 원형, 주어 + would + 원형 (= If 주어 were)",
        "Should + 주어 + 원형, 명령문 / 주어 + will … (= If 주어 should)",
        "부정: Had I not known … / Were it not for … / Should you not …",
      ],
      parts: [
        { label: "Had I known", ko: "내가 알았더라면 (과거)" },
        { label: "Were I you / Were it not for", ko: "내가 너라면 / ~이 없다면 (현재)" },
        { label: "Should you need", ko: "혹시 ~이 필요하시면 (미래, 공손)" },
        { label: "not의 위치", ko: "도치 후 주어 뒤: Had I not … (Hadn't I ✗)" },
      ],
      wordOrder: "부정형은 축약하지 않고 not을 주어 뒤에 둡니다: Had I not seen it ✓ / Hadn't I seen it ✗. Were it not for + 명사 = ~이 없다면 (If it weren't for).",
    },
    explanation: [
      {
        heading: "Had I known: 과거의 가정",
        body:
          "가장 자주 쓰는 도치 가정법은 Had + 주어 + p.p.입니다. 'If I had known you were coming, I would have cooked.' → 'Had I known you were coming, I would have cooked.' 의미는 3형식 가정법과 같지만, 더 격식 있고 문어적인 느낌을 줍니다. 혼합 가정법과도 함께 쓸 수 있습니다: 'Had I taken that job, I would be living in Tokyo now.' 'Had the government acted sooner, many lives could have been saved.' 뉴스와 역사 서술에서 특히 자주 보입니다. 부정형은 'Had I not missed the bus, …'처럼 not을 주어 뒤에 두며, 'Hadn't I missed the bus'는 의문문처럼 들리므로 쓰지 않습니다.",
      },
      {
        heading: "Were I: 현재의 가정",
        body:
          "2형식 가정법의 'If I were …'는 'Were I …'로 도치할 수 있습니다. 'Were I in your position, I would think carefully.'(내가 당신 입장이라면 신중히 생각하겠어요) 'Were the company to fail, thousands of jobs would be lost.'(만약 그 회사가 파산한다면 수천 개의 일자리가 사라질 것이다) 일반 동사의 경우 'Were + 주어 + to + 원형' 형태를 씁니다. 'Were it not for …'는 '~이 없다면'이라는 뜻의 고정 표현입니다: 'Were it not for your help, I would never finish on time.' 과거형은 'Had it not been for …'(~이 없었다면)입니다: 'Had it not been for the rain, the match would have finished.'",
      },
      {
        heading: "Should you: 공손한 미래 조건",
        body:
          "'If you should need …'(혹시라도 ~이 필요하시면)는 'Should you need …'로 도치합니다. 이 형태는 가능성이 낮거나, 상대에게 부담을 주지 않으려는 공손한 표현입니다. 비즈니스 이메일과 공식 안내문에서 매우 자주 쓰입니다: 'Should you have any questions, please do not hesitate to contact me.' 'Should the flight be delayed, passengers will be informed by text message.' 'Should you wish to cancel your order, please call us within 24 hours.' 주절에는 보통 명령문(please …)이나 will이 옵니다. 이 표현 하나만 익혀도 업무 이메일의 격식이 크게 올라갑니다.",
      },
      {
        heading: "언제 쓰고 언제 피할까",
        body:
          "도치 가정법은 격식 있는 글과 공식 연설에서 효과적이지만, 친구와의 대화에서 쓰면 지나치게 딱딱하거나 연극적으로 들릴 수 있습니다. 'Had I known you liked pizza, I'd have ordered more!'는 농담처럼 들리기도 합니다. 일상 대화에서는 'If I'd known …'이 자연스럽습니다. 반대로 비즈니스 이메일에서 'If you have any questions, …'도 틀리지 않지만, 'Should you have any questions, …'가 더 정중하고 전문적으로 들립니다. 상황과 상대에 맞게 선택하는 것이 B2 수준의 핵심입니다. 또 도치는 had, were, should 세 가지에만 쓰며, 'Did I know …'나 'Would I …'처럼 다른 조동사로는 조건을 만들 수 없습니다.",
      },
    ],
    examples: [
      { en: "Had I known about the traffic, I would have left earlier.", ko: "교통 체증을 알았더라면 더 일찍 출발했을 텐데.", note: "Had I known" },
      { en: "Had the government acted sooner, many lives could have been saved.", ko: "정부가 더 빨리 행동했더라면 많은 생명을 구할 수 있었을 것이다.", note: "뉴스·역사 서술" },
      { en: "Were I in your position, I would accept the offer.", ko: "내가 당신 입장이라면 그 제안을 받아들이겠어요.", note: "Were I" },
      { en: "Were it not for your help, I would never finish on time.", ko: "당신의 도움이 없다면 나는 절대 제시간에 끝내지 못할 거예요.", note: "Were it not for" },
      { en: "Should you have any questions, please do not hesitate to contact me.", ko: "문의 사항이 있으시면 언제든지 연락 주십시오.", note: "Should you (이메일)" },
      { en: "Had I not missed the bus, I would never have met her.", ko: "버스를 놓치지 않았더라면 그녀를 만나지 못했을 것이다.", note: "부정: Had I not" },
    ],
    mistakes: [
      { wrong: "Hadn't I missed the bus, I would have been on time.", right: "Had I not missed the bus, I would have been on time.", why: "도치 부정형은 축약하지 않고 not을 주어 뒤에 둡니다." },
      { wrong: "Had I know, I would have helped.", right: "Had I known, I would have helped.", why: "Had + 과거분사(known)." },
      { wrong: "Should you will need help, call me.", right: "Should you need help, call me.", why: "Should + 주어 + 동사원형." },
      { wrong: "If had I known, I would have come.", right: "Had I known, I would have come. / If I had known, …", why: "도치할 때는 if를 생략합니다." },
    ],
    comparison: {
      title: "if 가정법 vs 도치 가정법",
      headers: ["if 형태 (일반)", "도치 형태 (격식)"],
      rows: [
        { a: "If I had known, …", b: "Had I known, …" },
        { a: "If I were you, …", b: "Were I you, …" },
        { a: "If you should need help, …", b: "Should you need help, …" },
        { a: "If it weren't for …", b: "Were it not for …" },
      ],
      summary: "had / were / should만 도치. 부정은 Had I not. 대화는 if, 이메일·연설·뉴스는 도치.",
    },
  },
  {
    id: "headline-grammar",
    level: "B2",
    title: "Headline grammar",
    titleKo: "헤드라인 문법 (생략·시제·짧은 단어)",
    concept:
      "신문과 뉴스 사이트의 헤드라인(표제)은 좁은 공간에 최대한 많은 정보를 담아야 하므로 일반 문장과 다른 규칙을 따릅니다. 관사(a, the)와 be동사가 빠지고, 이미 일어난 일도 현재시제로 쓰며, 미래의 일은 to + 동사원형으로, 수동태는 be 없이 과거분사만으로 나타냅니다. 또 axe(삭감하다), bid(시도), probe(조사), vow(맹세하다), slam(혹평하다)처럼 짧고 강한 단어를 즐겨 씁니다. 헤드라인을 정확히 읽으려면 빠진 단어를 머릿속으로 되살려 완전한 문장으로 바꾸는 연습이 필요합니다.",
    structure: {
      formulas: [
        "과거의 일 → 현재시제: Minister resigns = The minister has resigned.",
        "미래의 일 → to + 원형: President to visit Seoul = The president is going to visit Seoul.",
        "수동태 → 과거분사만: Three arrested = Three people have been arrested.",
        "관사·be동사 생략: Storm hits coast = A storm has hit the coast.",
      ],
      parts: [
        { label: "현재시제", ko: "방금 일어난 일 (has + p.p.의 의미)" },
        { label: "to + 동사원형", ko: "예정된 미래 (is going to / will)" },
        { label: "과거분사 단독", ko: "수동태 (has been / was + p.p.)" },
        { label: "짧은 단어", ko: "axe, bid, probe, vow, slam, quit, clash" },
      ],
      wordOrder: "헤드라인의 어순 자체는 '주어 + 동사 + 목적어'로 일반 문장과 같지만, 관사·be동사·조동사가 빠지므로 명사가 여러 개 연달아 나올 수 있습니다(Teacher pay row = a row about teachers' pay). 이럴 때는 마지막 명사가 중심이고 앞의 명사들이 그것을 꾸밉니다.",
    },
    explanation: [
      {
        heading: "시제가 바뀌는 세 가지 규칙",
        body:
          "헤드라인에서 가장 헷갈리는 것은 시제입니다. 첫째, 이미 일어난 일도 현재시제로 씁니다. 'Prime Minister resigns'는 '총리가 사임한다'가 아니라 '총리가 (방금) 사임했다'라는 뜻입니다. 현재시제가 사건을 더 생생하고 새롭게 느끼게 하기 때문입니다. 둘째, 앞으로 일어날 예정인 일은 'to + 동사원형'으로 씁니다. 'Mayor to open new bridge'는 '시장이 새 다리를 개통할 예정이다'라는 뜻으로, is going to 또는 will의 의미입니다. 셋째, 수동태는 be동사 없이 과거분사만 씁니다. 'Two injured in crash'는 'Two people were injured in a crash.'입니다. 과거분사 단독 형태를 능동의 과거시제로 잘못 읽으면 뜻이 완전히 달라지므로 주의해야 합니다.",
      },
      {
        heading: "생략되는 단어와 명사 덩어리",
        body:
          "헤드라인에서는 a, an, the 같은 관사와 is, are, has 같은 조동사, 그리고 종종 소유격까지 생략합니다. 'Storm hits east coast'는 'A storm has hit the east coast.'를 줄인 것입니다. 또 그 결과 명사가 여러 개 이어진 '명사 덩어리'가 자주 생깁니다. 'School lunch price rise'는 '학교 점심값 인상'이라는 뜻으로, 마지막 명사 rise가 중심이고 앞의 school lunch price가 그것을 꾸밉니다. 이런 헤드라인은 뒤에서부터 앞으로 거꾸로 읽으면 이해하기 쉽습니다. 콜론(:)은 '누가 말했다'를 나타내는 경우가 많습니다. 'Talks will continue: minister'는 '장관은 협상이 계속될 것이라고 말했다'라는 뜻입니다. 따옴표는 직접 인용이나 아직 확인되지 않은 주장을 나타냅니다.",
      },
      {
        heading: "헤드라인 특유의 짧은 단어",
        body:
          "헤드라인 작성자는 짧고 극적인 단어를 좋아합니다. axe는 '(일자리·서비스를) 없애다', bid는 '시도', probe는 '조사', vow는 '맹세하다', slam은 '혹평하다', quit은 '그만두다', clash는 '충돌하다', row는 '논쟁'(발음 /raʊ/), boost는 '증가·활성화'를 뜻합니다. 예를 들어 'Firm to axe 200 jobs'는 'The company is going to cut 200 jobs.'이고, 'MPs slam plan'은 'Members of parliament strongly criticised the plan.'입니다. 이 단어들은 일상 대화에서는 덜 쓰이거나 다른 뜻으로 쓰이므로, 헤드라인에서 만나면 기사 본문의 더 일반적인 표현과 연결해 이해하는 것이 좋습니다. 한국어 신문 제목이 '~해', '~키로'처럼 줄여 쓰는 것과 비슷한 원리입니다.",
      },
    ],
    examples: [
      { en: "Minister resigns over expenses row", ko: "장관, 경비 논란으로 사임 (= The minister has resigned …)", note: "현재시제 = 이미 일어난 일" },
      { en: "President to visit Seoul next week", ko: "대통령, 다음 주 서울 방문 예정", note: "to + 원형 = 미래" },
      { en: "Two injured in motorway crash", ko: "고속도로 사고로 2명 부상 (= were injured)", note: "과거분사 = 수동태" },
      { en: "Firm to axe 200 jobs", ko: "회사, 일자리 200개 감축 예정", note: "axe = 없애다" },
      { en: "Police launch probe into data leak", ko: "경찰, 데이터 유출 조사 착수", note: "probe = 조사" },
      { en: "City bid to host Games fails", ko: "도시의 경기 대회 유치 시도 실패", note: "bid = 시도" },
    ],
    mistakes: [
      { wrong: "'Two injured' = Two people injured someone.", right: "'Two injured' = Two people were injured.", why: "헤드라인의 과거분사 단독은 수동태입니다." },
      { wrong: "'Minister resigns' = The minister resigns every day.", right: "'Minister resigns' = The minister has (just) resigned.", why: "헤드라인의 현재시제는 방금 일어난 일을 나타냅니다." },
      { wrong: "'Mayor to open bridge' = The mayor opened the bridge.", right: "'Mayor to open bridge' = The mayor is going to open the bridge.", why: "to + 원형은 미래 예정입니다." },
      { wrong: "In an essay: 'Firm to axe jobs, which is bad.'", right: "In an essay: 'The company is planning to cut jobs, which is worrying.'", why: "헤드라인 문법은 제목에서만 씁니다. 본문과 에세이에서는 완전한 문장을 씁니다." },
    ],
    comparison: {
      title: "헤드라인 vs 완전한 문장",
      headers: ["헤드라인", "완전한 문장"],
      rows: [
        { a: "Minister resigns", b: "The minister has resigned." },
        { a: "Mayor to open bridge", b: "The mayor is going to open the bridge." },
        { a: "Three arrested after protest", b: "Three people were arrested after a protest." },
        { a: "Firm to axe jobs", b: "The company is going to cut jobs." },
      ],
      summary: "현재시제 = 이미 일어남, to + 원형 = 예정, 과거분사 = 수동. 빠진 관사와 be동사를 되살려 읽으세요.",
    },
  },
  {
    id: "news-reporting-verbs",
    level: "B2",
    title: "Reporting verbs in news",
    titleKo: "뉴스의 보도 동사 (claim, deny, confirm, urge …)",
    concept:
      "뉴스 기사는 사람들이 한 말을 끊임없이 전달합니다. 이때 said만 반복하지 않고 claim(주장하다), deny(부인하다), admit(인정하다), confirm(확인하다), reveal(밝히다), warn(경고하다), urge(촉구하다), allege(혐의를 제기하다) 같은 보도 동사를 씁니다. 이 동사들은 단순히 '말했다'가 아니라 말한 사람의 태도와 그 말이 얼마나 확실한지를 함께 전달합니다. 예를 들어 'The company claimed the product was safe.'는 회사가 그렇게 말했지만 기자는 그것이 사실인지 보증하지 않는다는 뉘앙스를 줍니다. 각 동사는 뒤에 오는 형태(that절, -ing, 목적어 + to부정사)가 정해져 있으므로 함께 외워야 합니다.",
    structure: {
      formulas: [
        "claim / confirm / reveal / admit + that절: The company confirmed that 50 jobs would go.",
        "deny / admit + -ing: He denied taking the money.",
        "urge / warn / advise + 목적어 + to부정사: Police urged drivers to stay at home.",
        "claim + to부정사: She claims to have seen the suspect.",
      ],
      parts: [
        { label: "said / stated", ko: "중립적인 전달" },
        { label: "claimed / alleged", ko: "주장 (사실인지 확인되지 않음)" },
        { label: "confirmed / revealed", ko: "사실로 확인됨 / 새로 밝혀짐" },
        { label: "denied / admitted", ko: "부인함 / 잘못을 인정함" },
      ],
      wordOrder: "보도 동사가 과거형일 때는 보통 시제를 한 단계 뒤로 옮깁니다(is → was, will → would). 단, 지금도 사실인 내용은 현재시제를 유지할 수 있습니다: Scientists warned that the ice is melting.",
    },
    explanation: [
      {
        heading: "동사가 전달하는 태도와 확실성",
        body:
          "같은 말을 전달하더라도 어떤 동사를 고르느냐에 따라 독자가 받는 인상이 크게 달라집니다. said와 stated는 중립적입니다. claimed는 '그렇게 주장했지만 사실인지는 모른다'는 거리를 두는 느낌을 주고, alleged는 범죄나 잘못에 대한 아직 증명되지 않은 혐의에 씁니다. 그래서 기사에서는 'the alleged attacker'(범인으로 지목된 사람)처럼 형용사 alleged를 써서 법적으로 조심합니다. 반대로 confirmed는 사실로 확인되었다는 뜻이고, revealed는 숨겨져 있던 정보가 처음 공개되었다는 뜻입니다. denied는 혐의나 주장을 부인하는 것이고, admitted는 잘못을 마지못해 인정하는 것입니다. 좋은 독자는 기자가 어떤 동사를 골랐는지 보고 그 정보가 얼마나 확실한지 판단합니다.",
      },
      {
        heading: "동사 뒤의 형태",
        body:
          "보도 동사는 뒤에 오는 형태가 정해져 있습니다. claim, confirm, reveal, announce, insist는 that절을 씁니다: 'The minister insisted that the plan was fair.' deny와 admit은 that절 외에 -ing도 씁니다: 'He denied stealing the documents.' 'She admitted making a mistake.' urge, warn, advise, encourage, call on은 '목적어 + to부정사'를 씁니다: 'Doctors urged people to get vaccinated.' 'Police warned drivers not to travel.' 부정은 to 앞에 not을 붙입니다. claim은 to부정사도 쓸 수 있는데, 과거의 일을 주장할 때는 완료부정사(to have + p.p.)를 씁니다: 'He claims to have met the president.' 한국어 화자는 'deny to do'나 'urge that people to'처럼 형태를 섞는 실수를 자주 합니다.",
      },
      {
        heading: "according to와 시제",
        body:
          "according to는 정보의 출처를 밝히는 가장 흔한 표현입니다: 'According to the police, the driver was not injured.' 그런데 according to 뒤에 자기 자신(me, my opinion)은 쓰지 않습니다. 자기 의견은 'In my opinion'이나 'I think'로 말합니다. 또 according to와 said를 한 문장에 겹쳐 쓰지 않습니다('According to the police, they said …' ✗). 보도 동사가 과거형이면 전달하는 내용의 시제를 보통 한 단계 과거로 옮깁니다: 'The company said it would close two factories.' 하지만 발표 내용이 지금도 사실이고 기사가 바로 보도하는 경우에는 현재시제를 그대로 두는 경우도 많습니다: 'The company says it will close two factories.' 뉴스에서는 says(현재형)를 써서 방금 나온 발언을 생생하게 전하기도 합니다.",
      },
    ],
    examples: [
      { en: "The company claimed that the product was completely safe.", ko: "회사는 그 제품이 완전히 안전하다고 주장했다.", note: "claim = 확인되지 않은 주장" },
      { en: "The minister denied knowing about the payments.", ko: "장관은 그 돈에 대해 알고 있었다는 것을 부인했다.", note: "deny + -ing" },
      { en: "Police urged drivers to avoid the area.", ko: "경찰은 운전자들에게 그 지역을 피하라고 촉구했다.", note: "urge + 목적어 + to" },
      { en: "The report revealed that thousands of files had been lost.", ko: "그 보고서는 수천 개의 파일이 분실되었다는 사실을 밝혔다.", note: "reveal = 새로 밝힘" },
      { en: "A spokesperson confirmed that the CEO would step down.", ko: "대변인은 CEO가 물러날 것이라고 확인했다.", note: "confirm = 사실 확인" },
      { en: "According to the report, sales fell by 12%.", ko: "보고서에 따르면 매출이 12% 떨어졌다.", note: "according to = 출처" },
    ],
    mistakes: [
      { wrong: "He denied to take the money.", right: "He denied taking the money.", why: "deny 뒤에는 -ing 또는 that절." },
      { wrong: "Police urged that drivers to stay at home.", right: "Police urged drivers to stay at home.", why: "urge + 목적어 + to부정사." },
      { wrong: "According to me, the plan is unfair.", right: "In my opinion, the plan is unfair.", why: "according to 뒤에 자신은 쓰지 않습니다." },
      { wrong: "According to the police, they said the road was closed.", right: "According to the police, the road was closed.", why: "according to와 said를 겹치지 않습니다." },
    ],
    comparison: {
      title: "보도 동사의 뉘앙스",
      headers: ["동사", "뉘앙스와 형태"],
      rows: [
        { a: "said / stated", b: "중립 · that절" },
        { a: "claimed / alleged", b: "확인 안 된 주장 · that절 / to부정사" },
        { a: "confirmed / revealed", b: "사실 확인 / 새로 공개 · that절" },
        { a: "denied / admitted", b: "부인 / 인정 · -ing 또는 that절" },
        { a: "urged / warned", b: "촉구 / 경고 · 목적어 + to부정사" },
      ],
      summary: "동사로 확실성과 태도를 전달하고, 동사마다 뒤의 형태를 함께 외우세요.",
    },
  },
  {
    id: "summarising-paraphrasing",
    level: "B2",
    title: "Summarising and paraphrasing",
    titleKo: "요약과 바꿔 쓰기",
    concept:
      "요약(summarising)은 긴 글의 핵심만 짧게 줄이는 것이고, 바꿔 쓰기(paraphrasing)는 같은 내용을 자신의 말로 다시 쓰는 것입니다. 두 기술 모두 시험의 요약 문제, 보고서, 이메일, 그리고 뉴스를 다른 사람에게 전할 때 꼭 필요합니다. 원문의 문장을 그대로 베끼면 요약도 바꿔 쓰기도 아닙니다. 핵심은 ① 동의어로 바꾸기, ② 품사 바꾸기(동사 → 명사), ③ 능동 ↔ 수동 바꾸기, ④ 문장 구조 바꾸기의 네 가지 방법을 조합해 뜻은 그대로 두고 표현을 바꾸는 것입니다. 요약에서는 여기에 더해 예시와 세부 내용을 빼고, 'The article argues that …' 같은 요약 표현으로 출처를 밝힙니다.",
    structure: {
      formulas: [
        "동의어: The price rose sharply → The cost increased dramatically.",
        "품사 바꾸기: Prices rose sharply → There was a sharp rise in prices.",
        "태 바꾸기: Researchers surveyed 2,000 people → 2,000 people were surveyed.",
        "요약 도입: The article argues / suggests / reports that …",
      ],
      parts: [
        { label: "The article argues that …", ko: "글쓴이의 주장 요약" },
        { label: "The writer suggests that …", ko: "조심스러운 제안 요약" },
        { label: "According to the report, …", ko: "출처를 밝힌 사실" },
        { label: "In short / Overall, …", ko: "전체 결론" },
      ],
      wordOrder: "요약문은 보통 '출처 + 보도 동사 + 핵심 주장'으로 시작하고, 주요 근거 한두 개를 덧붙인 뒤, 결론으로 끝냅니다. 원문의 순서를 그대로 따르지 않아도 됩니다. 중요한 것부터 씁니다.",
    },
    explanation: [
      {
        heading: "바꿔 쓰기의 네 가지 도구",
        body:
          "바꿔 쓰기에서 단어 몇 개만 동의어로 바꾸는 것은 충분하지 않습니다. 여러 방법을 함께 써야 자연스럽고 독창적인 문장이 됩니다. 첫째, 동의어를 씁니다: rise → increase, important → significant, show → indicate. 단, 동의어는 뜻과 격식이 정확히 맞아야 합니다. 둘째, 품사를 바꿉니다: 'Prices rose sharply' → 'There was a sharp rise in prices.' 동사를 명사로 바꾸면 글이 더 격식 있고 간결해집니다. 셋째, 능동과 수동을 바꿉니다: 'The government introduced the law in 2020.' → 'The law was introduced in 2020.' 넷째, 문장 구조를 바꿉니다: 'Although it was expensive, it sold well.' → 'It sold well despite its high price.' 고유명사, 숫자, 전문 용어(예: carbon dioxide)는 바꾸지 않고 그대로 씁니다.",
      },
      {
        heading: "요약하는 순서",
        body:
          "좋은 요약은 다음 순서로 만듭니다. 1단계: 원문을 끝까지 읽고 '이 글이 결국 말하려는 것은 무엇인가?'를 한 문장으로 정리합니다. 2단계: 그 주장을 뒷받침하는 핵심 근거 두세 개를 고릅니다. 예시, 일화, 반복되는 설명, 인용문은 대부분 뺍니다. 3단계: 원문을 보지 않고 자신의 말로 씁니다. 원문을 보면서 쓰면 문장을 베끼기 쉽습니다. 4단계: 원문과 비교해 뜻이 바뀌지 않았는지, 자신의 의견을 넣지 않았는지 확인합니다. 요약에는 'I think' 같은 개인 의견을 넣지 않습니다. 요약의 길이는 보통 원문의 4분의 1에서 3분의 1 정도가 적당합니다. 원문에 나온 숫자나 이름을 바꾸면 사실이 틀리게 되므로 그대로 둡니다.",
      },
      {
        heading: "요약에 쓰는 표현",
        body:
          "요약은 그것이 다른 사람의 생각이라는 것을 분명히 밝혀야 합니다. 그래서 'The article argues that …', 'The writer claims that …', 'According to the report, …', 'The author concludes that …' 같은 표현으로 시작합니다. 동사 선택은 원문의 태도를 반영해야 합니다. 원문이 강하게 주장하면 argues나 insists, 조심스럽게 제안하면 suggests, 사실을 보도하면 reports를 씁니다. 요약문 안에서는 보통 현재시제를 씁니다: 'The article argues …'(글은 지금도 그 주장을 하고 있으므로). 여러 근거를 연결할 때는 'It also points out that …', 'Furthermore, …', 'However, the writer admits that …'처럼 연결어를 씁니다. 마지막에는 'Overall, …'나 'In short, …'로 전체 결론을 정리합니다.",
      },
    ],
    examples: [
      { en: "Original: Prices rose sharply. → Paraphrase: There was a sharp increase in prices.", ko: "물가가 급격히 올랐다. → 물가가 급격히 상승했다.", note: "동사 → 명사 + 동의어" },
      { en: "Original: Researchers asked 2,000 adults. → Paraphrase: 2,000 adults were surveyed.", ko: "연구자들이 성인 2,000명에게 물었다. → 성인 2,000명이 조사되었다.", note: "능동 → 수동" },
      { en: "Original: Although it was expensive, it sold well. → Paraphrase: It sold well despite its high price.", ko: "비쌌지만 잘 팔렸다. → 높은 가격에도 잘 팔렸다.", note: "구조 바꾸기" },
      { en: "The article argues that social media has changed how news is shared.", ko: "그 기사는 소셜 미디어가 뉴스가 공유되는 방식을 바꾸었다고 주장한다.", note: "요약 도입" },
      { en: "According to the report, most readers get their news online.", ko: "보고서에 따르면 대부분의 독자는 온라인으로 뉴스를 접한다.", note: "출처 밝히기" },
      { en: "Overall, the writer concludes that readers should check sources carefully.", ko: "전반적으로 글쓴이는 독자가 출처를 꼼꼼히 확인해야 한다고 결론 내린다.", note: "결론" },
    ],
    mistakes: [
      { wrong: "Copying the original sentence and changing one word.", right: "Combining synonyms, word-form changes and new structure.", why: "한 단어만 바꾸면 바꿔 쓰기가 아니라 베끼기입니다." },
      { wrong: "The article argues that I think social media is bad.", right: "The article argues that social media can spread false information.", why: "요약에는 자신의 의견을 넣지 않습니다." },
      { wrong: "Original 2018 → Summary: 'a few years ago, about 2019'", right: "Original 2018 → Summary: 'in 2018'", why: "숫자와 고유명사는 바꾸지 않습니다." },
      { wrong: "The article argued that … and it says …", right: "The article argues that … It also says …", why: "요약문 안에서 시제를 일관되게(보통 현재) 씁니다." },
    ],
    comparison: {
      title: "요약 vs 바꿔 쓰기",
      headers: ["요약 (summary)", "바꿔 쓰기 (paraphrase)"],
      rows: [
        { a: "핵심만 남기고 짧게 줄임", b: "길이는 원문과 비슷함" },
        { a: "예시와 세부 내용을 뺌", b: "모든 내용을 유지함" },
        { a: "글 전체를 대상으로 함", b: "보통 한두 문장을 대상으로 함" },
        { a: "The article argues that …로 시작", b: "출처를 밝히고 표현만 바꿈" },
      ],
      summary: "둘 다 자신의 말로 쓰고, 뜻·숫자·이름은 바꾸지 않습니다.",
    },
  },
  ...extraGrammar,
];

export const grammarById = Object.fromEntries(grammarTopics.map((g) => [g.id, g]));
