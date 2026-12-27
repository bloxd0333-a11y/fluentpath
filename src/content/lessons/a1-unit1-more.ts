import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u1";

const NEW_CLASSMATE =
  "This is Lucas. He is twenty-two years old. He is from Brazil, but his mother is Korean. He is a university student in Seoul, and he is in my English class. His Korean is very good. He isn't shy. He is friendly and funny. Lucas is not a student only: he is also a guitar teacher on weekends.";

/** A1 Unit 1, slots l5–l9 (batch 1). */
export const a1Unit1More: Lesson[] = [
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Countries and jobs", titleKo: "나라와 직업",
    objective: "나라·국적·직업을 말하는 단어를 익히고, 직업 앞 a/an과 국적 형용사를 정확히 씁니다.",
    vocabIds: ["country", "korean", "teacher", "doctor", "engineer", "job"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:korean"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I'm Korea.", why: "Korea는 나라 이름입니다. 사람을 말할 때는 국적 형용사 Korean을 씁니다." },
          { text: "I'm Korean.", why: "정답. 'be + 국적 형용사'로 국적을 말합니다." },
          { text: "I'm a korean.", why: "국적은 대문자로 쓰고, 형용사로 쓸 때는 a를 붙이지 않습니다." },
        ],
        answer: 1,
        feedback: fb("나라 이름(Korea)과 국적·언어(Korean)는 다른 단어입니다. 'I'm + 국적'에는 형용사형을 씁니다.", "I'm from + 나라 / I'm + 국적", "나라와 국적을 짝으로 외우세요: Japan–Japanese, Canada–Canadian.", "She's from Japan. She's Japanese.", "그녀는 일본에서 왔어요. 일본인이에요."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:engineer", "grammar:articles"], sentence: "My brother is ___ engineer.",
        answers: ["an"], traps: { a: "engineer는 모음 소리 /e/로 시작하므로 an을 씁니다.", the: "처음 소개하는 직업에는 the가 아니라 a/an을 씁니다." },
        feedback: fb("직업을 말할 때는 a/an이 필요하고, 모음 '소리'로 시작하는 단어 앞에서는 an을 씁니다.", "an + 모음 소리 (an engineer, an actor)", "철자가 아니라 소리로 판단하세요: a university(/j/ 소리), an hour(h 묵음).", "She's an artist.", "그녀는 예술가예요."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:teacher", "grammar:articles"], sentence: "My father is teacher.",
        answers: ["My father is a teacher"],
        feedback: fb("한국어에는 관사가 없어 빠뜨리기 쉽지만, 영어는 셀 수 있는 단수 직업명 앞에 a/an이 꼭 필요합니다.", "be + a/an + 직업", "'직업 = 여러 명 중 한 명'이라고 생각하면 a가 자연스럽게 떠오릅니다.", "They are doctors. (복수는 a 없이 -s)", "그들은 의사예요."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:job"], prompt: "What's the most natural way to ask someone's job?",
        options: [
          { text: "What do you do?", why: "정답. 직업을 묻는 가장 자연스럽고 정중한 질문입니다." },
          { text: "What is your work?", why: "work는 '하는 일, 업무'라는 뜻의 셀 수 없는 명사라 이 질문은 어색합니다." },
          { text: "What are you doing?", why: "'지금 뭐 하고 있어?'라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("'What do you do?'는 현재시제로 '평소에 하는 일 = 직업'을 묻습니다.", "What do you do? = 직업이 뭐예요?", "현재진행형 What are you doing?과 혼동하지 마세요.", "What does your sister do? — She's a nurse.", "언니는 무슨 일 해? — 간호사야."),
      },
      {
        id: `${U}-l5-e5`, type: "order", tags: ["vocab:doctor", "vocab:country"], ko: "그녀는 캐나다 출신 의사예요.",
        words: ["She's", "a", "doctor", "from", "Canada"], answers: ["She's a doctor from Canada"],
        feedback: fb("'직업 + from + 나라'로 한 번에 정보를 말할 수 있습니다.", "a + 직업 + from + 나라", "한국어 어순(캐나다 출신 의사)과 반대로, 영어는 핵심(doctor)을 먼저 말합니다.", "He's a chef from Italy.", "그는 이탈리아 출신 요리사예요."),
      },
      {
        id: `${U}-l5-e6`, type: "translate", direction: "ko-en", tags: ["vocab:korean"], source: "저는 한국어 선생님이에요.",
        answers: ["I'm a Korean teacher", "I am a Korean teacher", "I'm a teacher of Korean", "I teach Korean"],
        feedback: fb("'한국어 선생님'은 a Korean teacher입니다. 다만 '한국인 선생님'이라는 뜻으로도 들릴 수 있어, 분명히 하려면 'I teach Korean'이라고 합니다.", "a + 언어 + teacher", "Korean은 항상 대문자로 씁니다.", "I teach English at a middle school.", "저는 중학교에서 영어를 가르쳐요."),
      },
      {
        id: `${U}-l5-e7`, type: "fill", tags: ["vocab:country"], sentence: "Which ___ are you from?", answers: ["country"],
        traps: { nation: "nation도 '국가'이지만 이 질문에서는 country가 훨씬 자연스럽습니다.", countries: "Which 뒤에 오는 단수 명사를 써야 합니다." },
        feedback: fb("출신 국가를 물을 때는 'Which country are you from?' 또는 'Where are you from?'이라고 합니다.", "Which country…? = 어느 나라?", "from이 문장 끝에 남는 것에 주의하세요.", "Which city do you live in?", "어느 도시에 살아요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "be: negatives and questions", titleKo: "be동사 부정문과 의문문",
    objective: "be동사 문장을 부정문(isn't, aren't, I'm not)과 의문문(Are you…?)으로 바꾸고, 짧은 대답(Yes, I am)으로 답합니다.",
    grammarTopicId: "be-verb",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:be-verb"], prompt: "Which negative is NOT correct?",
        options: [
          { text: "I'm not tired.", why: "이 문장은 맞습니다(I am not의 줄임말). 틀린 문장을 고르는 문제입니다." },
          { text: "I amn't tired.", why: "정답. amn't라는 줄임말은 표준 영어에 없습니다." },
          { text: "She isn't tired.", why: "이 문장은 맞습니다. 틀린 문장을 고르는 문제입니다." },
          { text: "They're not tired.", why: "이 문장은 맞습니다(They aren't tired와 같음). 틀린 문장을 고르는 문제입니다." },
        ],
        answer: 1,
        feedback: fb("am not은 줄여서 amn't로 쓰지 않고 I'm not으로만 줄입니다.", "I'm not / isn't / aren't", "is not은 isn't 또는 's not, are not은 aren't 또는 're not 두 가지로 줄일 수 있습니다.", "I'm not ready yet.", "아직 준비가 안 됐어요."),
      },
      {
        id: `${U}-l6-e2`, type: "transform", tags: ["grammar:be-verb"], instruction: "의문문으로 바꾸세요.",
        source: "They are from Vietnam.", answers: ["Are they from Vietnam?"],
        feedback: fb("be동사를 주어 앞으로 옮기면 의문문이 됩니다.", "Are + they + ~?", "의문문 끝에는 물음표를 쓰고, 말할 때는 끝을 올립니다.", "Is he your brother?", "그가 너희 오빠야?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:be-verb", "grammar:short-answers"], prompt: "\"Are you a student?\" — \"Yes, ___.\"",
        options: [
          { text: "I'm", why: "짧은 대답의 긍정형은 줄이지 않습니다: Yes, I am." },
          { text: "I am", why: "정답. 긍정 짧은 대답은 줄임말 없이 끝냅니다." },
          { text: "you are", why: "질문의 you는 대답할 때 I가 됩니다." },
          { text: "I do", why: "be동사로 물었으니 be동사로 답합니다." },
        ],
        answer: 1,
        feedback: fb("질문에 쓴 동사(be)로 대답하고, 긍정 짧은 대답은 문장 끝을 줄이지 않습니다.", "Yes, I am. / No, I'm not.", "부정은 줄여도 됩니다: No, I'm not / No, she isn't.", "Is it cold outside? — Yes, it is.", "밖에 추워? — 응, 추워."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:be-verb"], sentence: "Do you are hungry?",
        answers: ["Are you hungry"],
        feedback: fb("be동사 문장에는 do를 쓰지 않습니다. hungry는 형용사이므로 be동사 문장입니다.", "be동사 의문문: Be + 주어", "'~하다'로 해석되는 형용사(hungry, tired, busy)는 동사가 아니라는 점을 기억하세요.", "Are you busy now?", "지금 바빠?"),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:be-verb"], sentence: "My parents ___ at home. They're at work.",
        answers: ["aren't", "are not"], traps: { "isn't": "My parents는 복수이므로 aren't를 씁니다.", "don't": "be동사 문장의 부정에는 don't를 쓰지 않습니다." },
        feedback: fb("복수 주어(My parents)의 부정은 are not / aren't입니다.", "복수 주어 + aren't", "주어가 '누구인지'를 먼저 확인하고 be동사를 고르세요.", "The shops aren't open on Sunday.", "가게들이 일요일에는 문을 열지 않는다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:be-verb", "grammar:wh-questions"], ko: "너희 선생님은 어디 출신이야?",
        words: ["Where", "is", "your", "teacher", "from"], answers: ["Where is your teacher from"],
        feedback: fb("의문사 의문문은 '의문사 + be + 주어 + 나머지' 순서입니다.", "Where + is + 주어 + from?", "from이 문장 끝에 남는 것이 자연스럽습니다.", "Where are your friends from?", "네 친구들은 어디 출신이야?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:be-verb"], source: "그는 의사가 아니에요. 간호사예요.",
        answers: ["He isn't a doctor. He's a nurse", "He is not a doctor. He is a nurse", "He's not a doctor. He's a nurse", "He isn't a doctor, he's a nurse"],
        feedback: fb("부정문(isn't)과 긍정문(He's)을 이어 정보를 바로잡는 문장입니다. 직업 앞 a도 잊지 마세요.", "주어 + isn't + a + 직업", "부정 뒤에 바른 정보를 바로 말하면 대화가 자연스러워집니다.", "It isn't Monday. It's Tuesday.", "월요일이 아니라 화요일이야."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a new classmate", titleKo: "읽기: 새 반 친구",
    objective: "새 친구를 소개하는 짧은 글에서 이름·나이·출신·직업 정보를 찾고, but이 만드는 대조를 이해합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: NEW_CLASSMATE, question: "Where is Lucas from?",
        options: [
          { text: "Korea", why: "한국인은 Lucas의 어머니입니다 (his mother is Korean)." },
          { text: "Brazil", why: "정답: 'He is from Brazil.'" },
          { text: "Seoul", why: "서울은 지금 공부하는 곳입니다." },
        ],
        answer: 1,
        feedback: fb("출신은 'be from + 나라'로 나타냅니다. but 뒤의 정보(어머니가 한국인)와 구별해야 합니다.", "be from = ~출신", "질문의 주어(Lucas)와 본문 문장의 주어(his mother)가 같은지 확인하세요.", "He's from Brazil, but he lives in Korea.", "그는 브라질 출신이지만 한국에 산다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: NEW_CLASSMATE, question: "How old is Lucas?",
        options: [
          { text: "20", why: "본문은 twenty-two라고 말합니다." },
          { text: "22", why: "정답: 'He is twenty-two years old.'" },
          { text: "12", why: "twelve가 아니라 twenty-two입니다." },
        ],
        answer: 1,
        feedback: fb("나이는 'be + 숫자 + years old'로 말합니다. have를 쓰지 않습니다.", "I'm 22 (years old).", "'I have 22 years'는 스페인어·프랑스어식 표현으로 영어에서는 틀립니다.", "My grandmother is eighty years old.", "우리 할머니는 여든 살이시다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:teacher"], passage: NEW_CLASSMATE, question: "What does Lucas do on weekends?",
        options: [
          { text: "He studies Korean.", why: "본문에 주말 한국어 공부 이야기는 없습니다. 그의 한국어는 이미 아주 좋습니다." },
          { text: "He teaches the guitar.", why: "정답: 'he is also a guitar teacher on weekends.'" },
          { text: "He visits Brazil.", why: "브라질은 Lucas의 출신지로 나온 말입니다. 주말에 하는 일은 on weekends가 있는 문장에서 찾으세요." },
        ],
        answer: 1,
        feedback: fb("'a guitar teacher'는 '기타를 가르치는 사람'이므로 주말에 기타를 가르친다는 뜻입니다.", "a + 과목 + teacher = ~을 가르치는 사람", "본문 표현(teacher)이 선택지에서 동사(teaches)로 바뀌어 나오는 경우가 많습니다.", "She's a piano teacher.", "그녀는 피아노 선생님이다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:be-verb"], passage: NEW_CLASSMATE, question: "Which word describes Lucas?",
        options: [
          { text: "shy", why: "본문은 'He isn't shy.'라고 말합니다. 부정문을 놓치면 반대로 읽게 됩니다." },
          { text: "friendly", why: "정답: 'He is friendly and funny.'" },
          { text: "quiet", why: "본문에 없는 내용이며, shy가 아니라는 설명과도 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("isn't 같은 짧은 부정어는 읽을 때 놓치기 쉽습니다. 형용사 앞 be동사가 긍정인지 부정인지 확인하세요.", "isn't + 형용사 = ~하지 않다", "부정어(not, n't, never)에 밑줄을 긋는 습관을 들이세요.", "The test isn't difficult.", "시험이 어렵지 않다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading"], source: "He is from Brazil, but his mother is Korean.",
        answers: ["그는 브라질 출신이지만 어머니는 한국인이다", "그는 브라질 출신이지만 그의 어머니는 한국인이다", "그는 브라질에서 왔지만 어머니는 한국인이다", "그는 브라질 사람이지만 엄마는 한국인이다"],
        feedback: fb("but은 앞뒤 내용을 대조합니다: 출신은 브라질, 그러나 어머니는 한국인.", "A, but B = A이지만 B", "his mother처럼 영어에서 반복되는 소유격은 한국어에서 생략해도 자연스럽습니다.", "I'm tired, but I'm happy.", "피곤하지만 행복해."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: first day at school", titleKo: "듣기: 첫 등교일",
    objective: "첫 수업에서 오가는 짧은 소개를 듣고 줄임말(I'm, she's, they're)과 이름 철자를 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:be-verb"],
        audio: "Hi, I'm Mina. I'm in class B.", answers: ["Hi, I'm Mina. I'm in class B", "Hi I am Mina. I am in class B"],
        feedback: fb("I'm은 한 음절 [아임]으로 짧게 들립니다. 이름 뒤에 바로 다음 문장이 이어집니다.", "I'm = I am", "처음엔 단어 수(6~7개)를 먼저 세어 보고 빈칸을 채우듯 적으세요.", "Hi, I'm Tom. I'm new here.", "안녕, 난 톰이야. 여기 처음 왔어."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:be-verb"],
        audio: "She's my classmate.", options: ["She's my classmate.", "She is my class.", "Is she my classmate?"], answers: ["She's my classmate."],
        feedback: fb("She's는 [쉬즈]로 들리며, 끝이 내려가는 억양이라 평서문입니다.", "She's = She is", "의문문은 Is로 시작하고 끝이 올라갑니다. 억양도 단서입니다.", "He's my neighbour.", "그는 우리 이웃이야."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening"],
        audio: "My name is Park. P-A-R-K.", answers: ["My name is Park. P-A-R-K", "My name is Park PARK", "My name is Park"],
        feedback: fb("영어권에서는 이름을 말한 뒤 철자를 불러 주는 일이 흔합니다. 알파벳 이름(P /piː/, A /eɪ/, R /ɑːr/, K /keɪ/)을 알아야 받아 적을 수 있습니다.", "Spelling: P-A-R-K", "자기 이름 철자를 영어 알파벳으로 빠르게 말하는 연습을 해 두세요.", "How do you spell that? — K-I-M.", "철자가 어떻게 돼요? — K-I-M이요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:be-verb"],
        audio: "They're from Thailand.", options: ["There from Thailand.", "They're from Thailand.", "Their from Thailand."], answers: ["They're from Thailand."],
        feedback: fb("they're, there, their는 발음이 같습니다(/ðer/). 뒤에 from이 오고 주어+동사가 필요하므로 They're(= They are)입니다.", "they're = they are", "같은 소리 단어는 문장 구조(주어·동사 필요?)로 구별하세요.", "Their teacher is kind. They're happy there.", "그들의 선생님은 친절하다. 그들은 거기서 행복하다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:be-verb"],
        audio: "Are you a new student?", answers: ["Are you a new student?", "Are you a new student"],
        feedback: fb("Are you a는 이어서 [아유어]처럼 빠르게 들립니다. 끝 억양이 올라가므로 의문문입니다.", "Are you…? = 너 ~이니?", "관사 a는 아주 약하게 [어]로 들리므로 놓치지 않도록 주의하세요.", "Are you a teacher here?", "여기 선생님이세요?"),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:be-verb"],
        target: "Are you a new student?", promptKo: "질문에 짧은 대답 + 한 문장으로 답해 보세요. 예: Yes, I am. I'm from Daegu.",
        requirements: [
          { pattern: "\\b(yes|no)\\b", label: "Yes / No로 시작" },
          { pattern: "\\b(i am|i'm|i'm not)\\b", label: "I am / I'm 사용" },
        ],
        feedback: fb("be동사 질문에는 'Yes, I am. / No, I'm not.'으로 답하고, 한 문장을 덧붙이면 대화가 이어집니다.", "Yes, I am. + 추가 정보", "짧은 대답만 하면 대화가 끊깁니다. 출신이나 이름을 덧붙이세요.", "No, I'm not. I'm a teacher.", "아니요, 저는 선생님이에요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my profile", titleKo: "쓰기: 나의 프로필",
    objective: "온라인 프로필처럼 이름·출신·직업·성격을 be동사 문장 4~5개로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "order", tags: ["writing", "grammar:be-verb"], ko: "저는 대전 출신의 대학생이에요.",
        words: ["I'm", "a", "university", "student", "from", "Daejeon"], answers: ["I'm a university student from Daejeon"],
        feedback: fb("university는 /j/ 소리로 시작하므로 an이 아니라 a를 씁니다.", "a university (/juː/)", "철자가 모음 u로 시작해도 소리가 /j/면 a를 씁니다.", "She's a European student.", "그녀는 유럽 출신 학생이에요."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:be-verb"], sentence: "I am 25 years.",
        answers: ["I am 25 years old", "I'm 25 years old", "I am 25", "I'm 25"],
        feedback: fb("나이는 숫자만 쓰거나 'years old'를 끝까지 씁니다. 'years'에서 멈추지 않습니다.", "I'm 25 / I'm 25 years old", "글에서는 숫자 대신 단어(twenty-five)로 써도 됩니다.", "My son is three years old.", "우리 아들은 세 살이에요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:be-verb"],
        prompt: "Write your profile in 4–5 sentences.", promptKo: "4~5문장으로 자기 프로필을 써 보세요. 이름, 출신, 직업(또는 학생), 성격을 넣으세요.",
        minWords: 20,
        requirements: [
          { pattern: "\\b(my name is|i'm [A-Z]|i am [A-Z])", label: "이름 (My name is…)" },
          { pattern: "\\bfrom\\b", label: "출신 (from…)" },
          { pattern: "\\b(a|an) \\w+", label: "a/an + 직업 또는 학생" },
          { pattern: "\\b(i'm not|i am not|isn't|aren't)\\b", label: "부정문 1개 이상 (I'm not…)" },
        ],
        sample: "My name is Jiwoo. I'm twenty-four years old. I'm from Gwangju, but I live in Seoul now. I'm an office worker at a bank. I'm friendly, but I'm not very talkative.",
        feedback: fb("be동사 하나로 이름·나이·출신·직업·성격을 모두 말할 수 있습니다. 부정문을 섞으면 글이 덜 단조로워집니다.", "be동사 + 명사/형용사/from", "다 쓴 뒤 직업 앞 a/an, 국적·지명의 대문자를 점검하세요.", "I'm a nurse. I'm not shy.", "저는 간호사예요. 수줍음이 많지 않아요."),
      },
    ],
  },
];
