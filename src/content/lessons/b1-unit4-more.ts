import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u4";

const ABROAD =
  "Ten years in Berlin\nWhen Jiwoo Han moved to Berlin in 2015, she couldn't speak a word of German. \"I had only planned to stay for one year,\" she laughs. \"But I've lived here for ten years now, and I've never regretted it.\"\nThe first year was difficult. She lived in a tiny room, worked in a café and cried on the phone to her mother every Sunday. \"I made so many mistakes with the language. Once I asked a customer if he wanted a cup of 'kitchen' instead of 'cake'.\" Things changed when she joined a hiking club. \"That was the turning point. I made real friends, and my German improved quickly.\"\nSince then, Jiwoo has got a degree in design, has worked for two companies and has opened her own small studio. Last year she got married to Lukas, a teacher she met in the hiking club.\n\"Have I become German? Not yet,\" she says. \"I still eat kimchi every day, and I haven't learned to love cold sandwiches for dinner. But Berlin is home now. I've already decided to raise my children here, and they'll speak both languages.\"";

export const b1Unit4More: Lesson[] = [
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Talk about achievements", titleKo: "말하기: 성취 이야기",
    objective: "지금까지 이룬 일과 경험을 현재완료로 말하고, 구체적인 시점은 과거시제로 덧붙여 대화를 이어 갑니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-perfect"],
        target: "What's the best thing you've ever done?",
        feedback: fb("경험을 묻는 대표 질문: the best thing you've ever done.", "the best … you've ever …", "최상급 + 현재완료 + ever.", "It's the best book I've ever read.", "내가 읽어 본 최고의 책이야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-perfect"],
        target: "What are you most proud of?", promptKo: "자랑스러운 성취를 현재완료(I've …)로 말하세요.",
        requirements: [
          { pattern: "\\b(i've|i have|i haven't)\\b", label: "현재완료 (I've …)" },
          { pattern: "\\b(proud|achieve|achieved|managed|finally|won|passed|finished|learned|learnt)\\b", label: "성취 표현" },
        ],
        feedback: fb("I'm proud that I've … / I've managed to …", "I'm proud that I've learned to swim.", "manage to = (어렵게) 해내다.", "I've finally passed my driving test.", "드디어 운전면허 시험에 합격했어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:pp-vs-past"],
        target: "When did that happen? Tell me more.", promptKo: "그 일이 언제 어떻게 일어났는지 과거시제와 구체적인 시간 표현으로 말하세요.",
        requirements: [
          { pattern: "\\b(ago|last|in (19|20)\\d\\d|when i was|yesterday|in (january|february|march|april|may|june|july|august|september|october|november|december))\\b", label: "과거 시점 표현" },
          { pattern: "\\b(was|were|did|went|got|took|passed|started|decided|had|made|finished)\\b", label: "과거시제" },
        ],
        feedback: fb("구체적인 시점이 나오면 과거시제로 바꿉니다.", "I've passed it. I passed it last May.", "ago, last, in 2020 + 과거시제.", "I started two years ago, and I passed in June.", "2년 전에 시작해서 6월에 합격했어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:for-since-already-yet"],
        target: "How long have you been learning English?", promptKo: "영어를 얼마나 오래 공부했는지 for 또는 since로 답하세요.",
        requirements: [
          { pattern: "\\b(for|since)\\b", label: "for / since" },
          { pattern: "\\b(i've|i have)\\b", label: "현재완료" },
        ],
        feedback: fb("How long …? → I've … for / since …", "I've studied English since I was ten.", "for + 기간, since + 시점.", "I've been learning it for five years.", "5년째 배우고 있어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:for-since-already-yet"],
        target: "Is there anything you haven't done yet but want to do?", promptKo: "아직 하지 못했지만 하고 싶은 일을 haven't … yet으로 말하세요.",
        requirements: [
          { pattern: "\\b(haven't|have not|never)\\b", label: "haven't / never" },
          { pattern: "\\b(yet|one day|someday|want to|hope to|would like to|i'd like to)\\b", label: "yet / 바람 표현" },
        ],
        feedback: fb("I haven't … yet, but I want to …", "I haven't been to Iceland yet, but I really want to go.", "yet은 문장 끝.", "I haven't learned to drive yet.", "아직 운전을 못 배웠어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:for-since-already-yet"],
        audio: "I've already run two marathons, but I haven't won a medal yet.",
        answers: ["I've already run two marathons, but I haven't won a medal yet", "I've already run two marathons but I haven't won a medal yet", "I have already run two marathons, but I have not won a medal yet"],
        feedback: fb("already(이미)와 yet(아직)을 대조합니다.", "I've already … but I haven't … yet.", "run - ran - run.", "I've already eaten, but I haven't had dessert yet.", "밥은 먹었는데 디저트는 아직이야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Milestones", titleKo: "인생의 이정표 어휘",
    objective: "인생의 큰 사건을 말하는 표현(promotion, get married, settle down, raise, memorable, turning point)을 익힙니다.",
    vocabIds: ["promotion", "get-married", "settle-down", "raise", "memorable", "turning-point"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:get-married"], prompt: "Choose the correct sentence.",
        options: [
          { text: "She married with a doctor.", why: "marry 뒤에 with를 쓰지 않습니다." },
          { text: "She got married to a doctor.", why: "정답." },
          { text: "She got married with a doctor.", why: "get married to + 사람." },
        ],
        answer: 1,
        feedback: fb("marry + 사람 / get married to + 사람.", "She married a doctor. / She got married to a doctor.", "with ✗.", "When did you get married?", "언제 결혼했어?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:promotion"], sentence: "After five years at the company, he finally got a ___.",
        answers: ["promotion", "raise", "pay rise"], traps: { promote: "got a 뒤에는 명사가 필요합니다.", promoted: "got a + 명사입니다. got promoted라면 a가 없어야 합니다." },
        feedback: fb("get a promotion = 승진하다.", "got a promotion", "= got promoted / was promoted.", "She was promoted to manager.", "그녀는 매니저로 승진했다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:raise"], sentence: "Prices have raised a lot this year.",
        answers: ["Prices have risen a lot this year", "Prices have gone up a lot this year", "Prices have increased a lot this year"],
        feedback: fb("목적어 없이 '오르다'는 rise (rise - rose - risen).", "Prices have risen.", "raise는 '올리다' (목적어 필요).", "The company raised prices.", "그 회사가 가격을 올렸다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:settle-down"], sentence: "After travelling for years, they decided to settle ___ in a small town.",
        answers: ["down"], traps: { up: "정착하다 = settle down.", in: "settle in은 '새 환경에 적응하다'라는 다른 뜻입니다." },
        feedback: fb("settle down = 정착하다, 자리를 잡다.", "settle down in …", "settle in = 적응하다.", "Have you settled in to your new job?", "새 직장에 적응했어?"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:turning-point"], prompt: "'Getting that scholarship was a turning point.' What does it mean?",
        options: [
          { text: "It was a small, unimportant event.", why: "turning point는 방향이 바뀌는 중요한 순간입니다. 사소한 일이라는 뜻과 반대입니다." },
          { text: "It changed the direction of the speaker's life.", why: "정답." },
          { text: "The speaker turned around and went home.", why: "문자 그대로의 뜻이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("turning point = 상황이 크게 바뀌는 순간.", "a turning point in my life", "강세: TURNing point.", "That trip was a turning point for me.", "그 여행이 나에게 전환점이었어."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:memorable"], ko: "그건 내 인생에서 가장 기억에 남는 날이었다.",
        words: ["It", "was", "the", "most", "memorable", "day", "of", "my", "life"], answers: ["It was the most memorable day of my life"],
        feedback: fb("the most memorable + 명사 + of my life.", "the most memorable day of my life", "강세: MEMorable.", "It was an unforgettable night.", "잊을 수 없는 밤이었다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:raise"], source: "그녀는 혼자서 세 아이를 키웠다.",
        answers: ["She raised three children on her own", "She raised three children alone", "She raised three children by herself", "She brought up three children on her own", "She brought up three children alone", "She brought up three children by herself", "She raised three kids on her own", "She raised three kids by herself"],
        feedback: fb("raise / bring up children = 아이를 키우다.", "raised three children on her own", "on her own = by herself = alone.", "I was raised by my grandparents.", "나는 조부모님 손에 자랐다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "for, since, already, yet", titleKo: "for·since·already·yet",
    objective: "현재완료와 함께 for(기간), since(시점), already / just(긍정), yet(부정·의문)을 정확한 위치에 씁니다.",
    grammarTopicId: "for-since-already-yet",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:for-since-already-yet"], sentence: "I've lived in this apartment ___ 2020.",
        answers: ["since"], traps: { for: "2020은 시작 시점이므로 since.", from: "현재완료와 시작 시점은 since." },
        feedback: fb("시작 시점 = since.", "since 2020", "기간이라면 for five years.", "She's been here since Monday.", "그녀는 월요일부터 여기 있었다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:for-since-already-yet"], sentence: "We've known each other ___ more than twenty years.",
        answers: ["for"], traps: { since: "more than twenty years는 기간이므로 for.", during: "현재완료와 기간은 for." },
        feedback: fb("기간 = for.", "for more than twenty years", "for ages = 아주 오랫동안.", "I haven't seen him for ages.", "그를 못 본 지 아주 오래됐어."),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:for-since-already-yet"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I haven't finished yet my homework.", why: "yet은 문장 끝에 옵니다." },
          { text: "I haven't finished my homework yet.", why: "정답." },
          { text: "I haven't yet finished my homework yet.", why: "yet을 두 번 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("yet = 부정문·의문문, 문장 끝.", "I haven't finished my homework yet.", "Have you finished yet?", "Has the bus come yet?", "버스 벌써 왔어?"),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:for-since-already-yet"], sentence: "I live in Busan for three years.",
        answers: ["I've lived in Busan for three years", "I have lived in Busan for three years", "I've been living in Busan for three years", "I have been living in Busan for three years"],
        feedback: fb("과거부터 지금까지 계속 = 현재완료 + for.", "I've lived here for three years.", "한국어 '3년째 살고 있다'에 속지 마세요.", "I've worked here for a year.", "여기서 1년째 일하고 있어."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:for-since-already-yet"], prompt: "'Do you want to see the new Marvel movie?' 'No thanks, I've ___ seen it.'",
        options: [
          { text: "yet", why: "yet은 긍정문에 쓰지 않습니다." },
          { text: "already", why: "정답. 이미 봤다." },
          { text: "since", why: "since는 시작 시점입니다." },
        ],
        answer: 1,
        feedback: fb("긍정문 '이미' = already (have와 p.p. 사이).", "I've already seen it.", "yet은 부정·의문.", "I've already paid.", "이미 계산했어."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:for-since-already-yet"], instruction: "Rewrite with 'for'. (It is now 2026.)", source: "I've worked here since 2021.",
        answers: ["I've worked here for five years", "I have worked here for five years", "I've worked here for 5 years"],
        feedback: fb("2021 → 2026 = 5년.", "for five years", "since + 시점 ↔ for + 기간.", "since 2024 → for two years", "2024년부터 → 2년 동안"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:for-since-already-yet"], source: "그녀는 방금 나갔어. 너 아직 그녀랑 얘기 안 했어?",
        answers: ["She's just left. Haven't you talked to her yet?", "She has just left. Haven't you talked to her yet?", "She's just gone out. Haven't you talked to her yet?", "She's just left. Haven't you spoken to her yet?", "She just left. Haven't you talked to her yet?", "She's just left. Have you not talked to her yet?"],
        feedback: fb("just(방금) + 현재완료 / yet은 의문문 끝.", "She's just left. Haven't you … yet?", "just는 have와 p.p. 사이.", "He's just called.", "그가 방금 전화했어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: living abroad", titleKo: "읽기: 해외 생활",
    objective: "베를린에서 10년을 산 사람의 인터뷰 기사를 읽고, 현재완료와 과거시제로 표현된 경험과 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:for-since-already-yet"], passage: ABROAD, question: "How long has Jiwoo lived in Berlin?",
        options: [
          { text: "One year", why: "처음 계획이 1년이었습니다." },
          { text: "Ten years", why: "정답: 'I've lived here for ten years now.'" },
          { text: "Since last year", why: "Last year는 결혼한 때입니다. 베를린 생활은 for ten years라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("현재완료 + for = 지금까지의 기간.", "I've lived here for ten years.", "planned to stay for one year와 구별.", "I've been here for a decade.", "여기 온 지 10년 됐다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: ABROAD, question: "Why did Jiwoo cry every Sunday in her first year?",
        options: [
          { text: "Her life was difficult and she missed home.", why: "정답. 작은 방, 카페 일, 엄마와의 통화가 힘든 첫해를 보여 줍니다." },
          { text: "She hated her job.", why: "그렇게 말하지 않았습니다." },
          { text: "She lost her phone.", why: "cried on the phone은 전화하며 울었다는 뜻입니다. 휴대폰을 잃어버린 것이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("구체적인 묘사에서 감정을 추론합니다.", "The first year was difficult.", "추론 문제는 근거 문장을 찾으세요.", "I missed my family a lot.", "가족이 많이 보고 싶었다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:turning-point"], passage: ABROAD, question: "What was the turning point for Jiwoo?",
        options: [
          { text: "Getting married", why: "결혼은 나중의 일입니다." },
          { text: "Joining a hiking club", why: "정답: 'Things changed when she joined a hiking club. That was the turning point.'" },
          { text: "Opening her studio", why: "스튜디오는 나중에 열었습니다. That was the turning point는 하이킹 클럽에 든 일을 가리킵니다." },
        ],
        answer: 1,
        feedback: fb("That was the turning point = 그때가 전환점이었다.", "Things changed when …", "turning point 앞 문장이 답입니다.", "Everything changed when I met her.", "그녀를 만났을 때 모든 것이 바뀌었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:pp-vs-past"], passage: ABROAD, question: "Which sentence about Jiwoo is TRUE?",
        options: [
          { text: "She has opened her own studio.", why: "정답: '… has opened her own small studio.'" },
          { text: "She has never worked for a company.", why: "두 회사에서 일했습니다." },
          { text: "She got married ten years ago.", why: "10년은 베를린에 산 기간입니다. 결혼은 Last year, 작년입니다." },
        ],
        answer: 0,
        feedback: fb("Since then + 현재완료로 지금까지의 성취를 나열합니다.", "Since then, she has got a degree, has worked …, has opened …", "Last year + 과거시제(got married).", "Since then, I've changed jobs twice.", "그 이후로 나는 이직을 두 번 했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:for-since-already-yet"], passage: ABROAD, question: "What has Jiwoo already decided?",
        options: [
          { text: "To move back to Korea", why: "Berlin is home now라고 했습니다. 아이들도 베를린에서(here) 키우기로 했습니다." },
          { text: "To raise her children in Berlin", why: "정답: 'I've already decided to raise my children here.'" },
          { text: "To stop eating kimchi", why: "아직도 매일 먹습니다." },
        ],
        answer: 1,
        feedback: fb("already + 현재완료 = 이미 ~했다.", "I've already decided to …", "raise children = 아이를 키우다.", "We've already decided where to live.", "우리는 이미 어디 살지 정했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:for-since-already-yet"], source: "I haven't learned to love cold sandwiches for dinner yet.",
        answers: ["나는 아직 저녁으로 차가운 샌드위치를 좋아하게 되지 않았다", "아직 저녁으로 차가운 샌드위치 먹는 걸 좋아하게 되지는 않았어", "나는 아직도 저녁 식사로 차가운 샌드위치를 좋아하지 못한다", "저녁으로 차가운 샌드위치를 먹는 것을 아직 좋아하게 되지 않았다", "아직 저녁으로 찬 샌드위치를 좋아하게 되지 못했다"],
        feedback: fb("haven't … yet = 아직 ~하지 않았다.", "I haven't learned to … yet.", "learn to love = 좋아하게 되다.", "I haven't got used to it yet.", "아직 거기에 익숙해지지 않았어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: a podcast interview", titleKo: "듣기: 팟캐스트 인터뷰",
    objective: "세계 여행을 한 사람의 팟캐스트 인터뷰를 듣고 경험, 기간, 아직 하지 못한 일을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:present-perfect"],
        audio: "So, how many countries have you visited so far?",
        answers: ["So, how many countries have you visited so far?", "So how many countries have you visited so far?", "So, how many countries have you visited so far"],
        feedback: fb("so far = 지금까지 (현재완료와 함께).", "How many … have you visited so far?", "so far ≈ until now.", "So far, so good.", "지금까지는 좋아."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:for-since-already-yet"],
        audio: "I've been to forty-two countries, and I've been on the road for three years.", options: ["The guest has travelled for three years.", "The guest has visited three countries.", "The guest stopped travelling three years ago."], answers: ["The guest has travelled for three years."],
        feedback: fb("be on the road = 여행 중이다 / 이동 중이다.", "for three years", "숫자 두 개를 구별하세요.", "I've been on the road since May.", "5월부터 여행 중이야."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:pp-vs-past"],
        audio: "The scariest moment was in Peru. I got lost in the mountains for a whole night.", options: ["It happened in Peru.", "It happened in Japan.", "It hasn't happened yet."], answers: ["It happened in Peru."],
        feedback: fb("구체적인 과거 사건 = 과거시제(was, got lost).", "I got lost in the mountains.", "get lost = 길을 잃다.", "We got lost in Tokyo.", "도쿄에서 길을 잃었어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:for-since-already-yet"],
        audio: "I haven't been to Antarctica yet, but it's next on my list.",
        answers: ["I haven't been to Antarctica yet, but it's next on my list", "I haven't been to Antarctica yet but it's next on my list", "I have not been to Antarctica yet, but it is next on my list"],
        feedback: fb("haven't … yet + next on my list.", "I haven't been to … yet.", "have been to = 가 본 적이 있다.", "Iceland is next on my list.", "다음은 아이슬란드야."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:settle-down"],
        audio: "People always ask me when I'll settle down. Honestly, I'm not ready yet.", options: ["The guest wants to stop travelling soon.", "The guest isn't ready to stop travelling.", "The guest has already settled down."], answers: ["The guest isn't ready to stop travelling."],
        feedback: fb("settle down = 한곳에 정착하다.", "I'm not ready yet.", "yet은 부정문 끝.", "I'm not ready to settle down.", "아직 정착할 준비가 안 됐어."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-perfect"],
        target: "Imagine you're the podcast guest. Tell us about one place you've been to and one place you haven't been to yet.", promptKo: "가 본 곳(I've been to …)과 아직 못 가 본 곳(I haven't been to … yet)을 하나씩 말하고, 가 본 곳은 언제 갔는지 과거시제로 덧붙이세요.",
        requirements: [
          { pattern: "\\b(i've been to|i have been to|i've visited|i have visited)\\b", label: "I've been to …" },
          { pattern: "\\b(haven't|have not)\\b[^.!?]*\\byet\\b", label: "haven't … yet" },
          { pattern: "\\b(went|was|visited|ago|last|in (19|20)\\d\\d)\\b", label: "과거시제 / 시점" },
        ],
        feedback: fb("경험(현재완료) → 구체적 시점(과거시제) → 아직 못 한 일(haven't … yet).", "I've been to Japan. I went there in 2023. I haven't been to Spain yet.", "시점이 나오면 과거시제.", "I've visited Paris. I went last summer.", "파리에 가 봤어. 작년 여름에 갔어."),
      },
    ],
  },
];
