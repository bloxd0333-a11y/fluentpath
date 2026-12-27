import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u13";

const INTERVIEW =
  "FIVE QUESTIONS FOR… CHEF LEE DA-EUN\nQ: Where do you work?\nA: At my own small restaurant in Jeonju. It's called Bap & Story.\nQ: How often do you cook at home?\nA: Almost never! I cook twelve hours a day at work, so at home my husband cooks.\nQ: Who taught you to cook?\nA: My grandmother. She lived next door when I was a child.\nQ: Which dish is your favourite?\nA: Bibimbap, of course — I'm from Jeonju!\nQ: Why did you become a chef?\nA: Because I love watching people's faces when they taste something delicious.";

export const a1Unit13: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Question words", titleKo: "의문사",
    objective: "which, whose, why, how often, how long, how far 같은 의문사의 뜻과 대답 방식을 익힙니다.",
    vocabIds: ["which", "whose", "why", "how-often", "how-long", "how-far"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:whose"], prompt: "\"___ bag is this?\" — \"It's Mina's.\"",
        options: [
          { text: "Who's", why: "Who's = Who is. 소유를 묻지 않습니다." },
          { text: "Whose", why: "정답. 누구의 → whose." },
          { text: "Which", why: "Which는 선택을 묻습니다." },
        ],
        answer: 1,
        feedback: fb("소유를 묻는 의문사는 whose. 대답에 's(Mina's)가 나오면 whose 질문입니다.", "Whose + 명사 + is this?", "who's와 whose는 발음이 같으니 문맥으로 구별하세요.", "Whose turn is it?", "누구 차례야?"),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:how-often"], sentence: "How ___ do you visit your grandparents? — Once a month.",
        answers: ["often"], traps: { many: "대답이 빈도(once a month)이므로 how often.", long: "how long은 기간을 묻습니다." },
        feedback: fb("빈도를 물으면 How often, 대답은 once/twice a …, every ….", "How often …? — Once a month.", "often의 t는 보통 묵음.", "How often do you eat out?", "얼마나 자주 외식해?"),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:how-far"], prompt: "\"___ is the beach from your hotel?\" — \"About 500 metres.\"",
        options: [
          { text: "How long", why: "거리 질문에는 how far가 자연스럽습니다." },
          { text: "How far", why: "정답." },
          { text: "How much", why: "how much는 가격·양을 묻습니다." },
        ],
        answer: 1,
        feedback: fb("거리 = how far. 대답은 거리나 걸리는 시간.", "How far is …?", "It's not far. = 멀지 않아.", "How far is it to the airport?", "공항까지 얼마나 멀어?"),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:how-long"], sentence: "How long time does it take to get there?",
        answers: ["How long does it take to get there", "How long does it take to get there?"],
        feedback: fb("how long 자체가 '얼마 동안'이라 time을 붙이지 않습니다.", "How long does it take …?", "How much time …?은 가능합니다.", "How long does the flight take?", "비행시간이 얼마나 걸려?"),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:which"], prompt: "Choose the best question word: \"___ size do you want, small or large?\"",
        options: [
          { text: "What", why: "선택지가 주어진 경우에는 which가 더 자연스럽습니다." },
          { text: "Which", why: "정답. 정해진 선택지 중 고르기." },
          { text: "Whose", why: "소유를 묻지 않습니다." },
        ],
        answer: 1,
        feedback: fb("정해진 선택지(small or large) 중에서 고를 때는 which.", "Which …, A or B?", "열린 질문은 what: What size are you?", "Which way is the exit?", "출구가 어느 쪽이에요?"),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:why"], ko: "왜 영어를 공부하고 있어요?",
        words: ["Why", "are", "you", "studying", "English"], answers: ["Why are you studying English"],
        feedback: fb("현재진행형 질문: Why + are + 주어 + -ing?", "Why are you …ing?", "대답은 Because …", "Why are you smiling?", "왜 웃고 있어?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:how-long"], source: "여기서 역까지 걸어서 얼마나 걸려요?",
        answers: ["How long does it take to walk to the station from here?", "How long does it take to walk to the station?", "How long does it take to the station on foot?", "How long does it take to walk from here to the station?", "How long does it take to get to the station on foot from here?", "How long does it take to get to the station on foot?"],
        feedback: fb("소요 시간: How long does it take to + 동사?", "How long does it take to walk to …?", "on foot = 걸어서.", "How long does it take by bus?", "버스로 얼마나 걸려요?"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Wh- questions", titleKo: "의문사 의문문",
    objective: "의문사 + 조동사(be/do/can) + 주어 + 동사 어순으로 정보를 묻고, 시제와 주어에 맞는 조동사를 고릅니다.",
    grammarTopicId: "wh-questions",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:wh-questions"], sentence: "Where you live?",
        answers: ["Where do you live", "Where do you live?"],
        feedback: fb("일반동사 질문에는 do/does/did가 필요합니다.", "Where do you live?", "Wh- + 조동사 + 주어 + 동사.", "What do you do?", "무슨 일 하세요?"),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:wh-questions", "grammar:do-does"], sentence: "What time ___ your sister get up?",
        answers: ["does"], traps: { do: "your sister는 3인칭 단수 → does.", is: "get up은 일반동사라 does." },
        feedback: fb("3인칭 단수 주어 → does + 동사원형.", "What time does she get up?", "does를 쓰면 get에 -s가 붙지 않습니다.", "Where does he work?", "그는 어디서 일해?"),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:wh-questions"], prompt: "Choose the correct question.",
        options: [
          { text: "Where do you are from?", why: "be동사 문장에는 do를 쓰지 않습니다." },
          { text: "Where are you from?", why: "정답." },
          { text: "Where you are from?", why: "be동사가 주어 앞에 와야 합니다." },
        ],
        answer: 1,
        feedback: fb("be동사 질문: Wh- + be + 주어?", "Where are you from?", "be와 do를 같이 쓰지 않습니다.", "How old is your brother?", "남동생 몇 살이야?"),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:wh-questions"], instruction: "밑줄 친 부분(in Daejeon)을 묻는 질문을 만드세요.",
        source: "She works in Daejeon.", answers: ["Where does she work?", "Where does she work"],
        feedback: fb("장소 → Where, 3인칭 단수 → does, works → work.", "Where does she work?", "-s가 does로 옮겨 갑니다.", "He lives in Incheon. → Where does he live?", "그는 인천에 산다."),
      },
      {
        id: `${U}-l2-e5`, type: "fill", tags: ["grammar:wh-questions"], sentence: "When ___ you start your new job? — Next Monday.",
        answers: ["can", "do", "will", "did"], traps: { are: "start는 일반동사라 be동사를 쓰지 않습니다." },
        feedback: fb("일반동사 질문의 조동사는 do/does/did/can/will 중 의미에 맞게.", "When do/can you start?", "Next Monday처럼 미래 대답에는 will이나 do 모두 가능합니다.", "When can you come?", "언제 올 수 있어?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:wh-questions"], ko: "주말에 보통 뭐 해?",
        words: ["What", "do", "you", "usually", "do", "on", "weekends"], answers: ["What do you usually do on weekends"],
        feedback: fb("첫 do는 조동사, 둘째 do는 '하다'라는 본동사. 빈도부사는 본동사 앞.", "What do you usually do …?", "do가 두 번 나와도 틀린 게 아닙니다.", "What does he usually eat for breakfast?", "그는 아침에 보통 뭘 먹어?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:wh-questions"], source: "어제 왜 학교에 안 왔어?",
        answers: ["Why didn't you come to school yesterday?", "Why didn't you come to school yesterday", "Why did you not come to school yesterday?"],
        feedback: fb("과거 부정 질문: Why didn't + 주어 + 동사원형?", "Why didn't you come …?", "came이 아니라 come(원형).", "Why didn't you call me?", "왜 전화 안 했어?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: question intonation", titleKo: "발음: 의문문 억양",
    objective: "Wh- 의문문은 끝을 내리고(↘) Yes/No 의문문은 끝을 올리는(↗) 억양을 구별해 말하고 듣습니다.",
    pronunciationId: "question-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:question-intonation"], prompt: "In a normal question, 'Where do you live?' usually ends…",
        options: [
          { text: "going down ↘", why: "정답. Wh- 의문문은 보통 내립니다." },
          { text: "going up ↗", why: "끝을 올리면 되묻거나 놀라는 느낌이 됩니다." },
        ],
        answer: 0,
        feedback: fb("Wh- 의문문은 마지막 내용어에서 내립니다.", "Where do you LIVE? ↘", "한국어 습관처럼 올리지 않도록 주의.", "What's your NAME? ↘", "이름이 뭐예요?"),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:question-intonation"], prompt: "Which question usually ends going UP ↗?",
        options: [
          { text: "What time is it?", why: "Wh- 의문문 → 내림." },
          { text: "Are you hungry?", why: "정답. Yes/No 의문문 → 올림." },
          { text: "Why are you sad?", why: "Wh- 의문문 → 내림." },
        ],
        answer: 1,
        feedback: fb("Yes/No 의문문(be/do/can으로 시작)은 끝을 올립니다.", "Are you HUN-gry? ↗", "대답이 Yes/No인지 먼저 생각하세요.", "Do you like it? ↗", "마음에 들어?"),
      },
      {
        id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:question-intonation", "speaking"],
        target: "Where are you from?",
        feedback: fb("FROM에서 높게 시작해 끝까지 내리세요.", "Where are you FROM? ↘", "Where are you는 [웨어류]로 빠르게.", "What do you do? ↘", "무슨 일 하세요?"),
      },
      {
        id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:question-intonation", "speaking"],
        target: "Do you live near here?",
        feedback: fb("HERE에서 낮게 시작해 끝을 올리세요.", "Do you live near HERE? ↗", "Do you는 [두유] 또는 [쥬]로 약하게.", "Can you help me? ↗", "도와줄 수 있어?"),
      },
      {
        id: `${U}-l3-e5`, type: "listen", mode: "choose", tags: ["pron:question-intonation", "listening"],
        audio: "Tea or coffee?", options: ["The speaker offers two choices.", "The speaker asks a yes/no question.", "The speaker is angry."], answers: ["The speaker offers two choices."],
        feedback: fb("선택 의문문은 앞 선택지에서 올리고(↗) 마지막 선택지에서 내립니다(↘).", "TEA ↗ or COF-fee? ↘", "끝까지 올리면 '차나 커피 같은 거 마실래?'(Yes/No)로 들립니다.", "Red ↗ or blue? ↘", "빨강 아니면 파랑?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:question-intonation", "speaking"],
        target: "Would you like tea or coffee?",
        feedback: fb("tea에서 올리고 coffee에서 내립니다.", "… TEA ↗ or COF-fee ↘?", "Would you는 [우쥬]로 이어집니다.", "Is it Monday or Tuesday?", "월요일이야 화요일이야?"),
      },
      {
        id: `${U}-l3-e7`, type: "listen", mode: "type", tags: ["pron:question-intonation", "listening"],
        audio: "How often do you go there?", answers: ["How often do you go there?", "How often do you go there"],
        feedback: fb("How often do you는 [하우오펀두유]로 빠르게, THERE에서 내림.", "How OF-ten do you go THERE? ↘", "often의 t는 묵음.", "How long do you stay there?", "거기 얼마나 머물러?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: interview a classmate", titleKo: "말하기: 친구 인터뷰",
    objective: "새 친구를 인터뷰하듯 다양한 의문사로 질문을 만들고, 자연스러운 억양으로 묻습니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:wh-questions"],
        target: "What do you do in your free time?",
        feedback: fb("What do you do는 [와루유두]로 이어지고, FREE TIME에서 내림.", "What do you do in your FREE time? ↘", "첫 do는 약하게, 둘째 do는 조금 강하게.", "What do you do at weekends?", "주말에 뭐 해?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wh-questions"],
        target: "Ask me where I live.", promptKo: "상대가 어디 사는지 묻는 질문을 하세요.",
        requirements: [
          { pattern: "^\\s*where do you live\\b", label: "Where do you live?" },
        ],
        feedback: fb("Where + do + you + live?", "Where do you live?", "Where you live? ✗ (do 빠짐)", "Where do you work?", "어디서 일해요?"),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:how-often"],
        target: "I play badminton.", promptKo: "상대가 배드민턴을 얼마나 자주 치는지 물어보세요.",
        requirements: [
          { pattern: "\\bhow often do you\\b", label: "How often do you …?" },
        ],
        feedback: fb("빈도 질문: How often do you play (it)?", "How often do you play?", "대답 예: Twice a week.", "How often do you practise?", "얼마나 자주 연습해?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wh-questions"],
        target: "I started learning the piano last year.", promptKo: "왜 피아노를 배우기 시작했는지 Why로 물어보세요.",
        requirements: [
          { pattern: "^\\s*why did you\\b", label: "Why did you …?" },
        ],
        feedback: fb("과거 일의 이유: Why did you + 동사원형?", "Why did you start (learning the piano)?", "started가 아니라 start.", "Why did you choose this school?", "왜 이 학교를 골랐어?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wh-questions"],
        target: "Now ask me two different questions about my family.", promptKo: "가족에 관해 서로 다른 의문사로 질문 두 개를 하세요. 예: How many …? / What does your … do?",
        requirements: [
          { pattern: "\\b(what|who|where|when|why|which|whose|how)\\b[\\s\\S]*\\?[\\s\\S]*\\b(what|who|where|when|why|which|whose|how)\\b|\\b(what|who|where|when|why|which|whose|how)\\b[\\s\\S]+\\b(and|also)\\b[\\s\\S]+\\b(what|who|where|when|why|which|whose|how)\\b", label: "의문사 질문 2개" },
          { pattern: "\\b(family|brother|sister|parents|mother|mum|mom|father|dad|siblings|grandparents|children|kids)\\b", label: "가족 관련 단어" },
        ],
        feedback: fb("가족 질문: How many brothers and sisters do you have? / What does your mum do?", "How many …? / What does your … do?", "질문마다 조동사를 확인하세요.", "Where do your parents live?", "부모님은 어디 사셔?"),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:wh-questions"],
        audio: "Who did you meet at the party? I met Jun's cousin.", options: ["The speaker met Jun's cousin.", "Jun's cousin met nobody.", "Jun met the speaker's cousin."], answers: ["The speaker met Jun's cousin."],
        feedback: fb("Who did you meet? = 네가 누구를 만났니?(목적어 질문)", "Who did you meet? — I met …", "대답의 주어 I가 만난 사람입니다.", "Who did you see? — I saw Mina.", "누구 봤어? — 미나 봤어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Personal information", titleKo: "개인 정보 어휘",
    objective: "서류나 접수처에서 쓰는 개인 정보 단어(address, age, phone number, email, surname, married)를 익힙니다.",
    vocabIds: ["address", "age", "phone-number", "email", "surname", "married"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:surname"], prompt: "Kim Minji: what is her surname?",
        options: [
          { text: "Kim", why: "정답. 성(family name)." },
          { text: "Minji", why: "Minji는 first name(이름)입니다." },
          { text: "Kim Minji", why: "그건 전체 이름(full name)입니다." },
        ],
        answer: 0,
        feedback: fb("surname = last name = family name = 성.", "surname / first name", "영어식으로는 Minji Kim 순서로 씁니다.", "My first name is Jun, and my surname is Lee.", "내 이름은 준, 성은 이야."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:email"], sentence: "Read the address aloud: jun.park@mail.com → jun dot park ___ mail dot com",
        answers: ["at"], traps: { a: "@는 at으로 읽습니다." },
        feedback: fb("@ = at, . = dot, _ = underscore, - = dash/hyphen.", "@ = at / . = dot", "이메일을 불러 줄 때 꼭 필요합니다.", "info at fluentpath dot com", "info@fluentpath.com"),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:married"], sentence: "She is married with a doctor.",
        answers: ["She is married to a doctor", "She's married to a doctor"],
        feedback: fb("'~와 결혼한 상태'는 be married to + 사람.", "be married to someone", "married with children = 결혼해서 아이가 있다.", "He's married to my cousin.", "그는 내 사촌과 결혼했다."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:phone-number"], prompt: "How do you usually say '4477' in a phone number?",
        options: [
          { text: "four thousand four hundred seventy-seven", why: "전화번호는 한 자리씩 읽습니다." },
          { text: "double four, double seven", why: "정답. 같은 숫자 두 개는 double." },
          { text: "forty-four seventy-seven", why: "가능은 하지만 전화번호에서는 보통 한 자리씩 읽습니다." },
        ],
        answer: 1,
        feedback: fb("전화번호는 한 자리씩, 같은 숫자 두 개는 double.", "4477 = double four, double seven", "0은 oh 또는 zero.", "010 = oh one oh", "공일공"),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:age"], sentence: "My best friend and I are the same ___.",
        answers: ["age"], traps: { old: "the same 뒤에는 명사 age가 필요합니다.", years: "'동갑'은 the same age." },
        feedback: fb("동갑 = the same age.", "the same age", "same 앞에는 항상 the.", "We're the same height.", "우리는 키가 같아."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:address"], ko: "주소를 여기에 써 주시겠어요?",
        words: ["Could", "you", "write", "your", "address", "here"], answers: ["Could you write your address here"],
        feedback: fb("정중한 요청: Could you + 동사원형 …?", "Could you write your address here?", "please를 붙이면 더 정중합니다.", "Could you sign here, please?", "여기에 서명해 주시겠어요?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:phone-number"], source: "전화번호 좀 알려 줄 수 있어?",
        answers: ["Can I have your phone number?", "Can you give me your phone number?", "Could I have your phone number?", "Could you give me your phone number?", "Can I get your phone number?", "Can you tell me your phone number?"],
        feedback: fb("Can I have your phone number?가 가장 자연스럽습니다.", "Can I have your number?", "phone을 빼고 number만 써도 됩니다.", "Can I have your email address?", "이메일 주소 알려 줄래?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Subject and object questions", titleKo: "주어 의문문",
    objective: "Who/What이 주어를 물을 때는 do 없이 평서문 어순(Who called you?)을, 목적어를 물을 때는 do를 넣는(Who did you call?) 차이를 익힙니다.",
    grammarTopicId: "wh-questions",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:subject-questions"], prompt: "\"Somebody called you.\" Ask about the caller:",
        options: [
          { text: "Who did call you?", why: "주어를 묻는 질문에는 did를 쓰지 않습니다." },
          { text: "Who called you?", why: "정답." },
          { text: "Who did you call?", why: "이건 '네가 누구에게 전화했니?'입니다." },
        ],
        answer: 1,
        feedback: fb("전화를 건 사람(주어)을 물으면 do 없이: Who called you?", "Who + 과거동사 …?", "대답의 주어가 의문사 자리에 들어갑니다.", "Who ate my cake?", "누가 내 케이크 먹었어?"),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:subject-questions"], prompt: "\"Mina called somebody.\" Ask who she called:",
        options: [
          { text: "Who did Mina call?", why: "정답. 목적어 질문 → did." },
          { text: "Who called Mina?", why: "이건 미나에게 전화한 사람을 묻습니다." },
          { text: "Who Mina called?", why: "목적어 질문에는 did가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("미나가 전화를 '받은 사람'(목적어)을 물으면 did + 주어 + 동사원형.", "Who did Mina call?", "누가 주어인지 먼저 확인하세요.", "What did you buy?", "뭐 샀어?"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:subject-questions"], sentence: "Who does live in that house?",
        answers: ["Who lives in that house", "Who lives in that house?"],
        feedback: fb("주어 질문 → do 없이, 현재시제는 3인칭 단수 동사.", "Who lives …?", "Who는 단수 취급합니다.", "Who wants coffee?", "커피 마실 사람?"),
      },
      {
        id: `${U}-l6-e4`, type: "fill", tags: ["grammar:subject-questions"], sentence: "What ___ (happen) yesterday? — There was an accident.",
        answers: ["happened"], traps: { "did happen": "What이 주어이므로 did를 쓰지 않습니다.", happen: "어제 일이므로 과거형." },
        feedback: fb("What happened?: What이 주어라 do 없이 과거형.", "What happened?", "What's happening?(무슨 일이야?)도 자주 씁니다.", "What happened to your arm?", "팔이 왜 그래?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:subject-questions"], instruction: "밑줄 친 주어(My uncle)를 묻는 질문을 만드세요.",
        source: "My uncle made this table.", answers: ["Who made this table?", "Who made this table"],
        feedback: fb("주어를 Who로 바꾸고 나머지는 그대로.", "Who made this table?", "Who did make ✗", "Who wrote this song?", "이 노래 누가 썼어?"),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:subject-questions"], instruction: "밑줄 친 목적어(a new phone)를 묻는 질문을 만드세요.",
        source: "Jisu bought a new phone.", answers: ["What did Jisu buy?", "What did Jisu buy"],
        feedback: fb("목적어 질문 → What + did + 주어 + 동사원형.", "What did Jisu buy?", "bought → did … buy.", "What did you eat for lunch?", "점심에 뭐 먹었어?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:subject-questions"], source: "누가 창문을 깼어?",
        answers: ["Who broke the window?", "Who broke the window"],
        feedback: fb("깬 사람(주어)을 물으니 do 없이 Who broke …?", "Who broke …?", "break – broke – broken.", "Who opened the door?", "누가 문 열었어?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a celebrity interview", titleKo: "읽기: 인터뷰 기사",
    objective: "요리사 인터뷰 기사를 읽고, 질문의 의문사가 어떤 정보를 요구하는지 연결해 답을 찾습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:wh-questions"], passage: INTERVIEW, question: "Where does the chef work?",
        options: [
          { text: "At a hotel in Seoul", why: "호텔이나 서울은 나오지 않습니다. At my own small restaurant in Jeonju라고 답했습니다." },
          { text: "At her own restaurant in Jeonju", why: "정답." },
          { text: "At her grandmother's house", why: "할머니에게 요리를 배웠습니다." },
        ],
        answer: 1,
        feedback: fb("Where → 장소 대답(At my own small restaurant in Jeonju).", "Where … ? — At …", "own = 자기 소유의.", "I have my own room.", "나는 내 방이 있다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:how-often"], passage: INTERVIEW, question: "How often does she cook at home?",
        options: [
          { text: "Every day", why: "직장에서 매일 요리합니다." },
          { text: "Almost never", why: "정답." },
          { text: "Twelve hours a day", why: "그건 직장에서 요리하는 시간입니다." },
        ],
        answer: 1,
        feedback: fb("almost never = 거의 안 함.", "almost never", "빈도부사 never 앞에 almost를 붙여 약하게 합니다.", "I almost never drink coffee.", "나는 커피를 거의 안 마신다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:subject-questions"], passage: INTERVIEW, question: "Who taught her to cook?",
        options: [
          { text: "Her husband", why: "남편은 집에서 요리합니다." },
          { text: "Her grandmother", why: "정답." },
          { text: "A famous chef", why: "유명한 요리사가 가르쳤다는 말은 없습니다. Who taught you?의 답은 My grandmother입니다." },
        ],
        answer: 1,
        feedback: fb("Who taught …? = 누가 가르쳤나(주어 질문).", "Who taught you? — My grandmother.", "teach – taught – taught.", "Who taught you English?", "누가 영어 가르쳐 줬어?"),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:why"], passage: INTERVIEW, question: "Why did she become a chef?",
        options: [
          { text: "She loves seeing people enjoy food.", why: "정답: watching people's faces when they taste something delicious." },
          { text: "Her husband can't cook.", why: "오히려 남편이 집에서 요리합니다." },
          { text: "She is from Jeonju.", why: "그건 비빔밥을 좋아하는 이유입니다." },
        ],
        answer: 0,
        feedback: fb("Why → Because … 뒤가 이유입니다.", "Why …? — Because …", "질문과 대답을 짝으로 찾으세요.", "Why do you study? — Because I want a good job.", "왜 공부해? — 좋은 직업을 원해서."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:which"], source: "Which dish is your favourite?",
        answers: ["어떤 요리를 제일 좋아하세요", "가장 좋아하는 요리는 어느 것인가요", "어느 요리를 가장 좋아해요", "제일 좋아하는 요리가 뭐예요", "어떤 음식을 가장 좋아하세요", "가장 좋아하는 음식이 뭐예요"],
        feedback: fb("Which dish = 어느 요리, favourite = 가장 좋아하는.", "Which … is your favourite?", "선택지가 '그 사람의 요리들'로 정해져 있어 which.", "Which season is your favourite?", "어느 계절을 제일 좋아해?"),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: at reception", titleKo: "듣기: 안내 데스크",
    objective: "호텔·학원 안내 데스크에서 직원이 묻는 개인 정보 질문을 듣고 정확히 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:surname"],
        audio: "Could you spell your surname, please?", answers: ["Could you spell your surname, please?", "Could you spell your surname please", "Could you spell your surname?"],
        feedback: fb("spell your surname = 성의 철자를 말하다.", "Could you spell your surname?", "Could you는 [쿠쥬].", "How do you spell your first name?", "이름 철자가 어떻게 돼요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:phone-number"],
        audio: "My number is oh one oh, double five two, three eight nine one.", options: ["010-552-3891", "010-525-3891", "010-55-23891"], answers: ["010-552-3891"],
        feedback: fb("oh = 0, double five = 55.", "oh one oh / double five", "전화번호는 묶음으로 끊어 듣기.", "My number is double three, four, oh.", "내 번호는 3340이야."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:how-long"],
        audio: "How long are you staying with us? Three nights.", options: ["Three nights", "Three weeks", "Until three o'clock"], answers: ["Three nights"],
        feedback: fb("How long are you staying? = 얼마나 머무르세요?", "How long …? — Three nights.", "호텔에서는 nights로 기간을 말합니다.", "How long is the course? — Ten weeks.", "과정은 얼마나 돼요? — 10주요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:wh-questions"],
        audio: "What's your date of birth?", answers: ["What's your date of birth?", "What's your date of birth", "What is your date of birth?"],
        feedback: fb("date of birth = 생년월일. 서류에서 자주 묻습니다.", "What's your date of birth?", "대답은 날짜: the 3rd of May, 2001.", "What's your nationality?", "국적이 어떻게 되세요?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:email"],
        audio: "It's minho underscore lee at mail dot com.", options: ["minho_lee@mail.com", "minho.lee@mail.com", "minholee@mail.com"], answers: ["minho_lee@mail.com"],
        feedback: fb("underscore = _, at = @, dot = .", "underscore / at / dot", "기호 이름을 정확히 들으세요.", "kim dot sora at school dot kr", "kim.sora@school.kr"),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:question-intonation"],
        audio: "Is this your first time in Korea?", options: ["A yes/no question", "A wh- question", "Not a question"], answers: ["A yes/no question"],
        feedback: fb("Is로 시작하는 Yes/No 의문문, 끝이 올라갑니다 ↗.", "Is this your FIRST time …? ↗", "대답: Yes, it is. / No, I was here last year.", "Is this seat free? ↗", "이 자리 비었어요?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: interview questions", titleKo: "쓰기: 인터뷰 질문",
    objective: "학교 신문에 실을 인터뷰를 위해 다양한 의문사로 질문 목록을 정확한 어순으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:wh-questions"], sentence: "What kind of music you like?",
        answers: ["What kind of music do you like", "What kind of music do you like?"],
        feedback: fb("What kind of + 명사 뒤에도 조동사 do가 필요합니다.", "What kind of music do you like?", "의문사구가 길어도 어순은 같습니다.", "What kind of books do you read?", "어떤 책 읽어?"),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:wh-questions"], ko: "언제 처음 축구를 시작했어요?",
        words: ["When", "did", "you", "first", "start", "playing", "football"], answers: ["When did you first start playing football"],
        feedback: fb("과거 질문: When + did + 주어 + (first) + 동사원형.", "When did you first start …?", "first는 동사 앞에서 '처음으로'.", "When did you first meet?", "처음 언제 만났어?"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:wh-questions", "grammar:subject-questions"],
        prompt: "Write six interview questions for a teacher at your school.",
        promptKo: "학교 신문 인터뷰를 위해 선생님께 할 질문 6개를 쓰세요. 서로 다른 의문사 5개 이상, How often/How long 같은 How 질문 1개, 과거 질문(did) 1개, Who가 주어인 질문 1개를 넣으세요. 각 질문은 물음표로 끝내세요.",
        minWords: 35,
        requirements: [
          { pattern: "(\\?[\\s\\S]*){6}", label: "질문 6개 (물음표)" },
          { pattern: "\\bhow (often|long|far|many|much|old)\\b", label: "How + 형용사/부사 질문" },
          { pattern: "\\b(what|where|when|why|which|who|how)\\s+(\\w+\\s+){0,3}did\\b", label: "과거 질문 (did)" },
          { pattern: "\\bwho\\s+(taught|teaches|helped|helps|inspired|inspires|gave|gives|made|makes|was|is|told)\\b", label: "Who가 주어인 질문" },
          { pattern: "\\b(where|when|why|which|whose)\\b", label: "where/when/why/which/whose 중 하나 이상" },
        ],
        sample: "Where did you grow up? Why did you become a teacher? Who inspired you when you were young? How long have you worked at our school? Which subject was your favourite at school? What do you usually do at the weekend? How often do you read books in English?",
        feedback: fb("좋은 인터뷰 질문은 의문사가 다양하고, Yes/No로 끝나지 않게 열린 질문으로 만듭니다.", "Where did you …? / Who inspired you? / How often do you …?", "질문마다 조동사(do/does/did)와 동사원형을 확인하세요.", "What advice do you have for students?", "학생들에게 어떤 조언을 해 주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 13 exam", titleKo: "13단원 시험",
    objective: "의문사·개인 정보 어휘, Wh- 의문문 어순, 주어 의문문, 의문문 억양을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:wh-questions"], sentence: "Where ___ your parents live?",
        answers: ["do"], traps: { does: "your parents는 복수 → do.", are: "live는 일반동사라 do." },
        feedback: fb("복수 주어 → do.", "Where do your parents live?", "주어의 수에 맞춰 do/does.", "What do your friends call you?", "친구들은 너를 뭐라고 불러?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:subject-questions"], prompt: "Choose the correct question.",
        options: [
          { text: "Who did tell you the news?", why: "주어 질문에는 did를 쓰지 않습니다." },
          { text: "Who told you the news?", why: "정답." },
          { text: "Who you told the news?", why: "who가 주어인 질문은 who 바로 뒤에 동사가 옵니다. 중간에 you를 넣지 않고 Who told you …?로 씁니다." },
        ],
        answer: 1,
        feedback: fb("소식을 말해 준 사람(주어) → Who told …?", "Who told you?", "tell – told.", "Who sent this letter?", "이 편지 누가 보냈어?"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:wh-questions"], sentence: "What does your brother does?",
        answers: ["What does your brother do", "What does your brother do?"],
        feedback: fb("does 뒤 본동사는 원형 do.", "What does he do?", "-s가 두 번 붙지 않습니다.", "What does your sister study?", "언니는 뭘 공부해?"),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:question-intonation"],
        audio: "Where do you work?", options: ["The voice goes down at the end.", "The voice goes up at the end."], answers: ["The voice goes down at the end."],
        feedback: fb("Wh- 의문문은 보통 끝이 내려갑니다.", "Where do you WORK? ↘", "끝을 올리면 되묻는 느낌.", "What's your job? ↘", "직업이 뭐예요?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:whose"], prompt: "\"___ are these keys?\" — \"They're mine.\"",
        options: [
          { text: "Who's", why: "Who's = Who is." },
          { text: "Whose", why: "정답." },
          { text: "Who", why: "소유를 묻는 말이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("대답이 mine(내 것)이면 소유 질문 whose.", "Whose are these?", "whose 뒤 명사를 생략할 수 있습니다.", "Whose is this coat?", "이 코트 누구 거야?"),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["vocab:how-far"], sentence: "How ___ is your office from your home? — About 3 km.",
        answers: ["far"], traps: { long: "거리(3 km)를 묻는 질문은 how far.", much: "how much는 가격·양." },
        feedback: fb("거리 → how far.", "How far is …?", "시간은 how long.", "How far is the nearest bank?", "가장 가까운 은행이 얼마나 멀어요?"),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: INTERVIEW, question: "Who cooks at the chef's home?",
        options: [
          { text: "The chef", why: "그녀는 집에서 거의 요리하지 않습니다." },
          { text: "Her husband", why: "정답: at home my husband cooks." },
          { text: "Her grandmother", why: "할머니는 어릴 때 옆집에 사셨습니다." },
        ],
        answer: 1,
        feedback: fb("Who cooks …? = 누가 요리하나(주어 질문).", "Who cooks? — My husband (does).", "본문에서 at home을 찾으세요.", "Who drives? — My wife does.", "누가 운전해? — 아내가."),
      },
      {
        id: `${U}-ex-e8`, type: "transform", tags: ["grammar:wh-questions"], instruction: "밑줄 친 부분(at 7:30)을 묻는 질문을 만드세요.",
        source: "The film starts at 7:30.", answers: ["What time does the film start?", "When does the film start?", "What time does the film start", "When does the film start"],
        feedback: fb("시각 → What time / When, the film(3인칭 단수) → does.", "What time does the film start?", "starts → does … start.", "What time does the shop open?", "가게는 몇 시에 열어?"),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:question-intonation"],
        target: "Are you married, or are you single?",
        feedback: fb("선택 의문문: married ↗, single ↘.", "Are you MAR-ried ↗ or are you SIN-gle? ↘", "개인적인 질문은 상황에 맞게 조심해서 쓰세요.", "Is it hot or cold?", "더워 추워?"),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:wh-questions", "vocab:how-often"], source: "얼마나 자주 운동하고, 누가 같이 운동해?",
        answers: ["How often do you exercise, and who exercises with you?", "How often do you exercise and who exercises with you?", "How often do you work out, and who works out with you?", "How often do you work out and who works out with you?", "How often do you exercise, and who do you exercise with?", "How often do you exercise and who do you exercise with?"],
        feedback: fb("빈도 질문(How often do you …?) + 주어 질문(who exercises with you?) 또는 목적어 질문(who do you exercise with?).", "How often do you …? / Who … with you?", "두 질문의 어순 차이를 확인하세요.", "Where do you study, and who studies with you?", "어디서 공부하고 누가 같이 공부해?"),
      },
    ],
  },
];
