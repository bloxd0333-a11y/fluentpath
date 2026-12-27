import type { VocabEntry } from "./types";
import { extraVocab } from "./extra";
import { starterVocab } from "./starter";

export const vocabulary: VocabEntry[] = [
  // ── A1 · Unit 1: Greetings & introductions ─────────────────────────────
  {
    id: "hello", word: "hello", ko: "안녕하세요, 안녕", ipa: "/həˈloʊ/", pos: "interjection", level: "A1",
    examples: [
      { en: "Hello, I'm Minji.", ko: "안녕하세요, 저는 민지예요." },
      { en: "Say hello to your parents for me.", ko: "부모님께 안부 전해 줘." },
    ],
    synonyms: ["hi", "hey"], antonyms: ["goodbye"], collocations: ["say hello to", "hello there"],
    usage: "누구에게나 쓸 수 있는 기본 인사입니다. 'say hello to + 사람'은 '~에게 안부를 전하다'라는 뜻입니다.",
    register: "hello는 중립, hi는 친근, hey는 아주 가까운 사이에서 씁니다.",
  },
  {
    id: "name", word: "name", ko: "이름", ipa: "/neɪm/", pos: "noun", level: "A1",
    examples: [
      { en: "What's your name?", ko: "이름이 뭐예요?" },
      { en: "My name is Jisoo.", ko: "제 이름은 지수예요." },
    ],
    synonyms: [], antonyms: [], collocations: ["first name", "last name", "full name", "call someone by name"],
    mistake: "'What is your name?'은 다소 직접적으로 들릴 수 있어, 격식 있는 자리에서는 'May I have your name?'을 씁니다.",
    usage: "first name은 이름, last name(surname)은 성입니다. 영어권에서는 이름을 먼저, 성을 나중에 씁니다.",
  },
  {
    id: "meet", word: "meet", ko: "만나다, 처음 만나다", ipa: "/miːt/", pos: "verb", level: "A1",
    examples: [
      { en: "Nice to meet you.", ko: "만나서 반가워요." },
      { en: "Let's meet at the station at six.", ko: "6시에 역에서 만나자." },
    ],
    synonyms: ["see", "get together"], antonyms: ["leave"], collocations: ["nice to meet you", "meet up", "meet a friend"],
    mistake: "'Nice to meet you'는 처음 만날 때만 씁니다. 이미 아는 사람에게는 'Nice to see you'라고 합니다.",
    usage: "meet은 처음 알게 되거나 약속해서 만나는 것, see는 아는 사람을 보는 것에 더 자주 씁니다.",
  },
  {
    id: "from", word: "from", ko: "~에서, ~출신의", ipa: "/frʌm/", pos: "preposition", level: "A1",
    examples: [
      { en: "I'm from Korea.", ko: "저는 한국 출신이에요." },
      { en: "Where are you from?", ko: "어디에서 오셨어요?" },
    ],
    synonyms: [], antonyms: ["to"], collocations: ["be from", "come from", "from A to B"],
    usage: "출신은 'be from' 또는 'come from'으로 말합니다. 'I come from Korea'는 'I'm from Korea'와 같은 뜻입니다.",
  },
  {
    id: "student", word: "student", ko: "학생", ipa: "/ˈstuːdənt/", pos: "noun", level: "A1",
    examples: [
      { en: "I'm a university student.", ko: "저는 대학생이에요." },
      { en: "She is a student at Seoul National University.", ko: "그녀는 서울대학교 학생이다." },
    ],
    synonyms: ["learner", "pupil"], antonyms: ["teacher"], collocations: ["university student", "high school student", "exchange student"],
    mistake: "직업이나 신분을 말할 때 a를 빠뜨리기 쉽습니다: I'm student ✗ → I'm a student ✓",
    usage: "pupil은 주로 영국에서 초·중학생에게, student는 모든 학생에게 씁니다.",
  },
  {
    id: "friend", word: "friend", ko: "친구", ipa: "/frend/", pos: "noun", level: "A1",
    examples: [
      { en: "This is my friend, Daniel.", ko: "이쪽은 내 친구 대니얼이야." },
      { en: "We became friends in high school.", ko: "우리는 고등학교 때 친구가 되었다." },
    ],
    synonyms: ["buddy", "mate"], antonyms: ["enemy", "stranger"], collocations: ["best friend", "close friend", "make friends (with)"],
    mistake: "'친구를 사귀다'는 make friends이며 friends는 항상 복수입니다: make a friend with ✗",
    usage: "영어의 friend는 나이와 관계없이 쓸 수 있습니다. 한국어의 '친구'처럼 동갑일 필요가 없습니다.",
    register: "buddy(미국), mate(영국·호주)는 친근한 구어입니다.",
  },
  {
    id: "live", word: "live", ko: "살다", ipa: "/lɪv/", pos: "verb", level: "A1",
    examples: [
      { en: "I live in Incheon.", ko: "나는 인천에 산다." },
      { en: "He lives with his parents.", ko: "그는 부모님과 함께 산다." },
    ],
    synonyms: ["reside", "stay"], antonyms: ["die"], collocations: ["live in (도시)", "live with (사람)", "live alone"],
    mistake: "도시·나라 앞에는 in을 씁니다: live at Seoul ✗ → live in Seoul ✓",
    usage: "형용사 live /laɪv/(생방송의, 살아 있는)와 발음이 다릅니다.",
    register: "reside는 매우 격식 있는 표현으로 서류에 주로 쓰입니다.",
  },
  {
    id: "work", word: "work", ko: "일하다; 일", ipa: "/wɜːrk/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "My mom works at a bank.", ko: "엄마는 은행에서 일하신다." },
      { en: "I go to work by subway.", ko: "나는 지하철로 출근한다." },
    ],
    synonyms: ["job (명사)"], antonyms: ["rest"], collocations: ["go to work", "work at/for", "work hard", "after work"],
    mistake: "명사 work는 셀 수 없습니다: a work ✗ → a job ✓ / some work ✓",
    usage: "work at + 장소(a bank), work for + 회사(Samsung)를 주로 씁니다.",
  },
  {
    id: "morning", word: "morning", ko: "아침, 오전", ipa: "/ˈmɔːrnɪŋ/", pos: "noun", level: "A1",
    examples: [
      { en: "Good morning, everyone!", ko: "여러분, 좋은 아침이에요!" },
      { en: "I study in the morning.", ko: "나는 아침에 공부한다." },
    ],
    synonyms: [], antonyms: ["evening"], collocations: ["in the morning", "every morning", "this morning", "good morning"],
    mistake: "every morning, this morning 앞에는 in을 쓰지 않습니다: in every morning ✗",
    usage: "'Good morning'은 보통 정오 전까지 쓰는 인사입니다.",
  },
  {
    id: "usually", word: "usually", ko: "보통, 대개", ipa: "/ˈjuːʒuəli/", pos: "adverb", level: "A1",
    examples: [
      { en: "I usually get up at seven.", ko: "나는 보통 7시에 일어난다." },
      { en: "She is usually busy on Mondays.", ko: "그녀는 월요일에 대개 바쁘다." },
    ],
    synonyms: ["normally", "generally"], antonyms: ["rarely"], collocations: ["usually + 동사", "be usually + 형용사"],
    mistake: "일반동사 앞, be동사 뒤에 둡니다: I get usually up ✗",
    usage: "빈도: always(100%) > usually > often > sometimes > rarely > never(0%).",
  },
  {
    id: "get-up", word: "get up", ko: "일어나다 (잠자리에서)", ipa: "/ɡet ʌp/", pos: "phrasal verb", level: "A1",
    examples: [
      { en: "What time do you get up?", ko: "몇 시에 일어나요?" },
      { en: "He gets up early on weekdays.", ko: "그는 평일에 일찍 일어난다." },
    ],
    synonyms: ["rise"], antonyms: ["go to bed"], collocations: ["get up early", "get up late"],
    mistake: "wake up(잠에서 깨다)과 get up(침대에서 일어나다)은 다릅니다. 깨어도 바로 일어나지 않을 수 있습니다.",
    usage: "3인칭 단수에서는 gets up으로, -s는 get에 붙습니다.",
  },
  {
    id: "breakfast", word: "breakfast", ko: "아침 식사", ipa: "/ˈbrekfəst/", pos: "noun", level: "A1",
    examples: [
      { en: "I have breakfast at eight.", ko: "나는 8시에 아침을 먹는다." },
      { en: "She often skips breakfast.", ko: "그녀는 자주 아침을 거른다." },
    ],
    synonyms: [], antonyms: [], collocations: ["have breakfast", "eat breakfast", "skip breakfast", "make breakfast"],
    mistake: "식사 이름 앞에는 보통 관사를 쓰지 않습니다: have a breakfast ✗ → have breakfast ✓",
    usage: "'먹다'는 eat보다 have를 더 자연스럽게 씁니다.",
  },

  // ── B1 · Unit 4: Life experiences ─────────────────────────────────────
  {
    id: "experience", word: "experience", ko: "경험; 경험하다", ipa: "/ɪkˈspɪriəns/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "It was an amazing experience.", ko: "정말 놀라운 경험이었다." },
      { en: "Do you have any work experience?", ko: "업무 경험이 있으세요?" },
    ],
    synonyms: ["practice (기술)", "undergo (동사)"], antonyms: ["inexperience"], collocations: ["gain experience", "work experience", "from experience", "a valuable experience"],
    mistake: "'경력'의 뜻일 때는 셀 수 없습니다: many experiences in marketing ✗ → a lot of experience in marketing ✓",
    usage: "'한 번의 사건'으로서의 경험은 셀 수 있고(an experience), '쌓인 지식·경력'은 셀 수 없습니다.",
  },
  {
    id: "abroad", word: "abroad", ko: "해외에, 해외로", ipa: "/əˈbrɔːd/", pos: "adverb", level: "B1",
    examples: [
      { en: "Have you ever studied abroad?", ko: "해외에서 공부해 본 적 있어요?" },
      { en: "She travels abroad twice a year.", ko: "그녀는 1년에 두 번 해외여행을 간다." },
    ],
    synonyms: ["overseas"], antonyms: ["at home", "domestically"], collocations: ["go abroad", "study abroad", "live abroad"],
    mistake: "부사이므로 앞에 to를 쓰지 않습니다: go to abroad ✗ → go abroad ✓",
    usage: "overseas도 같은 뜻이며 형용사로도 씁니다(overseas students).",
  },
  {
    id: "already", word: "already", ko: "이미, 벌써", ipa: "/ɔːlˈredi/", pos: "adverb", level: "B1",
    examples: [
      { en: "I've already eaten, thanks.", ko: "이미 먹었어요, 고마워요." },
      { en: "Is it already ten o'clock?", ko: "벌써 10시야?" },
    ],
    synonyms: ["by now"], antonyms: ["yet (부정·의문)", "not yet"], collocations: ["have already done", "already know"],
    mistake: "부정문에는 yet을 씁니다: I haven't already finished ✗ → I haven't finished yet ✓",
    usage: "긍정문에서 '예상보다 빨리'라는 느낌을 줍니다. 의문문에 쓰면 놀람을 나타냅니다.",
  },
  {
    id: "yet", word: "yet", ko: "아직; 벌써 (의문문)", ipa: "/jet/", pos: "adverb", level: "B1",
    examples: [
      { en: "Has the parcel arrived yet?", ko: "소포 벌써 도착했어?" },
      { en: "I haven't decided yet.", ko: "아직 결정 못 했어." },
    ],
    synonyms: ["so far"], antonyms: ["already"], collocations: ["not yet", "have not … yet", "Have you … yet?"],
    mistake: "yet은 보통 문장 끝에 둡니다: I haven't yet decided는 격식체이며 일상에서는 드뭅니다.",
    usage: "부정문과 의문문에서 씁니다. 짧게 'Not yet.'으로 대답할 수 있습니다.",
  },
  {
    id: "since", word: "since", ko: "~이후로, ~부터", ipa: "/sɪns/", pos: "preposition / conjunction", level: "B1",
    examples: [
      { en: "I've known her since high school.", ko: "고등학교 때부터 그녀를 알고 지냈다." },
      { en: "It has rained since we arrived.", ko: "우리가 도착한 후로 계속 비가 왔다." },
    ],
    synonyms: ["from (… until now)"], antonyms: [], collocations: ["since then", "ever since", "since + 연도/요일/과거 사건"],
    mistake: "since 뒤에는 기간이 아니라 시작 시점: since two years ✗ → for two years / since 2024 ✓",
    usage: "'~때문에'라는 뜻의 접속사로도 쓰입니다(Since it's late, let's go.). 문맥으로 구별하세요.",
  },
  {
    id: "achieve", word: "achieve", ko: "성취하다, 달성하다", ipa: "/əˈtʃiːv/", pos: "verb", level: "B1",
    examples: [
      { en: "She has achieved all her goals this year.", ko: "그녀는 올해 목표를 모두 달성했다." },
      { en: "You can't achieve success without effort.", ko: "노력 없이 성공을 이룰 수 없다." },
    ],
    synonyms: ["accomplish", "reach"], antonyms: ["fail"], collocations: ["achieve a goal", "achieve success", "achieve results"],
    mistake: "'꿈을 이루다'는 achieve one's dream도 되지만 make a dream come true가 더 자연스러운 경우가 많습니다.",
    usage: "노력해서 얻는 결과에 씁니다. 명사형은 achievement(업적, 성취).",
    register: "reach a goal은 조금 더 구어적, accomplish는 비슷한 수준의 격식입니다.",
  },
  {
    id: "recently", word: "recently", ko: "최근에", ipa: "/ˈriːsntli/", pos: "adverb", level: "B1",
    examples: [
      { en: "Have you read any good books recently?", ko: "최근에 좋은 책 읽은 거 있어?" },
      { en: "I recently moved to Daejeon.", ko: "나는 최근에 대전으로 이사했다." },
    ],
    synonyms: ["lately", "not long ago"], antonyms: ["long ago"], collocations: ["until recently", "only recently", "more recently"],
    mistake: "lately는 주로 현재완료와 함께 씁니다: I lately moved ✗ → I recently moved ✓",
    usage: "현재완료와 과거시제 모두와 쓸 수 있습니다. 특정 사건이면 과거시제가 더 흔합니다.",
  },
  {
    id: "journey", word: "journey", ko: "여정, (긴) 여행", ipa: "/ˈdʒɜːrni/", pos: "noun", level: "B1",
    examples: [
      { en: "The journey from Seoul to Busan takes about three hours by KTX.", ko: "KTX로 서울에서 부산까지 가는 데 약 3시간 걸린다." },
      { en: "Learning a language is a long journey.", ko: "언어를 배우는 것은 긴 여정이다." },
    ],
    synonyms: ["trip", "voyage"], antonyms: [], collocations: ["make a journey", "a long journey", "on the journey"],
    mistake: "짧은 여행·출장은 trip이 자연스럽습니다: a business journey ✗ → a business trip ✓",
    usage: "journey는 A에서 B로 이동하는 과정 자체, trip은 다녀오는 여행 전체를 강조합니다.",
  },
  // ── A1 · Unit 1 (l5): Countries and jobs ───────────────────────────────
  {
    id: "country", word: "country", ko: "나라, 국가; 시골", ipa: "/ˈkʌntri/", pos: "noun", level: "A1",
    examples: [
      { en: "Which country are you from?", ko: "어느 나라에서 오셨어요?" },
      { en: "Korea is a small country with a big population.", ko: "한국은 인구가 많은 작은 나라다." },
    ],
    synonyms: ["nation"], antonyms: [], collocations: ["foreign country", "home country", "in the country (시골에서)"],
    mistake: "복수형은 countrys가 아니라 countries입니다 (자음 + y → ies).",
    usage: "'the country'는 '시골'이라는 뜻도 있어 문맥으로 구별합니다: live in the country = 시골에 살다.",
  },
  {
    id: "korean", word: "Korean", ko: "한국의; 한국인; 한국어", ipa: "/kəˈriːən/", pos: "adjective / noun", level: "A1",
    examples: [
      { en: "I'm Korean.", ko: "저는 한국인이에요." },
      { en: "She speaks Korean and English.", ko: "그녀는 한국어와 영어를 한다." },
    ],
    synonyms: [], antonyms: [], collocations: ["Korean food", "speak Korean", "a Korean company"],
    mistake: "국적·언어 이름은 항상 대문자로 시작합니다: korean ✗ → Korean ✓. 나라 이름(Korea)과 형용사(Korean)를 혼동하지 마세요: I'm Korea ✗.",
    usage: "나라(Korea) → 국적·언어(Korean). 같은 패턴: Japan → Japanese, China → Chinese, Canada → Canadian.",
  },
  {
    id: "teacher", word: "teacher", ko: "선생님, 교사", ipa: "/ˈtiːtʃər/", pos: "noun", level: "A1",
    examples: [
      { en: "My mother is a teacher.", ko: "우리 엄마는 교사예요." },
      { en: "Our English teacher is from Ireland.", ko: "우리 영어 선생님은 아일랜드 출신이다." },
    ],
    synonyms: ["instructor", "tutor"], antonyms: ["student"], collocations: ["English teacher", "high school teacher", "a good teacher"],
    mistake: "선생님을 부를 때 'Teacher!'라고 하지 않습니다. 'Mr. Kim', 'Ms. Lee'처럼 성으로 부르세요.",
    usage: "직업을 말할 때는 a/an을 꼭 붙입니다: I'm teacher ✗ → I'm a teacher ✓.",
  },
  {
    id: "doctor", word: "doctor", ko: "의사", ipa: "/ˈdɑːktər/", pos: "noun", level: "A1",
    examples: [
      { en: "He is a doctor at a big hospital.", ko: "그는 큰 병원의 의사다." },
      { en: "You should see a doctor.", ko: "병원에 가 보는 게 좋겠어." },
    ],
    synonyms: ["physician"], antonyms: ["patient"], collocations: ["see a doctor", "go to the doctor", "family doctor"],
    mistake: "'병원에 가다'를 go to hospital로만 말하지 마세요. 가벼운 진료는 'see a doctor / go to the doctor'가 자연스럽습니다.",
    usage: "Dr.는 이름 앞 호칭입니다: Dr. Park. 박사 학위자에게도 씁니다.",
  },
  {
    id: "engineer", word: "engineer", ko: "엔지니어, 기술자", ipa: "/ˌendʒɪˈnɪr/", pos: "noun", level: "A1",
    examples: [
      { en: "I'm an engineer at a car company.", ko: "저는 자동차 회사 엔지니어예요." },
      { en: "My sister wants to be a software engineer.", ko: "내 여동생은 소프트웨어 엔지니어가 되고 싶어 한다." },
    ],
    synonyms: ["technician"], antonyms: [], collocations: ["software engineer", "civil engineer", "sound engineer"],
    mistake: "모음 소리로 시작하므로 a가 아니라 an을 씁니다: a engineer ✗ → an engineer ✓.",
    usage: "강세가 마지막 음절에 있습니다: en-gi-NEER. 한국어식 [엔지니어]처럼 평평하게 읽지 마세요.",
  },
  {
    id: "job", word: "job", ko: "일, 직업, 일자리", ipa: "/dʒɑːb/", pos: "noun", level: "A1",
    examples: [
      { en: "What's your job?", ko: "직업이 뭐예요?" },
      { en: "She has a new job in Busan.", ko: "그녀는 부산에서 새 일자리를 얻었다." },
    ],
    synonyms: ["work", "occupation"], antonyms: [], collocations: ["get a job", "part-time job", "do a good job"],
    mistake: "job은 셀 수 있고 work는 셀 수 없습니다: a work ✗ → a job ✓.",
    usage: "직업을 물을 때 'What's your job?'보다 'What do you do?'가 더 자연스럽고 공손합니다.",
    register: "occupation은 서류·양식에 쓰는 격식 있는 말입니다.",
  },
  // ── A1 · Unit 2 (l5): Time and frequency ───────────────────────────────
  {
    id: "always", word: "always", ko: "항상, 언제나", ipa: "/ˈɔːlweɪz/", pos: "adverb", level: "A1",
    examples: [
      { en: "I always drink coffee in the morning.", ko: "나는 아침에 항상 커피를 마신다." },
      { en: "He is always late.", ko: "그는 항상 늦는다." },
    ],
    synonyms: ["all the time", "every time"], antonyms: ["never"], collocations: ["almost always", "as always", "always remember"],
    mistake: "일반동사 앞, be동사 뒤에 씁니다: I go always ✗ → I always go ✓ / He always is ✗ → He is always ✓.",
    usage: "빈도 100%. 진행형과 쓰면 짜증·불평을 나타냅니다: You're always complaining!",
  },
  {
    id: "often", word: "often", ko: "자주, 종종", ipa: "/ˈɔːfn/", pos: "adverb", level: "A1",
    examples: [
      { en: "We often eat out on Fridays.", ko: "우리는 금요일에 자주 외식한다." },
      { en: "How often do you exercise?", ko: "얼마나 자주 운동해요?" },
    ],
    synonyms: ["frequently"], antonyms: ["rarely", "seldom"], collocations: ["how often", "quite often", "not often"],
    mistake: "t는 보통 발음하지 않습니다: [오픈]에 가깝게 /ˈɔːfn/. [오프텐]도 들리지만 덜 흔합니다.",
    usage: "빈도 약 70%. 'How often…?'은 빈도를 묻는 기본 질문입니다.",
  },
  {
    id: "sometimes", word: "sometimes", ko: "가끔, 때때로", ipa: "/ˈsʌmtaɪmz/", pos: "adverb", level: "A1",
    examples: [
      { en: "I sometimes walk to work.", ko: "나는 가끔 걸어서 출근한다." },
      { en: "Sometimes I cook, and sometimes my husband cooks.", ko: "가끔은 내가, 가끔은 남편이 요리한다." },
    ],
    synonyms: ["occasionally", "now and then"], antonyms: ["always"], collocations: ["only sometimes", "sometimes…, sometimes…"],
    mistake: "sometime(언젠가)과 다릅니다: Call me sometime. (언젠가 전화해) / I sometimes call. (가끔 전화한다)",
    usage: "빈도 약 30~50%. 다른 빈도부사와 달리 문장 맨 앞이나 끝에도 자유롭게 올 수 있습니다.",
  },
  {
    id: "never", word: "never", ko: "절대 ~않다, 한 번도 ~않다", ipa: "/ˈnevər/", pos: "adverb", level: "A1",
    examples: [
      { en: "I never eat breakfast.", ko: "나는 아침을 절대 안 먹는다." },
      { en: "She never drinks alcohol.", ko: "그녀는 술을 전혀 마시지 않는다." },
    ],
    synonyms: ["not ever"], antonyms: ["always"], collocations: ["never mind", "never again", "almost never"],
    mistake: "never 자체가 부정이므로 not과 함께 쓰지 않습니다: I don't never eat ✗ → I never eat ✓.",
    usage: "빈도 0%. 동사는 긍정형을 씁니다: She never drinks (drinks에 -s 유지).",
  },
  {
    id: "weekend", word: "weekend", ko: "주말", ipa: "/ˈwiːkend/", pos: "noun", level: "A1",
    examples: [
      { en: "What do you do on the weekend?", ko: "주말에 뭐 해요?" },
      { en: "I visit my grandparents at weekends.", ko: "나는 주말마다 조부모님을 찾아뵌다." },
    ],
    synonyms: [], antonyms: ["weekday"], collocations: ["on the weekend (미국)", "at the weekend (영국)", "this weekend", "a long weekend"],
    mistake: "this/next/last 앞에는 전치사를 쓰지 않습니다: on this weekend ✗ → this weekend ✓.",
    usage: "미국식은 on the weekend, 영국식은 at the weekend. 둘 다 맞습니다.",
  },
  {
    id: "oclock", word: "o'clock", ko: "~시 (정각)", ipa: "/əˈklɑːk/", pos: "adverb", level: "A1",
    examples: [
      { en: "The meeting starts at nine o'clock.", ko: "회의는 9시 정각에 시작한다." },
      { en: "It's three o'clock.", ko: "3시다." },
    ],
    synonyms: [], antonyms: [], collocations: ["at … o'clock", "eleven o'clock"],
    mistake: "정각에만 씁니다: 7:30 o'clock ✗ → seven thirty / half past seven ✓. 숫자 뒤 a.m./p.m.과 함께 쓰지 않습니다: 9 o'clock a.m. ✗.",
    usage: "시각 앞 전치사는 at입니다: at seven o'clock. 구어에서는 o'clock을 생략하기도 합니다: at seven.",
  },
  // ── A2 · Unit 1: Travel memories / holiday activities ──────────────────
  {
    id: "trip", word: "trip", ko: "여행 (다녀오는 짧은 여행)", ipa: "/trɪp/", pos: "noun", level: "A2",
    examples: [
      { en: "We took a trip to Gyeongju last spring.", ko: "우리는 지난봄에 경주로 여행을 갔다." },
      { en: "How was your trip?", ko: "여행 어땠어?" },
    ],
    synonyms: ["journey", "holiday"], antonyms: [], collocations: ["take a trip", "a business trip", "a day trip", "a school trip"],
    mistake: "'여행 가다'를 go to trip으로 말하지 않습니다: go to trip ✗ → go on a trip / take a trip ✓.",
    usage: "trip은 갔다가 돌아오는 비교적 짧은 여행입니다. 동사로 '여행하다'는 travel을 씁니다.",
  },
  {
    id: "visit", word: "visit", ko: "방문하다; 방문", ipa: "/ˈvɪzɪt/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "We visited my aunt in Daegu.", ko: "우리는 대구에 있는 이모를 방문했다." },
      { en: "It was my first visit to Japan.", ko: "그것이 나의 첫 일본 방문이었다." },
    ],
    synonyms: ["go to", "see"], antonyms: [], collocations: ["visit a museum", "pay a visit", "a short visit"],
    mistake: "visit 뒤에는 전치사 없이 장소·사람이 바로 옵니다: visit to Paris ✗ → visit Paris ✓. 명사 visit에는 to를 씁니다: my visit to Paris.",
    usage: "규칙동사라 과거형은 visited /ˈvɪzɪtɪd/입니다(t로 끝나므로 /ɪd/).",
  },
  {
    id: "stay", word: "stay", ko: "머무르다, 묵다", ipa: "/steɪ/", pos: "verb", level: "A2",
    examples: [
      { en: "We stayed at a small hotel near the beach.", ko: "우리는 해변 근처의 작은 호텔에 묵었다." },
      { en: "I stayed home all weekend.", ko: "나는 주말 내내 집에 있었다." },
    ],
    synonyms: ["remain", "spend time"], antonyms: ["leave"], collocations: ["stay at a hotel", "stay with friends", "stay up late", "stay home"],
    mistake: "숙소에 묵을 때는 at, 사람 집에 머물 때는 with: stay in my friend ✗ → stay with my friend ✓.",
    usage: "stay home은 미국식, stay at home은 영국식으로 둘 다 맞습니다.",
  },
  {
    id: "beach", word: "beach", ko: "해변, 바닷가", ipa: "/biːtʃ/", pos: "noun", level: "A2",
    examples: [
      { en: "We walked along the beach at sunset.", ko: "우리는 해 질 녘에 해변을 따라 걸었다." },
      { en: "Haeundae Beach was very crowded.", ko: "해운대 해수욕장은 매우 붐볐다." },
    ],
    synonyms: ["seaside", "shore"], antonyms: [], collocations: ["on the beach", "at the beach", "a sandy beach"],
    mistake: "/iː/를 짧게 발음하면 전혀 다른(비속어) 단어처럼 들립니다. '비-치'처럼 길게 발음하세요.",
    usage: "해변 '위에서' 하는 일은 on the beach(lie on the beach), 장소로서 '해변에'는 at the beach.",
  },
  {
    id: "view", word: "view", ko: "경치, 전망; 견해", ipa: "/vjuː/", pos: "noun", level: "A2",
    examples: [
      { en: "Our room had a great view of the sea.", ko: "우리 방은 바다 전망이 아주 좋았다." },
      { en: "The view from the top was amazing.", ko: "정상에서 본 경치는 놀라웠다." },
    ],
    synonyms: ["scenery", "sight"], antonyms: [], collocations: ["a view of", "an ocean view", "enjoy the view", "in my view (내 생각에)"],
    mistake: "scenery는 셀 수 없는 명사지만 view는 셀 수 있습니다: a beautiful scenery ✗ → beautiful scenery / a beautiful view ✓.",
    usage: "'~의 경치'는 a view of + 장소, '~에서 본 경치'는 the view from + 장소입니다.",
  },
  {
    id: "amazing", word: "amazing", ko: "놀라운, 굉장한", ipa: "/əˈmeɪzɪŋ/", pos: "adjective", level: "A2",
    examples: [
      { en: "The food was amazing.", ko: "음식이 정말 굉장했다." },
      { en: "We had an amazing time in Jeju.", ko: "우리는 제주에서 정말 멋진 시간을 보냈다." },
    ],
    synonyms: ["wonderful", "incredible", "fantastic"], antonyms: ["terrible", "boring"], collocations: ["an amazing time", "amazing view", "absolutely amazing"],
    mistake: "amazing(놀라운: 대상)과 amazed(놀란: 사람의 감정)를 구별하세요: I was amazing ✗ → I was amazed ✓.",
    usage: "very amazing보다 absolutely/really amazing이 자연스럽습니다. 이미 강한 형용사라 very와 잘 쓰지 않습니다.",
    register: "구어에서 매우 흔합니다. 격식 있는 글에서는 remarkable, impressive를 씁니다.",
  },
  {
    id: "sightseeing", word: "sightseeing", ko: "관광", ipa: "/ˈsaɪtsiːɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "We went sightseeing in Rome.", ko: "우리는 로마에서 관광을 했다." },
      { en: "There was no time for sightseeing.", ko: "관광할 시간이 없었다." },
    ],
    synonyms: ["touring"], antonyms: [], collocations: ["go sightseeing", "a sightseeing tour", "do some sightseeing"],
    mistake: "go to sightseeing ✗ → go sightseeing ✓. 'go + -ing 활동'에는 to를 쓰지 않습니다(go shopping, go swimming).",
    usage: "셀 수 없는 명사입니다: a sightseeing ✗.",
  },
  {
    id: "souvenir", word: "souvenir", ko: "기념품", ipa: "/ˌsuːvəˈnɪr/", pos: "noun", level: "A2",
    examples: [
      { en: "I bought some souvenirs for my coworkers.", ko: "동료들에게 줄 기념품을 샀다." },
      { en: "This mug is a souvenir from London.", ko: "이 머그잔은 런던에서 산 기념품이다." },
    ],
    synonyms: ["keepsake", "memento"], antonyms: [], collocations: ["souvenir shop", "buy souvenirs", "a souvenir from"],
    mistake: "강세는 마지막 음절입니다: sou-ve-NIR. [수베니어]처럼 첫 음절에 강세를 두지 마세요.",
    usage: "'~에서 산 기념품'은 a souvenir from + 장소. 남에게 주는 선물은 gift / present라고도 합니다.",
  },
  {
    id: "pack", word: "pack", ko: "(짐을) 싸다", ipa: "/pæk/", pos: "verb", level: "A2",
    examples: [
      { en: "Did you pack your passport?", ko: "여권 챙겼어?" },
      { en: "I packed my bag the night before.", ko: "전날 밤에 가방을 쌌다." },
    ],
    synonyms: ["get ready"], antonyms: ["unpack"], collocations: ["pack a bag", "pack light (짐을 가볍게 싸다)", "pack up"],
    mistake: "'짐을 싸다'를 make a baggage라고 하지 않습니다: pack (my bags) ✓.",
    usage: "목적어 없이 'I need to pack.'(짐 싸야 해)만으로도 씁니다. 반대는 unpack(짐을 풀다).",
  },
  {
    id: "flight", word: "flight", ko: "비행, 항공편", ipa: "/flaɪt/", pos: "noun", level: "A2",
    examples: [
      { en: "Our flight was delayed for two hours.", ko: "우리 항공편이 두 시간 지연됐다." },
      { en: "It's a twelve-hour flight to New York.", ko: "뉴욕까지는 12시간 비행이다." },
    ],
    synonyms: [], antonyms: [], collocations: ["catch a flight", "miss a flight", "book a flight", "a direct flight"],
    mistake: "'12시간 비행'처럼 숫자가 형용사로 쓰이면 hour에 -s를 붙이지 않습니다: a twelve-hours flight ✗.",
    usage: "비행기 자체는 plane, 그 비행기를 타는 일정·편은 flight입니다: I missed my flight.",
  },
  {
    id: "tourist", word: "tourist", ko: "관광객", ipa: "/ˈtʊrɪst/", pos: "noun", level: "A2",
    examples: [
      { en: "The palace was full of tourists.", ko: "궁궐은 관광객으로 가득했다." },
      { en: "Insadong is popular with tourists.", ko: "인사동은 관광객에게 인기가 많다." },
    ],
    synonyms: ["visitor", "traveller"], antonyms: ["local"], collocations: ["tourist attraction", "tourist information", "foreign tourists"],
    mistake: "tourist는 사람, tour는 여행·견학입니다: I joined a tourist ✗ → I joined a tour ✓.",
    usage: "tourist attraction은 '관광 명소'입니다. 현지 사람은 local이라고 합니다.",
  },
  {
    id: "rent", word: "rent", ko: "빌리다(돈을 내고); 임대료", ipa: "/rent/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "We rented a car in Jeju.", ko: "우리는 제주에서 차를 빌렸다." },
      { en: "The rent here is very high.", ko: "이곳은 월세가 매우 비싸다." },
    ],
    synonyms: ["hire (영국)"], antonyms: ["return"], collocations: ["rent a car", "rent a bike", "pay rent"],
    mistake: "돈을 내고 빌리는 것은 rent, 무료로 빌리는 것은 borrow입니다: I borrowed a car from the company(렌터카) ✗ → I rented a car ✓.",
    usage: "영국에서는 차·자전거를 빌릴 때 hire도 씁니다: hire a car.",
  },
  // ── A1 · Unit 3: Family and people ─────────────────────────────────────
  {
    id: "parents", word: "parents", ko: "부모님", ipa: "/ˈperənts/", pos: "noun (plural)", level: "A1",
    examples: [
      { en: "My parents live in Suwon.", ko: "우리 부모님은 수원에 사신다." },
      { en: "I call my parents every Sunday.", ko: "나는 일요일마다 부모님께 전화한다." },
    ],
    synonyms: ["mom and dad", "mother and father"], antonyms: ["children"], collocations: ["my parents", "live with my parents", "parents' house"],
    mistake: "'부모님 집'은 parents' house(아포스트로피가 s 뒤)입니다. parent's는 부모 한 분입니다.",
    usage: "한 분을 말할 때는 parent(a single parent = 한부모). 대화에서는 my mom and dad도 자주 씁니다.",
  },
  {
    id: "sibling", word: "sibling", ko: "형제자매", ipa: "/ˈsɪblɪŋ/", pos: "noun", level: "A1",
    examples: [
      { en: "Do you have any siblings?", ko: "형제자매 있어요?" },
      { en: "I have two siblings, a brother and a sister.", ko: "형제자매가 둘 있어요, 남자 하나 여자 하나." },
    ],
    synonyms: ["brother or sister"], antonyms: ["only child"], collocations: ["older sibling", "younger sibling", "an only child (외동)"],
    mistake: "영어에는 '형, 오빠, 언니, 누나' 구별이 없습니다. older brother / older sister로 말합니다.",
    usage: "질문할 때 특히 유용합니다: Do you have any siblings? 형제자매가 없으면 I'm an only child.",
  },
  {
    id: "cousin", word: "cousin", ko: "사촌", ipa: "/ˈkʌzn/", pos: "noun", level: "A1",
    examples: [
      { en: "My cousin is the same age as me.", ko: "내 사촌은 나랑 동갑이다." },
      { en: "We have a lot of cousins.", ko: "우리는 사촌이 많다." },
    ],
    synonyms: [], antonyms: [], collocations: ["first cousin", "my cousin's wedding"],
    mistake: "발음은 [커즌] /ˈkʌzn/입니다. 철자 ou를 [쿠]로 읽지 마세요.",
    usage: "영어 cousin은 성별과 친가·외가 구별이 없습니다. 필요하면 'my cousin on my mom's side'라고 합니다.",
  },
  {
    id: "aunt", word: "aunt", ko: "이모, 고모, 숙모", ipa: "/ænt/", pos: "noun", level: "A1",
    examples: [
      { en: "My aunt is a nurse.", ko: "우리 이모는 간호사다." },
      { en: "We visited Aunt Mira on Chuseok.", ko: "우리는 추석에 미라 고모를 찾아뵀다." },
    ],
    synonyms: ["auntie (친근)"], antonyms: ["uncle"], collocations: ["my aunt and uncle", "Aunt + 이름"],
    mistake: "aunt는 이모·고모·숙모를 모두 포함합니다. 구별하려면 my mom's sister(이모)처럼 설명합니다.",
    usage: "미국식은 /ænt/(앤트), 영국식은 /ɑːnt/(안트). 이름 앞 호칭으로 쓸 때는 대문자: Aunt Mira.",
  },
  {
    id: "uncle", word: "uncle", ko: "삼촌, 외삼촌, 이모부, 고모부", ipa: "/ˈʌŋkl/", pos: "noun", level: "A1",
    examples: [
      { en: "My uncle has a restaurant in Busan.", ko: "우리 삼촌은 부산에서 식당을 하신다." },
      { en: "Uncle Tom taught me to swim.", ko: "톰 삼촌이 수영을 가르쳐 주셨다." },
    ],
    synonyms: [], antonyms: ["aunt"], collocations: ["my uncle's house", "Uncle + 이름"],
    mistake: "한국어처럼 '아저씨'라는 뜻으로 모르는 사람에게 uncle이라고 부르지 않습니다.",
    usage: "아버지·어머니의 남자 형제, 그리고 이모·고모의 남편 모두 uncle입니다.",
  },
  {
    id: "grandparents", word: "grandparents", ko: "조부모님", ipa: "/ˈɡrænperənts/", pos: "noun (plural)", level: "A1",
    examples: [
      { en: "My grandparents live in the countryside.", ko: "우리 조부모님은 시골에 사신다." },
      { en: "I visit my grandparents twice a year.", ko: "나는 일 년에 두 번 조부모님을 찾아뵌다." },
    ],
    synonyms: [], antonyms: ["grandchildren"], collocations: ["grandmother / grandfather", "grandma / grandpa (친근)"],
    mistake: "발음할 때 d는 거의 소리 나지 않습니다: [그랜페어런츠].",
    usage: "친가·외가 구별 없이 grandmother, grandfather를 씁니다. 필요하면 my mom's parents라고 합니다.",
  },
  {
    id: "tall", word: "tall", ko: "키가 큰, 높은", ipa: "/tɔːl/", pos: "adjective", level: "A1",
    examples: [
      { en: "My brother is very tall.", ko: "우리 오빠는 키가 아주 크다." },
      { en: "How tall are you?", ko: "키가 얼마예요?" },
    ],
    synonyms: [], antonyms: ["short"], collocations: ["tall and thin", "a tall building", "180 centimetres tall"],
    mistake: "사람의 키에는 big이 아니라 tall을 씁니다: He is big은 '덩치가 크다'는 뜻입니다.",
    usage: "키를 말할 때: I'm 170 centimetres tall. / How tall is she?",
  },
  {
    id: "young", word: "young", ko: "젊은, 어린", ipa: "/jʌŋ/", pos: "adjective", level: "A1",
    examples: [
      { en: "My mother looks young for her age.", ko: "우리 엄마는 나이에 비해 젊어 보이신다." },
      { en: "She has a young son.", ko: "그녀에게는 어린 아들이 있다." },
    ],
    synonyms: ["little (어린)"], antonyms: ["old"], collocations: ["young people", "look young", "when I was young"],
    mistake: "동생은 young brother가 아니라 younger brother(비교급)라고 합니다.",
    usage: "the young은 '젊은이들'이라는 뜻입니다. 비교급 younger, 최상급 youngest.",
  },
  {
    id: "kind", word: "kind", ko: "친절한, 다정한; 종류", ipa: "/kaɪnd/", pos: "adjective / noun", level: "A1",
    examples: [
      { en: "My grandmother is very kind.", ko: "우리 할머니는 정말 다정하시다." },
      { en: "It's kind of you to help.", ko: "도와주시다니 친절하시네요." },
    ],
    synonyms: ["nice", "friendly"], antonyms: ["unkind", "mean"], collocations: ["kind to someone", "It's kind of you", "what kind of (어떤 종류의)"],
    mistake: "'~에게 친절하다'는 kind to입니다: kind for me ✗ → kind to me ✓.",
    usage: "명사로는 '종류'입니다: What kind of music do you like? 문맥으로 구별합니다.",
  },
  {
    id: "funny", word: "funny", ko: "웃긴, 재미있는", ipa: "/ˈfʌni/", pos: "adjective", level: "A1",
    examples: [
      { en: "My dad is really funny.", ko: "우리 아빠는 정말 웃기시다." },
      { en: "That's a funny story.", ko: "그거 웃긴 이야기다." },
    ],
    synonyms: ["humorous"], antonyms: ["serious"], collocations: ["a funny story", "really funny", "funny-looking"],
    mistake: "'재미있는(흥미로운)'은 interesting, '재미있는 시간'은 fun입니다: The class was funny는 '수업이 우스꽝스러웠다'로 들립니다.",
    usage: "funny는 웃음을 주는 것, fun은 즐거운 것, interesting은 흥미로운 것입니다.",
  },
  {
    id: "quiet", word: "quiet", ko: "조용한, 말수가 적은", ipa: "/ˈkwaɪət/", pos: "adjective", level: "A1",
    examples: [
      { en: "My sister is quiet, but she's very smart.", ko: "우리 언니는 조용하지만 아주 똑똑하다." },
      { en: "Please be quiet in the library.", ko: "도서관에서는 조용히 해 주세요." },
    ],
    synonyms: ["shy", "calm"], antonyms: ["loud", "talkative"], collocations: ["a quiet person", "a quiet street", "keep quiet"],
    mistake: "quite(꽤)와 철자를 혼동하지 마세요: quiet /ˈkwaɪət/ 두 음절, quite /kwaɪt/ 한 음절.",
    usage: "사람에게 쓰면 '말수가 적은', 장소에 쓰면 '조용한'입니다.",
  },
  {
    id: "hair", word: "hair", ko: "머리카락, 털", ipa: "/her/", pos: "noun", level: "A1",
    examples: [
      { en: "She has long black hair.", ko: "그녀는 머리가 길고 검다." },
      { en: "He has short curly hair.", ko: "그는 짧은 곱슬머리다." },
    ],
    synonyms: [], antonyms: [], collocations: ["long / short hair", "curly / straight hair", "dye my hair", "get a haircut"],
    mistake: "머리카락 전체는 셀 수 없는 명사입니다: She has long hairs ✗ → long hair ✓. 한 가닥만 a hair.",
    usage: "형용사 순서: 길이 → 모양 → 색: long straight brown hair.",
  },
  // ── A1 · Unit 4: Food and ordering ─────────────────────────────────────
  {
    id: "water", word: "water", ko: "물", ipa: "/ˈwɔːtər/", pos: "noun (uncountable)", level: "A1",
    examples: [
      { en: "Can I have a glass of water, please?", ko: "물 한 잔 주시겠어요?" },
      { en: "Drink more water in summer.", ko: "여름에는 물을 더 많이 마셔." },
    ],
    synonyms: [], antonyms: [], collocations: ["a glass of water", "a bottle of water", "tap water", "sparkling water"],
    mistake: "셀 수 없는 명사라 waters, a water(일반 문장)로 쓰지 않습니다. 셀 때는 a glass/bottle of water.",
    usage: "미국식은 t를 부드럽게 [워러], 영국식은 [워터]에 가깝게 발음합니다. 식당에서 수돗물은 tap water.",
  },
  {
    id: "bread", word: "bread", ko: "빵", ipa: "/bred/", pos: "noun (uncountable)", level: "A1",
    examples: [
      { en: "I have bread and eggs for breakfast.", ko: "나는 아침으로 빵과 계란을 먹는다." },
      { en: "Could you buy a loaf of bread?", ko: "빵 한 덩어리 사다 줄래?" },
    ],
    synonyms: [], antonyms: [], collocations: ["a slice of bread", "a loaf of bread", "fresh bread", "bread and butter"],
    mistake: "bread는 셀 수 없습니다: two breads ✗ → two slices / loaves of bread ✓. 빵 하나하나는 a roll, a bun이라고도 합니다.",
    usage: "ea가 짧은 /e/ 소리입니다: [브레드]. [브리드]로 읽지 마세요.",
  },
  {
    id: "vegetable", word: "vegetable", ko: "채소", ipa: "/ˈvedʒtəbl/", pos: "noun", level: "A1",
    examples: [
      { en: "Eat more vegetables.", ko: "채소를 더 많이 먹어." },
      { en: "Carrots are my favourite vegetable.", ko: "당근은 내가 제일 좋아하는 채소다." },
    ],
    synonyms: ["veggie (구어)"], antonyms: [], collocations: ["fresh vegetables", "vegetable soup", "grow vegetables"],
    mistake: "보통 3음절로 발음합니다: VEG-ta-ble /ˈvedʒtəbl/. [베지테이블]처럼 4음절로 늘리지 마세요.",
    usage: "셀 수 있는 명사라 복수 vegetables를 자주 씁니다.",
  },
  {
    id: "fruit", word: "fruit", ko: "과일", ipa: "/fruːt/", pos: "noun", level: "A1",
    examples: [
      { en: "I eat fruit every day.", ko: "나는 매일 과일을 먹는다." },
      { en: "Strawberries are my favourite fruit.", ko: "딸기는 내가 제일 좋아하는 과일이다." },
    ],
    synonyms: [], antonyms: [], collocations: ["fresh fruit", "a piece of fruit", "fruit juice", "fruit salad"],
    mistake: "과일 전체를 말할 때는 보통 셀 수 없게 씁니다: I bought some fruit ✓ (fruits는 여러 '종류'를 강조할 때만).",
    usage: "발음은 [프루트] /fruːt/ 한 음절이고, ui는 '우-' 소리입니다.",
  },
  {
    id: "meat", word: "meat", ko: "고기", ipa: "/miːt/", pos: "noun (uncountable)", level: "A1",
    examples: [
      { en: "He doesn't eat meat.", ko: "그는 고기를 먹지 않는다." },
      { en: "This meat is very tender.", ko: "이 고기는 아주 부드럽다." },
    ],
    synonyms: [], antonyms: [], collocations: ["red meat", "a piece of meat", "grilled meat"],
    mistake: "meet(만나다)와 발음이 같습니다 /miːt/. 철자로만 구별됩니다.",
    usage: "종류별 이름: beef(소고기), pork(돼지고기), chicken(닭고기), lamb(양고기).",
  },
  {
    id: "cheese", word: "cheese", ko: "치즈", ipa: "/tʃiːz/", pos: "noun (uncountable)", level: "A1",
    examples: [
      { en: "Do you want cheese on your burger?", ko: "버거에 치즈 넣을래?" },
      { en: "I bought a slice of cheese.", ko: "치즈 한 장을 샀다." },
    ],
    synonyms: [], antonyms: [], collocations: ["a slice of cheese", "a piece of cheese", "cheese cake"],
    mistake: "/iː/를 길게, 끝은 /z/: [치-즈]. chips(/ɪ/, /s/)와 헷갈리지 않게 하세요.",
    usage: "셀 수 없는 명사입니다. 사진 찍을 때 'Say cheese!'라고 합니다.",
  },
  {
    id: "menu", word: "menu", ko: "메뉴, 차림표", ipa: "/ˈmenjuː/", pos: "noun", level: "A1",
    examples: [
      { en: "Can I see the menu, please?", ko: "메뉴판 좀 볼 수 있을까요?" },
      { en: "What's on the menu today?", ko: "오늘 메뉴가 뭐예요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["on the menu", "the lunch menu", "a set menu"],
    mistake: "한국어의 '메뉴'는 음식 하나를 뜻하기도 하지만 영어 menu는 차림표 전체입니다: What menu do you want? ✗ → What would you like? ✓",
    usage: "음식 하나는 dish 또는 item이라고 합니다: This dish is very popular.",
  },
  {
    id: "order", word: "order", ko: "주문하다; 주문", ipa: "/ˈɔːrdər/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "Are you ready to order?", ko: "주문하시겠어요?" },
      { en: "I ordered a coffee and a muffin.", ko: "나는 커피와 머핀을 주문했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["ready to order", "take an order", "order food online", "place an order"],
    mistake: "order 뒤에 바로 음식이 옵니다: order for a pizza ✗ → order a pizza ✓.",
    usage: "점원이 'Can I take your order?'라고 물으면 'I'd like…'로 답합니다.",
  },
  {
    id: "bill", word: "bill", ko: "계산서, 청구서", ipa: "/bɪl/", pos: "noun", level: "A1",
    examples: [
      { en: "Could we have the bill, please?", ko: "계산서 주시겠어요?" },
      { en: "The electricity bill is high this month.", ko: "이번 달 전기 요금이 많이 나왔다." },
    ],
    synonyms: ["check (미국)"], antonyms: [], collocations: ["ask for the bill", "pay the bill", "split the bill"],
    mistake: "/ɪ/가 짧습니다: [빌]. 길게 [비-일]로 늘이면 다른 단어처럼 들립니다.",
    usage: "미국에서는 식당 계산서를 check라고 많이 합니다: Can I get the check?",
  },
  {
    id: "waiter", word: "waiter", ko: "종업원, 웨이터", ipa: "/ˈweɪtər/", pos: "noun", level: "A1",
    examples: [
      { en: "The waiter brought our food quickly.", ko: "종업원이 음식을 빨리 가져다주었다." },
      { en: "Let's ask the waiter.", ko: "종업원에게 물어보자." },
    ],
    synonyms: ["server"], antonyms: ["customer"], collocations: ["ask the waiter", "a friendly waiter"],
    mistake: "종업원을 부를 때 'Waiter!'라고 외치면 무례하게 들릴 수 있습니다. 'Excuse me!'라고 하세요.",
    usage: "요즘은 성별 구분 없이 server라는 말도 많이 씁니다.",
  },
  {
    id: "delicious", word: "delicious", ko: "아주 맛있는", ipa: "/dɪˈlɪʃəs/", pos: "adjective", level: "A1",
    examples: [
      { en: "This soup is delicious!", ko: "이 국 정말 맛있다!" },
      { en: "We had a delicious dinner.", ko: "우리는 맛있는 저녁을 먹었다." },
    ],
    synonyms: ["tasty", "yummy (구어)"], antonyms: ["disgusting"], collocations: ["absolutely delicious", "smell delicious", "look delicious"],
    mistake: "이미 '아주 맛있는'이라는 강한 뜻이라 very delicious보다 really/absolutely delicious가 자연스럽습니다.",
    usage: "강세는 두 번째 음절: de-LI-cious. 일상 대화에서는 'It's so good!'도 많이 씁니다.",
  },
  {
    id: "spicy", word: "spicy", ko: "매운", ipa: "/ˈspaɪsi/", pos: "adjective", level: "A1",
    examples: [
      { en: "Is this dish spicy?", ko: "이 요리 매워요?" },
      { en: "I can't eat spicy food.", ko: "나는 매운 음식을 못 먹는다." },
    ],
    synonyms: ["hot"], antonyms: ["mild"], collocations: ["spicy food", "too spicy", "a little spicy", "not spicy at all"],
    mistake: "hot은 '뜨거운'과 '매운' 두 뜻이 있어 헷갈릴 수 있습니다. 매운맛은 spicy가 분명합니다.",
    usage: "덜 맵게 해 달라고 할 때: Can you make it less spicy? / mild(순한) 맛으로 주세요: Mild, please.",
  },
  // ── A1 · Unit 5: Around town ───────────────────────────────────────────
  {
    id: "bank", word: "bank", ko: "은행; 둑", ipa: "/bæŋk/", pos: "noun", level: "A1",
    examples: [
      { en: "Is there a bank near here?", ko: "이 근처에 은행 있어요?" },
      { en: "I need to go to the bank.", ko: "은행에 가야 해." },
    ],
    synonyms: [], antonyms: [], collocations: ["go to the bank", "bank account", "river bank"],
    mistake: "/æ/를 크게 벌려 [뱅크]가 아닌 [배앵크]에 가깝게 말하세요. 끝에 '으'를 붙이지 마세요.",
    usage: "'go to the bank'는 특정 은행이 아니어도 the를 씁니다(일상적인 장소). river bank는 '강둑'입니다.",
  },
  {
    id: "hospital", word: "hospital", ko: "병원 (종합병원)", ipa: "/ˈhɑːspɪtl/", pos: "noun", level: "A1",
    examples: [
      { en: "My mother works at a hospital.", ko: "우리 엄마는 병원에서 일하신다." },
      { en: "He's in hospital with a broken leg.", ko: "그는 다리가 부러져 입원해 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["go to hospital (입원·치료)", "in hospital", "a children's hospital"],
    mistake: "가벼운 진료를 받는 동네 의원은 hospital이 아니라 clinic 또는 the doctor's입니다.",
    usage: "영국은 'in hospital'(입원 중), 미국은 'in the hospital'이라고 합니다. 강세는 첫 음절 HOS-pi-tal.",
  },
  {
    id: "library", word: "library", ko: "도서관", ipa: "/ˈlaɪbreri/", pos: "noun", level: "A1",
    examples: [
      { en: "I study at the library on weekends.", ko: "나는 주말에 도서관에서 공부한다." },
      { en: "The library opens at nine.", ko: "도서관은 9시에 연다." },
    ],
    synonyms: [], antonyms: [], collocations: ["public library", "library card", "borrow books from the library"],
    mistake: "책을 사는 서점은 bookstore(bookshop)입니다. library는 빌리는 곳입니다.",
    usage: "r이 두 번 나옵니다: LI-brar-y. [라이브러리]보다 [라이브레리]에 가깝습니다.",
  },
  {
    id: "supermarket", word: "supermarket", ko: "슈퍼마켓, 마트", ipa: "/ˈsuːpərmɑːrkɪt/", pos: "noun", level: "A1",
    examples: [
      { en: "There's a big supermarket next to the station.", ko: "역 옆에 큰 마트가 있다." },
      { en: "I buy vegetables at the supermarket.", ko: "나는 마트에서 채소를 산다." },
    ],
    synonyms: ["grocery store (미국)"], antonyms: [], collocations: ["go to the supermarket", "supermarket checkout"],
    mistake: "'마트'를 그대로 mart라고 하면 잘 통하지 않습니다. supermarket이나 grocery store를 쓰세요.",
    usage: "작은 편의점은 convenience store입니다.",
  },
  {
    id: "park", word: "park", ko: "공원; 주차하다", ipa: "/pɑːrk/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "Let's take a walk in the park.", ko: "공원에서 산책하자." },
      { en: "You can't park here.", ko: "여기에 주차하시면 안 됩니다." },
    ],
    synonyms: [], antonyms: [], collocations: ["in the park", "a theme park", "park the car", "parking lot"],
    mistake: "공원 '안에서' 하는 일은 in the park입니다: at the park도 쓰지만 활동은 in이 더 흔합니다.",
    usage: "동사 park는 '주차하다'. 주차장은 parking lot(미국) / car park(영국).",
  },
  {
    id: "station", word: "station", ko: "역, 정거장", ipa: "/ˈsteɪʃn/", pos: "noun", level: "A1",
    examples: [
      { en: "The station is a five-minute walk from here.", ko: "역은 여기서 걸어서 5분이다." },
      { en: "Get off at Seoul Station.", ko: "서울역에서 내리세요." },
    ],
    synonyms: ["stop (버스 정류장)"], antonyms: [], collocations: ["train station", "subway station", "police station", "gas station"],
    mistake: "버스 정류장은 보통 bus stop이라고 합니다. bus station은 터미널입니다.",
    usage: "역 이름 앞에는 관사를 쓰지 않습니다: at Gangnam Station.",
  },
  {
    id: "next-to", word: "next to", ko: "~ 옆에", ipa: "/ˈnekst tə/", pos: "preposition", level: "A1",
    examples: [
      { en: "The café is next to the bank.", ko: "카페는 은행 옆에 있다." },
      { en: "Can I sit next to you?", ko: "옆에 앉아도 될까요?" },
    ],
    synonyms: ["beside"], antonyms: [], collocations: ["right next to", "next to each other"],
    mistake: "next to 뒤에 of를 쓰지 않습니다: next to of the bank ✗.",
    usage: "'바로 옆'은 right next to. beside도 같은 뜻이지만 조금 더 문어적입니다.",
  },
  {
    id: "between", word: "between", ko: "(둘) 사이에", ipa: "/bɪˈtwiːn/", pos: "preposition", level: "A1",
    examples: [
      { en: "The pharmacy is between the bakery and the bank.", ko: "약국은 빵집과 은행 사이에 있다." },
      { en: "I'm free between two and four.", ko: "2시에서 4시 사이에 시간이 돼." },
    ],
    synonyms: [], antonyms: [], collocations: ["between A and B", "in between"],
    mistake: "between 뒤에는 두 대상을 and로 연결합니다: between the bank or the café ✗.",
    usage: "셋 이상 '사이에(가운데)'는 among을 씁니다: among the trees.",
  },
  {
    id: "opposite", word: "opposite", ko: "~ 맞은편에; 반대의", ipa: "/ˈɑːpəzɪt/", pos: "preposition / adjective", level: "A1",
    examples: [
      { en: "The bus stop is opposite the school.", ko: "버스 정류장은 학교 맞은편에 있다." },
      { en: "Hot is the opposite of cold.", ko: "뜨거운은 차가운의 반대말이다." },
    ],
    synonyms: ["across from (미국)"], antonyms: [], collocations: ["opposite the station", "the opposite of", "on the opposite side"],
    mistake: "전치사 opposite 뒤에는 of를 쓰지 않습니다: opposite of the school ✗ → opposite the school ✓. 명사 '반대'일 때만 the opposite of.",
    usage: "미국에서는 across from을 더 자주 씁니다: across from the school.",
  },
  {
    id: "behind", word: "behind", ko: "~ 뒤에", ipa: "/bɪˈhaɪnd/", pos: "preposition", level: "A1",
    examples: [
      { en: "There's a parking lot behind the building.", ko: "건물 뒤에 주차장이 있다." },
      { en: "The cat is hiding behind the sofa.", ko: "고양이가 소파 뒤에 숨어 있다." },
    ],
    synonyms: ["at the back of"], antonyms: ["in front of"], collocations: ["right behind", "behind the house", "leave behind (두고 오다)"],
    mistake: "behind 뒤에 of를 붙이지 않습니다: behind of the building ✗.",
    usage: "강세는 두 번째 음절: be-HIND.",
  },
  {
    id: "in-front-of", word: "in front of", ko: "~ 앞에", ipa: "/ɪn ˈfrʌnt əv/", pos: "preposition", level: "A1",
    examples: [
      { en: "Let's meet in front of the cinema.", ko: "영화관 앞에서 만나자." },
      { en: "There's a tree in front of my house.", ko: "우리 집 앞에 나무가 있다." },
    ],
    synonyms: [], antonyms: ["behind"], collocations: ["in front of the station", "right in front of"],
    mistake: "of를 빼먹지 마세요: in front the bank ✗. 그리고 '맞은편'(길 건너)은 opposite입니다.",
    usage: "만남 장소를 정할 때 가장 많이 씁니다: Meet me in front of exit 3.",
  },
  {
    id: "near", word: "near", ko: "~ 가까이에, 근처에", ipa: "/nɪr/", pos: "preposition / adjective", level: "A1",
    examples: [
      { en: "I live near the river.", ko: "나는 강 근처에 산다." },
      { en: "Is there a pharmacy near here?", ko: "이 근처에 약국 있어요?" },
    ],
    synonyms: ["close to"], antonyms: ["far from"], collocations: ["near here", "near the station", "the nearest (가장 가까운)"],
    mistake: "near 뒤에 to를 쓰지 않는 것이 일반적입니다: near to here ✗ → near here ✓. close to에는 to가 필요합니다.",
    usage: "길을 물을 때 'near here'를 문장 끝에 붙이면 됩니다. 가장 가까운 곳은 the nearest …",
  },
  // ── A1 · Unit 6: Everyday actions / clothes ────────────────────────────
  {
    id: "cook", word: "cook", ko: "요리하다; 요리사", ipa: "/kʊk/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "I'm cooking dinner for my family.", ko: "가족을 위해 저녁을 만들고 있다." },
      { en: "My dad is a great cook.", ko: "우리 아빠는 요리를 정말 잘하신다." },
    ],
    synonyms: ["make (food)"], antonyms: [], collocations: ["cook dinner", "cook rice", "a good cook"],
    mistake: "요리하는 사람은 cook입니다. cooker는 요리 기구(가스레인지)입니다: My mom is a good cooker ✗.",
    usage: "직업 요리사는 chef라고도 합니다. 집에서 요리를 잘하는 사람은 a good cook.",
  },
  {
    id: "clean", word: "clean", ko: "청소하다; 깨끗한", ipa: "/kliːn/", pos: "verb / adjective", level: "A1",
    examples: [
      { en: "I'm cleaning my room.", ko: "방 청소하는 중이야." },
      { en: "The kitchen is very clean.", ko: "부엌이 아주 깨끗하다." },
    ],
    synonyms: ["tidy"], antonyms: ["dirty", "messy"], collocations: ["clean the house", "clean up", "keep it clean"],
    mistake: "'청소하다'를 do cleaning이라고만 쓰지 마세요. clean + 장소가 가장 간단합니다: clean the bathroom.",
    usage: "clean up은 '어질러진 것을 치우다'라는 뜻으로 많이 씁니다.",
  },
  {
    id: "wait", word: "wait", ko: "기다리다", ipa: "/weɪt/", pos: "verb", level: "A1",
    examples: [
      { en: "I'm waiting for the bus.", ko: "버스를 기다리고 있다." },
      { en: "Wait a minute!", ko: "잠깐만!" },
    ],
    synonyms: [], antonyms: [], collocations: ["wait for", "wait in line", "can't wait to"],
    mistake: "'~을 기다리다'는 wait for입니다: I'm waiting you ✗ → I'm waiting for you ✓.",
    usage: "can't wait to는 '빨리 ~하고 싶다'입니다: I can't wait to see you!",
  },
  {
    id: "watch", word: "watch", ko: "(지켜)보다; 손목시계", ipa: "/wɑːtʃ/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "The kids are watching cartoons.", ko: "아이들이 만화를 보고 있다." },
      { en: "I bought a new watch.", ko: "새 손목시계를 샀다." },
    ],
    synonyms: ["look at", "see"], antonyms: [], collocations: ["watch TV", "watch a movie", "watch out (조심해)"],
    mistake: "TV·경기·영화처럼 움직이는 것을 오래 보면 watch, 잠깐 눈을 돌려 보면 look at, 자연스럽게 보이면 see입니다.",
    usage: "영화관에서 보는 영화는 see a movie도 자주 씁니다. 3인칭 단수는 watches.",
  },
  {
    id: "listen", word: "listen", ko: "듣다, 귀 기울이다", ipa: "/ˈlɪsn/", pos: "verb", level: "A1",
    examples: [
      { en: "I'm listening to a podcast.", ko: "팟캐스트를 듣고 있다." },
      { en: "Listen! Someone is singing.", ko: "들어 봐! 누가 노래하고 있어." },
    ],
    synonyms: [], antonyms: [], collocations: ["listen to music", "listen carefully"],
    mistake: "대상 앞에는 to가 필요합니다: listen music ✗ → listen to music ✓. t는 발음하지 않습니다: [리슨].",
    usage: "listen은 의도적으로 듣기, hear는 소리가 들리는 것입니다: I can't hear you.",
  },
  {
    id: "talk", word: "talk", ko: "말하다, 이야기하다", ipa: "/tɔːk/", pos: "verb", level: "A1",
    examples: [
      { en: "She's talking on the phone.", ko: "그녀는 통화 중이다." },
      { en: "Can we talk later?", ko: "나중에 이야기할 수 있을까?" },
    ],
    synonyms: ["speak", "chat"], antonyms: [], collocations: ["talk to someone", "talk about", "talk on the phone"],
    mistake: "l은 발음하지 않습니다: [토크] /tɔːk/. walk도 같습니다.",
    usage: "talk는 대화 중심, speak는 언어·격식 있는 말하기입니다: speak English, talk to a friend.",
  },
  {
    id: "wear", word: "wear", ko: "입다, 쓰다, 신다 (착용한 상태)", ipa: "/wer/", pos: "verb", level: "A1",
    examples: [
      { en: "She's wearing a red dress.", ko: "그녀는 빨간 원피스를 입고 있다." },
      { en: "I wear glasses.", ko: "나는 안경을 쓴다." },
    ],
    synonyms: ["have on"], antonyms: ["take off"], collocations: ["wear a hat", "wear glasses", "wear a uniform"],
    mistake: "한국어는 입다·쓰다·신다·끼다를 구별하지만 영어는 모두 wear입니다. 동작(입는 행위)은 put on: I'm putting on my coat.",
    usage: "과거형은 wore, 과거분사는 worn입니다.",
  },
  {
    id: "shirt", word: "shirt", ko: "셔츠", ipa: "/ʃɜːrt/", pos: "noun", level: "A1",
    examples: [
      { en: "He's wearing a white shirt.", ko: "그는 흰 셔츠를 입고 있다." },
      { en: "This shirt is too small.", ko: "이 셔츠는 너무 작다." },
    ],
    synonyms: [], antonyms: [], collocations: ["a T-shirt", "a long-sleeved shirt", "iron a shirt"],
    mistake: "/ɜːr/ 모음은 입을 작게 하고 [셔-ㄹ트]처럼 냅니다. short(짧은)와 혼동하지 마세요.",
    usage: "반팔 티셔츠는 T-shirt, 와이셔츠는 (dress) shirt입니다. 'Y-shirt'는 콩글리시입니다.",
  },
  {
    id: "jacket", word: "jacket", ko: "재킷, 웃옷", ipa: "/ˈdʒækɪt/", pos: "noun", level: "A1",
    examples: [
      { en: "Take a jacket. It's cold outside.", ko: "재킷 챙겨. 밖에 추워." },
      { en: "I'm wearing my leather jacket.", ko: "가죽 재킷을 입고 있다." },
    ],
    synonyms: ["coat (더 길고 두꺼운 것)"], antonyms: [], collocations: ["a leather jacket", "a denim jacket", "put on a jacket"],
    mistake: "강세는 첫 음절: JACK-et. [자켓]보다 [재킷]에 가깝습니다.",
    usage: "무릎까지 오는 두꺼운 외투는 coat, 짧은 겉옷은 jacket입니다.",
  },
  {
    id: "shoes", word: "shoes", ko: "신발", ipa: "/ʃuːz/", pos: "noun (plural)", level: "A1",
    examples: [
      { en: "Please take off your shoes.", ko: "신발을 벗어 주세요." },
      { en: "I need new running shoes.", ko: "새 운동화가 필요하다." },
    ],
    synonyms: ["footwear"], antonyms: [], collocations: ["a pair of shoes", "take off your shoes", "running shoes"],
    mistake: "신발은 두 짝이라 보통 복수 shoes로 씁니다. 개수를 셀 때는 a pair of shoes.",
    usage: "끝소리는 /z/입니다: [슈-즈].",
  },
  {
    id: "jeans", word: "jeans", ko: "청바지", ipa: "/dʒiːnz/", pos: "noun (plural)", level: "A1",
    examples: [
      { en: "She's wearing blue jeans.", ko: "그녀는 청바지를 입고 있다." },
      { en: "These jeans are too long.", ko: "이 청바지는 너무 길다." },
    ],
    synonyms: ["denim"], antonyms: [], collocations: ["a pair of jeans", "skinny jeans", "ripped jeans"],
    mistake: "jeans는 항상 복수라 동사도 복수: My jeans is ✗ → My jeans are ✓. 한 벌은 a pair of jeans.",
    usage: "pants(trousers), shorts, glasses도 같은 복수 명사입니다.",
  },
  {
    id: "dress", word: "dress", ko: "원피스, 드레스; 옷을 입다", ipa: "/dres/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "That's a beautiful dress.", ko: "정말 예쁜 원피스네요." },
      { en: "I'm getting dressed.", ko: "옷 입는 중이야." },
    ],
    synonyms: [], antonyms: ["undress"], collocations: ["a summer dress", "get dressed", "dress up (차려입다)"],
    mistake: "'원피스'는 콩글리시입니다. 영어로는 dress라고 합니다(one-piece는 수영복).",
    usage: "get dressed = 옷을 입다(동작). dress up = 차려입다.",
  },
  // ── A1 · Unit 7: Hobbies / music and films ─────────────────────────────
  {
    id: "hobby", word: "hobby", ko: "취미", ipa: "/ˈhɑːbi/", pos: "noun", level: "A1",
    examples: [
      { en: "My hobby is baking.", ko: "내 취미는 베이킹이다." },
      { en: "Do you have any hobbies?", ko: "취미 있어요?" },
    ],
    synonyms: ["pastime"], antonyms: [], collocations: ["have a hobby", "take up a hobby (취미를 시작하다)", "an expensive hobby"],
    mistake: "'취미가 뭐예요?'를 What is your hobby?라고 해도 되지만, 'What do you do in your free time?'이 더 자연스럽습니다.",
    usage: "hobby는 꾸준히 하는 활동(그림, 악기, 수집)에 씁니다. 가끔 하는 일(TV 보기)은 보통 hobby라고 하지 않습니다.",
  },
  {
    id: "enjoy", word: "enjoy", ko: "즐기다", ipa: "/ɪnˈdʒɔɪ/", pos: "verb", level: "A1",
    examples: [
      { en: "I enjoy reading on the subway.", ko: "나는 지하철에서 책 읽는 걸 즐긴다." },
      { en: "Enjoy your meal!", ko: "맛있게 드세요!" },
    ],
    synonyms: ["like", "love"], antonyms: ["dislike", "hate"], collocations: ["enjoy + -ing", "enjoy yourself", "enjoy the view"],
    mistake: "enjoy 뒤에는 목적어가 꼭 필요합니다: I enjoyed ✗ → I enjoyed it / I enjoyed myself ✓. to부정사는 쓰지 않습니다: enjoy to swim ✗.",
    usage: "'즐거운 시간 보내!'는 Enjoy yourself! / Have fun!",
  },
  {
    id: "free-time", word: "free time", ko: "여가 시간, 쉬는 시간", ipa: "/ˌfriː ˈtaɪm/", pos: "noun", level: "A1",
    examples: [
      { en: "What do you do in your free time?", ko: "여가 시간에 뭐 해요?" },
      { en: "I don't have much free time these days.", ko: "요즘 쉬는 시간이 별로 없다." },
    ],
    synonyms: ["spare time", "leisure time"], antonyms: ["work time"], collocations: ["in my free time", "have free time"],
    mistake: "free time 앞 전치사는 in입니다: on my free time ✗ → in my free time ✓.",
    usage: "free에는 '무료의'라는 뜻도 있어 문맥으로 구별합니다: free tickets(무료 표).",
  },
  {
    id: "sport", word: "sport", ko: "스포츠, 운동 경기", ipa: "/spɔːrt/", pos: "noun", level: "A1",
    examples: [
      { en: "What's your favourite sport?", ko: "제일 좋아하는 스포츠가 뭐예요?" },
      { en: "I don't play any sports.", ko: "나는 운동을 하나도 안 한다." },
    ],
    synonyms: ["game"], antonyms: [], collocations: ["play sports", "team sports", "watch sports"],
    mistake: "공을 쓰는 경기는 play, -ing 활동은 go, 무술·요가는 do를 씁니다: play soccer, go swimming, do yoga.",
    usage: "미국은 sports(복수)를 더 자주 씁니다: I love sports.",
  },
  {
    id: "hate", word: "hate", ko: "몹시 싫어하다", ipa: "/heɪt/", pos: "verb", level: "A1",
    examples: [
      { en: "I hate waiting in line.", ko: "나는 줄 서서 기다리는 게 정말 싫다." },
      { en: "My cat hates water.", ko: "우리 고양이는 물을 몹시 싫어한다." },
    ],
    synonyms: ["can't stand", "dislike"], antonyms: ["love"], collocations: ["hate + -ing", "I hate it when …"],
    mistake: "hate는 매우 강한 말입니다. 사람에게 쓰거나 처음 만난 자리에서는 'I don't really like…'가 무난합니다.",
    usage: "I hate it when + 문장 = '~할 때 정말 싫어': I hate it when it rains on Sunday.",
  },
  {
    id: "interested", word: "interested", ko: "관심 있는", ipa: "/ˈɪntrəstɪd/", pos: "adjective", level: "A1",
    examples: [
      { en: "I'm interested in photography.", ko: "나는 사진에 관심이 있다." },
      { en: "Are you interested in art?", ko: "미술에 관심 있어요?" },
    ],
    synonyms: ["keen on"], antonyms: ["bored", "uninterested"], collocations: ["interested in", "very interested"],
    mistake: "interested(관심 있는: 사람)와 interesting(흥미로운: 대상)을 구별하세요: I'm interesting in music ✗. 그리고 전치사는 in: interested about ✗.",
    usage: "interested in 뒤에 동사를 쓰려면 -ing: I'm interested in learning Spanish.",
  },
  {
    id: "music", word: "music", ko: "음악", ipa: "/ˈmjuːzɪk/", pos: "noun (uncountable)", level: "A1",
    examples: [
      { en: "I listen to music every day.", ko: "나는 매일 음악을 듣는다." },
      { en: "What kind of music do you like?", ko: "어떤 음악 좋아해요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["listen to music", "play music", "classical music", "a piece of music"],
    mistake: "셀 수 없는 명사라 musics, a music으로 쓰지 않습니다. 노래 한 곡은 a song.",
    usage: "강세는 첫 음절 MU-sic, s는 /z/ 소리입니다: [뮤-직].",
  },
  {
    id: "song", word: "song", ko: "노래", ipa: "/sɔːŋ/", pos: "noun", level: "A1",
    examples: [
      { en: "This is my favourite song.", ko: "이게 내가 제일 좋아하는 노래야." },
      { en: "She wrote a song for her mother.", ko: "그녀는 어머니를 위해 노래를 만들었다." },
    ],
    synonyms: ["track", "tune"], antonyms: [], collocations: ["sing a song", "a love song", "write a song"],
    mistake: "노래를 '부르다'는 sing a song입니다: call a song ✗.",
    usage: "끝소리 /ŋ/은 'ㅇ' 받침: [쏭]. [쏭그]처럼 '그'를 붙이지 마세요.",
  },
  {
    id: "movie", word: "movie", ko: "영화", ipa: "/ˈmuːvi/", pos: "noun", level: "A1",
    examples: [
      { en: "Let's watch a movie tonight.", ko: "오늘 밤에 영화 보자." },
      { en: "That movie was really scary.", ko: "그 영화 정말 무서웠어." },
    ],
    synonyms: ["film (영국)"], antonyms: [], collocations: ["watch a movie", "go to the movies", "an action movie", "a horror movie"],
    mistake: "영화관에 '영화 보러 가다'는 go to the movies(미국) / go to the cinema(영국)입니다.",
    usage: "미국은 movie, 영국은 film을 더 자주 씁니다.",
  },
  {
    id: "concert", word: "concert", ko: "콘서트, 연주회", ipa: "/ˈkɑːnsərt/", pos: "noun", level: "A1",
    examples: [
      { en: "We're going to a concert on Friday.", ko: "우리 금요일에 콘서트 가." },
      { en: "The concert tickets sold out in a minute.", ko: "콘서트 표가 1분 만에 매진됐다." },
    ],
    synonyms: ["show", "gig (구어)"], antonyms: [], collocations: ["go to a concert", "a live concert", "concert tickets"],
    mistake: "강세는 첫 음절: CON-cert. [콘서-트]처럼 뒤를 길게 하지 마세요.",
    usage: "콘서트 '에서'는 at a concert: I met him at a concert.",
  },
  {
    id: "actor", word: "actor", ko: "배우", ipa: "/ˈæktər/", pos: "noun", level: "A1",
    examples: [
      { en: "Who's your favourite actor?", ko: "제일 좋아하는 배우가 누구예요?" },
      { en: "She's an actor in a TV drama.", ko: "그녀는 TV 드라마 배우다." },
    ],
    synonyms: ["actress (여배우, 덜 쓰임)"], antonyms: [], collocations: ["a famous actor", "a film actor", "the main actor"],
    mistake: "모음으로 시작하므로 an actor입니다: a actor ✗.",
    usage: "요즘은 성별 구분 없이 actor를 쓰는 경우가 많습니다.",
  },
  {
    id: "favourite", word: "favourite", ko: "가장 좋아하는", ipa: "/ˈfeɪvərɪt/", pos: "adjective / noun", level: "A1",
    examples: [
      { en: "Pizza is my favourite food.", ko: "피자는 내가 제일 좋아하는 음식이다." },
      { en: "Which song is your favourite?", ko: "어느 노래를 제일 좋아해?" },
    ],
    synonyms: ["best-loved"], antonyms: ["least favourite"], collocations: ["my favourite", "a favourite place", "a fan favourite"],
    mistake: "이미 '가장'의 뜻이 있어 most favourite이라고 하지 않습니다. 미국 철자는 favorite(u 없음).",
    usage: "발음은 보통 2음절처럼 [페이브릿]으로 줄여 말합니다.",
  },
  {
    id: "shop", word: "shop", ko: "가게; 쇼핑하다", ipa: "/ʃɑːp/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "There's a small flower shop near my house.", ko: "우리 집 근처에 작은 꽃집이 있다." },
      { en: "I usually shop online.", ko: "나는 보통 온라인으로 쇼핑한다." },
    ],
    synonyms: ["store"], antonyms: [], collocations: ["a coffee shop", "go shopping", "shop assistant"],
    mistake: "'쇼핑하러 가다'는 go to shopping이 아니라 go shopping입니다.",
    usage: "영국은 shop, 미국은 큰 가게를 store라고 많이 부릅니다. 동사 shop은 p를 겹쳐 shopping, shopped.",
  },
  {
    id: "buy", word: "buy", ko: "사다", ipa: "/baɪ/", pos: "verb", level: "A1",
    examples: [
      { en: "I want to buy a new phone.", ko: "새 휴대폰을 사고 싶다." },
      { en: "She bought a present for her mum.", ko: "그녀는 엄마 선물을 샀다." },
    ],
    synonyms: ["purchase", "get"], antonyms: ["sell"], collocations: ["buy something for someone", "buy online", "buy a ticket"],
    mistake: "과거형은 buyed가 아니라 bought /bɔːt/입니다. 'by(옆에)', 'bye(안녕)'와 발음이 같습니다.",
    usage: "일상 대화에서는 get도 자주 씁니다: I got a new bag.",
  },
  {
    id: "sell", word: "sell", ko: "팔다", ipa: "/sel/", pos: "verb", level: "A1",
    examples: [
      { en: "Do you sell phone chargers?", ko: "휴대폰 충전기 파세요?" },
      { en: "That shop sells second-hand books.", ko: "저 가게는 중고책을 판다." },
    ],
    synonyms: [], antonyms: ["buy"], collocations: ["sell out", "sell something to someone", "best-selling"],
    mistake: "과거형은 selled가 아니라 sold입니다. 'It's sold out.' = 매진이에요.",
    usage: "가게에 물건이 있는지 물을 때 'Do you sell…?' 또는 'Do you have…?'로 묻습니다.",
  },
  {
    id: "price", word: "price", ko: "가격", ipa: "/praɪs/", pos: "noun", level: "A1",
    examples: [
      { en: "The price is on the label.", ko: "가격은 라벨에 있어요." },
      { en: "Prices are high in this area.", ko: "이 지역은 물가가 높다." },
    ],
    synonyms: ["cost"], antonyms: [], collocations: ["a high / low price", "half price", "price tag"],
    mistake: "가격은 expensive보다 high/low로 말합니다: The price is high. (The price is expensive ✗)",
    usage: "물건이 비싸다고 할 때는 물건을 주어로: This bag is expensive.",
  },
  {
    id: "cheap", word: "cheap", ko: "싼", ipa: "/tʃiːp/", pos: "adjective", level: "A1",
    examples: [
      { en: "These T-shirts are really cheap.", ko: "이 티셔츠들은 정말 싸다." },
      { en: "Is there a cheaper one?", ko: "더 싼 거 있어요?" },
    ],
    synonyms: ["inexpensive", "affordable"], antonyms: ["expensive"], collocations: ["cheap and cheerful", "a cheap flight", "dirt cheap"],
    mistake: "cheap은 '싸구려'라는 부정적 느낌이 있을 수 있어, 정중하게는 affordable이나 a good price를 씁니다.",
    usage: "긴 /iː/ 소리입니다. 짧게 발음하면 chip(칩)처럼 들립니다.",
  },
  {
    id: "expensive", word: "expensive", ko: "비싼", ipa: "/ɪkˈspensɪv/", pos: "adjective", level: "A1",
    examples: [
      { en: "This watch is too expensive for me.", ko: "이 시계는 나에게 너무 비싸다." },
      { en: "Seoul is an expensive city.", ko: "서울은 물가가 비싼 도시다." },
    ],
    synonyms: ["pricey", "costly"], antonyms: ["cheap"], collocations: ["very expensive", "too expensive", "an expensive hobby"],
    mistake: "비교급은 expensiver가 아니라 more expensive입니다. 강세는 ex-PEN-sive.",
    usage: "too expensive(너무 비싸서 못 산다)와 very expensive(아주 비싸다)는 뉘앙스가 다릅니다.",
  },
  {
    id: "colour", word: "colour", ko: "색깔", ipa: "/ˈkʌlər/", pos: "noun", level: "A1",
    examples: [
      { en: "What colour is your car?", ko: "네 차는 무슨 색이야?" },
      { en: "Do you have this in another colour?", ko: "이거 다른 색 있어요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["bright colours", "dark colour", "favourite colour"],
    mistake: "'무슨 색이에요?'는 What colour is it?이며 What's the colour?보다 자연스럽습니다. 미국 철자는 color.",
    usage: "색 이름은 명사·형용사 둘 다: a red bag / Red is my favourite.",
  },
  {
    id: "size", word: "size", ko: "크기, 사이즈", ipa: "/saɪz/", pos: "noun", level: "A1",
    examples: [
      { en: "What size are you? — I'm a medium.", ko: "사이즈가 어떻게 되세요? — 미디엄이요." },
      { en: "Do you have a bigger size?", ko: "더 큰 사이즈 있어요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["shoe size", "the right size", "one size fits all"],
    mistake: "'사이즈가 커요'는 It's too big.이 자연스럽습니다. The size is big은 어색합니다.",
    usage: "신발 사이즈는 나라마다 달라 'I'm a size 250 in Korea.'처럼 덧붙이면 좋습니다.",
  },
  {
    id: "small", word: "small", ko: "작은", ipa: "/smɔːl/", pos: "adjective", level: "A1",
    examples: [
      { en: "This shirt is too small for me.", ko: "이 셔츠는 나한테 너무 작다." },
      { en: "Can I have a small coffee?", ko: "작은 사이즈 커피 주세요." },
    ],
    synonyms: ["little"], antonyms: ["large", "big"], collocations: ["small size", "a small town", "too small"],
    mistake: "옷 사이즈를 말할 때 S는 small, M은 medium, L은 large입니다. big size보다 large가 표준입니다.",
    usage: "little은 '작고 귀여운' 느낌이 있어 a little cat처럼 감정이 섞입니다.",
  },
  {
    id: "large", word: "large", ko: "큰", ipa: "/lɑːrdʒ/", pos: "adjective", level: "A1",
    examples: [
      { en: "I'd like a large pizza, please.", ko: "라지 피자 하나 주세요." },
      { en: "They live in a large house.", ko: "그들은 큰 집에 산다." },
    ],
    synonyms: ["big"], antonyms: ["small"], collocations: ["large size", "a large number of", "extra large"],
    mistake: "large는 '넓은'이 아니라 '큰'입니다. '넓은 길'은 a wide road.",
    usage: "big보다 조금 격식 있고, 사이즈·양을 말할 때 표준 표현입니다.",
  },
  {
    id: "try-on", word: "try on", ko: "입어 보다, 신어 보다", ipa: "/traɪ ɑːn/", pos: "phrasal verb", level: "A1",
    examples: [
      { en: "Can I try on these jeans?", ko: "이 청바지 입어 봐도 돼요?" },
      { en: "Try it on — the changing room is over there.", ko: "입어 보세요. 탈의실은 저쪽이에요." },
    ],
    synonyms: [], antonyms: [], collocations: ["try on a dress", "try it on", "changing room"],
    mistake: "대명사는 가운데에: try it on (O) / try on it (X).",
    usage: "음식을 '먹어 보다'는 try만 씁니다: Try this cake.",
  },
  {
    id: "pay", word: "pay", ko: "지불하다, 계산하다", ipa: "/peɪ/", pos: "verb", level: "A1",
    examples: [
      { en: "Can I pay by card?", ko: "카드로 계산해도 돼요?" },
      { en: "I paid twenty dollars for this hat.", ko: "이 모자에 20달러를 냈다." },
    ],
    synonyms: [], antonyms: [], collocations: ["pay by card", "pay in cash", "pay for something"],
    mistake: "카드는 by card, 현금은 in cash. 물건 값을 낼 때는 pay for: pay for the tickets (pay the tickets ✗).",
    usage: "과거형은 payed가 아니라 paid입니다.",
  },
  {
    id: "swim", word: "swim", ko: "수영하다", ipa: "/swɪm/", pos: "verb", level: "A1",
    examples: [
      { en: "Can you swim? — Yes, a little.", ko: "수영할 줄 알아? — 응, 조금." },
      { en: "We swam in the sea yesterday.", ko: "우리는 어제 바다에서 수영했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["go swimming", "swim in the sea", "swimming pool"],
    mistake: "-ing형은 m을 겹쳐 swimming. 과거형은 swam, 과거분사는 swum.",
    usage: "'수영장'은 swimming pool, 줄여서 pool.",
  },
  {
    id: "drive", word: "drive", ko: "운전하다", ipa: "/draɪv/", pos: "verb", level: "A1",
    examples: [
      { en: "My mum can drive, but my dad can't.", ko: "엄마는 운전할 줄 알지만 아빠는 못 한다." },
      { en: "I drive to work every day.", ko: "나는 매일 차로 출근한다." },
    ],
    synonyms: [], antonyms: [], collocations: ["drive a car", "drive to work", "driving licence"],
    mistake: "자전거·오토바이·말은 drive가 아니라 ride입니다: ride a bike.",
    usage: "'운전면허'는 영국 driving licence, 미국 driver's license.",
  },
  {
    id: "ride", word: "ride", ko: "(자전거·말 등을) 타다", ipa: "/raɪd/", pos: "verb", level: "A1",
    examples: [
      { en: "I learned to ride a bike when I was six.", ko: "나는 여섯 살 때 자전거 타는 법을 배웠다." },
      { en: "Can you ride a horse?", ko: "말 탈 줄 알아?" },
    ],
    synonyms: [], antonyms: [], collocations: ["ride a bike", "ride a horse", "go for a ride"],
    mistake: "버스·지하철은 보통 take를 씁니다: take the bus. ride the bus는 미국 구어에서만 씁니다.",
    usage: "다리를 벌리고 올라타는 것(자전거, 말, 오토바이)에 ride를 씁니다.",
  },
  {
    id: "draw", word: "draw", ko: "(선으로) 그리다", ipa: "/drɔː/", pos: "verb", level: "A1",
    examples: [
      { en: "She can draw really well.", ko: "그녀는 그림을 정말 잘 그린다." },
      { en: "Can you draw me a map?", ko: "약도 좀 그려 줄래?" },
    ],
    synonyms: ["sketch"], antonyms: [], collocations: ["draw a picture", "draw a map", "draw a line"],
    mistake: "물감으로 칠하는 그림은 paint입니다. 연필·펜으로 그리면 draw.",
    usage: "과거형 drew, 과거분사 drawn. 그림은 a drawing.",
  },
  {
    id: "speak", word: "speak", ko: "말하다, (언어를) 하다", ipa: "/spiːk/", pos: "verb", level: "A1",
    examples: [
      { en: "How many languages can you speak?", ko: "몇 개 언어를 할 수 있어?" },
      { en: "Can I speak to the manager?", ko: "매니저와 이야기할 수 있을까요?" },
    ],
    synonyms: ["talk"], antonyms: [], collocations: ["speak English", "speak to someone", "speak slowly"],
    mistake: "언어 앞에서는 speak를 씁니다: speak Korean (talk Korean ✗).",
    usage: "speak는 talk보다 약간 격식 있고, 언어·연설에 씁니다.",
  },
  {
    id: "climb", word: "climb", ko: "오르다, 등반하다", ipa: "/klaɪm/", pos: "verb", level: "A1",
    examples: [
      { en: "We climbed the mountain in four hours.", ko: "우리는 네 시간 만에 산을 올랐다." },
      { en: "My little brother can climb trees.", ko: "내 남동생은 나무를 탈 수 있다." },
    ],
    synonyms: [], antonyms: ["descend"], collocations: ["climb a mountain", "climb the stairs", "rock climbing"],
    mistake: "끝의 b는 소리 나지 않습니다: [클라임]. climbing도 [클라이밍].",
    usage: "'산을 오르다'는 climb up 없이 climb a mountain으로 충분합니다.",
  },
  {
    id: "borrow", word: "borrow", ko: "빌리다", ipa: "/ˈbɑːroʊ/", pos: "verb", level: "A1",
    examples: [
      { en: "Can I borrow your pen?", ko: "펜 좀 빌려도 될까?" },
      { en: "I borrowed three books from the library.", ko: "도서관에서 책 세 권을 빌렸다." },
    ],
    synonyms: [], antonyms: ["lend"], collocations: ["borrow something from someone", "borrow money", "borrow a book"],
    mistake: "borrow는 내가 받는 것, lend는 내가 주는 것: Can you lend me your pen? = Can I borrow your pen?",
    usage: "화장실처럼 옮길 수 없는 것은 use: Can I use your bathroom?",
  },
  {
    id: "repeat", word: "repeat", ko: "반복하다, 다시 말하다", ipa: "/rɪˈpiːt/", pos: "verb", level: "A1",
    examples: [
      { en: "Could you repeat that, please?", ko: "다시 말씀해 주시겠어요?" },
      { en: "Listen and repeat.", ko: "듣고 따라 하세요." },
    ],
    synonyms: ["say again"], antonyms: [], collocations: ["repeat after me", "repeat a question", "repeat a mistake"],
    mistake: "'다시 반복하다'를 repeat again이라고 하면 중복입니다.",
    usage: "강세는 re-PEAT. 못 알아들었을 때 Sorry?만 말해도 됩니다.",
  },
  {
    id: "open", word: "open", ko: "열다; 열린", ipa: "/ˈoʊpən/", pos: "verb / adjective", level: "A1",
    examples: [
      { en: "Can you open the window?", ko: "창문 좀 열어 줄래?" },
      { en: "The shop is open until 9 p.m.", ko: "가게는 밤 9시까지 연다." },
    ],
    synonyms: [], antonyms: ["close", "shut"], collocations: ["open a door", "open your book", "open 24 hours"],
    mistake: "'가게가 열려 있다'는 The shop is open. (is opened ✗)",
    usage: "책을 펴다, 앱을 열다, 계좌를 개설하다에도 open을 씁니다.",
  },
  {
    id: "close", word: "close", ko: "닫다", ipa: "/kloʊz/", pos: "verb", level: "A1",
    examples: [
      { en: "Please close the door.", ko: "문 좀 닫아 주세요." },
      { en: "The bank closes at four.", ko: "은행은 4시에 닫는다." },
    ],
    synonyms: ["shut"], antonyms: ["open"], collocations: ["close the door", "close your eyes", "closed on Sundays"],
    mistake: "동사 close는 /kloʊz/(z 소리), 형용사 close(가까운)는 /kloʊs/(s 소리)입니다.",
    usage: "'닫혀 있다'는 The shop is closed.",
  },
  {
    id: "explain", word: "explain", ko: "설명하다", ipa: "/ɪkˈspleɪn/", pos: "verb", level: "A1",
    examples: [
      { en: "Can you explain this word to me?", ko: "이 단어 좀 설명해 줄래요?" },
      { en: "The teacher explained the rules.", ko: "선생님이 규칙을 설명했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["explain something to someone", "explain why", "explain clearly"],
    mistake: "explain me ✗ → explain to me. 사람 앞에 to가 필요합니다.",
    usage: "명사는 explanation(설명).",
  },
  {
    id: "spell", word: "spell", ko: "철자를 말하다", ipa: "/spel/", pos: "verb", level: "A1",
    examples: [
      { en: "How do you spell your name?", ko: "이름 철자가 어떻게 돼요?" },
      { en: "Can you spell that, please?", ko: "철자 좀 불러 주시겠어요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["spell a word", "spell your name", "spelling mistake"],
    mistake: "How do you spell…?에서 do를 빠뜨리지 마세요. How spell ✗.",
    usage: "철자를 부를 때는 알파벳을 하나씩: K-I-M.",
  },
  {
    id: "month", word: "month", ko: "달, 월", ipa: "/mʌnθ/", pos: "noun", level: "A1",
    examples: [
      { en: "December is my favourite month.", ko: "12월은 내가 제일 좋아하는 달이다." },
      { en: "I visit my grandparents once a month.", ko: "나는 한 달에 한 번 조부모님을 뵈러 간다." },
    ],
    synonyms: [], antonyms: [], collocations: ["last month", "next month", "once a month"],
    mistake: "복수 months는 /θs/가 겹쳐 발음이 어려워 [먼쓰]로 짧게 말해도 됩니다. 월 이름은 항상 대문자: May, June.",
    usage: "'몇 월이야?'는 What month is it?",
  },
  {
    id: "date", word: "date", ko: "날짜", ipa: "/deɪt/", pos: "noun", level: "A1",
    examples: [
      { en: "What's the date today? — It's the fifth of May.", ko: "오늘 며칠이야? — 5월 5일이야." },
      { en: "Write the date at the top of the page.", ko: "페이지 맨 위에 날짜를 쓰세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["today's date", "date of birth", "save the date"],
    mistake: "요일을 물을 때는 What day is it?, 날짜를 물을 때는 What's the date?입니다.",
    usage: "date는 '데이트(약속)'라는 뜻도 있습니다: go on a date.",
  },
  {
    id: "birthday", word: "birthday", ko: "생일", ipa: "/ˈbɜːrθdeɪ/", pos: "noun", level: "A1",
    examples: [
      { en: "When is your birthday? — It's on 9 October.", ko: "생일이 언제야? — 10월 9일이야." },
      { en: "Happy birthday! Here's a present for you.", ko: "생일 축하해! 너 주려고 선물 샀어." },
    ],
    synonyms: [], antonyms: [], collocations: ["birthday party", "birthday cake", "on my birthday"],
    mistake: "'생일에'는 on my birthday (in my birthday ✗).",
    usage: "첫 음절 birth에 /θ/가 있습니다: [벌θ데이].",
  },
  {
    id: "calendar", word: "calendar", ko: "달력, 일정표", ipa: "/ˈkæləndər/", pos: "noun", level: "A1",
    examples: [
      { en: "I wrote the meeting on my calendar.", ko: "회의를 달력에 적어 두었다." },
      { en: "Let me check my calendar.", ko: "일정 좀 확인해 볼게요." },
    ],
    synonyms: ["schedule", "diary (영)"], antonyms: [], collocations: ["check my calendar", "a wall calendar", "school calendar"],
    mistake: "철자는 calender가 아니라 calendar. 강세는 CAL-en-dar.",
    usage: "영국에서는 개인 일정 수첩을 diary라고도 합니다.",
  },
  {
    id: "holiday", word: "holiday", ko: "휴일, 휴가", ipa: "/ˈhɑːlədeɪ/", pos: "noun", level: "A1",
    examples: [
      { en: "Chuseok is a big holiday in Korea.", ko: "추석은 한국의 큰 명절이다." },
      { en: "We're going on holiday in August.", ko: "우리는 8월에 휴가를 간다." },
    ],
    synonyms: ["vacation (미)", "day off"], antonyms: ["working day"], collocations: ["public holiday", "summer holiday", "go on holiday"],
    mistake: "'휴가 가다'는 go on holiday (go to holiday ✗). 미국은 go on vacation.",
    usage: "하루 쉬는 날은 a day off: I have a day off tomorrow.",
  },
  {
    id: "tomorrow", word: "tomorrow", ko: "내일", ipa: "/təˈmɑːroʊ/", pos: "adverb / noun", level: "A1",
    examples: [
      { en: "See you tomorrow!", ko: "내일 봐!" },
      { en: "I have a test tomorrow morning.", ko: "나는 내일 아침에 시험이 있다." },
    ],
    synonyms: [], antonyms: ["yesterday"], collocations: ["tomorrow morning", "the day after tomorrow", "see you tomorrow"],
    mistake: "on tomorrow, in tomorrow처럼 전치사를 붙이지 않습니다. 철자는 m 하나, r 둘.",
    usage: "'모레'는 the day after tomorrow.",
  },
  {
    id: "half-past", word: "half past", ko: "~시 반", ipa: "/hæf pæst/", pos: "phrase", level: "A1",
    examples: [
      { en: "It's half past seven.", ko: "7시 반이다." },
      { en: "The shop opens at half past nine.", ko: "가게는 9시 반에 연다." },
    ],
    synonyms: ["thirty (seven thirty)"], antonyms: [], collocations: ["half past two", "at half past", "half an hour"],
    mistake: "한국어 '7시 반'을 seven half라고 하지 않습니다. half past seven 또는 seven thirty.",
    usage: "영국 구어에서는 half seven(= 7:30)이라고도 합니다.",
  },
  {
    id: "quarter", word: "quarter", ko: "15분, 4분의 1", ipa: "/ˈkwɔːrtər/", pos: "noun", level: "A1",
    examples: [
      { en: "It's quarter past three.", ko: "3시 15분이다." },
      { en: "I'll meet you at quarter to six.", ko: "6시 15분 전(5시 45분)에 만나자." },
    ],
    synonyms: ["fifteen minutes"], antonyms: [], collocations: ["quarter past", "quarter to", "a quarter of an hour"],
    mistake: "quarter past = ~시 15분, quarter to = ~시 15분 전. to와 past를 바꾸면 30분 차이가 납니다.",
    usage: "미국에서는 quarter after / quarter of도 씁니다.",
  },
  {
    id: "minute", word: "minute", ko: "분, 잠깐", ipa: "/ˈmɪnɪt/", pos: "noun", level: "A1",
    examples: [
      { en: "The bus comes every ten minutes.", ko: "버스는 10분마다 온다." },
      { en: "Wait a minute, please.", ko: "잠깐만 기다려 주세요." },
    ],
    synonyms: ["moment"], antonyms: [], collocations: ["five minutes", "wait a minute", "last minute"],
    mistake: "발음은 [미닛]. 형용사 minute(아주 작은)은 /maɪˈnjuːt/로 다릅니다.",
    usage: "Just a minute! = 잠깐만요!",
  },
  {
    id: "early", word: "early", ko: "이른; 일찍", ipa: "/ˈɜːrli/", pos: "adjective / adverb", level: "A1",
    examples: [
      { en: "I get up early on weekdays.", ko: "나는 평일에 일찍 일어난다." },
      { en: "You're early! The class starts at ten.", ko: "일찍 왔네! 수업은 10시에 시작해." },
    ],
    synonyms: [], antonyms: ["late"], collocations: ["early morning", "get up early", "early bird"],
    mistake: "early는 형용사와 부사 모양이 같습니다. earlyly ✗.",
    usage: "아침형 인간은 an early bird, 저녁형은 a night owl.",
  },
  {
    id: "late", word: "late", ko: "늦은; 늦게", ipa: "/leɪt/", pos: "adjective / adverb", level: "A1",
    examples: [
      { en: "Sorry I'm late!", ko: "늦어서 미안해!" },
      { en: "He works late on Fridays.", ko: "그는 금요일에 늦게까지 일한다." },
    ],
    synonyms: [], antonyms: ["early", "on time"], collocations: ["be late for", "stay up late", "too late"],
    mistake: "lately는 '최근에'라는 다른 뜻입니다. '늦게'는 late.",
    usage: "'~에 늦다'는 be late for: I was late for class.",
  },
  {
    id: "appointment", word: "appointment", ko: "(병원·업무) 약속, 예약", ipa: "/əˈpɔɪntmənt/", pos: "noun", level: "A1",
    examples: [
      { en: "I have a dentist appointment at 3 p.m.", ko: "오후 3시에 치과 예약이 있다." },
      { en: "Can I make an appointment for Friday?", ko: "금요일로 예약할 수 있을까요?" },
    ],
    synonyms: ["booking", "reservation"], antonyms: [], collocations: ["make an appointment", "cancel an appointment", "doctor's appointment"],
    mistake: "친구와의 약속은 appointment보다 plans를 씁니다: I have plans with a friend.",
    usage: "식당·호텔 예약은 reservation/booking, 병원·미용실·상담은 appointment.",
  },
  {
    id: "kitchen", word: "kitchen", ko: "부엌", ipa: "/ˈkɪtʃən/", pos: "noun", level: "A1",
    examples: [
      { en: "My mum is cooking in the kitchen.", ko: "엄마는 부엌에서 요리하고 계신다." },
      { en: "We have a big kitchen with a window.", ko: "우리 집 부엌은 크고 창문이 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["kitchen table", "kitchen sink", "in the kitchen"],
    mistake: "chicken(닭)과 철자·발음이 비슷합니다. kitchen은 [키친], chicken은 [치킨].",
    usage: "집 안의 방은 보통 the와 함께: in the kitchen.",
  },
  {
    id: "bedroom", word: "bedroom", ko: "침실", ipa: "/ˈbedruːm/", pos: "noun", level: "A1",
    examples: [
      { en: "Our flat has two bedrooms.", ko: "우리 아파트는 침실이 두 개다." },
      { en: "My bedroom is small but bright.", ko: "내 침실은 작지만 밝다." },
    ],
    synonyms: [], antonyms: [], collocations: ["a two-bedroom flat", "master bedroom", "spare bedroom"],
    mistake: "'방 두 개짜리 집'은 a two-bedroom flat(형용사처럼 쓰이면 s 없음).",
    usage: "그냥 room이라고만 해도 '내 방'은 통합니다: my room.",
  },
  {
    id: "bathroom", word: "bathroom", ko: "욕실, 화장실", ipa: "/ˈbæθruːm/", pos: "noun", level: "A1",
    examples: [
      { en: "The bathroom is next to the kitchen.", ko: "욕실은 부엌 옆에 있다." },
      { en: "Can I use your bathroom?", ko: "화장실 좀 써도 될까요?" },
    ],
    synonyms: ["toilet (영)", "restroom (미, 공공장소)"], antonyms: [], collocations: ["clean the bathroom", "bathroom sink", "en-suite bathroom"],
    mistake: "공공 화장실을 물을 때 미국은 restroom, 영국은 toilets가 자연스럽습니다.",
    usage: "bath의 th는 /θ/: [배θ룸].",
  },
  {
    id: "sofa", word: "sofa", ko: "소파", ipa: "/ˈsoʊfə/", pos: "noun", level: "A1",
    examples: [
      { en: "The cat is sleeping on the sofa.", ko: "고양이가 소파 위에서 자고 있다." },
      { en: "We bought a new sofa last week.", ko: "지난주에 새 소파를 샀다." },
    ],
    synonyms: ["couch"], antonyms: [], collocations: ["sit on the sofa", "sofa bed", "a comfortable sofa"],
    mistake: "'소파에 앉다'는 sit on the sofa(위에). 푹 파묻히는 안락의자는 sit in an armchair.",
    usage: "끝 모음은 약한 /ə/: [소우퍼].",
  },
  {
    id: "fridge", word: "fridge", ko: "냉장고", ipa: "/frɪdʒ/", pos: "noun", level: "A1",
    examples: [
      { en: "There's some milk in the fridge.", ko: "냉장고에 우유가 좀 있어." },
      { en: "Our fridge is very old and noisy.", ko: "우리 냉장고는 아주 오래되고 시끄럽다." },
    ],
    synonyms: ["refrigerator"], antonyms: [], collocations: ["in the fridge", "fridge magnet", "fridge door"],
    mistake: "냉동실은 freezer입니다. fridge는 냉장실.",
    usage: "refrigerator의 줄임말로 일상에서는 fridge를 훨씬 많이 씁니다.",
  },
  {
    id: "window", word: "window", ko: "창문", ipa: "/ˈwɪndoʊ/", pos: "noun", level: "A1",
    examples: [
      { en: "Can you open the window? It's hot.", ko: "창문 좀 열어 줄래? 더워." },
      { en: "My room has a big window.", ko: "내 방에는 큰 창문이 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["open / close the window", "window seat", "look out of the window"],
    mistake: "'창밖을 보다'는 look out of the window (look out the window는 미국 구어).",
    usage: "컴퓨터 화면의 창도 window입니다.",
  },
  {
    id: "wash", word: "wash", ko: "씻다, 빨다", ipa: "/wɑːʃ/", pos: "verb", level: "A1",
    examples: [
      { en: "Wash your hands before dinner.", ko: "저녁 먹기 전에 손 씻어." },
      { en: "I wash my clothes on Sundays.", ko: "나는 일요일에 빨래를 한다." },
    ],
    synonyms: ["clean"], antonyms: [], collocations: ["wash your hands", "wash the car", "washing machine"],
    mistake: "'설거지하다'는 wash the dishes 또는 do the dishes. 3인칭 단수는 washes.",
    usage: "얼굴·손 같은 몸은 wash, 방·집은 clean.",
  },
  {
    id: "tidy", word: "tidy", ko: "정돈하다; 깔끔한", ipa: "/ˈtaɪdi/", pos: "verb / adjective", level: "A1",
    examples: [
      { en: "Please tidy your room before the guests arrive.", ko: "손님 오기 전에 방 좀 치워." },
      { en: "Her desk is always tidy.", ko: "그녀의 책상은 늘 깔끔하다." },
    ],
    synonyms: ["neat"], antonyms: ["messy", "untidy"], collocations: ["tidy up", "tidy your room", "keep it tidy"],
    mistake: "clean은 먼지·때를 없애는 것, tidy는 물건을 제자리에 정리하는 것입니다.",
    usage: "tidy up도 자주 씁니다: Let's tidy up.",
  },
  {
    id: "vacuum", word: "vacuum", ko: "진공청소기로 청소하다", ipa: "/ˈvækjuːm/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "I vacuum the living room every Saturday.", ko: "토요일마다 거실을 청소기로 민다." },
      { en: "The vacuum cleaner is in the cupboard.", ko: "청소기는 벽장 안에 있다." },
    ],
    synonyms: ["hoover (영)"], antonyms: [], collocations: ["vacuum the floor", "vacuum cleaner", "robot vacuum"],
    mistake: "철자는 c 하나, u 둘: vacuum.",
    usage: "영국에서는 상표명을 따서 hoover라고도 합니다.",
  },
  {
    id: "iron", word: "iron", ko: "다림질하다; 다리미", ipa: "/ˈaɪərn/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "I need to iron my shirt for the interview.", ko: "면접 때문에 셔츠를 다려야 해." },
      { en: "Be careful, the iron is hot.", ko: "조심해, 다리미 뜨거워." },
    ],
    synonyms: [], antonyms: [], collocations: ["iron a shirt", "do the ironing", "steam iron"],
    mistake: "r을 발음하지 않고 [아이언]입니다. 철자대로 [아이론]이라고 하지 않습니다.",
    usage: "'다림질을 하다'는 do the ironing.",
  },
  {
    id: "do-the-dishes", word: "do the dishes", ko: "설거지하다", ipa: "/duː ðə ˈdɪʃɪz/", pos: "phrase", level: "A1",
    examples: [
      { en: "I cook, and my husband does the dishes.", ko: "내가 요리하고 남편이 설거지를 한다." },
      { en: "Whose turn is it to do the dishes?", ko: "설거지 누구 차례야?" },
    ],
    synonyms: ["wash the dishes", "wash up (영)"], antonyms: [], collocations: ["do the dishes", "do the laundry", "do the shopping"],
    mistake: "make the dishes ✗. 집안일은 대부분 do를 씁니다.",
    usage: "dishes는 끝이 /ɪz/로 한 음절이 더해집니다: [디쉬즈].",
  },
  {
    id: "laundry", word: "laundry", ko: "빨래, 세탁물", ipa: "/ˈlɔːndri/", pos: "noun", level: "A1",
    examples: [
      { en: "I do the laundry twice a week.", ko: "나는 일주일에 두 번 빨래를 한다." },
      { en: "The laundry is still wet.", ko: "빨래가 아직 젖어 있다." },
    ],
    synonyms: ["washing (영)"], antonyms: [], collocations: ["do the laundry", "laundry basket", "dirty laundry"],
    mistake: "셀 수 없는 명사라 laundries라고 하지 않습니다.",
    usage: "영국에서는 do the washing도 같은 뜻입니다.",
  },
  {
    id: "sunny", word: "sunny", ko: "화창한", ipa: "/ˈsʌni/", pos: "adjective", level: "A1",
    examples: [
      { en: "It's sunny and warm today.", ko: "오늘은 화창하고 따뜻하다." },
      { en: "We had a picnic on a sunny afternoon.", ko: "화창한 오후에 소풍을 갔다." },
    ],
    synonyms: ["bright", "clear"], antonyms: ["cloudy"], collocations: ["a sunny day", "sunny weather", "sunny spells"],
    mistake: "sun(해)은 명사, sunny(화창한)는 형용사. 'It's sun' ✗ → It's sunny.",
    usage: "n을 겹쳐 sunny. 성격이 밝은 사람에게도 a sunny personality라고 씁니다.",
  },
  {
    id: "rain", word: "rain", ko: "비; 비가 오다", ipa: "/reɪn/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "It's raining. Take an umbrella.", ko: "비 와. 우산 가져가." },
      { en: "There was a lot of rain last night.", ko: "어젯밤 비가 많이 왔다." },
    ],
    synonyms: ["shower"], antonyms: [], collocations: ["heavy rain", "in the rain", "rain stops"],
    mistake: "'비가 와'는 It's raining / It rains. It's rain ✗. 형용사는 rainy.",
    usage: "'비가 많이 오다'는 It rains a lot 또는 It rains heavily.",
  },
  {
    id: "snow", word: "snow", ko: "눈; 눈이 오다", ipa: "/snoʊ/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "It often snows in Gangwon-do in winter.", ko: "강원도는 겨울에 자주 눈이 온다." },
      { en: "The children are playing in the snow.", ko: "아이들이 눈 속에서 놀고 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["heavy snow", "snow falls", "make a snowman"],
    mistake: "셀 수 없는 명사라 a snow, snows(명사)는 쓰지 않습니다. 동사 snows는 가능: It snows.",
    usage: "눈사람은 snowman, 눈송이는 snowflake.",
  },
  {
    id: "windy", word: "windy", ko: "바람 부는", ipa: "/ˈwɪndi/", pos: "adjective", level: "A1",
    examples: [
      { en: "It's very windy by the sea.", ko: "바닷가는 바람이 아주 세다." },
      { en: "Jeju is famous for windy weather.", ko: "제주는 바람이 많은 날씨로 유명하다." },
    ],
    synonyms: ["breezy"], antonyms: ["calm", "still"], collocations: ["a windy day", "cold and windy", "windy weather"],
    mistake: "wind(바람, 명사)와 windy(형용사)를 구별하세요. 'The wind is strong.' = 'It's windy.'",
    usage: "약한 바람은 a breeze, 강한 바람은 a strong wind.",
  },
  {
    id: "cloudy", word: "cloudy", ko: "흐린, 구름 낀", ipa: "/ˈklaʊdi/", pos: "adjective", level: "A1",
    examples: [
      { en: "It's cloudy, but it isn't raining.", ko: "흐리지만 비는 안 온다." },
      { en: "The sky is cloudy this morning.", ko: "오늘 아침 하늘이 흐리다." },
    ],
    synonyms: ["grey", "overcast"], antonyms: ["sunny", "clear"], collocations: ["cloudy sky", "partly cloudy", "a cloudy day"],
    mistake: "'날씨가 흐리다'를 It's dark라고 하면 '어둡다'(밤)로 들립니다. It's cloudy.",
    usage: "일기예보의 partly cloudy = 구름 조금.",
  },
  {
    id: "temperature", word: "temperature", ko: "기온, 온도", ipa: "/ˈtemprətʃər/", pos: "noun", level: "A1",
    examples: [
      { en: "The temperature is 30 degrees today.", ko: "오늘 기온은 30도다." },
      { en: "Temperatures drop at night in the desert.", ko: "사막에서는 밤에 기온이 떨어진다." },
    ],
    synonyms: [], antonyms: [], collocations: ["high / low temperature", "room temperature", "the temperature drops"],
    mistake: "기온은 high/low로 말합니다: The temperature is high. (hot temperature ✗). 철자: tem-per-a-ture.",
    usage: "보통 [템프러쳐]로 3음절처럼 줄여 발음합니다. 체온·열은 have a temperature(열이 있다).",
  },
  {
    id: "spring", word: "spring", ko: "봄", ipa: "/sprɪŋ/", pos: "noun", level: "A1",
    examples: [
      { en: "Cherry blossoms come out in spring.", ko: "벚꽃은 봄에 핀다." },
      { en: "Spring is warm but windy in Seoul.", ko: "서울의 봄은 따뜻하지만 바람이 분다." },
    ],
    synonyms: [], antonyms: ["autumn"], collocations: ["in spring", "early spring", "spring break"],
    mistake: "계절 이름은 대문자로 쓰지 않습니다: spring (Spring ✗, 문장 처음 제외).",
    usage: "spring은 '용수철', '샘'이라는 뜻도 있습니다.",
  },
  {
    id: "summer", word: "summer", ko: "여름", ipa: "/ˈsʌmər/", pos: "noun", level: "A1",
    examples: [
      { en: "Summer in Korea is hot and humid.", ko: "한국의 여름은 덥고 습하다." },
      { en: "We go to the beach every summer.", ko: "우리는 매년 여름 바다에 간다." },
    ],
    synonyms: [], antonyms: ["winter"], collocations: ["in summer", "summer holiday", "this summer"],
    mistake: "every summer, this summer, last summer 앞에는 전치사를 쓰지 않습니다.",
    usage: "humid(습한)는 한국 여름을 설명할 때 꼭 필요한 단어입니다.",
  },
  {
    id: "autumn", word: "autumn", ko: "가을", ipa: "/ˈɔːtəm/", pos: "noun", level: "A1",
    examples: [
      { en: "The leaves turn red and yellow in autumn.", ko: "가을에는 나뭇잎이 빨갛고 노랗게 물든다." },
      { en: "Autumn is the best season for hiking.", ko: "가을은 등산하기 가장 좋은 계절이다." },
    ],
    synonyms: ["fall (미)"], antonyms: ["spring"], collocations: ["in autumn", "autumn leaves", "late autumn"],
    mistake: "끝의 n은 소리 나지 않습니다: [오텀].",
    usage: "미국에서는 fall을 더 많이 씁니다.",
  },
  {
    id: "winter", word: "winter", ko: "겨울", ipa: "/ˈwɪntər/", pos: "noun", level: "A1",
    examples: [
      { en: "It gets dark early in winter.", ko: "겨울에는 일찍 어두워진다." },
      { en: "I love winter because I can go skiing.", ko: "스키를 탈 수 있어서 겨울이 좋다." },
    ],
    synonyms: [], antonyms: ["summer"], collocations: ["in winter", "a cold winter", "winter clothes"],
    mistake: "/w/ 입술을 둥글게 내밀고 시작하세요. [인터]처럼 들리지 않게.",
    usage: "'한겨울'은 the middle of winter / midwinter.",
  },
  {
    id: "warm", word: "warm", ko: "따뜻한", ipa: "/wɔːrm/", pos: "adjective", level: "A1",
    examples: [
      { en: "It's warm enough to sit outside.", ko: "밖에 앉아 있을 만큼 따뜻하다." },
      { en: "Wear a warm coat. It's freezing.", ko: "따뜻한 코트 입어. 엄청 추워." },
    ],
    synonyms: ["mild"], antonyms: ["cool"], collocations: ["warm weather", "warm clothes", "keep warm"],
    mistake: "warm은 [웜]이 아니라 [워름]에 가깝습니다. worm(벌레) [웖]과 모음이 다릅니다.",
    usage: "온도 순서: freezing < cold < cool < warm < hot.",
  },
  {
    id: "cold", word: "cold", ko: "추운, 차가운; 감기", ipa: "/koʊld/", pos: "adjective / noun", level: "A1",
    examples: [
      { en: "It's really cold this morning.", ko: "오늘 아침 정말 춥다." },
      { en: "I have a cold, so I'm staying home.", ko: "감기에 걸려서 집에 있을 거야." },
    ],
    synonyms: ["chilly", "freezing"], antonyms: ["hot"], collocations: ["cold weather", "catch a cold", "a cold drink"],
    mistake: "'추워요'는 I'm cold(내가 춥다) 또는 It's cold(날씨가 춥다). I have cold ✗ → I have a cold(감기).",
    usage: "아주 추우면 freezing: It's freezing!",
  },
  {
    id: "which", word: "which", ko: "어느, 어느 것", ipa: "/wɪtʃ/", pos: "question word", level: "A1",
    examples: [
      { en: "Which bus goes to the airport?", ko: "어느 버스가 공항에 가요?" },
      { en: "Which do you prefer, tea or coffee?", ko: "차랑 커피 중 어느 걸 좋아해?" },
    ],
    synonyms: [], antonyms: [], collocations: ["which one", "which way", "which of"],
    mistake: "선택지가 정해져 있으면 which, 열려 있으면 what: What's your favourite colour? / Which colour, red or blue?",
    usage: "witch(마녀)와 발음이 같습니다.",
  },
  {
    id: "whose", word: "whose", ko: "누구의", ipa: "/huːz/", pos: "question word", level: "A1",
    examples: [
      { en: "Whose umbrella is this?", ko: "이거 누구 우산이야?" },
      { en: "Whose is that car?", ko: "저 차는 누구 거야?" },
    ],
    synonyms: [], antonyms: [], collocations: ["whose bag", "whose turn", "whose idea"],
    mistake: "who's(= who is)와 발음이 같지만 뜻이 다릅니다. Who's that? = 저 사람 누구야? / Whose is that? = 저거 누구 거야?",
    usage: "대답은 소유격이나 소유대명사: It's mine. / It's Jisu's.",
  },
  {
    id: "why", word: "why", ko: "왜", ipa: "/waɪ/", pos: "question word", level: "A1",
    examples: [
      { en: "Why are you laughing?", ko: "왜 웃어?" },
      { en: "Why don't we take a break?", ko: "잠깐 쉬는 게 어때?" },
    ],
    synonyms: ["how come (구어)"], antonyms: [], collocations: ["why not", "that's why", "why don't you"],
    mistake: "대답은 because로 시작합니다. 'Because of' 뒤에는 명사: because of the rain.",
    usage: "Why don't you/we …?는 '왜 안 해?'가 아니라 제안입니다.",
  },
  {
    id: "how-often", word: "how often", ko: "얼마나 자주", ipa: "/haʊ ˈɔːfən/", pos: "question phrase", level: "A1",
    examples: [
      { en: "How often do you go to the gym?", ko: "헬스장에 얼마나 자주 가?" },
      { en: "How often does the bus come?", ko: "버스는 얼마나 자주 와요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["how often do you …", "once a week", "every day"],
    mistake: "대답은 빈도 표현: always, once a week, every two days. 'How many times …?'로도 물을 수 있습니다.",
    usage: "often의 t는 보통 소리 나지 않습니다: [오펀].",
  },
  {
    id: "how-long", word: "how long", ko: "얼마나 오래, 얼마나 긴", ipa: "/haʊ ˈlɔːŋ/", pos: "question phrase", level: "A1",
    examples: [
      { en: "How long does the film last?", ko: "영화는 얼마나 길어?" },
      { en: "How long is the bridge?", ko: "그 다리는 길이가 얼마나 돼?" },
    ],
    synonyms: [], antonyms: [], collocations: ["how long does it take", "how long have you …", "how long is …"],
    mistake: "소요 시간은 How long does it take?: How long does it take to get there? (How long time ✗)",
    usage: "기간과 길이 모두 how long으로 묻습니다.",
  },
  {
    id: "how-far", word: "how far", ko: "얼마나 먼", ipa: "/haʊ ˈfɑːr/", pos: "question phrase", level: "A1",
    examples: [
      { en: "How far is the station from here?", ko: "여기서 역까지 얼마나 멀어요?" },
      { en: "How far do you run every day?", ko: "매일 얼마나 멀리 달려?" },
    ],
    synonyms: [], antonyms: [], collocations: ["how far is it", "how far away", "from here"],
    mistake: "대답은 거리나 시간으로: It's about two kilometres. / It's ten minutes on foot.",
    usage: "주어 it을 써서 거리를 말합니다: It's not far.",
  },
  {
    id: "address", word: "address", ko: "주소", ipa: "/ˈædres/", pos: "noun", level: "A1",
    examples: [
      { en: "What's your address?", ko: "주소가 어떻게 되세요?" },
      { en: "Please write your email address here.", ko: "여기에 이메일 주소를 써 주세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["home address", "email address", "change of address"],
    mistake: "d와 s가 두 개씩: address (adress ✗).",
    usage: "미국에서는 [ə-DRESS]처럼 뒤에 강세를 두기도 합니다.",
  },
  {
    id: "age", word: "age", ko: "나이", ipa: "/eɪdʒ/", pos: "noun", level: "A1",
    examples: [
      { en: "My sister and I are the same age.", ko: "언니와 나는 동갑이다." },
      { en: "At the age of five, he started piano lessons.", ko: "그는 다섯 살 때 피아노를 시작했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["the same age", "at the age of", "age group"],
    mistake: "나이를 물을 때 'What's your age?'는 서류처럼 딱딱합니다. 보통 How old are you?",
    usage: "처음 만난 어른에게 나이를 묻는 것은 영어권에서 실례일 수 있습니다.",
  },
  {
    id: "phone-number", word: "phone number", ko: "전화번호", ipa: "/ˈfoʊn ˌnʌmbər/", pos: "noun", level: "A1",
    examples: [
      { en: "Can I have your phone number?", ko: "전화번호 알려 줄래?" },
      { en: "My phone number is 010-2345-6789.", ko: "내 전화번호는 010-2345-6789야." },
    ],
    synonyms: ["mobile number", "cell number (미)"], antonyms: [], collocations: ["give someone your phone number", "wrong number", "phone number list"],
    mistake: "번호는 한 자리씩 읽습니다. 0은 oh 또는 zero, 같은 숫자 두 개는 double: 4-4 = double four.",
    usage: "'번호 잘못 거셨어요'는 Sorry, wrong number.",
  },
  {
    id: "email", word: "email", ko: "이메일", ipa: "/ˈiːmeɪl/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "I'll email you the details tonight.", ko: "오늘 밤에 자세한 내용 이메일로 보낼게." },
      { en: "What's your email address?", ko: "이메일 주소가 뭐예요?" },
    ],
    synonyms: ["e-mail"], antonyms: [], collocations: ["send an email", "email address", "check your email"],
    mistake: "주소를 읽을 때 @ = at, . = dot, _ = underscore: mina_kim@mail.com → mina underscore kim at mail dot com.",
    usage: "동사로도 씁니다: Email me.",
  },
  {
    id: "surname", word: "surname", ko: "성", ipa: "/ˈsɜːrneɪm/", pos: "noun", level: "A1",
    examples: [
      { en: "Kim is the most common surname in Korea.", ko: "김은 한국에서 가장 흔한 성이다." },
      { en: "What's your surname? — It's Park.", ko: "성이 뭐예요? — 박이에요." },
    ],
    synonyms: ["last name", "family name"], antonyms: ["first name"], collocations: ["first name and surname", "spell your surname", "same surname"],
    mistake: "영어 서류는 보통 first name(이름)을 먼저, surname(성)을 나중에 씁니다: Minji Kim.",
    usage: "미국에서는 last name을 더 많이 씁니다.",
  },
  {
    id: "married", word: "married", ko: "결혼한", ipa: "/ˈmærid/", pos: "adjective", level: "A1",
    examples: [
      { en: "Are you married? — No, I'm single.", ko: "결혼하셨어요? — 아니요, 미혼이에요." },
      { en: "They got married last spring.", ko: "그들은 지난봄에 결혼했다." },
    ],
    synonyms: [], antonyms: ["single"], collocations: ["get married", "be married to", "a married couple"],
    mistake: "'~와 결혼하다'는 marry someone 또는 get married to someone (married with ✗).",
    usage: "서류에서는 Marital status: single / married로 묻습니다.",
  },
  {
    id: "yesterday", word: "yesterday", ko: "어제", ipa: "/ˈjestərdeɪ/", pos: "adverb / noun", level: "A1",
    examples: [
      { en: "I was at the dentist yesterday.", ko: "어제 치과에 있었어." },
      { en: "Yesterday was my day off.", ko: "어제는 내 휴일이었다." },
    ],
    synonyms: [], antonyms: ["tomorrow"], collocations: ["yesterday morning", "the day before yesterday", "all day yesterday"],
    mistake: "'어젯밤'은 yesterday night보다 last night이 자연스럽습니다. 전치사도 붙이지 않습니다(on yesterday ✗).",
    usage: "'그저께'는 the day before yesterday.",
  },
  {
    id: "ago", word: "ago", ko: "(지금부터) ~ 전에", ipa: "/əˈɡoʊ/", pos: "adverb", level: "A1",
    examples: [
      { en: "I moved to Seoul three years ago.", ko: "나는 3년 전에 서울로 이사했다." },
      { en: "She left five minutes ago.", ko: "그녀는 5분 전에 나갔다." },
    ],
    synonyms: [], antonyms: ["later", "in (…time)"], collocations: ["a long time ago", "two days ago", "a few minutes ago"],
    mistake: "ago는 기간 '뒤'에 옵니다: two years ago (ago two years ✗, before two years ✗).",
    usage: "ago 문장은 항상 과거시제: I met him a week ago.",
  },
  {
    id: "last-night", word: "last night", ko: "어젯밤", ipa: "/ˌlæst ˈnaɪt/", pos: "phrase", level: "A1",
    examples: [
      { en: "Where were you last night?", ko: "어젯밤에 어디 있었어?" },
      { en: "There was a big storm last night.", ko: "어젯밤 큰 폭풍이 있었다." },
    ],
    synonyms: [], antonyms: ["tonight"], collocations: ["last night", "late last night", "last night's game"],
    mistake: "in last night, at last night ✗. 전치사 없이 씁니다.",
    usage: "last week, last month, last year도 같은 모양.",
  },
  {
    id: "then", word: "then", ko: "그때; 그 다음에", ipa: "/ðen/", pos: "adverb", level: "A1",
    examples: [
      { en: "I was a student then.", ko: "그때 나는 학생이었다." },
      { en: "We had lunch, and then we went shopping.", ko: "우리는 점심을 먹고 나서 쇼핑하러 갔다." },
    ],
    synonyms: ["at that time", "after that"], antonyms: ["now"], collocations: ["back then", "and then", "since then"],
    mistake: "than(~보다)과 철자가 비슷합니다. then = 그때/그 다음, than = 비교.",
    usage: "이야기를 순서대로 이어 갈 때 First … then … finally ….",
  },
  {
    id: "born", word: "born", ko: "태어난", ipa: "/bɔːrn/", pos: "adjective (be born)", level: "A1",
    examples: [
      { en: "I was born in Ulsan.", ko: "나는 울산에서 태어났다." },
      { en: "When were you born?", ko: "언제 태어났어요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["be born in", "be born on", "newborn"],
    mistake: "항상 be동사와 함께: I was born (I born ✗, I am born ✗).",
    usage: "연도·장소는 in, 날짜는 on.",
  },
  {
    id: "busy", word: "busy", ko: "바쁜; 붐비는", ipa: "/ˈbɪzi/", pos: "adjective", level: "A1",
    examples: [
      { en: "I was really busy last week.", ko: "지난주에 정말 바빴다." },
      { en: "The streets were busy on Saturday.", ko: "토요일에 거리가 붐볐다." },
    ],
    synonyms: ["crowded (장소)"], antonyms: ["free", "quiet"], collocations: ["busy day", "busy with work", "a busy street"],
    mistake: "발음은 [비지]. [버지]가 아닙니다. 비교급 busier.",
    usage: "be busy + -ing: I was busy cleaning.",
  },
  {
    id: "tired", word: "tired", ko: "피곤한", ipa: "/ˈtaɪərd/", pos: "adjective", level: "A1",
    examples: [
      { en: "I was so tired after work.", ko: "퇴근 후 너무 피곤했다." },
      { en: "Are you tired? You look sleepy.", ko: "피곤해? 졸려 보여." },
    ],
    synonyms: ["exhausted", "sleepy"], antonyms: ["energetic"], collocations: ["very tired", "tired of", "feel tired"],
    mistake: "tired of + 명사 = ~에 질린: I'm tired of rice.(피곤하다는 뜻이 아님)",
    usage: "tiring(피곤하게 만드는) / tired(피곤한)를 구별하세요: The trip was tiring.",
  },
  {
    id: "bored", word: "bored", ko: "지루한(지루함을 느끼는)", ipa: "/bɔːrd/", pos: "adjective", level: "A1",
    examples: [
      { en: "I was bored at home all weekend.", ko: "주말 내내 집에서 지루했다." },
      { en: "The kids were bored in the car.", ko: "아이들은 차 안에서 지루해했다." },
    ],
    synonyms: [], antonyms: ["interested", "excited"], collocations: ["get bored", "bored with", "bored to death"],
    mistake: "'나는 지루한 사람이다'가 되지 않게: I'm bored.(지루해) / I'm boring.(나는 재미없는 사람이야)",
    usage: "대상이 지루하면 boring: The class was boring.",
  },
  {
    id: "excited", word: "excited", ko: "신난, 들뜬", ipa: "/ɪkˈsaɪtɪd/", pos: "adjective", level: "A1",
    examples: [
      { en: "We were so excited about the trip.", ko: "우리는 여행 때문에 아주 들떴다." },
      { en: "I'm excited to see you!", ko: "너를 만날 생각에 신나!" },
    ],
    synonyms: ["thrilled"], antonyms: ["bored"], collocations: ["excited about", "excited to + 동사", "really excited"],
    mistake: "exciting(신나게 하는) / excited(신이 난): The game was exciting. I was excited.",
    usage: "-ed로 끝나는 감정 형용사는 사람의 감정, -ing는 원인.",
  },
  {
    id: "nervous", word: "nervous", ko: "긴장한, 불안한", ipa: "/ˈnɜːrvəs/", pos: "adjective", level: "A1",
    examples: [
      { en: "I was nervous before my interview.", ko: "면접 전에 긴장했다." },
      { en: "Don't be nervous. You'll be fine.", ko: "긴장하지 마. 잘할 거야." },
    ],
    synonyms: ["anxious"], antonyms: ["calm", "relaxed"], collocations: ["nervous about", "feel nervous", "a little nervous"],
    mistake: "'신경질적인'이라는 뜻이 아닙니다. 그건 irritable / bad-tempered.",
    usage: "시험·발표 전 긴장을 말할 때 가장 흔한 단어입니다.",
  },
  {
    id: "angry", word: "angry", ko: "화난", ipa: "/ˈæŋɡri/", pos: "adjective", level: "A1",
    examples: [
      { en: "My mum was angry because I was late.", ko: "내가 늦어서 엄마가 화나셨다." },
      { en: "Why are you angry with me?", ko: "왜 나한테 화났어?" },
    ],
    synonyms: ["mad (미, 구어)", "upset"], antonyms: ["calm", "happy"], collocations: ["angry with / at someone", "angry about something", "get angry"],
    mistake: "사람에게 화난 것은 angry with/at, 일에 화난 것은 angry about.",
    usage: "hungry(배고픈)와 발음이 비슷하니 주의: [앵그리] / [헝그리].",
  },
  {
    id: "worried", word: "worried", ko: "걱정하는", ipa: "/ˈwɜːrid/", pos: "adjective", level: "A1",
    examples: [
      { en: "We were worried about you!", ko: "우리 너 걱정했어!" },
      { en: "She looks worried. Is everything OK?", ko: "그녀가 걱정스러워 보여. 괜찮은 거야?" },
    ],
    synonyms: ["anxious"], antonyms: ["relaxed", "calm"], collocations: ["worried about", "a worried look", "very worried"],
    mistake: "'걱정하다'는 be worried about 또는 동사 worry about: I worry about my exams.",
    usage: "Don't worry. = 걱정 마.",
  },
  {
    id: "relax", word: "relax", ko: "쉬다, 긴장을 풀다", ipa: "/rɪˈlæks/", pos: "verb", level: "A1",
    examples: [
      { en: "I relaxed at home on Sunday.", ko: "일요일에 집에서 쉬었다." },
      { en: "Relax! The test isn't difficult.", ko: "긴장 풀어! 시험 어렵지 않아." },
    ],
    synonyms: ["rest", "chill out (구어)"], antonyms: ["work hard"], collocations: ["relax at home", "relax and enjoy", "feel relaxed"],
    mistake: "과거형은 relaxed /rɪˈlækst/(/t/ 발음). 강세는 re-LAX.",
    usage: "relaxing(편안하게 해 주는) / relaxed(편안한): a relaxing bath / I feel relaxed.",
  },
  {
    id: "invite", word: "invite", ko: "초대하다", ipa: "/ɪnˈvaɪt/", pos: "verb", level: "A1",
    examples: [
      { en: "She invited me to her birthday party.", ko: "그녀가 나를 생일 파티에 초대했다." },
      { en: "Thanks for inviting us!", ko: "초대해 줘서 고마워!" },
    ],
    synonyms: ["ask"], antonyms: [], collocations: ["invite someone to", "invite someone for dinner", "be invited"],
    mistake: "invited는 t로 끝나므로 /ɪd/: [인바이티드].",
    usage: "명사는 invitation(초대, 초대장).",
  },
  {
    id: "chat", word: "chat", ko: "수다 떨다, 이야기하다", ipa: "/tʃæt/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "We chatted for hours at the café.", ko: "우리는 카페에서 몇 시간 동안 수다를 떨었다." },
      { en: "Let's have a chat after class.", ko: "수업 끝나고 얘기 좀 하자." },
    ],
    synonyms: ["talk"], antonyms: [], collocations: ["chat with someone", "have a chat", "group chat"],
    mistake: "과거형은 t를 겹쳐 chatted /ɪd/.",
    usage: "온라인 메시지 대화도 chat: a group chat.",
  },
  {
    id: "walk", word: "walk", ko: "걷다; 산책", ipa: "/wɔːk/", pos: "verb / noun", level: "A1",
    examples: [
      { en: "We walked along the river after dinner.", ko: "저녁을 먹고 강을 따라 걸었다." },
      { en: "Let's go for a walk.", ko: "산책하러 가자." },
    ],
    synonyms: ["stroll"], antonyms: ["run"], collocations: ["go for a walk", "walk the dog", "a ten-minute walk"],
    mistake: "l은 소리 나지 않습니다: [워크]. walked는 /wɔːkt/ 1음절.",
    usage: "work /wɜːrk/(일하다)와 모음이 다릅니다.",
  },
  {
    id: "picnic", word: "picnic", ko: "소풍", ipa: "/ˈpɪknɪk/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "We had a picnic by the Han River.", ko: "우리는 한강에서 소풍을 즐겼다." },
      { en: "Let's take a picnic to the park.", ko: "공원에 도시락 싸 가자." },
    ],
    synonyms: [], antonyms: [], collocations: ["have a picnic", "picnic basket", "go on a picnic"],
    mistake: "동사로 쓸 때 과거형은 k를 넣어 picnicked.",
    usage: "'소풍 가다'는 go on a picnic / have a picnic.",
  },
  {
    id: "museum", word: "museum", ko: "박물관, 미술관", ipa: "/mjuˈziːəm/", pos: "noun", level: "A1",
    examples: [
      { en: "We visited the National Museum on Saturday.", ko: "토요일에 국립박물관에 갔다." },
      { en: "The museum is free on Wednesdays.", ko: "그 박물관은 수요일에 무료다." },
    ],
    synonyms: ["gallery (미술관)"], antonyms: [], collocations: ["art museum", "science museum", "visit a museum"],
    mistake: "강세는 mu-SE-um(가운데). [뮤지엄]이 아니라 [뮤-지-엄].",
    usage: "미술관은 art museum 또는 gallery.",
  },
  {
    id: "went", word: "go → went", ko: "가다 → 갔다", ipa: "/went/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "We went to Busan last summer.", ko: "우리는 지난여름 부산에 갔다." },
      { en: "Where did you go? — I went home.", ko: "어디 갔었어? — 집에 갔어." },
    ],
    synonyms: [], antonyms: ["came"], collocations: ["went home", "went shopping", "went to bed"],
    mistake: "goed ✗. 부정·의문에서는 go로 돌아갑니다: I didn't go.",
    usage: "go – went – gone.",
  },
  {
    id: "saw", word: "see → saw", ko: "보다 → 봤다", ipa: "/sɔː/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "I saw a great film last night.", ko: "어젯밤 멋진 영화를 봤다." },
      { en: "Did you see Minho at school?", ko: "학교에서 민호 봤어?" },
    ],
    synonyms: ["watched (영상)"], antonyms: [], collocations: ["saw a film", "saw a friend", "saw it on TV"],
    mistake: "seed ✗. see – saw – seen.",
    usage: "'영화를 봤다'는 saw a film / watched a film 모두 가능.",
  },
  {
    id: "had", word: "have → had", ko: "가지다, 먹다 → 가졌다, 먹었다", ipa: "/hæd/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "We had pizza for dinner.", ko: "저녁으로 피자를 먹었다." },
      { en: "I had a great time at the party.", ko: "파티에서 정말 즐거웠다." },
    ],
    synonyms: ["ate (음식)"], antonyms: [], collocations: ["had a good time", "had lunch", "had a cold"],
    mistake: "haved ✗. have/has 모두 과거는 had.",
    usage: "had a good time = 즐거운 시간을 보냈다.",
  },
  {
    id: "ate", word: "eat → ate", ko: "먹다 → 먹었다", ipa: "/eɪt/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "I ate too much at the buffet.", ko: "뷔페에서 너무 많이 먹었다." },
      { en: "What did you eat for lunch?", ko: "점심에 뭐 먹었어?" },
    ],
    synonyms: ["had"], antonyms: [], collocations: ["ate out", "ate breakfast", "ate together"],
    mistake: "eated ✗. 발음은 eight(8)과 같습니다 [에잇].",
    usage: "eat out = 외식하다: We ate out on Friday.",
  },
  {
    id: "got", word: "get → got", ko: "얻다, 도착하다 → 얻었다, 도착했다", ipa: "/ɡɑːt/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "I got up late on Saturday.", ko: "토요일에 늦게 일어났다." },
      { en: "We got home at midnight.", ko: "우리는 자정에 집에 도착했다." },
    ],
    synonyms: ["received", "arrived"], antonyms: [], collocations: ["got up", "got home", "got a present"],
    mistake: "geted ✗. get home/get there에는 to가 없습니다.",
    usage: "get은 뜻이 많은 동사: 받다, 사다, 도착하다, ~해지다(got tired).",
  },
  {
    id: "came", word: "come → came", ko: "오다 → 왔다", ipa: "/keɪm/", pos: "verb (irregular past)", level: "A1",
    examples: [
      { en: "My cousins came to our house on Sunday.", ko: "일요일에 사촌들이 우리 집에 왔다." },
      { en: "She came back from London yesterday.", ko: "그녀는 어제 런던에서 돌아왔다." },
    ],
    synonyms: ["arrived"], antonyms: ["went"], collocations: ["came home", "came back", "came over"],
    mistake: "comed ✗. come – came – come.",
    usage: "came over = (집에) 놀러 왔다.",
  },
  {
    id: "plan", word: "plan", ko: "계획; 계획하다", ipa: "/plæn/", pos: "noun / verb", level: "A1",
    examples: [
      { en: "Do you have any plans for the weekend?", ko: "주말에 계획 있어?" },
      { en: "We're planning a trip to Gyeongju.", ko: "우리는 경주 여행을 계획하고 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["make plans", "have plans", "plan a trip"],
    mistake: "'약속이 있다'는 I have an appointment보다 I have plans(친구와의 약속)가 자연스럽습니다.",
    usage: "동사 plan의 과거형은 n을 겹쳐 planned.",
  },
  {
    id: "free", word: "free", ko: "한가한; 무료의", ipa: "/friː/", pos: "adjective", level: "A1",
    examples: [
      { en: "Are you free on Saturday afternoon?", ko: "토요일 오후에 시간 있어?" },
      { en: "The concert in the park is free.", ko: "공원 콘서트는 무료야." },
    ],
    synonyms: ["available"], antonyms: ["busy"], collocations: ["free time", "for free", "free entry"],
    mistake: "'시간 있어?'를 Do you have time?이라고 하면 '몇 시야?'(Do you have the time?)와 헷갈릴 수 있어 Are you free?가 안전합니다.",
    usage: "free는 '자유로운', '무료의', '한가한' 세 뜻을 모두 가집니다.",
  },
  {
    id: "festival", word: "festival", ko: "축제", ipa: "/ˈfestɪvəl/", pos: "noun", level: "A1",
    examples: [
      { en: "The lantern festival starts next Friday.", ko: "연등 축제는 다음 주 금요일에 시작한다." },
      { en: "We went to a music festival last summer.", ko: "지난여름 음악 축제에 갔다." },
    ],
    synonyms: ["fair", "celebration"], antonyms: [], collocations: ["music festival", "film festival", "food festival"],
    mistake: "강세는 FES-ti-val(첫 음절).",
    usage: "축제'에' 가다는 go to a festival, 축제'에서'는 at the festival.",
  },
  {
    id: "ticket", word: "ticket", ko: "표, 티켓", ipa: "/ˈtɪkɪt/", pos: "noun", level: "A1",
    examples: [
      { en: "I'd like two tickets for the seven o'clock show.", ko: "7시 공연 표 두 장 주세요." },
      { en: "The tickets are sold out.", ko: "표가 매진됐어요." },
    ],
    synonyms: [], antonyms: [], collocations: ["buy a ticket", "a return ticket", "ticket office"],
    mistake: "왕복표는 return ticket(영) / round-trip ticket(미), 편도는 single / one-way.",
    usage: "book tickets = 표를 예매하다.",
  },
  {
    id: "together", word: "together", ko: "함께", ipa: "/təˈɡeðər/", pos: "adverb", level: "A1",
    examples: [
      { en: "Let's go together!", ko: "같이 가자!" },
      { en: "We had lunch together yesterday.", ko: "우리는 어제 같이 점심을 먹었다." },
    ],
    synonyms: ["with each other"], antonyms: ["alone", "separately"], collocations: ["go together", "work together", "all together"],
    mistake: "강세는 to-GE-ther. together with + 사람: I went together with Mina.",
    usage: "보통 문장 끝에 둡니다: Let's study together.",
  },
  {
    id: "join", word: "join", ko: "함께하다, 가입하다", ipa: "/dʒɔɪn/", pos: "verb", level: "A1",
    examples: [
      { en: "Would you like to join us for dinner?", ko: "저녁 같이 하실래요?" },
      { en: "I joined a hiking club last month.", ko: "지난달에 등산 동호회에 가입했다." },
    ],
    synonyms: ["come with", "become a member"], antonyms: ["leave"], collocations: ["join us", "join a club", "join in"],
    mistake: "join 뒤에 with를 쓰지 않습니다: join us (join with us ✗).",
    usage: "Can I join you? = 저도 껴도 될까요?",
  },
  {
    id: "bus", word: "bus", ko: "버스", ipa: "/bʌs/", pos: "noun", level: "A1",
    examples: [
      { en: "I take the bus to work.", ko: "나는 버스로 출근한다." },
      { en: "The bus stop is across the street.", ko: "버스 정류장은 길 건너에 있다." },
    ],
    synonyms: ["coach (장거리)"], antonyms: [], collocations: ["take the bus", "by bus", "bus stop"],
    mistake: "'버스로'는 by bus(관사 없음), '버스를 타다'는 take the bus / get on the bus.",
    usage: "복수형은 buses.",
  },
  {
    id: "subway", word: "subway", ko: "지하철", ipa: "/ˈsʌbweɪ/", pos: "noun", level: "A1",
    examples: [
      { en: "The subway is the fastest way to get there.", ko: "지하철이 거기 가는 가장 빠른 방법이야." },
      { en: "Let's take the subway to Gangnam.", ko: "강남까지 지하철 타고 가자." },
    ],
    synonyms: ["underground (영)", "metro", "tube (런던)"], antonyms: [], collocations: ["take the subway", "subway station", "subway line"],
    mistake: "영국에서 subway는 '지하도'라는 뜻이니 런던에서는 the Underground / the Tube.",
    usage: "서울 지하철은 영어 안내에서 subway 또는 metro.",
  },
  {
    id: "taxi", word: "taxi", ko: "택시", ipa: "/ˈtæksi/", pos: "noun", level: "A1",
    examples: [
      { en: "It's late. Let's take a taxi.", ko: "늦었어. 택시 타자." },
      { en: "Can you call a taxi for me?", ko: "택시 좀 불러 주시겠어요?" },
    ],
    synonyms: ["cab"], antonyms: [], collocations: ["take a taxi", "by taxi", "taxi driver"],
    mistake: "'택시를 잡다'는 get / catch a taxi.",
    usage: "미국에서는 cab도 많이 씁니다.",
  },
  {
    id: "train", word: "train", ko: "기차", ipa: "/treɪn/", pos: "noun", level: "A1",
    examples: [
      { en: "We took the KTX train to Busan.", ko: "우리는 KTX를 타고 부산에 갔다." },
      { en: "The train leaves at 9:15.", ko: "기차는 9시 15분에 출발한다." },
    ],
    synonyms: [], antonyms: [], collocations: ["take the train", "by train", "train station"],
    mistake: "'기차역'은 train station(미) / railway station(영).",
    usage: "train은 동사로 '훈련하다'라는 뜻도 있습니다.",
  },
  {
    id: "bike", word: "bike", ko: "자전거", ipa: "/baɪk/", pos: "noun", level: "A1",
    examples: [
      { en: "I go to school by bike.", ko: "나는 자전거로 학교에 간다." },
      { en: "Let's rent bikes by the river.", ko: "강변에서 자전거 빌리자." },
    ],
    synonyms: ["bicycle"], antonyms: [], collocations: ["ride a bike", "by bike", "bike lane"],
    mistake: "자전거는 drive가 아니라 ride. 오토바이는 motorbike.",
    usage: "bicycle의 줄임말로 일상에서는 bike가 훨씬 흔합니다.",
  },
  {
    id: "on-foot", word: "on foot", ko: "걸어서", ipa: "/ɑːn ˈfʊt/", pos: "phrase", level: "A1",
    examples: [
      { en: "The museum is ten minutes on foot.", ko: "박물관은 걸어서 10분이다." },
      { en: "We went there on foot.", ko: "우리는 거기에 걸어서 갔다." },
    ],
    synonyms: ["walking"], antonyms: [], collocations: ["go on foot", "ten minutes on foot", "travel on foot"],
    mistake: "by foot이 아니라 on foot. 다른 교통수단은 by bus, by car.",
    usage: "일상 대화에서는 I walked there.도 자주 씁니다.",
  },
  {
    id: "goal", word: "goal", ko: "목표", ipa: "/ɡoʊl/", pos: "noun", level: "A2",
    examples: [
      { en: "My goal is to run a marathon next year.", ko: "내 목표는 내년에 마라톤을 완주하는 거야." },
      { en: "It's important to set realistic goals.", ko: "현실적인 목표를 세우는 게 중요하다." },
    ],
    synonyms: ["aim", "target"], antonyms: [], collocations: ["set a goal", "reach / achieve a goal", "long-term goal"],
    mistake: "My goal is + to 동사원형: My goal is to pass (My goal is pass ✗).",
    usage: "축구의 '골'도 goal입니다.",
  },
  {
    id: "career", word: "career", ko: "직업 경력, 진로", ipa: "/kəˈrɪr/", pos: "noun", level: "A2",
    examples: [
      { en: "She wants a career in medicine.", ko: "그녀는 의학 분야의 진로를 원한다." },
      { en: "He changed careers at forty.", ko: "그는 마흔에 진로를 바꿨다." },
    ],
    synonyms: ["profession"], antonyms: [], collocations: ["a career in …", "career change", "career goals"],
    mistake: "강세는 뒤: ca-REER [커리어]. carrier(운반하는 것) [캐리어]와 다릅니다.",
    usage: "job은 지금 하는 일 하나, career는 평생에 걸친 직업 경로입니다.",
  },
  {
    id: "graduate", word: "graduate", ko: "졸업하다; 졸업생", ipa: "/ˈɡrædʒueɪt/ (v) /ˈɡrædʒuət/ (n)", pos: "verb / noun", level: "A2",
    examples: [
      { en: "I'm going to graduate next February.", ko: "나는 내년 2월에 졸업한다." },
      { en: "She's a graduate of Seoul National University.", ko: "그녀는 서울대 졸업생이다." },
    ],
    synonyms: ["finish school"], antonyms: [], collocations: ["graduate from", "a university graduate", "after graduation"],
    mistake: "'~를 졸업하다'는 graduate from + 학교 (graduate the school ✗).",
    usage: "동사는 끝을 [에잇], 명사는 [엇]으로 약하게 발음합니다.",
  },
  {
    id: "save", word: "save", ko: "(돈을) 모으다, 저축하다; 구하다", ipa: "/seɪv/", pos: "verb", level: "A2",
    examples: [
      { en: "I'm saving money for a trip to Europe.", ko: "유럽 여행을 위해 돈을 모으고 있어." },
      { en: "Don't forget to save the file.", ko: "파일 저장하는 거 잊지 마." },
    ],
    synonyms: ["put aside"], antonyms: ["spend", "waste"], collocations: ["save money", "save for …", "save time"],
    mistake: "'~를 위해 저축하다'는 save for + 목적: save for a car.",
    usage: "생명을 구하다(save a life), 파일 저장(save a file)에도 씁니다.",
  },
  {
    id: "dream", word: "dream", ko: "꿈; 꿈꾸다", ipa: "/driːm/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "My dream is to open a small bakery.", ko: "내 꿈은 작은 빵집을 여는 거야." },
      { en: "I dreamed about flying last night.", ko: "어젯밤 하늘을 나는 꿈을 꿨다." },
    ],
    synonyms: ["ambition", "wish"], antonyms: [], collocations: ["dream job", "follow your dream", "dream of / about"],
    mistake: "'꿈을 꾸다'는 have a dream / dream about. see a dream ✗.",
    usage: "dream job = 꿈의 직장. 과거형 dreamed / dreamt.",
  },
  {
    id: "retire", word: "retire", ko: "은퇴하다", ipa: "/rɪˈtaɪər/", pos: "verb", level: "A2",
    examples: [
      { en: "My father is going to retire next year.", ko: "아버지는 내년에 은퇴하실 예정이다." },
      { en: "She retired from teaching at sixty-two.", ko: "그녀는 예순둘에 교직에서 은퇴했다." },
    ],
    synonyms: ["stop working"], antonyms: ["start work"], collocations: ["retire early", "retire from", "retired teacher"],
    mistake: "명사는 retirement. '은퇴한'은 retired.",
    usage: "강세는 re-TIRE.",
  },
  {
    id: "probably", word: "probably", ko: "아마", ipa: "/ˈprɑːbəbli/", pos: "adverb", level: "A2",
    examples: [
      { en: "It'll probably rain this afternoon.", ko: "오늘 오후에 아마 비가 올 거야." },
      { en: "I probably won't go to the party.", ko: "나는 아마 파티에 안 갈 거야." },
    ],
    synonyms: ["likely"], antonyms: ["unlikely"], collocations: ["probably not", "will probably", "most probably"],
    mistake: "위치: will 뒤(will probably), won't 앞(probably won't).",
    usage: "확신 정도: definitely(100%) > probably(80%) > maybe/perhaps(50%).",
  },
  {
    id: "definitely", word: "definitely", ko: "확실히, 틀림없이", ipa: "/ˈdefɪnətli/", pos: "adverb", level: "A2",
    examples: [
      { en: "I'll definitely call you tomorrow.", ko: "내일 꼭 전화할게." },
      { en: "Are you coming? — Definitely!", ko: "올 거야? — 당연하지!" },
    ],
    synonyms: ["certainly", "for sure"], antonyms: ["maybe"], collocations: ["definitely not", "will definitely", "I'll definitely …"],
    mistake: "철자 주의: defin-i-tely (definately ✗).",
    usage: "단독 대답으로도 많이 씁니다: Definitely!",
  },
  {
    id: "perhaps", word: "perhaps", ko: "아마도, 어쩌면", ipa: "/pərˈhæps/", pos: "adverb", level: "A2",
    examples: [
      { en: "Perhaps we'll meet again one day.", ko: "어쩌면 언젠가 다시 만날지도 몰라." },
      { en: "Perhaps you're right.", ko: "네 말이 맞을지도 몰라." },
    ],
    synonyms: ["maybe", "possibly"], antonyms: ["definitely"], collocations: ["perhaps not", "perhaps one day", "or perhaps"],
    mistake: "perhaps는 보통 문장 맨 앞에 둡니다. maybe보다 약간 격식 있습니다.",
    usage: "maybe(한 단어)와 may be(~일지도 모른다, 동사)를 구별하세요.",
  },
  {
    id: "future", word: "future", ko: "미래", ipa: "/ˈfjuːtʃər/", pos: "noun / adjective", level: "A2",
    examples: [
      { en: "What do you want to do in the future?", ko: "미래에 뭘 하고 싶어?" },
      { en: "We're planning our future together.", ko: "우리는 함께 미래를 계획하고 있다." },
    ],
    synonyms: [], antonyms: ["past"], collocations: ["in the future", "in the near future", "future plans"],
    mistake: "'미래에'는 in the future (the를 빠뜨리지 마세요).",
    usage: "in future(영, 앞으로는)와 in the future(언젠가 미래에)는 뉘앙스가 조금 다릅니다.",
  },
  {
    id: "hope", word: "hope", ko: "바라다; 희망", ipa: "/hoʊp/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "I hope you'll enjoy the trip.", ko: "여행 즐겁게 하길 바라." },
      { en: "We hope to finish by Friday.", ko: "금요일까지 끝내길 바란다." },
    ],
    synonyms: ["wish"], antonyms: ["fear"], collocations: ["I hope so", "hope to + 동사", "I hope not"],
    mistake: "hope + 문장(현재·미래)이 자연스럽습니다: I hope it doesn't rain. wish와 혼동하지 마세요.",
    usage: "I hope so. = 그러길 바라. / I hope not. = 아니길 바라.",
  },
  {
    id: "predict", word: "predict", ko: "예측하다", ipa: "/prɪˈdɪkt/", pos: "verb", level: "A2",
    examples: [
      { en: "Experts predict that prices will rise.", ko: "전문가들은 물가가 오를 것이라고 예측한다." },
      { en: "Nobody can predict the future.", ko: "아무도 미래를 예측할 수 없다." },
    ],
    synonyms: ["forecast", "expect"], antonyms: [], collocations: ["predict the future", "predict that …", "hard to predict"],
    mistake: "명사는 prediction. 과거형 predicted는 /ɪd/로 3음절.",
    usage: "날씨 예보는 forecast를 주로 씁니다.",
  },
  {
    id: "modern", word: "modern", ko: "현대적인, 최신의", ipa: "/ˈmɑːdərn/", pos: "adjective", level: "A2",
    examples: [
      { en: "Songdo is a very modern city.", ko: "송도는 아주 현대적인 도시다." },
      { en: "The new library is more modern than the old one.", ko: "새 도서관은 옛 도서관보다 현대적이다." },
    ],
    synonyms: ["new", "up-to-date"], antonyms: ["old-fashioned", "traditional"], collocations: ["modern building", "modern art", "modern life"],
    mistake: "2음절이라 비교급은 more modern입니다 (moderner ✗).",
    usage: "강세는 앞: MO-dern [마던]. [모던]처럼 o를 길게 발음하지 않습니다.",
  },
  {
    id: "crowded", word: "crowded", ko: "붐비는, 사람이 많은", ipa: "/ˈkraʊdɪd/", pos: "adjective", level: "A2",
    examples: [
      { en: "The subway is always crowded at 8 a.m.", ko: "지하철은 오전 8시에 늘 붐빈다." },
      { en: "The beach was less crowded than last year.", ko: "해변이 작년보다 덜 붐볐다." },
    ],
    synonyms: ["busy", "packed"], antonyms: ["empty", "quiet"], collocations: ["crowded train", "crowded with people", "get crowded"],
    mistake: "'사람이 많다'를 many people로만 말하지 말고 It's crowded.로 말해 보세요. 비교급은 more crowded.",
    usage: "crowd(군중) + -ed. 장소를 묘사하는 형용사입니다.",
  },
  {
    id: "noisy", word: "noisy", ko: "시끄러운", ipa: "/ˈnɔɪzi/", pos: "adjective", level: "A2",
    examples: [
      { en: "My street is noisy at night.", ko: "우리 동네 길은 밤에 시끄럽다." },
      { en: "The city is noisier than the countryside.", ko: "도시는 시골보다 시끄럽다." },
    ],
    synonyms: ["loud"], antonyms: ["quiet", "peaceful"], collocations: ["noisy neighbors", "noisy street", "a noisy room"],
    mistake: "비교급은 y를 i로 바꿔 noisier (more noisy보다 자연스러움).",
    usage: "noise(소음)의 형용사형. loud는 소리 자체, noisy는 장소나 사람이 시끄러운 것에 주로 씁니다.",
  },
  {
    id: "convenient", word: "convenient", ko: "편리한", ipa: "/kənˈviːniənt/", pos: "adjective", level: "A2",
    examples: [
      { en: "Living near the station is very convenient.", ko: "역 근처에 살면 아주 편리하다." },
      { en: "Is Friday convenient for you?", ko: "금요일 괜찮으세요?" },
    ],
    synonyms: ["handy", "useful"], antonyms: ["inconvenient"], collocations: ["convenient location", "convenient for …", "more convenient"],
    mistake: "'나는 편하다'를 I'm convenient ✗라고 하지 않습니다. 편리한 것은 사람이 아니라 장소·시간·방법입니다: It's convenient for me.",
    usage: "강세는 가운데: con-VE-nient [컨비니언트]. 편의점은 convenience store.",
  },
  {
    id: "safe", word: "safe", ko: "안전한", ipa: "/seɪf/", pos: "adjective", level: "A2",
    examples: [
      { en: "Korea is a safe country at night.", ko: "한국은 밤에도 안전한 나라다." },
      { en: "This area is safer than it was ten years ago.", ko: "이 지역은 10년 전보다 안전하다." },
    ],
    synonyms: ["secure"], antonyms: ["dangerous", "unsafe"], collocations: ["safe place", "feel safe", "stay safe"],
    mistake: "-e로 끝나서 비교급은 -r만: safer (safeer ✗).",
    usage: "명사는 safety [세이프티]. 금고도 a safe라고 합니다.",
  },
  {
    id: "dangerous", word: "dangerous", ko: "위험한", ipa: "/ˈdeɪndʒərəs/", pos: "adjective", level: "A2",
    examples: [
      { en: "It's dangerous to ride a bike without a helmet.", ko: "헬멧 없이 자전거를 타는 것은 위험하다." },
      { en: "Motorbikes are more dangerous than cars.", ko: "오토바이는 자동차보다 위험하다." },
    ],
    synonyms: ["risky", "unsafe"], antonyms: ["safe"], collocations: ["dangerous road", "it's dangerous to …", "more dangerous"],
    mistake: "3음절이라 more dangerous (dangerouser ✗).",
    usage: "강세는 앞: DAN-ger-ous [데인저러스]. danger(위험) + -ous.",
  },
  {
    id: "countryside", word: "countryside", ko: "시골, 전원", ipa: "/ˈkʌntrisaɪd/", pos: "noun", level: "A2",
    examples: [
      { en: "My grandparents live in the countryside.", ko: "조부모님은 시골에 사신다." },
      { en: "We drove through beautiful countryside.", ko: "우리는 아름다운 시골길을 달렸다." },
    ],
    synonyms: ["the country", "rural area"], antonyms: ["the city"], collocations: ["in the countryside", "beautiful countryside", "move to the countryside"],
    mistake: "'시골에'는 in the countryside (at countryside ✗). country 단독은 '나라'라는 뜻이 기본입니다.",
    usage: "셀 수 없는 명사라 a countryside ✗, countrysides ✗.",
  },
  {
    id: "traffic", word: "traffic", ko: "교통(량), 차량", ipa: "/ˈtræfɪk/", pos: "noun", level: "A2",
    examples: [
      { en: "There's a lot of traffic in the morning.", ko: "아침에는 차가 많다." },
      { en: "I was stuck in traffic for an hour.", ko: "한 시간 동안 차가 막혀 꼼짝 못 했다." },
    ],
    synonyms: ["cars"], antonyms: [], collocations: ["heavy traffic", "stuck in traffic", "traffic jam", "traffic light"],
    mistake: "셀 수 없는 명사: a lot of traffic (many traffics ✗). '차가 막힌다'는 The traffic is bad / heavy.",
    usage: "신호등은 traffic light, 교통 체증은 traffic jam.",
  },
  {
    id: "neighbor", word: "neighbor", ko: "이웃", ipa: "/ˈneɪbər/", pos: "noun", level: "A2",
    examples: [
      { en: "Our neighbors are very friendly.", ko: "우리 이웃은 아주 친절하다." },
      { en: "In the countryside, you know all your neighbors.", ko: "시골에서는 이웃을 다 안다." },
    ],
    synonyms: [], antonyms: [], collocations: ["next-door neighbor", "noisy neighbors", "friendly neighbors"],
    mistake: "gh는 소리가 나지 않습니다: [네이버r]. 영국식 철자는 neighbour.",
    usage: "동네는 neighborhood [네이버후드].",
  },
  {
    id: "peaceful", word: "peaceful", ko: "평화로운, 조용한", ipa: "/ˈpiːsfəl/", pos: "adjective", level: "A2",
    examples: [
      { en: "The village is quiet and peaceful.", ko: "그 마을은 조용하고 평화롭다." },
      { en: "Mornings are more peaceful than evenings here.", ko: "여기는 아침이 저녁보다 평화롭다." },
    ],
    synonyms: ["calm", "quiet"], antonyms: ["noisy", "busy"], collocations: ["peaceful place", "peaceful life", "feel peaceful"],
    mistake: "-ful로 끝나는 형용사는 more peaceful (peacefuller ✗).",
    usage: "peace(평화) + -ful(가득한). 장소나 분위기를 묘사할 때 quiet보다 긍정적인 느낌입니다.",
  },
  {
    id: "nature", word: "nature", ko: "자연", ipa: "/ˈneɪtʃər/", pos: "noun", level: "A2",
    examples: [
      { en: "I want to live closer to nature.", ko: "자연과 더 가까이 살고 싶다." },
      { en: "We went for a walk in nature.", ko: "우리는 자연 속을 산책했다." },
    ],
    synonyms: ["the natural world"], antonyms: [], collocations: ["close to nature", "nature lover", "in nature"],
    mistake: "자연 전체를 뜻할 때 the를 붙이지 않습니다: love nature (love the nature ✗).",
    usage: "발음은 [네이처r]. '성격, 본성'이라는 뜻도 있습니다: It's human nature.",
  },
  {
    id: "pollution", word: "pollution", ko: "오염", ipa: "/pəˈluːʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "Air pollution is a big problem in cities.", ko: "대기 오염은 도시의 큰 문제다." },
      { en: "There's less pollution in the countryside.", ko: "시골에는 오염이 덜하다." },
    ],
    synonyms: ["contamination"], antonyms: [], collocations: ["air pollution", "noise pollution", "reduce pollution"],
    mistake: "셀 수 없는 명사: less pollution (fewer pollutions ✗).",
    usage: "동사는 pollute(오염시키다). 미세먼지는 fine dust라고 합니다.",
  },
  {
    id: "record", word: "record", ko: "기록; 기록하다", ipa: "/ˈrekərd/ (n) /rɪˈkɔːrd/ (v)", pos: "noun / verb", level: "A2",
    examples: [
      { en: "She broke the world record.", ko: "그녀는 세계 기록을 깼다." },
      { en: "We recorded a song together.", ko: "우리는 함께 노래를 녹음했다." },
    ],
    synonyms: ["best result"], antonyms: [], collocations: ["break a record", "set a record", "world record"],
    mistake: "명사는 앞 강세 RE-cord [레커드], 동사는 뒤 강세 re-CORD [리코드]입니다.",
    usage: "'기록을 깨다'는 break a record, '기록을 세우다'는 set a record.",
  },
  {
    id: "famous", word: "famous", ko: "유명한", ipa: "/ˈfeɪməs/", pos: "adjective", level: "A2",
    examples: [
      { en: "Jeonju is famous for bibimbap.", ko: "전주는 비빔밥으로 유명하다." },
      { en: "It's the most famous building in the city.", ko: "그것은 그 도시에서 가장 유명한 건물이다." },
    ],
    synonyms: ["well-known"], antonyms: ["unknown"], collocations: ["famous for …", "world-famous", "the most famous"],
    mistake: "'~로 유명하다'는 famous for (famous with ✗, famous by ✗).",
    usage: "2음절이라 최상급은 the most famous (the famousest ✗).",
  },
  {
    id: "popular", word: "popular", ko: "인기 있는", ipa: "/ˈpɑːpjələr/", pos: "adjective", level: "A2",
    examples: [
      { en: "K-pop is popular all over the world.", ko: "케이팝은 전 세계에서 인기 있다." },
      { en: "This is our most popular dish.", ko: "이것이 저희 가게에서 가장 인기 있는 메뉴입니다." },
    ],
    synonyms: ["well-liked"], antonyms: ["unpopular"], collocations: ["popular with …", "very popular", "the most popular"],
    mistake: "'~에게 인기 있다'는 popular with + 사람 (popular to ✗).",
    usage: "강세는 앞: PO-pu-lar [파퓰러r].",
  },
  {
    id: "ancient", word: "ancient", ko: "고대의, 아주 오래된", ipa: "/ˈeɪnʃənt/", pos: "adjective", level: "A2",
    examples: [
      { en: "Gyeongju has many ancient tombs.", ko: "경주에는 고대 무덤이 많다." },
      { en: "It's one of the most ancient cities in Asia.", ko: "아시아에서 가장 오래된 도시 중 하나다." },
    ],
    synonyms: ["very old"], antonyms: ["modern"], collocations: ["ancient history", "ancient city", "ancient times"],
    mistake: "발음은 [에인션트] (앤시언트 ✗).",
    usage: "수백, 수천 년 된 것에 씁니다. 몇 년 된 물건에는 old를 씁니다.",
  },
  {
    id: "huge", word: "huge", ko: "거대한, 엄청 큰", ipa: "/hjuːdʒ/", pos: "adjective", level: "A2",
    examples: [
      { en: "The stadium is huge.", ko: "그 경기장은 엄청 크다." },
      { en: "It was a huge mistake.", ko: "그건 엄청난 실수였다." },
    ],
    synonyms: ["enormous", "massive"], antonyms: ["tiny"], collocations: ["a huge crowd", "a huge difference", "huge success"],
    mistake: "huge는 이미 '아주 큰'이라 very huge ✗. 강조는 absolutely huge.",
    usage: "최상급은 the hugest보다 the biggest / the largest를 더 많이 씁니다.",
  },
  {
    id: "tiny", word: "tiny", ko: "아주 작은", ipa: "/ˈtaɪni/", pos: "adjective", level: "A2",
    examples: [
      { en: "My first flat was tiny.", ko: "내 첫 집은 아주 작았다." },
      { en: "It's the tiniest café I've ever seen.", ko: "내가 본 카페 중 가장 작은 카페다." },
    ],
    synonyms: ["very small"], antonyms: ["huge"], collocations: ["a tiny room", "a tiny bit", "tiny details"],
    mistake: "y로 끝나서 비교급·최상급은 tinier, the tiniest.",
    usage: "a tiny bit은 '아주 조금'이라는 뜻으로 자주 씁니다.",
  },
  {
    id: "mountain", word: "mountain", ko: "산", ipa: "/ˈmaʊntən/", pos: "noun", level: "A2",
    examples: [
      { en: "Jirisan is a beautiful mountain.", ko: "지리산은 아름다운 산이다." },
      { en: "We climbed the mountain in four hours.", ko: "우리는 네 시간 만에 그 산을 올랐다." },
    ],
    synonyms: [], antonyms: ["valley"], collocations: ["climb a mountain", "mountain top", "the highest mountain"],
    mistake: "산 이름 앞에는 Mount를 쓰기도 합니다: Mount Everest (Everest Mountain ✗).",
    usage: "마지막 음절은 약하게 [마운튼]. 높이는 high로 말합니다: the highest mountain.",
  },
  {
    id: "river", word: "river", ko: "강", ipa: "/ˈrɪvər/", pos: "noun", level: "A2",
    examples: [
      { en: "The Han River runs through Seoul.", ko: "한강은 서울을 가로질러 흐른다." },
      { en: "The Nile is one of the longest rivers in the world.", ko: "나일강은 세계에서 가장 긴 강 중 하나다." },
    ],
    synonyms: ["stream"], antonyms: [], collocations: ["along the river", "cross the river", "the longest river"],
    mistake: "강 이름 앞에는 the를 씁니다: the Han River, the Nile.",
    usage: "v는 윗니로 아랫입술을 살짝 물고 냅니다: [리버r] (리붜 ✗).",
  },
  {
    id: "ocean", word: "ocean", ko: "대양, 바다", ipa: "/ˈoʊʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "The Pacific is the biggest ocean.", ko: "태평양은 가장 큰 대양이다." },
      { en: "I love swimming in the ocean.", ko: "나는 바다에서 수영하는 걸 좋아한다." },
    ],
    synonyms: ["sea"], antonyms: [], collocations: ["the Pacific Ocean", "ocean view", "deep ocean"],
    mistake: "발음은 [오우션] (오시안 ✗). 대양 이름 앞에는 the.",
    usage: "sea는 비교적 작은 바다(the East Sea), ocean은 대양입니다. 미국 영어에서는 바다 일반을 the ocean이라고도 합니다.",
  },
  {
    id: "desert", word: "desert", ko: "사막", ipa: "/ˈdezərt/", pos: "noun", level: "A2",
    examples: [
      { en: "The Sahara is the largest hot desert.", ko: "사하라는 가장 큰 더운 사막이다." },
      { en: "It almost never rains in the desert.", ko: "사막에는 비가 거의 오지 않는다." },
    ],
    synonyms: [], antonyms: [], collocations: ["in the desert", "desert island", "the Sahara Desert"],
    mistake: "dessert(디저트, s 두 개, 뒤 강세)와 철자·발음이 다릅니다: DE-sert [데저r트].",
    usage: "a desert island는 사람이 살지 않는 외딴섬을 말합니다.",
  },
  {
    id: "island", word: "island", ko: "섬", ipa: "/ˈaɪlənd/", pos: "noun", level: "A2",
    examples: [
      { en: "Jeju is the largest island in Korea.", ko: "제주는 한국에서 가장 큰 섬이다." },
      { en: "We took a boat to a small island.", ko: "우리는 배를 타고 작은 섬에 갔다." },
    ],
    synonyms: ["isle"], antonyms: [], collocations: ["on an island", "a small island", "island life"],
    mistake: "s는 소리가 나지 않습니다: [아일런드]. '섬에서'는 on the island.",
    usage: "a가 아니라 an island (모음 소리로 시작).",
  },
  {
    id: "population", word: "population", ko: "인구", ipa: "/ˌpɑːpjəˈleɪʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "Seoul has a population of about nine million.", ko: "서울의 인구는 약 9백만 명이다." },
      { en: "Which country has the largest population?", ko: "어느 나라가 인구가 가장 많을까?" },
    ],
    synonyms: ["number of people"], antonyms: [], collocations: ["a population of …", "a large / small population", "population growth"],
    mistake: "인구가 '많다'는 many가 아니라 large: a large population (many population ✗).",
    usage: "강세는 -LA-: po-pu-LA-tion [파퓰레이션].",
  },
  {
    id: "head", word: "head", ko: "머리", ipa: "/hed/", pos: "noun", level: "A2",
    examples: [
      { en: "I hit my head on the door.", ko: "문에 머리를 부딪쳤다." },
      { en: "My head hurts.", ko: "머리가 아파." },
    ],
    synonyms: [], antonyms: [], collocations: ["shake your head", "nod your head", "hit your head"],
    mistake: "머리카락은 hair입니다. '머리를 자르다'는 get a haircut (cut my head ✗).",
    usage: "'우두머리, 책임자'라는 뜻도 있습니다: the head of the team.",
  },
  {
    id: "back", word: "back", ko: "등, 허리", ipa: "/bæk/", pos: "noun", level: "A2",
    examples: [
      { en: "I have a pain in my lower back.", ko: "허리 아래쪽이 아프다." },
      { en: "Sitting all day is bad for your back.", ko: "하루 종일 앉아 있는 건 허리에 나쁘다." },
    ],
    synonyms: [], antonyms: [], collocations: ["back pain", "lower back", "hurt my back"],
    mistake: "한국어 '허리 아파'는 대부분 My back hurts입니다. waist는 옷 치수의 허리둘레입니다.",
    usage: "부사로는 '뒤로, 돌아와': come back.",
  },
  {
    id: "stomach", word: "stomach", ko: "배, 위", ipa: "/ˈstʌmək/", pos: "noun", level: "A2",
    examples: [
      { en: "I have a stomach ache.", ko: "배가 아파." },
      { en: "Don't take this on an empty stomach.", ko: "빈속에 먹지 마세요." },
    ],
    synonyms: ["tummy (informal)"], antonyms: [], collocations: ["stomach ache", "empty stomach", "upset stomach"],
    mistake: "발음은 [스터먹] (스토마치 ✗). ch가 /k/ 소리입니다.",
    usage: "아이들에게는 tummy라고도 합니다.",
  },
  {
    id: "throat", word: "throat", ko: "목구멍, 목", ipa: "/θroʊt/", pos: "noun", level: "A2",
    examples: [
      { en: "I have a sore throat.", ko: "목이 아파." },
      { en: "Drink warm water for your throat.", ko: "목에 좋게 따뜻한 물을 마셔." },
    ],
    synonyms: [], antonyms: [], collocations: ["sore throat", "clear your throat", "dry throat"],
    mistake: "목 바깥쪽(목덜미)은 neck, 목 안쪽(목구멍)은 throat입니다.",
    usage: "th는 혀를 이 사이에 두는 /θ/입니다: [θ로우트].",
  },
  {
    id: "shoulder", word: "shoulder", ko: "어깨", ipa: "/ˈʃoʊldər/", pos: "noun", level: "A2",
    examples: [
      { en: "My shoulders are stiff from the computer.", ko: "컴퓨터 때문에 어깨가 뻐근하다." },
      { en: "She put her bag on her shoulder.", ko: "그녀는 가방을 어깨에 멨다." },
    ],
    synonyms: [], antonyms: [], collocations: ["stiff shoulders", "shoulder bag", "shrug your shoulders"],
    mistake: "'어깨가 뭉쳤다'는 My shoulders are stiff / tight.",
    usage: "should와 철자가 비슷하지만 l이 소리 납니다: [쇼울더r].",
  },
  {
    id: "knee", word: "knee", ko: "무릎", ipa: "/niː/", pos: "noun", level: "A2",
    examples: [
      { en: "I hurt my knee playing soccer.", ko: "축구하다가 무릎을 다쳤다." },
      { en: "Bend your knees when you lift something heavy.", ko: "무거운 걸 들 때는 무릎을 굽히세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["bend your knees", "knee injury", "on your knees"],
    mistake: "k는 소리 나지 않습니다: [니] (크니 ✗).",
    usage: "복수는 knees [니즈].",
  },
  {
    id: "headache", word: "headache", ko: "두통", ipa: "/ˈhedeɪk/", pos: "noun", level: "A2",
    examples: [
      { en: "I have a terrible headache.", ko: "머리가 너무 아파." },
      { en: "Screens give me headaches.", ko: "화면을 보면 두통이 생긴다." },
    ],
    synonyms: [], antonyms: [], collocations: ["have a headache", "a bad headache", "get headaches"],
    mistake: "'두통이 있다'는 have a headache (a를 빼지 마세요).",
    usage: "-ache는 [에이크]: stomach ache, toothache, backache.",
  },
  {
    id: "fever", word: "fever", ko: "열", ipa: "/ˈfiːvər/", pos: "noun", level: "A2",
    examples: [
      { en: "She has a high fever.", ko: "그녀는 열이 높다." },
      { en: "My fever went down this morning.", ko: "오늘 아침에 열이 내렸다." },
    ],
    synonyms: ["temperature"], antonyms: [], collocations: ["have a fever", "high fever", "the fever goes down"],
    mistake: "'열이 있다'는 have a fever 또는 have a temperature (I'm fever ✗).",
    usage: "f는 윗니를 아랫입술에 대고: [피버r] (휘버 ✗).",
  },
  {
    id: "cough", word: "cough", ko: "기침; 기침하다", ipa: "/kɔːf/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "I've had a cough for a week.", ko: "일주일째 기침이 나." },
      { en: "He coughed all night.", ko: "그는 밤새 기침했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["have a cough", "a dry cough", "cough medicine"],
    mistake: "gh가 /f/ 소리입니다: [코프].",
    usage: "콧물은 a runny nose, 재채기는 sneeze.",
  },
  {
    id: "sore", word: "sore", ko: "아픈, 쑤시는", ipa: "/sɔːr/", pos: "adjective", level: "A2",
    examples: [
      { en: "My legs are sore after the hike.", ko: "등산 후에 다리가 쑤신다." },
      { en: "I have a sore throat.", ko: "목이 아파." },
    ],
    synonyms: ["painful", "aching"], antonyms: [], collocations: ["sore throat", "sore eyes", "sore muscles"],
    mistake: "sore는 형용사입니다: My throat is sore. (My throat sores ✗)",
    usage: "근육통처럼 욱신거리는 아픔에 씁니다.",
  },
  {
    id: "medicine", word: "medicine", ko: "약", ipa: "/ˈmedəsən/", pos: "noun", level: "A2",
    examples: [
      { en: "Take this medicine three times a day.", ko: "이 약을 하루 세 번 드세요." },
      { en: "Did you take your medicine?", ko: "약 먹었어?" },
    ],
    synonyms: ["medication", "pills"], antonyms: [], collocations: ["take medicine", "cold medicine", "medicine for …"],
    mistake: "약은 '먹다(eat)'가 아니라 take: take medicine (eat medicine ✗).",
    usage: "알약 하나는 a pill / a tablet.",
  },
  {
    id: "hurt", word: "hurt", ko: "아프다; 다치게 하다", ipa: "/hɜːrt/", pos: "verb", level: "A2",
    examples: [
      { en: "My knee hurts.", ko: "무릎이 아파." },
      { en: "I hurt my back yesterday.", ko: "어제 허리를 다쳤다." },
    ],
    synonyms: ["ache", "injure"], antonyms: [], collocations: ["it hurts", "hurt my …", "get hurt"],
    mistake: "과거형도 hurt입니다 (hurted ✗). 아픈 부위가 주어면 3인칭 -s: My head hurts.",
    usage: "'Where does it hurt?'는 병원에서 가장 먼저 듣는 질문입니다.",
  },
  {
    id: "rule", word: "rule", ko: "규칙", ipa: "/ruːl/", pos: "noun", level: "A2",
    examples: [
      { en: "You have to follow the rules.", ko: "규칙을 따라야 한다." },
      { en: "It's against the rules to run by the pool.", ko: "수영장 옆에서 뛰는 것은 규칙 위반이다." },
    ],
    synonyms: ["regulation"], antonyms: [], collocations: ["follow / obey the rules", "break a rule", "against the rules"],
    mistake: "규칙을 '지키다'는 follow (keep the rule도 가능하지만 follow가 더 흔함), '어기다'는 break.",
    usage: "r로 시작합니다: [루울] (lule ✗).",
  },
  {
    id: "sign", word: "sign", ko: "표지판; 서명하다", ipa: "/saɪn/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "The sign says 'No parking'.", ko: "표지판에 '주차 금지'라고 쓰여 있다." },
      { en: "Please sign here.", ko: "여기에 서명해 주세요." },
    ],
    synonyms: ["notice"], antonyms: [], collocations: ["a road sign", "the sign says …", "sign a form"],
    mistake: "g는 소리 나지 않습니다: [사인]. 연예인의 '사인'은 autograph입니다.",
    usage: "표지판 내용을 말할 때 The sign says …를 씁니다.",
  },
  {
    id: "allowed", word: "allowed", ko: "허용된", ipa: "/əˈlaʊd/", pos: "adjective", level: "A2",
    examples: [
      { en: "Dogs are not allowed in the shop.", ko: "가게에 개는 출입할 수 없다." },
      { en: "Are we allowed to take photos?", ko: "사진 찍어도 되나요?" },
    ],
    synonyms: ["permitted"], antonyms: ["forbidden", "banned"], collocations: ["be allowed to + 동사", "not allowed", "allowed in"],
    mistake: "be allowed to + 동사원형: We're allowed to leave early (We allowed to ✗).",
    usage: "발음은 [얼라우드], aloud(소리 내어)와 같은 발음입니다.",
  },
  {
    id: "fine-penalty", word: "fine", ko: "벌금; 벌금을 물리다", ipa: "/faɪn/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "I got a parking fine.", ko: "주차 위반 벌금을 받았다." },
      { en: "You'll be fined if you litter.", ko: "쓰레기를 버리면 벌금을 물게 됩니다." },
    ],
    synonyms: ["penalty"], antonyms: [], collocations: ["get a fine", "pay a fine", "a parking fine"],
    mistake: "I'm fine(괜찮아)의 fine과 철자가 같지만 뜻이 다릅니다. 문맥으로 구별하세요.",
    usage: "'벌금을 물다'는 get / pay a fine.",
  },
  {
    id: "smoke", word: "smoke", ko: "담배를 피우다; 연기", ipa: "/smoʊk/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "You mustn't smoke in the building.", ko: "건물 안에서 담배를 피우면 안 된다." },
      { en: "There's smoke coming from the kitchen!", ko: "부엌에서 연기가 나!" },
    ],
    synonyms: [], antonyms: [], collocations: ["no smoking", "smoke-free", "give up smoking"],
    mistake: "표지판은 No smoking (No smoke ✗).",
    usage: "담배를 끊다는 quit / give up smoking.",
  },
  {
    id: "parking", word: "parking", ko: "주차", ipa: "/ˈpɑːrkɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "There's no parking on this street.", ko: "이 길에는 주차할 수 없다." },
      { en: "Is there free parking?", ko: "무료 주차가 되나요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["parking lot", "free parking", "no parking", "parking space"],
    mistake: "주차장은 a parking lot (미국) / a car park (영국). 'parking'만으로 주차장을 뜻하지 않습니다.",
    usage: "동사 park: Where can I park?",
  },
  {
    id: "uniform", word: "uniform", ko: "유니폼, 교복", ipa: "/ˈjuːnɪfɔːrm/", pos: "noun", level: "A2",
    examples: [
      { en: "Students have to wear a school uniform.", ko: "학생들은 교복을 입어야 한다." },
      { en: "The staff uniform is blue.", ko: "직원 유니폼은 파란색이다." },
    ],
    synonyms: [], antonyms: [], collocations: ["wear a uniform", "school uniform", "in uniform"],
    mistake: "u가 /juː/ 소리라서 a uniform (an uniform ✗).",
    usage: "강세는 앞: U-ni-form [유니폼].",
  },
  {
    id: "deadline", word: "deadline", ko: "마감", ipa: "/ˈdedlaɪn/", pos: "noun", level: "A2",
    examples: [
      { en: "The deadline is Friday at noon.", ko: "마감은 금요일 정오다." },
      { en: "I have to meet the deadline.", ko: "마감을 지켜야 한다." },
    ],
    synonyms: ["due date"], antonyms: [], collocations: ["meet a deadline", "miss a deadline", "a tight deadline"],
    mistake: "마감을 '지키다'는 meet, '놓치다'는 miss (keep the deadline보다 meet이 자연스러움).",
    usage: "과제는 due를 써서 The essay is due on Monday.라고도 합니다.",
  },
  {
    id: "on-time", word: "on time", ko: "제시간에", ipa: "/ɑːn ˈtaɪm/", pos: "phrase", level: "A2",
    examples: [
      { en: "You have to be on time for work.", ko: "직장에 제시간에 와야 한다." },
      { en: "The train left on time.", ko: "기차가 정시에 출발했다." },
    ],
    synonyms: ["punctual"], antonyms: ["late"], collocations: ["be on time", "arrive on time", "right on time"],
    mistake: "on time(정각에)과 in time(늦지 않게, 여유 있게)은 조금 다릅니다.",
    usage: "I made it just in time!(간신히 늦지 않았다)",
  },
  {
    id: "attend", word: "attend", ko: "참석하다, 다니다", ipa: "/əˈtend/", pos: "verb", level: "A2",
    examples: [
      { en: "All staff must attend the meeting.", ko: "전 직원은 회의에 참석해야 한다." },
      { en: "She attends a language school.", ko: "그녀는 어학원에 다닌다." },
    ],
    synonyms: ["go to", "be present at"], antonyms: ["miss"], collocations: ["attend a meeting", "attend classes", "attend school"],
    mistake: "attend 뒤에 to를 쓰지 않습니다: attend the meeting (attend to the meeting ✗).",
    usage: "go to보다 격식 있는 표현입니다.",
  },
  {
    id: "permission", word: "permission", ko: "허락, 허가", ipa: "/pərˈmɪʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "You need permission to leave early.", ko: "일찍 나가려면 허락이 필요하다." },
      { en: "Did you ask for permission?", ko: "허락을 받았어?" },
    ],
    synonyms: ["approval"], antonyms: [], collocations: ["ask for permission", "get permission", "without permission"],
    mistake: "셀 수 없는 명사: get permission (get a permission ✗).",
    usage: "동사는 permit, 일상에서는 allow를 더 자주 씁니다.",
  },
  {
    id: "absent", word: "absent", ko: "결석한, 결근한", ipa: "/ˈæbsənt/", pos: "adjective", level: "A2",
    examples: [
      { en: "He was absent from school yesterday.", ko: "그는 어제 학교에 결석했다." },
      { en: "If you are absent, you have to call the office.", ko: "결근하면 사무실에 전화해야 한다." },
    ],
    synonyms: ["away", "off"], antonyms: ["present"], collocations: ["absent from …", "be absent", "absent without permission"],
    mistake: "~에 결석하다는 absent from (absent in ✗).",
    usage: "명사는 absence: an absence of three days.",
  },
  {
    id: "turn", word: "turn", ko: "돌다, 방향을 바꾸다", ipa: "/tɜːrn/", pos: "verb", level: "A2",
    examples: [
      { en: "Turn left at the corner.", ko: "모퉁이에서 왼쪽으로 도세요." },
      { en: "Take the second turn on the right.", ko: "오른쪽 두 번째 길로 들어가세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["turn left / right", "turn around", "the next turn"],
    mistake: "'왼쪽으로 돌다'는 turn left (turn to left ✗, turn the left ✗).",
    usage: "명사로 '차례'도 됩니다: It's your turn.",
  },
  {
    id: "straight", word: "straight", ko: "곧장, 똑바로", ipa: "/streɪt/", pos: "adverb / adjective", level: "A2",
    examples: [
      { en: "Go straight on for two blocks.", ko: "두 블록 직진하세요." },
      { en: "She has straight hair.", ko: "그녀는 생머리다." },
    ],
    synonyms: ["directly"], antonyms: ["curly (hair)"], collocations: ["go straight (on / ahead)", "straight away", "straight hair"],
    mistake: "gh는 소리 나지 않습니다: [스트레잇]. street(거리)와 헷갈리지 마세요.",
    usage: "straight away = 곧바로, 즉시.",
  },
  {
    id: "corner", word: "corner", ko: "모퉁이, 구석", ipa: "/ˈkɔːrnər/", pos: "noun", level: "A2",
    examples: [
      { en: "The bakery is on the corner.", ko: "빵집은 모퉁이에 있다." },
      { en: "Put the lamp in the corner.", ko: "램프를 구석에 두세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["on the corner (길)", "in the corner (방)", "around the corner"],
    mistake: "길모퉁이는 on the corner, 방 구석은 in the corner.",
    usage: "around the corner = 아주 가까운 곳에.",
  },
  {
    id: "traffic-lights", word: "traffic lights", ko: "신호등", ipa: "/ˈtræfɪk laɪts/", pos: "noun", level: "A2",
    examples: [
      { en: "Turn right at the traffic lights.", ko: "신호등에서 오른쪽으로 도세요." },
      { en: "Wait until the lights turn green.", ko: "신호가 초록색으로 바뀔 때까지 기다리세요." },
    ],
    synonyms: ["the lights", "traffic signal"], antonyms: [], collocations: ["at the (traffic) lights", "the lights are red", "stop at the lights"],
    mistake: "보통 복수 lights로 씁니다: at the lights.",
    usage: "줄여서 the lights라고 많이 말합니다.",
  },
  {
    id: "cross", word: "cross", ko: "건너다", ipa: "/krɔːs/", pos: "verb", level: "A2",
    examples: [
      { en: "Cross the road at the crosswalk.", ko: "횡단보도에서 길을 건너세요." },
      { en: "We crossed the bridge on foot.", ko: "우리는 걸어서 다리를 건넜다." },
    ],
    synonyms: ["go across"], antonyms: [], collocations: ["cross the road / street", "cross a bridge", "crosswalk"],
    mistake: "cross는 바로 목적어를 받습니다: cross the road (cross over the road도 가능).",
    usage: "횡단보도는 crosswalk(미국) / zebra crossing(영국).",
  },
  {
    id: "along", word: "along", ko: "~을 따라", ipa: "/əˈlɔːŋ/", pos: "preposition", level: "A2",
    examples: [
      { en: "Walk along the river for five minutes.", ko: "강을 따라 5분 걸으세요." },
      { en: "There are shops all along this street.", ko: "이 길을 따라 가게가 쭉 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["walk along", "go along this road", "all along"],
    mistake: "along(따라서)과 across(가로질러)를 구별하세요.",
    usage: "강세는 뒤: a-LONG [얼롱].",
  },
  {
    id: "airport", word: "airport", ko: "공항", ipa: "/ˈerpɔːrt/", pos: "noun", level: "A2",
    examples: [
      { en: "How do I get to the airport?", ko: "공항에 어떻게 가나요?" },
      { en: "We arrived at the airport two hours early.", ko: "우리는 공항에 두 시간 일찍 도착했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["at the airport", "airport bus", "airport security"],
    mistake: "공항에 도착하다는 arrive at the airport (arrive to ✗).",
    usage: "강세는 앞: AIR-port.",
  },
  {
    id: "passport", word: "passport", ko: "여권", ipa: "/ˈpæspɔːrt/", pos: "noun", level: "A2",
    examples: [
      { en: "Don't forget your passport!", ko: "여권 잊지 마!" },
      { en: "Can I see your passport, please?", ko: "여권 좀 보여 주시겠어요?" },
    ],
    synonyms: [], antonyms: [], collocations: ["show your passport", "passport control", "renew a passport"],
    mistake: "여권을 '보여 주다'는 show (give도 가능하지만 show가 일반적).",
    usage: "출입국 심사는 passport control / immigration.",
  },
  {
    id: "boarding-pass", word: "boarding pass", ko: "탑승권", ipa: "/ˈbɔːrdɪŋ pæs/", pos: "noun", level: "A2",
    examples: [
      { en: "Please have your boarding pass ready.", ko: "탑승권을 준비해 주세요." },
      { en: "I printed my boarding pass at home.", ko: "탑승권을 집에서 출력했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["show your boarding pass", "mobile boarding pass", "print a boarding pass"],
    mistake: "탑승 = boarding, 비행기 표 = ticket. 게이트에서는 boarding pass를 보여 줍니다.",
    usage: "board = (비행기·배에) 타다: We're now boarding.",
  },
  {
    id: "gate", word: "gate", ko: "탑승구, 문", ipa: "/ɡeɪt/", pos: "noun", level: "A2",
    examples: [
      { en: "Our flight leaves from Gate 12.", ko: "우리 비행기는 12번 게이트에서 출발한다." },
      { en: "The gate closes 20 minutes before departure.", ko: "탑승구는 출발 20분 전에 닫힌다." },
    ],
    synonyms: [], antonyms: [], collocations: ["Gate 12", "go to the gate", "the gate closes"],
    mistake: "번호 앞에서는 대문자 + 숫자: Gate 12 (the 12 gate ✗).",
    usage: "정원 대문도 gate입니다.",
  },
  {
    id: "luggage", word: "luggage", ko: "짐, 수하물", ipa: "/ˈlʌɡɪdʒ/", pos: "noun", level: "A2",
    examples: [
      { en: "How much luggage do you have?", ko: "짐이 얼마나 있으세요?" },
      { en: "I lost one piece of luggage.", ko: "짐 하나를 잃어버렸다." },
    ],
    synonyms: ["baggage", "bags"], antonyms: [], collocations: ["check in luggage", "hand luggage", "a piece of luggage"],
    mistake: "셀 수 없는 명사: two pieces of luggage / two bags (two luggages ✗).",
    usage: "기내 반입 짐은 hand luggage / carry-on.",
  },
  {
    id: "delay", word: "delay", ko: "지연; 지연시키다", ipa: "/dɪˈleɪ/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "Our flight was delayed by two hours.", ko: "비행기가 두 시간 지연됐다." },
      { en: "Sorry for the delay.", ko: "늦어져서 죄송합니다." },
    ],
    synonyms: ["hold-up"], antonyms: [], collocations: ["be delayed", "a long delay", "without delay"],
    mistake: "비행기가 '지연되다'는 수동태 be delayed (The flight delayed ✗).",
    usage: "취소는 be cancelled.",
  },
  {
    id: "accident", word: "accident", ko: "사고; 우연", ipa: "/ˈæksɪdənt/", pos: "noun", level: "A2",
    examples: [
      { en: "There was a car accident on the bridge.", ko: "다리 위에서 교통사고가 났다." },
      { en: "Sorry, I broke it by accident.", ko: "미안, 실수로 깨뜨렸어." },
    ],
    synonyms: ["crash (차량)"], antonyms: ["on purpose (고의로)"], collocations: ["a car accident", "have an accident", "by accident"],
    mistake: "'사고가 나다'는 have an accident / There was an accident (An accident occurred도 되지만 딱딱합니다).",
    usage: "by accident = 우연히, 실수로. 반대는 on purpose.",
  },
  {
    id: "crash", word: "crash", ko: "충돌(하다), 추락(하다)", ipa: "/kræʃ/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "A bus crashed into a tree.", ko: "버스가 나무에 들이받았다." },
      { en: "My computer crashed again.", ko: "컴퓨터가 또 멈췄다." },
    ],
    synonyms: ["hit", "collide"], antonyms: [], collocations: ["crash into …", "a plane crash", "the computer crashed"],
    mistake: "'~에 부딪히다'는 crash into (crash to ✗).",
    usage: "컴퓨터·앱이 갑자기 멈출 때도 crash를 씁니다.",
  },
  {
    id: "slip", word: "slip", ko: "미끄러지다", ipa: "/slɪp/", pos: "verb", level: "A2",
    examples: [
      { en: "I slipped on the ice and fell.", ko: "얼음 위에서 미끄러져 넘어졌다." },
      { en: "Be careful, don't slip!", ko: "조심해, 미끄러지지 마!" },
    ],
    synonyms: ["slide"], antonyms: [], collocations: ["slip on the ice", "slip and fall", "a slippery floor"],
    mistake: "과거형은 p를 두 번 씁니다: slipped (sliped ✗).",
    usage: "형용사 slippery = 미끄러운: The floor is slippery.",
  },
  {
    id: "drop", word: "drop", ko: "떨어뜨리다; 떨어지다", ipa: "/drɑːp/", pos: "verb", level: "A2",
    examples: [
      { en: "I dropped my phone and the screen broke.", ko: "휴대폰을 떨어뜨려서 화면이 깨졌다." },
      { en: "The temperature dropped to minus ten.", ko: "기온이 영하 10도로 떨어졌다." },
    ],
    synonyms: ["let fall"], antonyms: ["pick up"], collocations: ["drop something", "drop by (잠깐 들르다)", "a drop of water"],
    mistake: "과거형은 dropped (droped ✗).",
    usage: "drop은 손에서 놓쳐 떨어뜨리는 것, fall은 사람이나 물건이 스스로 떨어지는 것입니다.",
  },
  {
    id: "injured", word: "injured", ko: "다친, 부상을 입은", ipa: "/ˈɪndʒərd/", pos: "adjective", level: "A2",
    examples: [
      { en: "Two people were injured in the accident.", ko: "그 사고로 두 사람이 다쳤다." },
      { en: "He's injured, so he can't play today.", ko: "그는 부상 때문에 오늘 경기에 못 나온다." },
    ],
    synonyms: ["hurt", "wounded (무기로)"], antonyms: ["unhurt", "safe"], collocations: ["badly injured", "be injured in …", "an injured leg"],
    mistake: "사고로 다친 것은 be injured (I injured ✗ → I was injured).",
    usage: "명사 injury = 부상: a serious injury.",
  },
  {
    id: "suddenly", word: "suddenly", ko: "갑자기", ipa: "/ˈsʌdənli/", pos: "adverb", level: "A2",
    examples: [
      { en: "Suddenly, the lights went out.", ko: "갑자기 불이 나갔다." },
      { en: "It suddenly started to rain.", ko: "갑자기 비가 오기 시작했다." },
    ],
    synonyms: ["all of a sudden"], antonyms: ["slowly", "gradually"], collocations: ["suddenly stop", "Suddenly, …", "all of a sudden"],
    mistake: "형용사 sudden(갑작스러운)과 구별하세요: a sudden noise / It suddenly stopped.",
    usage: "이야기에서 배경(과거진행형) 다음 사건을 시작할 때 자주 씁니다.",
  },
  {
    id: "emergency", word: "emergency", ko: "비상, 응급 상황", ipa: "/ɪˈmɜːrdʒənsi/", pos: "noun", level: "A2",
    examples: [
      { en: "In an emergency, call 119.", ko: "비상시에는 119에 전화하세요." },
      { en: "Use the emergency exit.", ko: "비상구를 이용하세요." },
    ],
    synonyms: ["crisis"], antonyms: [], collocations: ["in an emergency", "emergency exit", "emergency room (ER)"],
    mistake: "강세는 둘째 음절: e-MER-gen-cy.",
    usage: "미국의 긴급 번호는 911, 영국은 999, 한국은 119(화재·구급)와 112(경찰)입니다.",
  },
  {
    id: "ambulance", word: "ambulance", ko: "구급차", ipa: "/ˈæmbjələns/", pos: "noun", level: "A2",
    examples: [
      { en: "Call an ambulance! He's hurt.", ko: "구급차 불러! 그가 다쳤어." },
      { en: "The ambulance arrived in five minutes.", ko: "구급차가 5분 만에 도착했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["call an ambulance", "by ambulance", "ambulance driver"],
    mistake: "강세는 첫 음절: AM-bu-lance. [앰뷸런스].",
    usage: "'구급차로 이송되다'는 be taken to hospital by ambulance.",
  },
  {
    id: "fire", word: "fire", ko: "불, 화재", ipa: "/ˈfaɪər/", pos: "noun", level: "A2",
    examples: [
      { en: "There was a fire in the kitchen.", ko: "부엌에서 불이 났다." },
      { en: "The fire started at midnight.", ko: "화재는 자정에 시작됐다." },
    ],
    synonyms: ["flames"], antonyms: [], collocations: ["a fire breaks out", "fire alarm", "fire station", "Fire!"],
    mistake: "'불이 났다'는 There was a fire (Fire happened ✗).",
    usage: "소방관은 firefighter, 화재경보기는 fire alarm.",
  },
  {
    id: "police", word: "police", ko: "경찰", ipa: "/pəˈliːs/", pos: "noun", level: "A2",
    examples: [
      { en: "The police are asking witnesses to call them.", ko: "경찰이 목격자들에게 연락을 요청하고 있다." },
      { en: "We called the police.", ko: "우리는 경찰에 신고했다." },
    ],
    synonyms: [], antonyms: [], collocations: ["call the police", "police officer", "police station"],
    mistake: "police는 항상 복수 취급: The police are … (The police is ✗). 한 명은 a police officer.",
    usage: "강세는 둘째 음절: po-LICE.",
  },
  {
    id: "witness", word: "witness", ko: "목격자; 목격하다", ipa: "/ˈwɪtnəs/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "Were there any witnesses?", ko: "목격자가 있었나요?" },
      { en: "She witnessed the accident from her window.", ko: "그녀는 창문으로 사고를 목격했다." },
    ],
    synonyms: ["observer"], antonyms: [], collocations: ["a witness to …", "witness an accident", "witness statement"],
    mistake: "복수는 witnesses (-es).",
    usage: "목격자 진술에서는 과거진행형을 많이 씁니다: I was standing at the bus stop when …",
  },
  {
    id: "rescue", word: "rescue", ko: "구조하다; 구조", ipa: "/ˈreskjuː/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "Firefighters rescued a cat from the roof.", ko: "소방관들이 지붕에서 고양이를 구조했다." },
      { en: "The rescue took three hours.", ko: "구조는 세 시간이 걸렸다." },
    ],
    synonyms: ["save"], antonyms: [], collocations: ["rescue someone from …", "a rescue team", "come to the rescue"],
    mistake: "'~에서 구하다'는 rescue A from B.",
    usage: "save보다 위험한 상황에서 구해 내는 느낌이 강합니다.",
  },
  {
    id: "nurse", word: "nurse", ko: "간호사", ipa: "/nɜːrs/", pos: "noun", level: "A2",
    examples: [
      { en: "My sister is a nurse at a children's hospital.", ko: "언니는 어린이 병원 간호사다." },
      { en: "The nurse checked my temperature.", ko: "간호사가 내 체온을 쟀다." },
    ],
    synonyms: [], antonyms: [], collocations: ["work as a nurse", "a night-shift nurse", "head nurse"],
    mistake: "직업 앞에는 a / an을 씁니다: She is a nurse (She is nurse ✗).",
    usage: "nurse는 남녀 모두에게 씁니다(male nurse라고 굳이 하지 않아도 됩니다).",
  },
  {
    id: "lawyer", word: "lawyer", ko: "변호사", ipa: "/ˈlɔɪər/", pos: "noun", level: "A2",
    examples: [
      { en: "She wants to become a lawyer.", ko: "그녀는 변호사가 되고 싶어 한다." },
      { en: "You should talk to a lawyer first.", ko: "먼저 변호사와 상담해 보세요." },
    ],
    synonyms: ["attorney (미국)"], antonyms: [], collocations: ["a lawyer for …", "hire a lawyer", "law firm"],
    mistake: "발음은 [로이어]: LAW-yer, 첫 음절 강세.",
    usage: "law(법) + -yer. 법률 사무소는 law firm.",
  },
  {
    id: "chef", word: "chef", ko: "요리사, 셰프", ipa: "/ʃef/", pos: "noun", level: "A2",
    examples: [
      { en: "He's a chef at an Italian restaurant.", ko: "그는 이탈리아 식당의 요리사다." },
      { en: "The chef recommends the fish today.", ko: "오늘은 셰프가 생선 요리를 추천합니다." },
    ],
    synonyms: ["cook"], antonyms: [], collocations: ["head chef", "a famous chef", "chef's special"],
    mistake: "ch를 /ʃ/로 발음합니다: [셰프] (첫소리 [체]가 아님).",
    usage: "cook은 요리하는 사람 일반, chef는 식당 주방의 전문 요리사입니다.",
  },
  {
    id: "accountant", word: "accountant", ko: "회계사", ipa: "/əˈkaʊntənt/", pos: "noun", level: "A2",
    examples: [
      { en: "I'm an accountant at a small company.", ko: "저는 작은 회사의 회계사예요." },
      { en: "Our accountant checks the numbers every month.", ko: "회계사가 매달 숫자를 확인한다." },
    ],
    synonyms: [], antonyms: [], collocations: ["work as an accountant", "an accounting firm", "the accounts department"],
    mistake: "모음으로 시작하므로 an accountant. 강세는 ac-COUNT-ant.",
    usage: "account = 계좌, 장부. accounting = 회계(학).",
  },
  {
    id: "factory", word: "factory", ko: "공장", ipa: "/ˈfæktəri/", pos: "noun", level: "A2",
    examples: [
      { en: "My uncle works in a car factory.", ko: "삼촌은 자동차 공장에서 일한다." },
      { en: "The factory makes phone parts.", ko: "그 공장은 휴대폰 부품을 만든다." },
    ],
    synonyms: ["plant"], antonyms: [], collocations: ["work in a factory", "factory worker", "a car factory"],
    mistake: "'공장에서 일하다'는 work in / at a factory (work on a factory ✗).",
    usage: "복수형은 factories.",
  },
  {
    id: "office", word: "office", ko: "사무실", ipa: "/ˈɔːfɪs/", pos: "noun", level: "A2",
    examples: [
      { en: "I work in an office in Gangnam.", ko: "나는 강남의 사무실에서 일한다." },
      { en: "She's not in the office today.", ko: "그녀는 오늘 사무실에 없어요." },
    ],
    synonyms: ["workplace"], antonyms: [], collocations: ["office worker", "in the office", "head office", "office hours"],
    mistake: "'회사원'은 office worker (salaryman은 영어에서 거의 쓰지 않습니다).",
    usage: "I'm out of the office = 지금 자리에 없어요(부재중).",
  },
  {
    id: "colleague", word: "colleague", ko: "(직장) 동료", ipa: "/ˈkɑːliːɡ/", pos: "noun", level: "A2",
    examples: [
      { en: "I had lunch with my colleagues.", ko: "동료들과 점심을 먹었다." },
      { en: "She's a colleague from my old job.", ko: "그녀는 예전 직장 동료다." },
    ],
    synonyms: ["co-worker"], antonyms: [], collocations: ["a close colleague", "work colleague", "colleagues at work"],
    mistake: "발음은 [칼리그]: COL-league, 첫 음절 강세. 끝의 ue는 소리 나지 않습니다.",
    usage: "co-worker는 조금 더 구어적인 같은 뜻입니다.",
  },
  {
    id: "manager", word: "manager", ko: "관리자, 매니저, 팀장", ipa: "/ˈmænɪdʒər/", pos: "noun", level: "A2",
    examples: [
      { en: "I need to ask my manager first.", ko: "먼저 팀장님께 여쭤봐야 해요." },
      { en: "She became a manager last year.", ko: "그녀는 작년에 관리자가 됐다." },
    ],
    synonyms: ["boss (구어)", "supervisor"], antonyms: ["employee", "staff"], collocations: ["sales manager", "project manager", "my line manager"],
    mistake: "강세는 첫 음절: MAN-a-ger [매니저] (마지막 음절에 강세 ✗).",
    usage: "boss는 구어, manager는 직함으로 씁니다.",
  },
  {
    id: "meeting", word: "meeting", ko: "회의, 만남", ipa: "/ˈmiːtɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "I have a meeting at 2 p.m.", ko: "오후 2시에 회의가 있어요." },
      { en: "Sorry, she's in a meeting right now.", ko: "죄송하지만 지금 회의 중이세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["have a meeting", "be in a meeting", "a team meeting", "cancel a meeting"],
    mistake: "'회의를 열다'는 have / hold a meeting (open a meeting ✗).",
    usage: "be in a meeting = 회의 중이다.",
  },
  {
    id: "salary", word: "salary", ko: "월급, 연봉", ipa: "/ˈsæləri/", pos: "noun", level: "A2",
    examples: [
      { en: "The salary is good, but the hours are long.", ko: "월급은 좋지만 근무 시간이 길다." },
      { en: "I get my salary on the 25th.", ko: "월급은 25일에 받아요." },
    ],
    synonyms: ["pay", "wage (시급·주급)"], antonyms: [], collocations: ["a high / low salary", "get a salary", "annual salary"],
    mistake: "'월급이 많다'는 a high salary (a big salary도 가능, many salary ✗).",
    usage: "salary는 정기적인 월급·연봉, wage는 시간이나 주 단위 임금입니다.",
  },
  {
    id: "overtime", word: "overtime", ko: "초과 근무, 야근", ipa: "/ˈoʊvərtaɪm/", pos: "noun / adverb", level: "A2",
    examples: [
      { en: "I worked overtime three days this week.", ko: "이번 주에 사흘 야근했다." },
      { en: "Do you get paid for overtime?", ko: "초과 근무 수당 받아요?" },
    ],
    synonyms: ["extra hours"], antonyms: [], collocations: ["work overtime", "do overtime", "overtime pay"],
    mistake: "'야근하다'는 work overtime / work late (do night work ✗).",
    usage: "work late도 같은 뜻으로 구어에서 아주 자주 씁니다.",
  },
  {
    id: "customer", word: "customer", ko: "고객, 손님", ipa: "/ˈkʌstəmər/", pos: "noun", level: "A2",
    examples: [
      { en: "I answer customer emails all day.", ko: "나는 하루 종일 고객 이메일에 답한다." },
      { en: "The customer wants a refund.", ko: "그 손님이 환불을 원해요." },
    ],
    synonyms: ["client (전문 서비스)"], antonyms: [], collocations: ["customer service", "a regular customer", "serve customers"],
    mistake: "가게·식당 손님은 customer, 집에 온 손님은 guest입니다.",
    usage: "변호사·회계사 같은 전문 서비스의 고객은 client라고 합니다.",
  },
  {
    id: "bottle", word: "bottle", ko: "병", ipa: "/ˈbɑːtəl/", pos: "noun", level: "A2",
    examples: [
      { en: "Can you buy two bottles of water?", ko: "물 두 병 사 올래?" },
      { en: "Recycle the plastic bottles, please.", ko: "플라스틱 병은 분리수거해 주세요." },
    ],
    synonyms: [], antonyms: [], collocations: ["a bottle of water / wine", "plastic bottle", "bottle opener"],
    mistake: "'물 두 병'은 two bottles of water (two waters도 구어에서 쓰지만 bottles of가 정확).",
    usage: "미국 발음은 t가 부드러워져 [바를]처럼 들립니다.",
  },
  {
    id: "jar", word: "jar", ko: "(유리) 병, 단지", ipa: "/dʒɑːr/", pos: "noun", level: "A2",
    examples: [
      { en: "There's a jar of jam in the fridge.", ko: "냉장고에 잼 한 병이 있어." },
      { en: "I can't open this jar.", ko: "이 병뚜껑이 안 열려." },
    ],
    synonyms: ["pot"], antonyms: [], collocations: ["a jar of jam / honey", "glass jar", "open a jar"],
    mistake: "입구가 넓은 유리병은 jar, 입구가 좁은 병은 bottle입니다.",
    usage: "김치통처럼 넓은 용기도 jar라고 할 수 있습니다: a jar of kimchi.",
  },
  {
    id: "packet", word: "packet", ko: "(작은) 봉지, 팩", ipa: "/ˈpækɪt/", pos: "noun", level: "A2",
    examples: [
      { en: "I bought a packet of noodles.", ko: "라면 한 봉지를 샀다." },
      { en: "Read the instructions on the packet.", ko: "봉지에 적힌 설명을 읽어." },
    ],
    synonyms: ["pack", "package (미국)", "bag"], antonyms: [], collocations: ["a packet of crisps / noodles", "sugar packet"],
    mistake: "pocket(주머니)과 헷갈리지 마세요: PACK-et /æ/.",
    usage: "미국에서는 package / bag을 더 많이 씁니다.",
  },
  {
    id: "slice", word: "slice", ko: "(얇은) 조각; 얇게 썰다", ipa: "/slaɪs/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "Can I have a slice of pizza?", ko: "피자 한 조각 먹어도 돼?" },
      { en: "Slice the tomatoes thinly.", ko: "토마토를 얇게 써세요." },
    ],
    synonyms: ["piece"], antonyms: [], collocations: ["a slice of bread / cake / pizza", "slice thinly"],
    mistake: "bread는 셀 수 없어서 a bread ✗, a slice of bread ✓.",
    usage: "piece보다 얇고 평평한 조각을 말합니다.",
  },
  {
    id: "carton", word: "carton", ko: "(종이) 팩, 상자", ipa: "/ˈkɑːrtən/", pos: "noun", level: "A2",
    examples: [
      { en: "We need a carton of milk.", ko: "우유 한 팩이 필요해." },
      { en: "A carton of eggs has twelve eggs.", ko: "계란 한 판(팩)에는 12개가 들어 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["a carton of milk / juice / eggs"],
    mistake: "cartoon(만화)과 다릅니다: CAR-ton.",
    usage: "우유·주스 팩과 계란 판에 씁니다.",
  },
  {
    id: "dozen", word: "dozen", ko: "12개, 다스", ipa: "/ˈdʌzən/", pos: "noun", level: "A2",
    examples: [
      { en: "I bought a dozen eggs.", ko: "계란 12개를 샀다." },
      { en: "There were dozens of people.", ko: "수십 명이 있었다." },
    ],
    synonyms: ["twelve"], antonyms: [], collocations: ["a dozen eggs", "half a dozen", "dozens of …"],
    mistake: "숫자와 함께면 -s 없이: two dozen eggs (two dozens of eggs ✗).",
    usage: "dozens of = 수십 개의, 아주 많은.",
  },
  {
    id: "boil", word: "boil", ko: "끓이다, 삶다", ipa: "/bɔɪl/", pos: "verb", level: "A2",
    examples: [
      { en: "Boil the water first.", ko: "먼저 물을 끓이세요." },
      { en: "Boil the eggs for ten minutes.", ko: "계란을 10분 동안 삶으세요." },
    ],
    synonyms: [], antonyms: ["cool"], collocations: ["boil water", "boiled eggs", "bring to the boil"],
    mistake: "'물이 끓는다'는 The water is boiling (The water is boiled는 '끓여졌다').",
    usage: "boiled egg = 삶은 계란.",
  },
  {
    id: "fry", word: "fry", ko: "(기름에) 굽다, 튀기다, 볶다", ipa: "/fraɪ/", pos: "verb", level: "A2",
    examples: [
      { en: "Fry the onions in a little oil.", ko: "기름을 조금 두르고 양파를 볶으세요." },
      { en: "I fried two eggs for breakfast.", ko: "아침으로 계란 두 개를 부쳤다." },
    ],
    synonyms: ["stir-fry (볶다)", "deep-fry (튀기다)"], antonyms: [], collocations: ["fry in oil", "fried egg", "fried chicken", "frying pan"],
    mistake: "과거형은 fried (fryed ✗).",
    usage: "프라이팬은 frying pan.",
  },
  {
    id: "chop", word: "chop", ko: "(잘게) 썰다, 다지다", ipa: "/tʃɑːp/", pos: "verb", level: "A2",
    examples: [
      { en: "Chop the garlic into small pieces.", ko: "마늘을 잘게 다지세요." },
      { en: "He chopped the vegetables.", ko: "그가 채소를 썰었다." },
    ],
    synonyms: ["cut", "dice"], antonyms: [], collocations: ["chop finely", "chopped onions", "chopping board"],
    mistake: "과거형은 chopped (choped ✗).",
    usage: "도마는 chopping board / cutting board.",
  },
  {
    id: "mix", word: "mix", ko: "섞다", ipa: "/mɪks/", pos: "verb", level: "A2",
    examples: [
      { en: "Mix the flour and the sugar.", ko: "밀가루와 설탕을 섞으세요." },
      { en: "Mix everything together.", ko: "모두 함께 섞으세요." },
    ],
    synonyms: ["stir (저어 섞다)", "combine"], antonyms: ["separate"], collocations: ["mix A and B", "mix A with B", "mix well"],
    mistake: "'A와 B를 섞다'는 mix A and B / mix A with B.",
    usage: "stir는 숟가락으로 젓는 것, mix는 섞는 것 전반입니다.",
  },
  {
    id: "add", word: "add", ko: "넣다, 더하다", ipa: "/æd/", pos: "verb", level: "A2",
    examples: [
      { en: "Add a little salt.", ko: "소금을 조금 넣으세요." },
      { en: "Add the eggs to the flour.", ko: "계란을 밀가루에 넣으세요." },
    ],
    synonyms: ["put in"], antonyms: ["remove", "take out"], collocations: ["add A to B", "add salt", "add more"],
    mistake: "'B에 A를 넣다'는 add A to B (add A in B ✗).",
    usage: "/æ/ 발음: 입을 크게 [애드].",
  },
  {
    id: "recipe", word: "recipe", ko: "요리법, 레시피", ipa: "/ˈresəpi/", pos: "noun", level: "A2",
    examples: [
      { en: "This is my grandmother's recipe.", ko: "이건 할머니의 요리법이야." },
      { en: "Can you send me the recipe?", ko: "레시피 좀 보내 줄래?" },
    ],
    synonyms: [], antonyms: [], collocations: ["a recipe for …", "follow a recipe", "a simple recipe"],
    mistake: "발음은 세 음절 [레서피]: RE-ci-pe (끝 e도 소리 남).",
    usage: "a recipe for kimchi stew = 김치찌개 요리법.",
  },
  {
    id: "wedding", word: "wedding", ko: "결혼식", ipa: "/ˈwedɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "My cousin's wedding is next Saturday.", ko: "사촌의 결혼식이 다음 주 토요일이다." },
      { en: "They had a small wedding by the sea.", ko: "그들은 바닷가에서 작은 결혼식을 올렸다." },
    ],
    synonyms: ["marriage ceremony"], antonyms: [], collocations: ["go to a wedding", "wedding invitation", "wedding dress", "wedding ring"],
    mistake: "결혼식은 wedding, 결혼 생활·제도는 marriage입니다.",
    usage: "'결혼식에 가다'는 go to a wedding / attend a wedding.",
  },
  {
    id: "celebrate", word: "celebrate", ko: "축하하다, 기념하다", ipa: "/ˈselɪbreɪt/", pos: "verb", level: "A2",
    examples: [
      { en: "Let's celebrate your new job!", ko: "새 직장 축하하자!" },
      { en: "We celebrated Chuseok with my grandparents.", ko: "조부모님과 추석을 보냈다." },
    ],
    synonyms: [], antonyms: [], collocations: ["celebrate a birthday", "celebrate with …", "a celebration"],
    mistake: "'생일을 축하해'라고 사람에게 말할 때는 Happy birthday! / Congratulations!를 씁니다. celebrate는 행사를 '기념하다'.",
    usage: "명사 celebration = 축하 행사.",
  },
  {
    id: "anniversary", word: "anniversary", ko: "기념일", ipa: "/ˌænɪˈvɜːrsəri/", pos: "noun", level: "A2",
    examples: [
      { en: "It's our tenth wedding anniversary.", ko: "우리 결혼 10주년이야." },
      { en: "The company is celebrating its 50th anniversary.", ko: "회사가 창립 50주년을 기념한다." },
    ],
    synonyms: [], antonyms: [], collocations: ["wedding anniversary", "first anniversary", "anniversary party"],
    mistake: "강세는 셋째 음절: an-ni-VER-sa-ry.",
    usage: "연인의 100일은 영어권 문화에 없어서 our 100th day (together)처럼 설명합니다.",
  },
  {
    id: "graduation", word: "graduation", ko: "졸업, 졸업식", ipa: "/ˌɡrædʒuˈeɪʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "My graduation is in February.", ko: "내 졸업식은 2월이야." },
      { en: "Her parents came to her graduation.", ko: "그녀의 부모님이 졸업식에 오셨다." },
    ],
    synonyms: ["commencement (미국 대학)"], antonyms: ["entrance ceremony"], collocations: ["graduation ceremony", "graduation party", "after graduation"],
    mistake: "강세는 -tion 바로 앞: gra-du-A-tion.",
    usage: "동사는 graduate (from): She graduated from Yonsei.",
  },
  {
    id: "guest", word: "guest", ko: "손님, 하객", ipa: "/ɡest/", pos: "noun", level: "A2",
    examples: [
      { en: "We invited fifty guests to the party.", ko: "파티에 손님 50명을 초대했다." },
      { en: "Be my guest!", ko: "편하게 하세요! (마음껏 쓰세요)" },
    ],
    synonyms: ["visitor"], antonyms: ["host"], collocations: ["invite guests", "wedding guests", "guest room", "guest list"],
    mistake: "u는 소리 나지 않습니다: [게스트]. 가게 손님은 customer.",
    usage: "초대한 사람은 host, 초대받은 사람은 guest입니다.",
  },
  {
    id: "housewarming", word: "housewarming (party)", ko: "집들이", ipa: "/ˈhaʊswɔːrmɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "We're having a housewarming party on Saturday.", ko: "토요일에 집들이를 해요." },
      { en: "What should I bring to a housewarming?", ko: "집들이에 뭘 가져가야 할까?" },
    ],
    synonyms: [], antonyms: [], collocations: ["housewarming party", "housewarming gift"],
    mistake: "'집들이를 하다'는 have / throw a housewarming (party).",
    usage: "영어권에서도 집들이에 작은 선물(housewarming gift)을 가져갑니다.",
  },
  {
    id: "accept", word: "accept", ko: "받아들이다, 수락하다", ipa: "/əkˈsept/", pos: "verb", level: "A2",
    examples: [
      { en: "She accepted the invitation.", ko: "그녀는 초대를 수락했다." },
      { en: "We accept credit cards.", ko: "신용카드 받습니다." },
    ],
    synonyms: ["say yes to", "agree to"], antonyms: ["decline", "refuse", "turn down"], collocations: ["accept an invitation", "accept an offer", "accept a gift"],
    mistake: "except(~을 제외하고)와 다릅니다: ac-CEPT /æk/ vs ex-CEPT /ɪk/.",
    usage: "말로는 I'd love to.처럼 수락하고, accept는 주로 글이나 설명에서 씁니다.",
  },
  {
    id: "decline", word: "decline", ko: "(정중히) 거절하다", ipa: "/dɪˈklaɪn/", pos: "verb", level: "A2",
    examples: [
      { en: "I'm sorry, but I have to decline.", ko: "죄송하지만 거절해야겠어요." },
      { en: "He politely declined the offer.", ko: "그는 제안을 정중히 거절했다." },
    ],
    synonyms: ["turn down", "say no to"], antonyms: ["accept"], collocations: ["decline an invitation", "politely decline"],
    mistake: "refuse보다 정중하고 부드러운 거절입니다.",
    usage: "이메일·초대장 회신에서 자주 씁니다: Regretfully, I must decline.",
  },
  {
    id: "available", word: "available", ko: "시간이 되는; 이용 가능한", ipa: "/əˈveɪləbəl/", pos: "adjective", level: "A2",
    examples: [
      { en: "Are you available on Friday evening?", ko: "금요일 저녁에 시간 돼요?" },
      { en: "Sorry, that size isn't available.", ko: "죄송하지만 그 사이즈는 없어요." },
    ],
    synonyms: ["free"], antonyms: ["busy", "unavailable"], collocations: ["be available on / at …", "available for a meeting"],
    mistake: "강세는 둘째 음절: a-VAIL-a-ble.",
    usage: "Are you free?보다 조금 격식 있는 표현으로 직장에서 많이 씁니다.",
  },
  {
    id: "unfortunately", word: "unfortunately", ko: "안타깝게도, 유감스럽게도", ipa: "/ʌnˈfɔːrtʃənətli/", pos: "adverb", level: "A2",
    examples: [
      { en: "Unfortunately, I can't come to your party.", ko: "안타깝게도 네 파티에 못 가." },
      { en: "Unfortunately, the concert was cancelled.", ko: "아쉽게도 콘서트가 취소됐다." },
    ],
    synonyms: ["sadly", "I'm afraid"], antonyms: ["fortunately", "luckily"], collocations: ["Unfortunately, …"],
    mistake: "철자: un + fortunate + ly. 강세는 FOR.",
    usage: "나쁜 소식이나 거절 앞에 붙이면 부드러워집니다.",
  },
  {
    id: "invitation", word: "invitation", ko: "초대, 초대장", ipa: "/ˌɪnvɪˈteɪʃən/", pos: "noun", level: "A2",
    examples: [
      { en: "Thanks for the invitation!", ko: "초대해 줘서 고마워!" },
      { en: "We sent the wedding invitations last week.", ko: "지난주에 청첩장을 보냈다." },
    ],
    synonyms: ["invite (구어)"], antonyms: [], collocations: ["accept / decline an invitation", "wedding invitation", "send an invitation"],
    mistake: "동사는 invite, 명사는 invitation. 강세는 in-vi-TA-tion.",
    usage: "구어에서는 invite를 명사로 쓰기도 합니다: Thanks for the invite!",
  },
  {
    id: "bring", word: "bring", ko: "가져오다, 데려오다", ipa: "/brɪŋ/", pos: "verb", level: "A2",
    examples: [
      { en: "Should I bring anything?", ko: "뭐 가져갈까요?" },
      { en: "You can bring a friend.", ko: "친구 데려와도 돼." },
    ],
    synonyms: [], antonyms: ["take (가져가다)"], collocations: ["bring a gift", "bring a friend", "bring something to …"],
    mistake: "과거형은 brought /brɔːt/ (bringed ✗).",
    usage: "초대받았을 때 Should I bring anything?(뭐 가져갈까요?)은 꼭 알아 둘 표현입니다.",
  },
  {
    id: "character", word: "character", ko: "등장인물; 성격", ipa: "/ˈkærəktər/", pos: "noun", level: "A2",
    examples: [
      { en: "The main character is a young farmer.", ko: "주인공은 젊은 농부다." },
      { en: "My favourite character in the drama is the doctor.", ko: "그 드라마에서 가장 좋아하는 인물은 의사다." },
    ],
    synonyms: ["role (배역)"], antonyms: [], collocations: ["main character", "cartoon character", "a strong character"],
    mistake: "ch를 /k/로 발음합니다: [캐릭터]. 강세는 첫 음절 CHAR.",
    usage: "주인공 = the main character. 사람의 '성격'이라는 뜻도 있습니다.",
  },
  {
    id: "happen", word: "happen", ko: "(일이) 일어나다, 생기다", ipa: "/ˈhæpən/", pos: "verb", level: "A2",
    examples: [
      { en: "What happened next?", ko: "그다음에 무슨 일이 있었어?" },
      { en: "The accident happened at night.", ko: "사고는 밤에 일어났다." },
    ],
    synonyms: ["occur", "take place"], antonyms: [], collocations: ["What happened?", "happen to someone", "happen next"],
    mistake: "happen은 수동태로 쓰지 않습니다: It was happened ✗ → It happened.",
    usage: "What happened to you?(너 무슨 일 있었어?)는 걱정할 때 씁니다.",
  },
  {
    id: "decide", word: "decide", ko: "결정하다, 결심하다", ipa: "/dɪˈsaɪd/", pos: "verb", level: "A2",
    examples: [
      { en: "She decided to call the police.", ko: "그녀는 경찰을 부르기로 했다." },
      { en: "We couldn't decide where to eat.", ko: "어디서 먹을지 정하지 못했다." },
    ],
    synonyms: ["choose", "make up one's mind"], antonyms: [], collocations: ["decide to + 동사", "decide on …", "a decision"],
    mistake: "decide 뒤에는 to + 동사원형: decided to go (decided going ✗).",
    usage: "명사는 decision: make a decision.",
  },
  {
    id: "realize", word: "realize", ko: "깨닫다, 알아차리다", ipa: "/ˈriːəlaɪz/", pos: "verb", level: "A2",
    examples: [
      { en: "Then I realized my phone was missing.", ko: "그때 휴대폰이 없어진 걸 깨달았다." },
      { en: "I didn't realize it was so late.", ko: "그렇게 늦은 줄 몰랐어." },
    ],
    synonyms: ["notice", "understand"], antonyms: [], collocations: ["realize (that) …", "suddenly realize", "didn't realize"],
    mistake: "영국 철자는 realise. 깨닫는 순간의 일이라 진행형으로 잘 쓰지 않습니다.",
    usage: "이야기의 반전 순간에 자주 씁니다: Then I realized …",
  },
  {
    id: "eventually", word: "eventually", ko: "결국, 마침내", ipa: "/ɪˈventʃuəli/", pos: "adverb", level: "A2",
    examples: [
      { en: "We waited for an hour, and eventually the bus came.", ko: "한 시간을 기다렸고 마침내 버스가 왔다." },
      { en: "Eventually, he found a job he loved.", ko: "결국 그는 사랑하는 일을 찾았다." },
    ],
    synonyms: ["finally", "in the end"], antonyms: ["immediately"], collocations: ["eventually find / agree / arrive"],
    mistake: "'아마도, 혹시'가 아닙니다(유럽 언어의 eventual과 다름). '오랜 시간 끝에 결국'.",
    usage: "긴 기다림이나 어려움 끝의 결과에 씁니다.",
  },
  {
    id: "in-the-end", word: "in the end", ko: "결국, 마지막에는", ipa: "/ɪn ði ˈend/", pos: "phrase", level: "A2",
    examples: [
      { en: "In the end, we decided to stay home.", ko: "결국 우리는 집에 있기로 했다." },
      { en: "It was difficult, but in the end it was worth it.", ko: "어려웠지만 결국 그럴 가치가 있었다." },
    ],
    synonyms: ["finally", "eventually"], antonyms: ["at first"], collocations: ["In the end, …"],
    mistake: "at the end는 뒤에 of + 명사가 옵니다: at the end of the film. '결국'은 in the end.",
    usage: "이야기의 마지막 결과를 말할 때 가장 자연스럽습니다.",
  },
  {
    id: "scared", word: "scared", ko: "무서워하는, 겁먹은", ipa: "/skerd/", pos: "adjective", level: "A2",
    examples: [
      { en: "I was so scared that I couldn't move.", ko: "너무 무서워서 움직일 수가 없었다." },
      { en: "She's scared of spiders.", ko: "그녀는 거미를 무서워한다." },
    ],
    synonyms: ["afraid", "frightened"], antonyms: ["brave", "calm"], collocations: ["be scared of …", "scared to death"],
    mistake: "사람이 느끼는 감정은 scared, 무서운 대상은 scary: a scary movie / I was scared.",
    usage: "be scared of + 명사 / be scared to + 동사.",
  },
  {
    id: "surprised", word: "surprised", ko: "놀란", ipa: "/sərˈpraɪzd/", pos: "adjective", level: "A2",
    examples: [
      { en: "I was surprised to see him there.", ko: "거기서 그를 보고 놀랐다." },
      { en: "We were surprised by the news.", ko: "우리는 그 소식에 놀랐다." },
    ],
    synonyms: ["amazed", "shocked (나쁜 일)"], antonyms: [], collocations: ["be surprised to + 동사", "be surprised at / by …"],
    mistake: "사람은 surprised, 놀라운 일은 surprising: The result was surprising.",
    usage: "surprise party = 깜짝 파티.",
  },
  {
    id: "embarrassed", word: "embarrassed", ko: "창피한, 당황한", ipa: "/ɪmˈbærəst/", pos: "adjective", level: "A2",
    examples: [
      { en: "I was so embarrassed when I fell on stage.", ko: "무대에서 넘어졌을 때 너무 창피했다." },
      { en: "Don't be embarrassed. Everyone makes mistakes.", ko: "창피해하지 마. 누구나 실수해." },
    ],
    synonyms: ["ashamed (더 강함)"], antonyms: ["proud", "confident"], collocations: ["feel embarrassed", "embarrassed about …"],
    mistake: "철자: r과 s가 두 번씩 (embarrassed). 사람은 embarrassed, 상황은 embarrassing.",
    usage: "ashamed는 도덕적으로 부끄러운 것, embarrassed는 남 앞에서 창피한 것입니다.",
  },
  {
    id: "proud", word: "proud", ko: "자랑스러운", ipa: "/praʊd/", pos: "adjective", level: "A2",
    examples: [
      { en: "I'm so proud of you!", ko: "네가 정말 자랑스러워!" },
      { en: "She felt proud when she finished the marathon.", ko: "마라톤을 완주했을 때 그녀는 뿌듯했다." },
    ],
    synonyms: ["pleased"], antonyms: ["ashamed", "embarrassed"], collocations: ["be proud of …", "feel proud", "proud parents"],
    mistake: "전치사는 of: proud of you (proud for you ✗).",
    usage: "명사는 pride.",
  },
  {
    id: "relieved", word: "relieved", ko: "안도한, 안심한", ipa: "/rɪˈliːvd/", pos: "adjective", level: "A2",
    examples: [
      { en: "I was relieved when I found my passport.", ko: "여권을 찾았을 때 안심했다." },
      { en: "We were relieved to hear that everyone was safe.", ko: "모두 무사하다는 소식에 안도했다." },
    ],
    synonyms: ["glad", "thankful"], antonyms: ["worried", "anxious"], collocations: ["feel relieved", "relieved to hear / see …"],
    mistake: "relaxed(편안한)와 다릅니다. relieved는 걱정이 사라진 순간의 감정입니다.",
    usage: "What a relief! = 휴, 다행이다!",
  },
  {
    id: "disappointed", word: "disappointed", ko: "실망한", ipa: "/ˌdɪsəˈpɔɪntɪd/", pos: "adjective", level: "A2",
    examples: [
      { en: "I was disappointed with the ending of the movie.", ko: "영화 결말에 실망했다." },
      { en: "The kids were disappointed because it rained.", ko: "비가 와서 아이들이 실망했다." },
    ],
    synonyms: ["let down", "unhappy"], antonyms: ["pleased", "satisfied"], collocations: ["disappointed with / in / about …", "deeply disappointed"],
    mistake: "철자: dis + appoint (s 하나, p 두 개). 사람은 disappointed, 일은 disappointing.",
    usage: "I'm disappointed in you.(너에게 실망했어)는 꽤 강한 말입니다.",
  },
  {
    id: "skydiving", word: "skydiving", ko: "스카이다이빙", ipa: "/ˈskaɪdaɪvɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "Have you ever been skydiving?", ko: "스카이다이빙 해 본 적 있어?" },
      { en: "Skydiving is on my bucket list.", ko: "스카이다이빙은 내 버킷리스트에 있어." },
    ],
    synonyms: [], antonyms: [], collocations: ["go skydiving", "try skydiving", "bungee jumping", "scuba diving"],
    mistake: "'스카이다이빙을 하다'는 go skydiving (do skydiving보다 자연스러움).",
    usage: "go + -ing 활동: go skiing, go surfing, go camping.",
  },
  {
    id: "taste", word: "taste", ko: "맛보다; 맛이 나다; 맛", ipa: "/teɪst/", pos: "verb / noun", level: "A2",
    examples: [
      { en: "Have you ever tasted durian?", ko: "두리안 맛본 적 있어?" },
      { en: "This soup tastes amazing.", ko: "이 수프 맛이 끝내줘." },
    ],
    synonyms: ["try (음식을 먹어 보다)"], antonyms: [], collocations: ["taste good / bad", "taste like …", "a strange taste"],
    mistake: "'맛이 ~하다'는 taste + 형용사: It tastes good (It tastes well ✗).",
    usage: "음식을 처음 먹어 볼 때는 try가 더 일상적입니다: Try this!",
  },
  {
    id: "once", word: "once", ko: "한 번; 예전에 한때", ipa: "/wʌns/", pos: "adverb", level: "A2",
    examples: [
      { en: "I've been to Japan once.", ko: "일본에 한 번 가 봤어." },
      { en: "I go swimming once a week.", ko: "일주일에 한 번 수영하러 가." },
    ],
    synonyms: ["one time"], antonyms: [], collocations: ["once a week", "at once (즉시)", "once upon a time"],
    mistake: "발음은 [원스] /wʌns/: o로 시작하지만 /w/ 소리입니다.",
    usage: "한 번 once, 두 번 twice, 세 번부터 three times.",
  },
  {
    id: "twice", word: "twice", ko: "두 번", ipa: "/twaɪs/", pos: "adverb", level: "A2",
    examples: [
      { en: "She's seen that movie twice.", ko: "그녀는 그 영화를 두 번 봤다." },
      { en: "I check my email twice a day.", ko: "나는 하루에 두 번 이메일을 확인한다." },
    ],
    synonyms: ["two times"], antonyms: [], collocations: ["twice a day / week", "think twice"],
    mistake: "two times도 틀리지 않지만 twice가 훨씬 자연스럽습니다.",
    usage: "think twice = 다시 한번 생각하다, 신중하다.",
  },
  {
    id: "ever", word: "ever", ko: "(지금까지) 한 번이라도", ipa: "/ˈevər/", pos: "adverb", level: "A2",
    examples: [
      { en: "Have you ever met a celebrity?", ko: "연예인 만나 본 적 있어?" },
      { en: "It's the best pizza I've ever eaten.", ko: "내가 먹어 본 피자 중 최고야." },
    ],
    synonyms: [], antonyms: ["never"], collocations: ["Have you ever …?", "the best … I've ever …", "ever since"],
    mistake: "대답에 ever를 붙이지 않습니다: Yes, I have (Yes, I have ever ✗).",
    usage: "최상급과 함께: the most beautiful place I've ever seen.",
  },
  {
    id: "bucket-list", word: "bucket list", ko: "버킷리스트 (죽기 전에 해 보고 싶은 일 목록)", ipa: "/ˈbʌkɪt lɪst/", pos: "noun", level: "A2",
    examples: [
      { en: "Seeing the northern lights is on my bucket list.", ko: "오로라 보기가 내 버킷리스트에 있어." },
      { en: "What's on your bucket list?", ko: "네 버킷리스트에는 뭐가 있어?" },
    ],
    synonyms: ["wish list"], antonyms: [], collocations: ["on my bucket list", "tick off / cross off (목록에서 지우다)"],
    mistake: "'버킷리스트에 있다'는 be on my bucket list (in ✗).",
    usage: "목록에서 하나를 이루면 tick it off my bucket list라고 합니다.",
  },
  {
    id: "been", word: "been", ko: "be의 과거분사 (가 본 적 있다)", ipa: "/bɪn/, /biːn/", pos: "past participle", level: "A2",
    examples: [
      { en: "I've been to Busan many times.", ko: "부산에 여러 번 가 봤어." },
      { en: "Where have you been?", ko: "어디 갔다 왔어?" },
    ],
    synonyms: [], antonyms: [], collocations: ["have been to …", "have never been", "Where have you been?"],
    mistake: "경험의 '가 봤다'는 gone이 아니라 been: I've been to Paris.",
    usage: "be – was/were – been. 문장 속에서는 약하게 [빈].",
  },
  {
    id: "done", word: "done", ko: "do의 과거분사 (해 봤다)", ipa: "/dʌn/", pos: "past participle", level: "A2",
    examples: [
      { en: "Have you ever done yoga?", ko: "요가 해 본 적 있어?" },
      { en: "I've done my homework.", ko: "숙제 다 했어." },
    ],
    synonyms: [], antonyms: [], collocations: ["have done …", "Well done!", "be done (끝나다)"],
    mistake: "do – did – done: I've did ✗ → I've done.",
    usage: "Well done! = 잘했어! / I'm done. = 다 끝났어.",
  },
  {
    id: "seen", word: "seen", ko: "see의 과거분사 (본 적 있다)", ipa: "/siːn/", pos: "past participle", level: "A2",
    examples: [
      { en: "Have you seen this movie?", ko: "이 영화 봤어?" },
      { en: "I've never seen a real tiger.", ko: "진짜 호랑이를 본 적이 없어." },
    ],
    synonyms: [], antonyms: [], collocations: ["have seen …", "have never seen", "Have you seen my keys?"],
    mistake: "see – saw – seen: I've saw ✗ → I've seen.",
    usage: "Have you seen my phone?(내 폰 봤어?)은 물건을 찾을 때 자주 씁니다.",
  },
  {
    id: "eaten", word: "eaten", ko: "eat의 과거분사 (먹어 본 적 있다)", ipa: "/ˈiːtən/", pos: "past participle", level: "A2",
    examples: [
      { en: "Have you ever eaten raw fish?", ko: "회 먹어 본 적 있어?" },
      { en: "I've already eaten, thanks.", ko: "이미 먹었어, 고마워." },
    ],
    synonyms: ["tried"], antonyms: [], collocations: ["have eaten …", "have never eaten", "have already eaten"],
    mistake: "eat – ate – eaten: I've ate ✗ → I've eaten.",
    usage: "발음은 [이튼]: t 뒤 모음이 약해져 /ˈiːtən/.",
  },
  {
    id: "written", word: "written", ko: "write의 과거분사 (써 본 적 있다)", ipa: "/ˈrɪtən/", pos: "past participle", level: "A2",
    examples: [
      { en: "Have you ever written a poem?", ko: "시를 써 본 적 있어?" },
      { en: "She's written three books.", ko: "그녀는 책을 세 권 썼다." },
    ],
    synonyms: [], antonyms: [], collocations: ["have written …", "a written test"],
    mistake: "t를 두 번 씁니다: written (writen ✗). w는 묵음 [리튼].",
    usage: "write – wrote – written.",
  },
  {
    id: "flown", word: "flown", ko: "fly의 과거분사 (비행기를 타 본 적 있다)", ipa: "/floʊn/", pos: "past participle", level: "A2",
    examples: [
      { en: "Have you ever flown in business class?", ko: "비즈니스석 타 본 적 있어?" },
      { en: "I've never flown a drone.", ko: "드론을 날려 본 적이 없어." },
    ],
    synonyms: [], antonyms: [], collocations: ["have flown to …", "have never flown"],
    mistake: "fly – flew – flown: I've flew ✗ → I've flown.",
    usage: "'비행기를 타 봤다'는 have flown 또는 have been on a plane.",
  },
  {
    id: "patient", word: "patient", ko: "참을성 있는; 환자", ipa: "/ˈpeɪʃənt/", pos: "adjective / noun", level: "A2",
    examples: [
      { en: "My teacher is very patient with us.", ko: "선생님은 우리에게 참을성이 많으시다." },
      { en: "Please be patient. The doctor is busy.", ko: "조금만 기다려 주세요. 의사 선생님이 바쁘세요." },
    ],
    synonyms: ["calm"], antonyms: ["impatient"], collocations: ["be patient with …", "a patient teacher", "patiently"],
    mistake: "명사로는 '환자'라는 뜻도 있으니 문맥을 확인하세요: The patient is sleeping.",
    usage: "반대말은 impatient (un- 아님).",
  },
  {
    id: "polite", word: "polite", ko: "예의 바른, 공손한", ipa: "/pəˈlaɪt/", pos: "adjective", level: "A2",
    examples: [
      { en: "It's polite to say thank you.", ko: "고맙다고 말하는 것이 예의다." },
      { en: "He asked politely.", ko: "그는 공손하게 물었다." },
    ],
    synonyms: ["well-mannered", "respectful"], antonyms: ["rude", "impolite"], collocations: ["be polite to …", "a polite request", "politely"],
    mistake: "강세는 둘째 음절: po-LITE.",
    usage: "It's polite to + 동사 = ~하는 것이 예의다.",
  },
  {
    id: "confident", word: "confident", ko: "자신감 있는", ipa: "/ˈkɑːnfɪdənt/", pos: "adjective", level: "A2",
    examples: [
      { en: "She's a confident speaker.", ko: "그녀는 자신감 있게 말하는 사람이다." },
      { en: "I feel confident about the interview.", ko: "면접에 자신 있어." },
    ],
    synonyms: ["sure of yourself"], antonyms: ["shy", "nervous"], collocations: ["feel confident", "confident about …", "confidently"],
    mistake: "강세는 첫 음절: CON-fi-dent.",
    usage: "명사는 confidence: She has a lot of confidence.",
  },
  {
    id: "shy", word: "shy", ko: "수줍은, 부끄러움을 타는", ipa: "/ʃaɪ/", pos: "adjective", level: "A2",
    examples: [
      { en: "He was shy when he was a child.", ko: "그는 어렸을 때 수줍음이 많았다." },
      { en: "Don't be shy. Come and join us!", ko: "부끄러워하지 말고 와서 같이 해!" },
    ],
    synonyms: ["quiet", "timid"], antonyms: ["confident", "outgoing"], collocations: ["a bit shy", "shy with strangers", "shyly"],
    mistake: "부사는 shyly (shily도 가능하지만 shyly가 일반적).",
    usage: "Don't be shy!는 격려할 때 자주 씁니다.",
  },
  {
    id: "generous", word: "generous", ko: "너그러운, 인심 좋은", ipa: "/ˈdʒenərəs/", pos: "adjective", level: "A2",
    examples: [
      { en: "My grandma is very generous. She always gives us food.", ko: "할머니는 인심이 좋으셔서 늘 음식을 주신다." },
      { en: "Thank you. That's very generous of you.", ko: "고마워요. 정말 너그러우시네요." },
    ],
    synonyms: ["kind", "giving"], antonyms: ["mean", "selfish"], collocations: ["generous with …", "That's generous of you.", "generously"],
    mistake: "g는 /dʒ/: [제너러스].",
    usage: "That's very kind / generous of you.는 감사 표현입니다.",
  },
  {
    id: "lazy", word: "lazy", ko: "게으른", ipa: "/ˈleɪzi/", pos: "adjective", level: "A2",
    examples: [
      { en: "I felt lazy on Sunday, so I stayed in bed.", ko: "일요일에 게을러져서 침대에 있었다." },
      { en: "He's not lazy. He's just tired.", ko: "그는 게으른 게 아니라 그냥 피곤한 거야." },
    ],
    synonyms: ["idle"], antonyms: ["hard-working", "active"], collocations: ["a lazy day", "feel lazy", "lazily"],
    mistake: "부사는 y → i: lazily.",
    usage: "a lazy Sunday = 느긋한 일요일 (긍정적인 뜻으로도 씀).",
  },
  {
    id: "careful", word: "careful", ko: "조심하는, 신중한", ipa: "/ˈkerfəl/", pos: "adjective", level: "A2",
    examples: [
      { en: "Be careful! The road is icy.", ko: "조심해! 길이 얼었어." },
      { en: "She's a careful driver.", ko: "그녀는 조심스럽게 운전하는 사람이다." },
    ],
    synonyms: ["cautious"], antonyms: ["careless"], collocations: ["Be careful!", "careful with …", "carefully"],
    mistake: "부사는 l을 두 번: carefully.",
    usage: "Be careful with that knife.(그 칼 조심해)",
  },
  {
    id: "careless", word: "careless", ko: "부주의한, 덜렁대는", ipa: "/ˈkerləs/", pos: "adjective", level: "A2",
    examples: [
      { en: "I made a careless mistake on the test.", ko: "시험에서 실수로 틀렸다." },
      { en: "It was careless of me to leave the door open.", ko: "문을 열어 둔 건 내가 부주의했어." },
    ],
    synonyms: ["sloppy"], antonyms: ["careful"], collocations: ["a careless mistake", "careless driving", "carelessly"],
    mistake: "-less는 '~이 없는': care(주의) + less(없는).",
    usage: "a careless mistake = 부주의한 실수(아는 문제를 틀림).",
  },
  {
    id: "rude", word: "rude", ko: "무례한, 버릇없는", ipa: "/ruːd/", pos: "adjective", level: "A2",
    examples: [
      { en: "It's rude to talk on the phone at dinner.", ko: "저녁 식사 중에 통화하는 건 무례하다." },
      { en: "The waiter was very rude to us.", ko: "웨이터가 우리에게 아주 무례했다." },
    ],
    synonyms: ["impolite"], antonyms: ["polite"], collocations: ["be rude to …", "It's rude to …", "rudely"],
    mistake: "r 발음에 주의: [루드] (lude ✗).",
    usage: "Don't be rude!(버릇없게 굴지 마!)",
  },
  {
    id: "honest", word: "honest", ko: "정직한, 솔직한", ipa: "/ˈɑːnɪst/", pos: "adjective", level: "A2",
    examples: [
      { en: "To be honest, I didn't like the movie.", ko: "솔직히 말하면 그 영화 별로였어." },
      { en: "He's an honest man.", ko: "그는 정직한 사람이다." },
    ],
    synonyms: ["truthful", "sincere"], antonyms: ["dishonest"], collocations: ["to be honest", "an honest answer", "honestly"],
    mistake: "h는 묵음이라 an honest (a honest ✗). [아니스트].",
    usage: "To be honest, … / Honestly, … = 솔직히 말하면.",
  },
  {
    id: "hard-working", word: "hard-working", ko: "근면한, 열심히 일하는", ipa: "/ˌhɑːrdˈwɜːrkɪŋ/", pos: "adjective", level: "A2",
    examples: [
      { en: "My parents are very hard-working.", ko: "우리 부모님은 정말 부지런하시다." },
      { en: "She's a hard-working student.", ko: "그녀는 열심히 공부하는 학생이다." },
    ],
    synonyms: ["diligent"], antonyms: ["lazy"], collocations: ["a hard-working student / team"],
    mistake: "형용사로 명사 앞에 쓸 때는 하이픈: a hard-working person. 동사로는 work hard.",
    usage: "He works hard. = He's hard-working.",
  },
  {
    id: "behave", word: "behave", ko: "행동하다, 처신하다; 얌전히 굴다", ipa: "/bɪˈheɪv/", pos: "verb", level: "A2",
    examples: [
      { en: "The children behaved very well at the restaurant.", ko: "아이들이 식당에서 아주 얌전하게 굴었다." },
      { en: "He behaved strangely yesterday.", ko: "그는 어제 이상하게 행동했다." },
    ],
    synonyms: ["act"], antonyms: ["misbehave"], collocations: ["behave well / badly", "Behave yourself!", "behaviour (behavior)"],
    mistake: "behave 뒤에는 부사: behave badly (behave bad ✗).",
    usage: "명사는 behaviour(영) / behavior(미).",
  },
  {
    id: "smartphone", word: "smartphone", ko: "스마트폰", ipa: "/ˈsmɑːrtfoʊn/", pos: "noun", level: "A2",
    examples: [
      { en: "Almost everyone has a smartphone now.", ko: "이제 거의 모든 사람이 스마트폰을 가지고 있다." },
      { en: "I check my smartphone too often.", ko: "나는 스마트폰을 너무 자주 확인한다." },
    ],
    synonyms: ["phone", "mobile (phone)", "cell phone"], antonyms: [], collocations: ["a new smartphone", "on my smartphone", "smartphone screen"],
    mistake: "'핸드폰(handphone)'은 영어가 아닙니다. phone, cell phone(미), mobile(영)이라고 하세요.",
    usage: "일상 대화에서는 그냥 phone이라고 하는 경우가 가장 많습니다.",
  },
  {
    id: "battery", word: "battery", ko: "배터리, 건전지", ipa: "/ˈbætəri/", pos: "noun", level: "A2",
    examples: [
      { en: "My battery is almost dead.", ko: "배터리가 거의 다 됐어." },
      { en: "This laptop's battery lasts ten hours.", ko: "이 노트북 배터리는 10시간 간다." },
    ],
    synonyms: [], antonyms: [], collocations: ["low battery", "the battery is dead", "battery life", "charge the battery"],
    mistake: "'배터리가 나갔다'는 The battery is dead / My phone died.라고 합니다 (battery went out ✗).",
    usage: "강세는 첫 음절: BAT-tery. 미국 영어에서는 t가 [ㄹ]로 들려 [배러리].",
  },
  {
    id: "charger", word: "charger", ko: "충전기", ipa: "/ˈtʃɑːrdʒər/", pos: "noun", level: "A2",
    examples: [
      { en: "Can I borrow your charger?", ko: "충전기 좀 빌려도 돼?" },
      { en: "I left my phone charger at home.", ko: "휴대폰 충전기를 집에 두고 왔어." },
    ],
    synonyms: ["charging cable"], antonyms: [], collocations: ["phone charger", "a fast charger", "plug in the charger"],
    mistake: "동사는 charge입니다: I need to charge my phone. (I need to charger ✗)",
    usage: "charge는 '충전하다' 외에 '요금을 청구하다'라는 뜻도 있습니다.",
  },
  {
    id: "password", word: "password", ko: "비밀번호", ipa: "/ˈpæswɜːrd/", pos: "noun", level: "A2",
    examples: [
      { en: "I forgot my password again.", ko: "또 비밀번호를 잊어버렸어." },
      { en: "Use a strong password with numbers and symbols.", ko: "숫자와 기호가 들어간 강력한 비밀번호를 쓰세요." },
    ],
    synonyms: ["PIN (숫자 비밀번호)"], antonyms: [], collocations: ["enter your password", "change your password", "a strong password", "forget a password"],
    mistake: "'비밀번호를 치다'는 enter / type your password입니다 (hit password ✗).",
    usage: "은행 카드나 휴대폰 잠금 숫자는 보통 PIN (number)이라고 합니다.",
  },
  {
    id: "screen", word: "screen", ko: "화면, 스크린", ipa: "/skriːn/", pos: "noun", level: "A2",
    examples: [
      { en: "I dropped my phone and cracked the screen.", ko: "폰을 떨어뜨려서 화면이 깨졌어." },
      { en: "Don't look at a screen before bed.", ko: "자기 전에는 화면을 보지 마." },
    ],
    synonyms: ["display"], antonyms: [], collocations: ["a cracked screen", "screen time", "on the screen", "home screen"],
    mistake: "'화면에'는 on the screen입니다 (in the screen ✗).",
    usage: "screen time = 화면을 보는 시간 (스마트폰·TV 사용 시간).",
  },
  {
    id: "app", word: "app", ko: "앱, 애플리케이션", ipa: "/æp/", pos: "noun", level: "A2",
    examples: [
      { en: "I use this app to learn English.", ko: "나는 영어 공부할 때 이 앱을 써." },
      { en: "You can download the app for free.", ko: "그 앱은 무료로 다운로드할 수 있어." },
    ],
    synonyms: ["application"], antonyms: [], collocations: ["download an app", "open the app", "a free app", "update the app"],
    mistake: "발음은 [앱] /æp/. '어플'은 영어에서 쓰지 않습니다.",
    usage: "app은 application의 줄임말입니다. 'There's an app for that!'은 유명한 표현입니다.",
  },
  {
    id: "turn-on", word: "turn on", ko: "(전원을) 켜다", ipa: "/tɜːrn ˈɑːn/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "Turn on your computer and open the file.", ko: "컴퓨터를 켜고 파일을 열어." },
      { en: "It's dark. Can you turn the light on?", ko: "어둡네. 불 좀 켜 줄래?" },
    ],
    synonyms: ["switch on"], antonyms: ["turn off"], collocations: ["turn on the TV", "turn it on", "turn on the light"],
    mistake: "TV나 불을 '켜다'는 open이 아니라 turn on입니다 (open the TV ✗).",
    usage: "대명사는 가운데: turn it on (turn on it ✗).",
  },
  {
    id: "turn-off", word: "turn off", ko: "(전원을) 끄다", ipa: "/tɜːrn ˈɔːf/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "Please turn off your phones during the movie.", ko: "영화 상영 중에는 휴대폰을 꺼 주세요." },
      { en: "I always turn the Wi-Fi off at night.", ko: "나는 밤에는 항상 와이파이를 꺼." },
    ],
    synonyms: ["switch off"], antonyms: ["turn on"], collocations: ["turn off the light", "turn it off", "turn off notifications"],
    mistake: "'불을 끄다'를 close the light라고 하지 않습니다: turn off the light.",
    usage: "소리를 줄이는 것은 turn down, 키우는 것은 turn up입니다.",
  },
  {
    id: "plug-in", word: "plug in", ko: "(플러그를) 꽂다", ipa: "/plʌɡ ˈɪn/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "Is the TV plugged in?", ko: "TV 플러그 꽂혀 있어?" },
      { en: "Plug the charger in and wait five minutes.", ko: "충전기를 꽂고 5분 기다려." },
    ],
    synonyms: ["connect"], antonyms: ["unplug"], collocations: ["plug it in", "plugged in", "plug in the cable"],
    mistake: "'콘센트'는 영어로 outlet(미) / socket(영)입니다. concent는 영어가 아닙니다.",
    usage: "반대말은 unplug: Unplug it before you clean it.",
  },
  {
    id: "set-up", word: "set up", ko: "설치하다, 설정하다", ipa: "/set ˈʌp/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "Can you help me set up my new phone?", ko: "새 폰 설정하는 것 좀 도와줄래?" },
      { en: "It only takes five minutes to set it up.", ko: "설치하는 데 5분밖에 안 걸려." },
    ],
    synonyms: ["install", "configure"], antonyms: [], collocations: ["set up an account", "set it up", "set up the Wi-Fi"],
    mistake: "대명사는 가운데: set it up (set up it ✗).",
    usage: "명사로 쓰면 한 단어 setup이고 강세가 앞에 옵니다: The SETup is easy.",
  },
  {
    id: "back-up", word: "back up", ko: "백업하다", ipa: "/bæk ˈʌp/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "Always back up your important files.", ko: "중요한 파일은 항상 백업해." },
      { en: "I lost my phone, but I backed my photos up.", ko: "폰을 잃어버렸지만 사진은 백업해 뒀어." },
    ],
    synonyms: ["save a copy"], antonyms: [], collocations: ["back up your files", "back them up", "make a backup"],
    mistake: "명사는 한 단어 backup: Do you have a backup? (a back up ✗는 덜 일반적)",
    usage: "back up은 '뒤로 물러서다, (사람을) 지지하다'라는 뜻도 있습니다.",
  },
  {
    id: "log-in", word: "log in", ko: "로그인하다", ipa: "/lɔːɡ ˈɪn/", pos: "phrasal verb", level: "A2",
    examples: [
      { en: "I can't log in to my email.", ko: "이메일에 로그인을 못 하겠어." },
      { en: "Log in with your email and password.", ko: "이메일과 비밀번호로 로그인하세요." },
    ],
    synonyms: ["sign in"], antonyms: ["log out"], collocations: ["log in to …", "log in with …", "log out"],
    mistake: "분리할 수 없습니다: log in to the app (log the app in ✗).",
    usage: "명사는 login (한 단어): Your login details.",
  },
  {
    id: "freeze", word: "freeze", ko: "얼다, 얼리다", ipa: "/friːz/", pos: "verb", level: "A2",
    examples: [
      { en: "Water freezes at zero degrees.", ko: "물은 0도에서 언다." },
      { en: "I froze the soup for next week.", ko: "다음 주에 먹으려고 수프를 얼렸어." },
    ],
    synonyms: [], antonyms: ["melt"], collocations: ["freeze at 0°C", "frozen food", "I'm freezing!"],
    mistake: "불규칙 동사: freeze - froze - frozen (freezed ✗).",
    usage: "I'm freezing!은 '너무 추워!'라는 뜻의 구어 표현입니다.",
  },
  {
    id: "melt", word: "melt", ko: "녹다, 녹이다", ipa: "/melt/", pos: "verb", level: "A2",
    examples: [
      { en: "Ice melts quickly in the sun.", ko: "얼음은 햇빛에서 빨리 녹는다." },
      { en: "Melt the butter in a pan.", ko: "팬에 버터를 녹이세요." },
    ],
    synonyms: [], antonyms: ["freeze"], collocations: ["melt in the sun", "melted cheese", "the snow melts"],
    mistake: "설탕이 물에 '녹다'는 dissolve입니다: Sugar dissolves in water. melt는 열 때문에 녹는 것.",
    usage: "규칙 동사: melt - melted - melted.",
  },
  {
    id: "heat", word: "heat", ko: "열; 가열하다", ipa: "/hiːt/", pos: "noun / verb", level: "A2",
    examples: [
      { en: "If you heat ice, it melts.", ko: "얼음을 가열하면 녹는다." },
      { en: "I can't stand the summer heat.", ko: "여름 더위를 못 참겠어." },
    ],
    synonyms: ["warm (up)"], antonyms: ["cool"], collocations: ["heat the water", "heat up", "in the heat"],
    mistake: "형용사 '뜨거운'은 hot입니다: The water is hot. (The water is heat ✗)",
    usage: "heat up = 데우다: Heat up the soup in the microwave.",
  },
  {
    id: "liquid", word: "liquid", ko: "액체", ipa: "/ˈlɪkwɪd/", pos: "noun / adjective", level: "A2",
    examples: [
      { en: "Water is a liquid at room temperature.", ko: "물은 실온에서 액체이다." },
      { en: "You can't take liquids on the plane.", ko: "비행기에 액체를 가지고 탈 수 없다." },
    ],
    synonyms: ["fluid"], antonyms: ["solid"], collocations: ["a liquid", "liquid soap", "turn into a liquid"],
    mistake: "발음은 [리퀴드] /ˈlɪkwɪd/, 강세는 첫 음절입니다.",
    usage: "물질의 세 상태: solid(고체), liquid(액체), gas(기체).",
  },
  {
    id: "solid", word: "solid", ko: "고체; 단단한", ipa: "/ˈsɑːlɪd/", pos: "noun / adjective", level: "A2",
    examples: [
      { en: "Ice is water in a solid form.", ko: "얼음은 고체 상태의 물이다." },
      { en: "The table is made of solid wood.", ko: "그 탁자는 원목으로 만들어졌다." },
    ],
    synonyms: ["hard"], antonyms: ["liquid"], collocations: ["solid food", "a solid", "solid wood"],
    mistake: "강세는 첫 음절: SOL-id.",
    usage: "아기가 '이유식을 먹기 시작하다'는 start eating solid food라고 합니다.",
  },
  {
    id: "float", word: "float", ko: "(물에) 뜨다", ipa: "/floʊt/", pos: "verb", level: "A2",
    examples: [
      { en: "Wood floats on water.", ko: "나무는 물에 뜬다." },
      { en: "If you relax, you float easily.", ko: "힘을 빼면 쉽게 뜬다." },
    ],
    synonyms: [], antonyms: ["sink"], collocations: ["float on water", "float in the air"],
    mistake: "반대말 sink(가라앉다)는 불규칙: sink - sank - sunk.",
    usage: "Ice floats because it is lighter than water.",
  },
  {
    id: "press", word: "press", ko: "누르다", ipa: "/pres/", pos: "verb", level: "A2",
    examples: [
      { en: "Press the green button to start.", ko: "시작하려면 초록 버튼을 누르세요." },
      { en: "If you press this, the door opens.", ko: "이걸 누르면 문이 열려." },
    ],
    synonyms: ["push"], antonyms: ["release"], collocations: ["press a button", "press and hold", "press Enter"],
    mistake: "버튼은 press / push / hit 모두 쓰지만 설명서에서는 press가 가장 흔합니다.",
    usage: "press and hold = 길게 누르다.",
  },
  {
    id: "remove", word: "remove", ko: "제거하다, 빼다", ipa: "/rɪˈmuːv/", pos: "verb", level: "A2",
    examples: [
      { en: "Remove the plastic before you use it.", ko: "사용하기 전에 비닐을 제거하세요." },
      { en: "Please remove your shoes.", ko: "신발을 벗어 주세요." },
    ],
    synonyms: ["take off", "take out"], antonyms: ["add", "put on"], collocations: ["remove the cover", "remove from the heat", "remove your shoes"],
    mistake: "강세는 둘째 음절: re-MOVE.",
    usage: "일상 대화에서는 take off / take out을 더 자주 쓰고, 안내문에서는 remove를 씁니다.",
  },
  {
    id: "pour", word: "pour", ko: "붓다, 따르다", ipa: "/pɔːr/", pos: "verb", level: "A2",
    examples: [
      { en: "Pour the water into the glass.", ko: "물을 컵에 따르세요." },
      { en: "It's pouring outside!", ko: "밖에 비가 쏟아지고 있어!" },
    ],
    synonyms: [], antonyms: [], collocations: ["pour … into …", "pour a drink", "it's pouring (rain)"],
    mistake: "발음은 [포어] /pɔːr/. poor(가난한)와 거의 같은 소리지만 철자가 다릅니다.",
    usage: "pour A into B = A를 B에 붓다.",
  },
  {
    id: "fill", word: "fill", ko: "채우다", ipa: "/fɪl/", pos: "verb", level: "A2",
    examples: [
      { en: "Fill the pot with water.", ko: "냄비에 물을 채우세요." },
      { en: "Fill in the form, please.", ko: "양식을 작성해 주세요." },
    ],
    synonyms: [], antonyms: ["empty"], collocations: ["fill A with B", "fill up", "fill in a form"],
    mistake: "fill A with B: 채우는 그릇이 목적어입니다 (Fill water in the pot ✗ → Fill the pot with water).",
    usage: "fill in / fill out a form = 서류를 작성하다.",
  },
  {
    id: "warning", word: "warning", ko: "경고, 주의", ipa: "/ˈwɔːrnɪŋ/", pos: "noun", level: "A2",
    examples: [
      { en: "Read the warning on the box.", ko: "상자에 있는 경고 문구를 읽으세요." },
      { en: "Warning: Do not touch. Hot surface.", ko: "주의: 만지지 마세요. 뜨거운 표면." },
    ],
    synonyms: ["caution"], antonyms: [], collocations: ["a warning sign", "without warning", "give a warning"],
    mistake: "동사는 warn: I warned him. (I warninged ✗)",
    usage: "warning sign = 경고 표지판; 위험 신호.",
  },
  {
    id: "emergency-exit", word: "emergency exit", ko: "비상구", ipa: "/ɪˈmɜːrdʒənsi ˌeɡzɪt/", pos: "noun", level: "A2",
    examples: [
      { en: "The emergency exit is at the back of the plane.", ko: "비상구는 비행기 뒤쪽에 있습니다." },
      { en: "If there's a fire, use the emergency exit.", ko: "불이 나면 비상구를 이용하세요." },
    ],
    synonyms: ["fire exit"], antonyms: [], collocations: ["use the emergency exit", "nearest emergency exit", "block the exit"],
    mistake: "exit의 발음은 [엑싯] 또는 [에그짓] 둘 다 씁니다.",
    usage: "안전 안내에서는 the nearest exit(가장 가까운 출구)라는 표현을 자주 씁니다.",
  },
  {
    id: "opinion", word: "opinion", ko: "의견", ipa: "/əˈpɪnjən/", pos: "noun", level: "B1",
    examples: [
      { en: "In my opinion, the city needs more bike lanes.", ko: "내 생각에는 도시에 자전거 도로가 더 필요해." },
      { en: "What's your opinion of the new rules?", ko: "새 규칙에 대한 네 의견은 뭐야?" },
    ],
    synonyms: ["view", "point of view"], antonyms: ["fact"], collocations: ["in my opinion", "a strong opinion", "change your opinion", "opinion of / on …"],
    mistake: "'In my opinion, I think …'는 같은 말을 반복합니다. In my opinion, … 또는 I think … 하나만 쓰세요.",
    usage: "의견을 물을 때: What's your opinion on …? / What do you think about …?",
  },
  {
    id: "agree", word: "agree", ko: "동의하다", ipa: "/əˈɡriː/", pos: "verb", level: "B1",
    examples: [
      { en: "I agree with you about the plan.", ko: "그 계획에 대해서는 네 말에 동의해." },
      { en: "We all agreed to meet on Friday.", ko: "우리는 모두 금요일에 만나기로 합의했다." },
    ],
    synonyms: ["accept", "go along with"], antonyms: ["disagree"], collocations: ["agree with someone", "agree on/about something", "agree to do", "I totally agree"],
    mistake: "agree는 동사입니다: I agree. (I am agree ✗)",
    usage: "사람·의견에는 agree with, 주제에는 agree on/about, 제안에는 agree to.",
  },
  {
    id: "disagree", word: "disagree", ko: "동의하지 않다, 반대하다", ipa: "/ˌdɪsəˈɡriː/", pos: "verb", level: "B1",
    examples: [
      { en: "I'm afraid I disagree with that.", ko: "유감이지만 그 말에는 동의하지 않아요." },
      { en: "My parents often disagree about money.", ko: "부모님은 돈 문제로 자주 의견이 갈린다." },
    ],
    synonyms: ["object", "differ"], antonyms: ["agree"], collocations: ["strongly disagree", "disagree with …", "I'm afraid I disagree"],
    mistake: "I don't agree.도 맞지만, 정중하게는 I'm afraid I disagree. / I see your point, but …를 씁니다.",
    usage: "명사는 disagreement: We had a disagreement.",
  },
  {
    id: "point", word: "point", ko: "요점, 주장; 가리키다", ipa: "/pɔɪnt/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "That's a good point.", ko: "좋은 지적이야." },
      { en: "I see your point, but I still disagree.", ko: "무슨 말인지 알겠지만 그래도 동의하지 않아." },
    ],
    synonyms: ["argument", "idea"], antonyms: [], collocations: ["a good point", "make a point", "I see your point", "the point is …"],
    mistake: "'포인트'처럼 '핵심'의 뜻으로만 쓰지 않고, 상대의 주장을 인정할 때 자주 씁니다: Fair point.",
    usage: "What's the point? = 그게 무슨 소용이야?",
  },
  {
    id: "argue", word: "argue", ko: "주장하다; 말다툼하다", ipa: "/ˈɑːrɡjuː/", pos: "verb", level: "B1",
    examples: [
      { en: "Some people argue that social media is harmful.", ko: "어떤 사람들은 소셜 미디어가 해롭다고 주장한다." },
      { en: "My brother and I argue about everything.", ko: "형과 나는 모든 것에 대해 말다툼한다." },
    ],
    synonyms: ["claim", "fight (말다툼)"], antonyms: ["agree"], collocations: ["argue that …", "argue with someone", "argue about …"],
    mistake: "명사는 argument (e 빠짐): an argument (arguement ✗).",
    usage: "글에서 argue that은 '논리적으로 주장하다', 대화에서 argue with는 '다투다'.",
  },
  {
    id: "believe", word: "believe", ko: "믿다, (~라고) 생각하다", ipa: "/bɪˈliːv/", pos: "verb", level: "B1",
    examples: [
      { en: "I strongly believe that education should be free.", ko: "나는 교육이 무료여야 한다고 강하게 믿는다." },
      { en: "I can't believe it!", ko: "믿을 수가 없어!" },
    ],
    synonyms: ["think", "feel"], antonyms: ["doubt"], collocations: ["strongly believe", "believe that …", "believe in …"],
    mistake: "believe in은 '존재나 가치를 믿다': I believe in you. / Do you believe in ghosts?",
    usage: "I believe … 는 I think …보다 강하고 격식 있는 의견 표현입니다.",
  },
  {
    id: "crime", word: "crime", ko: "범죄", ipa: "/kraɪm/", pos: "noun", level: "B1",
    examples: [
      { en: "Crime has fallen in our neighborhood.", ko: "우리 동네의 범죄가 줄었다." },
      { en: "Stealing is a crime.", ko: "훔치는 것은 범죄다." },
    ],
    synonyms: ["offense"], antonyms: [], collocations: ["commit a crime", "the crime rate", "fight crime", "a serious crime"],
    mistake: "'범죄를 저지르다'는 commit a crime입니다 (do a crime ✗).",
    usage: "범죄자는 criminal, 범죄율은 the crime rate.",
  },
  {
    id: "unemployment", word: "unemployment", ko: "실업", ipa: "/ˌʌnɪmˈplɔɪmənt/", pos: "noun", level: "B1",
    examples: [
      { en: "Youth unemployment is a big problem.", ko: "청년 실업은 큰 문제다." },
      { en: "Unemployment went up last year.", ko: "작년에 실업률이 올랐다." },
    ],
    synonyms: ["joblessness"], antonyms: ["employment"], collocations: ["youth unemployment", "high unemployment", "the unemployment rate"],
    mistake: "셀 수 없는 명사: an unemployment ✗. 사람은 unemployed (형용사): He's unemployed.",
    usage: "employ(고용하다) → employment(고용) → unemployment(실업).",
  },
  {
    id: "homeless", word: "homeless", ko: "노숙자의, 집 없는", ipa: "/ˈhoʊmləs/", pos: "adjective", level: "B1",
    examples: [
      { en: "The charity helps homeless people.", ko: "그 자선 단체는 노숙인을 돕는다." },
      { en: "More families are becoming homeless.", ko: "집을 잃는 가족이 늘고 있다." },
    ],
    synonyms: ["without a home"], antonyms: [], collocations: ["homeless people", "the homeless", "homeless shelter"],
    mistake: "형용사이므로 'a homeless'라고 하지 않고 a homeless person이라고 합니다.",
    usage: "the homeless = 노숙인들 (집단). 요즘은 people experiencing homelessness라고도 합니다.",
  },
  {
    id: "equality", word: "equality", ko: "평등", ipa: "/iˈkwɑːləti/", pos: "noun", level: "B1",
    examples: [
      { en: "We believe in equality for everyone.", ko: "우리는 모두를 위한 평등을 믿는다." },
      { en: "Gender equality is important at work.", ko: "직장에서 성평등은 중요하다." },
    ],
    synonyms: ["fairness"], antonyms: ["inequality"], collocations: ["gender equality", "equality of opportunity", "fight for equality"],
    mistake: "강세는 둘째 음절: e-QUAL-i-ty. 형용사 EQUal과 강세 위치가 다릅니다.",
    usage: "형용사는 equal: All people are equal.",
  },
  {
    id: "solution", word: "solution", ko: "해결책", ipa: "/səˈluːʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "We need to find a solution to this problem.", ko: "이 문제의 해결책을 찾아야 한다." },
      { en: "Public transport is one solution to traffic.", ko: "대중교통은 교통 체증의 한 가지 해결책이다." },
    ],
    synonyms: ["answer", "fix"], antonyms: ["problem"], collocations: ["a solution to …", "find a solution", "a simple solution"],
    mistake: "해결책의 대상 앞에는 to: a solution to the problem (for도 쓰지만 to가 기본).",
    usage: "동사는 solve: solve a problem.",
  },
  {
    id: "issue", word: "issue", ko: "문제, 쟁점", ipa: "/ˈɪʃuː/", pos: "noun", level: "B1",
    examples: [
      { en: "Climate change is an important issue.", ko: "기후 변화는 중요한 쟁점이다." },
      { en: "Do you have any issues with the plan?", ko: "그 계획에 문제가 있나요?" },
    ],
    synonyms: ["problem", "matter", "topic"], antonyms: [], collocations: ["a social issue", "an important issue", "deal with an issue"],
    mistake: "발음은 [이슈] /ˈɪʃuː/, '잇슈'처럼 끊지 않습니다.",
    usage: "problem보다 부드럽고 토론 주제를 말할 때 자주 씁니다: social issues.",
  },
  {
    id: "environment", word: "environment", ko: "환경", ipa: "/ɪnˈvaɪrənmənt/", pos: "noun", level: "B1",
    examples: [
      { en: "We need to protect the environment.", ko: "우리는 환경을 보호해야 한다." },
      { en: "Plastic is bad for the environment.", ko: "플라스틱은 환경에 해롭다." },
    ],
    synonyms: ["nature"], antonyms: [], collocations: ["protect the environment", "harm the environment", "environmentally friendly"],
    mistake: "자연환경을 말할 때는 보통 the environment (the 필요).",
    usage: "형용사는 environmental: environmental problems.",
  },
  {
    id: "recycle", word: "recycle", ko: "재활용하다", ipa: "/ˌriːˈsaɪkəl/", pos: "verb", level: "B1",
    examples: [
      { en: "We recycle paper, glass and cans.", ko: "우리는 종이, 유리, 캔을 재활용한다." },
      { en: "This bottle is made from recycled plastic.", ko: "이 병은 재활용 플라스틱으로 만들어졌다." },
    ],
    synonyms: ["reuse"], antonyms: ["throw away"], collocations: ["recycle bottles", "recycled paper", "recycling bin"],
    mistake: "'분리수거'는 recycling / sorting the rubbish라고 합니다.",
    usage: "명사는 recycling: Recycling is easy here.",
  },
  {
    id: "waste", word: "waste", ko: "쓰레기, 낭비; 낭비하다", ipa: "/weɪst/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "Restaurants produce a lot of food waste.", ko: "식당은 음식물 쓰레기를 많이 만든다." },
      { en: "Don't waste water.", ko: "물을 낭비하지 마." },
    ],
    synonyms: ["rubbish", "trash", "garbage"], antonyms: ["save"], collocations: ["food waste", "a waste of time", "waste money", "reduce waste"],
    mistake: "waist(허리)와 발음이 같습니다. 철자를 구별하세요.",
    usage: "It's a waste of time. = 시간 낭비야.",
  },
  {
    id: "plastic", word: "plastic", ko: "플라스틱", ipa: "/ˈplæstɪk/", pos: "noun / adjective", level: "B1",
    examples: [
      { en: "Many cafes don't use plastic straws anymore.", ko: "많은 카페가 더 이상 플라스틱 빨대를 쓰지 않는다." },
      { en: "There's too much plastic in the ocean.", ko: "바다에 플라스틱이 너무 많다." },
    ],
    synonyms: [], antonyms: [], collocations: ["plastic bag", "single-use plastic", "plastic waste"],
    mistake: "'비닐봉지'는 plastic bag입니다 (vinyl bag ✗).",
    usage: "물질로서의 plastic은 셀 수 없는 명사: too much plastic.",
  },
  {
    id: "climate", word: "climate", ko: "기후", ipa: "/ˈklaɪmət/", pos: "noun", level: "B1",
    examples: [
      { en: "Climate change is a global problem.", ko: "기후 변화는 세계적인 문제다." },
      { en: "Korea has a mild climate in spring.", ko: "한국은 봄에 온화한 기후다." },
    ],
    synonyms: [], antonyms: [], collocations: ["climate change", "a warm climate", "climate crisis"],
    mistake: "weather는 하루하루의 날씨, climate는 장기적인 기후입니다.",
    usage: "발음은 [클라이밋] /ˈklaɪmət/, '클라이메이트'가 아닙니다.",
  },
  {
    id: "protect", word: "protect", ko: "보호하다", ipa: "/prəˈtekt/", pos: "verb", level: "B1",
    examples: [
      { en: "Sunscreen protects your skin.", ko: "선크림은 피부를 보호한다." },
      { en: "We must protect endangered animals.", ko: "우리는 멸종 위기 동물을 보호해야 한다." },
    ],
    synonyms: ["save", "defend"], antonyms: ["harm", "damage"], collocations: ["protect from …", "protect the environment", "protected area"],
    mistake: "'~로부터 보호하다'는 protect A from B입니다 (protect A of B ✗).",
    usage: "명사는 protection: environmental protection.",
  },
  {
    id: "cause", word: "cause", ko: "원인; 일으키다", ipa: "/kɔːz/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "Cars cause air pollution.", ko: "자동차는 대기 오염을 일으킨다." },
      { en: "What was the cause of the fire?", ko: "화재의 원인은 무엇이었나요?" },
    ],
    synonyms: ["lead to", "reason"], antonyms: ["effect", "result"], collocations: ["cause problems", "the main cause of …", "cause damage"],
    mistake: "because(때문에)와 철자·뜻을 혼동하지 마세요.",
    usage: "cause A to do: The rain caused the river to flood.",
  },
  {
    id: "effect", word: "effect", ko: "영향, 효과, 결과", ipa: "/ɪˈfekt/", pos: "noun", level: "B1",
    examples: [
      { en: "Plastic has a terrible effect on sea life.", ko: "플라스틱은 해양 생물에 끔찍한 영향을 준다." },
      { en: "The medicine had no effect.", ko: "그 약은 효과가 없었다." },
    ],
    synonyms: ["result", "impact"], antonyms: ["cause"], collocations: ["have an effect on …", "side effects", "a positive/negative effect"],
    mistake: "effect는 명사, affect는 동사: It affects us. / It has an effect on us.",
    usage: "cause and effect = 원인과 결과.",
  },
  {
    id: "affect", word: "affect", ko: "영향을 미치다", ipa: "/əˈfekt/", pos: "verb", level: "B1",
    examples: [
      { en: "Climate change affects everyone.", ko: "기후 변화는 모두에게 영향을 미친다." },
      { en: "Lack of sleep affects your memory.", ko: "수면 부족은 기억력에 영향을 준다." },
    ],
    synonyms: ["influence", "impact"], antonyms: [], collocations: ["seriously affect", "be affected by …", "affect health"],
    mistake: "affect 뒤에는 on을 쓰지 않습니다: affect the environment (affect on ✗).",
    usage: "동사 affect = 명사구 have an effect on.",
  },
  {
    id: "risk", word: "risk", ko: "위험, 위험 요소", ipa: "/rɪsk/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "Smoking increases the risk of cancer.", ko: "흡연은 암의 위험을 높인다." },
      { en: "Don't take any risks.", ko: "위험을 감수하지 마." },
    ],
    synonyms: ["danger", "chance"], antonyms: ["safety"], collocations: ["take a risk", "at risk", "the risk of …", "high risk"],
    mistake: "danger는 위험 자체, risk는 나쁜 일이 일어날 가능성에 가깝습니다.",
    usage: "be at risk = 위험에 처해 있다: Many species are at risk.",
  },
  {
    id: "prevent", word: "prevent", ko: "막다, 예방하다", ipa: "/prɪˈvent/", pos: "verb", level: "B1",
    examples: [
      { en: "Washing your hands prevents illness.", ko: "손을 씻으면 질병을 예방한다." },
      { en: "The wall prevents the river from flooding.", ko: "그 벽은 강이 범람하는 것을 막는다." },
    ],
    synonyms: ["stop", "avoid"], antonyms: ["cause", "allow"], collocations: ["prevent A from -ing", "prevent accidents", "prevent disease"],
    mistake: "prevent A from -ing: prevent people from driving (prevent people to drive ✗).",
    usage: "명사는 prevention: Prevention is better than cure.",
  },
  {
    id: "result", word: "result", ko: "결과", ipa: "/rɪˈzʌlt/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "As a result, the air became cleaner.", ko: "그 결과 공기가 깨끗해졌다." },
      { en: "The results of the test were good.", ko: "시험 결과가 좋았다." },
    ],
    synonyms: ["outcome", "consequence"], antonyms: ["cause"], collocations: ["as a result", "the result of …", "result in …"],
    mistake: "result in은 '~을 낳다', result from은 '~에서 비롯되다'로 방향이 반대입니다.",
    usage: "As a result, … 는 결과를 연결하는 격식 있는 표현입니다.",
  },
  {
    id: "object", word: "object", ko: "물건, 사물", ipa: "/ˈɑːbdʒɪkt/", pos: "noun", level: "B1",
    examples: [
      { en: "What's this strange object on the table?", ko: "탁자 위의 이 이상한 물건은 뭐야?" },
      { en: "The museum has objects from 3,000 years ago.", ko: "그 박물관에는 3,000년 전의 물건들이 있다." },
    ],
    synonyms: ["thing", "item"], antonyms: [], collocations: ["a strange object", "everyday objects", "a sharp object"],
    mistake: "동사 obJECT(반대하다)는 강세가 둘째 음절입니다. 명사는 OBject.",
    usage: "대화에서는 thing을 더 자주 쓰고, 설명문에서는 object를 씁니다.",
  },
  {
    id: "material", word: "material", ko: "재료, 소재", ipa: "/məˈtɪriəl/", pos: "noun", level: "B1",
    examples: [
      { en: "What material is this bag made of?", ko: "이 가방은 무슨 소재로 만들었어?" },
      { en: "Bamboo is a strong, light material.", ko: "대나무는 튼튼하고 가벼운 소재다." },
    ],
    synonyms: ["substance", "fabric (천)"], antonyms: [], collocations: ["made of … material", "building materials", "natural materials"],
    mistake: "'~로 만들어진'은 be made of / from: It's made of wood.",
    usage: "made of는 재료가 보이는 경우, made from은 재료가 변한 경우: Paper is made from wood.",
  },
  {
    id: "shape", word: "shape", ko: "모양", ipa: "/ʃeɪp/", pos: "noun", level: "B1",
    examples: [
      { en: "It's a box in the shape of a heart.", ko: "하트 모양의 상자야." },
      { en: "What shape is it? It's round.", ko: "어떤 모양이야? 동그래." },
    ],
    synonyms: ["form"], antonyms: [], collocations: ["in the shape of …", "round / square shape", "in good shape (건강한)"],
    mistake: "'모양이 뭐야?'는 What shape is it? (What is the shape? 도 가능하지만 덜 자연스러움).",
    usage: "be in good shape = 몸 상태가 좋다.",
  },
  {
    id: "handle", word: "handle", ko: "손잡이; 다루다", ipa: "/ˈhændəl/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "The handle of the cup is broken.", ko: "컵 손잡이가 부러졌다." },
      { en: "She handles stress very well.", ko: "그녀는 스트레스를 아주 잘 다룬다." },
    ],
    synonyms: ["grip (손잡이)", "deal with (다루다)"], antonyms: [], collocations: ["door handle", "handle with care", "handle a problem"],
    mistake: "자동차 '핸들'은 steering wheel입니다 (handle ✗).",
    usage: "Handle with care. = 취급 주의.",
  },
  {
    id: "device", word: "device", ko: "기기, 장치", ipa: "/dɪˈvaɪs/", pos: "noun", level: "B1",
    examples: [
      { en: "Please turn off all electronic devices.", ko: "모든 전자 기기를 꺼 주세요." },
      { en: "This small device measures your heart rate.", ko: "이 작은 기기는 심박수를 측정한다." },
    ],
    synonyms: ["gadget", "machine"], antonyms: [], collocations: ["electronic device", "mobile device", "a useful device"],
    mistake: "devise(고안하다, 동사)와 철자를 구별하세요. 명사는 device.",
    usage: "발음은 [디바이스], 강세는 둘째 음절.",
  },
  {
    id: "tool", word: "tool", ko: "도구, 연장", ipa: "/tuːl/", pos: "noun", level: "B1",
    examples: [
      { en: "A hammer is a tool for hitting nails.", ko: "망치는 못을 박는 도구다." },
      { en: "The internet is a great tool for learning.", ko: "인터넷은 훌륭한 학습 도구다." },
    ],
    synonyms: ["instrument", "equipment"], antonyms: [], collocations: ["a tool for -ing", "a useful tool", "tool box"],
    mistake: "a tool for + -ing / a tool to + 동사원형 둘 다 가능: a tool for cutting / a tool to cut.",
    usage: "비유적으로 '수단'이라는 뜻으로도 자주 씁니다.",
  },
  {
    id: "invent", word: "invent", ko: "발명하다", ipa: "/ɪnˈvent/", pos: "verb", level: "B1",
    examples: [
      { en: "Who invented the telephone?", ko: "누가 전화기를 발명했나요?" },
      { en: "King Sejong invented Hangeul.", ko: "세종대왕이 한글을 창제했다." },
    ],
    synonyms: ["create", "come up with"], antonyms: [], collocations: ["invent a machine", "invented by …", "invent an excuse"],
    mistake: "discover(이미 있던 것을 발견하다)와 다릅니다: invent the light bulb / discover a new planet.",
    usage: "invent an excuse = 핑계를 지어내다.",
  },
  {
    id: "invention", word: "invention", ko: "발명(품)", ipa: "/ɪnˈvenʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "The printing press was an amazing invention.", ko: "인쇄기는 놀라운 발명품이었다." },
      { en: "What's the most useful invention in history?", ko: "역사상 가장 유용한 발명품은 뭘까?" },
    ],
    synonyms: ["creation"], antonyms: [], collocations: ["a great invention", "a recent invention", "the invention of …"],
    mistake: "-tion으로 끝나는 명사는 -tion 바로 앞 음절에 강세: in-VEN-tion.",
    usage: "발명가는 inventor.",
  },
  {
    id: "discover", word: "discover", ko: "발견하다", ipa: "/dɪˈskʌvər/", pos: "verb", level: "B1",
    examples: [
      { en: "Scientists discovered a new type of fish.", ko: "과학자들이 새로운 종류의 물고기를 발견했다." },
      { en: "I discovered a great café near my office.", ko: "회사 근처에서 좋은 카페를 발견했어." },
    ],
    synonyms: ["find", "find out"], antonyms: ["hide", "lose"], collocations: ["discover a cure", "discover that …", "newly discovered"],
    mistake: "invent와 구별: 이미 존재하던 것은 discover, 새로 만든 것은 invent.",
    usage: "명사는 discovery: an important discovery.",
  },
  {
    id: "design", word: "design", ko: "디자인; 설계하다", ipa: "/dɪˈzaɪn/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "She designed her own house.", ko: "그녀는 자기 집을 직접 설계했다." },
      { en: "I love the simple design of this chair.", ko: "이 의자의 단순한 디자인이 좋아." },
    ],
    synonyms: ["plan", "create"], antonyms: [], collocations: ["design a product", "simple design", "be designed for …"],
    mistake: "강세는 둘째 음절: de-SIGN. g는 묵음입니다.",
    usage: "be designed to + 동사 = ~하도록 설계되다.",
  },
  {
    id: "develop", word: "develop", ko: "개발하다, 발전하다", ipa: "/dɪˈveləp/", pos: "verb", level: "B1",
    examples: [
      { en: "The company is developing a new app.", ko: "그 회사는 새로운 앱을 개발하고 있다." },
      { en: "Her English has developed a lot.", ko: "그녀의 영어는 많이 발전했다." },
    ],
    synonyms: ["create", "improve", "grow"], antonyms: [], collocations: ["develop a product", "develop skills", "developing countries"],
    mistake: "강세는 둘째 음절: de-VEL-op. '디벨롭'이 아니라 [디벨럽].",
    usage: "명사는 development.",
  },
  {
    id: "electricity", word: "electricity", ko: "전기", ipa: "/ɪˌlekˈtrɪsəti/", pos: "noun", level: "B1",
    examples: [
      { en: "Life without electricity would be very hard.", ko: "전기 없는 삶은 매우 힘들 것이다." },
      { en: "This car runs on electricity.", ko: "이 차는 전기로 달린다." },
    ],
    synonyms: ["power"], antonyms: [], collocations: ["use electricity", "run on electricity", "electricity bill"],
    mistake: "셀 수 없는 명사: an electricity ✗. 형용사는 electric / electrical.",
    usage: "강세는 셋째 음절: e-lec-TRI-ci-ty.",
  },
  {
    id: "promotion", word: "promotion", ko: "승진; 판촉", ipa: "/prəˈmoʊʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "She's just got a promotion at work.", ko: "그녀는 막 회사에서 승진했다." },
      { en: "There's a special promotion on drinks this week.", ko: "이번 주에 음료 특별 할인 행사가 있다." },
    ],
    synonyms: ["advancement"], antonyms: ["demotion"], collocations: ["get a promotion", "be promoted to …", "a sales promotion"],
    mistake: "'승진하다'는 get a promotion / be promoted (promote는 '승진시키다').",
    usage: "He was promoted to manager. = 그는 매니저로 승진했다.",
  },
  {
    id: "get-married", word: "get married", ko: "결혼하다", ipa: "/ɡet ˈmærid/", pos: "phrase", level: "B1",
    examples: [
      { en: "They got married in 2019.", ko: "그들은 2019년에 결혼했다." },
      { en: "My sister is getting married next month.", ko: "언니가 다음 달에 결혼한다." },
    ],
    synonyms: ["marry"], antonyms: ["get divorced"], collocations: ["get married to someone", "be married", "a married couple"],
    mistake: "'~와 결혼하다'는 marry someone / get married to someone (marry with ✗).",
    usage: "상태는 be married: They've been married for ten years.",
  },
  {
    id: "settle-down", word: "settle down", ko: "정착하다, 자리를 잡다", ipa: "/ˈsetəl ˈdaʊn/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "After years of travelling, he settled down in Jeju.", ko: "수년간 여행한 뒤 그는 제주에 정착했다." },
      { en: "I'm not ready to settle down yet.", ko: "아직 정착할 준비가 안 됐어." },
    ],
    synonyms: ["settle"], antonyms: ["move around"], collocations: ["settle down in …", "settle down and have a family"],
    mistake: "'진정하다'라는 뜻도 있습니다: Settle down, everyone! (조용히 해!)",
    usage: "결혼하고 한곳에 자리 잡는다는 뜻으로 자주 씁니다.",
  },
  {
    id: "raise", word: "raise", ko: "(아이를) 키우다; 올리다", ipa: "/reɪz/", pos: "verb", level: "B1",
    examples: [
      { en: "She raised three children on her own.", ko: "그녀는 혼자서 세 아이를 키웠다." },
      { en: "Raise your hand if you have a question.", ko: "질문이 있으면 손을 드세요." },
    ],
    synonyms: ["bring up"], antonyms: ["lower"], collocations: ["raise a family", "raise money", "raise your hand"],
    mistake: "raise는 목적어가 필요(올리다), rise는 목적어 없음(오르다): Prices rose. / They raised prices.",
    usage: "be raised in … = ~에서 자라다: I was raised in Daegu.",
  },
  {
    id: "memorable", word: "memorable", ko: "기억에 남는", ipa: "/ˈmemərəbəl/", pos: "adjective", level: "B1",
    examples: [
      { en: "It was the most memorable trip of my life.", ko: "내 인생에서 가장 기억에 남는 여행이었다." },
      { en: "Her speech was short but memorable.", ko: "그녀의 연설은 짧았지만 기억에 남았다." },
    ],
    synonyms: ["unforgettable"], antonyms: ["forgettable"], collocations: ["a memorable day", "the most memorable …", "memorable moments"],
    mistake: "강세는 첫 음절: MEM-o-ra-ble.",
    usage: "명사는 memory: a happy memory.",
  },
  {
    id: "turning-point", word: "turning point", ko: "전환점", ipa: "/ˈtɜːrnɪŋ ˌpɔɪnt/", pos: "noun", level: "B1",
    examples: [
      { en: "Moving to Canada was a turning point in my life.", ko: "캐나다로 이사한 것이 내 인생의 전환점이었다." },
      { en: "That game was the turning point of the season.", ko: "그 경기가 시즌의 전환점이었다." },
    ],
    synonyms: ["milestone", "key moment"], antonyms: [], collocations: ["a turning point in …", "the turning point of …", "reach a turning point"],
    mistake: "강세는 TURNing에: TURNing point.",
    usage: "인생 이야기, 성취 이야기에서 자주 씁니다.",
  },
  {
    id: "produce", word: "produce", ko: "생산하다", ipa: "/prəˈduːs/", pos: "verb", level: "B1",
    examples: [
      { en: "This factory produces 500 cars a day.", ko: "이 공장은 하루에 자동차 500대를 생산한다." },
      { en: "Korea produces a lot of rice.", ko: "한국은 쌀을 많이 생산한다." },
    ],
    synonyms: ["make", "manufacture"], antonyms: ["consume"], collocations: ["produce goods", "produce electricity", "be produced in …"],
    mistake: "명사 PROduce(농산물)는 강세가 첫 음절, 동사 proDUCE는 둘째 음절.",
    usage: "명사 production(생산), product(제품).",
  },
  {
    id: "product", word: "product", ko: "제품, 상품", ipa: "/ˈprɑːdʌkt/", pos: "noun", level: "B1",
    examples: [
      { en: "Our new product will be launched next month.", ko: "우리 신제품은 다음 달에 출시된다." },
      { en: "These products are made from recycled materials.", ko: "이 제품들은 재활용 재료로 만들어졌다." },
    ],
    synonyms: ["goods", "item"], antonyms: [], collocations: ["a new product", "launch a product", "dairy products"],
    mistake: "강세는 첫 음절: PROD-uct.",
    usage: "dairy products = 유제품, beauty products = 미용 제품.",
  },
  {
    id: "manufacture", word: "manufacture", ko: "(공장에서) 제조하다", ipa: "/ˌmænjəˈfæktʃər/", pos: "verb / noun", level: "B1",
    examples: [
      { en: "The company manufactures phone parts.", ko: "그 회사는 휴대폰 부품을 제조한다." },
      { en: "Most toys are manufactured in Asia.", ko: "대부분의 장난감은 아시아에서 제조된다." },
    ],
    synonyms: ["produce", "make"], antonyms: [], collocations: ["be manufactured in …", "manufacturing industry", "manufacturer"],
    mistake: "강세는 셋째 음절: man-u-FAC-ture.",
    usage: "manufacturer = 제조업체.",
  },
  {
    id: "export", word: "export", ko: "수출하다; 수출(품)", ipa: "/ɪkˈspɔːrt/ (v), /ˈekspɔːrt/ (n)", pos: "verb / noun", level: "B1",
    examples: [
      { en: "Korea exports cars and ships.", ko: "한국은 자동차와 배를 수출한다." },
      { en: "Semiconductors are Korea's biggest export.", ko: "반도체는 한국의 최대 수출품이다." },
    ],
    synonyms: ["sell abroad"], antonyms: ["import"], collocations: ["export to …", "be exported to …", "a major export"],
    mistake: "동사 exPORT, 명사 EXport: 강세 위치로 품사를 구별합니다.",
    usage: "export A to B = A를 B로 수출하다.",
  },
  {
    id: "import", word: "import", ko: "수입하다; 수입(품)", ipa: "/ɪmˈpɔːrt/ (v), /ˈɪmpɔːrt/ (n)", pos: "verb / noun", level: "B1",
    examples: [
      { en: "Korea imports most of its oil.", ko: "한국은 석유 대부분을 수입한다." },
      { en: "These bananas are imported from the Philippines.", ko: "이 바나나는 필리핀에서 수입된다." },
    ],
    synonyms: ["buy from abroad"], antonyms: ["export"], collocations: ["import from …", "be imported from …", "imported goods"],
    mistake: "동사 imPORT, 명사 IMport.",
    usage: "import A from B = B에서 A를 수입하다.",
  },
  {
    id: "assemble", word: "assemble", ko: "조립하다; 모이다", ipa: "/əˈsembəl/", pos: "verb", level: "B1",
    examples: [
      { en: "The cars are assembled by robots.", ko: "자동차는 로봇이 조립한다." },
      { en: "It took me two hours to assemble the desk.", ko: "책상을 조립하는 데 두 시간 걸렸다." },
    ],
    synonyms: ["put together", "build"], antonyms: ["take apart"], collocations: ["assemble furniture", "be assembled in …", "assembly line"],
    mistake: "일상 대화에서는 put together를 더 자주 씁니다.",
    usage: "assembly line = 조립 라인.",
  },
  {
    id: "steal", word: "steal", ko: "훔치다", ipa: "/stiːl/", pos: "verb", level: "B1",
    examples: [
      { en: "Someone stole my bike last night.", ko: "어젯밤 누가 내 자전거를 훔쳐 갔다." },
      { en: "My wallet was stolen on the bus.", ko: "버스에서 지갑을 도둑맞았다." },
    ],
    synonyms: ["take", "rob (사람·장소)"], antonyms: ["return"], collocations: ["steal money", "be stolen", "stolen car"],
    mistake: "steal + 물건 / rob + 사람·장소: They stole my phone. / They robbed a bank.",
    usage: "불규칙 동사: steal - stole - stolen.",
  },
  {
    id: "arrest", word: "arrest", ko: "체포하다; 체포", ipa: "/əˈrest/", pos: "verb / noun", level: "B1",
    examples: [
      { en: "The police arrested two men.", ko: "경찰이 두 남자를 체포했다." },
      { en: "He was arrested for drunk driving.", ko: "그는 음주 운전으로 체포되었다." },
    ],
    synonyms: ["catch", "detain"], antonyms: ["release"], collocations: ["be arrested for …", "under arrest", "make an arrest"],
    mistake: "'~혐의로 체포되다'는 be arrested for + 명사/-ing.",
    usage: "You're under arrest! = 당신을 체포합니다!",
  },
  {
    id: "thief", word: "thief", ko: "도둑", ipa: "/θiːf/", pos: "noun", level: "B1",
    examples: [
      { en: "The thief ran away with my bag.", ko: "도둑이 내 가방을 들고 도망갔다." },
      { en: "Thieves broke into the shop last night.", ko: "어젯밤 도둑들이 가게에 침입했다." },
    ],
    synonyms: ["robber", "burglar (주거 침입)"], antonyms: [], collocations: ["a car thief", "catch a thief", "thieves"],
    mistake: "복수형은 thieves (f → ves).",
    usage: "th는 /θ/ [쓰]: thief [씨프].",
  },
  {
    id: "robbery", word: "robbery", ko: "강도 (사건)", ipa: "/ˈrɑːbəri/", pos: "noun", level: "B1",
    examples: [
      { en: "There was a robbery at the bank yesterday.", ko: "어제 은행에서 강도 사건이 있었다." },
      { en: "The robbery was caught on camera.", ko: "그 강도 사건은 카메라에 찍혔다." },
    ],
    synonyms: ["theft", "burglary"], antonyms: [], collocations: ["a bank robbery", "armed robbery", "commit a robbery"],
    mistake: "rob(동사) → robber(사람) → robbery(사건).",
    usage: "rob + 사람/장소: They robbed the bank.",
  },
  {
    id: "suspect", word: "suspect", ko: "용의자; 의심하다", ipa: "/ˈsʌspekt/ (n), /səˈspekt/ (v)", pos: "noun / verb", level: "B1",
    examples: [
      { en: "The police are looking for a suspect.", ko: "경찰은 용의자를 찾고 있다." },
      { en: "I suspect he's lying.", ko: "그가 거짓말을 하고 있다고 의심돼." },
    ],
    synonyms: ["accused"], antonyms: ["witness"], collocations: ["the main suspect", "suspect someone of …", "arrest a suspect"],
    mistake: "명사 SUSpect, 동사 susPECT: 강세로 품사를 구별합니다.",
    usage: "suspect A of B = A를 B 혐의로 의심하다.",
  },
  {
    id: "victim", word: "victim", ko: "피해자, 희생자", ipa: "/ˈvɪktɪm/", pos: "noun", level: "B1",
    examples: [
      { en: "The victim was taken to hospital.", ko: "피해자는 병원으로 옮겨졌다." },
      { en: "Thousands were victims of the flood.", ko: "수천 명이 홍수의 피해자였다." },
    ],
    synonyms: ["casualty"], antonyms: ["attacker"], collocations: ["the victim of …", "crime victims", "fall victim to …"],
    mistake: "발음은 [빅팀] /ˈvɪktɪm/.",
    usage: "be the victim of a crime = 범죄의 피해자가 되다.",
  },
  {
    id: "childhood", word: "childhood", ko: "어린 시절", ipa: "/ˈtʃaɪldhʊd/", pos: "noun", level: "B1",
    examples: [
      { en: "I had a very happy childhood.", ko: "나는 아주 행복한 어린 시절을 보냈다." },
      { en: "We have been friends since childhood.", ko: "우리는 어릴 때부터 친구였다." },
    ],
    synonyms: ["early years"], antonyms: ["adulthood"], collocations: ["a happy childhood", "childhood memories", "since childhood"],
    mistake: "'어린 시절에'는 in my childhood보다 when I was a child / when I was little이 더 자연스럽습니다.",
    usage: "childhood friend = 어릴 적 친구, childhood dream = 어릴 적 꿈.",
  },
  {
    id: "naughty", word: "naughty", ko: "버릇없는, 장난이 심한", ipa: "/ˈnɔːti/", pos: "adjective", level: "B1",
    examples: [
      { en: "I was a naughty kid. I always broke things.", ko: "나는 말썽꾸러기였다. 늘 물건을 깨뜨렸다." },
      { en: "Don't be naughty, or you won't get any dessert.", ko: "말썽 부리지 마, 안 그러면 디저트 없어." },
    ],
    synonyms: ["badly behaved", "mischievous"], antonyms: ["well-behaved", "good"], collocations: ["a naughty child", "naughty behaviour"],
    mistake: "주로 아이에게 씁니다. 어른에게 쓰면 농담이거나 다른 뜻으로 들릴 수 있어요.",
    usage: "발음: [노티], gh는 소리 나지 않습니다.",
  },
  {
    id: "strict", word: "strict", ko: "엄격한, 엄한", ipa: "/strɪkt/", pos: "adjective", level: "B1",
    examples: [
      { en: "My parents were very strict about bedtime.", ko: "부모님은 잠자는 시간에 아주 엄하셨다." },
      { en: "The school has strict rules.", ko: "그 학교는 규칙이 엄격하다." },
    ],
    synonyms: ["firm", "tough"], antonyms: ["easy-going", "relaxed"], collocations: ["strict parents", "strict rules", "be strict with someone", "be strict about something"],
    mistake: "사람에게는 strict with, 일에는 strict about: strict with children / strict about homework.",
    usage: "strictly = 엄격하게: Smoking is strictly prohibited.",
  },
  {
    id: "tease", word: "tease", ko: "놀리다", ipa: "/tiːz/", pos: "verb", level: "B1",
    examples: [
      { en: "My older brother used to tease me about my glasses.", ko: "형은 내 안경 가지고 날 놀리곤 했다." },
      { en: "Stop teasing your sister!", ko: "동생 그만 놀려!" },
    ],
    synonyms: ["make fun of", "joke about"], antonyms: ["compliment"], collocations: ["tease someone about something", "be teased at school"],
    mistake: "'~을 가지고 놀리다'는 tease someone about …: He teased me about my accent.",
    usage: "가벼운 장난부터 괴롭힘까지 다 쓰입니다. 심한 괴롭힘은 bully.",
  },
  {
    id: "grow-up", word: "grow up", ko: "자라다, 성장하다", ipa: "/ˌɡroʊ ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I grew up in a small town near Daegu.", ko: "나는 대구 근처 작은 마을에서 자랐다." },
      { en: "What do you want to be when you grow up?", ko: "커서 뭐가 되고 싶어?" },
    ],
    synonyms: ["be raised"], antonyms: [], collocations: ["grow up in …", "grow up together", "when I grow up"],
    mistake: "목적어 없이 씁니다. '아이를 키우다'는 raise/bring up: My grandma raised me.",
    usage: "grown-up = 어른(명사), Grow up! = 철 좀 들어!",
  },
  {
    id: "memory", word: "memory", ko: "기억, 추억", ipa: "/ˈmeməri/", pos: "noun", level: "B1",
    examples: [
      { en: "I have wonderful memories of my school days.", ko: "학창 시절에 대한 멋진 추억이 있다." },
      { en: "My earliest memory is of my grandmother's garden.", ko: "가장 어릴 적 기억은 할머니의 정원이다." },
    ],
    synonyms: ["recollection"], antonyms: [], collocations: ["happy memories", "a good memory", "my earliest memory", "bring back memories"],
    mistake: "'추억을 만들다'는 make memories, '추억이 떠오르다'는 bring back memories.",
    usage: "have a good / bad memory = 기억력이 좋다 / 나쁘다.",
  },
  {
    id: "nowadays", word: "nowadays", ko: "요즘에는", ipa: "/ˈnaʊədeɪz/", pos: "adverb", level: "B1",
    examples: [
      { en: "Nowadays, most kids have a smartphone.", ko: "요즘에는 대부분의 아이들이 스마트폰을 가지고 있다." },
      { en: "People don't write letters much nowadays.", ko: "요즘 사람들은 편지를 별로 쓰지 않는다." },
    ],
    synonyms: ["these days", "today"], antonyms: ["in the past", "in those days"], collocations: ["Nowadays, …", "… nowadays"],
    mistake: "과거와 대비되는 현재를 말할 때 씁니다. 동사는 현재시제: Nowadays people work from home.",
    usage: "these days와 같은 뜻이지만 nowadays가 조금 더 글에 어울립니다.",
  },
  {
    id: "traditional", word: "traditional", ko: "전통적인", ipa: "/trəˈdɪʃənəl/", pos: "adjective", level: "B1",
    examples: [
      { en: "We used to live in a traditional Korean house.", ko: "우리는 예전에 한옥에 살았다." },
      { en: "Traditional markets are still popular in Seoul.", ko: "서울에서는 전통 시장이 여전히 인기 있다." },
    ],
    synonyms: ["old-fashioned", "classic"], antonyms: ["modern"], collocations: ["traditional food", "traditional values", "a traditional house"],
    mistake: "강세는 둘째 음절: tra-DI-tion-al.",
    usage: "명사 tradition = 전통: It's a family tradition.",
  },
  {
    id: "generation", word: "generation", ko: "세대", ipa: "/ˌdʒenəˈreɪʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "My parents' generation worked very hard.", ko: "우리 부모님 세대는 아주 열심히 일했다." },
      { en: "The recipe has been passed down for three generations.", ko: "그 요리법은 3대째 전해져 내려왔다." },
    ],
    synonyms: ["age group"], antonyms: [], collocations: ["the younger generation", "the older generation", "for generations", "generation gap"],
    mistake: "'MZ세대'처럼 말할 때는 Gen Z, millennials가 자연스럽습니다.",
    usage: "generation gap = 세대 차이.",
  },
  {
    id: "no-longer", word: "no longer", ko: "더 이상 ~하지 않다", ipa: "/noʊ ˈlɔːŋɡər/", pos: "adverb phrase", level: "B1",
    examples: [
      { en: "The old cinema is no longer open.", ko: "그 오래된 영화관은 더 이상 운영하지 않는다." },
      { en: "I no longer live with my parents.", ko: "나는 더 이상 부모님과 함께 살지 않는다." },
    ],
    synonyms: ["not … any more"], antonyms: ["still"], collocations: ["no longer exist", "no longer available"],
    mistake: "no longer는 이미 부정이므로 not과 함께 쓰지 않습니다: I don't no longer ✗.",
    usage: "위치: 일반동사 앞, be동사 뒤. 대화에서는 not … any more가 더 흔합니다.",
  },
  {
    id: "playground", word: "playground", ko: "놀이터, 운동장", ipa: "/ˈpleɪɡraʊnd/", pos: "noun", level: "B1",
    examples: [
      { en: "We used to play in the playground until dinner.", ko: "우리는 저녁때까지 놀이터에서 놀곤 했다." },
      { en: "The school playground was full of children.", ko: "학교 운동장은 아이들로 가득했다." },
    ],
    synonyms: ["play area"], antonyms: [], collocations: ["in the playground", "a school playground"],
    mistake: "'놀이터에서'는 in the playground(영국) / on the playground(미국) 둘 다 씁니다.",
    usage: "아파트 단지 놀이터도 playground.",
  },
  {
    id: "neighborhood", word: "neighborhood", ko: "동네, 이웃", ipa: "/ˈneɪbərhʊd/", pos: "noun", level: "B1",
    examples: [
      { en: "Everyone in my neighborhood knew each other.", ko: "우리 동네 사람들은 서로 다 알았다." },
      { en: "It's a quiet neighborhood with lots of trees.", ko: "나무가 많은 조용한 동네다." },
    ],
    synonyms: ["area", "community"], antonyms: [], collocations: ["in the neighborhood", "a safe neighborhood", "the neighborhood kids"],
    mistake: "영국식 철자는 neighbourhood. 발음은 gh가 묵음: [네이버후드].",
    usage: "neighbor = 이웃 사람, neighborhood = 동네.",
  },
  {
    id: "ambition", word: "ambition", ko: "야망, 꿈, 포부", ipa: "/æmˈbɪʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "My ambition is to open my own café.", ko: "내 꿈은 내 카페를 여는 것이다." },
      { en: "She has a lot of ambition.", ko: "그녀는 야망이 크다." },
    ],
    synonyms: ["dream", "goal", "aim"], antonyms: [], collocations: ["my ambition is to …", "achieve an ambition", "lifelong ambition"],
    mistake: "My ambition is to + 동사원형: My ambition is become …(✗) → is to become.",
    usage: "형용사 ambitious = 야심 찬. 한국어 '야망'보다 긍정적이고 일상적인 단어입니다.",
  },
  {
    id: "succeed", word: "succeed", ko: "성공하다", ipa: "/səkˈsiːd/", pos: "verb", level: "B1",
    examples: [
      { en: "If you work hard, you'll succeed.", ko: "열심히 하면 성공할 거야." },
      { en: "She succeeded in passing the exam.", ko: "그녀는 시험에 합격하는 데 성공했다." },
    ],
    synonyms: ["do well", "manage"], antonyms: ["fail"], collocations: ["succeed in -ing", "succeed in life"],
    mistake: "succeed in + -ing: succeed to pass(✗) → succeed in passing.",
    usage: "명사 success, 형용사 successful.",
  },
  {
    id: "determined", word: "determined", ko: "단단히 결심한, 의지가 강한", ipa: "/dɪˈtɜːrmɪnd/", pos: "adjective", level: "B1",
    examples: [
      { en: "I'm determined to pass the test this time.", ko: "이번엔 꼭 시험에 합격할 거야." },
      { en: "She's a very determined person.", ko: "그녀는 의지가 아주 강한 사람이다." },
    ],
    synonyms: ["focused", "committed"], antonyms: ["unsure", "hesitant"], collocations: ["be determined to do", "a determined effort"],
    mistake: "be determined + to부정사: determined passing(✗).",
    usage: "발음: [디터민드], -mined를 [마인드]로 읽지 않습니다.",
  },
  {
    id: "effort", word: "effort", ko: "노력", ipa: "/ˈefərt/", pos: "noun", level: "B1",
    examples: [
      { en: "Learning a language takes a lot of effort.", ko: "언어를 배우는 데는 많은 노력이 든다." },
      { en: "Thanks for making the effort to come.", ko: "와주려고 애써 줘서 고마워." },
    ],
    synonyms: ["hard work", "attempt"], antonyms: [], collocations: ["make an effort", "put effort into …", "a lot of effort"],
    mistake: "'노력하다'는 do effort(✗)가 아니라 make an effort / try hard.",
    usage: "put a lot of effort into + 명사/-ing = ~에 많은 노력을 쏟다.",
  },
  {
    id: "give-up", word: "give up", ko: "포기하다, 그만두다", ipa: "/ˌɡɪv ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Don't give up! You're almost there.", ko: "포기하지 마! 거의 다 왔어." },
      { en: "He gave up smoking last year.", ko: "그는 작년에 담배를 끊었다." },
    ],
    synonyms: ["quit", "stop"], antonyms: ["keep going", "continue"], collocations: ["give up -ing", "give up on someone", "never give up"],
    mistake: "give up + -ing: give up to smoke(✗) → give up smoking.",
    usage: "목적어가 대명사면 사이에: give it up.",
  },
  {
    id: "attempt", word: "attempt", ko: "시도; 시도하다", ipa: "/əˈtempt/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "She passed the driving test on her first attempt.", ko: "그녀는 운전면허 시험에 한 번에 붙었다." },
      { en: "He attempted to climb the mountain alone.", ko: "그는 혼자 그 산을 오르려고 시도했다." },
    ],
    synonyms: ["try", "go"], antonyms: [], collocations: ["first attempt", "make an attempt", "attempt to do"],
    mistake: "동사 attempt는 to부정사와: attempt doing보다 attempt to do.",
    usage: "try보다 격식 있는 단어. 대화에서는 have a go / try.",
  },
  {
    id: "fluent", word: "fluent", ko: "유창한", ipa: "/ˈfluːənt/", pos: "adjective", level: "B1",
    examples: [
      { en: "She's fluent in three languages.", ko: "그녀는 3개 국어를 유창하게 한다." },
      { en: "I want to speak fluent English.", ko: "영어를 유창하게 하고 싶다." },
    ],
    synonyms: ["good at", "articulate"], antonyms: ["basic"], collocations: ["fluent in English", "fluent English", "become fluent"],
    mistake: "be fluent in + 언어: fluent at English(✗).",
    usage: "부사 fluently, 명사 fluency.",
  },
  {
    id: "memorize", word: "memorize", ko: "암기하다", ipa: "/ˈmeməraɪz/", pos: "verb", level: "B1",
    examples: [
      { en: "I memorize ten new words every day.", ko: "매일 새 단어 10개를 외운다." },
      { en: "Don't just memorize the rules. Use them.", ko: "규칙을 외우기만 하지 말고 써 봐." },
    ],
    synonyms: ["learn by heart"], antonyms: ["forget"], collocations: ["memorize words", "memorize a speech"],
    mistake: "remember(기억하다)와 다릅니다. memorize = 일부러 외우다.",
    usage: "영국식 철자 memorise. learn … by heart = 통째로 외우다.",
  },
  {
    id: "revise", word: "revise", ko: "복습하다; 수정하다", ipa: "/rɪˈvaɪz/", pos: "verb", level: "B1",
    examples: [
      { en: "I need to revise for my exam on Friday.", ko: "금요일 시험 때문에 복습해야 한다." },
      { en: "Please revise your essay and send it again.", ko: "에세이를 수정해서 다시 보내 주세요." },
    ],
    synonyms: ["review", "study"], antonyms: [], collocations: ["revise for an exam", "revise a plan"],
    mistake: "'시험공부하다'의 의미는 영국식입니다. 미국에서는 review / study for.",
    usage: "명사 revision.",
  },
  {
    id: "motivation", word: "motivation", ko: "동기, 의욕", ipa: "/ˌmoʊtɪˈveɪʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "My motivation for learning English is my job.", ko: "내가 영어를 배우는 동기는 일이다." },
      { en: "I've lost my motivation recently.", ko: "요즘 의욕을 잃었다." },
    ],
    synonyms: ["drive", "reason"], antonyms: [], collocations: ["lack motivation", "lose motivation", "motivation to do"],
    mistake: "발음: mo-ti-VA-tion, 강세는 셋째 음절.",
    usage: "동사 motivate, 형용사 motivated (의욕이 넘치는).",
  },
  {
    id: "progress", word: "progress", ko: "진전, 발전", ipa: "/ˈprɑːɡres/", pos: "noun", level: "B1",
    examples: [
      { en: "You've made great progress this month.", ko: "이번 달에 크게 발전했네요." },
      { en: "My progress is slow, but I keep going.", ko: "진전은 느리지만 계속하고 있다." },
    ],
    synonyms: ["improvement", "development"], antonyms: [], collocations: ["make progress", "slow progress", "progress report"],
    mistake: "셀 수 없는 명사: a progress / progresses(✗).",
    usage: "동사 progress는 강세가 둘째 음절: pro-GRESS.",
  },
  {
    id: "concentrate", word: "concentrate", ko: "집중하다", ipa: "/ˈkɑːnsəntreɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "I can't concentrate with the TV on.", ko: "TV가 켜져 있으면 집중이 안 된다." },
      { en: "Concentrate on one skill at a time.", ko: "한 번에 한 가지 기술에 집중해." },
    ],
    synonyms: ["focus", "pay attention"], antonyms: ["get distracted"], collocations: ["concentrate on …", "hard to concentrate"],
    mistake: "concentrate on + 명사/-ing: concentrate to study(✗) → concentrate on studying.",
    usage: "명사 concentration.",
  },
  {
    id: "mystery", word: "mystery", ko: "미스터리, 수수께끼", ipa: "/ˈmɪstəri/", pos: "noun", level: "B1",
    examples: [
      { en: "How he escaped is still a mystery.", ko: "그가 어떻게 탈출했는지는 여전히 수수께끼다." },
      { en: "I love reading mystery novels.", ko: "나는 추리 소설 읽는 걸 좋아한다." },
    ],
    synonyms: ["puzzle", "secret"], antonyms: [], collocations: ["solve a mystery", "a complete mystery", "mystery novel"],
    mistake: "형용사 mysterious(신비한)와 구별: a mysterious man.",
    usage: "It's a mystery to me. = 나는 도무지 모르겠어.",
  },
  {
    id: "clue", word: "clue", ko: "단서, 실마리", ipa: "/kluː/", pos: "noun", level: "B1",
    examples: [
      { en: "The police found an important clue.", ko: "경찰은 중요한 단서를 찾았다." },
      { en: "I have no clue what he means.", ko: "그가 무슨 뜻인지 전혀 모르겠다." },
    ],
    synonyms: ["hint", "sign"], antonyms: [], collocations: ["find a clue", "give someone a clue", "have no clue"],
    mistake: "I have no clue. / I haven't got a clue. = 전혀 모르겠다 (구어).",
    usage: "crossword clue = 십자말풀이 힌트.",
  },
  {
    id: "evidence", word: "evidence", ko: "증거", ipa: "/ˈevɪdəns/", pos: "noun", level: "B1",
    examples: [
      { en: "There's no evidence that he took the money.", ko: "그가 돈을 가져갔다는 증거는 없다." },
      { en: "The detective looked for evidence.", ko: "형사는 증거를 찾았다." },
    ],
    synonyms: ["proof"], antonyms: [], collocations: ["find evidence", "evidence of / for …", "strong evidence"],
    mistake: "셀 수 없는 명사: an evidence / evidences(✗) → a piece of evidence.",
    usage: "proof는 결정적 증거, evidence는 판단의 근거가 되는 자료.",
  },
  {
    id: "disappear", word: "disappear", ko: "사라지다", ipa: "/ˌdɪsəˈpɪr/", pos: "verb", level: "B1",
    examples: [
      { en: "My cat disappeared three days ago.", ko: "우리 고양이가 사흘 전에 사라졌다." },
      { en: "The painting disappeared from the museum.", ko: "그 그림이 박물관에서 사라졌다." },
    ],
    synonyms: ["vanish", "go missing"], antonyms: ["appear"], collocations: ["disappear without a trace", "suddenly disappear"],
    mistake: "자동사라 수동태가 없습니다: was disappeared(✗) → disappeared.",
    usage: "go missing = (사람·물건이) 없어지다.",
  },
  {
    id: "solve", word: "solve", ko: "풀다, 해결하다", ipa: "/sɑːlv/", pos: "verb", level: "B1",
    examples: [
      { en: "The detective solved the case in two days.", ko: "형사는 이틀 만에 사건을 해결했다." },
      { en: "Can you solve this puzzle?", ko: "이 퍼즐 풀 수 있어?" },
    ],
    synonyms: ["work out", "figure out"], antonyms: [], collocations: ["solve a problem", "solve a mystery", "solve a case"],
    mistake: "'문제를 풀다'는 solve a problem / answer a question.",
    usage: "명사 solution(해결책).",
  },
  {
    id: "suspicious", word: "suspicious", ko: "수상한; 의심하는", ipa: "/səˈspɪʃəs/", pos: "adjective", level: "B1",
    examples: [
      { en: "A suspicious man was standing outside.", ko: "수상한 남자가 밖에 서 있었다." },
      { en: "My mum was suspicious of my story.", ko: "엄마는 내 이야기를 의심하셨다." },
    ],
    synonyms: ["strange", "doubtful"], antonyms: ["trusting"], collocations: ["suspicious behaviour", "be suspicious of …", "look suspicious"],
    mistake: "be suspicious of + 대상: suspicious about도 가능하지만 of가 더 흔합니다.",
    usage: "suspect(용의자; 의심하다)와 같은 어근.",
  },
  {
    id: "beard", word: "beard", ko: "턱수염", ipa: "/bɪrd/", pos: "noun", level: "B1",
    examples: [
      { en: "He has a long grey beard.", ko: "그는 길고 희끗한 턱수염이 있다." },
      { en: "My dad grew a beard last winter.", ko: "아빠는 지난겨울 수염을 길렀다." },
    ],
    synonyms: [], antonyms: ["clean-shaven"], collocations: ["grow a beard", "a long beard", "shave off a beard"],
    mistake: "콧수염은 moustache (미국 mustache).",
    usage: "발음 [비어드]. bird [버드]와 다릅니다.",
  },
  {
    id: "bald", word: "bald", ko: "대머리의", ipa: "/bɔːld/", pos: "adjective", level: "B1",
    examples: [
      { en: "My uncle went bald in his thirties.", ko: "삼촌은 30대에 대머리가 되었다." },
      { en: "The suspect is bald and wears glasses.", ko: "용의자는 대머리에 안경을 썼다." },
    ],
    synonyms: ["hairless"], antonyms: ["hairy"], collocations: ["go bald", "a bald head", "be going bald"],
    mistake: "'대머리가 되다'는 become bald보다 go bald.",
    usage: "외모를 직접 말할 때는 조심스럽게: He doesn't have much hair.",
  },
  {
    id: "curly", word: "curly", ko: "곱슬곱슬한", ipa: "/ˈkɜːrli/", pos: "adjective", level: "B1",
    examples: [
      { en: "She has short, curly hair.", ko: "그녀는 짧은 곱슬머리다." },
      { en: "My hair gets curly when it rains.", ko: "비가 오면 내 머리가 곱슬거린다." },
    ],
    synonyms: ["wavy"], antonyms: ["straight"], collocations: ["curly hair", "naturally curly"],
    mistake: "머리 묘사 순서: 길이 → 모양 → 색: long curly black hair.",
    usage: "wavy = 웨이브가 있는, straight = 생머리.",
  },
  {
    id: "slim", word: "slim", ko: "날씬한", ipa: "/slɪm/", pos: "adjective", level: "B1",
    examples: [
      { en: "He's tall and slim.", ko: "그는 키가 크고 날씬하다." },
      { en: "She's slimmer than she used to be.", ko: "그녀는 예전보다 날씬해졌다." },
    ],
    synonyms: ["thin", "slender"], antonyms: ["overweight", "plump"], collocations: ["tall and slim", "a slim chance"],
    mistake: "thin은 '너무 마른' 느낌일 수 있어 칭찬에는 slim이 좋습니다.",
    usage: "a slim chance = 희박한 가능성.",
  },
  {
    id: "pale", word: "pale", ko: "창백한; (색이) 옅은", ipa: "/peɪl/", pos: "adjective", level: "B1",
    examples: [
      { en: "You look pale. Are you OK?", ko: "얼굴이 창백해. 괜찮아?" },
      { en: "She was wearing a pale blue dress.", ko: "그녀는 연한 하늘색 원피스를 입고 있었다." },
    ],
    synonyms: ["white", "light"], antonyms: ["dark", "tanned"], collocations: ["look pale", "turn pale", "pale blue"],
    mistake: "'안색이 안 좋다'는 You look pale.",
    usage: "색 앞에서는 '옅은': pale pink, pale green.",
  },
  {
    id: "middle-aged", word: "middle-aged", ko: "중년의", ipa: "/ˌmɪdəl ˈeɪdʒd/", pos: "adjective", level: "B1",
    examples: [
      { en: "A middle-aged woman answered the door.", ko: "중년 여성이 문을 열어 주었다." },
      { en: "He must be middle-aged, about fifty.", ko: "그는 중년이겠다, 50살쯤." },
    ],
    synonyms: ["in his / her forties"], antonyms: ["young", "elderly"], collocations: ["a middle-aged man", "middle-aged couple"],
    mistake: "나이 묘사는 in his twenties / thirties처럼 말하면 더 구체적입니다.",
    usage: "elderly = 연세 드신 (old보다 정중).",
  },
  {
    id: "mention", word: "mention", ko: "언급하다", ipa: "/ˈmenʃən/", pos: "verb", level: "B1",
    examples: [
      { en: "She mentioned that she was moving to Busan.", ko: "그녀는 부산으로 이사 간다고 언급했다." },
      { en: "Did he mention the meeting?", ko: "그가 회의 얘기를 했어?" },
    ],
    synonyms: ["bring up", "refer to"], antonyms: [], collocations: ["mention something to someone", "as I mentioned", "Don't mention it."],
    mistake: "mention about(✗): mention + 목적어 바로. He mentioned the plan.",
    usage: "Don't mention it. = 천만에요 (감사에 대한 대답).",
  },
  {
    id: "complain", word: "complain", ko: "불평하다", ipa: "/kəmˈpleɪn/", pos: "verb", level: "B1",
    examples: [
      { en: "He always complains about the food.", ko: "그는 늘 음식에 대해 불평한다." },
      { en: "She complained that the room was too cold.", ko: "그녀는 방이 너무 춥다고 불평했다." },
    ],
    synonyms: ["moan", "grumble"], antonyms: ["praise"], collocations: ["complain about …", "complain to someone", "complain that …"],
    mistake: "complain about + 대상, complain to + 사람: complain to the manager about the noise.",
    usage: "명사 complaint (불만, 항의).",
  },
  {
    id: "admit", word: "admit", ko: "인정하다, 시인하다", ipa: "/ədˈmɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "He admitted that he had made a mistake.", ko: "그는 실수했다고 인정했다." },
      { en: "I have to admit, the film was good.", ko: "인정할 수밖에 없네, 그 영화 좋았어." },
    ],
    synonyms: ["confess", "accept"], antonyms: ["deny"], collocations: ["admit a mistake", "admit (that) …", "admit -ing"],
    mistake: "admit + -ing / that절: admit to steal(✗) → admit stealing.",
    usage: "be admitted to hospital = 입원하다.",
  },
  {
    id: "announce", word: "announce", ko: "발표하다, 알리다", ipa: "/əˈnaʊns/", pos: "verb", level: "B1",
    examples: [
      { en: "The company announced that it would open a new store.", ko: "회사는 새 매장을 열겠다고 발표했다." },
      { en: "They announced their engagement on Instagram.", ko: "그들은 인스타그램에 약혼을 알렸다." },
    ],
    synonyms: ["declare", "make public"], antonyms: ["keep secret"], collocations: ["announce a decision", "announce (that) …"],
    mistake: "announce to + 사람: announce us(✗) → announce to us.",
    usage: "명사 announcement (공지, 안내 방송).",
  },
  {
    id: "deny", word: "deny", ko: "부인하다", ipa: "/dɪˈnaɪ/", pos: "verb", level: "B1",
    examples: [
      { en: "He denied taking the money.", ko: "그는 돈을 가져간 것을 부인했다." },
      { en: "She denied that she had lied.", ko: "그녀는 거짓말했다는 것을 부인했다." },
    ],
    synonyms: ["reject"], antonyms: ["admit"], collocations: ["deny -ing", "deny (that) …", "strongly deny"],
    mistake: "deny + -ing: deny to take(✗) → deny taking.",
    usage: "과거형 denied, 명사 denial.",
  },
  {
    id: "whisper", word: "whisper", ko: "속삭이다", ipa: "/ˈwɪspər/", pos: "verb", level: "B1",
    examples: [
      { en: "She whispered something in my ear.", ko: "그녀가 내 귀에 무언가를 속삭였다." },
      { en: "\"Be quiet,\" he whispered.", ko: "\"조용히 해,\" 그가 속삭였다." },
    ],
    synonyms: ["murmur"], antonyms: ["shout"], collocations: ["whisper to someone", "whisper in someone's ear", "in a whisper"],
    mistake: "wh의 h는 거의 소리 나지 않습니다: [위스퍼].",
    usage: "직접화법에서 said 대신 쓰면 장면이 생생해집니다.",
  },
  {
    id: "rumour", word: "rumour (rumor)", ko: "소문", ipa: "/ˈruːmər/", pos: "noun", level: "B1",
    examples: [
      { en: "There's a rumour that the boss is leaving.", ko: "사장님이 떠난다는 소문이 있다." },
      { en: "Don't believe every rumour you hear.", ko: "듣는 소문을 다 믿지 마." },
    ],
    synonyms: ["gossip", "story"], antonyms: ["fact"], collocations: ["spread a rumour", "a rumour that …", "Rumour has it that …"],
    mistake: "미국식 철자 rumor. '소문을 퍼뜨리다'는 spread a rumour.",
    usage: "Rumour has it (that) … = 소문에 의하면 ….",
  },
  {
    id: "gossip", word: "gossip", ko: "험담, 남 이야기; 수다 떨다", ipa: "/ˈɡɑːsɪp/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "They love to gossip about celebrities.", ko: "그들은 연예인 이야기를 하는 걸 좋아한다." },
      { en: "Have you heard the latest gossip?", ko: "최신 소문 들었어?" },
    ],
    synonyms: ["chat", "rumour"], antonyms: [], collocations: ["office gossip", "gossip about someone", "the latest gossip"],
    mistake: "명사로는 셀 수 없음: a gossip(✗, '수다쟁이'라는 뜻이 됨) → some gossip.",
    usage: "한국어 '가십'보다 범위가 넓어 친구 얘기에도 씁니다.",
  },
  {
    id: "apparently", word: "apparently", ko: "듣자 하니, 보아하니", ipa: "/əˈpærəntli/", pos: "adverb", level: "B1",
    examples: [
      { en: "Apparently, they're getting married in June.", ko: "듣자 하니 그들 6월에 결혼한대." },
      { en: "He's apparently very rich.", ko: "그는 꽤 부자라던데." },
    ],
    synonyms: ["I heard that", "it seems"], antonyms: [], collocations: ["Apparently, …"],
    mistake: "'분명히'(clearly)가 아니라 '(들은 바로는) ~라던데'라는 뜻입니다.",
    usage: "소식이나 소문을 전할 때 문장 맨 앞에 자주 씁니다.",
  },
  {
    id: "engaged", word: "engaged", ko: "약혼한", ipa: "/ɪnˈɡeɪdʒd/", pos: "adjective", level: "B1",
    examples: [
      { en: "My sister just got engaged!", ko: "우리 언니가 방금 약혼했어!" },
      { en: "They've been engaged for two years.", ko: "그들은 약혼한 지 2년 됐다." },
    ],
    synonyms: [], antonyms: ["single"], collocations: ["get engaged", "be engaged to someone", "engagement ring"],
    mistake: "be engaged to + 사람: engaged with(✗).",
    usage: "명사 engagement (약혼). 전화가 '통화 중'이라는 뜻도 있습니다(영국).",
  },
  {
    id: "split-up", word: "split up", ko: "헤어지다", ipa: "/ˌsplɪt ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Did you hear? Jin and Mina split up.", ko: "들었어? 진이랑 미나 헤어졌대." },
      { en: "The band split up in 2015.", ko: "그 밴드는 2015년에 해체했다." },
    ],
    synonyms: ["break up"], antonyms: ["get together"], collocations: ["split up with someone"],
    mistake: "과거형도 split (split - split - split).",
    usage: "break up과 거의 같은 뜻. 밴드 해체에도 씁니다.",
  },
  {
    id: "secret", word: "secret", ko: "비밀; 비밀의", ipa: "/ˈsiːkrət/", pos: "noun / adjective", level: "B1",
    examples: [
      { en: "Can you keep a secret?", ko: "비밀 지킬 수 있어?" },
      { en: "She told me a secret about her family.", ko: "그녀가 가족에 관한 비밀을 말해 줬다." },
    ],
    synonyms: ["private matter"], antonyms: ["public"], collocations: ["keep a secret", "tell someone a secret", "in secret"],
    mistake: "'비밀을 지키다'는 keep a secret, '비밀을 말하다'는 tell a secret (say ✗).",
    usage: "It's a secret. = 비밀이야.",
  },
  {
    id: "lottery", word: "lottery", ko: "복권", ipa: "/ˈlɑːtəri/", pos: "noun", level: "B1",
    examples: [
      { en: "If I won the lottery, I'd buy my parents a house.", ko: "복권에 당첨된다면 부모님께 집을 사 드릴 텐데." },
      { en: "He buys a lottery ticket every week.", ko: "그는 매주 복권을 산다." },
    ],
    synonyms: ["lotto"], antonyms: [], collocations: ["win the lottery", "a lottery ticket", "lottery winner"],
    mistake: "'복권에 당첨되다'는 win the lottery (be won ✗, get the lottery ✗).",
    usage: "the lottery 앞에 정관사 the.",
  },
  {
    id: "fortune", word: "fortune", ko: "큰돈, 재산; 운", ipa: "/ˈfɔːrtʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "That watch must cost a fortune.", ko: "그 시계는 엄청 비싸겠다." },
      { en: "She made a fortune selling cosmetics online.", ko: "그녀는 온라인으로 화장품을 팔아 큰돈을 벌었다." },
    ],
    synonyms: ["a lot of money", "wealth"], antonyms: [], collocations: ["make a fortune", "cost a fortune", "good fortune"],
    mistake: "'큰돈을 벌다'는 make a fortune (earn a fortune도 가능).",
    usage: "fortunate = 운이 좋은, fortunately = 다행히.",
  },
  {
    id: "luxury", word: "luxury", ko: "사치, 호화로움", ipa: "/ˈlʌkʃəri/", pos: "noun / adjective", level: "B1",
    examples: [
      { en: "We stayed in a luxury hotel in Bali.", ko: "우리는 발리의 고급 호텔에 묵었다." },
      { en: "Having a car is a luxury for students.", ko: "차가 있는 것은 학생에게 사치다." },
    ],
    synonyms: ["comfort", "extravagance"], antonyms: ["necessity"], collocations: ["luxury hotel", "luxury goods", "live in luxury"],
    mistake: "형용사 luxurious [럭셔리어스] = 호화로운.",
    usage: "한국어 '명품'은 luxury brands / designer goods.",
  },
  {
    id: "millionaire", word: "millionaire", ko: "백만장자, 부자", ipa: "/ˌmɪljəˈner/", pos: "noun", level: "B1",
    examples: [
      { en: "If I were a millionaire, I'd give money to charity.", ko: "내가 백만장자라면 자선 단체에 기부할 텐데." },
      { en: "He became a millionaire at thirty.", ko: "그는 서른에 백만장자가 되었다." },
    ],
    synonyms: ["rich person"], antonyms: [], collocations: ["become a millionaire", "a self-made millionaire"],
    mistake: "강세는 마지막: mil-lion-AIRE.",
    usage: "billionaire = 억만장자.",
  },
  {
    id: "donate", word: "donate", ko: "기부하다", ipa: "/ˈdoʊneɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "She donates money to an animal shelter every month.", ko: "그녀는 매달 동물 보호소에 돈을 기부한다." },
      { en: "You can donate your old clothes.", ko: "헌 옷을 기부할 수 있다." },
    ],
    synonyms: ["give"], antonyms: [], collocations: ["donate money to …", "donate blood", "donate clothes"],
    mistake: "donate + 물건 + to + 단체: donate the charity money(✗) → donate money to the charity.",
    usage: "명사 donation.",
  },
  {
    id: "charity", word: "charity", ko: "자선 단체; 자선", ipa: "/ˈtʃærəti/", pos: "noun", level: "B1",
    examples: [
      { en: "He gives 10% of his salary to charity.", ko: "그는 월급의 10%를 자선 단체에 기부한다." },
      { en: "We ran a marathon for charity.", ko: "우리는 자선 목적으로 마라톤을 뛰었다." },
    ],
    synonyms: ["foundation", "non-profit"], antonyms: [], collocations: ["give to charity", "a charity event", "for charity"],
    mistake: "give to charity (관사 없이) = 기부하다.",
    usage: "charity shop = 기부 물품을 파는 가게.",
  },
  {
    id: "savings", word: "savings", ko: "저축, 모은 돈", ipa: "/ˈseɪvɪŋz/", pos: "noun", level: "B1",
    examples: [
      { en: "I spent all my savings on the trip.", ko: "여행에 모아 둔 돈을 다 썼다." },
      { en: "She opened a savings account.", ko: "그녀는 적금 계좌를 열었다." },
    ],
    synonyms: ["money saved"], antonyms: ["debt"], collocations: ["savings account", "spend your savings", "life savings"],
    mistake: "'모은 돈'은 보통 복수형 savings.",
    usage: "save money = 돈을 모으다.",
  },
  {
    id: "loan", word: "loan", ko: "대출, 빌려준 돈", ipa: "/loʊn/", pos: "noun", level: "B1",
    examples: [
      { en: "I took out a loan to buy a car.", ko: "차를 사려고 대출을 받았다." },
      { en: "Student loans can take years to pay back.", ko: "학자금 대출은 갚는 데 몇 년이 걸릴 수 있다." },
    ],
    synonyms: ["credit"], antonyms: [], collocations: ["take out a loan", "pay back a loan", "student loan", "bank loan"],
    mistake: "'대출받다'는 take out / get a loan.",
    usage: "동사 lend(빌려주다)와 관련.",
  },
  {
    id: "debt", word: "debt", ko: "빚", ipa: "/det/", pos: "noun", level: "B1",
    examples: [
      { en: "He's in debt after buying a new car.", ko: "그는 새 차를 사고 빚을 졌다." },
      { en: "It took her five years to pay off her debts.", ko: "그녀가 빚을 다 갚는 데 5년이 걸렸다." },
    ],
    synonyms: ["money owed"], antonyms: ["savings"], collocations: ["be in debt", "get into debt", "pay off a debt"],
    mistake: "b는 묵음: [데트].",
    usage: "be in debt = 빚이 있다.",
  },
  {
    id: "budget", word: "budget", ko: "예산", ipa: "/ˈbʌdʒɪt/", pos: "noun", level: "B1",
    examples: [
      { en: "What's your budget for the trip?", ko: "여행 예산이 얼마야?" },
      { en: "We're on a tight budget this month.", ko: "이번 달은 예산이 빠듯하다." },
    ],
    synonyms: ["spending plan"], antonyms: [], collocations: ["on a budget", "a tight budget", "over budget"],
    mistake: "on a budget = 돈을 아껴 쓰는 중.",
    usage: "budget airline = 저가 항공사.",
  },
  {
    id: "invest", word: "invest", ko: "투자하다", ipa: "/ɪnˈvest/", pos: "verb", level: "B1",
    examples: [
      { en: "If I had more money, I'd invest in property.", ko: "돈이 더 있다면 부동산에 투자할 텐데." },
      { en: "It's worth investing time in learning English.", ko: "영어 공부에 시간을 투자할 가치가 있다." },
    ],
    synonyms: ["put money into"], antonyms: [], collocations: ["invest in …", "invest money", "invest time"],
    mistake: "invest in + 대상: invest to(✗).",
    usage: "명사 investment, investor.",
  },
  {
    id: "owe", word: "owe", ko: "빚지다, 갚아야 하다", ipa: "/oʊ/", pos: "verb", level: "B1",
    examples: [
      { en: "I owe you 20,000 won for dinner.", ko: "저녁값 2만 원 너한테 줘야 해." },
      { en: "I owe you one!", ko: "신세 졌어! (나중에 갚을게)" },
    ],
    synonyms: ["be in debt to"], antonyms: [], collocations: ["owe someone money", "I owe you one"],
    mistake: "owe + 사람 + 돈: I owe 10,000 won to him = I owe him 10,000 won.",
    usage: "I owe you one. = 고마워, 신세 졌다.",
  },
  {
    id: "project", word: "project", ko: "프로젝트, 과제", ipa: "/ˈprɑːdʒekt/", pos: "noun", level: "B1",
    examples: [
      { en: "We've been working on this project since January.", ko: "우리는 1월부터 이 프로젝트를 하고 있다." },
      { en: "My school project is about recycling.", ko: "내 학교 과제는 재활용에 관한 것이다." },
    ],
    synonyms: ["task", "assignment"], antonyms: [], collocations: ["work on a project", "a group project", "start / finish a project"],
    mistake: "'프로젝트를 하다'는 do a project보다 work on a project가 자연스럽습니다.",
    usage: "강세: PRO-ject (명사).",
  },
  {
    id: "task", word: "task", ko: "일, 업무, 과제", ipa: "/tæsk/", pos: "noun", level: "B1",
    examples: [
      { en: "My first task every morning is checking emails.", ko: "매일 아침 첫 업무는 이메일 확인이다." },
      { en: "Cleaning the garage was a difficult task.", ko: "차고 청소는 힘든 일이었다." },
    ],
    synonyms: ["job", "duty"], antonyms: [], collocations: ["a difficult task", "complete a task", "daily tasks"],
    mistake: "'일을 하다'는 do a task / complete a task.",
    usage: "to-do list의 항목 하나하나가 task.",
  },
  {
    id: "complete", word: "complete", ko: "완료하다; 완전한", ipa: "/kəmˈpliːt/", pos: "verb / adjective", level: "B1",
    examples: [
      { en: "We've completed half of the work.", ko: "우리는 일의 절반을 끝냈다." },
      { en: "The new library will be completed next year.", ko: "새 도서관은 내년에 완공될 것이다." },
    ],
    synonyms: ["finish"], antonyms: ["start", "incomplete"], collocations: ["complete a task", "complete a form", "a complete surprise"],
    mistake: "finish보다 격식 있음. 서류를 '작성하다'도 complete a form.",
    usage: "형용사: a complete waste of time (완전한 시간 낭비).",
  },
  {
    id: "renovate", word: "renovate", ko: "개조하다, 리모델링하다", ipa: "/ˈrenəveɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "We've been renovating our kitchen for weeks.", ko: "우리는 몇 주째 부엌을 리모델링하고 있다." },
      { en: "The old station was renovated last year.", ko: "그 오래된 역은 작년에 보수되었다." },
    ],
    synonyms: ["redo", "do up"], antonyms: [], collocations: ["renovate a house", "be renovated"],
    mistake: "한국어 '리모델링'은 영어로 renovate / remodel.",
    usage: "명사 renovation.",
  },
  {
    id: "volunteer", word: "volunteer", ko: "자원봉사자; 자원봉사하다", ipa: "/ˌvɑːlənˈtɪr/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "She's been volunteering at an animal shelter.", ko: "그녀는 동물 보호소에서 봉사하고 있다." },
      { en: "We need more volunteers for the festival.", ko: "축제에 자원봉사자가 더 필요하다." },
    ],
    synonyms: ["helper"], antonyms: [], collocations: ["volunteer at / for …", "volunteer work", "volunteer to do"],
    mistake: "강세는 마지막: vol-un-TEER.",
    usage: "volunteer to do = 자진해서 ~하다.",
  },
  {
    id: "organize", word: "organize", ko: "준비하다, 정리하다", ipa: "/ˈɔːrɡənaɪz/", pos: "verb", level: "B1",
    examples: [
      { en: "I've been organizing a surprise party for my mum.", ko: "엄마를 위한 깜짝 파티를 준비하고 있다." },
      { en: "You need to organize your desk.", ko: "책상 정리 좀 해야겠다." },
    ],
    synonyms: ["arrange", "plan"], antonyms: ["mess up"], collocations: ["organize an event", "well organized", "get organized"],
    mistake: "영국식 철자 organise.",
    usage: "organized = 정리를 잘하는, 체계적인.",
  },
  {
    id: "exhausted", word: "exhausted", ko: "기진맥진한", ipa: "/ɪɡˈzɔːstɪd/", pos: "adjective", level: "B1",
    examples: [
      { en: "I've been working all night, so I'm exhausted.", ko: "밤새 일해서 녹초가 됐다." },
      { en: "The players looked exhausted after the match.", ko: "선수들은 경기 후 지쳐 보였다." },
    ],
    synonyms: ["very tired", "worn out"], antonyms: ["energetic", "refreshed"], collocations: ["completely exhausted", "feel exhausted"],
    mistake: "exhausted 자체가 '매우' 피곤하므로 very exhausted보다 completely / absolutely exhausted.",
    usage: "exhausting = (일이) 사람을 지치게 하는.",
  },
  {
    id: "worn-out", word: "worn out", ko: "지친; 닳은", ipa: "/ˌwɔːrn ˈaʊt/", pos: "adjective", level: "B1",
    examples: [
      { en: "I'm worn out after moving house.", ko: "이사하고 나서 완전히 지쳤다." },
      { en: "These shoes are worn out.", ko: "이 신발은 다 닳았다." },
    ],
    synonyms: ["exhausted", "tired out"], antonyms: ["fresh"], collocations: ["feel worn out", "worn-out shoes"],
    mistake: "명사 앞에서는 하이픈: worn-out shoes.",
    usage: "사람에게도 물건에도 씁니다.",
  },
  {
    id: "stressed", word: "stressed", ko: "스트레스를 받는", ipa: "/strest/", pos: "adjective", level: "B1",
    examples: [
      { en: "I've been feeling stressed about my exams.", ko: "시험 때문에 스트레스를 받고 있다." },
      { en: "Don't get stressed. We have time.", ko: "스트레스 받지 마. 시간 있어." },
    ],
    synonyms: ["anxious", "under pressure"], antonyms: ["relaxed", "calm"], collocations: ["stressed about …", "stressed out", "get stressed"],
    mistake: "'스트레스 받다'는 I'm stressed (I get stress ✗).",
    usage: "stressful = (일이) 스트레스를 주는.",
  },
  {
    id: "struggle", word: "struggle", ko: "애쓰다, 고전하다", ipa: "/ˈstrʌɡəl/", pos: "verb / noun", level: "B1",
    examples: [
      { en: "I've been struggling to wake up early.", ko: "일찍 일어나는 게 힘들다." },
      { en: "She struggled with maths at school.", ko: "그녀는 학교에서 수학 때문에 고생했다." },
    ],
    synonyms: ["find it hard", "have difficulty"], antonyms: ["find it easy"], collocations: ["struggle to do", "struggle with …", "a real struggle"],
    mistake: "struggle to + 동사원형 / struggle with + 명사.",
    usage: "It's a struggle. = 힘든 일이야.",
  },
  {
    id: "energetic", word: "energetic", ko: "활기찬", ipa: "/ˌenərˈdʒetɪk/", pos: "adjective", level: "B1",
    examples: [
      { en: "I feel more energetic since I started running.", ko: "달리기를 시작한 후로 더 활기차다." },
      { en: "Kids are so energetic!", ko: "아이들은 정말 에너지가 넘친다!" },
    ],
    synonyms: ["lively", "active"], antonyms: ["tired", "lazy"], collocations: ["feel energetic", "an energetic person"],
    mistake: "강세: en-er-GET-ic. [에너지틱]이 아니라 [에너제틱].",
    usage: "명사 energy [에너지].",
  },
  {
    id: "catch-up", word: "catch up", ko: "(밀린 것을) 따라잡다; 근황을 나누다", ipa: "/ˌkætʃ ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Let's meet for coffee and catch up!", ko: "커피 마시면서 근황 얘기하자!" },
      { en: "I need to catch up on my emails.", ko: "밀린 이메일을 처리해야 한다." },
    ],
    synonyms: ["get up to date"], antonyms: ["fall behind"], collocations: ["catch up with someone", "catch up on work / sleep"],
    mistake: "catch up with + 사람 / catch up on + 일.",
    usage: "a catch-up = 근황 나누는 만남 (명사).",
  },
  {
    id: "refund", word: "refund", ko: "환불; 환불하다", ipa: "/ˈriːfʌnd/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "I'd like a refund, please.", ko: "환불해 주세요." },
      { en: "They refunded the money within a week.", ko: "그들은 일주일 안에 돈을 환불해 주었다." },
    ],
    synonyms: ["money back"], antonyms: [], collocations: ["get a refund", "ask for a refund", "a full refund"],
    mistake: "명사 RE-fund, 동사 re-FUND (강세 차이).",
    usage: "a full refund = 전액 환불.",
  },
  {
    id: "receipt", word: "receipt", ko: "영수증", ipa: "/rɪˈsiːt/", pos: "noun", level: "B1",
    examples: [
      { en: "Do you have the receipt?", ko: "영수증 있으세요?" },
      { en: "Keep your receipt in case you need to return it.", ko: "반품할 경우를 대비해 영수증을 보관하세요." },
    ],
    synonyms: ["proof of purchase"], antonyms: [], collocations: ["keep the receipt", "a copy of the receipt"],
    mistake: "p는 묵음: [리시트].",
    usage: "bill은 식당 계산서, receipt는 지불 후 받는 영수증.",
  },
  {
    id: "faulty", word: "faulty", ko: "결함이 있는", ipa: "/ˈfɔːlti/", pos: "adjective", level: "B1",
    examples: [
      { en: "The charger was faulty, so I took it back.", ko: "충전기가 불량이라 반품했다." },
      { en: "A faulty wire caused the fire.", ko: "결함 있는 전선이 화재를 일으켰다." },
    ],
    synonyms: ["broken", "defective"], antonyms: ["working", "perfect"], collocations: ["faulty goods", "a faulty product"],
    mistake: "'불량품'은 a faulty product / item.",
    usage: "명사 fault (결함; 잘못): It's not my fault.",
  },
  {
    id: "complaint", word: "complaint", ko: "불만, 항의", ipa: "/kəmˈpleɪnt/", pos: "noun", level: "B1",
    examples: [
      { en: "I'd like to make a complaint about the noise.", ko: "소음에 대해 항의하고 싶습니다." },
      { en: "The hotel received many complaints.", ko: "그 호텔은 많은 불만을 받았다." },
    ],
    synonyms: ["protest", "grievance"], antonyms: ["compliment"], collocations: ["make a complaint", "a formal complaint", "complaint about …"],
    mistake: "동사 complain, 명사 complaint: make a complain(✗).",
    usage: "compliment(칭찬)와 철자가 비슷하니 주의.",
  },
  {
    id: "replace", word: "replace", ko: "교체하다, 대신하다", ipa: "/rɪˈpleɪs/", pos: "verb", level: "B1",
    examples: [
      { en: "Could you replace this broken lamp?", ko: "이 고장 난 램프를 교체해 주시겠어요?" },
      { en: "Robots may replace some workers.", ko: "로봇이 일부 노동자를 대체할 수도 있다." },
    ],
    synonyms: ["change", "swap"], antonyms: ["keep"], collocations: ["replace A with B", "replace a battery"],
    mistake: "replace A with B = A를 B로 교체하다.",
    usage: "명사 replacement (교체품).",
  },
  {
    id: "damaged", word: "damaged", ko: "손상된, 파손된", ipa: "/ˈdæmɪdʒd/", pos: "adjective", level: "B1",
    examples: [
      { en: "The box arrived damaged.", ko: "상자가 파손된 채로 도착했다." },
      { en: "My suitcase was damaged on the flight.", ko: "비행 중에 내 여행 가방이 파손되었다." },
    ],
    synonyms: ["broken", "harmed"], antonyms: ["undamaged", "perfect"], collocations: ["badly damaged", "arrive damaged"],
    mistake: "명사 damage는 셀 수 없음: a damage(✗).",
    usage: "발음: [대미지드].",
  },
  {
    id: "reception", word: "reception", ko: "(호텔·회사) 안내 데스크", ipa: "/rɪˈsepʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "Please leave your key at reception.", ko: "열쇠는 프런트에 맡겨 주세요." },
      { en: "I called reception to ask for more towels.", ko: "수건을 더 달라고 프런트에 전화했다." },
    ],
    synonyms: ["front desk"], antonyms: [], collocations: ["at reception", "call reception", "the reception desk"],
    mistake: "한국어 '프런트'는 영어로 reception / front desk.",
    usage: "receptionist = 접수 직원. wedding reception = 결혼 피로연.",
  },
  {
    id: "reservation", word: "reservation", ko: "예약", ipa: "/ˌrezərˈveɪʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "I have a reservation under the name Kim.", ko: "김이라는 이름으로 예약했습니다." },
      { en: "Do I need to make a reservation?", ko: "예약해야 하나요?" },
    ],
    synonyms: ["booking"], antonyms: [], collocations: ["make a reservation", "have a reservation", "cancel a reservation"],
    mistake: "'예약하다'는 make a reservation / book (reserve도 가능).",
    usage: "영국에서는 booking이 더 흔합니다.",
  },
  {
    id: "check-in", word: "check in", ko: "체크인하다, 투숙 수속하다", ipa: "/ˌtʃek ˈɪn/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "What time can we check in?", ko: "몇 시에 체크인할 수 있나요?" },
      { en: "We checked in at 3 p.m. and checked out at noon.", ko: "우리는 오후 3시에 체크인하고 정오에 체크아웃했다." },
    ],
    synonyms: ["register"], antonyms: ["check out"], collocations: ["check in at a hotel", "online check-in", "check-in desk"],
    mistake: "명사는 하이픈: check-in time / check-out time.",
    usage: "공항에서도 씁니다: check in for a flight.",
  },
  {
    id: "facilities", word: "facilities", ko: "시설", ipa: "/fəˈsɪlətiz/", pos: "noun", level: "B1",
    examples: [
      { en: "The hotel has excellent facilities, including a pool and gym.", ko: "그 호텔은 수영장과 헬스장을 포함한 훌륭한 시설을 갖추고 있다." },
      { en: "Are there any facilities for disabled guests?", ko: "장애가 있는 손님을 위한 시설이 있나요?" },
    ],
    synonyms: ["amenities", "services"], antonyms: [], collocations: ["sports facilities", "modern facilities", "hotel facilities"],
    mistake: "보통 복수형으로 씁니다: facilities.",
    usage: "강세: fa-CIL-i-ties.",
  },
  {
    id: "room-service", word: "room service", ko: "룸서비스", ipa: "/ˈruːm ˌsɜːrvɪs/", pos: "noun", level: "B1",
    examples: [
      { en: "We ordered room service because we were too tired to go out.", ko: "너무 피곤해서 나가지 않고 룸서비스를 시켰다." },
      { en: "Is room service available 24 hours?", ko: "룸서비스는 24시간 이용 가능한가요?" },
    ],
    synonyms: ["in-room dining"], antonyms: [], collocations: ["order room service", "room service menu"],
    mistake: "관사 없이: order room service.",
    usage: "housekeeping = 객실 청소 서비스.",
  },
  {
    id: "upgrade", word: "upgrade", ko: "업그레이드(하다), 상위 등급으로 바꾸다", ipa: "/ˈʌpɡreɪd/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "They upgraded us to a suite for free!", ko: "무료로 스위트룸으로 업그레이드해 줬어!" },
      { en: "Is it possible to get an upgrade?", ko: "업그레이드가 가능할까요?" },
    ],
    synonyms: ["improve"], antonyms: ["downgrade"], collocations: ["get an upgrade", "upgrade to …", "a free upgrade"],
    mistake: "upgrade A to B: upgrade us to a better room.",
    usage: "소프트웨어 업그레이드에도 씁니다.",
  },
  {
    id: "schedule", word: "schedule", ko: "일정; 일정을 잡다", ipa: "/ˈskedʒuːl/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "My schedule is very busy this week.", ko: "이번 주 내 일정이 아주 바쁘다." },
      { en: "The meeting is scheduled for 3 p.m.", ko: "회의는 오후 3시로 잡혀 있다." },
    ],
    synonyms: ["timetable", "plan"], antonyms: [], collocations: ["a busy schedule", "on schedule", "behind schedule", "be scheduled for …"],
    mistake: "미국 [스케줄], 영국 [셰듈] 둘 다 맞습니다.",
    usage: "on schedule = 예정대로, behind schedule = 예정보다 늦게.",
  },
  {
    id: "postpone", word: "postpone", ko: "연기하다, 미루다", ipa: "/poʊstˈpoʊn/", pos: "verb", level: "B1",
    examples: [
      { en: "The match was postponed because of the rain.", ko: "비 때문에 경기가 연기되었다." },
      { en: "Can we postpone the meeting until Friday?", ko: "회의를 금요일로 미룰 수 있을까요?" },
    ],
    synonyms: ["put off", "delay"], antonyms: ["bring forward"], collocations: ["postpone until / to …", "postpone a meeting"],
    mistake: "postpone + -ing: postpone to go(✗) → postpone going.",
    usage: "put off는 구어적인 같은 뜻.",
  },
  {
    id: "cancel", word: "cancel", ko: "취소하다", ipa: "/ˈkænsəl/", pos: "verb", level: "B1",
    examples: [
      { en: "My flight was cancelled.", ko: "내 비행기가 결항되었다." },
      { en: "I had to cancel my dentist appointment.", ko: "치과 예약을 취소해야 했다." },
    ],
    synonyms: ["call off"], antonyms: ["confirm", "book"], collocations: ["cancel a booking", "cancel an order", "be cancelled"],
    mistake: "영국 cancelled, 미국 canceled.",
    usage: "명사 cancellation.",
  },
  {
    id: "confirm", word: "confirm", ko: "확인하다, 확정하다", ipa: "/kənˈfɜːrm/", pos: "verb", level: "B1",
    examples: [
      { en: "Could you confirm the time of the meeting?", ko: "회의 시간을 확인해 주시겠어요?" },
      { en: "I'm writing to confirm my booking.", ko: "예약을 확정하려고 메일 드립니다." },
    ],
    synonyms: ["check", "verify"], antonyms: ["cancel"], collocations: ["confirm a booking", "confirm the details", "confirm by email"],
    mistake: "check는 '확인해 보다', confirm은 '맞다고 확정하다'.",
    usage: "명사 confirmation (확인 메일 = confirmation email).",
  },
  {
    id: "agenda", word: "agenda", ko: "안건, 의제", ipa: "/əˈdʒendə/", pos: "noun", level: "B1",
    examples: [
      { en: "What's on the agenda for today's meeting?", ko: "오늘 회의 안건은 뭐예요?" },
      { en: "I'll send you the agenda before the meeting.", ko: "회의 전에 안건을 보내 드릴게요." },
    ],
    synonyms: ["schedule", "programme"], antonyms: [], collocations: ["on the agenda", "set the agenda", "the first item on the agenda"],
    mistake: "'다이어리(일정표)'의 뜻이 아니라 회의 안건 목록.",
    usage: "hidden agenda = 숨은 의도.",
  },
  {
    id: "reschedule", word: "reschedule", ko: "일정을 다시 잡다", ipa: "/ˌriːˈskedʒuːl/", pos: "verb", level: "B1",
    examples: [
      { en: "Could we reschedule our call for next week?", ko: "통화를 다음 주로 다시 잡을 수 있을까요?" },
      { en: "The interview has been rescheduled to Monday.", ko: "면접이 월요일로 변경되었다." },
    ],
    synonyms: ["move", "change the date"], antonyms: [], collocations: ["reschedule a meeting", "reschedule for / to …"],
    mistake: "re- = 다시. postpone(미루기)과 달리 앞당길 수도 있습니다.",
    usage: "move the meeting to … 도 같은 의미로 자주 씁니다.",
  },
  {
    id: "conference", word: "conference", ko: "학회, 회의", ipa: "/ˈkɑːnfərəns/", pos: "noun", level: "B1",
    examples: [
      { en: "I'm going to a conference in Singapore next month.", ko: "다음 달 싱가포르 학회에 간다." },
      { en: "She's giving a talk at the conference.", ko: "그녀는 그 학회에서 발표한다." },
    ],
    synonyms: ["convention", "meeting"], antonyms: [], collocations: ["attend a conference", "a conference call", "at a conference"],
    mistake: "강세: CON-fer-ence.",
    usage: "conference call = 전화(화상) 회의.",
  },
  {
    id: "itinerary", word: "itinerary", ko: "여행 일정표", ipa: "/aɪˈtɪnəreri/", pos: "noun", level: "B1",
    examples: [
      { en: "I've emailed you the itinerary for the business trip.", ko: "출장 일정표를 이메일로 보냈어요." },
      { en: "Our itinerary includes three cities in five days.", ko: "우리 일정은 5일 동안 세 도시를 포함한다." },
    ],
    synonyms: ["travel plan", "schedule"], antonyms: [], collocations: ["a detailed itinerary", "travel itinerary"],
    mistake: "발음: [아이티너레리], 강세는 둘째 음절.",
    usage: "항공권 예약 확인서도 itinerary라고 부릅니다.",
  },
  {
    id: "accommodation", word: "accommodation", ko: "숙소", ipa: "/əˌkɑːməˈdeɪʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "The company will pay for your accommodation.", ko: "회사가 숙박비를 부담할 것이다." },
      { en: "It's hard to find cheap accommodation in summer.", ko: "여름에는 싼 숙소를 찾기 어렵다." },
    ],
    synonyms: ["lodging", "place to stay"], antonyms: [], collocations: ["book accommodation", "cheap accommodation", "accommodation costs"],
    mistake: "철자: c 두 개, m 두 개. 영국에서는 셀 수 없는 명사.",
    usage: "미국에서는 accommodations(복수)도 씁니다.",
  },
  {
    id: "client", word: "client", ko: "고객, 의뢰인", ipa: "/ˈklaɪənt/", pos: "noun", level: "B1",
    examples: [
      { en: "I'm meeting an important client on Thursday.", ko: "목요일에 중요한 고객을 만난다." },
      { en: "Our clients are mostly small businesses.", ko: "우리 고객은 대부분 소규모 사업체다." },
    ],
    synonyms: ["customer"], antonyms: [], collocations: ["meet a client", "a new client", "client meeting"],
    mistake: "customer는 가게 손님, client는 전문 서비스(법률, 디자인 등)의 고객.",
    usage: "발음: [클라이언트].",
  },
  {
    id: "business-trip", word: "business trip", ko: "출장", ipa: "/ˈbɪznəs ˌtrɪp/", pos: "noun", level: "B1",
    examples: [
      { en: "My dad is away on a business trip this week.", ko: "아빠는 이번 주에 출장 중이시다." },
      { en: "I'm going on a business trip to Tokyo.", ko: "도쿄로 출장을 간다." },
    ],
    synonyms: ["work trip"], antonyms: ["holiday", "vacation"], collocations: ["go on a business trip", "be on a business trip"],
    mistake: "'출장 가다'는 go on a business trip (go to a business trip ✗).",
    usage: "travel for work도 같은 뜻.",
  },
  {
    id: "jet-lag", word: "jet lag", ko: "시차증", ipa: "/ˈdʒet ˌlæɡ/", pos: "noun", level: "B1",
    examples: [
      { en: "I always get terrible jet lag after flying to New York.", ko: "뉴욕에 갔다 오면 늘 시차 적응이 힘들다." },
      { en: "It took me three days to get over the jet lag.", ko: "시차증을 극복하는 데 사흘이 걸렸다." },
    ],
    synonyms: [], antonyms: [], collocations: ["have / get jet lag", "get over jet lag", "jet-lagged"],
    mistake: "셀 수 없는 명사: a jet lag(✗).",
    usage: "형용사 jet-lagged = 시차로 피곤한.",
  },
  {
    id: "preference", word: "preference", ko: "선호, 더 좋아하는 것", ipa: "/ˈprefərəns/", pos: "noun", level: "B1",
    examples: [
      { en: "Do you have a preference for a window or an aisle seat?", ko: "창가 좌석과 통로 좌석 중 선호하는 게 있으세요?" },
      { en: "My preference is to live near the sea.", ko: "나는 바다 근처에 사는 게 더 좋다." },
    ],
    synonyms: ["choice", "liking"], antonyms: ["dislike"], collocations: ["have a preference for", "personal preference", "in order of preference"],
    mistake: "동사 prefer는 뒤 강세 [프리퍼r], 명사 preference는 앞 강세 [프레퍼런스].",
    usage: "No preference. = 아무거나 괜찮아요(특별히 선호하는 것 없음).",
  },
  {
    id: "option", word: "option", ko: "선택지, 방법", ipa: "/ˈɑːpʃən/", pos: "noun", level: "B1",
    examples: [
      { en: "We have two options: rent or buy.", ko: "우리에게는 두 가지 선택지가 있다: 세를 살거나 사거나." },
      { en: "Taking the train is the cheapest option.", ko: "기차를 타는 것이 가장 싼 방법이다." },
    ],
    synonyms: ["choice", "alternative"], antonyms: [], collocations: ["the best option", "have no option but to", "keep your options open"],
    mistake: "have no option but to + 동사원형 = ~할 수밖에 없다.",
    usage: "optional = 선택적인(필수가 아닌).",
  },
  {
    id: "alternative", word: "alternative", ko: "대안; 대안이 되는", ipa: "/ɔːlˈtɜːrnətɪv/", pos: "noun / adjective", level: "B1",
    examples: [
      { en: "Is there an alternative to driving?", ko: "운전 말고 다른 방법이 있을까?" },
      { en: "We need an alternative plan.", ko: "우리는 대안이 필요하다." },
    ],
    synonyms: ["option", "substitute"], antonyms: [], collocations: ["an alternative to", "the only alternative", "an alternative plan"],
    mistake: "an alternative for ✗ → an alternative to.",
    usage: "alternatively = 그 대신에, 또는 (문장 앞에서).",
  },
  {
    id: "compromise", word: "compromise", ko: "타협; 타협하다", ipa: "/ˈkɑːmprəmaɪz/", pos: "noun / verb", level: "B1",
    examples: [
      { en: "We reached a compromise: a flat halfway between our offices.", ko: "우리는 타협했다: 두 회사 중간쯤에 있는 집으로." },
      { en: "You sometimes have to compromise.", ko: "때로는 타협해야 한다." },
    ],
    synonyms: ["agreement", "middle ground"], antonyms: ["disagreement"], collocations: ["reach a compromise", "make a compromise", "compromise on"],
    mistake: "앞 강세 [캄프러마이즈]. compromise on (무엇에 대해) 타협하다.",
    usage: "영어의 compromise는 긍정적인 '서로 양보'의 뜻이 강합니다.",
  },
  {
    id: "suit", word: "suit", ko: "(~에게) 맞다, 편하다", ipa: "/suːt/", pos: "verb", level: "B1",
    examples: [
      { en: "Does Friday suit you?", ko: "금요일 괜찮으세요?" },
      { en: "A small flat suits me fine.", ko: "작은 집이 나한테는 딱 맞아." },
    ],
    synonyms: ["be convenient for", "fit"], antonyms: [], collocations: ["suit someone", "suit your needs", "suit you down to the ground"],
    mistake: "suit to you ✗ → suit you (전치사 없음).",
    usage: "suitable = 적합한. 옷이 어울리다도 suit: That colour suits you.",
  },
  {
    id: "choice", word: "choice", ko: "선택, 선택권", ipa: "/tʃɔɪs/", pos: "noun", level: "B1",
    examples: [
      { en: "It was a difficult choice.", ko: "어려운 선택이었다." },
      { en: "There's a wide choice of flats in this area.", ko: "이 지역에는 고를 수 있는 집이 많다." },
    ],
    synonyms: ["option", "selection"], antonyms: [], collocations: ["make a choice", "have no choice", "a wide choice of", "by choice"],
    mistake: "do a choice ✗ → make a choice.",
    usage: "동사는 choose (choose – chose – chosen).",
  },
  {
    id: "landlord", word: "landlord", ko: "집주인 (임대인)", ipa: "/ˈlændlɔːrd/", pos: "noun", level: "B1",
    examples: [
      { en: "The landlord fixed the heating quickly.", ko: "집주인이 난방을 빨리 고쳐 줬다." },
      { en: "I pay the rent to my landlord every month.", ko: "매달 집주인에게 월세를 낸다." },
    ],
    synonyms: ["owner", "landlady (여성)"], antonyms: ["tenant"], collocations: ["contact the landlord", "a good / bad landlord"],
    mistake: "집주인을 house owner라고 하면 '집 소유자' 일반이 됩니다. 세입자 입장의 집주인은 landlord.",
    usage: "여성 집주인은 landlady라고도 하지만 요즘은 landlord를 성별 구분 없이 씁니다.",
  },
  {
    id: "tenant", word: "tenant", ko: "세입자", ipa: "/ˈtenənt/", pos: "noun", level: "B1",
    examples: [
      { en: "The previous tenant left the flat very clean.", ko: "이전 세입자가 집을 아주 깨끗하게 해 두고 나갔다." },
      { en: "Tenants must give one month's notice.", ko: "세입자는 한 달 전에 통보해야 한다." },
    ],
    synonyms: ["renter"], antonyms: ["landlord"], collocations: ["the previous tenant", "a new tenant", "tenants' rights"],
    mistake: "ten-ant [테넌트]. 앞 강세.",
    usage: "give notice = (이사 나간다고) 통보하다.",
  },
  {
    id: "deposit", word: "deposit", ko: "보증금, 계약금", ipa: "/dɪˈpɑːzɪt/", pos: "noun", level: "B1",
    examples: [
      { en: "You need to pay a deposit of one month's rent.", ko: "월세 한 달 치를 보증금으로 내야 한다." },
      { en: "We got our deposit back when we moved out.", ko: "이사 나갈 때 보증금을 돌려받았다." },
    ],
    synonyms: ["down payment"], antonyms: [], collocations: ["pay a deposit", "get your deposit back", "a security deposit"],
    mistake: "가운데 강세 [디파짓]. 은행에 돈을 맡기다(동사)도 deposit.",
    usage: "한국의 전세 보증금은 a large deposit (jeonse)처럼 설명합니다.",
  },
  {
    id: "furnished", word: "furnished", ko: "가구가 갖춰진", ipa: "/ˈfɜːrnɪʃt/", pos: "adjective", level: "B1",
    examples: [
      { en: "The flat is fully furnished.", ko: "그 집은 가구가 완비되어 있다." },
      { en: "An unfurnished flat is usually cheaper.", ko: "가구 없는 집이 보통 더 싸다." },
    ],
    synonyms: ["equipped"], antonyms: ["unfurnished", "empty"], collocations: ["fully furnished", "part-furnished", "a furnished flat"],
    mistake: "-ed는 /t/ 발음 [퍼니쉬트].",
    usage: "furniture(가구)는 셀 수 없는 명사: a piece of furniture.",
  },
  {
    id: "spacious", word: "spacious", ko: "넓은, 널찍한", ipa: "/ˈspeɪʃəs/", pos: "adjective", level: "B1",
    examples: [
      { en: "The living room is bright and spacious.", ko: "거실이 밝고 넓다." },
      { en: "We need a more spacious kitchen.", ko: "우리는 더 넓은 부엌이 필요하다." },
    ],
    synonyms: ["roomy", "large"], antonyms: ["cramped", "small"], collocations: ["bright and spacious", "a spacious room"],
    mistake: "wide는 폭이 넓은 것, 공간이 넓으면 spacious / big.",
    usage: "부동산 광고에서 매우 자주 쓰입니다.",
  },
  {
    id: "cramped", word: "cramped", ko: "비좁은", ipa: "/kræmpt/", pos: "adjective", level: "B1",
    examples: [
      { en: "Three of us lived in a cramped studio.", ko: "우리 셋은 비좁은 원룸에서 살았다." },
      { en: "The office feels cramped with so many desks.", ko: "책상이 너무 많아서 사무실이 비좁게 느껴진다." },
    ],
    synonyms: ["crowded", "tight"], antonyms: ["spacious", "roomy"], collocations: ["cramped conditions", "a cramped room", "feel cramped"],
    mistake: "narrow는 폭이 좁은 것. 공간이 답답하게 좁으면 cramped.",
    usage: "small보다 '불편할 정도로 좁다'는 부정적인 느낌.",
  },
  {
    id: "wake-up", word: "wake up", ko: "잠에서 깨다; (남을) 깨우다", ipa: "/ˌweɪk ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I usually wake up before my alarm goes off.", ko: "나는 보통 알람이 울리기 전에 깬다." },
      { en: "Could you wake me up at seven?", ko: "7시에 나 좀 깨워 줄래?" },
    ],
    synonyms: ["wake", "awake"], antonyms: ["fall asleep"], collocations: ["wake up early", "wake sb up", "wake up to (소리·소식)"],
    mistake: "wake up은 잠에서 깨는 것, get up은 침대에서 일어나는 것입니다.",
    usage: "과거형 woke up, 과거분사 woken up.",
  },
  {
    id: "sort-out", word: "sort out", ko: "해결하다, 정리하다", ipa: "/ˌsɔːrt ˈaʊt/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Don't worry, I'll sort it out.", ko: "걱정 마, 내가 해결할게." },
      { en: "I need to sort out my wardrobe this weekend.", ko: "이번 주말에 옷장을 정리해야 해." },
    ],
    synonyms: ["solve", "fix", "organize"], antonyms: ["mess up"], collocations: ["sort out a problem", "get sth sorted (out)"],
    mistake: "대명사는 가운데: sort it out (sort out it ✗).",
    usage: "영국 영어에서 특히 자주 씁니다. 'Sorted!' = 해결됐다!",
  },
  {
    id: "run-out-of", word: "run out of", ko: "~이 다 떨어지다, 바닥나다", ipa: "/ˌrʌn ˈaʊt əv/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "We've run out of milk.", ko: "우유가 다 떨어졌어." },
      { en: "My phone ran out of battery.", ko: "폰 배터리가 다 됐다." },
    ],
    synonyms: ["use up", "be out of"], antonyms: ["stock up on"], collocations: ["run out of time", "run out of money", "run out of ideas"],
    mistake: "of를 빼먹지 마세요: run out milk ✗.",
    usage: "목적어 없이: The milk has run out. (주어가 떨어진 물건)",
  },
  {
    id: "tidy-up", word: "tidy up", ko: "정돈하다, 치우다", ipa: "/ˌtaɪdi ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Please tidy up your room before the guests arrive.", ko: "손님 오기 전에 방 좀 치워." },
      { en: "It took an hour to tidy up after the party.", ko: "파티 후에 정리하는 데 한 시간 걸렸다." },
    ],
    synonyms: ["clean up", "clear up"], antonyms: ["mess up"], collocations: ["tidy up the house", "tidy up after sb"],
    mistake: "clean은 먼지를 닦는 것, tidy는 물건을 제자리에 두는 것.",
    usage: "형용사 tidy = 깔끔한, untidy = 지저분한.",
  },
  {
    id: "pick-up", word: "pick up", ko: "데리러 가다; 줍다; (물건을) 찾아오다", ipa: "/ˌpɪk ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I pick up my son from school at three.", ko: "나는 3시에 아들을 학교에서 데려온다." },
      { en: "Can you pick up some bread on your way home?", ko: "집에 오는 길에 빵 좀 사 올 수 있어?" },
    ],
    synonyms: ["collect", "fetch"], antonyms: ["drop off"], collocations: ["pick sb up from", "pick up a parcel", "pick up the phone"],
    mistake: "대명사는 가운데: pick them up.",
    usage: "pick up a language = 언어를 (자연스럽게) 익히다.",
  },
  {
    id: "drop-off", word: "drop off", ko: "(차로) 내려 주다, 갖다 놓다", ipa: "/ˌdrɑːp ˈɔːf/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "Can you drop me off at the station?", ko: "역에 나 좀 내려 줄래?" },
      { en: "I dropped off the documents at the office.", ko: "서류를 사무실에 갖다 놓았다." },
    ],
    synonyms: ["leave", "deliver"], antonyms: ["pick up"], collocations: ["drop sb off at", "drop off a parcel"],
    mistake: "drop off는 목적어 없이 '깜빡 잠들다'라는 뜻도 있습니다.",
    usage: "pick up ↔ drop off는 짝으로 익히세요.",
  },
  {
    id: "get-on-with", word: "get on with", ko: "~와 잘 지내다", ipa: "/ˌɡet ˈɑːn wɪð/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I get on well with my flatmates.", ko: "나는 룸메이트들과 잘 지낸다." },
      { en: "Do you get on with your boss?", ko: "상사랑 잘 지내?" },
    ],
    synonyms: ["get along with"], antonyms: ["fall out with"], collocations: ["get on well with", "get on badly with"],
    mistake: "well의 위치: get on well with (get on with well ✗).",
    usage: "get on with + 일 = (하던 일을) 계속하다: Let's get on with the meeting.",
  },
  {
    id: "fall-out", word: "fall out (with)", ko: "(~와) 싸우다, 사이가 틀어지다", ipa: "/ˌfɔːl ˈaʊt/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I fell out with my best friend over money.", ko: "돈 문제로 가장 친한 친구와 사이가 틀어졌다." },
      { en: "They fell out last year and haven't spoken since.", ko: "그들은 작년에 싸우고 그 후로 말을 안 한다." },
    ],
    synonyms: ["argue", "quarrel"], antonyms: ["make up", "get on with"], collocations: ["fall out with sb", "fall out over sth"],
    mistake: "과거형 fell out. 명사 a falling-out = 불화.",
    usage: "단순한 말다툼보다 관계가 나빠진 상태를 뜻합니다.",
  },
  {
    id: "make-up", word: "make up", ko: "화해하다", ipa: "/ˌmeɪk ˈʌp/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "They argued, but they made up the next day.", ko: "그들은 싸웠지만 다음 날 화해했다." },
      { en: "Have you made up with your sister yet?", ko: "언니랑 아직 화해 안 했어?" },
    ],
    synonyms: ["reconcile", "make peace"], antonyms: ["fall out"], collocations: ["make up with sb", "kiss and make up"],
    mistake: "make up은 '지어내다(make up a story)', 명사 make-up은 '화장'이라는 뜻도 있습니다.",
    usage: "fall out ↔ make up을 짝으로 익히세요.",
  },
  {
    id: "look-after", word: "look after", ko: "돌보다", ipa: "/ˌlʊk ˈæftər/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "My mum looks after my kids on Fridays.", ko: "금요일에는 엄마가 아이들을 봐 주신다." },
      { en: "Look after yourself!", ko: "몸 잘 챙겨!" },
    ],
    synonyms: ["take care of", "care for"], antonyms: ["neglect"], collocations: ["look after a child", "look after yourself", "look after sth for sb"],
    mistake: "비분리형: look after her (look her after ✗).",
    usage: "미국 영어는 take care of를 더 자주 씁니다.",
  },
  {
    id: "ask-out", word: "ask out", ko: "데이트 신청하다", ipa: "/ˌæsk ˈaʊt/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "He finally asked her out after six months.", ko: "그는 여섯 달 만에 드디어 그녀에게 데이트 신청을 했다." },
      { en: "Are you going to ask him out?", ko: "그에게 데이트 신청할 거야?" },
    ],
    synonyms: ["invite out"], antonyms: [], collocations: ["ask sb out", "ask sb out for dinner"],
    mistake: "대명사는 가운데: ask her out (ask out her ✗).",
    usage: "go out with sb = ~와 사귀다.",
  },
  {
    id: "put-up-with", word: "put up with", ko: "참다, 견디다", ipa: "/ˌpʊt ˈʌp wɪð/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I can't put up with the noise any more.", ko: "더는 소음을 못 참겠어." },
      { en: "How do you put up with him?", ko: "넌 그 사람을 어떻게 참아?" },
    ],
    synonyms: ["tolerate", "stand"], antonyms: ["complain about"], collocations: ["put up with noise", "can't put up with"],
    mistake: "목적어는 맨 뒤: put up with it (put it up with ✗).",
    usage: "격식체에서는 tolerate.",
  },
  {
    id: "regret", word: "regret", ko: "후회하다; 후회", ipa: "/rɪˈɡret/", pos: "verb / noun", level: "B1",
    examples: [
      { en: "I regret not travelling more when I was young.", ko: "젊었을 때 여행을 더 많이 하지 않은 게 후회된다." },
      { en: "My biggest regret is leaving university.", ko: "내 가장 큰 후회는 대학을 그만둔 것이다." },
    ],
    synonyms: ["be sorry about"], antonyms: ["be glad"], collocations: ["regret + -ing", "deeply regret", "have no regrets"],
    mistake: "regret + -ing = 한 일을 후회하다. regret to tell you = 유감스럽게도 알려 드리다 (격식).",
    usage: "No regrets! = 후회 없어!",
  },
  {
    id: "opportunity", word: "opportunity", ko: "기회", ipa: "/ˌɑːpərˈtuːnəti/", pos: "noun", level: "B1",
    examples: [
      { en: "I had the opportunity to study abroad, but I didn't take it.", ko: "유학 갈 기회가 있었지만 잡지 않았다." },
      { en: "This job is a great opportunity.", ko: "이 일은 좋은 기회다." },
    ],
    synonyms: ["chance"], antonyms: [], collocations: ["take an opportunity", "miss an opportunity", "a golden opportunity", "the opportunity to + 동사"],
    mistake: "강세는 셋째 음절: oppor-TU-nity.",
    usage: "chance보다 조금 더 격식 있는 단어.",
  },
  {
    id: "miss-out", word: "miss out (on)", ko: "(좋은 기회를) 놓치다", ipa: "/ˌmɪs ˈaʊt/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "I missed out on a great job because I applied too late.", ko: "너무 늦게 지원해서 좋은 일자리를 놓쳤다." },
      { en: "Come with us! You don't want to miss out.", ko: "같이 가자! 놓치면 아쉬울 거야." },
    ],
    synonyms: ["lose out", "miss"], antonyms: ["take advantage of"], collocations: ["miss out on sth", "feel like you're missing out"],
    mistake: "miss out 뒤에 목적어가 오면 on: miss out on the fun.",
    usage: "FOMO = fear of missing out (나만 놓칠까 봐 불안한 마음).",
  },
  {
    id: "blame", word: "blame", ko: "탓하다, 책임을 돌리다", ipa: "/bleɪm/", pos: "verb / noun", level: "B1",
    examples: [
      { en: "Don't blame yourself. It wasn't your fault.", ko: "자책하지 마. 네 잘못이 아니었어." },
      { en: "He blamed the traffic for being late.", ko: "그는 늦은 것을 교통 체증 탓으로 돌렸다." },
    ],
    synonyms: ["accuse", "hold responsible"], antonyms: ["forgive", "praise"], collocations: ["blame sb for sth", "blame yourself", "take the blame"],
    mistake: "blame sb for sth / blame sth on sb. blame to ✗.",
    usage: "I don't blame you. = 네가 그럴 만해 (이해한다).",
  },
  {
    id: "forgive", word: "forgive", ko: "용서하다", ipa: "/fərˈɡɪv/", pos: "verb", level: "B1",
    examples: [
      { en: "I'll never forgive myself for missing her wedding.", ko: "그녀의 결혼식에 못 간 나 자신을 절대 용서하지 못할 거야." },
      { en: "Please forgive me. I didn't mean it.", ko: "용서해 줘. 일부러 그런 게 아니었어." },
    ],
    synonyms: ["pardon", "excuse"], antonyms: ["blame"], collocations: ["forgive sb for sth", "forgive and forget"],
    mistake: "과거형 forgave, 과거분사 forgiven.",
    usage: "Forgive me for asking, but … = 실례지만 … (정중한 질문).",
  },
  {
    id: "look-back", word: "look back (on)", ko: "되돌아보다, 회상하다", ipa: "/ˌlʊk ˈbæk/", pos: "phrasal verb", level: "B1",
    examples: [
      { en: "When I look back on my school days, I feel happy.", ko: "학창 시절을 되돌아보면 행복해진다." },
      { en: "Looking back, I should have chosen a different major.", ko: "돌이켜 보면 다른 전공을 골랐어야 했다." },
    ],
    synonyms: ["remember", "reflect on"], antonyms: ["look ahead", "look forward to"], collocations: ["look back on sth", "looking back, …", "never look back"],
    mistake: "목적어가 있으면 look back on: look back on my life.",
    usage: "I've never looked back. = (결정 후) 한 번도 후회한 적 없다.",
  },
  {
    id: "emigrate", word: "emigrate", ko: "(다른 나라로) 이민 가다", ipa: "/ˈemɪɡreɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "My uncle emigrated to Canada in 1998.", ko: "삼촌은 1998년에 캐나다로 이민 갔다." },
      { en: "They're thinking of emigrating to Australia.", ko: "그들은 호주로 이민 가는 것을 생각하고 있다." },
    ],
    synonyms: ["move abroad", "relocate"], antonyms: ["return home"], collocations: ["emigrate to", "emigrate from"],
    mistake: "떠나는 입장 = emigrate, 들어오는 입장 = immigrate.",
    usage: "명사 emigration, 사람 emigrant / immigrant.",
  },
  {
    id: "career-change", word: "career change", ko: "직업(진로) 전환", ipa: "/kəˈrɪr ˌtʃeɪndʒ/", pos: "noun", level: "B1",
    examples: [
      { en: "At 40, she made a career change from banking to teaching.", ko: "40세에 그녀는 은행원에서 교사로 진로를 바꿨다." },
      { en: "A career change can be scary but exciting.", ko: "직업을 바꾸는 것은 무섭지만 설레는 일일 수 있다." },
    ],
    synonyms: ["change of career"], antonyms: [], collocations: ["make a career change", "consider a career change"],
    mistake: "career [커리어r]는 뒤 강세. carrier(운반하는 것)와 다릅니다.",
    usage: "change careers = 직업을 바꾸다 (복수형 careers).",
  },
  {
    id: "quit", word: "quit", ko: "그만두다", ipa: "/kwɪt/", pos: "verb", level: "B1",
    examples: [
      { en: "He quit his job to start his own business.", ko: "그는 자기 사업을 시작하려고 일을 그만뒀다." },
      { en: "I quit smoking five years ago.", ko: "나는 5년 전에 담배를 끊었다." },
    ],
    synonyms: ["leave", "give up", "resign"], antonyms: ["start", "continue"], collocations: ["quit your job", "quit smoking", "quit school"],
    mistake: "과거형과 과거분사도 quit (quitted는 드묾). quit + -ing.",
    usage: "격식 있는 '사직하다'는 resign.",
  },
  {
    id: "retrain", word: "retrain", ko: "재교육을 받다, 새 기술을 배우다", ipa: "/ˌriːˈtreɪn/", pos: "verb", level: "B1",
    examples: [
      { en: "After the factory closed, he retrained as a nurse.", ko: "공장이 문을 닫은 후 그는 간호사가 되기 위해 다시 교육을 받았다." },
      { en: "Many people retrain in their thirties.", ko: "많은 사람들이 30대에 새 직업 교육을 받는다." },
    ],
    synonyms: ["learn new skills", "requalify"], antonyms: [], collocations: ["retrain as a …", "retrain in sth"],
    mistake: "retrain as + 직업: retrain as a programmer.",
    usage: "명사 retraining = 재교육.",
  },
  {
    id: "independent", word: "independent", ko: "독립적인, 자립한", ipa: "/ˌɪndɪˈpendənt/", pos: "adjective", level: "B1",
    examples: [
      { en: "Living alone made me more independent.", ko: "혼자 사는 것이 나를 더 독립적으로 만들었다." },
      { en: "She became financially independent at 22.", ko: "그녀는 22살에 경제적으로 독립했다." },
    ],
    synonyms: ["self-sufficient"], antonyms: ["dependent"], collocations: ["financially independent", "become independent", "independent of sb"],
    mistake: "independent of (from ✗가 흔한 실수이지만 from도 쓰임). 명사 independence.",
    usage: "independent는 '혼자 할 수 있는'이라는 긍정적인 뜻.",
  },
  {
    id: "mortgage", word: "mortgage", ko: "주택 담보 대출", ipa: "/ˈmɔːrɡɪdʒ/", pos: "noun", level: "B1",
    examples: [
      { en: "We took out a mortgage to buy our first home.", ko: "첫 집을 사려고 주택 담보 대출을 받았다." },
      { en: "It will take 25 years to pay off the mortgage.", ko: "대출을 다 갚는 데 25년이 걸릴 것이다." },
    ],
    synonyms: ["home loan"], antonyms: [], collocations: ["take out a mortgage", "pay off a mortgage", "mortgage payments"],
    mistake: "t는 묵음 [모r기지].",
    usage: "pay off = (빚을) 다 갚다.",
  },
  {
    id: "anecdote", word: "anecdote", ko: "일화, (짧은) 재미있는 이야기", ipa: "/ˈænɪkdoʊt/", pos: "noun", level: "B2",
    examples: [
      { en: "He told a funny anecdote about his first day at work.", ko: "그는 첫 출근 날에 대한 재미있는 일화를 들려주었다." },
      { en: "Her speech was full of personal anecdotes.", ko: "그녀의 연설은 개인적인 일화로 가득했다." },
    ],
    synonyms: ["story", "tale"], antonyms: [], collocations: ["tell an anecdote", "a funny anecdote", "anecdotal evidence"],
    mistake: "앞 강세 [애닉도트]. antidote(해독제)와 혼동하지 마세요.",
    usage: "anecdotal evidence = 개인 경험에 근거한 (과학적이지 않은) 증거.",
  },
  {
    id: "plot", word: "plot", ko: "줄거리; 음모", ipa: "/plɑːt/", pos: "noun", level: "B2",
    examples: [
      { en: "The plot was so complicated that I got lost.", ko: "줄거리가 너무 복잡해서 길을 잃었다." },
      { en: "Don't tell me the plot – I haven't seen it yet!", ko: "줄거리 말하지 마. 아직 안 봤어!" },
    ],
    synonyms: ["storyline"], antonyms: [], collocations: ["the main plot", "a gripping plot", "plot twist"],
    mistake: "story는 이야기 전체, plot은 사건이 전개되는 구조.",
    usage: "plot은 동사로 '음모를 꾸미다'라는 뜻도 있습니다.",
  },
  {
    id: "twist", word: "twist", ko: "(이야기의) 반전", ipa: "/twɪst/", pos: "noun", level: "B2",
    examples: [
      { en: "The film has an amazing twist at the end.", ko: "그 영화는 끝에 놀라운 반전이 있다." },
      { en: "In a strange twist of fate, they met again in Rome.", ko: "기묘한 운명의 장난으로 그들은 로마에서 다시 만났다." },
    ],
    synonyms: ["surprise", "turn"], antonyms: [], collocations: ["a plot twist", "an unexpected twist", "a twist of fate"],
    mistake: "'반전'을 reverse라고 하지 않습니다. 이야기의 반전은 twist.",
    usage: "동사 twist = 비틀다, 삐다 (twist your ankle).",
  },
  {
    id: "gripping", word: "gripping", ko: "손에 땀을 쥐게 하는, 몰입감 있는", ipa: "/ˈɡrɪpɪŋ/", pos: "adjective", level: "B2",
    examples: [
      { en: "It's a gripping thriller – I read it in one night.", ko: "몰입감 있는 스릴러라서 하룻밤에 다 읽었다." },
      { en: "The final episode was absolutely gripping.", ko: "마지막 회는 정말 손에 땀을 쥐게 했다." },
    ],
    synonyms: ["exciting", "thrilling", "page-turner (책)"], antonyms: ["dull", "boring"], collocations: ["a gripping story", "absolutely gripping"],
    mistake: "grip = 꽉 잡다. 이야기가 독자를 꽉 붙잡는다는 이미지.",
    usage: "책이나 드라마 리뷰에서 자주 쓰입니다.",
  },
  {
    id: "flashback", word: "flashback", ko: "회상 장면, 플래시백", ipa: "/ˈflæʃbæk/", pos: "noun", level: "B2",
    examples: [
      { en: "The film starts with a flashback to the hero's childhood.", ko: "영화는 주인공의 어린 시절 회상 장면으로 시작한다." },
      { en: "The smell gave me a flashback to my grandmother's kitchen.", ko: "그 냄새가 할머니 부엌의 기억을 갑자기 떠올리게 했다." },
    ],
    synonyms: ["memory", "recollection"], antonyms: ["flash-forward"], collocations: ["in a flashback", "a flashback to"],
    mistake: "a flashback to + 시점/장소 (of ✗가 아닌 to).",
    usage: "영어 이야기에서 플래시백은 주로 과거완료로 시작합니다.",
  },
  {
    id: "unexpectedly", word: "unexpectedly", ko: "뜻밖에, 예상치 못하게", ipa: "/ˌʌnɪkˈspektɪdli/", pos: "adverb", level: "B2",
    examples: [
      { en: "My cousin arrived unexpectedly last night.", ko: "어젯밤 사촌이 예고 없이 찾아왔다." },
      { en: "Unexpectedly, the shy student won the speech contest.", ko: "뜻밖에도 그 수줍은 학생이 말하기 대회에서 우승했다." },
    ],
    synonyms: ["surprisingly", "suddenly", "out of the blue"], antonyms: ["predictably", "as expected"], collocations: ["arrive unexpectedly", "die unexpectedly"],
    mistake: "un- + expected + -ly. 철자 주의.",
    usage: "out of the blue = 아무 예고 없이 (구어).",
  },
  {
    id: "grab", word: "grab", ko: "움켜잡다, 낚아채다", ipa: "/ɡræb/", pos: "verb", level: "B2",
    examples: [
      { en: "Someone grabbed my bag and ran away.", ko: "누군가 내 가방을 낚아채고 도망갔다." },
      { en: "Let's grab a coffee before the meeting.", ko: "회의 전에 커피 한잔하자." },
    ],
    synonyms: ["seize", "snatch"], antonyms: ["release", "let go of"], collocations: ["grab sb's arm", "grab a bite", "grab a coffee"],
    mistake: "과거형 grabbed (b 두 번).",
    usage: "구어에서 grab a coffee / a bite = 간단히 먹다.",
  },
  {
    id: "rush", word: "rush", ko: "급히 가다, 서두르다", ipa: "/rʌʃ/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "She rushed to the hospital when she heard the news.", ko: "소식을 듣고 그녀는 병원으로 급히 달려갔다." },
      { en: "Sorry, I'm in a rush.", ko: "미안, 지금 급해." },
    ],
    synonyms: ["hurry", "dash"], antonyms: ["dawdle", "take your time"], collocations: ["rush to", "in a rush", "rush hour"],
    mistake: "rush는 hurry보다 더 급하고 극적인 느낌.",
    usage: "Don't rush me! = 재촉하지 마!",
  },
  {
    id: "stare", word: "stare", ko: "빤히 쳐다보다, 응시하다", ipa: "/ster/", pos: "verb", level: "B2",
    examples: [
      { en: "Everyone stared at me when I walked in.", ko: "내가 들어가자 모두가 나를 빤히 쳐다봤다." },
      { en: "He sat staring out of the window.", ko: "그는 창밖을 응시하며 앉아 있었다." },
    ],
    synonyms: ["gaze", "gape"], antonyms: ["glance"], collocations: ["stare at", "stare into space", "stare in disbelief"],
    mistake: "stare at + 대상. stair(계단)와 발음이 같습니다.",
    usage: "It's rude to stare. = 빤히 쳐다보는 건 무례해.",
  },
  {
    id: "scream", word: "scream", ko: "비명을 지르다; 비명", ipa: "/skriːm/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "She screamed when she saw the spider.", ko: "거미를 보고 그녀는 비명을 질렀다." },
      { en: "We heard a scream from the next room.", ko: "옆방에서 비명 소리가 들렸다." },
    ],
    synonyms: ["shriek", "yell"], antonyms: ["whisper"], collocations: ["scream in pain", "scream for help", "let out a scream"],
    mistake: "shout는 크게 외치다, scream은 공포·고통의 비명.",
    usage: "scream with laughter = 자지러지게 웃다.",
  },
  {
    id: "glance", word: "glance", ko: "흘끗 보다; 흘끗 봄", ipa: "/ɡlæns/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "She glanced at her watch and stood up.", ko: "그녀는 시계를 흘끗 보더니 일어섰다." },
      { en: "At first glance, the room looked empty.", ko: "언뜻 보기에 방은 비어 있는 것 같았다." },
    ],
    synonyms: ["peek", "glimpse"], antonyms: ["stare"], collocations: ["glance at", "at first glance", "a quick glance"],
    mistake: "glance at (짧게 보다) ↔ stare at (오래 보다).",
    usage: "at a glance = 한눈에.",
  },
  {
    id: "collapse", word: "collapse", ko: "쓰러지다, 무너지다", ipa: "/kəˈlæps/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "The runner collapsed just before the finish line.", ko: "그 주자는 결승선 직전에 쓰러졌다." },
      { en: "The old bridge collapsed in the storm.", ko: "오래된 다리가 폭풍에 무너졌다." },
    ],
    synonyms: ["fall down", "break down"], antonyms: ["stand", "recover"], collocations: ["collapse with exhaustion", "the collapse of a company"],
    mistake: "뒤 강세 [컬랩스].",
    usage: "회사나 경제의 붕괴에도 씁니다: the collapse of the bank.",
  },
  {
    id: "decision", word: "decision", ko: "결정", ipa: "/dɪˈsɪʒən/", pos: "noun", level: "B2",
    examples: [
      { en: "Moving abroad was the best decision I've ever made.", ko: "외국으로 이사한 것은 내가 내린 최고의 결정이었다." },
      { en: "We need to reach a decision by Friday.", ko: "금요일까지 결정을 내려야 한다." },
    ],
    synonyms: ["choice", "judgement"], antonyms: ["indecision"], collocations: ["make a decision", "a difficult decision", "reach a decision", "a snap decision"],
    mistake: "do a decision ✗ → make a decision.",
    usage: "decisive = 결단력 있는, 결정적인.",
  },
  {
    id: "consequence", word: "consequence", ko: "결과, (특히 나쁜) 영향", ipa: "/ˈkɑːnsəkwens/", pos: "noun", level: "B2",
    examples: [
      { en: "He didn't think about the consequences of his actions.", ko: "그는 자기 행동의 결과를 생각하지 않았다." },
      { en: "As a consequence, the company lost millions.", ko: "그 결과 회사는 수백만 달러를 잃었다." },
    ],
    synonyms: ["result", "effect", "outcome"], antonyms: ["cause"], collocations: ["face the consequences", "serious consequences", "as a consequence"],
    mistake: "result보다 '좋지 않은 결과'의 느낌이 강합니다.",
    usage: "consequently = 그 결과 (격식 연결어).",
  },
  {
    id: "crossroads", word: "crossroads", ko: "갈림길, 기로", ipa: "/ˈkrɔːsroʊdz/", pos: "noun", level: "B2",
    examples: [
      { en: "At 30, I was at a crossroads in my career.", ko: "서른 살에 나는 경력의 기로에 서 있었다." },
      { en: "Turn left at the crossroads.", ko: "교차로에서 왼쪽으로 도세요." },
    ],
    synonyms: ["turning point", "junction"], antonyms: [], collocations: ["at a crossroads", "reach a crossroads"],
    mistake: "단수도 crossroads (s를 빼지 않음): a crossroads.",
    usage: "비유적으로 인생의 중요한 선택 순간.",
  },
  {
    id: "life-changing", word: "life-changing", ko: "인생을 바꾸는", ipa: "/ˈlaɪf ˌtʃeɪndʒɪŋ/", pos: "adjective", level: "B2",
    examples: [
      { en: "Volunteering in Africa was a life-changing experience.", ko: "아프리카에서의 봉사는 인생을 바꾼 경험이었다." },
      { en: "She received a life-changing amount of money.", ko: "그녀는 인생이 바뀔 만한 액수의 돈을 받았다." },
    ],
    synonyms: ["transformative", "momentous"], antonyms: ["trivial", "minor"], collocations: ["a life-changing experience", "a life-changing decision"],
    mistake: "하이픈을 넣어 한 단어처럼 씁니다.",
    usage: "life-saving = 생명을 구하는, life-threatening = 생명을 위협하는.",
  },
  {
    id: "hindsight", word: "hindsight", ko: "(일이 지난 뒤의) 깨달음, 사후 판단", ipa: "/ˈhaɪndsaɪt/", pos: "noun", level: "B2",
    examples: [
      { en: "With hindsight, I should have taken the job.", ko: "지나고 보니 그 일을 받아들였어야 했다." },
      { en: "Hindsight is a wonderful thing.", ko: "지나고 나서야 다 보이는 법이지." },
    ],
    synonyms: ["looking back", "retrospect"], antonyms: ["foresight"], collocations: ["with hindsight", "in hindsight"],
    mistake: "with / in hindsight = 지나고 보니 (관사 없음).",
    usage: "should have와 함께 자주 쓰입니다.",
  },
  {
    id: "reconsider", word: "reconsider", ko: "재고하다, 다시 생각하다", ipa: "/ˌriːkənˈsɪdər/", pos: "verb", level: "B2",
    examples: [
      { en: "Please reconsider your decision.", ko: "결정을 다시 생각해 주세요." },
      { en: "After talking to her parents, she reconsidered.", ko: "부모님과 이야기한 후 그녀는 생각을 바꿨다." },
    ],
    synonyms: ["rethink", "think again"], antonyms: ["confirm"], collocations: ["reconsider a decision", "reconsider your position"],
    mistake: "re- + consider. 목적어 없이도 씁니다.",
    usage: "격식 있는 요청에서 자주: We would ask you to reconsider.",
  },
  {
    id: "luck", word: "luck", ko: "운, 행운", ipa: "/lʌk/", pos: "noun", level: "B2",
    examples: [
      { en: "It was pure luck that we found the hotel.", ko: "우리가 그 호텔을 찾은 건 순전히 운이었다." },
      { en: "Good luck with your interview!", ko: "면접 잘 봐!" },
    ],
    synonyms: ["fortune", "chance"], antonyms: ["bad luck", "misfortune"], collocations: ["pure luck", "bad luck", "have luck", "a stroke of luck", "push your luck"],
    mistake: "luck은 셀 수 없는 명사: a luck ✗.",
    usage: "push your luck = 운을 너무 믿고 무리하다.",
  },
  {
    id: "fate", word: "fate", ko: "운명", ipa: "/feɪt/", pos: "noun", level: "B2",
    examples: [
      { en: "It must have been fate that we sat next to each other.", ko: "우리가 옆자리에 앉은 건 운명이었음에 틀림없다." },
      { en: "Nobody knows what fate has in store.", ko: "운명이 무엇을 준비해 두었는지 아무도 모른다." },
    ],
    synonyms: ["destiny"], antonyms: ["chance", "free will"], collocations: ["a twist of fate", "tempt fate", "seal sb's fate"],
    mistake: "fate는 보통 관사 없이 씁니다: It was fate.",
    usage: "tempt fate = 괜히 불운을 부르는 행동을 하다.",
  },
  {
    id: "coincidence", word: "coincidence", ko: "우연의 일치", ipa: "/koʊˈɪnsɪdəns/", pos: "noun", level: "B2",
    examples: [
      { en: "What a coincidence! I was just thinking about you.", ko: "정말 우연이다! 방금 네 생각하고 있었는데." },
      { en: "By coincidence, we were on the same flight.", ko: "우연히도 우리는 같은 비행기에 탔다." },
    ],
    synonyms: ["chance", "fluke"], antonyms: ["plan", "design"], collocations: ["what a coincidence", "by coincidence", "pure coincidence"],
    mistake: "강세 co-IN-cidence [코인시던스].",
    usage: "It's no coincidence that … = ~은 우연이 아니다.",
  },
  {
    id: "fortunate", word: "fortunate", ko: "운이 좋은, 다행인", ipa: "/ˈfɔːrtʃənət/", pos: "adjective", level: "B2",
    examples: [
      { en: "We were fortunate to find a seat on the last train.", ko: "운 좋게도 막차에서 자리를 찾았다." },
      { en: "Fortunately, nobody was hurt.", ko: "다행히 아무도 다치지 않았다." },
    ],
    synonyms: ["lucky"], antonyms: ["unfortunate", "unlucky"], collocations: ["be fortunate to", "fortunate enough to", "the less fortunate"],
    mistake: "lucky보다 조금 더 격식 있는 표현.",
    usage: "the less fortunate = 형편이 어려운 사람들.",
  },
  {
    id: "narrowly", word: "narrowly", ko: "간신히, 아슬아슬하게", ipa: "/ˈnæroʊli/", pos: "adverb", level: "B2",
    examples: [
      { en: "The cyclist narrowly avoided the bus.", ko: "자전거 탄 사람이 아슬아슬하게 버스를 피했다." },
      { en: "Our team narrowly lost the final.", ko: "우리 팀은 결승에서 아깝게 졌다." },
    ],
    synonyms: ["just", "barely"], antonyms: ["easily", "comfortably"], collocations: ["narrowly avoid", "narrowly escape", "narrowly miss", "narrowly win / lose"],
    mistake: "narrow(좁은)에서 온 말이지만 '아슬아슬하게'의 뜻.",
    usage: "a narrow escape = 구사일생.",
  },
  {
    id: "by-chance", word: "by chance", ko: "우연히", ipa: "/baɪ ˈtʃæns/", pos: "phrase", level: "B2",
    examples: [
      { en: "I met my best friend by chance on a train.", ko: "나는 기차에서 우연히 가장 친한 친구를 만났다." },
      { en: "Do you, by any chance, have a pen?", ko: "혹시 펜 있으세요?" },
    ],
    synonyms: ["by accident", "accidentally", "by coincidence"], antonyms: ["on purpose", "deliberately"], collocations: ["by pure chance", "by any chance"],
    mistake: "by a chance ✗ → by chance.",
    usage: "by any chance = 혹시 (정중한 질문).",
  },
  {
    id: "allegedly", word: "allegedly", ko: "주장(혐의)에 따르면", ipa: "/əˈledʒɪdli/", pos: "adverb", level: "B2",
    examples: [
      { en: "The minister allegedly accepted bribes.", ko: "그 장관은 뇌물을 받은 혐의를 받고 있다." },
      { en: "He was allegedly seen near the bank that night.", ko: "그는 그날 밤 은행 근처에서 목격되었다고 한다." },
    ],
    synonyms: ["supposedly", "reportedly"], antonyms: ["definitely", "certainly"], collocations: ["allegedly involved", "allegedly stole"],
    mistake: "[얼레지들리]. 사실로 증명되지 않은 주장에 씁니다.",
    usage: "명사 allegation = 혐의, 주장. 동사 allege.",
  },
  {
    id: "reportedly", word: "reportedly", ko: "보도에 따르면, 전해진 바로는", ipa: "/rɪˈpɔːrtɪdli/", pos: "adverb", level: "B2",
    examples: [
      { en: "The singer is reportedly planning a world tour.", ko: "보도에 따르면 그 가수는 월드 투어를 계획하고 있다." },
      { en: "The company has reportedly lost millions.", ko: "그 회사는 수백만 달러를 잃은 것으로 전해진다." },
    ],
    synonyms: ["allegedly", "apparently"], antonyms: ["officially"], collocations: ["reportedly planning", "reportedly worth"],
    mistake: "report(보도하다) + -ed + -ly.",
    usage: "뉴스에서 출처가 확인되지 않은 정보를 전할 때.",
  },
  {
    id: "claim", word: "claim", ko: "주장하다; 주장", ipa: "/kleɪm/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "He claims that he was at home all evening.", ko: "그는 저녁 내내 집에 있었다고 주장한다." },
      { en: "There is no evidence to support her claim.", ko: "그녀의 주장을 뒷받침할 증거가 없다." },
    ],
    synonyms: ["state", "assert", "allege"], antonyms: ["deny"], collocations: ["claim that", "claim to be", "make a claim", "support a claim"],
    mistake: "한국어의 '클레임(불만)'과 다릅니다. 불만은 complaint.",
    usage: "claim to be + 명사 = ~라고 자칭하다.",
  },
  {
    id: "source", word: "source", ko: "출처, 정보원", ipa: "/sɔːrs/", pos: "noun", level: "B2",
    examples: [
      { en: "According to a reliable source, the deal is almost done.", ko: "믿을 만한 소식통에 따르면 거래가 거의 성사되었다." },
      { en: "Always check your sources.", ko: "항상 출처를 확인해라." },
    ],
    synonyms: ["origin", "informant"], antonyms: [], collocations: ["a reliable source", "an anonymous source", "sources say", "the source of"],
    mistake: "sauce(소스)와 철자·뜻이 다릅니다.",
    usage: "sources close to … = ~와 가까운 소식통.",
  },
  {
    id: "spokesperson", word: "spokesperson", ko: "대변인", ipa: "/ˈspoʊkspɜːrsən/", pos: "noun", level: "B2",
    examples: [
      { en: "A police spokesperson said the investigation was continuing.", ko: "경찰 대변인은 수사가 계속되고 있다고 말했다." },
      { en: "The company's spokesperson refused to comment.", ko: "회사 대변인은 논평을 거부했다." },
    ],
    synonyms: ["representative", "spokesman / spokeswoman"], antonyms: [], collocations: ["a government spokesperson", "a spokesperson for"],
    mistake: "spokesman / spokeswoman 대신 성별 중립적인 spokesperson을 많이 씁니다.",
    usage: "refuse to comment / decline to comment = 논평을 거부하다.",
  },
  {
    id: "according-to", word: "according to", ko: "~에 따르면", ipa: "/əˈkɔːrdɪŋ tu/", pos: "preposition", level: "B2",
    examples: [
      { en: "According to the weather forecast, it will snow tomorrow.", ko: "일기 예보에 따르면 내일 눈이 온다." },
      { en: "According to police, the man was driving too fast.", ko: "경찰에 따르면 그 남자는 과속하고 있었다." },
    ],
    synonyms: ["as reported by", "in the words of"], antonyms: [], collocations: ["according to experts", "according to a study", "according to plan"],
    mistake: "according to me ✗ → in my opinion. 자기 의견에는 쓰지 않습니다.",
    usage: "according to plan = 계획대로.",
  },
  {
    id: "repair", word: "repair", ko: "수리하다; 수리", ipa: "/rɪˈper/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "I had my laptop repaired last week.", ko: "지난주에 노트북을 수리받았다." },
      { en: "The road is closed for repairs.", ko: "그 도로는 보수 공사로 폐쇄되었다." },
    ],
    synonyms: ["fix", "mend"], antonyms: ["break", "damage"], collocations: ["have sth repaired", "beyond repair", "closed for repairs"],
    mistake: "fix보다 조금 더 격식 있는 단어.",
    usage: "beyond repair = 고칠 수 없을 정도로.",
  },
  {
    id: "install", word: "install", ko: "설치하다", ipa: "/ɪnˈstɔːl/", pos: "verb", level: "B2",
    examples: [
      { en: "We're having a new boiler installed.", ko: "새 보일러를 설치할 예정이다." },
      { en: "Install the latest update before you restart.", ko: "재시작하기 전에 최신 업데이트를 설치하세요." },
    ],
    synonyms: ["put in", "set up"], antonyms: ["remove", "uninstall"], collocations: ["install software", "have sth installed", "installation"],
    mistake: "뒤 강세 [인스톨].",
    usage: "명사 installation = 설치, 설치 미술.",
  },
  {
    id: "deliver", word: "deliver", ko: "배달하다", ipa: "/dɪˈlɪvər/", pos: "verb", level: "B2",
    examples: [
      { en: "Can you have the sofa delivered on Saturday?", ko: "소파를 토요일에 배달받을 수 있나요?" },
      { en: "The parcel was delivered to the wrong address.", ko: "택배가 잘못된 주소로 배달되었다." },
    ],
    synonyms: ["bring", "drop off"], antonyms: ["collect", "pick up"], collocations: ["deliver a parcel", "free delivery", "deliver a speech"],
    mistake: "명사는 delivery. deliver a speech = 연설하다.",
    usage: "have sth delivered = 배달시키다.",
  },
  {
    id: "plumber", word: "plumber", ko: "배관공", ipa: "/ˈplʌmər/", pos: "noun", level: "B2",
    examples: [
      { en: "We called a plumber to fix the leaking pipe.", ko: "새는 파이프를 고치려고 배관공을 불렀다." },
      { en: "Good plumbers are hard to find.", ko: "좋은 배관공은 찾기 어렵다." },
    ],
    synonyms: [], antonyms: [], collocations: ["call a plumber", "an emergency plumber"],
    mistake: "b는 묵음 [플러머r].",
    usage: "plumbing = 배관 (시설).",
  },
  {
    id: "mechanic", word: "mechanic", ko: "정비사", ipa: "/məˈkænɪk/", pos: "noun", level: "B2",
    examples: [
      { en: "The mechanic said the brakes needed replacing.", ko: "정비사가 브레이크를 교체해야 한다고 했다." },
      { en: "I take my car to the same mechanic every year.", ko: "나는 매년 같은 정비사에게 차를 맡긴다." },
    ],
    synonyms: ["technician"], antonyms: [], collocations: ["a car mechanic", "take sth to a mechanic"],
    mistake: "ch는 [k] 소리: [머캐닉].",
    usage: "mechanical = 기계적인.",
  },
  {
    id: "dry-cleaner", word: "dry cleaner's", ko: "세탁소", ipa: "/ˌdraɪ ˈkliːnərz/", pos: "noun", level: "B2",
    examples: [
      { en: "I need to take my suit to the dry cleaner's.", ko: "양복을 세탁소에 맡겨야 한다." },
      { en: "I'm having my coat dry-cleaned.", ko: "코트를 드라이클리닝 맡겼다." },
    ],
    synonyms: ["laundry"], antonyms: [], collocations: ["take sth to the dry cleaner's", "have sth dry-cleaned"],
    mistake: "가게 이름은 's를 붙여 the dry cleaner's.",
    usage: "the hairdresser's, the dentist's처럼 's = 가게/장소.",
  },
  {
    id: "nevertheless", word: "nevertheless", ko: "그럼에도 불구하고", ipa: "/ˌnevəðəˈles/", pos: "adverb", level: "B2",
    examples: [
      { en: "The task was difficult. Nevertheless, we finished on time.", ko: "그 일은 어려웠다. 그럼에도 불구하고 우리는 제시간에 끝냈다." },
      { en: "It's an old car; nevertheless, it runs well.", ko: "오래된 차이지만 그래도 잘 달린다." },
    ],
    synonyms: ["nonetheless", "even so", "however"], antonyms: ["therefore"], collocations: ["but nevertheless", "nevertheless true"],
    mistake: "접속사가 아니므로 쉼표만으로 두 절을 잇지 않습니다. 강세는 마지막 음절 LESS.",
    usage: "앞 내용에도 불구하고 결과가 그렇다는 양보. however보다 격식 있음.",
  },
  {
    id: "whereas", word: "whereas", ko: "~인 반면에", ipa: "/weərˈæz/", pos: "conjunction", level: "B2",
    examples: [
      { en: "I like coffee, whereas my wife prefers tea.", ko: "나는 커피를 좋아하는 반면 아내는 차를 더 좋아한다." },
      { en: "Whereas cities are noisy, villages are peaceful.", ko: "도시는 시끄러운 반면 마을은 평화롭다." },
    ],
    synonyms: ["while", "on the other hand"], antonyms: ["similarly"], collocations: ["whereas others", "whereas in the past"],
    mistake: "뒤에 절(주어 + 동사)이 옵니다. 강세는 둘째 음절 AS.",
    usage: "두 대상의 차이를 비교할 때. 예상 밖의 결과(양보)에는 although.",
  },
  {
    id: "furthermore", word: "furthermore", ko: "게다가, 더욱이", ipa: "/ˌfɜːðəˈmɔː(r)/", pos: "adverb", level: "B2",
    examples: [
      { en: "The hotel was clean. Furthermore, the staff were very friendly.", ko: "호텔은 깨끗했다. 게다가 직원들도 매우 친절했다." },
      { en: "Furthermore, the plan would save money.", ko: "게다가 그 계획은 돈도 절약해 줄 것이다." },
    ],
    synonyms: ["moreover", "in addition", "what's more"], antonyms: ["however"], collocations: ["furthermore, it is", "and furthermore"],
    mistake: "further more처럼 띄어 쓰지 않습니다.",
    usage: "같은 방향의 정보를 추가. 에세이·보고서에 적합.",
  },
  {
    id: "moreover", word: "moreover", ko: "더욱이, 게다가", ipa: "/mɔːrˈəʊvə(r)/", pos: "adverb", level: "B2",
    examples: [
      { en: "The drug is effective. Moreover, it has few side effects.", ko: "그 약은 효과가 있다. 더욱이 부작용도 거의 없다." },
      { en: "He was late; moreover, he had forgotten the documents.", ko: "그는 늦었고, 게다가 서류까지 잊어버렸다." },
    ],
    synonyms: ["furthermore", "besides", "in addition"], antonyms: ["nevertheless"], collocations: ["moreover, it", "and moreover"],
    mistake: "대화에서 쓰면 딱딱하게 들립니다. 강세는 O-ver.",
    usage: "앞보다 더 강한 근거를 덧붙일 때. 매우 격식적.",
  },
  {
    id: "consequently", word: "consequently", ko: "그 결과, 따라서", ipa: "/ˈkɒnsɪkwəntli/", pos: "adverb", level: "B2",
    examples: [
      { en: "He didn't revise. Consequently, he failed the exam.", ko: "그는 복습하지 않았다. 그 결과 시험에 떨어졌다." },
      { en: "Sales fell and the company was consequently forced to close.", ko: "매출이 떨어졌고, 그 결과 회사는 문을 닫을 수밖에 없었다." },
    ],
    synonyms: ["as a result", "therefore", "thus"], antonyms: ["nevertheless"], collocations: ["and consequently", "consequently, many"],
    mistake: "consequence(결과, 명사)와 구별. 강세는 첫 음절 CON.",
    usage: "실제로 일어난 결과를 말할 때. 격식.",
  },
  {
    id: "therefore", word: "therefore", ko: "그러므로, 따라서", ipa: "/ˈðeəfɔː(r)/", pos: "adverb", level: "B2",
    examples: [
      { en: "The road is closed; therefore, we'll have to take the bus.", ko: "도로가 폐쇄되었다. 따라서 버스를 타야 한다." },
      { en: "She is the most experienced and therefore the best choice.", ko: "그녀가 가장 경험이 많으므로 최선의 선택이다." },
    ],
    synonyms: ["thus", "consequently", "hence"], antonyms: ["however"], collocations: ["and therefore", "it therefore follows"],
    mistake: "'…, therefore we left.' ✗ 마침표나 세미콜론으로 나눕니다.",
    usage: "논리적인 결론. 구어에서는 so.",
  },
  {
    id: "lead-to", word: "lead to", ko: "~로 이어지다, ~을 초래하다", ipa: "/ˈliːd tuː/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "Too much screen time can lead to sleep problems.", ko: "화면을 너무 오래 보면 수면 문제가 생길 수 있다." },
      { en: "The discovery led to a new treatment.", ko: "그 발견은 새로운 치료법으로 이어졌다." },
    ],
    synonyms: ["cause", "result in", "bring about"], antonyms: ["prevent"], collocations: ["lead to problems", "lead directly to"],
    mistake: "과거형은 led [레드]. lead to + 명사/-ing (lead to lose ✗ → lead to losing ✓).",
    usage: "원인 → 결과의 순서. 결과 → 원인은 result from.",
  },
  {
    id: "due-to", word: "due to", ko: "~때문에, ~로 인해", ipa: "/ˈdjuː tuː/", pos: "preposition", level: "B2",
    examples: [
      { en: "The match was cancelled due to bad weather.", ko: "악천후로 경기가 취소되었다." },
      { en: "The delay was due to a technical problem.", ko: "지연은 기술적인 문제 때문이었다." },
    ],
    synonyms: ["because of", "owing to", "as a result of"], antonyms: ["despite"], collocations: ["due to the fact that", "largely due to"],
    mistake: "due to 뒤에는 명사. 절은 because (due to it rained ✗).",
    usage: "공지·뉴스·보고서에서 원인을 말할 때.",
  },
  {
    id: "trigger", word: "trigger", ko: "촉발하다; 계기", ipa: "/ˈtrɪɡə(r)/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "The news triggered panic in the markets.", ko: "그 소식은 시장에 공황을 불러일으켰다." },
      { en: "Stress can be a trigger for headaches.", ko: "스트레스는 두통의 계기가 될 수 있다." },
    ],
    synonyms: ["spark", "set off", "cause"], antonyms: ["stop", "prevent"], collocations: ["trigger a reaction", "trigger an alarm"],
    mistake: "갑자기 어떤 반응이나 사건을 시작하게 할 때. 장기적인 원인에는 cause.",
    usage: "원래 총의 방아쇠. 알레르기, 감정, 사건의 '방아쇠'.",
  },
  {
    id: "impact", word: "impact", ko: "영향, 충격; 영향을 주다", ipa: "/ˈɪmpækt/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "Social media has a huge impact on young people.", ko: "소셜 미디어는 젊은이들에게 엄청난 영향을 준다." },
      { en: "The new law will impact small businesses.", ko: "새 법은 소상공인들에게 영향을 줄 것이다." },
    ],
    synonyms: ["effect", "influence"], antonyms: [], collocations: ["have an impact on", "a positive / negative impact", "environmental impact"],
    mistake: "have an impact on (to ✗). 명사 강세는 IM-pact.",
    usage: "effect보다 강하고 큰 영향.",
  },
  {
    id: "factor", word: "factor", ko: "요인, 요소", ipa: "/ˈfæktə(r)/", pos: "noun", level: "B2",
    examples: [
      { en: "Price is an important factor when choosing a phone.", ko: "가격은 휴대폰을 고를 때 중요한 요인이다." },
      { en: "Several factors contributed to the decision.", ko: "여러 요인이 그 결정에 영향을 미쳤다." },
    ],
    synonyms: ["element", "cause", "reason"], antonyms: [], collocations: ["a key factor", "risk factor", "a major factor in"],
    mistake: "a factor in + 명사 (a factor of ✗ 원인의 뜻일 때).",
    usage: "결과에 영향을 주는 여러 원인 중 하나.",
  },
  {
    id: "contribute", word: "contribute", ko: "기여하다, ~의 한 원인이 되다", ipa: "/kənˈtrɪbjuːt/", pos: "verb", level: "B2",
    examples: [
      { en: "Smoking contributes to heart disease.", ko: "흡연은 심장병의 한 원인이 된다." },
      { en: "Everyone contributed to the project.", ko: "모두가 그 프로젝트에 기여했다." },
    ],
    synonyms: ["add to", "play a part in"], antonyms: ["prevent"], collocations: ["contribute to", "contribute significantly"],
    mistake: "contribute to + 명사/-ing. 강세는 둘째 음절 TRI.",
    usage: "좋은 일(기여)과 나쁜 일(원인의 일부) 모두에 씁니다. 명사 contribution.",
  },
  {
    id: "trend", word: "trend", ko: "추세, 경향, 유행", ipa: "/trend/", pos: "noun", level: "B2",
    examples: [
      { en: "There is a growing trend towards working from home.", ko: "재택근무를 향한 추세가 커지고 있다." },
      { en: "Experts expect this trend to continue.", ko: "전문가들은 이 추세가 계속될 것으로 예상한다." },
    ],
    synonyms: ["tendency", "movement"], antonyms: [], collocations: ["a growing trend", "a trend towards", "the latest trends"],
    mistake: "a trend towards / in + 명사 (a trend to ✗ 보다 towards가 자연스러움).",
    usage: "사회·경제의 변화 방향 또는 패션의 유행. 형용사 trendy = 유행하는.",
  },
  {
    id: "forecast", word: "forecast", ko: "예측(하다), 예보", ipa: "/ˈfɔːkɑːst/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "The weather forecast says it will rain tomorrow.", ko: "일기 예보에 따르면 내일 비가 온다." },
      { en: "Economists forecast slow growth next year.", ko: "경제학자들은 내년에 성장이 둔화될 것으로 예측한다." },
    ],
    synonyms: ["prediction", "predict"], antonyms: [], collocations: ["weather forecast", "sales forecast", "forecast growth"],
    mistake: "과거형도 forecast (forecasted도 쓰지만 forecast가 일반적).",
    usage: "자료에 근거한 전문적 예측. 일상적 추측은 guess.",
  },
  {
    id: "inevitable", word: "inevitable", ko: "불가피한, 피할 수 없는", ipa: "/ɪnˈevɪtəbl/", pos: "adjective", level: "B2",
    examples: [
      { en: "Some job losses are inevitable.", ko: "일부 일자리 감소는 불가피하다." },
      { en: "It was inevitable that prices would rise.", ko: "가격이 오르는 것은 피할 수 없었다." },
    ],
    synonyms: ["unavoidable", "certain"], antonyms: ["avoidable", "unlikely"], collocations: ["almost inevitable", "the inevitable result", "it is inevitable that"],
    mistake: "강세는 둘째 음절 NEV: [이네비터블].",
    usage: "부사 inevitably = 필연적으로.",
  },
  {
    id: "emerge", word: "emerge", ko: "나타나다, 생겨나다", ipa: "/ɪˈmɜːdʒ/", pos: "verb", level: "B2",
    examples: [
      { en: "New jobs will emerge as technology changes.", ko: "기술이 변하면서 새로운 일자리가 생겨날 것이다." },
      { en: "It later emerged that he had lied.", ko: "나중에 그가 거짓말을 했다는 사실이 드러났다." },
    ],
    synonyms: ["appear", "arise", "develop"], antonyms: ["disappear", "vanish"], collocations: ["emerge from", "new trends emerge", "it emerged that"],
    mistake: "emergency(비상)와 혼동하지 마세요.",
    usage: "형용사 emerging = 신흥의 (emerging markets).",
  },
  {
    id: "foresee", word: "foresee", ko: "예견하다", ipa: "/fɔːˈsiː/", pos: "verb", level: "B2",
    examples: [
      { en: "Nobody could have foreseen the pandemic.", ko: "아무도 그 팬데믹을 예견할 수 없었을 것이다." },
      { en: "I don't foresee any problems.", ko: "문제가 생길 것 같지 않다." },
    ],
    synonyms: ["predict", "anticipate"], antonyms: [], collocations: ["foresee problems", "in the foreseeable future"],
    mistake: "foresee – foresaw – foreseen.",
    usage: "in the foreseeable future = 가까운 장래에.",
  },
  {
    id: "long-term", word: "long-term", ko: "장기적인", ipa: "/ˌlɒŋ ˈtɜːm/", pos: "adjective", level: "B2",
    examples: [
      { en: "We need a long-term solution, not a quick fix.", ko: "임시방편이 아니라 장기적인 해결책이 필요하다." },
      { en: "In the long term, the plan will save money.", ko: "장기적으로 그 계획은 돈을 절약해 줄 것이다." },
    ],
    synonyms: ["lasting", "permanent"], antonyms: ["short-term"], collocations: ["long-term effects", "long-term plan", "in the long term"],
    mistake: "명사 앞에서는 하이픈: a long-term plan. 부사구는 in the long term.",
    usage: "short-term(단기적인)과 짝.",
  },
  {
    id: "automation", word: "automation", ko: "자동화", ipa: "/ˌɔːtəˈmeɪʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "Automation has replaced many factory jobs.", ko: "자동화는 많은 공장 일자리를 대체했다." },
      { en: "Some tasks are easy to automate.", ko: "어떤 업무는 자동화하기 쉽다." },
    ],
    synonyms: ["mechanisation"], antonyms: ["manual work"], collocations: ["office automation", "the rise of automation"],
    mistake: "동사 automate, 형용사 automatic / automated.",
    usage: "기계·컴퓨터가 사람의 일을 대신하는 것.",
  },
  {
    id: "artificial-intelligence", word: "artificial intelligence (AI)", ko: "인공지능", ipa: "/ˌɑːtɪˌfɪʃl ɪnˈtelɪdʒəns/", pos: "noun", level: "B2",
    examples: [
      { en: "Artificial intelligence is changing the way we work.", ko: "인공지능은 우리가 일하는 방식을 바꾸고 있다." },
      { en: "Many apps now use AI to recommend content.", ko: "이제 많은 앱이 AI로 콘텐츠를 추천한다." },
    ],
    synonyms: ["AI", "machine intelligence"], antonyms: ["human intelligence"], collocations: ["AI tools", "advances in AI", "powered by AI"],
    mistake: "AI는 [에이아이]로 읽습니다. 관사 없이 쓰는 경우가 많습니다.",
    usage: "artificial = 인공의. artificial sweetener = 인공 감미료.",
  },
  {
    id: "privacy", word: "privacy", ko: "사생활, 개인 정보 보호", ipa: "/ˈprɪvəsi/", pos: "noun", level: "B2",
    examples: [
      { en: "Many people worry about their privacy online.", ko: "많은 사람들이 온라인 사생활을 걱정한다." },
      { en: "Please respect my privacy.", ko: "제 사생활을 존중해 주세요." },
    ],
    synonyms: ["confidentiality"], antonyms: ["publicity", "exposure"], collocations: ["invasion of privacy", "privacy settings", "data privacy"],
    mistake: "영국 [프리버시], 미국 [프라이버시] 모두 가능.",
    usage: "형용사 private = 사적인.",
  },
  {
    id: "surveillance", word: "surveillance", ko: "감시", ipa: "/sɜːˈveɪləns/", pos: "noun", level: "B2",
    examples: [
      { en: "The city has increased surveillance with more cameras.", ko: "그 도시는 카메라를 늘려 감시를 강화했다." },
      { en: "The suspect was under surveillance for weeks.", ko: "용의자는 몇 주 동안 감시를 받았다." },
    ],
    synonyms: ["monitoring", "observation"], antonyms: ["privacy"], collocations: ["under surveillance", "surveillance cameras", "mass surveillance"],
    mistake: "철자 주의: surveillance (l 두 개). 강세는 VEIL.",
    usage: "범죄 예방이나 정부·기업의 감시.",
  },
  {
    id: "digital-divide", word: "digital divide", ko: "정보 격차", ipa: "/ˌdɪdʒɪtl dɪˈvaɪd/", pos: "noun", level: "B2",
    examples: [
      { en: "The digital divide makes it harder for some students to study online.", ko: "정보 격차 때문에 일부 학생들은 온라인 공부가 더 어렵다." },
      { en: "We need to close the digital divide between young and old.", ko: "젊은 세대와 노년층 사이의 정보 격차를 줄여야 한다." },
    ],
    synonyms: ["technology gap"], antonyms: [], collocations: ["bridge the digital divide", "close the digital divide"],
    mistake: "divide는 여기서 명사(격차, 분열).",
    usage: "기술에 접근할 수 있는 사람과 없는 사람 사이의 차이.",
  },
  {
    id: "innovation", word: "innovation", ko: "혁신", ipa: "/ˌɪnəˈveɪʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "The company is famous for innovation.", ko: "그 회사는 혁신으로 유명하다." },
      { en: "Recent innovations in medicine have saved many lives.", ko: "최근 의학의 혁신은 많은 생명을 구했다." },
    ],
    synonyms: ["invention", "new idea"], antonyms: ["tradition"], collocations: ["technological innovation", "encourage innovation"],
    mistake: "동사 innovate, 형용사 innovative.",
    usage: "새로운 방법·아이디어·제품의 도입.",
  },
  {
    id: "motion", word: "motion", ko: "(토론의) 안건, 동의", ipa: "/ˈməʊʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "The motion for today's debate is 'Exams should be abolished.'", ko: "오늘 토론의 안건은 '시험을 폐지해야 한다'이다." },
      { en: "Most of the audience voted against the motion.", ko: "청중 대부분이 그 안건에 반대표를 던졌다." },
    ],
    synonyms: ["proposal", "proposition"], antonyms: [], collocations: ["propose a motion", "vote for / against the motion", "the motion is carried"],
    mistake: "일반적인 '움직임'의 뜻도 있으므로 문맥으로 구별합니다.",
    usage: "공식 토론·회의에서 찬반 투표에 부치는 제안.",
  },
  {
    id: "counterargument", word: "counterargument", ko: "반론", ipa: "/ˈkaʊntərˌɑːɡjumənt/", pos: "noun", level: "B2",
    examples: [
      { en: "A good essay considers the main counterarguments.", ko: "좋은 에세이는 주요 반론들을 고려한다." },
      { en: "She had a strong counterargument ready.", ko: "그녀는 강력한 반론을 준비해 두었다." },
    ],
    synonyms: ["objection", "rebuttal"], antonyms: ["supporting argument"], collocations: ["consider counterarguments", "a strong counterargument"],
    mistake: "argument의 철자: arguement ✗ → argument ✓.",
    usage: "counter- = 반대의. counterattack(반격).",
  },
  {
    id: "valid", word: "valid", ko: "타당한; 유효한", ipa: "/ˈvælɪd/", pos: "adjective", level: "B2",
    examples: [
      { en: "That's a valid point.", ko: "그건 타당한 지적이에요." },
      { en: "Your ticket is valid for one month.", ko: "티켓은 한 달간 유효합니다." },
    ],
    synonyms: ["reasonable", "sound", "legitimate"], antonyms: ["invalid", "weak"], collocations: ["a valid point", "a valid argument", "valid reason"],
    mistake: "[밸리드]. 강세는 첫 음절.",
    usage: "논리적으로 타당하거나 법적·공식적으로 유효함.",
  },
  {
    id: "concede", word: "concede", ko: "(마지못해) 인정하다", ipa: "/kənˈsiːd/", pos: "verb", level: "B2",
    examples: [
      { en: "He conceded that he had made a mistake.", ko: "그는 실수했다는 것을 인정했다." },
      { en: "I'll concede that point, but not the rest.", ko: "그 점은 인정하겠지만 나머지는 아니에요." },
    ],
    synonyms: ["admit", "accept", "grant"], antonyms: ["deny", "dispute"], collocations: ["concede that", "concede defeat", "concede a point"],
    mistake: "명사 concession = 양보.",
    usage: "토론·경쟁에서 상대의 주장이나 패배를 인정할 때.",
  },
  {
    id: "rebut", word: "rebut", ko: "반박하다", ipa: "/rɪˈbʌt/", pos: "verb", level: "B2",
    examples: [
      { en: "She rebutted every point her opponent made.", ko: "그녀는 상대가 한 모든 주장을 반박했다." },
      { en: "The minister rebutted the claims.", ko: "장관은 그 주장들을 반박했다." },
    ],
    synonyms: ["refute", "counter", "disprove"], antonyms: ["support", "accept"], collocations: ["rebut a claim", "rebut an argument"],
    mistake: "과거형 rebutted (t 두 개). 명사 rebuttal.",
    usage: "증거와 논리로 상대 주장이 틀렸음을 보일 때.",
  },
  {
    id: "point-of-view", word: "point of view", ko: "관점, 견해", ipa: "/ˌpɔɪnt əv ˈvjuː/", pos: "noun", level: "B2",
    examples: [
      { en: "From an economic point of view, the plan makes sense.", ko: "경제적 관점에서 보면 그 계획은 일리가 있다." },
      { en: "I understand your point of view.", ko: "당신의 관점을 이해합니다." },
    ],
    synonyms: ["viewpoint", "perspective", "opinion"], antonyms: [], collocations: ["from my point of view", "from a … point of view", "see someone's point of view"],
    mistake: "'In my point of view' ✗ → 'From my point of view' / 'In my view'.",
    usage: "from + 관점. 복수 points of view.",
  },
  {
    id: "ethical", word: "ethical", ko: "윤리적인", ipa: "/ˈeθɪkl/", pos: "adjective", level: "B2",
    examples: [
      { en: "Is it ethical to test medicines on animals?", ko: "동물에게 약을 실험하는 것이 윤리적인가?" },
      { en: "More shoppers want to buy from ethical companies.", ko: "점점 더 많은 소비자가 윤리적인 기업에서 사고 싶어 한다." },
    ],
    synonyms: ["moral", "right", "fair"], antonyms: ["unethical", "immoral"], collocations: ["ethical issues", "ethical behaviour", "ethical question"],
    mistake: "명사 ethics(윤리, 복수형으로 씀).",
    usage: "직업·사회의 옳고 그름의 기준에 관해.",
  },
  {
    id: "moral", word: "moral", ko: "도덕적인; 교훈", ipa: "/ˈmɒrəl/", pos: "adjective / noun", level: "B2",
    examples: [
      { en: "We have a moral duty to help refugees.", ko: "우리에게는 난민을 도울 도덕적 의무가 있다." },
      { en: "The moral of the story is: be honest.", ko: "그 이야기의 교훈은 '정직하라'이다." },
    ],
    synonyms: ["ethical", "good", "right"], antonyms: ["immoral"], collocations: ["moral duty", "moral values", "the moral of the story"],
    mistake: "morale [머랠](사기, 의욕)과 구별.",
    usage: "개인의 양심·가치관에 관한 옳고 그름.",
  },
  {
    id: "dilemma", word: "dilemma", ko: "딜레마, 진퇴양난", ipa: "/dɪˈlemə/", pos: "noun", level: "B2",
    examples: [
      { en: "Doctors often face difficult moral dilemmas.", ko: "의사들은 종종 어려운 도덕적 딜레마에 직면한다." },
      { en: "I'm in a dilemma about whether to accept the job.", ko: "그 일을 받아들일지 말지 딜레마에 빠져 있다." },
    ],
    synonyms: ["difficult choice", "predicament"], antonyms: [], collocations: ["face a dilemma", "a moral dilemma", "be in a dilemma"],
    mistake: "철자 m 두 개: dilemma.",
    usage: "둘 다 만족스럽지 않은 선택지 사이의 고민.",
  },
  {
    id: "justify", word: "justify", ko: "정당화하다", ipa: "/ˈdʒʌstɪfaɪ/", pos: "verb", level: "B2",
    examples: [
      { en: "How can you justify spending so much money?", ko: "그렇게 많은 돈을 쓰는 것을 어떻게 정당화할 수 있나요?" },
      { en: "Nothing can justify violence.", ko: "어떤 것도 폭력을 정당화할 수 없다." },
    ],
    synonyms: ["defend", "explain", "excuse"], antonyms: [], collocations: ["justify a decision", "justify + -ing", "fully justified"],
    mistake: "justify + -ing (justify to spend ✗).",
    usage: "명사 justification, 형용사 justified.",
  },
  {
    id: "consent", word: "consent", ko: "동의(하다)", ipa: "/kənˈsent/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "Photos can't be used without the person's consent.", ko: "사진은 본인의 동의 없이 사용할 수 없다." },
      { en: "Her parents consented to the marriage.", ko: "그녀의 부모님은 결혼에 동의했다." },
    ],
    synonyms: ["permission", "agreement"], antonyms: ["refusal"], collocations: ["without consent", "give consent", "consent to"],
    mistake: "consent to + 명사. 강세는 SENT.",
    usage: "공식적인 허락·동의. 의료·법률·개인정보에서 자주.",
  },
  {
    id: "controversial", word: "controversial", ko: "논란이 많은", ipa: "/ˌkɒntrəˈvɜːʃl/", pos: "adjective", level: "B2",
    examples: [
      { en: "Animal testing is a controversial issue.", ko: "동물 실험은 논란이 많은 문제이다." },
      { en: "The decision proved highly controversial.", ko: "그 결정은 매우 논란이 많은 것으로 드러났다." },
    ],
    synonyms: ["debatable", "contentious"], antonyms: ["uncontroversial", "accepted"], collocations: ["a controversial issue", "highly controversial", "controversial decision"],
    mistake: "강세는 VER: [칸트러버셜]. 명사 controversy.",
    usage: "사람들의 의견이 크게 갈리는 주제.",
  },
  {
    id: "analyse", word: "analyse", ko: "분석하다", ipa: "/ˈænəlaɪz/", pos: "verb", level: "B2",
    examples: [
      { en: "This essay will analyse the causes of the problem.", ko: "이 에세이는 그 문제의 원인을 분석할 것이다." },
      { en: "Scientists analysed the data carefully.", ko: "과학자들은 데이터를 주의 깊게 분석했다." },
    ],
    synonyms: ["examine", "study", "investigate"], antonyms: [], collocations: ["analyse data", "analyse the results", "carefully analyse"],
    mistake: "영국 analyse / 미국 analyze. 명사 analysis (복수 analyses).",
    usage: "부분으로 나누어 자세히 살펴보는 것.",
  },
  {
    id: "assess", word: "assess", ko: "평가하다", ipa: "/əˈses/", pos: "verb", level: "B2",
    examples: [
      { en: "It is difficult to assess the long-term effects.", ko: "장기적인 영향을 평가하기는 어렵다." },
      { en: "Students are assessed on their coursework.", ko: "학생들은 과제로 평가받는다." },
    ],
    synonyms: ["evaluate", "judge", "measure"], antonyms: [], collocations: ["assess the impact", "assess the risk", "continuous assessment"],
    mistake: "s 두 번씩: a-ss-e-ss. 명사 assessment.",
    usage: "가치, 수준, 영향 등을 판단하는 것.",
  },
  {
    id: "demonstrate", word: "demonstrate", ko: "입증하다, 보여 주다", ipa: "/ˈdemənstreɪt/", pos: "verb", level: "B2",
    examples: [
      { en: "The study demonstrates that sleep improves memory.", ko: "그 연구는 수면이 기억력을 향상시킨다는 것을 입증한다." },
      { en: "She demonstrated how the machine works.", ko: "그녀는 기계가 어떻게 작동하는지 시연했다." },
    ],
    synonyms: ["show", "prove", "illustrate"], antonyms: ["disprove"], collocations: ["clearly demonstrate", "demonstrate that", "demonstrate how"],
    mistake: "시위하다(demonstrate against)의 뜻도 있습니다. 강세는 첫 음절 DEM.",
    usage: "증거로 분명히 보여 줄 때.",
  },
  {
    id: "indicate", word: "indicate", ko: "나타내다, 시사하다", ipa: "/ˈɪndɪkeɪt/", pos: "verb", level: "B2",
    examples: [
      { en: "Recent figures indicate a fall in unemployment.", ko: "최근 수치는 실업률 하락을 나타낸다." },
      { en: "Research indicates that exercise reduces stress.", ko: "연구에 따르면 운동은 스트레스를 줄인다." },
    ],
    synonyms: ["suggest", "show", "point to"], antonyms: [], collocations: ["research indicates", "indicate a trend", "clearly indicate"],
    mistake: "demonstrate보다 약한 증거: '~임을 시사한다'.",
    usage: "명사 indication, indicator.",
  },
  {
    id: "illustrate", word: "illustrate", ko: "(예를 들어) 설명하다", ipa: "/ˈɪləstreɪt/", pos: "verb", level: "B2",
    examples: [
      { en: "This example illustrates the problem clearly.", ko: "이 예는 그 문제를 분명하게 보여 준다." },
      { en: "To illustrate this point, consider the case of Seoul.", ko: "이 점을 설명하기 위해 서울의 경우를 생각해 보자." },
    ],
    synonyms: ["show", "demonstrate", "exemplify"], antonyms: [], collocations: ["illustrate a point", "to illustrate this", "clearly illustrate"],
    mistake: "그림을 그리다(삽화)의 뜻도 있음. 강세는 첫 음절 IL.",
    usage: "예시로 주장을 뒷받침할 때.",
  },
  {
    id: "highlight", word: "highlight", ko: "강조하다, 부각하다", ipa: "/ˈhaɪlaɪt/", pos: "verb / noun", level: "B2",
    examples: [
      { en: "The report highlights the need for more teachers.", ko: "그 보고서는 더 많은 교사의 필요성을 강조한다." },
      { en: "The highlight of the trip was the boat tour.", ko: "여행의 하이라이트는 보트 투어였다." },
    ],
    synonyms: ["emphasise", "stress", "draw attention to"], antonyms: ["play down"], collocations: ["highlight the need", "highlight the importance", "highlight a problem"],
    mistake: "highlight the need for + 명사.",
    usage: "중요한 점에 주의를 끌 때.",
  },
  {
    id: "data", word: "data", ko: "데이터, 자료", ipa: "/ˈdeɪtə/", pos: "noun", level: "B2",
    examples: [
      { en: "The data shows a clear trend.", ko: "그 데이터는 분명한 추세를 보여 준다." },
      { en: "We collected data from 500 students.", ko: "우리는 학생 500명으로부터 데이터를 수집했다." },
    ],
    synonyms: ["information", "figures", "statistics"], antonyms: [], collocations: ["collect data", "analyse data", "the latest data"],
    mistake: "보통 불가산(the data shows). 학술 글에서는 복수(the data show)도 씁니다. a data ✗.",
    usage: "[데이터] 또는 [다타].",
  },
  {
    id: "statistics", word: "statistics", ko: "통계 (자료)", ipa: "/stəˈtɪstɪks/", pos: "noun", level: "B2",
    examples: [
      { en: "Official statistics show that crime has fallen.", ko: "공식 통계에 따르면 범죄가 줄었다." },
      { en: "One statistic surprised everyone.", ko: "통계 수치 하나가 모두를 놀라게 했다." },
    ],
    synonyms: ["figures", "data", "numbers"], antonyms: [], collocations: ["official statistics", "statistics show", "crime statistics"],
    mistake: "수치들은 복수 statistics, 수치 하나는 a statistic. 강세는 TIS.",
    usage: "통계학(학문)도 statistics (단수 취급).",
  },
  {
    id: "survey", word: "survey", ko: "설문 조사; 조사하다", ipa: "/ˈsɜːveɪ/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "A recent survey found that most workers want flexible hours.", ko: "최근 설문 조사에 따르면 대부분의 직장인은 유연 근무를 원한다." },
      { en: "We surveyed 200 customers.", ko: "우리는 고객 200명을 조사했다." },
    ],
    synonyms: ["poll", "questionnaire", "study"], antonyms: [], collocations: ["carry out a survey", "a survey found", "survey respondents"],
    mistake: "명사 강세 SUR-vey, 동사 강세 sur-VEY.",
    usage: "a survey of + 대상.",
  },
  {
    id: "findings", word: "findings", ko: "(연구) 결과, 발견", ipa: "/ˈfaɪndɪŋz/", pos: "noun", level: "B2",
    examples: [
      { en: "The findings suggest that the drug is safe.", ko: "연구 결과는 그 약이 안전하다는 것을 시사한다." },
      { en: "The researchers published their findings last year.", ko: "연구자들은 작년에 연구 결과를 발표했다." },
    ],
    synonyms: ["results", "conclusions"], antonyms: [], collocations: ["the findings suggest", "publish findings", "key findings"],
    mistake: "보통 복수형 findings로 씁니다.",
    usage: "연구·조사로 알아낸 사실.",
  },
  {
    id: "cite", word: "cite", ko: "인용하다, (예로) 들다", ipa: "/saɪt/", pos: "verb", level: "B2",
    examples: [
      { en: "Always cite your sources in an essay.", ko: "에세이에서는 항상 출처를 밝혀라." },
      { en: "He cited the example of Finland.", ko: "그는 핀란드의 예를 들었다." },
    ],
    synonyms: ["quote", "refer to", "mention"], antonyms: [], collocations: ["cite a source", "cite an example", "widely cited"],
    mistake: "site(장소), sight(시야)와 발음이 같습니다.",
    usage: "명사 citation.",
  },
  {
    id: "research", word: "research", ko: "연구; 연구하다", ipa: "/rɪˈsɜːtʃ/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "Research shows that reading to children helps their language.", ko: "연구에 따르면 아이들에게 책을 읽어 주면 언어 발달에 도움이 된다." },
      { en: "She is doing research on climate change.", ko: "그녀는 기후 변화에 대해 연구하고 있다." },
    ],
    synonyms: ["study", "investigation"], antonyms: [], collocations: ["do / carry out research", "research shows", "research into / on"],
    mistake: "불가산 명사: a research ✗, researches ✗ → a piece of research, studies.",
    usage: "research on / into + 주제.",
  },
  {
    id: "carry-out", word: "carry out", ko: "실시하다, 수행하다", ipa: "/ˌkæri ˈaʊt/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "We carried out a survey of our customers.", ko: "우리는 고객 설문 조사를 실시했다." },
      { en: "The tests were carried out in the lab.", ko: "실험은 연구실에서 수행되었다." },
    ],
    synonyms: ["conduct", "perform", "do"], antonyms: [], collocations: ["carry out a survey", "carry out research", "carry out a plan"],
    mistake: "수동태에서도 out을 빠뜨리지 않습니다: was carried out.",
    usage: "조사, 연구, 계획, 지시 등을 실행할 때. 격식 문서에도 OK.",
  },
  {
    id: "draw-up", word: "draw up", ko: "(문서를) 작성하다", ipa: "/ˌdrɔː ˈʌp/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "Our lawyer will draw up the contract.", ko: "우리 변호사가 계약서를 작성할 것이다." },
      { en: "Can you draw up a list of tasks?", ko: "업무 목록을 작성해 줄 수 있나요?" },
    ],
    synonyms: ["prepare", "write", "draft"], antonyms: [], collocations: ["draw up a contract", "draw up a plan", "draw up a list"],
    mistake: "draw – drew – drawn: has been drawn up.",
    usage: "계약서, 계획서, 목록 등 공식 문서를 준비할 때.",
  },
  {
    id: "follow-up", word: "follow up", ko: "후속 조치하다; 후속 조치", ipa: "/ˌfɒləʊ ˈʌp/", pos: "phrasal verb / noun", level: "B2",
    examples: [
      { en: "I'll follow up with the client tomorrow.", ko: "내일 고객에게 후속 연락을 할게요." },
      { en: "Please send a follow-up email.", ko: "후속 이메일을 보내 주세요." },
    ],
    synonyms: ["check on", "pursue"], antonyms: ["ignore"], collocations: ["follow up on", "follow up with someone", "a follow-up meeting"],
    mistake: "동사는 띄어 쓰기(follow up), 명사·형용사는 하이픈(follow-up).",
    usage: "follow up on + 일 / follow up with + 사람.",
  },
  {
    id: "take-on", word: "take on", ko: "(일을) 맡다; 고용하다", ipa: "/ˌteɪk ˈɒn/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "I can't take on any more work this week.", ko: "이번 주에는 일을 더 맡을 수 없어요." },
      { en: "The company is taking on new staff.", ko: "그 회사는 신입 직원을 채용하고 있다." },
    ],
    synonyms: ["accept", "hire", "employ"], antonyms: ["turn down", "let go"], collocations: ["take on responsibility", "take on staff", "take on a project"],
    mistake: "대명사는 가운데: take it on (take on it ✗).",
    usage: "책임, 업무, 직원 등을 받아들일 때.",
  },
  {
    id: "put-forward", word: "put forward", ko: "(의견·안을) 제안하다", ipa: "/ˌpʊt ˈfɔːwəd/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "She put forward a plan to cut costs.", ko: "그녀는 비용 절감안을 제안했다." },
      { en: "Several ideas were put forward at the meeting.", ko: "회의에서 여러 아이디어가 제안되었다." },
    ],
    synonyms: ["propose", "suggest", "submit"], antonyms: ["withdraw"], collocations: ["put forward a proposal", "put forward an idea", "put forward a theory"],
    mistake: "bring forward(일정을 앞당기다)와 구별.",
    usage: "회의·공식 토론에서 제안을 내놓을 때.",
  },
  {
    id: "step-down", word: "step down", ko: "(직책에서) 물러나다, 사임하다", ipa: "/ˌstep ˈdaʊn/", pos: "phrasal verb", level: "B2",
    examples: [
      { en: "The CEO stepped down after ten years.", ko: "CEO는 10년 만에 물러났다." },
      { en: "She will step down as chair next month.", ko: "그녀는 다음 달에 의장직에서 물러날 것이다." },
    ],
    synonyms: ["resign", "quit", "leave"], antonyms: ["take over", "be appointed"], collocations: ["step down as", "step down from"],
    mistake: "step down as + 직책 (step down from the role도 가능).",
    usage: "높은 직책에서 자발적으로 물러날 때. 뉴스에서 자주.",
  },
  {
    id: "milestone", word: "milestone", ko: "중요한 단계, 이정표", ipa: "/ˈmaɪlstəʊn/", pos: "noun", level: "B2",
    examples: [
      { en: "Finishing the prototype was an important milestone.", ko: "시제품 완성은 중요한 단계였다." },
      { en: "We reached our first milestone ahead of schedule.", ko: "우리는 첫 번째 단계를 일정보다 앞서 달성했다." },
    ],
    synonyms: ["landmark", "key stage"], antonyms: [], collocations: ["reach a milestone", "a major milestone", "project milestones"],
    mistake: "원래 도로의 거리 표지석. 비유적으로 중요한 지점.",
    usage: "프로젝트 일정의 핵심 단계.",
  },
  {
    id: "deliverable", word: "deliverable", ko: "산출물, 결과물", ipa: "/dɪˈlɪvərəbl/", pos: "noun", level: "B2",
    examples: [
      { en: "The main deliverable is a working app.", ko: "주요 산출물은 작동하는 앱이다." },
      { en: "Each team has its own deliverables.", ko: "각 팀에는 각자의 산출물이 있다." },
    ],
    synonyms: ["output", "result", "product"], antonyms: [], collocations: ["project deliverables", "key deliverables"],
    mistake: "주로 복수 deliverables로 씁니다. 강세는 LIV.",
    usage: "프로젝트에서 고객에게 전달해야 하는 결과물.",
  },
  {
    id: "behind-schedule", word: "behind schedule", ko: "일정보다 늦은", ipa: "/bɪˌhaɪnd ˈʃedjuːl/", pos: "phrase", level: "B2",
    examples: [
      { en: "The project is two weeks behind schedule.", ko: "프로젝트가 일정보다 2주 늦어졌다." },
      { en: "We're running behind schedule.", ko: "우리는 일정보다 늦게 진행되고 있다." },
    ],
    synonyms: ["late", "delayed"], antonyms: ["ahead of schedule", "on schedule"], collocations: ["fall behind schedule", "run behind schedule"],
    mistake: "schedule [셰쥴](영) / [스케쥴](미).",
    usage: "ahead of schedule = 일정보다 빠른, on schedule = 예정대로.",
  },
  {
    id: "on-track", word: "on track", ko: "순조롭게 진행 중인", ipa: "/ˌɒn ˈtræk/", pos: "phrase", level: "B2",
    examples: [
      { en: "We're on track to finish by June.", ko: "우리는 6월까지 끝낼 수 있도록 순조롭게 진행 중이다." },
      { en: "The budget is back on track.", ko: "예산이 다시 정상 궤도에 올랐다." },
    ],
    synonyms: ["on schedule", "on course"], antonyms: ["off track", "behind schedule"], collocations: ["on track to + 원형", "back on track", "keep on track"],
    mistake: "on track to + 동사원형 / on track for + 명사.",
    usage: "목표를 향해 계획대로 가고 있을 때.",
  },
  {
    id: "prioritise", word: "prioritise", ko: "우선순위를 정하다", ipa: "/praɪˈɒrətaɪz/", pos: "verb", level: "B2",
    examples: [
      { en: "You need to prioritise your tasks.", ko: "업무의 우선순위를 정해야 한다." },
      { en: "We're prioritising customer safety.", ko: "우리는 고객 안전을 최우선으로 하고 있다." },
    ],
    synonyms: ["put first", "focus on"], antonyms: ["neglect"], collocations: ["prioritise tasks", "prioritise safety"],
    mistake: "영국 prioritise / 미국 prioritize. 명사 priority.",
    usage: "a top priority = 최우선 순위.",
  },
  {
    id: "allocate", word: "allocate", ko: "할당하다, 배정하다", ipa: "/ˈæləkeɪt/", pos: "verb", level: "B2",
    examples: [
      { en: "We allocated two people to the project.", ko: "우리는 그 프로젝트에 두 명을 배정했다." },
      { en: "More money has been allocated to marketing.", ko: "마케팅에 더 많은 예산이 배정되었다." },
    ],
    synonyms: ["assign", "give", "distribute"], antonyms: [], collocations: ["allocate resources", "allocate a budget", "allocate time"],
    mistake: "allocate A to B. 강세는 첫 음절 AL.",
    usage: "명사 allocation.",
  },
  {
    id: "take-the-plunge", word: "take the plunge", ko: "(망설이다가) 과감히 결정하다", ipa: "/ˌteɪk ðə ˈplʌndʒ/", pos: "idiom", level: "B2",
    examples: [
      { en: "After years of thinking about it, she finally took the plunge and started her own business.", ko: "몇 년을 고민한 끝에 그녀는 마침내 과감히 자기 사업을 시작했다." },
      { en: "We're taking the plunge and moving abroad.", ko: "우리는 과감히 해외로 이주하기로 했다." },
    ],
    synonyms: ["go for it", "commit"], antonyms: ["play it safe", "hold back"], collocations: ["finally take the plunge", "take the plunge and + 동사"],
    mistake: "plunge = (물속으로) 뛰어듦. 비유적 표현.",
    usage: "결혼, 이직, 창업처럼 큰 결정을 내릴 때.",
  },
  {
    id: "play-it-safe", word: "play it safe", ko: "신중하게 행동하다, 안전하게 가다", ipa: "/ˌpleɪ ɪt ˈseɪf/", pos: "idiom", level: "B2",
    examples: [
      { en: "I decided to play it safe and keep my job.", ko: "나는 안전하게 가기로 하고 직장을 유지했다." },
      { en: "Let's play it safe and leave early.", ko: "안전하게 일찍 출발하자." },
    ],
    synonyms: ["be careful", "be cautious"], antonyms: ["take a risk", "take the plunge"], collocations: ["decide to play it safe", "play it safe with"],
    mistake: "it을 빼지 않습니다: play safe도 영국에서 쓰지만 play it safe가 일반적.",
    usage: "위험을 피하는 선택.",
  },
  {
    id: "commitment", word: "commitment", ko: "헌신, 약속, 책임", ipa: "/kəˈmɪtmənt/", pos: "noun", level: "B2",
    examples: [
      { en: "Having children is a huge commitment.", ko: "아이를 갖는 것은 엄청난 책임이다." },
      { en: "I can't come – I have family commitments.", ko: "못 가요. 가족 일이 있어서요." },
    ],
    synonyms: ["dedication", "responsibility", "obligation"], antonyms: [], collocations: ["make a commitment", "a long-term commitment", "commitment to"],
    mistake: "철자: commitment (t 하나 뒤 ment). commit → committed.",
    usage: "commitment to + 명사/-ing.",
  },
  {
    id: "sacrifice", word: "sacrifice", ko: "희생(하다)", ipa: "/ˈsækrɪfaɪs/", pos: "noun / verb", level: "B2",
    examples: [
      { en: "My parents made many sacrifices for my education.", ko: "부모님은 내 교육을 위해 많은 희생을 하셨다." },
      { en: "She sacrificed her career to look after her children.", ko: "그녀는 아이들을 돌보기 위해 경력을 희생했다." },
    ],
    synonyms: ["give up"], antonyms: ["gain"], collocations: ["make sacrifices", "sacrifice A for B", "a personal sacrifice"],
    mistake: "make a sacrifice (do a sacrifice ✗).",
    usage: "더 중요한 것을 위해 무언가를 포기함.",
  },
  {
    id: "gap-year", word: "gap year", ko: "갭 이어 (진학·취업 전 1년 휴식)", ipa: "/ˈɡæp jɪə(r)/", pos: "noun", level: "B2",
    examples: [
      { en: "He took a gap year to travel before university.", ko: "그는 대학 입학 전에 여행하려고 1년을 쉬었다." },
      { en: "Many students do volunteer work during their gap year.", ko: "많은 학생이 갭 이어 동안 봉사 활동을 한다." },
    ],
    synonyms: ["year out", "break"], antonyms: [], collocations: ["take a gap year", "during a gap year"],
    mistake: "take a gap year (have도 가능).",
    usage: "영국에서 흔한 관습. 여행, 일, 봉사로 보냄.",
  },
  {
    id: "follow-your-heart", word: "follow your heart", ko: "마음이 시키는 대로 하다", ipa: "/ˌfɒləʊ jɔː ˈhɑːt/", pos: "idiom", level: "B2",
    examples: [
      { en: "My teacher told me to follow my heart and study art.", ko: "선생님은 마음 가는 대로 미술을 공부하라고 하셨다." },
      { en: "Sometimes you have to follow your heart, not your head.", ko: "때로는 머리가 아니라 마음을 따라야 한다." },
    ],
    synonyms: ["follow your dreams", "go with your gut"], antonyms: ["be practical", "play it safe"], collocations: ["follow your heart", "follow your head"],
    mistake: "소유격은 주어에 맞춤: I followed my heart.",
    usage: "follow your head = 이성적으로 판단하다.",
  },
  {
    id: "apprenticeship", word: "apprenticeship", ko: "견습 과정, 도제 교육", ipa: "/əˈprentɪʃɪp/", pos: "noun", level: "B2",
    examples: [
      { en: "He did a four-year apprenticeship as an electrician.", ko: "그는 전기 기사로 4년간 견습 과정을 거쳤다." },
      { en: "Apprenticeships let you earn while you learn.", ko: "견습 과정에서는 배우면서 돈을 벌 수 있다." },
    ],
    synonyms: ["training", "traineeship"], antonyms: [], collocations: ["do an apprenticeship", "start an apprenticeship"],
    mistake: "apprentice = 견습생(사람).",
    usage: "대학 대신 현장에서 기술을 배우는 경로.",
  },
  {
    id: "qualification", word: "qualification", ko: "자격(증), 학위", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "You need a teaching qualification for this job.", ko: "이 일에는 교사 자격증이 필요하다." },
      { en: "She left school with no qualifications.", ko: "그녀는 아무 자격도 없이 학교를 그만두었다." },
    ],
    synonyms: ["certificate", "degree", "diploma"], antonyms: [], collocations: ["gain a qualification", "professional qualifications", "a qualification in"],
    mistake: "형용사 qualified = 자격을 갖춘.",
    usage: "학위, 자격증, 시험 합격 등 공식 자격.",
  },
  {
    id: "freelance", word: "freelance", ko: "프리랜서의; 프리랜서로 일하다", ipa: "/ˈfriːlɑːns/", pos: "adjective / verb", level: "B2",
    examples: [
      { en: "She works as a freelance translator.", ko: "그녀는 프리랜서 번역가로 일한다." },
      { en: "I've been freelancing for three years.", ko: "나는 3년째 프리랜서로 일하고 있다." },
    ],
    synonyms: ["self-employed", "independent"], antonyms: ["employed", "full-time staff"], collocations: ["freelance work", "go freelance", "a freelance writer"],
    mistake: "사람은 a freelancer. a freelance도 가능.",
    usage: "회사에 소속되지 않고 프로젝트별로 일함.",
  },
  {
    id: "entrepreneur", word: "entrepreneur", ko: "기업가, 창업가", ipa: "/ˌɒntrəprəˈnɜː(r)/", pos: "noun", level: "B2",
    examples: [
      { en: "She is a successful entrepreneur.", ko: "그녀는 성공한 기업가다." },
      { en: "Young entrepreneurs need support.", ko: "젊은 창업가들에게는 지원이 필요하다." },
    ],
    synonyms: ["businessperson", "founder"], antonyms: ["employee"], collocations: ["a young entrepreneur", "a successful entrepreneur"],
    mistake: "철자 entre-pre-neur, 강세는 마지막 NEUR.",
    usage: "형용사 entrepreneurial.",
  },
  {
    id: "internship", word: "internship", ko: "인턴십, 실습", ipa: "/ˈɪntɜːnʃɪp/", pos: "noun", level: "B2",
    examples: [
      { en: "I did a three-month internship at a bank.", ko: "나는 은행에서 3개월간 인턴을 했다." },
      { en: "Many internships are unpaid.", ko: "많은 인턴십이 무급이다." },
    ],
    synonyms: ["work placement", "work experience"], antonyms: [], collocations: ["do an internship", "an unpaid internship", "apply for an internship"],
    mistake: "intern = 인턴(사람).",
    usage: "영국에서는 work placement도 자주 씀.",
  },
  {
    id: "vocation", word: "vocation", ko: "천직, 소명", ipa: "/vəʊˈkeɪʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "For her, nursing is a vocation, not just a job.", ko: "그녀에게 간호는 단순한 직업이 아니라 천직이다." },
      { en: "He found his vocation late in life.", ko: "그는 늦은 나이에 천직을 찾았다." },
    ],
    synonyms: ["calling", "true path"], antonyms: [], collocations: ["find your vocation", "a sense of vocation"],
    mistake: "vacation(휴가)과 혼동하지 마세요.",
    usage: "형용사 vocational = 직업의 (vocational training).",
  },
  {
    id: "headline", word: "headline", ko: "(기사의) 헤드라인, 표제", ipa: "/ˈhedlaɪn/", pos: "noun", level: "B2",
    examples: [
      { en: "The story made headlines around the world.", ko: "그 이야기는 전 세계의 헤드라인을 장식했다." },
      { en: "Don't judge an article by its headline.", ko: "헤드라인만 보고 기사를 판단하지 마라." },
    ],
    synonyms: ["title", "heading"], antonyms: [], collocations: ["make (the) headlines", "hit the headlines", "front-page headline"],
    mistake: "make headlines = 크게 보도되다 (관사 없이 복수).",
    usage: "헤드라인은 짧게 쓰기 위해 관사와 be동사를 자주 생략합니다.",
  },
  {
    id: "coverage", word: "coverage", ko: "보도, 취재", ipa: "/ˈkʌvərɪdʒ/", pos: "noun", level: "B2",
    examples: [
      { en: "The election received a lot of media coverage.", ko: "선거는 언론의 보도를 많이 받았다." },
      { en: "The channel has live coverage of the match.", ko: "그 채널은 경기를 생중계한다." },
    ],
    synonyms: ["reporting", "news"], antonyms: [], collocations: ["media coverage", "live coverage", "extensive coverage"],
    mistake: "불가산 명사: a coverage ✗. 동사 cover = 보도하다.",
    usage: "보험의 '보장 범위', 휴대폰의 '수신 범위'라는 뜻도 있습니다.",
  },
  {
    id: "bias", word: "bias", ko: "편향, 편견", ipa: "/ˈbaɪəs/", pos: "noun", level: "B2",
    examples: [
      { en: "Some viewers accused the channel of political bias.", ko: "일부 시청자들은 그 채널이 정치적으로 편향되었다고 비난했다." },
      { en: "Good journalists try to avoid bias.", ko: "좋은 기자는 편향을 피하려고 노력한다." },
    ],
    synonyms: ["prejudice", "partiality"], antonyms: ["neutrality", "objectivity"], collocations: ["political bias", "bias against / towards", "media bias"],
    mistake: "형용사 biased = 편향된 (a biased report).",
    usage: "bias against + 대상 (~에 불리한 편견).",
  },
  {
    id: "breaking-news", word: "breaking news", ko: "속보", ipa: "/ˌbreɪkɪŋ ˈnjuːz/", pos: "noun", level: "B2",
    examples: [
      { en: "We interrupt this programme for some breaking news.", ko: "속보를 전해 드리기 위해 방송을 잠시 중단합니다." },
      { en: "Breaking news often contains mistakes.", ko: "속보에는 종종 오류가 있다." },
    ],
    synonyms: ["latest news", "news flash"], antonyms: [], collocations: ["breaking news story", "breaking news alert"],
    mistake: "news는 단수 취급, 불가산: a news ✗, a piece of news ✓.",
    usage: "지금 막 일어나고 있는 사건의 보도.",
  },
  {
    id: "tabloid", word: "tabloid", ko: "타블로이드 신문, 대중지", ipa: "/ˈtæblɔɪd/", pos: "noun", level: "B2",
    examples: [
      { en: "The tabloids are full of celebrity gossip.", ko: "타블로이드 신문은 연예인 가십으로 가득하다." },
      { en: "It was a typical tabloid headline.", ko: "전형적인 타블로이드식 헤드라인이었다." },
    ],
    synonyms: ["popular newspaper"], antonyms: ["broadsheet", "quality newspaper"], collocations: ["tabloid press", "tabloid journalism", "tabloid headline"],
    mistake: "영국에서는 tabloid ↔ broadsheet(정론지)로 대비.",
    usage: "작은 판형, 자극적인 헤드라인, 연예·스캔들 위주의 신문.",
  },
  {
    id: "correspondent", word: "correspondent", ko: "특파원, (분야 담당) 기자", ipa: "/ˌkɒrəˈspɒndənt/", pos: "noun", level: "B2",
    examples: [
      { en: "Our Asia correspondent reports from Tokyo.", ko: "우리 아시아 특파원이 도쿄에서 전해 드립니다." },
      { en: "She works as a science correspondent.", ko: "그녀는 과학 담당 기자로 일한다." },
    ],
    synonyms: ["reporter", "journalist"], antonyms: [], collocations: ["foreign correspondent", "political correspondent", "war correspondent"],
    mistake: "철자 corre-spond-ent. 강세는 SPON.",
    usage: "특정 지역이나 분야를 담당하는 기자.",
  },
  {
    id: "go-viral", word: "go viral", ko: "(온라인에서) 급속히 퍼지다, 입소문이 나다", ipa: "/ˌɡəʊ ˈvaɪrəl/", pos: "phrase", level: "B2",
    examples: [
      { en: "Her video went viral and got ten million views in a week.", ko: "그녀의 영상은 급속히 퍼져 일주일 만에 조회수 천만을 기록했다." },
      { en: "Nobody can predict which posts will go viral.", ko: "어떤 게시물이 입소문이 날지는 아무도 예측할 수 없다." },
    ],
    synonyms: ["spread quickly", "blow up (informal)"], antonyms: [], collocations: ["go viral overnight", "a viral video", "a viral post"],
    mistake: "go viral (become viral보다 go viral이 일반적). 과거형 went viral.",
    usage: "영상, 게시물, 사진이 소셜 미디어에서 빠르게 공유될 때.",
  },
  {
    id: "follower", word: "follower", ko: "팔로워, 추종자", ipa: "/ˈfɒləʊə/", pos: "noun", level: "B2",
    examples: [
      { en: "The chef has over two million followers on Instagram.", ko: "그 요리사는 인스타그램 팔로워가 2백만 명이 넘는다." },
      { en: "She gained thousands of followers after the interview.", ko: "그녀는 인터뷰 후 수천 명의 팔로워를 얻었다." },
    ],
    synonyms: ["subscriber", "fan"], antonyms: [], collocations: ["gain followers", "lose followers", "have a million followers"],
    mistake: "follower(사람) ≠ following(팔로우하는 사람들 전체, 지지층): She has a large following.",
    usage: "소셜 미디어 계정을 구독하는 사람.",
  },
  {
    id: "influencer", word: "influencer", ko: "인플루언서, 영향력 있는 사람", ipa: "/ˈɪnfluənsə/", pos: "noun", level: "B2",
    examples: [
      { en: "Many brands pay influencers to promote their products.", ko: "많은 브랜드가 인플루언서에게 돈을 주고 제품을 홍보하게 한다." },
      { en: "He became a fitness influencer during the pandemic.", ko: "그는 팬데믹 동안 피트니스 인플루언서가 되었다." },
    ],
    synonyms: ["content creator"], antonyms: [], collocations: ["a social media influencer", "a beauty influencer", "influencer marketing"],
    mistake: "강세는 IN에: /ˈɪnfluənsə/ (in-FLU-en-cer ✗).",
    usage: "소셜 미디어에서 많은 사람에게 영향을 주는 사람.",
  },
  {
    id: "algorithm", word: "algorithm", ko: "알고리즘", ipa: "/ˈælɡərɪðəm/", pos: "noun", level: "B2",
    examples: [
      { en: "The app's algorithm decides which videos you see first.", ko: "그 앱의 알고리즘이 어떤 영상을 먼저 볼지 결정한다." },
      { en: "Algorithms tend to show us content we already agree with.", ko: "알고리즘은 우리가 이미 동의하는 콘텐츠를 보여 주는 경향이 있다." },
    ],
    synonyms: [], antonyms: [], collocations: ["a search algorithm", "the algorithm recommends", "change the algorithm"],
    mistake: "철자: algorithm (-rithm, -rhythm ✗). 발음 끝은 /ðəm/.",
    usage: "컴퓨터가 정보를 고르고 정렬하는 규칙.",
  },
  {
    id: "misinformation", word: "misinformation", ko: "잘못된 정보, 오보", ipa: "/ˌmɪsɪnfəˈmeɪʃn/", pos: "noun", level: "B2",
    examples: [
      { en: "Misinformation about the vaccine spread quickly online.", ko: "백신에 관한 잘못된 정보가 온라인에서 빠르게 퍼졌다." },
      { en: "The website has been criticised for spreading misinformation.", ko: "그 웹사이트는 잘못된 정보를 퍼뜨린다는 비판을 받아 왔다." },
    ],
    synonyms: ["false information"], antonyms: ["accurate information"], collocations: ["spread misinformation", "tackle misinformation", "a piece of misinformation"],
    mistake: "불가산 명사: a misinformation ✗ → a piece of misinformation. disinformation = 의도적으로 퍼뜨린 거짓 정보.",
    usage: "misinformation은 의도와 관계없이 틀린 정보, disinformation은 속이려는 의도가 있는 거짓 정보.",
  },
  {
    id: "echo-chamber", word: "echo chamber", ko: "에코 체임버 (같은 의견만 되풀이되는 환경)", ipa: "/ˈekəʊ ˌtʃeɪmbə/", pos: "noun", level: "B2",
    examples: [
      { en: "If you only follow people who agree with you, you end up in an echo chamber.", ko: "자신과 의견이 같은 사람만 팔로우하면 결국 에코 체임버에 갇히게 된다." },
      { en: "Online forums can become echo chambers.", ko: "온라인 포럼은 에코 체임버가 될 수 있다." },
    ],
    synonyms: ["filter bubble"], antonyms: [], collocations: ["live in an echo chamber", "break out of an echo chamber"],
    mistake: "chamber의 ch는 /tʃ/: [체임버].",
    usage: "자신의 생각과 같은 의견만 듣게 되어 생각이 더 굳어지는 상황.",
  },
  ...extraVocab,
  ...starterVocab,
];
export const vocabById = Object.fromEntries(vocabulary.map((v) => [v.id, v]));
