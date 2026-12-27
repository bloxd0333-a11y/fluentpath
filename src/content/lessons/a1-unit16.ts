import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u16";

const POSTER =
  "HAN RIVER SPRING FESTIVAL\nSaturday 12 & Sunday 13 April, 11 a.m. – 9 p.m., Yeouido Park\n• Live music on the main stage every evening from 6 p.m.\n• Food trucks from 12 countries\n• Bike rental: ₩3,000 an hour\n• Fireworks on Saturday at 8:30 p.m.!\nEntry is free, but concert seats are limited — book tickets online.\nHow to get there: Yeouinaru Station (subway Line 5), exit 2, then 5 minutes on foot. There is no parking, so please don't come by car.";

export const a1Unit16: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Free-time plans", titleKo: "여가 계획",
    objective: "plan, free, festival, ticket, together, join 같은 계획 관련 단어를 익히고 약속을 잡을 때 쓰는 짝을 함께 외웁니다.",
    vocabIds: ["plan", "free", "festival", "ticket", "together", "join"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:free"], prompt: "How do you ask if someone has time on Friday?",
        options: [
          { text: "Are you free on Friday?", why: "정답." },
          { text: "Are you empty on Friday?", why: "empty는 '비어 있는(물건·장소)'입니다." },
          { text: "Do you have the time on Friday?", why: "Do you have the time?은 '지금 몇 시예요?'라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("시간이 있는지 묻기: Are you free …?", "Are you free on …?", "the time과 time의 차이에 주의.", "I'm free after five.", "5시 이후엔 시간 있어."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:join"], sentence: "We're going to the cinema. Do you want to ___ us?",
        answers: ["join"], traps: { "join with": "join 뒤에 with를 쓰지 않습니다.", meet: "함께하자는 뜻은 join." },
        feedback: fb("join + 사람 = ~와 함께하다.", "join us", "Can I join you? = 나도 껴도 돼?", "Would you like to join us?", "같이 하실래요?"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:plan"], sentence: "Do you have any plan this weekend?",
        answers: ["Do you have any plans this weekend", "Do you have any plans for this weekend", "Do you have any plans for the weekend"],
        feedback: fb("'계획(약속) 있어?'는 보통 복수 plans.", "Do you have any plans?", "any 뒤 셀 수 있는 명사는 복수.", "I don't have any plans tonight.", "오늘 밤엔 아무 계획 없어."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:ticket"], prompt: "A ticket to go and come back is a…",
        options: [
          { text: "single ticket", why: "single은 편도입니다." },
          { text: "return ticket", why: "정답. 미국은 round-trip ticket." },
          { text: "double ticket", why: "이런 표현은 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("왕복 = return(영) / round-trip(미), 편도 = single / one-way.", "a return ticket", "여행 계획 때 꼭 필요한 표현입니다.", "A one-way ticket to Busan, please.", "부산 편도 한 장 주세요."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:festival"], sentence: "There's a big food ___ in the park this weekend.",
        answers: ["festival"], traps: { party: "공원에서 열리는 큰 행사는 festival." },
        feedback: fb("food / music / film festival.", "a food festival", "강세는 FES-ti-val.", "The film festival is in October.", "영화제는 10월에 열린다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:together"], ko: "토요일에 같이 공부하자.",
        words: ["Let's", "study", "together", "on", "Saturday"], answers: ["Let's study together on Saturday", "On Saturday let's study together"],
        feedback: fb("together는 동사 뒤, 시간 표현은 끝.", "Let's study together.", "Let's 뒤 원형.", "Let's cook together tonight.", "오늘 밤 같이 요리하자."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ticket"], source: "온라인으로 표를 두 장 예매했어.",
        answers: ["I booked two tickets online", "I bought two tickets online", "I reserved two tickets online"],
        feedback: fb("표를 예매하다 = book tickets. 과거 booked.", "booked two tickets online", "online은 부사라 전치사 없이.", "I booked a table for four.", "네 명 자리를 예약했어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "want to and would like to", titleKo: "want to와 would like to",
    objective: "하고 싶은 일을 want to / would like to + 동사원형으로 말하고, Would you like to …?로 초대하고 대답합니다.",
    grammarTopicId: "want-would-like",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:want-would-like"], sentence: "I want go to the beach this weekend.",
        answers: ["I want to go to the beach this weekend"],
        feedback: fb("want 뒤에는 to + 동사원형.", "want to go", "to를 빠뜨리는 실수가 가장 흔합니다.", "I want to sleep.", "자고 싶어."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:want-would-like"], sentence: "My sister ___ (want) to be a vet.",
        answers: ["wants"], traps: { want: "My sister는 3인칭 단수 → wants." },
        feedback: fb("want도 일반동사 → 3인칭 단수 wants.", "She wants to …", "would like는 -s 없음.", "He wants to travel.", "그는 여행하고 싶어 한다."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:want-would-like"], prompt: "At a hotel reception, which is the most polite?",
        options: [
          { text: "I want a room.", why: "직접적이라 다소 무뚝뚝하게 들립니다." },
          { text: "I'd like a room for two nights, please.", why: "정답." },
          { text: "Give me a room.", why: "명령문이라 무례하게 들립니다." },
        ],
        answer: 1,
        feedback: fb("가게·호텔·식당에서는 I'd like ….", "I'd like …, please.", "please를 함께 쓰면 더 정중합니다.", "I'd like to check in, please.", "체크인하고 싶어요."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:want-would-like"], prompt: "\"Would you like to come to my party?\" — Accept politely:",
        options: [
          { text: "Yes, I would like.", why: "would like 뒤를 비워 두지 않습니다." },
          { text: "I'd love to!", why: "정답." },
          { text: "Yes, I like.", why: "like 뒤 목적어가 없어 어색합니다." },
        ],
        answer: 1,
        feedback: fb("초대 수락: I'd love to! / Sure, sounds great!", "I'd love to!", "거절: I'd love to, but I can't.", "Would you like to join us? — I'd love to.", "같이 할래? — 좋지."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:want-would-like"], instruction: "would like를 사용해 더 정중하게 바꾸세요.",
        source: "I want to ask a question.", answers: ["I'd like to ask a question", "I would like to ask a question"],
        feedback: fb("want to → would like to ('d like to).", "I'd like to ask …", "수업·회의에서 질문할 때 좋은 표현.", "I'd like to say something.", "한마디 하고 싶어요."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:want-would-like"], ko: "이번 토요일에 우리랑 영화 보러 갈래요?",
        words: ["Would", "you", "like", "to", "see", "a", "film", "with", "us", "this", "Saturday"], answers: ["Would you like to see a film with us this Saturday"],
        feedback: fb("초대: Would you like to + 동사원형 …?", "Would you like to …?", "this Saturday 앞에는 전치사 없음.", "Would you like to have coffee?", "커피 마실래요?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:want-would-like"], source: "가고 싶은데 일요일엔 바빠.",
        answers: ["I'd love to go, but I'm busy on Sunday", "I want to go, but I'm busy on Sunday", "I'd like to go, but I'm busy on Sunday", "I would like to go, but I'm busy on Sunday", "I'd love to, but I'm busy on Sunday", "I want to go but I'm busy on Sunday", "I'd like to go but I'm busy on Sunday"],
        feedback: fb("부드러운 거절: I'd love to (go), but + 이유.", "I'd love to, but …", "이유를 덧붙이는 것이 예의입니다.", "I'd love to, but I have work.", "그러고 싶은데 일이 있어."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: linking sounds", titleKo: "발음: 연음",
    objective: "자음 + 모음 연결, 모음 사이의 /w/·/j/ 연결, 같은 자음 합치기를 익혀 단어를 자연스럽게 이어 말하고 듣습니다.",
    pronunciationId: "linking",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:linking"], prompt: "How do native speakers usually say 'Let's eat out'?",
        options: [
          { text: "Let's / eat / out (three separate words)", why: "원어민은 단어 사이를 끊지 않고 잇습니다." },
          { text: "Let-seat-tout (one smooth chunk)", why: "정답. 자음이 다음 모음으로 넘어갑니다." },
        ],
        answer: 1,
        feedback: fb("자음 + 모음은 이어서: Let's eat out → [렛치잇아웃].", "Let's‿eat‿out", "끊어 말하면 부자연스럽게 들립니다.", "Come‿on‿in!", "들어와!"),
      },
      {
        id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:linking", "speaking"],
        target: "Let's go out at eight.",
        feedback: fb("go out은 /w/로 [고우와웃], out at eight은 [아웃앳에잇]으로 이어집니다.", "Let's go‿(w)out‿at‿eight", "모음과 모음 사이 /w/를 살짝 넣으세요.", "Let's go‿in.", "들어가자."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:linking", "listening"],
        audio: "What about an hour later?", answers: ["What about an hour later?", "What about an hour later"],
        feedback: fb("What about → [와러바웃], an hour → [어나워].", "What‿about‿an‿hour", "연음된 덩어리를 단어로 나눠 쓰세요.", "What about it?", "그건 어때?"),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:linking"], prompt: "In 'bus stop', what happens to the two /s/ sounds?",
        options: [
          { text: "They join into one slightly longer /s/.", why: "정답." },
          { text: "We add a vowel: bus-uh-stop.", why: "모음을 넣지 않습니다." },
          { text: "We stop between them.", why: "멈추지 않고 이어 말합니다." },
        ],
        answer: 0,
        feedback: fb("같은 자음이 만나면 한 번만, 약간 길게.", "bus‿stop = [버스탑]", "want to, next time도 같은 원리.", "next‿time", "다음 번"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:linking", "speaking"],
        target: "Why don't we take a taxi?",
        feedback: fb("take a taxi → [테이커택시]. don't we에서 t는 거의 사라집니다.", "Why don't‿we take‿a TAX-i?", "TAX에 강세.", "Let's take‿a bus.", "버스 타자."),
      },
      {
        id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:linking", "listening"],
        audio: "I'd like to pick it up at six.", options: ["I'd like to pick it up at six.", "I like to pick up at six.", "I'd like a pick-up at sixty."], answers: ["I'd like to pick it up at six."],
        feedback: fb("pick it up → [피키럽]: t가 [ㄹ]처럼 바뀌며 이어집니다.", "pick‿it‿up", "연음 때문에 짧은 단어(it)를 놓치기 쉽습니다.", "Can you pick me up?", "나 데리러 와 줄래?"),
      },
      {
        id: `${U}-l3-e7`, type: "speak", mode: "repeat", tags: ["pron:linking", "speaking"],
        target: "See you at the bus stop in an hour.",
        feedback: fb("see you at → [씨유앳], in an hour → [이너나워].", "See‿you‿at the BUS‿stop in‿an‿HOUR.", "기능어는 약하게, 내용어에 강세.", "See‿you‿at‿eight!", "8시에 봐!"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: plan a day out", titleKo: "말하기: 나들이 계획",
    objective: "친구와 주말 나들이를 계획하며 제안하고, 동의·거절하고, 시간·장소·교통편을 정합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:suggestions"],
        target: "Why don't we go to the festival on Saturday?",
        feedback: fb("Why don't we는 [와이돈위]로 이어지고, FES-ti-val과 SAT-ur-day에 강세.", "Why don't we go to the FES-ti-val …?", "제안이므로 부드럽게 끝을 내립니다.", "Why don't we eat out?", "외식하는 게 어때?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:suggestions"],
        target: "What should we do this weekend?", promptKo: "Let's / Why don't we / How about 중 하나로 주말 활동을 제안하세요.",
        requirements: [
          { pattern: "\\b(let's|let us|why don't we|how about|what about|shall we)\\b", label: "제안 표현" },
        ],
        feedback: fb("Let's + 원형 / How about + -ing.", "How about going to the park?", "제안 뒤에 시간이나 장소를 붙이면 더 좋습니다.", "Let's go hiking on Sunday.", "일요일에 등산 가자."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:suggestions"],
        target: "Let's meet at nine in the morning.", promptKo: "너무 이르다고 말하고, 다른 시간을 How about …?으로 제안하세요.",
        requirements: [
          { pattern: "\\b(too early|early|i'm not sure|hmm|sorry)\\b", label: "이유 / 망설임" },
          { pattern: "\\b(how about|what about|why don't we|let's)\\b", label: "다른 제안" },
        ],
        feedback: fb("부분 거절 + 새 제안: That's a bit early. How about eleven?", "That's too early. How about …?", "a bit을 붙이면 부드럽습니다.", "Nine is too early for me. What about ten?", "9시는 너무 일러. 10시는 어때?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:subway"],
        target: "How should we get there?", promptKo: "교통수단을 정하세요. by bus / by subway / on foot / take a taxi 등을 사용하세요.",
        requirements: [
          { pattern: "\\b(by (bus|subway|train|taxi|bike|car)|on foot|take (the|a) (bus|subway|train|taxi)|walk|ride (our|a) bikes?)\\b", label: "교통수단 표현" },
        ],
        feedback: fb("by + 교통수단(관사 없음), on foot, take the subway.", "Let's go by subway.", "by foot ✗ → on foot.", "Let's take the train.", "기차 타자."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:want-would-like"],
        target: "Would you like to come to my house for dinner on Friday?", promptKo: "초대를 정중하게 거절하고 이유와 다른 날짜를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(i'd love to|i would love to|sorry|thank you|thanks)\\b", label: "정중한 시작" },
          { pattern: "\\bbut\\b|\\bbecause\\b", label: "이유" },
          { pattern: "\\b(how about|what about|maybe|another|next|saturday|sunday|monday|tuesday|wednesday|thursday)\\b", label: "다른 날짜 제안" },
        ],
        feedback: fb("I'd love to, but … How about …?", "I'd love to, but I'm busy. How about Saturday?", "바로 No라고 하지 않는 것이 예의입니다.", "Thanks, but I can't. Maybe next week?", "고마운데 못 가. 다음 주는 어때?"),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:suggestions"],
        audio: "How about the zoo? Hmm, I'm not sure. It's going to rain. Let's go to the museum instead.", options: ["They decide to go to the zoo.", "They decide to go to the museum.", "They decide to stay home."], answers: ["They decide to go to the museum."],
        feedback: fb("I'm not sure(망설임) → Let's go to the museum instead(대안).", "Let's … instead", "instead = 대신에.", "Let's take the bus instead.", "대신 버스 타자."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Transport", titleKo: "교통수단",
    objective: "bus, subway, taxi, train, bike, on foot과 by/take 같은 교통 표현의 짝을 정확히 익힙니다.",
    vocabIds: ["bus", "subway", "taxi", "train", "bike", "on-foot"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:on-foot"], prompt: "Choose the correct phrase.",
        options: [
          { text: "I go to school by foot.", why: "걸어서는 on foot." },
          { text: "I go to school on foot.", why: "정답." },
          { text: "I go to school by the foot.", why: "걸어서는 on foot." },
        ],
        answer: 1,
        feedback: fb("교통수단은 by + 명사(관사 없음), 단 걸어서는 on foot.", "on foot / by bus", "I walk to school.도 자연스럽습니다.", "It's five minutes on foot.", "걸어서 5분이야."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:bus"], sentence: "I usually go to work ___ bus.",
        answers: ["by"], traps: { "by the": "by + 교통수단에는 관사를 쓰지 않습니다.", with: "교통수단은 by.", on: "on the bus(버스 안에)와 by bus(버스로)는 다릅니다." },
        feedback: fb("by + 교통수단 = ~로(관사 없음).", "by bus / by train / by car", "take the bus도 같은 뜻.", "She goes to work by subway.", "그녀는 지하철로 출근한다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:bike"], sentence: "My dad drives a bike to work.",
        answers: ["My dad rides a bike to work", "My dad rides his bike to work", "My dad goes to work by bike", "My dad cycles to work"],
        feedback: fb("자전거는 ride(타다).", "ride a bike", "자동차·버스 운전은 drive.", "I ride my bike on weekends.", "주말엔 자전거를 타."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:subway"], prompt: "In London, people call the subway…",
        options: [
          { text: "the Tube / the Underground", why: "정답." },
          { text: "the subway", why: "영국에서 subway는 '지하도'입니다." },
          { text: "the train road", why: "train road라는 말은 쓰지 않습니다. 런던 지하철은 the Tube 또는 the Underground입니다." },
        ],
        answer: 0,
        feedback: fb("미국 subway, 영국 underground(런던은 the Tube), 많은 도시는 metro.", "subway / underground / metro", "여행할 도시의 표현을 확인하세요.", "Let's take the Tube.", "지하철 타자(런던)."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:taxi"], sentence: "It's raining and it's late. Let's ___ a taxi.",
        answers: ["take", "get", "catch", "call"], traps: { ride: "택시는 take/get a taxi.", drive: "직접 운전하지 않습니다." },
        feedback: fb("택시를 타다 = take / get / catch a taxi.", "take a taxi", "부르다는 call a taxi.", "We got a taxi home.", "우리는 택시를 타고 집에 갔다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:train"], ko: "부산까지 기차로 얼마나 걸려?",
        words: ["How", "long", "does", "it", "take", "to", "Busan", "by", "train"], answers: ["How long does it take to Busan by train", "How long does it take by train to Busan"],
        feedback: fb("소요 시간 질문 + by train.", "How long does it take … by train?", "13단원의 How long을 다시 활용.", "How long does it take by bus?", "버스로 얼마나 걸려?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:subway"], source: "지하철 타고 가는 게 택시보다 빨라.",
        answers: ["Taking the subway is faster than taking a taxi", "The subway is faster than a taxi", "It's faster to take the subway than a taxi", "Going by subway is faster than going by taxi", "The subway is faster than taking a taxi", "Taking the subway is faster than a taxi"],
        feedback: fb("비교: A is faster than B. 동작을 주어로 하면 Taking ….", "The subway is faster than a taxi.", "비교급은 A2에서 자세히 배웁니다.", "The bus is cheaper than a taxi.", "버스가 택시보다 싸."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Let's… / Why don't we…?", titleKo: "제안하기",
    objective: "Let's, Why don't we, Shall we 뒤에는 동사원형, How about / What about 뒤에는 -ing나 명사를 쓰고, 제안에 알맞게 대답합니다.",
    grammarTopicId: "suggestions",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:suggestions"], sentence: "Let's going to the park.",
        answers: ["Let's go to the park"],
        feedback: fb("Let's 뒤에는 동사원형.", "Let's go …", "Let's to go ✗ / Let's going ✗", "Let's have a break.", "잠깐 쉬자."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:suggestions"], sentence: "How about ___ (have) a picnic?",
        answers: ["having"], traps: { have: "How about 뒤에는 -ing.", "to have": "How about 뒤에는 -ing." },
        feedback: fb("about은 전치사 → 뒤에 -ing나 명사.", "How about having …?", "What about도 같은 규칙.", "What about watching a film?", "영화 보는 건 어때?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:suggestions"], prompt: "\"Why don't we take the train?\" — What does it mean?",
        options: [
          { text: "The speaker asks why they never take the train.", why: "글자 그대로의 이유 질문이 아닙니다." },
          { text: "The speaker suggests taking the train.", why: "정답." },
          { text: "The speaker doesn't like trains.", why: "오히려 기차를 제안하고 있습니다." },
        ],
        answer: 1,
        feedback: fb("Why don't we …? = ~하는 게 어때?(제안)", "Why don't we …? = 제안", "Because로 대답하지 마세요.", "Why don't we ask the teacher?", "선생님께 여쭤보는 게 어때?"),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:suggestions"], prompt: "Choose the correct suggestion.",
        options: [
          { text: "Why don't we to meet at six?", why: "Why don't we 뒤에는 to 없이 동사원형 meet가 바로 옵니다." },
          { text: "Shall we meeting at six?", why: "Shall we 뒤에는 원형." },
          { text: "Shall we meet at six?", why: "정답." },
        ],
        answer: 2,
        feedback: fb("Shall we / Why don't we / Let's + 동사원형.", "Shall we meet …?", "about 뒤에만 -ing.", "Shall we dance?", "춤출까요?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:suggestions"], instruction: "How about을 사용해 같은 제안으로 바꾸세요.",
        source: "Let's go by bike.", answers: ["How about going by bike?", "How about going by bike"],
        feedback: fb("Let's + 원형 → How about + -ing.", "How about going …?", "go → going.", "Let's eat here. → How about eating here?", "여기서 먹자 → 여기서 먹는 거 어때?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:suggestions"], prompt: "\"Let's watch a horror film tonight.\" You don't like horror. Reply politely:",
        options: [
          { text: "No. Horror is stupid.", why: "너무 직설적이고 무례합니다." },
          { text: "Hmm, I'm not sure. How about a comedy?", why: "정답. 망설임 + 대안 제안." },
          { text: "Because I don't like it.", why: "제안에 Because로 시작하는 대답은 어색합니다." },
        ],
        answer: 1,
        feedback: fb("부드러운 거절: I'm not sure. / Maybe not. + How about …?", "I'm not sure. How about …?", "대안을 함께 제시하면 대화가 이어집니다.", "I'd rather not. What about a walk?", "별로야. 산책은 어때?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:suggestions"], source: "택시 타지 말자. 걸어가는 게 어때?",
        answers: ["Let's not take a taxi. How about walking?", "Let's not take a taxi. Why don't we walk?", "Let's not take a taxi. What about walking?", "Let's not get a taxi. How about walking?", "Let's not take a taxi. Why don't we go on foot?", "Let's not take a taxi. How about going on foot?"],
        feedback: fb("Let's not + 원형 / How about + -ing / Why don't we + 원형.", "Let's not … How about walking?", "제안 표현마다 뒤 형태를 확인하세요.", "Let's not stay up late.", "늦게까지 깨어 있지 말자."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a festival poster", titleKo: "읽기: 축제 포스터",
    objective: "축제 포스터를 읽고 날짜·시간·비용·교통 정보를 찾아 계획을 세울 수 있습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:festival"], passage: POSTER, question: "When are the fireworks?",
        options: [
          { text: "Sunday at 8:30 p.m.", why: "불꽃놀이는 토요일입니다." },
          { text: "Saturday at 8:30 p.m.", why: "정답." },
          { text: "Every evening at 6 p.m.", why: "6시는 라이브 음악 시작 시각입니다." },
        ],
        answer: 1,
        feedback: fb("Fireworks on Saturday at 8:30 p.m.", "on Saturday at 8:30", "요일 on, 시각 at.", "The show starts at 7 on Friday.", "공연은 금요일 7시에 시작한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:free"], passage: POSTER, question: "How much is it to enter the festival?",
        options: [
          { text: "₩3,000", why: "그건 자전거 대여료(1시간)입니다." },
          { text: "Nothing — entry is free", why: "정답." },
          { text: "It depends on the country", why: "12개국은 푸드트럭 이야기입니다." },
        ],
        answer: 1,
        feedback: fb("Entry is free = 입장 무료.", "free = 무료", "free의 두 가지 뜻(한가한/무료) 중 여기서는 무료.", "Children under 6 are free.", "6세 미만 무료."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:ticket"], passage: POSTER, question: "Why should you book tickets online?",
        options: [
          { text: "Concert seats are limited.", why: "정답." },
          { text: "Entry is expensive.", why: "Entry is free이므로 입장은 무료입니다. 좌석이 제한되어 예매하라고 했습니다." },
          { text: "The food trucks need tickets.", why: "푸드 트럭에 표가 필요하다는 말은 없습니다. but 뒤의 concert seats are limited가 이유입니다." },
        ],
        answer: 0,
        feedback: fb("seats are limited = 좌석이 한정되어 있다 → 미리 예매.", "limited → book online", "but 뒤가 주의사항입니다.", "Places are limited, so book early.", "자리가 한정되어 있으니 일찍 예약하세요."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:subway"], passage: POSTER, question: "What is the best way to get there?",
        options: [
          { text: "By car", why: "주차장이 없어 차로 오지 말라고 했습니다." },
          { text: "By subway, then walk from exit 2", why: "정답." },
          { text: "By taxi to exit 5", why: "5는 지하철 노선 번호입니다." },
        ],
        answer: 1,
        feedback: fb("Yeouinaru Station (Line 5), exit 2, then 5 minutes on foot.", "subway + on foot", "There is no parking, so please don't come by car.", "Take exit 3 and walk for two minutes.", "3번 출구로 나와 2분 걸으세요."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:suggestions"], source: "There is no parking, so please don't come by car.",
        answers: ["주차장이 없으니 차를 가지고 오지 마세요", "주차 공간이 없으니 차로 오지 마세요", "주차장이 없으므로 자동차로 오지 마세요", "주차할 곳이 없으니 차로 오지 마세요", "주차가 안 되니 차를 가져오지 마세요"],
        feedback: fb("no parking = 주차 불가, so = 그러니, don't come by car = 차로 오지 마세요.", "…, so please don't …", "please don't는 정중한 금지.", "Please don't park here.", "여기에 주차하지 마세요."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: making plans by phone", titleKo: "듣기: 전화로 약속",
    objective: "전화로 약속을 잡는 대화를 듣고 제안, 수락·거절, 만날 시간과 장소를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:want-would-like"],
        audio: "Do you want to go to the festival with me?", answers: ["Do you want to go to the festival with me?", "Do you want to go to the festival with me"],
        feedback: fb("Do you want to는 [두유워너]처럼 빠르게 이어집니다.", "Do you want to …?", "구어의 wanna = want to.", "Do you want to come?", "올래?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:suggestions"],
        audio: "Sure! Shall we meet at the station at five?", options: ["Meet at the station at 5", "Meet at the park at 5", "Meet at the station at 9"], answers: ["Meet at the station at 5"],
        feedback: fb("Shall we meet at the station at five? = 5시에 역에서 만날까?", "Shall we meet at … at …?", "장소 at, 시각 at.", "Shall we meet outside the cinema?", "영화관 앞에서 만날까?"),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:want-would-like"],
        audio: "I'd love to, but I have to work until six. Can we make it seven?", options: ["The speaker can't come at all.", "The speaker wants to meet at seven.", "The speaker finishes work at seven."], answers: ["The speaker wants to meet at seven."],
        feedback: fb("I'd love to, but … Can we make it seven? = 7시로 할 수 있을까?", "Can we make it …?", "make it = 시간을 정하다, 제시간에 가다.", "Can we make it Sunday?", "일요일로 할 수 있을까?"),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:linking"],
        audio: "Let's get a taxi after the fireworks.", answers: ["Let's get a taxi after the fireworks", "Let's get a taxi after the fireworks."],
        feedback: fb("get a taxi → [게러택시], after the → [애프터더].", "Let's get‿a TAX-i …", "연음된 a를 놓치지 마세요.", "Let's get‿a coffee.", "커피 한잔하자."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:on-foot"],
        audio: "It's only ten minutes on foot, so let's walk.", options: ["They will take the bus.", "They will walk.", "They will ride bikes."], answers: ["They will walk."],
        feedback: fb("on foot, let's walk = 걸어가자.", "ten minutes on foot", "only는 '겨우'.", "It's only five minutes by bus.", "버스로 겨우 5분이야."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "vocab:join"],
        audio: "Can my brother join us? Of course! The more, the merrier.", options: ["The brother can come too.", "The brother can't come.", "Only the brother is going."], answers: ["The brother can come too."],
        feedback: fb("Of course! The more, the merrier. = 물론! 많을수록 좋지.", "Can … join us? — Of course!", "The more, the merrier는 초대할 때 자주 쓰는 표현.", "Can I bring a friend? — Sure!", "친구 데려가도 돼? — 그럼!"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: an invitation message", titleKo: "쓰기: 초대 메시지",
    objective: "친구를 행사에 초대하는 메시지를 쓰며 would like to, 제안 표현, 날짜·시간·교통 정보를 정확히 전달합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:want-would-like"], sentence: "Would you like come to the festival with me?",
        answers: ["Would you like to come to the festival with me", "Would you like to come to the festival with me?"],
        feedback: fb("Would you like 뒤에 to + 동사원형.", "Would you like to come …?", "to를 빠뜨리지 마세요.", "Would you like to join us?", "같이 할래요?"),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:suggestions"], ko: "6시에 역 2번 출구에서 만나는 게 어때?",
        words: ["Why", "don't", "we", "meet", "at", "exit", "2", "at", "six"], answers: ["Why don't we meet at exit 2 at six"],
        feedback: fb("Why don't we + 원형 + 장소 + 시간.", "Why don't we meet at … at …?", "장소 → 시간 순서.", "Why don't we meet at the café at noon?", "정오에 카페에서 만나는 거 어때?"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:want-would-like", "grammar:suggestions"],
        prompt: "Write a message inviting a friend to an event (5–7 sentences).",
        promptKo: "친구를 행사(축제, 콘서트, 전시 등)에 초대하는 메시지를 5~7문장으로 쓰세요. Would you like to … / Do you want to …로 초대하기, 날짜와 시간(on/at), 제안 표현(Let's / Why don't we / How about) 1개, 교통수단 1개, 답장을 부탁하는 문장을 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(would you like to|do you want to)\\b", label: "Would you like to / Do you want to" },
          { pattern: "\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday|the \\w+)\\b|\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon)", label: "날짜·시간 (on / at)" },
          { pattern: "\\b(let's|why don't we|how about|what about|shall we)\\b", label: "제안 표현" },
          { pattern: "\\b(by (bus|subway|train|taxi|bike|car)|on foot|take (the|a) (bus|subway|train|taxi)|walk)\\b", label: "교통수단" },
          { pattern: "\\b(let me know|tell me|text me|reply|write back|call me)\\b", label: "답장 부탁" },
        ],
        sample: "Hi Yuna! There's a spring festival by the Han River next weekend. Would you like to go with me on Saturday? There's live music in the evening, and the fireworks start at 8:30. Why don't we meet at Yeouinaru Station at five? We can go by subway and walk from exit 2. Let's try the food trucks too! Let me know by Thursday.",
        feedback: fb("초대 메시지는 인사 → 행사 소개 → 초대(Would you like to) → 시간·장소 제안 → 교통 → 답장 부탁 순서가 좋습니다.", "Would you like to …? / Why don't we meet …? / Let me know.", "to + 원형, about + -ing 형태를 마지막에 확인하세요.", "Let me know if you can come!", "올 수 있는지 알려 줘!"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 16 exam", titleKo: "16단원 시험",
    objective: "계획·교통 어휘, want to / would like to, 제안 표현, 연음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:suggestions"], sentence: "What about ___ (eat) out tonight?",
        answers: ["eating"], traps: { eat: "What about 뒤에는 -ing.", "to eat": "What about 뒤에는 -ing." },
        feedback: fb("What about / How about + -ing.", "What about eating out?", "eat out = 외식하다.", "How about staying in?", "집에 있는 건 어때?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:want-would-like"], prompt: "Choose the correct sentence.",
        options: [
          { text: "She would likes to visit Jeju.", why: "would 뒤에는 원형 like." },
          { text: "She wants visit Jeju.", why: "want 뒤에 to가 필요합니다." },
          { text: "She'd like to visit Jeju.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("would like to / wants to + 원형.", "She'd like to …", "would에는 -s를 붙이지 않습니다.", "He'd like to sleep.", "그는 자고 싶어 한다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:on-foot"], sentence: "We went there by the subway and then by foot.",
        answers: ["We went there by subway and then on foot"],
        feedback: fb("by + 교통수단(관사 없음), 걸어서는 on foot.", "by subway / on foot", "by the subway ✗, by foot ✗.", "I came by bus.", "버스로 왔어."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:linking"],
        audio: "Let's meet in an hour.", options: ["Let's meet in an hour.", "Let's meet in a nower.", "Let's meet at an hour."], answers: ["Let's meet in an hour."],
        feedback: fb("in an hour → [이너나워]: 자음이 다음 모음으로 넘어갑니다.", "in‿an‿hour", "들리는 덩어리를 단어로 나눠 생각하세요.", "Come in‿at eight.", "8시에 들어와."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:suggestions"], prompt: "\"Why don't we go hiking tomorrow?\" — Agree:",
        options: [
          { text: "Because it's sunny.", why: "제안에 이유로 답하지 않습니다." },
          { text: "Good idea! Let's go early.", why: "정답." },
          { text: "I don't go hiking tomorrow.", why: "제안에 동의하는 말이 아니라 '나는 안 간다'는 말이고, 미래의 일이라 시제도 어색합니다." },
        ],
        answer: 1,
        feedback: fb("동의: Good idea! / Sounds great! / Sure, why not?", "Good idea!", "Let's로 세부 계획을 이어 가세요.", "Sounds great! Let's take the bus.", "좋아! 버스 타자."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["vocab:join"], sentence: "We're having a barbecue. Would you like to ___ us?",
        answers: ["join"], traps: { "join with": "join 뒤에 with 없이." },
        feedback: fb("join + 사람.", "join us", "join a club = 동호회에 가입하다.", "Can I join you?", "나도 같이 해도 돼?"),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: POSTER, question: "What can you do from 6 p.m. every evening?",
        options: [
          { text: "Watch fireworks", why: "불꽃놀이는 토요일 8시 30분에만 있습니다." },
          { text: "Listen to live music", why: "정답." },
          { text: "Rent a car", why: "자동차가 아니라 자전거 대여입니다." },
        ],
        answer: 1,
        feedback: fb("Live music on the main stage every evening from 6 p.m.", "every evening from 6 p.m.", "from + 시각 = ~부터.", "Open every day from 9 a.m.", "매일 오전 9시부터 영업."),
      },
      {
        id: `${U}-ex-e8`, type: "transform", tags: ["grammar:suggestions"], instruction: "Let's를 사용해 같은 제안으로 바꾸세요.",
        source: "Why don't we take a break?", answers: ["Let's take a break", "Let's take a break."],
        feedback: fb("Why don't we + 원형 → Let's + 원형.", "Let's take a break.", "둘 다 뒤에 동사원형.", "Why don't we start? → Let's start.", "시작하는 게 어때? → 시작하자."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:linking"],
        target: "Would you like to go out at eight?",
        feedback: fb("Would you → [우쥬], go out at eight → [고우와웃앳에잇].", "Would‿you like‿to go‿(w)out‿at‿EIGHT? ↗", "덩어리로 한 번에 말하세요.", "Do you want‿to eat‿out?", "외식할래?"),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:want-would-like", "grammar:suggestions"], source: "토요일에 축제에 가고 싶은데, 같이 갈래?",
        answers: ["I want to go to the festival on Saturday. Do you want to come with me?", "I'd like to go to the festival on Saturday. Would you like to come with me?", "I want to go to the festival on Saturday. Would you like to come with me?", "I'd like to go to the festival on Saturday. Would you like to come?", "I want to go to the festival on Saturday. Do you want to come?", "I want to go to the festival on Saturday. Would you like to come?", "I want to go to the festival on Saturday, do you want to come with me?", "I'd like to go to the festival on Saturday. Do you want to join me?", "I want to go to the festival on Saturday. Do you want to join me?", "I want to go to the festival on Saturday. Would you like to join me?", "I'd like to go to the festival on Saturday. Would you like to join me?"],
        feedback: fb("바람(want to / I'd like to) + 초대(Do you want to / Would you like to).", "I want to … Would you like to come?", "come with me / join me.", "I want to see that film. Do you want to come?", "그 영화 보고 싶은데, 같이 갈래?"),
      },
    ],
  },
];
