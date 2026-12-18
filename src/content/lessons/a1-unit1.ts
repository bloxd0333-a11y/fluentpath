import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u1";

export const a1Unit1: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Greetings and introductions", titleKo: "인사와 자기소개 어휘",
    objective: "처음 만난 사람에게 인사하고 이름·출신·신분을 말하는 데 필요한 핵심 단어 6개를 문장 속에서 익힙니다.",
    vocabIds: ["hello", "name", "meet", "from", "student", "friend"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:meet"],
        prompt: "You meet someone for the first time. What do you say?",
        promptKo: "처음 만난 사람에게 하는 말은?",
        options: [
          { text: "Nice to meet you.", why: "처음 만났을 때 쓰는 표준 인사입니다." },
          { text: "Nice to see you again.", why: "again은 전에 만난 적이 있을 때 씁니다." },
          { text: "Goodbye.", why: "헤어질 때 하는 인사입니다." },
          { text: "See you later.", why: "'나중에 봐'라는 작별 인사입니다." },
        ],
        answer: 0,
        feedback: fb(
          "meet은 '처음 만나 알게 되다'라는 뜻이 있어서 첫 만남 인사에 씁니다.",
          "Nice to meet you = 첫 만남 / Nice to see you = 아는 사람",
          "이미 아는 사람에게는 meet 대신 see를 쓰세요.",
          "It was nice meeting you, Minho.", "만나서 반가웠어요, 민호 씨. (헤어질 때)",
        ),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:from"],
        sentence: "I'm ___ Korea.", hint: "출신",
        answers: ["from"],
        traps: { in: "in Korea는 '한국에 (있다/산다)'는 뜻입니다. 출신은 from.", of: "출신을 말할 때는 of를 쓰지 않습니다." },
        feedback: fb(
          "출신 국가나 도시는 'be from + 장소'로 말합니다.",
          "be from = ~출신이다",
          "질문도 같은 구조입니다: Where are you from?",
          "My parents are from Daegu.", "우리 부모님은 대구 출신이다.",
        ),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:student", "grammar:articles"],
        prompt: "Choose the correct sentence.",
        promptKo: "올바른 문장을 고르세요.",
        options: [
          { text: "I'm student.", why: "셀 수 있는 단수 명사(student) 앞에는 a가 필요합니다." },
          { text: "I'm a student.", why: "직업·신분은 'be + a/an + 명사'로 말합니다." },
          { text: "I student.", why: "be동사(am)가 빠졌습니다." },
          { text: "I'm an student.", why: "student는 자음 소리로 시작하므로 a를 씁니다." },
        ],
        answer: 1,
        feedback: fb(
          "영어에서 셀 수 있는 명사가 하나일 때는 a/an이 꼭 필요합니다. 한국어에는 이런 표시가 없어 자주 빠뜨립니다.",
          "be + a/an + 직업·신분 명사",
          "'나는 ___이다'를 영어로 말할 때 a/an부터 떠올리는 습관을 들이세요.",
          "She's an engineer.", "그녀는 엔지니어다. (모음 소리 앞에는 an)",
        ),
      },
      {
        id: `${U}-l1-e4`, type: "order", tags: ["vocab:name"],
        ko: "제 이름은 서준이에요.",
        words: ["is", "name", "Seojun", "My"],
        answers: ["My name is Seojun"],
        feedback: fb(
          "'My name'이 주어, is가 동사, Seojun이 보어입니다. 영어는 '주어 → 동사 → 보어' 순서입니다.",
          "주어 + be + 보어",
          "한국어처럼 '이에요'(동사)를 끝에 두지 말고 주어 바로 뒤에 두세요.",
          "Her name is Yuna.", "그녀의 이름은 유나다.",
        ),
      },
      {
        id: `${U}-l1-e5`, type: "translate", direction: "ko-en", tags: ["vocab:friend"],
        source: "이쪽은 내 친구 지호야.",
        answers: ["This is my friend Jiho", "This is my friend, Jiho", "This is Jiho, my friend", "This is my friend Jiho."],
        feedback: fb(
          "사람을 소개할 때는 'This is + 사람'을 씁니다. 사람을 가리키지만 he가 아니라 this를 씁니다.",
          "This is ~ (사람 소개)",
          "소개할 때 'He is my friend'보다 'This is my friend'가 자연스럽습니다.",
          "This is my teacher, Ms. Park.", "이분은 우리 선생님 박 선생님이에요.",
        ),
      },
      {
        id: `${U}-l1-e6`, type: "listen", tags: ["vocab:hello", "listening"], mode: "type",
        audio: "Hello, my name is Daniel.",
        answers: ["Hello, my name is Daniel", "Hello my name is Daniel"],
        feedback: fb(
          "'my name is'는 빠르게 말하면 [마이네이미즈]처럼 이어 들립니다. name의 /m/과 is가 연결되기 때문입니다.",
          "연음: name is → [neɪmɪz]",
          "들리는 소리를 단어 단위로 나누는 연습을 하세요: my / name / is.",
          "Hi, I'm Daniel.", "안녕, 나는 대니얼이야.",
        ),
      },
      {
        id: `${U}-l1-e7`, type: "mcq", tags: ["vocab:friend"],
        prompt: "'친구를 사귀다' in English is…",
        options: [
          { text: "make a friend with", why: "친구 관계는 두 사람 이상이므로 friends(복수)를 씁니다." },
          { text: "make friends with", why: "정답입니다. make friends (with someone)." },
          { text: "do friends", why: "do는 friends와 함께 쓰지 않습니다." },
          { text: "get a friend", why: "자연스러운 연어(collocation)가 아닙니다." },
        ],
        answer: 1,
        feedback: fb(
          "친구가 되는 것은 서로의 관계이므로 항상 복수형 friends를 씁니다.",
          "make friends (with) = 친구를 사귀다",
          "단어 하나보다 'make friends' 같은 덩어리(연어)로 외우세요.",
          "It's easy to make friends at university.", "대학에서는 친구를 사귀기 쉽다.",
        ),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 1, passAccuracy: 0.7,
    title: "The verb be", titleKo: "be동사 am / is / are",
    objective: "주어에 맞는 be동사를 골라 긍정문·부정문·의문문을 만들 수 있습니다.",
    grammarTopicId: "be-verb",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:be-verb"],
        sentence: "She ___ my sister.", answers: ["is"],
        traps: { are: "are는 you, we, they와 복수 주어에 씁니다.", am: "am은 I와만 씁니다." },
        feedback: fb("주어 she는 3인칭 단수이므로 is를 씁니다.", "he / she / it → is", "주어를 먼저 보고 I(am) / 3인칭 단수(is) / 나머지(are)로 분류하세요.", "My brother is a nurse.", "우리 형은 간호사다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:be-verb"],
        prompt: "My parents ___ teachers.",
        options: [
          { text: "is", why: "parents는 복수 명사이므로 is가 아닙니다." },
          { text: "am", why: "am은 I에만 씁니다." },
          { text: "are", why: "복수 주어(parents)에는 are." },
          { text: "be", why: "현재시제 문장에서 원형 be를 그대로 쓰지 않습니다." },
        ],
        answer: 2,
        feedback: fb("My parents는 두 사람, 즉 복수이므로 are가 맞습니다.", "복수 주어 → are", "명사 끝의 -s를 확인하면 복수 여부를 빠르게 알 수 있습니다.", "The children are in the park.", "아이들은 공원에 있다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:be-verb"],
        sentence: "I tired today.",
        answers: ["I am tired today", "I'm tired today"],
        feedback: fb("tired(피곤한)는 형용사라서 혼자 서술어가 될 수 없습니다. am이 필요합니다.", "주어 + be + 형용사", "'피곤해, 배고파, 행복해' 같은 상태 표현에는 be동사를 꼭 넣으세요.", "We're hungry.", "우리 배고파."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:be-verb"],
        instruction: "의문문으로 바꾸세요.",
        source: "You are a student.",
        answers: ["Are you a student?", "Are you a student"],
        feedback: fb("be동사 의문문은 be동사를 주어 앞으로 옮기면 됩니다. do를 쓰지 않습니다.", "Be + 주어 + ~?", "'Do you are…?'처럼 do와 be를 함께 쓰지 마세요.", "Is your office near here?", "사무실이 이 근처에 있어요?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:be-verb"],
        instruction: "부정문으로 바꾸세요 (줄임말 사용 가능).",
        source: "He is at home.",
        answers: ["He is not at home", "He isn't at home", "He's not at home"],
        feedback: fb("부정문은 be동사 바로 뒤에 not을 붙입니다.", "주어 + be + not", "isn't와 's not 둘 다 맞습니다.", "They aren't busy now.", "그들은 지금 바쁘지 않다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:be-verb"],
        prompt: "\"Are you Korean?\" — Choose the correct short answer.",
        options: [
          { text: "Yes, I'm.", why: "짧은 대답의 끝에서는 줄임말을 쓰지 않습니다." },
          { text: "Yes, I am.", why: "정답입니다." },
          { text: "Yes, I do.", why: "be동사 질문에는 do로 대답하지 않습니다." },
          { text: "Yes, I are.", why: "I에는 am을 씁니다." },
        ],
        answer: 1,
        feedback: fb("be동사로 물으면 be동사로 대답하고, 문장 끝에 오는 am은 줄이지 않습니다.", "Yes, I am. / No, I'm not.", "부정 대답은 줄여도 됩니다: No, I'm not.", "Is she your boss? — Yes, she is.", "그녀가 당신 상사예요? — 네, 맞아요."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:be-verb"],
        source: "우리는 서울 출신이 아니야.",
        answers: ["We are not from Seoul", "We aren't from Seoul", "We're not from Seoul"],
        feedback: fb("주어 we → are, 부정이므로 are not, 출신은 from.", "We are not from ~", "부정문에서도 be동사를 빠뜨리지 마세요: We not from ✗", "I'm not from here.", "저는 여기 사람이 아니에요."),
      },
      {
        id: `${U}-l2-e8`, type: "correct", tags: ["grammar:be-verb", "grammar:be-vs-verb"],
        sentence: "I am like coffee.",
        answers: ["I like coffee"],
        feedback: fb("like는 일반동사이므로 be동사와 함께 쓰지 않습니다. 한 문장에 동사는 하나입니다.", "be동사 ↔ 일반동사, 둘 중 하나만", "'~를 좋아해요'의 '요'를 am으로 옮기지 마세요.", "She likes K-dramas.", "그녀는 한국 드라마를 좋아한다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: /r/ and /l/", titleKo: "발음: /r/ 과 /l/",
    objective: "/r/과 /l/을 듣고 구별하며, 혀의 위치를 바꿔 두 소리를 정확히 낼 수 있습니다.",
    pronunciationId: "r-vs-l",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:r-l", "listening"],
        audio: "right", options: ["right", "light"], answers: ["right"],
        feedback: fb("/r/은 혀가 입천장에 닿지 않아 소리가 '둥글고 흐릿하게' 시작합니다.", "/r/ = 혀가 닿지 않음", "입술이 살짝 앞으로 나오는 소리를 찾아보세요.", "Turn right at the corner.", "모퉁이에서 오른쪽으로 도세요."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:r-l", "listening"],
        audio: "play", options: ["pray", "play"], answers: ["play"],
        feedback: fb("/l/은 혀끝이 윗잇몸에 붙어 있어 소리가 또렷하고 '맑게' 들립니다.", "/l/ = 혀끝이 윗잇몸에 닿음", "pl-, pr- 같은 자음 묶음에서 두 번째 자음에 집중하세요.", "Let's play tennis.", "테니스 치자."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:r-l", "listening"],
        audio: "I need to collect the boxes.", options: ["correct", "collect"], answers: ["collect"],
        feedback: fb("문장 속에서도 강세 음절의 /l/이 또렷하게 들립니다: col-LECT.", "collect /kəˈlekt/ vs correct /kəˈrekt/", "문맥(boxes)도 힌트가 됩니다. 상자를 '모은다'가 자연스럽습니다.", "She collects old stamps.", "그녀는 오래된 우표를 모은다."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:r-l"],
        prompt: "Where is your tongue when you say /l/ as in 'light'?",
        promptKo: "'light'의 /l/을 낼 때 혀의 위치는?",
        options: [
          { text: "Touching the ridge behind the top teeth", why: "정답. 혀끝을 윗니 뒤 잇몸에 붙입니다." },
          { text: "Not touching anything, pulled back", why: "이것은 /r/의 혀 위치입니다." },
          { text: "Between the teeth", why: "이것은 th(/θ/, /ð/)의 위치입니다." },
          { text: "Touching the lower lip", why: "아랫입술은 /f/, /v/에서 윗니와 닿습니다." },
        ],
        answer: 0,
        feedback: fb("/l/은 혀끝이 닿는 소리, /r/은 닿지 않는 소리입니다. 이것이 두 소리의 핵심 차이입니다.", "/l/ 접촉 vs /r/ 비접촉", "거울을 보며 light와 right를 번갈아 말해 보세요.", "Let me look.", "내가 볼게."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:r-l", "speaking"],
        target: "really",
        feedback: fb("really는 /r/로 시작해 /l/로 이어지므로 두 혀 위치를 모두 연습할 수 있습니다.", "/ˈrɪəli/", "첫소리에서 혀를 붙이지 말고, 'li'에서 혀끝을 붙이세요.", "Really? That's great!", "정말? 잘됐다!"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:r-l", "speaking"],
        target: "The road is long.",
        feedback: fb("road(/r/)와 long(/l/)이 한 문장에 있어 대비 연습에 좋습니다.", "road /roʊd/ · long /lɔːŋ/", "천천히 말한 뒤 자연스러운 속도로 올려 보세요.", "The rice is ready.", "밥 다 됐어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Introduce yourself", titleKo: "자기소개 듣고 말하기",
    objective: "짧은 자기소개를 듣고 핵심 정보를 파악한 뒤, 자신을 2~3문장으로 소개할 수 있습니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:be-verb"],
        audio: "I'm from Canada.",
        answers: ["I'm from Canada", "I am from Canada"],
        feedback: fb("I'm은 [아임]으로 짧게 들립니다. I am의 줄임말입니다.", "I'm = I am", "줄임말을 듣는 데 익숙해지면 듣기 속도가 크게 빨라집니다.", "We're from Japan.", "우리는 일본에서 왔어요."),
      },
      {
        id: `${U}-l4-e2`, type: "read", tags: ["reading"],
        passage: "Hi! My name is Sofia. I'm from Spain, but I live in Seoul now. I'm a student at a language school. My best friend here is Hana. She is from Jeonju.",
        question: "Where does Sofia live now?",
        options: [
          { text: "In Spain", why: "Spain은 출신 국가입니다 (I'm from Spain)." },
          { text: "In Seoul", why: "정답: 'I live in Seoul now.'" },
          { text: "In Jeonju", why: "전주는 친구 하나의 출신지입니다." },
        ],
        answer: 1,
        feedback: fb("from은 출신, live in은 현재 사는 곳입니다. but이 두 정보를 대조합니다.", "be from (출신) vs live in (거주)", "but, now 같은 단어는 정보가 바뀌는 신호입니다.", "I'm from Gwangju, but I work in Seoul.", "저는 광주 출신이지만 서울에서 일해요."),
      },
      {
        id: `${U}-l4-e3`, type: "read", tags: ["reading"],
        passage: "Hi! My name is Sofia. I'm from Spain, but I live in Seoul now. I'm a student at a language school. My best friend here is Hana. She is from Jeonju.",
        question: "Who is Hana?",
        options: [
          { text: "Sofia's teacher", why: "글에 선생님이라는 정보는 없습니다." },
          { text: "Sofia's best friend", why: "정답: 'My best friend here is Hana.'" },
          { text: "A student from Spain", why: "스페인 출신은 소피아입니다." },
        ],
        answer: 1,
        feedback: fb("'My best friend here is Hana'에서 here는 서울(지금 사는 곳)을 가리킵니다.", "best friend = 가장 친한 친구", "대명사(She)가 누구를 가리키는지 바로 앞 문장에서 찾으세요.", "My best friend is very funny.", "내 가장 친한 친구는 정말 웃기다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-verb"],
        target: "Introduce yourself: say your name and where you are from.",
        promptKo: "이름과 출신을 말하며 자기소개를 해 보세요.",
        requirements: [
          { pattern: "\\b(my name is|i am|i'm)\\b", label: "이름 말하기 (My name is… / I'm…)" },
          { pattern: "\\bfrom\\b", label: "출신 말하기 (I'm from…)" },
        ],
        feedback: fb("자기소개의 기본 틀은 'My name is ___. I'm from ___.'입니다.", "My name is ~. I'm from ~.", "마이크를 쓸 수 없으면 직접 입력해도 같은 기준으로 확인합니다.", "Hi, I'm Jun. I'm from Ulsan, and I'm a designer.", "안녕하세요, 저는 준이에요. 울산 출신이고 디자이너예요."),
      },
      {
        id: `${U}-l4-e5`, type: "write", tags: ["writing", "grammar:be-verb"],
        prompt: "Write 2–3 sentences about a friend.",
        promptKo: "친구 한 명을 2~3문장으로 소개해 보세요 (이름, 출신, 직업/신분).",
        minWords: 10,
        requirements: [
          { pattern: "\\b(is|'s)\\b", label: "be동사 is 사용" },
          { pattern: "\\b(friend)\\b", label: "friend라는 단어 사용" },
        ],
        sample: "This is my friend Minseo. She is from Suwon. She is a nurse, and she is very kind.",
        feedback: fb("친구는 3인칭 단수이므로 be동사는 is입니다. 직업 앞에는 a/an을 넣으세요.", "He/She is + a/an + 직업", "쓴 문장의 동사를 하나씩 확인해 주어와 맞는지 점검하세요.", "My friend Tom is a chef.", "내 친구 톰은 요리사다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 2, passAccuracy: 0.75,
    title: "Unit 1 exam", titleKo: "1단원 시험",
    objective: "인사·자기소개 어휘, be동사, /r/·/l/ 구별을 종합적으로 확인합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:be-verb"], sentence: "They ___ from Vietnam.", answers: ["are"],
        traps: { is: "They는 복수입니다." },
        feedback: fb("they → are", "복수 주어 → are", "대명사 표를 떠올리세요: I am / he·she·it is / you·we·they are.", "They're my classmates.", "그들은 내 반 친구들이다."),
      },
      {
        id: `${U}-ex-e2`, type: "correct", tags: ["grammar:be-verb", "grammar:articles"], sentence: "He is engineer.",
        answers: ["He is an engineer", "He's an engineer"],
        feedback: fb("직업 명사 앞에는 a/an이 필요하고, engineer는 모음 소리로 시작해 an을 씁니다.", "an + 모음 소리", "철자가 아니라 '소리'를 기준으로 a/an을 고릅니다: an hour, a university.", "She's an architect.", "그녀는 건축가다."),
      },
      {
        id: `${U}-ex-e3`, type: "mcq", tags: ["vocab:meet"], prompt: "You see your colleague again after a holiday. What do you say?",
        options: [
          { text: "Nice to meet you!", why: "처음 만난 사람에게 하는 말입니다." },
          { text: "Nice to see you!", why: "정답. 이미 아는 사람을 다시 볼 때 씁니다." },
          { text: "What's your name?", why: "이미 아는 동료에게는 어색합니다." },
        ],
        answer: 1,
        feedback: fb("이미 아는 사람과의 만남에는 see를 씁니다.", "meet (첫 만남) vs see (재회)", "헤어질 때는 'Nice seeing you!'도 자주 씁니다.", "Good to see you again!", "다시 만나서 반가워요!"),
      },
      {
        id: `${U}-ex-e4`, type: "order", tags: ["grammar:be-verb"], ko: "너의 선생님은 캐나다 출신이니?",
        words: ["your", "from", "Is", "teacher", "Canada"], answers: ["Is your teacher from Canada"],
        feedback: fb("의문문은 Is가 맨 앞, 그 다음 주어 your teacher, 그리고 from Canada.", "Is + 주어 + from ~?", "주어가 두 단어(your teacher)여도 하나의 덩어리입니다.", "Are your parents from Seoul?", "부모님이 서울 출신이세요?"),
      },
      {
        id: `${U}-ex-e5`, type: "listen", mode: "choose", tags: ["pron:r-l", "listening"], audio: "load", options: ["road", "load"], answers: ["load"],
        feedback: fb("혀끝이 닿는 또렷한 첫소리 → /l/ load.", "/l/ vs /r/", "첫소리 직전의 '혀가 붙는 느낌'에 귀를 기울이세요.", "Can you help me load the car?", "차에 짐 싣는 것 좀 도와줄래?"),
      },
      {
        id: `${U}-ex-e6`, type: "translate", direction: "en-ko", tags: ["vocab:friend"], source: "She is my best friend.",
        answers: ["그녀는 나의 가장 친한 친구이다", "그녀는 내 가장 친한 친구야", "그녀는 내 제일 친한 친구야", "그녀는 나의 가장 친한 친구야", "그녀는 내 가장 친한 친구다", "걔는 내 베프야", "그녀는 내 베프야", "그녀는 제 가장 친한 친구예요"],
        feedback: fb("best friend는 '가장 친한 친구'라는 뜻의 하나의 표현입니다.", "best friend = 가장 친한 친구", "구어에서는 '베프'라고도 옮길 수 있습니다.", "We've been best friends since we were ten.", "우리는 열 살 때부터 단짝이다."),
      },
      {
        id: `${U}-ex-e7`, type: "transform", tags: ["grammar:be-verb"], instruction: "주어를 She로 바꾸세요.", source: "I am a student.",
        answers: ["She is a student", "She's a student"],
        feedback: fb("주어가 I → She로 바뀌면 am → is로 바꿔야 합니다.", "주어-동사 일치", "주어를 바꿀 때마다 동사가 따라 바뀌는지 확인하세요.", "He is a student, too.", "그도 학생이다."),
      },
      {
        id: `${U}-ex-e8`, type: "mcq", tags: ["grammar:be-verb"], prompt: "Which question is correct?",
        options: [
          { text: "Do you are happy?", why: "be동사 의문문에 do를 쓰지 않습니다." },
          { text: "Are you happy?", why: "정답입니다." },
          { text: "You are happy?", why: "억양으로 묻는 구어체는 가능하지만 문법적인 의문문 형태는 아닙니다." },
          { text: "Is you happy?", why: "you에는 are를 씁니다." },
        ],
        answer: 1,
        feedback: fb("be동사를 주어 앞으로 옮기면 의문문이 됩니다.", "Are + you + ~?", "'Do'는 일반동사 의문문에만 씁니다.", "Are they ready?", "그들 준비됐어?"),
      },
    ],
  },
];
