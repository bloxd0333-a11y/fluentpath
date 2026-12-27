import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u15";

const MOVING =
  "My first six months in Daejeon\nLast spring I got a job at a research centre in Daejeon, so I had to move from Seoul. I grew up in Seoul, and I had never lived anywhere else, so I was nervous.\nThe first few weeks were hard. I didn't know anyone, and I ran out of things to do every weekend. I missed my friends, and I couldn't get used to the quiet streets at night.\nThings got better when I found a shared flat near the university. My two flatmates, Yuna and Marco, were friendly, and I got on with them from the first day. Marco is from Italy, and he cooks amazing pasta, so we never eat out on Fridays. Yuna is very tidy and always tidies up the kitchen, which I'm grateful for, because I'm not!\nOf course, there were problems too. Our landlord took weeks to sort out the broken heating, and we had to put up with a cold flat for most of December. We also fell out once over the electricity bill, but we made up the same evening over pizza.\nNow I've joined a running club and a Korean cooking class for foreigners, where I help Marco and the other students. I'm looking forward to my first summer here. If you're thinking about moving to a new city, my advice is simple: say yes to every invitation, and don't give up in the first month.";

export const b1Unit15: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Phrasal verbs: daily life", titleKo: "일상 구동사",
    objective: "하루 일과에서 자주 쓰는 구동사(wake up, sort out, run out of, tidy up, pick up, drop off)를 익힙니다.",
    vocabIds: ["wake-up", "sort-out", "run-out-of", "tidy-up", "pick-up", "drop-off"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:run-out-of"], prompt: "Can you buy some coffee? We've ___ it.",
        options: [
          { text: "run out of", why: "정답. 다 떨어졌다." },
          { text: "sorted out", why: "sort out은 해결하다." },
          { text: "picked up", why: "pick up은 데리러 가다/집어 오다." },
        ],
        answer: 0,
        feedback: fb("run out of = ~이 다 떨어지다.", "We've run out of coffee.", "of를 빠뜨리지 마세요.", "I ran out of time.", "시간이 다 됐다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:drop-off"], sentence: "I'll drop you ___ at the station on my way to work.",
        answers: ["off"], traps: { out: "차에서 내려 주는 것은 drop off.", up: "pick up은 태우러 가는 것." },
        feedback: fb("drop sb off = 내려 주다.", "I'll drop you off at the station.", "pick up ↔ drop off.", "Drop me off here, please.", "여기서 내려 주세요."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:wake-up"], sentence: "I usually ___ up at 6.30, but I stay in bed until 7.",
        answers: ["wake"], traps: { get: "get up은 침대에서 나오는 것. 7시까지 누워 있으므로 wake up.", stand: "stand up은 서다." },
        feedback: fb("wake up(깨다) vs get up(일어나다).", "I wake up at 6.30, but I get up at 7.", "두 동작이 다릅니다.", "I woke up late today.", "오늘 늦게 깼다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:sort-out", "grammar:phrasal-verb-word-order"], sentence: "Don't worry about the bill. I'll sort out it.",
        answers: ["Don't worry about the bill. I'll sort it out", "Don't worry about the bill. I will sort it out"],
        feedback: fb("대명사는 가운데: sort it out.", "I'll sort it out.", "sort out it ✗.", "Let's sort it out together.", "같이 해결하자."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:tidy-up"], prompt: "'Tidy up your room!' What should you do?",
        options: [
          { text: "Put things back in the right place.", why: "정답." },
          { text: "Leave the room.", why: "방을 나가라는 뜻이 아닙니다." },
          { text: "Paint the walls.", why: "벽을 칠하라는 말이 아닙니다. tidy up은 어질러진 물건을 제자리에 정리하는 것입니다." },
        ],
        answer: 0,
        feedback: fb("tidy up = 정돈하다.", "Tidy up your room!", "tidy ↔ untidy / messy.", "I tidied up the kitchen.", "부엌을 정리했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:pick-up"], ko: "4시에 애들 데리러 갈 수 있어?",
        words: ["Can", "you", "pick", "the", "kids", "up", "at", "four"], answers: ["Can you pick the kids up at four", "Can you pick up the kids at four"],
        feedback: fb("pick sb up = 데리러 가다.", "Can you pick the kids up at four?", "명사는 가운데나 뒤.", "I'll pick you up at eight.", "8시에 데리러 갈게."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:pick-up", "vocab:drop-off"], source: "아침에는 아이들을 내려 주고, 오후에는 데리러 가요.",
        answers: ["I drop the kids off in the morning and pick them up in the afternoon", "I drop off the kids in the morning and pick them up in the afternoon", "I drop the children off in the morning and pick them up in the afternoon", "In the morning I drop the kids off, and in the afternoon I pick them up", "I drop off the children in the morning and pick them up in the afternoon", "I drop the kids off in the morning, and I pick them up in the afternoon"],
        feedback: fb("drop off ↔ pick up, 대명사 them은 가운데.", "I drop the kids off in the morning and pick them up in the afternoon.", "pick up them ✗.", "Can you pick me up later?", "이따 데리러 와 줄래?"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Phrasal verb word order", titleKo: "구동사의 어순",
    objective: "분리형(pick it up), 비분리형(look after her), 목적어 없는 구동사(wake up)를 구별하고 대명사 목적어를 올바른 위치에 둡니다.",
    grammarTopicId: "phrasal-verb-word-order",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:phrasal-verb-word-order"], prompt: "The TV is too loud. Can you ___?",
        options: [
          { text: "turn down it", why: "대명사는 가운데에 둡니다." },
          { text: "turn it down", why: "정답." },
          { text: "it turn down", why: "동사가 먼저 와야 합니다. 대명사 it은 turn과 down 사이에 넣어 turn it down으로 씁니다." },
        ],
        answer: 1,
        feedback: fb("분리형 + 대명사 = 가운데.", "Can you turn it down?", "turn down = 소리를 줄이다.", "Turn it up!", "소리 키워!"),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:phrasal-verb-word-order", "vocab:look-after"], prompt: "Who's going to ___ while you're on holiday?",
        options: [
          { text: "look after your cat", why: "정답. 비분리형은 붙여서." },
          { text: "look your cat after", why: "look after는 분리할 수 없습니다." },
          { text: "look after of your cat", why: "of가 필요 없습니다." },
        ],
        answer: 0,
        feedback: fb("look after = 비분리형.", "look after your cat / look after it", "목적어는 항상 뒤.", "She looks after her dad.", "그녀는 아버지를 돌본다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:phrasal-verb-word-order"], sentence: "This form is wrong. Please fill in it again.",
        answers: ["This form is wrong. Please fill it in again", "This form is wrong. Please fill it out again"],
        feedback: fb("fill sth in: 대명사는 가운데.", "Please fill it in again.", "fill out도 같은 뜻(미국식).", "Fill in the form.", "양식을 작성하세요."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:phrasal-verb-word-order"], sentence: "I ran my old teacher into at the market.",
        answers: ["I ran into my old teacher at the market"],
        feedback: fb("run into = 비분리형 (우연히 만나다).", "I ran into my old teacher.", "목적어는 뒤.", "I ran into him yesterday.", "어제 그를 우연히 만났다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:phrasal-verb-word-order"], instruction: "Replace 'the rubbish' with 'it'.", source: "Can you take out the rubbish?",
        answers: ["Can you take it out"],
        feedback: fb("take sth out: 대명사는 가운데.", "Can you take it out?", "take out it ✗.", "Take them out, please.", "그것들 좀 내다 놔 줘."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:phrasal-verb-word-order", "vocab:wake-up"], ko: "내일 7시에 나 좀 깨워 줄래?",
        words: ["Could", "you", "wake", "me", "up", "at", "seven", "tomorrow"], answers: ["Could you wake me up at seven tomorrow", "Could you wake me up tomorrow at seven"],
        feedback: fb("wake sb up: 대명사는 가운데.", "Could you wake me up at seven?", "wake up me ✗.", "Don't wake him up.", "그 애 깨우지 마."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:phrasal-verb-word-order"], source: "그 신발 신어 봐도 돼요?",
        answers: ["Can I try them on", "Could I try them on", "Can I try those shoes on", "Can I try on those shoes", "Could I try those shoes on", "Could I try on those shoes", "May I try them on", "Can I try the shoes on", "Can I try on the shoes"],
        feedback: fb("try sth on: 대명사 them은 가운데.", "Can I try them on?", "try on them ✗.", "Can I try it on?", "이거 입어 봐도 돼요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: stress on the particle", titleKo: "발음: 구동사 강세",
    objective: "구동사의 불변화사(up, out, off)에 강세를 두고, pick_it_up처럼 연음하며, 명사형(a WORKout)과 동사형(work OUT)의 강세 차이를 구별합니다.",
    pronunciationId: "particle-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:particle-stress"], prompt: "Where is the main stress in 'Turn it off'?",
        options: [
          { text: "TURN it off", why: "동사보다 불변화사가 더 강합니다." },
          { text: "turn IT off", why: "대명사 it은 약하게 말합니다." },
          { text: "turn it OFF", why: "정답." },
        ],
        answer: 2,
        feedback: fb("구동사는 불변화사에 강세.", "turn it OFF", "it은 [잇]으로 아주 약하게.", "Sort it OUT.", "해결해."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:particle-stress"], prompt: "Which is a NOUN with stress on the first part?",
        options: [
          { text: "I do a WORKout every morning.", why: "정답. 명사 workout은 앞 강세." },
          { text: "I work OUT every morning.", why: "동사형은 out에 강세." },
          { text: "Let's work it OUT.", why: "OUT을 강하게 읽는 work out은 동사입니다. 명사 workout은 앞의 WORK를 강하게 읽습니다." },
        ],
        answer: 0,
        feedback: fb("명사형 = 앞 강세, 동사형 = 뒤 강세.", "a WORKout / work OUT", "a BREAKdown / break DOWN.", "The car had a breakdown.", "차가 고장 났다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:particle-stress", "listening"],
        audio: "Can you pick it up for me?",
        answers: ["Can you pick it up for me?", "Can you pick it up for me"],
        feedback: fb("pick_it_up → [피키럽].", "can you pick-i-tUP for me", "세 단어가 한 덩어리.", "Can you pick me up?", "나 데리러 와 줄래?"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:particle-stress", "listening"],
        audio: "Please turn it off before you leave.", options: ["Please turn it off before you leave.", "Please turn it on before you leave."], answers: ["Please turn it off before you leave."],
        feedback: fb("off [오프] vs on [온].", "turn it OFF", "불변화사가 의미를 결정합니다.", "Turn the lights off.", "불 꺼."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:particle-stress", "speaking"],
        target: "We've run out of milk, so I'll pick some up later.",
        feedback: fb("run OUT of [러나우러브], pick some UP.", "we've run OUT of MILK, so i'll pick some UP LATer", "불변화사를 분명히.", "We've run out of bread.", "빵이 다 떨어졌어."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:particle-stress", "speaking"],
        target: "Don't worry, I'll sort it out and call you back.",
        feedback: fb("sort it OUT [소r티라웃], call you BACK.", "don't WORry, i'll sort-i-tOUT and call you BACK", "it은 아주 약하게.", "I'll call you back.", "다시 전화할게."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Describe a busy day", titleKo: "말하기: 바쁜 하루 묘사하기",
    objective: "일과를 구동사(wake up, drop off, pick up, run out of, sort out)로 자연스럽게 묘사하고, 대명사 목적어를 올바른 위치에 둡니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:wake-up", "vocab:drop-off"],
        target: "I woke up late, dropped the kids off at school and ran to the station.",
        feedback: fb("구동사로 일과를 연결.", "i woke UP LATE, dropped the kids OFF at SCHOOL and RAN to the STAtion", "불변화사에 강세.", "I got up, had breakfast and left.", "일어나서 아침 먹고 나갔다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:wake-up"],
        target: "Friend: You look tired. What time did you wake up today?", promptKo: "wake up / get up을 써서 오늘 몇 시에 일어났는지와 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(woke up|wake up|got up|get up)\\b", label: "wake up / get up" },
        ],
        feedback: fb("woke up + 시간 + 이유.", "I woke up at five because my neighbour's dog was barking.", "과거형 woke.", "I got up really early today.", "오늘 정말 일찍 일어났어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:run-out-of"],
        target: "Friend: Did anything go wrong today?", promptKo: "run out of를 써서 무언가가 떨어졌던 일을 말하세요.",
        requirements: [
          { pattern: "\\b(ran|run|running) out of\\b", label: "run out of" },
        ],
        feedback: fb("run out of + 명사.", "Yes, my phone ran out of battery in the middle of a meeting.", "ran = 과거형.", "We ran out of time.", "시간이 모자랐어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:phrasal-verb-word-order"],
        target: "Friend: Oh no. So who picked up your daughter from school?", promptKo: "pick up을 대명사(her / him / them)와 함께 올바른 어순으로 쓰세요.",
        requirements: [
          { pattern: "\\bpicked (her|him|them|my \\w+|our \\w+) up\\b|\\bpicked up (my|our|the) \\w+", label: "picked her up / picked up my …" },
        ],
        feedback: fb("대명사는 가운데: picked her up.", "My husband picked her up, luckily.", "picked up her ✗.", "My mum picked them up.", "엄마가 애들을 데려왔어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:sort-out"],
        target: "Friend: And did you fix the problem with your bank card?", promptKo: "sort out을 써서 문제를 해결했는지(또는 아직인지) 말하세요.",
        requirements: [
          { pattern: "\\b(sort|sorted|sorting) (it|it all|everything|the problem|that) out\\b|\\bsorted out\\b|\\bsort out\\b", label: "sort it out" },
        ],
        feedback: fb("sort it out (대명사 가운데).", "Yes, I called the bank and sorted it out in ten minutes.", "sort out it ✗.", "I haven't sorted it out yet.", "아직 해결 못 했어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Phrasal verbs: relationships", titleKo: "관계 구동사",
    objective: "사람 사이의 관계를 말하는 구동사(get on with, fall out, make up, look after, ask out, put up with)를 익힙니다.",
    vocabIds: ["get-on-with", "fall-out", "make-up", "look-after", "ask-out", "put-up-with"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:fall-out", "vocab:make-up"], prompt: "Jisu and Hana ___ last week, but they ___ yesterday.",
        options: [
          { text: "fell out / made up", why: "정답. 싸웠다가 화해했다." },
          { text: "made up / fell out", why: "fall out은 싸우다, make up은 화해하다입니다. 먼저 싸우고 나중에 화해해야 하니 순서가 반대입니다." },
          { text: "got on / looked after", why: "but과 맞지 않습니다." },
        ],
        answer: 0,
        feedback: fb("fall out ↔ make up.", "They fell out, but they made up.", "fall → fell.", "Have you made up yet?", "아직 화해 안 했어?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:get-on-with"], sentence: "I get on really well ___ my new colleagues.",
        answers: ["with"], traps: { to: "get on well with.", for: "get on well with." },
        feedback: fb("get on (well) with sb.", "I get on really well with my colleagues.", "well은 on과 with 사이.", "Do you get on with your sister?", "언니랑 잘 지내?"),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:ask-out"], sentence: "He was too shy to ask her ___.",
        answers: ["out"], traps: { up: "데이트 신청은 ask out.", off: "데이트 신청은 ask out." },
        feedback: fb("ask sb out = 데이트 신청하다.", "He was too shy to ask her out.", "대명사는 가운데.", "She asked him out for coffee.", "그녀가 그에게 커피 마시자고 했다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:put-up-with"], sentence: "I can't put up the noise from upstairs.",
        answers: ["I can't put up with the noise from upstairs", "I cannot put up with the noise from upstairs"],
        feedback: fb("put up with = 참다.", "I can't put up with the noise.", "put up = 세우다/묵게 하다.", "How do you put up with it?", "그걸 어떻게 참아?"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:look-after"], prompt: "'My grandmother looked after me when I was a child.' What did she do?",
        options: [
          { text: "She took care of me.", why: "정답." },
          { text: "She looked for me.", why: "look for는 찾다." },
          { text: "She looked like me.", why: "look like는 닮다." },
        ],
        answer: 0,
        feedback: fb("look after = take care of.", "She looked after me.", "look for / look like와 구별.", "I'll look after your plants.", "화분 내가 돌봐 줄게."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:get-on-with"], ko: "너 룸메이트들이랑 잘 지내?",
        words: ["Do", "you", "get", "on", "well", "with", "your", "flatmates"], answers: ["Do you get on well with your flatmates"],
        feedback: fb("get on well with.", "Do you get on well with your flatmates?", "get along with(미국식)도 같은 뜻.", "We get on really well.", "우리 정말 잘 지내."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:fall-out", "vocab:make-up"], source: "우리는 돈 때문에 싸웠지만 금방 화해했어.",
        answers: ["We fell out over money, but we made up quickly", "We fell out over money but we made up quickly", "We fell out over money, but we soon made up", "We fell out because of money, but we made up quickly", "We fell out about money, but we made up quickly", "We argued about money, but we made up quickly"],
        feedback: fb("fall out over sth + make up.", "We fell out over money, but we made up quickly.", "over = ~ 때문에(다툼).", "They fell out over a girl.", "그들은 한 여자 때문에 사이가 틀어졌다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Three-part phrasal verbs", titleKo: "세 단어 구동사",
    objective: "get on with, put up with, run out of, look forward to 같은 세 단어 구동사를 목적어를 맨 뒤에 두고 쓰며, look forward to 뒤에 -ing를 씁니다.",
    grammarTopicId: "three-part-phrasal-verbs",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:three-part-phrasal-verbs"], prompt: "I'm looking forward to ___ you next week.",
        options: [
          { text: "see", why: "to는 전치사이므로 -ing가 필요합니다." },
          { text: "seeing", why: "정답." },
          { text: "saw", why: "과거형은 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("look forward to + -ing.", "I'm looking forward to seeing you.", "to = 전치사.", "I look forward to hearing from you.", "답장 기다리겠습니다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:three-part-phrasal-verbs"], sentence: "She came up ___ a brilliant idea for the party.",
        answers: ["with"], traps: { to: "come up with = 생각해 내다.", by: "come up with." },
        feedback: fb("come up with = (아이디어를) 떠올리다.", "She came up with a brilliant idea.", "격식체 suggest / think of.", "Can you come up with a name?", "이름 하나 생각해 낼 수 있어?"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:three-part-phrasal-verbs"], sentence: "I can't put him up with any more.",
        answers: ["I can't put up with him any more", "I can't put up with him anymore", "I cannot put up with him any more"],
        feedback: fb("세 단어 구동사의 목적어는 맨 뒤.", "I can't put up with him any more.", "put him up with ✗.", "I can't put up with it.", "못 참겠어."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:three-part-phrasal-verbs"], sentence: "We need to get rid this old sofa.",
        answers: ["We need to get rid of this old sofa"],
        feedback: fb("get rid of = 없애다.", "We need to get rid of this old sofa.", "of 필수.", "I got rid of my old car.", "오래된 차를 처분했다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:three-part-phrasal-verbs"], instruction: "Use 'run out of'.", source: "There is no more petrol in the car.",
        answers: ["The car has run out of petrol", "The car has run out of gas", "The car's run out of petrol", "We've run out of petrol", "The car ran out of petrol", "We have run out of petrol"],
        feedback: fb("run out of + 명사.", "The car has run out of petrol.", "petrol(영) / gas(미).", "We've run out of sugar.", "설탕이 떨어졌어."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:three-part-phrasal-verbs"], ko: "나는 사촌들과 근황을 나누는 걸 정말 좋아해.",
        words: ["I", "love", "catching", "up", "with", "my", "cousins"], answers: ["I love catching up with my cousins"],
        feedback: fb("catch up with = 근황을 나누다.", "I love catching up with my cousins.", "목적어는 맨 뒤.", "Let's catch up soon!", "곧 만나서 얘기하자!"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:three-part-phrasal-verbs"], source: "그 휴가를 정말 기대하고 있어.",
        answers: ["I'm really looking forward to the holiday", "I'm really looking forward to that holiday", "I'm really looking forward to the vacation", "I am really looking forward to the holiday", "I'm looking forward to the holiday a lot", "I'm really looking forward to it"],
        feedback: fb("look forward to + 명사.", "I'm really looking forward to the holiday.", "진행형이 자연스럽습니다.", "We're looking forward to it.", "우리 그거 기대하고 있어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: moving to a new city", titleKo: "읽기: 새 도시로 이사하기",
    objective: "새 도시로 이사한 사람의 블로그를 읽고 처음의 어려움, 룸메이트와의 관계, 문제와 해결, 조언을 구동사 중심으로 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:grow-up"], passage: MOVING, question: "Why was the writer nervous about moving?",
        options: [
          { text: "He had always lived in Seoul.", why: "정답: 'I grew up in Seoul, and I had never lived anywhere else.'" },
          { text: "He didn't like his new job.", why: "새 일이 싫다는 말은 없습니다. so I was nervous의 so 앞에 서울에서만 살았다는 이유가 나옵니다." },
          { text: "Daejeon is very expensive.", why: "대전 물가는 나오지 않습니다. I had never lived anywhere else가 이유입니다." },
        ],
        answer: 0,
        feedback: fb("grew up = 자랐다.", "I grew up in Seoul, and I had never lived anywhere else", "had never = 그 전까지 한 번도.", "I grew up by the sea.", "나는 바닷가에서 자랐다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:run-out-of"], passage: MOVING, question: "What does 'I ran out of things to do every weekend' mean?",
        options: [
          { text: "He was very busy at weekends.", why: "run out of는 '다 떨어지다'입니다. 할 일이 다 떨어졌으니 바빴다는 말과 반대입니다." },
          { text: "He had nothing to do at weekends.", why: "정답." },
          { text: "He ran every weekend.", why: "run out of는 달리기와 무관합니다." },
        ],
        answer: 1,
        feedback: fb("run out of things to do = 할 일이 없다.", "I ran out of things to do every weekend.", "외로움을 표현.", "I ran out of ideas.", "아이디어가 바닥났다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:get-on-with", "vocab:tidy-up"], passage: MOVING, question: "Which is true about the flatmates?",
        options: [
          { text: "The writer didn't like them at first.", why: "첫날부터 잘 지냈습니다." },
          { text: "He got on with them from the start, and Yuna keeps the kitchen tidy.", why: "정답." },
          { text: "They eat out every Friday.", why: "금요일에는 외식하지 않습니다(never eat out)." },
        ],
        answer: 1,
        feedback: fb("got on with them from the first day.", "I got on with them from the first day … Yuna … always tidies up the kitchen", "from the first day = 첫날부터.", "We got on from day one.", "우리는 첫날부터 잘 맞았다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:put-up-with", "vocab:sort-out"], passage: MOVING, question: "What problem did they have in December?",
        options: [
          { text: "The heating was broken for a long time.", why: "정답: 'Our landlord took weeks to sort out the broken heating, and we had to put up with a cold flat.'" },
          { text: "They had no electricity.", why: "전기 요금 때문에 다퉜을 뿐입니다." },
          { text: "The landlord asked them to leave.", why: "집주인은 수리를 늦게 해 주었을 뿐 나가라고 하지 않았습니다. 문제는 고장 난 난방입니다." },
        ],
        answer: 0,
        feedback: fb("sort out + put up with.", "took weeks to sort out the broken heating … put up with a cold flat", "took weeks = 몇 주가 걸렸다.", "We had to put up with the cold.", "추위를 참아야 했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:give-up"], passage: MOVING, question: "What is the writer's advice?",
        options: [
          { text: "Stay at home until you feel better.", why: "집에 있으라는 말과 반대로 say yes to every invitation, 모든 초대에 응하라고 했습니다." },
          { text: "Accept every invitation and don't give up too early.", why: "정답." },
          { text: "Live alone.", why: "혼자 살라는 말은 없습니다. 오히려 함께 산 친구들 덕분에 좋아졌다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("say yes to every invitation, don't give up.", "say yes to every invitation, and don't give up in the first month", "give up = 포기하다.", "Don't give up!", "포기하지 마!"),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:fall-out", "vocab:make-up"], source: "We fell out once over the electricity bill, but we made up the same evening.",
        answers: ["우리는 전기 요금 때문에 한 번 싸웠지만 그날 저녁에 화해했다", "우리는 전기세 때문에 한 번 다퉜지만 같은 날 저녁에 화해했다", "전기 요금 때문에 한 번 사이가 틀어졌지만 그날 저녁에 화해했다", "우리는 전기 요금 문제로 한 번 싸웠지만 그날 저녁 바로 화해했다", "우리는 한 번 전기 요금 때문에 싸웠는데 그날 저녁에 화해했다", "전기세 때문에 한 번 싸웠지만 같은 날 저녁에 화해했다"],
        feedback: fb("fall out over + make up.", "We fell out … but we made up the same evening.", "the same evening = 그날 저녁.", "We made up the next day.", "우리는 다음 날 화해했다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: flatmates", titleKo: "듣기: 룸메이트",
    objective: "룸메이트끼리 집안일과 문제를 이야기하는 대화를 듣고 구동사로 표현된 부탁, 불만, 해결책을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:run-out-of"],
        audio: "Hey Marco, we've run out of toilet paper again.",
        answers: ["Hey Marco, we've run out of toilet paper again", "Hey Marco, we have run out of toilet paper again", "Hey Marco we've run out of toilet paper again"],
        feedback: fb("run out of [러나우러브].", "we've run OUT of toilet paper again", "again = 또.", "We've run out of soap.", "비누가 떨어졌어."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:pick-up"],
        audio: "Sorry, I forgot. I'll pick some up on my way back from the gym.", options: ["Marco will buy some later.", "Marco will go to the gym tomorrow.", "Marco doesn't want to buy any."], answers: ["Marco will buy some later."],
        feedback: fb("pick some up = 좀 사 오다.", "I'll pick some up on my way back", "on my way back = 돌아오는 길에.", "I'll pick up some milk.", "우유 좀 사 올게."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:put-up-with"],
        audio: "Also, the guy next door plays drums at midnight. I can't put up with it any more.", options: ["The speaker is tired of the neighbour's noise.", "The speaker wants to learn the drums.", "The speaker likes the neighbour."], answers: ["The speaker is tired of the neighbour's noise."],
        feedback: fb("can't put up with = 못 참겠다.", "I can't put up with it any more.", "any more = 더 이상.", "I can't stand it.", "못 견디겠어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:phrasal-verb-word-order"],
        audio: "Let's talk to him together. I'm sure we can sort it out.",
        answers: ["Let's talk to him together. I'm sure we can sort it out", "Let us talk to him together. I am sure we can sort it out", "Let's talk to him together, I'm sure we can sort it out"],
        feedback: fb("sort it out (대명사 가운데).", "I'm sure we can sort it out.", "[소r티라웃].", "We'll sort it out.", "우리가 해결할게."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:tidy-up"],
        audio: "Good idea. And by the way, it's your turn to tidy up the living room this week.", options: ["Marco has to clean the living room this week.", "They will tidy up together.", "The living room is already clean."], answers: ["Marco has to clean the living room this week."],
        feedback: fb("it's your turn to = 네 차례야.", "it's your turn to tidy up the living room", "by the way = 그런데.", "It's my turn to cook.", "내가 요리할 차례야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:three-part-phrasal-verbs", "grammar:phrasal-verb-word-order"],
        target: "Your flatmate asks: 'So, how do you get on with everyone in the flat?'", promptKo: "get on with와 put up with(또는 다른 관계 구동사)를 하나씩 써서 대답하세요.",
        requirements: [
          { pattern: "\\bget(ting)? on (really |very |quite )?(well )?with\\b|\\bget along with\\b", label: "get on with" },
          { pattern: "\\b(put up with|fall out|fell out|make up|made up|look after|catch up with|run out of|sort \\w+ out)\\b", label: "다른 구동사" },
        ],
        feedback: fb("관계 구동사 두 개.", "I get on well with everyone, but I can't put up with the noise from Marco's music sometimes.", "목적어 위치에 주의.", "We fell out once, but we made up.", "한 번 싸웠는데 화해했어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: an informal email", titleKo: "쓰기: 비격식 이메일",
    objective: "친구에게 근황을 전하는 비격식 이메일을 구동사, 축약형, 친근한 인사와 맺음말을 써서 자연스럽게 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:phrasal-vs-one-word"], prompt: "Which sentence sounds best in an email to a FRIEND?",
        options: [
          { text: "I have discovered that Jina is relocating.", why: "친구에게는 너무 딱딱합니다." },
          { text: "Guess what? I found out Jina's moving!", why: "정답. 구동사와 축약형이 자연스럽습니다." },
          { text: "It has come to my attention that Jina is moving.", why: "공문 같은 표현입니다." },
        ],
        answer: 1,
        feedback: fb("비격식 = 구동사 + 축약형.", "Guess what? I found out Jina's moving!", "Guess what? = 있잖아!", "I found out yesterday.", "어제 알았어."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:three-part-phrasal-verbs"], sentence: "Anyway, I look forward to see you soon!",
        answers: ["Anyway, I look forward to seeing you soon", "Anyway, I'm looking forward to seeing you soon", "Anyway I look forward to seeing you soon", "Anyway, I am looking forward to seeing you soon"],
        feedback: fb("look forward to + -ing.", "I'm looking forward to seeing you soon!", "친구에게는 진행형이 더 자연스럽습니다.", "Can't wait to see you!", "빨리 보고 싶어!"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:phrasal-verb-word-order", "grammar:three-part-phrasal-verbs"],
        prompt: "Write an informal email to a friend about your new home and your flatmates or neighbours (8–10 sentences).",
        promptKo: "친구에게 새 집과 룸메이트(또는 이웃)에 대한 근황을 전하는 비격식 이메일을 8~10문장으로 쓰세요. Hi / Hey로 시작하고, 구동사 세 개 이상(예: get on with, sort out, put up with, pick up, run out of), look forward to + -ing, 친근한 맺음말(Love / Take care / See you soon)을 넣으세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\b(hi|hey|hello)\\b", label: "인사" },
          { pattern: "\\b(get on|got on|getting on|get along)\\b", label: "get on (with)" },
          { pattern: "\\b(sort|sorted|put up with|pick|picked|run out|ran out|tidy|tidied|fall out|fell out|make up|made up|look after|catch up|wake up|woke up|move in|moved in)\\b", label: "다른 구동사" },
          { pattern: "\\blook(ing)? forward to \\w+ing\\b", label: "look forward to + -ing" },
          { pattern: "\\b(love|take care|see you|speak soon|talk soon|bye for now|cheers)\\b", label: "친근한 맺음말" },
        ],
        sample: "Hi Sora,\nSorry I haven't written for ages! I finally moved into my new flat last month, and I love it. It's small but bright, and it's only ten minutes from work. I share it with two girls, Mina and Clare, and I get on really well with both of them. Clare is from Scotland, so I'm picking up some funny Scottish words! The only problem was the washing machine, which broke in the first week, but the landlord sorted it out quickly. My neighbour plays the guitar late at night, but I can put up with it because he's actually quite good. Anyway, I'm really looking forward to seeing you when you come to Seoul next month.\nTake care,\nJiwoo",
        feedback: fb("인사 → 근황(구동사) → 계획 → 맺음말.", "Hi … I get on really well with … sorted it out … looking forward to seeing you … Take care", "축약형을 자연스럽게.", "Write back soon!", "답장 빨리 해!"),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Phrasal verbs vs one-word verbs", titleKo: "구동사 vs 한 단어 동사",
    objective: "find out ↔ discover, put off ↔ postpone처럼 구동사와 한 단어 동사를 짝으로 익히고, 대화에는 구동사, 격식 있는 글에는 한 단어 동사를 고릅니다.",
    grammarTopicId: "phrasal-vs-one-word",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:phrasal-vs-one-word"], prompt: "Which one-word verb means 'find out'?",
        options: [
          { text: "discover", why: "정답." },
          { text: "postpone", why: "postpone = put off." },
          { text: "increase", why: "increase = go up." },
        ],
        answer: 0,
        feedback: fb("find out = discover.", "We found out / discovered the truth.", "격식체에서는 discover.", "Scientists discovered a new species.", "과학자들이 새로운 종을 발견했다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:phrasal-vs-one-word"], sentence: "Formal notice: Due to bad weather, the event has been ___ until next week.",
        answers: ["postponed"], traps: { "put off": "공지문에는 한 단어 동사 postponed가 더 적절합니다.", cancelled: "until next week와 맞지 않습니다." },
        feedback: fb("put off → postpone (격식).", "The event has been postponed.", "공지·이메일에 적합.", "The match was postponed.", "경기가 연기되었다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:phrasal-vs-one-word"], sentence: "We will investigate into the complaint immediately.",
        answers: ["We will investigate the complaint immediately", "We'll investigate the complaint immediately", "We will look into the complaint immediately"],
        feedback: fb("investigate + 목적어 (into ✗).", "We will investigate the complaint.", "look into = investigate.", "We're looking into it.", "알아보는 중입니다."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:phrasal-vs-one-word"], sentence: "Please return back the keys when you leave.",
        answers: ["Please return the keys when you leave", "Please give the keys back when you leave", "Please give back the keys when you leave", "Please bring the keys back when you leave", "Please bring back the keys when you leave"],
        feedback: fb("return = give back (back 중복 ✗).", "Please return the keys.", "return 안에 이미 back의 뜻.", "Please give it back.", "돌려줘."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:phrasal-vs-one-word"], instruction: "Make it informal. Replace 'increased' with a phrasal verb.", source: "Our rent has increased again.",
        answers: ["Our rent has gone up again", "Our rent's gone up again"],
        feedback: fb("increase → go up.", "Our rent has gone up again.", "go → gone.", "Prices have gone up.", "물가가 올랐다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:phrasal-vs-one-word"], ko: "그녀는 그 일자리 제안을 거절했다.",
        words: ["She", "turned", "down", "the", "job", "offer"], answers: ["She turned down the job offer", "She turned the job offer down"],
        feedback: fb("turn down = reject.", "She turned down the job offer.", "turn down = 소리를 줄이다는 뜻도.", "He turned it down.", "그는 거절했다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:phrasal-vs-one-word"], source: "(친구에게) 그 가게가 문 닫는다는 거 어제 알았어.",
        answers: ["I found out yesterday that the shop is closing", "I found out that the shop is closing yesterday", "I found out yesterday the shop is closing", "I found out yesterday that the store is closing", "Yesterday I found out that the shop is closing", "I found out yesterday that the shop was closing"],
        feedback: fb("친구에게 = find out.", "I found out yesterday that the shop is closing.", "discover는 딱딱하게 들립니다.", "I just found out!", "방금 알았어!"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 15 exam", titleKo: "15단원 시험",
    objective: "B1 15단원의 일상·관계 구동사, 구동사 어순, 세 단어 구동사, 구동사와 한 단어 동사, 불변화사 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:three-part-phrasal-verbs"], sentence: "We look forward to ___ (hear) from you.",
        answers: ["hearing"], traps: { hear: "to는 전치사 → -ing.", "to hear": "look forward to + -ing." },
        feedback: fb("look forward to + -ing.", "We look forward to hearing from you.", "격식 이메일 맺음말.", "I look forward to meeting you.", "만나 뵙기를 기대합니다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:phrasal-verb-word-order"], prompt: "Your jacket is on the floor. ___!",
        options: [
          { text: "Pick up it", why: "목적어가 대명사 it이면 pick과 up 사이에 넣어야 합니다: Pick it up." },
          { text: "Pick it up", why: "정답." },
          { text: "It pick up", why: "명령문은 동사로 시작합니다. it은 pick 뒤, up 앞에 둡니다." },
        ],
        answer: 1,
        feedback: fb("분리형 + 대명사 = 가운데.", "Pick it up!", "[피키럽].", "Put it away.", "치워."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:phrasal-verb-word-order", "vocab:look-after"], sentence: "Can you look my dog after this weekend?",
        answers: ["Can you look after my dog this weekend", "Could you look after my dog this weekend"],
        feedback: fb("look after는 비분리형.", "Can you look after my dog?", "목적어는 뒤.", "I'll look after it.", "내가 돌볼게."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:fall-out"], sentence: "They ___ out over money and haven't spoken since.",
        answers: ["fell"], traps: { fall: "과거 이야기 → fell.", made: "made up은 화해한 것." },
        feedback: fb("fall out → fell out.", "They fell out over money.", "over = ~ 때문에.", "We never fall out.", "우리는 절대 안 싸워."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:put-up-with"], prompt: "'I can't put up with this heat.' The speaker ___.",
        options: [
          { text: "can't tolerate the heat", why: "정답." },
          { text: "wants more heat", why: "put up with는 '참다'입니다. can't가 붙어 더위를 견딜 수 없다는 뜻이므로 반대입니다." },
          { text: "is building something", why: "put up(세우다)과 혼동." },
        ],
        answer: 0,
        feedback: fb("put up with = tolerate.", "I can't put up with this heat.", "격식 = tolerate.", "I can't stand the cold.", "추위를 못 견디겠어."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:phrasal-vs-one-word"], instruction: "Make it formal. Replace 'put off' with one word.", source: "We have put off the meeting until Friday.",
        answers: ["We have postponed the meeting until Friday", "We've postponed the meeting until Friday"],
        feedback: fb("put off → postpone.", "We have postponed the meeting until Friday.", "격식 이메일에 적합.", "The launch has been postponed.", "출시가 연기되었다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:particle-stress"],
        audio: "I go to the gym for a workout every morning.", options: ["I go to the gym for a workout every morning.", "I go to the gym to work it out every morning."], answers: ["I go to the gym for a workout every morning."],
        feedback: fb("명사 WORKout (앞 강세).", "for a WORKout", "동사는 work OUT.", "I work out three times a week.", "일주일에 세 번 운동해."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: MOVING, question: "What does the writer do now in his free time?",
        options: [
          { text: "He stays at home every weekend.", why: "할 일이 없던 것은 처음 몇 주의 일입니다. Now로 시작하는 문장이 지금의 생활입니다." },
          { text: "He goes to a running club and helps at a cooking class.", why: "정답." },
          { text: "He goes back to Seoul every weekend.", why: "주말마다 서울에 간다는 말은 없습니다. 러닝 클럽과 요리 수업에 간다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("Now I've joined …", "Now I've joined a running club and a Korean cooking class", "join = 가입하다.", "I joined a book club.", "독서 모임에 가입했다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:particle-stress", "speaking"],
        target: "I get on well with my flatmates, but we've run out of everything again.",
        feedback: fb("get ON with, run OUT of.", "i get ON well with my FLATmates, but we've run OUT of EVerything aGAIN", "세 단어 구동사는 가운데 강세.", "We get on really well.", "우리 정말 잘 지내."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:three-part-phrasal-verbs", "vocab:get-on-with"], source: "나는 새 이웃들과 잘 지내고 있어.",
        answers: ["I'm getting on well with my new neighbours", "I get on well with my new neighbours", "I'm getting on well with my new neighbors", "I get on well with my new neighbors", "I'm getting along well with my new neighbours", "I get along well with my new neighbors", "I'm getting along well with my new neighbors"],
        feedback: fb("get on well with.", "I'm getting on well with my new neighbours.", "neighbour(영) / neighbor(미).", "We get on well.", "우리는 잘 지내."),
      },
    ],
  },
];
