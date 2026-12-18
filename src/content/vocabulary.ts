import type { VocabEntry } from "./types";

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
];

export const vocabById = Object.fromEntries(vocabulary.map((v) => [v.id, v]));
