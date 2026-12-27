import type { CEFR, LessonKind } from "./types";

/**
 * Curriculum blueprint: the full map of 1,028 lessons (6 levels × 16 units).
 *
 * Every unit follows the same slot template so lesson ids are stable before a
 * lesson is written:
 *   l1 vocabulary 1 · l2 grammar 1 · l3 pronunciation · l4 speaking ·
 *   l5 vocabulary 2 · l6 grammar practice · l7 reading · l8 listening ·
 *   l9 writing · l10 grammar 2 (11-lesson units only) · exam
 *
 * A1 (16 units) and A2 units 1–12 have 10 lessons; every other unit has 11.
 * 28 × 10 + 68 × 11 = 1,028.
 *
 * Only the map lives here. A planned lesson becomes playable when its content
 * (exercises with feedback) is authored under src/content/lessons/.
 */

/** "English title / 한국어 제목" */
type Pair = `${string} / ${string}`;

interface UnitSpec {
  title: Pair;
  objective: string;
  v1: Pair; g1: Pair; p: Pair; s: Pair; v2: Pair; gp: Pair; r: Pair; l: Pair; w: Pair;
  g2?: Pair;
}

export interface PlannedLesson {
  id: string;
  unitId: string;
  slot: string;
  kind: LessonKind;
  title: string;
  titleKo: string;
}

export interface PlannedUnit {
  id: string;
  level: CEFR;
  index: number;
  title: string;
  titleKo: string;
  objective: string;
  lessons: PlannedLesson[];
}

const u = (title: Pair, objective: string, rest: Omit<UnitSpec, "title" | "objective">): UnitSpec => ({ title, objective, ...rest });

const A1: UnitSpec[] = [
  u("Hello and introductions / 인사와 자기소개", "be동사로 이름·출신·신분을 말합니다.", {
    v1: "Greetings and introductions / 인사와 소개 어휘", g1: "The verb be / be동사", p: "/r/ and /l/ / 발음: /r/ 와 /l/",
    s: "Introduce yourself / 말하기: 자기소개", v2: "Countries and jobs / 나라와 직업", gp: "be: negatives and questions / be동사 부정문과 의문문",
    r: "A new classmate / 읽기: 새 반 친구", l: "First day at school / 듣기: 첫 등교일", w: "My profile / 쓰기: 나의 프로필" }),
  u("Daily routines / 하루 일과", "현재시제로 습관과 일상을 말합니다.", {
    v1: "Daily routines / 하루 일과 어휘", g1: "Present simple / 현재시제와 3인칭 단수 -s", p: "/f/ and /p/ / 발음: /f/ 와 /p/",
    s: "Talk about your day / 말하기: 나의 하루", v2: "Time and frequency / 시간과 빈도 표현", gp: "do/does questions / do·does 의문문",
    r: "Minho's day / 읽기: 민호의 하루", l: "A weekday morning / 듣기: 평일 아침", w: "My daily routine / 쓰기: 나의 하루 일과" }),
  u("Family and people / 가족과 사람", "소유격과 have/has로 가족을 소개합니다.", {
    v1: "Family members / 가족 어휘", g1: "have and has / have와 has", p: "/v/ and /b/ / 발음: /v/ 와 /b/",
    s: "Show a family photo / 말하기: 가족사진 소개", v2: "Describing people / 사람 묘사 형용사", gp: "Possessives: my, his, 's / 소유격",
    r: "A family tree / 읽기: 가계도", l: "Who is who? / 듣기: 누가 누구일까", w: "My family / 쓰기: 우리 가족" }),
  u("Food and ordering / 음식과 주문", "셀 수 있는/없는 명사와 some/any를 사용합니다.", {
    v1: "Food and drinks / 음식과 음료", g1: "Countable and uncountable nouns / 셀 수 있는·없는 명사", p: "Short /ɪ/ and long /iː/ / 발음: /ɪ/ 와 /iː/",
    s: "Order at a café / 말하기: 카페에서 주문", v2: "At the restaurant / 식당 표현", gp: "some and any / some과 any",
    r: "A café menu / 읽기: 카페 메뉴", l: "Taking an order / 듣기: 주문 받기", w: "My favourite meal / 쓰기: 좋아하는 식사" }),
  u("Around town / 동네와 장소", "There is/are와 장소 전치사로 위치를 설명합니다.", {
    v1: "Places in town / 동네 장소", g1: "There is / There are / There is·are", p: "Plural -s endings / 발음: 복수형 -s",
    s: "Describe your neighbourhood / 말하기: 우리 동네", v2: "Prepositions of place / 장소 전치사", gp: "Is there…? Are there…? / 있는지 묻기",
    r: "A neighbourhood guide / 읽기: 동네 안내문", l: "Where is the bank? / 듣기: 은행이 어디예요", w: "My street / 쓰기: 우리 동네 거리" }),
  u("Right now / 지금 하는 일", "현재진행형으로 진행 중인 일을 말합니다.", {
    v1: "Everyday actions / 일상 동작", g1: "Present continuous / 현재진행형", p: "The -ing ending /ŋ/ / 발음: -ing 의 /ŋ/",
    s: "What are you doing? / 말하기: 지금 뭐 해?", v2: "Clothes / 옷 어휘", gp: "Present simple or continuous? / 현재 vs 현재진행",
    r: "A message from a friend / 읽기: 친구의 메시지", l: "A phone call / 듣기: 전화 통화", w: "A photo description / 쓰기: 사진 묘사" }),
  u("Likes and dislikes / 좋아하는 것", "like + -ing와 빈도부사로 취향을 말합니다.", {
    v1: "Hobbies / 취미 어휘", g1: "like / love / hate + -ing / 좋아함·싫어함 + -ing", p: "Word stress in two-syllable words / 발음: 2음절 단어 강세",
    s: "Talk about hobbies / 말하기: 나의 취미", v2: "Music and films / 음악과 영화", gp: "Frequency adverbs / 빈도부사 자리",
    r: "Club members / 읽기: 동아리 회원 소개", l: "Weekend fun / 듣기: 주말에 하는 일", w: "A message to a pen pal / 쓰기: 펜팔에게" }),
  u("Shopping and prices / 쇼핑과 가격", "this/that, how much로 물건을 사고팝니다.", {
    v1: "Shops and products / 가게와 물건", g1: "this, that, these, those / 지시어", p: "Numbers: -teen vs -ty / 발음: 13과 30",
    s: "Buy something / 말하기: 물건 사기", v2: "Colours and sizes / 색깔과 사이즈", gp: "How much / How many / 가격과 수 묻기",
    r: "A sale flyer / 읽기: 할인 전단", l: "At the market / 듣기: 시장에서", w: "A shopping list / 쓰기: 장보기 목록" }),
  u("Can and can't / 능력과 허락", "can으로 능력과 허락을 표현합니다.", {
    v1: "Skills and sports / 능력과 운동", g1: "can for ability / 능력의 can", p: "can /kən/ vs can't /kænt/ / 발음: can 과 can't",
    s: "What can you do? / 말하기: 할 수 있는 것", v2: "Classroom requests / 교실 요청 표현", gp: "can for permission and requests / 허락·요청의 can",
    r: "A job advert / 읽기: 아르바이트 공고", l: "Can I help you? / 듣기: 도와드릴까요", w: "My skills / 쓰기: 나의 능력" }),
  u("Time and dates / 시간과 날짜", "시각·요일·날짜와 in/on/at을 정확히 씁니다.", {
    v1: "Days, months and dates / 요일·월·날짜", g1: "Prepositions of time: in, on, at / 시간 전치사", p: "Ordinal numbers and /θ/ / 발음: 서수와 /θ/",
    s: "Make an appointment / 말하기: 약속 잡기", v2: "Telling the time / 시각 말하기", gp: "Time expressions without prepositions / 전치사 없는 시간 표현",
    r: "A school calendar / 읽기: 학사 일정", l: "Birthday plans / 듣기: 생일 계획", w: "My week / 쓰기: 나의 일주일" }),
  u("My home / 우리 집", "a/an/the와 집 관련 어휘로 집을 소개합니다.", {
    v1: "Rooms and furniture / 방과 가구", g1: "a, an and the / 관사 a·an·the", p: "The schwa /ə/ / 발음: 약모음 /ə/",
    s: "Give a home tour / 말하기: 집 소개", v2: "Housework / 집안일", gp: "No article / 관사를 쓰지 않는 경우",
    r: "A room for rent / 읽기: 방 임대 광고", l: "Moving day / 듣기: 이사하는 날", w: "My dream room / 쓰기: 꿈의 방" }),
  u("Weather and seasons / 날씨와 계절", "It + 날씨 표현과 형용사로 날씨를 말합니다.", {
    v1: "Weather / 날씨 어휘", g1: "It's + weather / 날씨의 it", p: "The /w/ sound / 발음: /w/",
    s: "Talk about the weather / 말하기: 날씨 이야기", v2: "Seasons and activities / 계절과 활동", gp: "Adjective order basics / 형용사 위치",
    r: "A weather report / 읽기: 일기예보", l: "Weekend forecast / 듣기: 주말 날씨", w: "My favourite season / 쓰기: 좋아하는 계절" }),
  u("Asking questions / 질문하기", "의문사 의문문으로 정보를 묻습니다.", {
    v1: "Question words / 의문사", g1: "Wh- questions / 의문사 의문문", p: "Question intonation / 발음: 의문문 억양",
    s: "Interview a classmate / 말하기: 친구 인터뷰", v2: "Personal information / 개인 정보 어휘", gp: "Subject and object questions / 주어 의문문",
    r: "A celebrity interview / 읽기: 인터뷰 기사", l: "At reception / 듣기: 안내 데스크", w: "Interview questions / 쓰기: 인터뷰 질문" }),
  u("Yesterday / 어제 있었던 일", "be동사 과거형 was/were로 과거를 말합니다.", {
    v1: "Past time expressions / 과거 시간 표현", g1: "was and were / was와 were", p: "Weak forms: was, were / 발음: was·were 약형",
    s: "Where were you? / 말하기: 어디 있었어?", v2: "Feelings / 감정 형용사", gp: "was/were questions / was·were 의문문",
    r: "A diary entry / 읽기: 일기", l: "Last night / 듣기: 어젯밤", w: "Yesterday / 쓰기: 어제" }),
  u("Last weekend / 지난 주말", "규칙동사 과거형과 did 의문문으로 지난 일을 말합니다.", {
    v1: "Weekend activities / 주말 활동", g1: "Past simple: regular verbs / 규칙동사 과거형", p: "-ed endings: /t/ /d/ /ɪd/ / 발음: -ed 세 가지",
    s: "How was your weekend? / 말하기: 주말 어땠어?", v2: "Common irregular verbs / 기초 불규칙동사", gp: "did and didn't / did 의문문과 부정문",
    r: "A weekend blog / 읽기: 주말 블로그", l: "Monday morning chat / 듣기: 월요일 아침 대화", w: "My last weekend / 쓰기: 지난 주말" }),
  u("Making plans / 계획 세우기", "want to, would like, Let's로 계획을 세웁니다.", {
    v1: "Free-time plans / 여가 계획", g1: "want to and would like to / want to와 would like to", p: "Linking sounds / 발음: 연음",
    s: "Plan a day out / 말하기: 나들이 계획", v2: "Transport / 교통수단", gp: "Let's… / Why don't we…? / 제안하기",
    r: "A festival poster / 읽기: 축제 포스터", l: "Making plans by phone / 듣기: 전화로 약속", w: "An invitation message / 쓰기: 초대 메시지" }),
];

const A2: UnitSpec[] = [
  u("Past experiences / 지난 일 이야기", "불규칙동사 과거형으로 경험을 말합니다.", {
    v1: "Travel memories / 여행 추억", g1: "Irregular past verbs / 불규칙동사 과거형", p: "Past forms with vowel changes / 발음: 과거형 모음 변화",
    s: "Tell a travel story / 말하기: 여행 이야기", v2: "Holiday activities / 휴가 활동", gp: "Past simple questions with wh- / 의문사 + 과거 의문문",
    r: "A postcard / 읽기: 엽서", l: "My best trip / 듣기: 최고의 여행", w: "A holiday email / 쓰기: 휴가 이메일" }),
  u("Future plans / 미래 계획", "be going to와 will을 구별합니다.", {
    v1: "Life goals / 인생 목표", g1: "be going to / be going to", p: "gonna and wanna / 발음: gonna·wanna",
    s: "Talk about next year / 말하기: 내년 계획", v2: "Predictions / 예측 표현", gp: "will vs be going to / will과 be going to",
    r: "New year resolutions / 읽기: 새해 결심", l: "Summer plans / 듣기: 여름 계획", w: "My five-year plan / 쓰기: 5년 계획" }),
  u("Comparing things / 비교하기", "비교급으로 두 대상을 비교합니다.", {
    v1: "Adjectives for comparing / 비교 형용사", g1: "Comparatives / 비교급", p: "Weak 'than' /ðən/ / 발음: than 약형",
    s: "Compare two cities / 말하기: 두 도시 비교", v2: "City and country life / 도시와 시골 생활", gp: "as … as / as … as 동등 비교",
    r: "Two phones / 읽기: 두 휴대폰 비교", l: "Which flat? / 듣기: 어느 집이 나을까", w: "A comparison paragraph / 쓰기: 비교 문단" }),
  u("The best and the worst / 최고와 최악", "최상급으로 순위와 경험을 말합니다.", {
    v1: "Records and extremes / 기록과 극단", g1: "Superlatives / 최상급", p: "Stress in superlatives / 발음: 최상급 강세",
    s: "Your best experience / 말하기: 최고의 경험", v2: "Geography / 지리 어휘", gp: "the + superlative + I've ever… / 최상급 + 경험",
    r: "World records / 읽기: 세계 기록", l: "A quiz show / 듣기: 퀴즈 쇼", w: "A review of the best place / 쓰기: 최고의 장소 리뷰" }),
  u("Health and the body / 건강과 몸", "should로 조언하고 증상을 설명합니다.", {
    v1: "The body / 신체 어휘", g1: "should and shouldn't / should 조언", p: "Silent letters / 발음: 묵음",
    s: "At the doctor's / 말하기: 병원에서", v2: "Symptoms / 증상 표현", gp: "Giving advice / 다양한 조언 표현",
    r: "Healthy habits / 읽기: 건강 습관", l: "A pharmacy visit / 듣기: 약국에서", w: "Advice for a friend / 쓰기: 친구에게 조언" }),
  u("Rules and obligations / 규칙과 의무", "have to와 must로 규칙과 의무를 말합니다.", {
    v1: "Rules and signs / 규칙과 표지판", g1: "have to / don't have to / have to와 don't have to", p: "have to /hæftə/ / 발음: have to",
    s: "Explain the rules / 말하기: 규칙 설명", v2: "School and work rules / 학교와 직장 규칙", gp: "must vs have to / must와 have to",
    r: "Dormitory rules / 읽기: 기숙사 규칙", l: "A new job briefing / 듣기: 신입 안내", w: "Club rules / 쓰기: 동아리 규칙" }),
  u("Travel and directions / 여행과 길 찾기", "명령문과 길 안내 표현을 익힙니다.", {
    v1: "Directions / 길 안내 어휘", g1: "Imperatives / 명령문", p: "Sentence stress in directions / 발음: 길 안내 강세",
    s: "Give directions / 말하기: 길 안내", v2: "At the airport / 공항 어휘", gp: "Sequencing directions / 순서대로 안내하기",
    r: "A city walking tour / 읽기: 도보 여행 안내", l: "Lost in the city / 듣기: 길을 잃다", w: "Directions to my home / 쓰기: 우리 집 오는 길" }),
  u("Past continuous / 과거진행형", "과거에 진행 중이던 일과 when/while을 씁니다.", {
    v1: "Accidents and surprises / 사고와 놀라운 일", g1: "Past continuous / 과거진행형", p: "Weak forms: was /wəz/ / 발음: was 약형",
    s: "What were you doing? / 말하기: 그때 뭐 하고 있었어?", v2: "Emergencies / 긴급 상황 어휘", gp: "when vs while / when과 while",
    r: "A strange night / 읽기: 이상한 밤", l: "A witness report / 듣기: 목격자 진술", w: "An unexpected moment / 쓰기: 뜻밖의 순간" }),
  u("Work and jobs / 일과 직업", "직업 어휘와 업무 관련 질문을 익힙니다.", {
    v1: "Jobs and workplaces / 직업과 일터", g1: "Present simple vs continuous for work / 업무의 현재 vs 진행", p: "Job word stress / 발음: 직업 단어 강세",
    s: "Describe your job / 말하기: 나의 일", v2: "Office life / 회사 생활", gp: "Stative verbs / 상태동사",
    r: "A day in the life / 읽기: 어느 직장인의 하루", l: "A job interview / 듣기: 면접", w: "A short CV / 쓰기: 간단한 이력서" }),
  u("Quantities / 수량 표현", "much/many, a few/a little을 구별합니다.", {
    v1: "Containers and quantities / 용기와 수량", g1: "much, many, a lot of / much·many·a lot of", p: "/æ/ vs /e/ / 발음: /æ/ 와 /e/",
    s: "Plan a party menu / 말하기: 파티 메뉴 계획", v2: "Cooking / 요리 어휘", gp: "a few, a little, few, little / a few와 few",
    r: "A recipe / 읽기: 레시피", l: "At the supermarket / 듣기: 마트에서", w: "My recipe / 쓰기: 나만의 레시피" }),
  u("Invitations / 초대와 제안", "Would you like…? / Let's…로 제안합니다.", {
    v1: "Events and celebrations / 행사와 기념일", g1: "Would you like…? / Would you like…?", p: "Polite intonation / 발음: 공손한 억양",
    s: "Invite and reply / 말하기: 초대와 답장", v2: "Accepting and declining / 수락과 거절", gp: "Present continuous for arrangements / 확정된 약속의 진행형",
    r: "A wedding invitation / 읽기: 청첩장", l: "Party plans / 듣기: 파티 계획", w: "Decline an invitation / 쓰기: 정중한 거절" }),
  u("Stories / 이야기하기", "시간 접속사로 사건의 순서를 연결합니다.", {
    v1: "Story words / 이야기 어휘", g1: "Sequencers: first, then, after that / 순서 연결어", p: "Storytelling rhythm / 발음: 이야기 리듬",
    s: "Retell a story / 말하기: 이야기 다시 하기", v2: "Feelings in stories / 이야기 속 감정", gp: "before, after, when + clause / 시간 접속사절",
    r: "A short fable / 읽기: 짧은 우화", l: "A funny story / 듣기: 웃긴 이야기", w: "A short story / 쓰기: 짧은 이야기" }),
  u("Have you ever…? / 해 본 적 있어?", "현재완료 ever/never로 경험을 묻고 답합니다.", {
    v1: "Experiences / 경험 어휘", g1: "Present perfect: ever and never / 현재완료 ever·never", p: "Contractions: I've, she's / 발음: 축약형",
    s: "Find someone who… / 말하기: 경험 찾기 게임", v2: "Past participles / 과거분사 익히기", gp: "Present perfect vs past simple / 현재완료와 과거",
    r: "Bucket lists / 읽기: 버킷리스트", l: "Unusual experiences / 듣기: 특이한 경험", w: "Things I've never done / 쓰기: 해 보지 못한 일",
    g2: "been vs gone / been과 gone" }),
  u("How we do things / 방법과 태도", "부사로 동작의 방식을 묘사합니다.", {
    v1: "Personality / 성격 어휘", g1: "Adverbs of manner / 방법 부사", p: "Stress shift: -ly adverbs / 발음: -ly 부사",
    s: "Describe a person you admire / 말하기: 존경하는 사람", v2: "Habits and behaviour / 습관과 행동", gp: "Adjective or adverb? / 형용사 vs 부사",
    r: "A teacher remembered / 읽기: 기억 속 선생님", l: "Driving lessons / 듣기: 운전 연수", w: "A character description / 쓰기: 인물 묘사",
    g2: "good vs well, hard vs hardly / good과 well" }),
  u("Phones and technology / 휴대폰과 기술", "목적격 대명사와 기초 구동사로 기술을 말합니다.", {
    v1: "Technology / 기술 어휘", g1: "Object pronouns / 목적격 대명사", p: "Linking with phrasal verbs / 발음: 구동사 연음",
    s: "Explain how to use an app / 말하기: 앱 사용법", v2: "Tech phrasal verbs / 기술 구동사", gp: "Separable phrasal verbs / 분리 구동사",
    r: "A digital detox / 읽기: 디지털 디톡스", l: "Tech support call / 듣기: 고객센터", w: "A product review / 쓰기: 제품 리뷰",
    g2: "Possessive pronouns: mine, yours / 소유대명사" }),
  u("Facts and instructions / 사실과 설명", "0차 조건문으로 일반적 사실을 말합니다.", {
    v1: "Science and nature / 과학과 자연", g1: "Zero conditional / 0차 조건문", p: "Intonation in if-clauses / 발음: if절 억양",
    s: "Explain a process / 말하기: 과정 설명", v2: "Instructions / 사용 설명 어휘", gp: "if vs when / if와 when",
    r: "How plants grow / 읽기: 식물은 어떻게 자랄까", l: "Safety instructions / 듣기: 안전 수칙", w: "How-to guide / 쓰기: 사용 안내문",
    g2: "unless / unless" }),
];

const B1: UnitSpec[] = [
  u("Opinions / 의견 말하기", "I think / In my opinion과 이유 접속사를 씁니다.", {
    v1: "Opinion language / 의견 표현", g1: "Giving reasons: because, so, as / 이유 접속사", p: "Stress for emphasis / 발음: 강조 강세",
    s: "Agree and disagree / 말하기: 동의와 반대", v2: "Social issues / 사회 문제 어휘", gp: "because vs because of / because와 because of",
    r: "Letters to the editor / 읽기: 독자 투고", l: "A radio debate / 듣기: 라디오 토론", w: "An opinion paragraph / 쓰기: 의견 문단",
    g2: "although and however / although와 however" }),
  u("First conditional / 1차 조건문", "If + 현재, will + 동사로 가능한 미래를 말합니다.", {
    v1: "Environment / 환경 어휘", g1: "First conditional / 1차 조건문", p: "Contractions: I'll, it'll / 발음: will 축약",
    s: "Make promises and warnings / 말하기: 약속과 경고", v2: "Consequences / 결과 표현", gp: "Future time clauses: when, as soon as / 미래 시간절",
    r: "Saving energy / 읽기: 에너지 절약", l: "A campaign speech / 듣기: 캠페인 연설", w: "A persuasive poster / 쓰기: 설득 포스터",
    g2: "may and might for possibility / may·might 가능성" }),
  u("Relative clauses / 관계절", "who/which/that으로 명사를 꾸밉니다.", {
    v1: "Describing objects / 사물 묘사", g1: "Defining relative clauses / 제한적 관계절", p: "Pausing in long sentences / 발음: 긴 문장 끊어 읽기",
    s: "Explain a word without saying it / 말하기: 단어 설명 게임", v2: "Inventions / 발명품 어휘", gp: "where and whose / where와 whose",
    r: "Inventions that changed life / 읽기: 삶을 바꾼 발명", l: "A museum tour / 듣기: 박물관 투어", w: "A definition paragraph / 쓰기: 정의 문단",
    g2: "Omitting the relative pronoun / 관계대명사 생략" }),
  u("Life experiences / 인생 경험", "현재완료와 과거시제를 구별해 경험을 이야기합니다.", {
    v1: "Life experiences / 경험 어휘", g1: "Present perfect / 현재완료", p: "/θ/ and /ð/ / 발음: th",
    s: "Talk about achievements / 말하기: 성취 이야기", v2: "Milestones / 인생 이정표", gp: "for, since, already, yet / for·since·already·yet",
    r: "Living abroad / 읽기: 해외 생활", l: "A podcast interview / 듣기: 팟캐스트 인터뷰", w: "Reading & writing: experiences / 읽기와 쓰기: 경험",
    g2: "Present perfect vs past simple / 현재완료 vs 과거시제" }),
  u("Passive voice / 수동태", "현재·과거 수동태로 사실을 객관적으로 전달합니다.", {
    v1: "Production and manufacturing / 생산과 제조", g1: "Present and past passive / 현재·과거 수동태", p: "Past participle endings / 발음: 과거분사 어미",
    s: "Describe how something is made / 말하기: 제조 과정", v2: "Crime and news / 사건 뉴스 어휘", gp: "by + agent: when to use it / by + 행위자",
    r: "The history of kimchi / 읽기: 김치의 역사", l: "A factory tour / 듣기: 공장 견학", w: "A process description / 쓰기: 과정 설명문",
    g2: "Passive with modals / 조동사 수동태" }),
  u("Used to / 과거의 습관", "used to와 would로 과거 습관을 말합니다.", {
    v1: "Childhood / 어린 시절 어휘", g1: "used to / used to", p: "used to /juːstə/ / 발음: used to",
    s: "How life has changed / 말하기: 변화된 삶", v2: "Then and now / 과거와 현재 비교", gp: "would for past habits / 과거 습관의 would",
    r: "Seoul in the 1980s / 읽기: 1980년대 서울", l: "Grandparents' stories / 듣기: 조부모님 이야기", w: "When I was a child / 쓰기: 어렸을 때",
    g2: "be used to vs used to / be used to와 used to" }),
  u("Gerunds and infinitives / 동명사와 to부정사", "동사 뒤 -ing와 to의 선택을 익힙니다.", {
    v1: "Goals and ambitions / 목표와 꿈", g1: "Verb + -ing / 동사 + 동명사", p: "Linking to: /tə/ / 발음: to 약형",
    s: "Talk about your ambitions / 말하기: 나의 꿈", v2: "Learning and study / 학습 어휘", gp: "Verb + to-infinitive / 동사 + to부정사",
    r: "Learning a language as an adult / 읽기: 성인의 언어 학습", l: "Study tips / 듣기: 공부 요령", w: "A study plan / 쓰기: 학습 계획",
    g2: "stop, remember, try: two meanings / 의미가 바뀌는 동사" }),
  u("Modals of deduction / 추측의 조동사", "must/might/can't로 추측합니다.", {
    v1: "Mysteries / 미스터리 어휘", g1: "must, might, can't (present) / 현재 추측", p: "Stress in deductions / 발음: 추측 강세",
    s: "Solve a mystery / 말하기: 미스터리 풀기", v2: "Appearance / 외모 묘사", gp: "Degrees of certainty / 확신의 정도",
    r: "The missing painting / 읽기: 사라진 그림", l: "Guess the place / 듣기: 장소 맞히기", w: "A mystery report / 쓰기: 미스터리 보고서",
    g2: "look like, seem, appear / look like·seem" }),
  u("Reported speech / 간접화법", "다른 사람의 말을 전달합니다.", {
    v1: "Communication verbs / 전달 동사", g1: "Reported statements / 간접화법 평서문", p: "Intonation in reported speech / 발음: 전달 억양",
    s: "Pass on a message / 말하기: 메시지 전달", v2: "Gossip and news / 소식과 소문", gp: "say vs tell / say와 tell",
    r: "An interview summary / 읽기: 인터뷰 요약", l: "Voicemail messages / 듣기: 음성 메시지", w: "Report a conversation / 쓰기: 대화 전달",
    g2: "Reported questions / 간접 의문문" }),
  u("Second conditional / 2차 조건문", "현재 사실과 반대되는 가정을 표현합니다.", {
    v1: "Dreams and wishes / 꿈과 소망", g1: "Second conditional / 2차 조건문", p: "Contractions: I'd / 발음: I'd",
    s: "What would you do? / 말하기: 너라면 어떻게 할래?", v2: "Money / 돈 관련 어휘", gp: "If I were you / If I were you",
    r: "Lottery winners / 읽기: 복권 당첨자", l: "Moral dilemmas / 듣기: 도덕적 딜레마", w: "If I could change one thing / 쓰기: 하나를 바꿀 수 있다면",
    g2: "First vs second conditional / 1차 vs 2차 조건문" }),
  u("Recent activities / 최근의 일", "현재완료진행형으로 계속되는 일을 말합니다.", {
    v1: "Projects and progress / 프로젝트와 진척", g1: "Present perfect continuous / 현재완료진행형", p: "been /bɪn/ / 발음: been 약형",
    s: "Catch up with a friend / 말하기: 근황 나누기", v2: "Tiredness and effort / 피곤과 노력 표현", gp: "Simple vs continuous perfect / 완료 vs 완료진행",
    r: "A volunteer's blog / 읽기: 봉사자 블로그", l: "Long time no see / 듣기: 오랜만이야", w: "An update email / 쓰기: 근황 이메일",
    g2: "How long…? / How long 질문" }),
  u("Polite requests / 정중한 요청", "간접 의문문과 정중한 요청 표현을 씁니다.", {
    v1: "Services and complaints / 서비스와 불만", g1: "Indirect questions / 간접 의문문", p: "Polite falling-rising tone / 발음: 정중한 억양",
    s: "Make a complaint / 말하기: 불만 제기", v2: "Hotels and services / 호텔과 서비스", gp: "Could you…? / Would you mind…? / 정중한 요청",
    r: "A customer review / 읽기: 고객 후기", l: "At the hotel desk / 듣기: 호텔 프런트", w: "A formal request email / 쓰기: 정중한 요청 이메일",
    g2: "Would you mind + -ing / Would you mind + -ing" }),
  u("Plans and arrangements / 계획과 일정", "다양한 미래 표현을 상황에 맞게 씁니다.", {
    v1: "Schedules / 일정 어휘", g1: "Present tenses for the future / 미래를 나타내는 현재시제", p: "Stress in dates and times / 발음: 날짜·시간 강세",
    s: "Arrange a meeting / 말하기: 회의 일정 잡기", v2: "Business travel / 출장 어휘", gp: "Future continuous basics / 미래진행형 기초",
    r: "A conference programme / 읽기: 학회 일정표", l: "Changing plans / 듣기: 일정 변경", w: "A schedule email / 쓰기: 일정 안내 메일",
    g2: "Future in the past: was going to / was going to" }),
  u("Choices / 선택", "both/either/neither와 so/neither 응답을 씁니다.", {
    v1: "Preferences / 선호 표현", g1: "both, either, neither / both·either·neither", p: "either and neither / 발음: either·neither",
    s: "Choose together / 말하기: 함께 고르기", v2: "Housing / 주거 어휘", gp: "So do I / Neither do I / 맞장구 표현",
    r: "Two job offers / 읽기: 두 개의 입사 제안", l: "Choosing a flat / 듣기: 집 고르기", w: "Pros and cons / 쓰기: 장단점",
    g2: "prefer, would rather / prefer와 would rather" }),
  u("Everyday phrasal verbs / 일상 구동사", "자주 쓰는 구동사를 문맥에서 익힙니다.", {
    v1: "Phrasal verbs: daily life / 일상 구동사", g1: "Phrasal verb word order / 구동사 어순", p: "Stress on the particle / 발음: 구동사 강세",
    s: "Describe a busy day / 말하기: 바쁜 하루", v2: "Phrasal verbs: relationships / 관계 구동사", gp: "Three-part phrasal verbs / 3단어 구동사",
    r: "Moving to a new city / 읽기: 새 도시로 이사", l: "Flatmates / 듣기: 룸메이트", w: "An informal email / 쓰기: 친구에게 이메일",
    g2: "Phrasal verbs vs one-word verbs / 구동사 vs 단일 동사" }),
  u("Wishes and regrets / 소망과 후회", "I wish와 If only로 바람과 후회를 표현합니다.", {
    v1: "Regrets / 후회 표현", g1: "I wish + past simple / I wish + 과거", p: "Emotional intonation / 발음: 감정 억양",
    s: "Talk about wishes / 말하기: 나의 소망", v2: "Life changes / 삶의 변화", gp: "If only / If only",
    r: "Advice column / 읽기: 고민 상담 칼럼", l: "Looking back / 듣기: 돌아보며", w: "A letter to my younger self / 쓰기: 어린 나에게",
    g2: "I wish + past perfect / I wish + 과거완료" }),
];

const B2: UnitSpec[] = [
  u("Narrative tenses / 서사 시제", "과거완료와 과거완료진행형으로 이야기를 구성합니다.", {
    v1: "Storytelling vocabulary / 서사 어휘", g1: "Past perfect / 과거완료", p: "Contracted had: I'd / 발음: had 축약",
    s: "Tell an anecdote / 말하기: 일화 말하기", v2: "Dramatic verbs / 극적인 동사", gp: "Past perfect continuous / 과거완료진행형",
    r: "A short story extract / 읽기: 단편소설 발췌", l: "A travel mishap / 듣기: 여행 중 사고", w: "A narrative essay / 쓰기: 서사 에세이",
    g2: "Choosing narrative tenses / 서사 시제 선택" }),
  u("Third conditional and regrets / 3차 조건문과 후회", "과거 사실의 반대와 후회를 표현합니다.", {
    v1: "Turning points / 전환점 어휘", g1: "Third conditional / 3차 조건문", p: "would have /wʊdəv/ / 발음: would have",
    s: "Discuss a turning point / 말하기: 인생의 전환점", v2: "Luck and chance / 운과 우연", gp: "should have / could have / should have·could have",
    r: "Near misses in history / 읽기: 역사 속 아슬아슬한 순간", l: "If only I'd known / 듣기: 알았더라면", w: "A reflective paragraph / 쓰기: 성찰 문단",
    g2: "Regret with wish + past perfect / 과거 후회 표현" }),
  u("Advanced passives / 고급 수동태", "It is said that…, have something done을 씁니다.", {
    v1: "Reports and rumours / 보도와 소문", g1: "Impersonal passives / 비인칭 수동태", p: "Formal sentence rhythm / 발음: 격식체 리듬",
    s: "Report the news / 말하기: 뉴스 전달", v2: "Services / 서비스 어휘", gp: "have/get something done / have something done",
    r: "Science news / 읽기: 과학 뉴스", l: "Radio bulletin / 듣기: 라디오 뉴스", w: "A news report / 쓰기: 기사문",
    g2: "Passive infinitives and gerunds / 부정사·동명사 수동태" }),
  u("Linking ideas / 논리 연결어", "however, whereas, despite로 글을 연결합니다.", {
    v1: "Linking words / 연결어", g1: "Contrast: despite, whereas / 대조 연결어", p: "Pausing at linkers / 발음: 연결어 끊어 읽기",
    s: "Compare two viewpoints / 말하기: 두 관점 비교", v2: "Cause and effect / 원인과 결과", gp: "Purpose: so that, in order to / 목적 표현",
    r: "Remote work debate / 읽기: 재택근무 논쟁", l: "A university lecture / 듣기: 대학 강의", w: "A discursive essay / 쓰기: 논술형 에세이",
    g2: "Addition and result linkers / 추가·결과 연결어" }),
  u("Future forms / 다양한 미래 표현", "미래진행형과 미래완료형을 씁니다.", {
    v1: "Future trends / 미래 트렌드", g1: "Future continuous / 미래진행형", p: "will have /wɪləv/ / 발음: will have",
    s: "Predict the future / 말하기: 미래 예측", v2: "Technology and society / 기술과 사회", gp: "Future perfect / 미래완료",
    r: "Cities of 2050 / 읽기: 2050년의 도시", l: "A futurist talk / 듣기: 미래학 강연", w: "A forecast report / 쓰기: 전망 보고서",
    g2: "be about to, be due to / be about to·be due to" }),
  u("Debating / 토론하기", "반박과 양보 표현을 익힙니다.", {
    v1: "Debate language / 토론 표현", g1: "Concession: admittedly, granted / 양보 표현", p: "Contrastive stress / 발음: 대조 강세",
    s: "A mini debate / 말하기: 미니 토론", v2: "Ethics / 윤리 어휘", gp: "Softening disagreement / 반대 의견 완화",
    r: "Should exams be abolished? / 읽기: 시험 폐지 논쟁", l: "A TV debate / 듣기: TV 토론", w: "A rebuttal / 쓰기: 반박문",
    g2: "Rhetorical questions / 수사 의문문" }),
  u("Essay structure / 에세이 구조", "서론·본론·결론과 주제문을 씁니다.", {
    v1: "Academic verbs / 학술 동사", g1: "Topic sentences / 주제문", p: "Reading aloud formally / 발음: 격식 낭독",
    s: "Present an outline / 말하기: 개요 발표", v2: "Evidence and examples / 근거와 예시", gp: "Paragraph cohesion / 문단 응집성",
    r: "A model essay / 읽기: 모범 에세이", l: "Writing workshop / 듣기: 글쓰기 워크숍", w: "A five-paragraph essay / 쓰기: 5문단 에세이",
    g2: "Introductions and conclusions / 서론과 결론" }),
  u("Phrasal verbs at work / 업무 구동사", "업무 상황의 구동사를 익힙니다.", {
    v1: "Workplace phrasal verbs / 업무 구동사", g1: "Phrasal verbs in formal contexts / 격식 상황의 구동사", p: "Phrasal verb stress at work / 발음: 업무 구동사 강세",
    s: "Run a team meeting / 말하기: 팀 회의 진행", v2: "Projects and deadlines / 프로젝트와 마감", gp: "Replacing phrasal verbs in writing / 글에서 구동사 바꾸기",
    r: "A project update / 읽기: 프로젝트 보고", l: "A conference call / 듣기: 화상 회의", w: "A meeting summary / 쓰기: 회의록",
    g2: "Nouns from phrasal verbs / 구동사 명사형" }),
  u("Mixed conditionals / 혼합 조건문", "과거와 현재를 잇는 가정을 표현합니다.", {
    v1: "Life choices / 인생 선택", g1: "Mixed conditionals / 혼합 조건문", p: "Long conditional rhythm / 발음: 긴 조건문 리듬",
    s: "Alternative lives / 말하기: 다른 삶", v2: "Career paths / 진로 어휘", gp: "Conditionals without if / if 없는 조건문",
    r: "Sliding doors / 읽기: 갈림길", l: "Career stories / 듣기: 진로 이야기", w: "An alternate history / 쓰기: 가상 역사",
    g2: "Inverted conditionals: Had I known / 도치 조건문" }),
  u("Media and news / 미디어와 뉴스", "뉴스 기사를 읽고 요약합니다.", {
    v1: "Journalism / 언론 어휘", g1: "Headline grammar / 헤드라인 문법", p: "News-reader intonation / 발음: 앵커 억양",
    s: "Discuss a news story / 말하기: 뉴스 토론", v2: "Social media / 소셜 미디어", gp: "Reporting verbs in news / 보도 동사",
    r: "Fake news / 읽기: 가짜 뉴스", l: "A podcast on media / 듣기: 미디어 팟캐스트", w: "A news summary / 쓰기: 기사 요약",
    g2: "Summarising and paraphrasing / 요약과 바꿔 쓰기" }),
  u("Modals in the past / 과거 조동사", "must have, might have로 과거를 추측합니다.", {
    v1: "Speculation / 추측 어휘", g1: "Past deduction: must have, can't have / 과거 추측", p: "Weak have /əv/ / 발음: have 약형",
    s: "Explain what happened / 말하기: 무슨 일이 있었을까", v2: "Investigations / 조사 어휘", gp: "needn't have vs didn't need to / needn't have",
    r: "An unsolved case / 읽기: 미제 사건", l: "Detective interviews / 듣기: 형사 신문", w: "A speculative report / 쓰기: 추론 보고서",
    g2: "Criticism: should have, ought to have / 과거에 대한 비판" }),
  u("Participle clauses / 분사구문", "분사구문으로 문장을 간결하게 만듭니다.", {
    v1: "Description and setting / 묘사와 배경", g1: "Present participle clauses / 현재분사구문", p: "Pausing for participle clauses / 발음: 분사구문 끊어 읽기",
    s: "Describe a scene / 말하기: 장면 묘사", v2: "Nature and landscape / 자연과 풍경", gp: "Past and perfect participle clauses / 과거·완료 분사구문",
    r: "A travel feature / 읽기: 여행 특집", l: "An audio guide / 듣기: 오디오 가이드", w: "A descriptive paragraph / 쓰기: 묘사 문단",
    g2: "Dangling participles / 현수 분사 오류" }),
  u("Reporting verbs / 전달 동사", "advise, deny, admit 등 다양한 전달 동사를 씁니다.", {
    v1: "Reporting verbs / 전달 동사", g1: "Verb + object + infinitive / 동사 + 목적어 + to부정사", p: "Stress on reporting verbs / 발음: 전달 동사 강세",
    s: "Summarise a discussion / 말하기: 논의 요약", v2: "Agreements and disputes / 합의와 분쟁", gp: "Verb + -ing / that-clause / 동사 + -ing·that절",
    r: "A court report / 읽기: 법정 기사", l: "A negotiation recap / 듣기: 협상 요약", w: "A reported summary / 쓰기: 전달 요약문",
    g2: "Impersonal reporting / 비인칭 전달" }),
  u("Preferences and alternatives / 선호와 대안", "would rather, it's time 등을 씁니다.", {
    v1: "Lifestyle choices / 생활 방식 선택", g1: "would rather + past / would rather + 과거", p: "Contracted 'd rather / 발음: I'd rather",
    s: "Negotiate a plan / 말하기: 계획 조율", v2: "Consumer habits / 소비 습관", gp: "It's time + past / It's time + 과거",
    r: "Minimalism / 읽기: 미니멀리즘", l: "Weekend dilemmas / 듣기: 주말 고민", w: "A proposal email / 쓰기: 제안 이메일",
    g2: "had better vs should / had better와 should" }),
  u("Emphasis / 강조", "do/does 강조, so/such로 의미를 강조합니다.", {
    v1: "Intensifiers / 강조 부사", g1: "Emphatic do / 강조의 do", p: "Emphatic stress / 발음: 강조 강세",
    s: "Express strong feelings / 말하기: 강한 감정 표현", v2: "Extreme adjectives / 극단 형용사", gp: "so vs such / so와 such",
    r: "An enthusiastic review / 읽기: 열정적인 리뷰", l: "A motivational talk / 듣기: 동기 부여 강연", w: "A recommendation / 쓰기: 추천글",
    g2: "Fronting for emphasis / 앞으로 보내 강조하기" }),
  u("Negotiation / 협상", "조건 제시와 타협 표현으로 협상합니다.", {
    v1: "Negotiation language / 협상 표현", g1: "Conditionals for bargaining: provided that / 협상 조건문", p: "Tentative intonation / 발음: 조심스러운 억양",
    s: "Negotiate a deal / 말하기: 거래 협상", v2: "Contracts and terms / 계약과 조건", gp: "Tentative language: would, could / 완곡한 제안",
    r: "A negotiation case study / 읽기: 협상 사례", l: "Salary talks / 듣기: 연봉 협상", w: "A follow-up email / 쓰기: 후속 이메일",
    g2: "as long as, on condition that / 조건 접속사" }),
];

const C1: UnitSpec[] = [
  u("Inversion for emphasis / 강조를 위한 도치", "Never have I… 같은 도치 구문을 씁니다.", {
    v1: "Formal adverbials / 격식 부사구", g1: "Negative inversion / 부정어 도치", p: "Rhythm of inverted sentences / 발음: 도치문 리듬",
    s: "A formal speech opening / 말하기: 격식 연설 도입", v2: "Rare and remarkable events / 드문 사건 어휘", gp: "Not only… but also / Not only 도치",
    r: "A historic speech / 읽기: 역사적 연설", l: "An award acceptance / 듣기: 수상 소감", w: "A formal statement / 쓰기: 공식 성명",
    g2: "Inversion after only, so, such / only·so·such 도치" }),
  u("Cleft sentences / 분열문", "What I need is… / It was… that…으로 강조합니다.", {
    v1: "Focus expressions / 초점 표현", g1: "It-clefts / It 분열문", p: "Nuclear stress in clefts / 발음: 분열문 강세",
    s: "Correct a misunderstanding / 말하기: 오해 바로잡기", v2: "Workplace issues / 직장 문제 어휘", gp: "Wh-clefts / What 분열문",
    r: "An editorial / 읽기: 사설", l: "Clearing up confusion / 듣기: 오해 풀기", w: "A clarification email / 쓰기: 해명 이메일",
    g2: "All, the thing, the reason clefts / All·The thing 분열문" }),
  u("Hedging / 완곡한 표현", "학술적 글의 신중한 주장 방법을 익힙니다.", {
    v1: "Hedging language / 완곡어", g1: "Modal hedges / 조동사 완곡 표현", p: "Tentative tone / 발음: 신중한 어조",
    s: "Present cautious findings / 말하기: 신중한 결과 발표", v2: "Research vocabulary / 연구 어휘", gp: "Approximators and boosters / 근사어와 강조어",
    r: "A research abstract / 읽기: 연구 초록", l: "A panel discussion / 듣기: 패널 토론", w: "A cautious argument / 쓰기: 신중한 주장",
    g2: "Distancing: it appears that / 거리 두기 표현" }),
  u("Collocations and nuance / 연어와 뉘앙스", "유의어의 미묘한 차이를 구별합니다.", {
    v1: "Verb–noun collocations / 동사-명사 연어", g1: "Adjective–noun collocations / 형용사-명사 연어", p: "Collocation chunks / 발음: 연어 덩어리 발음",
    s: "Describe nuance / 말하기: 뉘앙스 설명", v2: "Near-synonyms / 유의어 구별", gp: "Adverb–adjective collocations / 부사-형용사 연어",
    r: "Word choice in reviews / 읽기: 리뷰 속 단어 선택", l: "A vocabulary podcast / 듣기: 어휘 팟캐스트", w: "Rewrite with precise words / 쓰기: 정확한 어휘로 고쳐 쓰기",
    g2: "Connotation / 함축 의미" }),
  u("Academic writing / 학술적 글쓰기", "인용, 요약, 패러프레이즈를 연습합니다.", {
    v1: "Academic word list / 학술 어휘", g1: "Paraphrasing structures / 바꿔 쓰기 구조", p: "Academic word stress / 발음: 학술 어휘 강세",
    s: "Explain a study / 말하기: 연구 설명", v2: "Citing sources / 출처 인용 표현", gp: "Impersonal academic style / 비인칭 학술 문체",
    r: "A journal article / 읽기: 학술지 논문", l: "A seminar / 듣기: 세미나", w: "A literature summary / 쓰기: 문헌 요약",
    g2: "Avoiding plagiarism / 표절 피하기" }),
  u("Persuasion / 설득의 기술", "수사적 장치로 설득력 있게 말합니다.", {
    v1: "Persuasive language / 설득 어휘", g1: "Rhetorical devices / 수사 장치", p: "Pausing for effect / 발음: 효과적인 쉼",
    s: "A persuasive pitch / 말하기: 설득 피치", v2: "Marketing / 마케팅 어휘", gp: "The rule of three / 3의 법칙",
    r: "An advertising campaign / 읽기: 광고 캠페인", l: "A charity appeal / 듣기: 자선 호소", w: "A persuasive article / 쓰기: 설득 기사",
    g2: "Appeals: ethos, pathos, logos / 설득의 세 요소" }),
  u("Idioms in context / 맥락 속 관용어", "자연스러운 관용 표현을 익힙니다.", {
    v1: "Business idioms / 비즈니스 관용어", g1: "Idiom grammar: fixed and flexible / 관용어의 문법", p: "Idiom rhythm / 발음: 관용어 리듬",
    s: "Use idioms naturally / 말하기: 관용어 자연스럽게", v2: "Emotion idioms / 감정 관용어", gp: "Idioms and register / 관용어와 격식",
    r: "An informal column / 읽기: 비격식 칼럼", l: "Friends chatting / 듣기: 친구들의 수다", w: "An informal story / 쓰기: 비격식 이야기",
    g2: "Binomials: pros and cons / 이항 표현" }),
  u("Formal correspondence / 격식 있는 서신", "공식 이메일과 보고서를 씁니다.", {
    v1: "Formal email phrases / 공식 이메일 표현", g1: "Formal vs informal grammar / 격식·비격식 문법", p: "Professional phone voice / 발음: 업무 통화",
    s: "A formal phone call / 말하기: 공식 통화", v2: "Report vocabulary / 보고서 어휘", gp: "Passive and nominal style / 수동·명사 문체",
    r: "A complaint letter / 읽기: 항의 서한", l: "A voicemail from HR / 듣기: 인사팀 음성 메시지", w: "A formal report / 쓰기: 공식 보고서",
    g2: "Politeness strategies / 공손 전략" }),
  u("Discourse markers / 담화 표지", "대화와 글의 흐름을 조절합니다.", {
    v1: "Spoken discourse markers / 구어 담화 표지", g1: "Markers of stance: frankly, admittedly / 태도 표지", p: "Intonation of markers / 발음: 담화 표지 억양",
    s: "Hold the floor / 말하기: 발언권 유지", v2: "Written discourse markers / 문어 담화 표지", gp: "Signposting in talks / 발표 구성 표지",
    r: "An opinion blog / 읽기: 의견 블로그", l: "A natural conversation / 듣기: 자연스러운 대화", w: "A well-signposted essay / 쓰기: 구조가 명확한 글",
    g2: "Changing topic and digressing / 화제 전환" }),
  u("Critical reading / 비판적 읽기", "필자의 의도와 논리를 분석합니다.", {
    v1: "Argument vocabulary / 논증 어휘", g1: "Stance and evaluation language / 평가 언어", p: "Sarcastic vs sincere tone / 발음: 비꼼과 진심",
    s: "Critique an argument / 말하기: 논증 비평", v2: "Logical fallacies / 논리적 오류", gp: "Inferring meaning / 함축 추론",
    r: "Two opposing op-eds / 읽기: 상반된 칼럼", l: "A critical review / 듣기: 비평", w: "A critical response / 쓰기: 비판적 응답",
    g2: "Evaluating evidence / 근거 평가" }),
  u("Nominalisation / 명사화", "동사를 명사로 바꿔 격식 있는 문체를 만듭니다.", {
    v1: "Abstract nouns / 추상명사", g1: "Nominalisation / 명사화", p: "Stress shift: noun and verb / 발음: 명사·동사 강세 이동",
    s: "Present data formally / 말하기: 데이터 발표", v2: "Economics / 경제 어휘", gp: "Noun phrases with of / of 명사구",
    r: "An economic report / 읽기: 경제 보고서", l: "A business news brief / 듣기: 경제 뉴스", w: "Formalise a text / 쓰기: 격식 문체로 바꾸기",
    g2: "When not to nominalise / 명사화의 남용" }),
  u("Ellipsis and substitution / 생략과 대용", "반복을 피하는 생략과 대용 표현을 씁니다.", {
    v1: "Conversation fillers / 대화 연결 표현", g1: "Substitution: so, not, one / 대용어", p: "Reduced forms in speech / 발음: 축약된 구어",
    s: "Reply naturally / 말하기: 자연스러운 응답", v2: "Reactions / 반응 표현", gp: "Ellipsis after auxiliaries / 조동사 뒤 생략",
    r: "A play script / 읽기: 희곡 대본", l: "Quick exchanges / 듣기: 짧은 대화들", w: "Edit for conciseness / 쓰기: 간결하게 다듬기",
    g2: "Ellipsis in writing / 글에서의 생략" }),
  u("Advanced relative structures / 고급 관계 구문", "whereby, in which, of whom 등을 씁니다.", {
    v1: "Systems and processes / 체계와 과정", g1: "Preposition + which/whom / 전치사 + 관계대명사", p: "Non-defining clause pauses / 발음: 계속적 용법 쉼",
    s: "Explain a system / 말하기: 제도 설명", v2: "Governance / 행정 어휘", gp: "Non-defining clauses / 계속적 용법",
    r: "How elections work / 읽기: 선거 제도", l: "A policy briefing / 듣기: 정책 브리핑", w: "An explanatory article / 쓰기: 설명문",
    g2: "whereby, whereupon, wherein / whereby 등" }),
  u("Presentations / 프레젠테이션", "구조적이고 설득력 있는 발표를 합니다.", {
    v1: "Presentation phrases / 발표 표현", g1: "Signalling structure / 구조 신호 표현", p: "Chunking and pausing / 발음: 의미 단위 끊기",
    s: "Give a short talk / 말하기: 짧은 발표", v2: "Describing data / 데이터 묘사", gp: "Describing trends / 추세 표현",
    r: "Slides that work / 읽기: 좋은 슬라이드", l: "A TED-style talk / 듣기: 강연", w: "A talk script / 쓰기: 발표 원고",
    g2: "Handling questions / 질의응답 표현" }),
  u("Formal structures / 격식 구문", "가정법 현재와 격식 구문을 씁니다.", {
    v1: "Legal and official language / 법·공문 어휘", g1: "The subjunctive: I suggest that he be / 가정법 현재", p: "Formal pacing / 발음: 격식체 속도",
    s: "Make formal recommendations / 말하기: 공식 권고", v2: "Policy vocabulary / 정책 어휘", gp: "Formal conditionals: should you / 격식 조건문",
    r: "Terms and conditions / 읽기: 약관", l: "A board meeting / 듣기: 이사회", w: "A policy proposal / 쓰기: 정책 제안서",
    g2: "were to and if it were not for / were to 가정" }),
  u("Interviews and meetings / 면접과 회의", "격식 있는 대화에서 자신을 표현합니다.", {
    v1: "Interview language / 면접 표현", g1: "Talking about achievements / 성과 서술 구문", p: "Confident intonation / 발음: 자신감 있는 억양",
    s: "A job interview / 말하기: 모의 면접", v2: "Leadership / 리더십 어휘", gp: "Diplomatic disagreement / 외교적 반대",
    r: "A leadership profile / 읽기: 리더 프로필", l: "A strategy meeting / 듣기: 전략 회의", w: "A cover letter / 쓰기: 자기소개서",
    g2: "Asking for clarification / 명확화 요청" }),
];

const C2: UnitSpec[] = [
  u("Register and tone / 문체와 어조", "상황에 맞게 문체를 정밀하게 조절합니다.", {
    v1: "Register markers / 문체 표지어", g1: "Shifting register / 문체 전환", p: "Tone of voice / 발음: 목소리 어조",
    s: "One message, three audiences / 말하기: 청중별 메시지", v2: "Euphemism / 완곡어법", gp: "Formality through grammar / 문법으로 격식 조절",
    r: "Same story, different papers / 읽기: 매체별 같은 기사", l: "Code-switching / 듣기: 상황별 말투", w: "Rewrite for an audience / 쓰기: 독자에 맞게 고쳐 쓰기",
    g2: "Tone in emails / 이메일 어조" }),
  u("Subtle modality / 미묘한 양태 표현", "확신의 정도를 섬세하게 표현합니다.", {
    v1: "Certainty vocabulary / 확신 어휘", g1: "Modal nuance: may well, could conceivably / 미묘한 조동사", p: "Modal stress / 발음: 조동사 강세",
    s: "Weigh possibilities / 말하기: 가능성 따지기", v2: "Risk and probability / 위험과 확률", gp: "bound to, liable to, apt to / bound to 등",
    r: "A risk assessment / 읽기: 위험 평가서", l: "Expert predictions / 듣기: 전문가 예측", w: "A nuanced forecast / 쓰기: 섬세한 전망",
    g2: "Modal perfects for speculation / 조동사 완료형 추측" }),
  u("Literary language / 문학적 언어", "비유와 문체적 장치를 분석합니다.", {
    v1: "Literary terms / 문학 용어", g1: "Figurative language / 비유 표현", p: "Reading poetry aloud / 발음: 시 낭독",
    s: "Discuss a poem / 말하기: 시 토론", v2: "Descriptive imagery / 묘사 이미지", gp: "Archaic and literary structures / 고어·문어 구조",
    r: "A classic short story / 읽기: 고전 단편", l: "An audiobook extract / 듣기: 오디오북", w: "A literary analysis / 쓰기: 문학 분석",
    g2: "Free indirect speech / 자유 간접 화법" }),
  u("Precision in argument / 정밀한 논증", "논증의 허점을 찾고 반박합니다.", {
    v1: "Logic vocabulary / 논리 어휘", g1: "Qualifying claims / 주장 한정", p: "Precision in stress / 발음: 정밀한 강세",
    s: "Cross-examine an argument / 말하기: 논증 반대 신문", v2: "Philosophy / 철학 어휘", gp: "Counter-argument structures / 반론 구조",
    r: "A philosophical essay / 읽기: 철학 에세이", l: "An academic debate / 듣기: 학술 토론", w: "A refutation essay / 쓰기: 반박 에세이",
    g2: "Conditional reasoning / 조건 추론" }),
  u("Humour and irony / 유머와 아이러니", "함축적 의미와 반어를 이해합니다.", {
    v1: "Humour vocabulary / 유머 어휘", g1: "Understatement and overstatement / 절제와 과장", p: "Ironic intonation / 발음: 반어 억양",
    s: "Tell a funny story / 말하기: 웃긴 이야기", v2: "Wordplay / 말장난", gp: "Implicature / 함축",
    r: "A satirical article / 읽기: 풍자 기사", l: "Stand-up comedy / 듣기: 스탠드업 코미디", w: "A humorous column / 쓰기: 유머 칼럼",
    g2: "British vs American humour / 영국·미국식 유머" }),
  u("Specialist vocabulary / 전문 어휘", "분야별 전문 어휘를 정확히 씁니다.", {
    v1: "Medical English / 의학 영어", g1: "Compound nouns / 복합 명사", p: "Technical term stress / 발음: 전문 용어 강세",
    s: "Explain to a non-expert / 말하기: 비전문가에게 설명", v2: "Legal and financial English / 법·금융 영어", gp: "Latin and Greek roots / 라틴·그리스 어근",
    r: "A technical white paper / 읽기: 기술 백서", l: "An expert interview / 듣기: 전문가 인터뷰", w: "A plain-English summary / 쓰기: 쉬운 영어 요약",
    g2: "Acronyms and abbreviations / 약어" }),
  u("Spoken fluency / 구어 유창성", "즉흥 발표와 토론을 연습합니다.", {
    v1: "Fillers and hesitation / 망설임 표현", g1: "Spoken grammar: heads and tails / 구어 문법", p: "Connected speech / 발음: 연결 발화",
    s: "Impromptu talk / 말하기: 즉흥 발표", v2: "Vague language / 모호한 표현", gp: "Tags and follow-ups / 꼬리 표현",
    r: "A conversation transcript / 읽기: 대화 전사본", l: "Fast native speech / 듣기: 빠른 원어민 발화", w: "Write as you speak / 쓰기: 구어체 글",
    g2: "Turn-taking / 발언 순서" }),
  u("Editing and style / 교정과 문체", "자신의 글을 원어민 수준으로 다듬습니다.", {
    v1: "Style vocabulary / 문체 어휘", g1: "Sentence variety / 문장 다양성", p: "Reading drafts aloud / 발음: 초안 소리 내어 읽기",
    s: "Give feedback on writing / 말하기: 글 피드백", v2: "Redundancy / 중복 표현", gp: "Parallelism / 병렬 구조",
    r: "A style guide / 읽기: 스타일 가이드", l: "An editor's advice / 듣기: 편집자 조언", w: "Edit an essay / 쓰기: 에세이 교정",
    g2: "Punctuation for effect / 효과적인 구두점" }),
  u("Cultural references / 문화적 맥락", "문화적 배경 지식이 필요한 표현을 이해합니다.", {
    v1: "Allusions / 인유 표현", g1: "Cultural set phrases / 문화적 관용 표현", p: "Regional accents / 발음: 지역 억양",
    s: "Explain Korean culture / 말하기: 한국 문화 설명", v2: "Literature and history references / 문학·역사 인용", gp: "Shakespearean expressions / 셰익스피어 표현",
    r: "A cultural essay / 읽기: 문화 에세이", l: "Accents of English / 듣기: 다양한 영어 억양", w: "A cultural comparison / 쓰기: 문화 비교",
    g2: "Biblical and mythological expressions / 성서·신화 표현" }),
  u("Rhetoric in speeches / 연설의 수사학", "명연설의 구조와 장치를 분석합니다.", {
    v1: "Speech vocabulary / 연설 어휘", g1: "Anaphora and antithesis / 반복과 대조", p: "Speech delivery / 발음: 연설 전달",
    s: "Deliver a speech / 말하기: 연설하기", v2: "Political language / 정치 언어", gp: "Parallel structure in speeches / 연설의 병렬 구조",
    r: "A famous speech / 읽기: 유명 연설문", l: "A graduation address / 듣기: 졸업 축사", w: "A commencement speech / 쓰기: 축사",
    g2: "Rhetorical questions and tricolon / 수사 의문과 삼단 구성" }),
  u("Word formation / 단어 형성", "접사와 합성으로 어휘를 확장합니다.", {
    v1: "Prefixes / 접두사", g1: "Suffixes and word class / 접미사와 품사", p: "Stress in derived words / 발음: 파생어 강세",
    s: "Guess meanings / 말하기: 뜻 추측하기", v2: "Neologisms / 신조어", gp: "Conversion: noun to verb / 품사 전환",
    r: "How new words are born / 읽기: 신조어의 탄생", l: "A linguist explains / 듣기: 언어학자 설명", w: "Define new words / 쓰기: 신조어 정의",
    g2: "Blends and clipping / 혼성어와 절단어" }),
  u("Ambiguity and vagueness / 모호성", "모호한 문장을 알아보고 명확하게 고칩니다.", {
    v1: "Ambiguous words / 다의어", g1: "Structural ambiguity / 구조적 모호성", p: "Stress that changes meaning / 발음: 의미를 바꾸는 강세",
    s: "Clarify meaning / 말하기: 의미 명확화", v2: "Diplomatic vagueness / 외교적 모호성", gp: "Scope of negation / 부정의 범위",
    r: "Contract loopholes / 읽기: 계약의 허점", l: "Misunderstandings / 듣기: 오해 사례", w: "Rewrite for clarity / 쓰기: 명확하게 고쳐 쓰기",
    g2: "Pronoun reference / 대명사 지시" }),
  u("Fixed expressions and proverbs / 관용구와 속담", "속담과 고정 표현을 적절히 사용합니다.", {
    v1: "Proverbs / 속담", g1: "Fixed expressions in context / 고정 표현", p: "Proverb rhythm / 발음: 속담 리듬",
    s: "Use proverbs naturally / 말하기: 속담 활용", v2: "Similes / 직유 표현", gp: "Twisting idioms / 관용어 변형",
    r: "Proverbs across cultures / 읽기: 문화별 속담", l: "Wise sayings / 듣기: 격언", w: "An essay on a proverb / 쓰기: 속담 에세이",
    g2: "Korean vs English proverbs / 한국과 영어 속담" }),
  u("Translation pitfalls / 번역의 함정", "한국어식 영어를 자연스러운 영어로 바꿉니다.", {
    v1: "Konglish / 콩글리시", g1: "Subject and topic: 은/는 vs 이/가 / 주제와 주어", p: "Loanword pronunciation / 발음: 외래어 발음",
    s: "Interpret a conversation / 말하기: 통역 연습", v2: "False friends / 의미가 다른 외래어", gp: "Translating tense and aspect / 시제와 상 번역",
    r: "Translated literature / 읽기: 번역 문학", l: "An interpreter's day / 듣기: 통역사의 하루", w: "Translate a Korean text / 쓰기: 한국어 글 번역",
    g2: "Honorifics into English / 존댓말 영어로 옮기기" }),
  u("Research and synthesis / 조사와 종합", "여러 자료를 종합해 논지를 세웁니다.", {
    v1: "Synthesis language / 종합 표현", g1: "Combining sources / 자료 결합 구문", p: "Presenting research / 발음: 연구 발표",
    s: "Present a synthesis / 말하기: 종합 발표", v2: "Methodology / 연구 방법 어휘", gp: "Evaluative reporting verbs / 평가적 전달 동사",
    r: "Three sources, one topic / 읽기: 한 주제 세 자료", l: "A research symposium / 듣기: 학술 심포지엄", w: "A synthesis essay / 쓰기: 종합 에세이",
    g2: "Limitations and future research / 한계와 후속 연구" }),
  u("Mastery review / 총정리", "C2 수준의 종합 평가를 준비합니다.", {
    v1: "Advanced vocabulary review / 고급 어휘 복습", g1: "Grammar for effect / 효과를 위한 문법", p: "Natural delivery / 발음: 자연스러운 전달",
    s: "Extended discussion / 말하기: 심화 토론", v2: "Precision vocabulary / 정밀 어휘", gp: "Error spotting at C2 / C2 오류 찾기",
    r: "An advanced reading test / 읽기: 고급 독해", l: "An advanced listening test / 듣기: 고급 청해", w: "A C2 essay / 쓰기: C2 에세이",
    g2: "Mixed structures review / 복합 구문 복습" }),
];

const SPECS: Record<Exclude<CEFR, "A0">, UnitSpec[]> = { A1, A2, B1, B2, C1, C2 };

const SLOTS: { key: keyof UnitSpec; slot: string; kind: LessonKind }[] = [
  { key: "v1", slot: "l1", kind: "vocabulary" },
  { key: "g1", slot: "l2", kind: "grammar" },
  { key: "p", slot: "l3", kind: "pronunciation" },
  { key: "s", slot: "l4", kind: "speaking" },
  { key: "v2", slot: "l5", kind: "vocabulary" },
  { key: "gp", slot: "l6", kind: "grammar" },
  { key: "r", slot: "l7", kind: "reading" },
  { key: "l", slot: "l8", kind: "listening" },
  { key: "w", slot: "l9", kind: "writing" },
  { key: "g2", slot: "l10", kind: "grammar" },
];

function split(p: Pair): [string, string] {
  const i = p.indexOf(" / ");
  return [p.slice(0, i), p.slice(i + 3)];
}

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

export const blueprint: PlannedUnit[] = LEVELS.flatMap((level) =>
  SPECS[level].map((spec, i) => {
    const id = `${level.toLowerCase()}-u${i + 1}`;
    const [title, titleKo] = split(spec.title);
    const planned: PlannedLesson[] = [];
    for (const s of SLOTS) {
      const v = spec[s.key] as Pair | undefined;
      if (!v) continue;
      const [t, k] = split(v);
      planned.push({ id: `${id}-${s.slot}`, unitId: id, slot: s.slot, kind: s.kind, title: t, titleKo: k });
    }
    planned.push({ id: `${id}-exam`, unitId: id, slot: "exam", kind: "exam", title: `Unit ${i + 1} exam`, titleKo: `${i + 1}단원 시험` });
    return { id, level, index: i + 1, title, titleKo, objective: spec.objective, lessons: planned };
  }),
);

export const plannedById: Record<string, PlannedLesson> = Object.fromEntries(
  blueprint.flatMap((u) => u.lessons).map((l) => [l.id, l]),
);

export const PLANNED_TOTAL = blueprint.reduce((n, u) => n + u.lessons.length, 0);
