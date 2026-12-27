import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u9";

const ADVERT =
  "PART-TIME JOB: SUMMER CAMP HELPER\nSunny Kids Camp needs friendly helpers for July and August.\nYou must be 18 or older. You can't smoke at the camp.\nYou need to: swim well (you will help in the pool), speak basic English, and work on weekends.\nIt's great if you can play a musical instrument or draw — but it's not necessary.\nYou can't bring your car: there is no parking, but you can take our free bus from the station.\nPay: £11 an hour. Email Ms Carter at the camp office.";

export const a1Unit9: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Skills and sports", titleKo: "능력과 운동",
    objective: "swim, drive, ride, draw, speak, climb 같은 능력 동사를 익히고, 각각 어울리는 짝(ride a bike, speak English)을 함께 외웁니다.",
    vocabIds: ["swim", "drive", "ride", "draw", "speak", "climb"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:ride"], prompt: "Which is correct?",
        options: [
          { text: "I can drive a bike.", why: "자전거는 ride입니다." },
          { text: "I can ride a bike.", why: "정답." },
          { text: "I can take a bike.", why: "take a bike는 '자전거를 가져가다'에 가깝습니다." },
        ],
        answer: 1,
        feedback: fb("올라타서 직접 조종하는 자전거·말·오토바이는 ride, 자동차는 drive.", "ride a bike / drive a car", "버스·택시는 take: take a taxi.", "He rides a motorbike to work.", "그는 오토바이로 출근한다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:speak"], sentence: "My friend can ___ Spanish and French.",
        answers: ["speak"], traps: { talk: "언어 앞에서는 speak를 씁니다.", say: "say 뒤에 언어 이름을 쓰지 않습니다." },
        feedback: fb("'~어를 할 줄 안다'는 speak + 언어 이름.", "speak + language", "언어 이름은 대문자로 시작합니다.", "Can you speak Japanese?", "일본어 할 줄 알아?"),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:draw"], prompt: "With a pencil, you ___ a picture.",
        options: [
          { text: "draw", why: "정답. 연필·펜으로 선을 그릴 때 draw." },
          { text: "paint", why: "paint는 물감과 붓으로 그릴 때." },
          { text: "write", why: "write는 글씨를 쓸 때." },
        ],
        answer: 0,
        feedback: fb("선으로 그리면 draw, 물감으로 칠하면 paint, 글씨는 write.", "draw / paint / write", "그림 한 장은 a drawing 또는 a painting.", "She draws cartoons.", "그녀는 만화를 그린다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:swim"], sentence: "I love ___ in the sea in summer.",
        answers: ["swimming"], traps: { swiming: "짧은 모음 + 자음 하나로 끝나면 m을 겹칩니다.", swim: "love 뒤에는 -ing." },
        feedback: fb("swim → swimming: 단모음 + 자음으로 끝나면 자음을 겹칩니다.", "swim → swimming", "run → running, sit → sitting도 같은 규칙.", "Let's go swimming.", "수영하러 가자."),
      },
      {
        id: `${U}-l1-e5`, type: "correct", tags: ["vocab:climb"], sentence: "We climbed to the mountain.",
        answers: ["We climbed the mountain", "We climbed up the mountain"],
        feedback: fb("climb은 목적어를 바로 받습니다: climb a mountain. to를 쓰지 않습니다.", "climb + 산/계단/나무", "b는 묵음 [클라임드].", "I climbed the stairs.", "계단을 올라갔다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:drive"], ko: "우리 형은 운전을 아주 잘해.",
        words: ["My", "brother", "drives", "very", "well"], answers: ["My brother drives very well"],
        feedback: fb("'잘'은 well, 문장 끝에 옵니다. 3인칭 단수라 drives.", "주어 + 동사 + very well", "good은 형용사라 동사를 꾸미지 못합니다(drives good ✗).", "She sings very well.", "그녀는 노래를 아주 잘한다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ride"], source: "말 타 본 적 있어? 아니, 그런데 타 보고 싶어.",
        answers: ["Have you ever ridden a horse? No, but I want to", "Have you ever ridden a horse? No, but I'd like to", "Have you ever ridden a horse? No, but I would like to", "Have you ridden a horse? No, but I want to"],
        feedback: fb("ride의 과거분사는 ridden. '해 보고 싶다'는 want to / I'd like to로 끝낼 수 있습니다.", "ride – rode – ridden", "경험 묻기 Have you ever …?는 A2에서 자세히 배웁니다.", "I want to ride a camel.", "낙타를 타 보고 싶어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "can for ability", titleKo: "능력의 can",
    objective: "can / can't + 동사원형으로 할 수 있는 것과 없는 것을 말하고, Can you …? 의문문과 짧은 대답을 씁니다.",
    grammarTopicId: "can",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:can"], sentence: "She can plays the piano.",
        answers: ["She can play the piano"],
        feedback: fb("can 뒤에는 항상 동사원형. 3인칭 단수 -s도 붙이지 않습니다.", "can + 동사원형", "-s는 can에도, 뒤 동사에도 붙지 않습니다.", "He can cook pasta.", "그는 파스타를 만들 줄 안다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:can"], prompt: "Choose the correct question.",
        options: [
          { text: "Do you can swim?", why: "can 의문문에는 do를 쓰지 않습니다." },
          { text: "Can you swim?", why: "정답." },
          { text: "Can you swimming?", why: "can 뒤에는 동사원형." },
        ],
        answer: 1,
        feedback: fb("의문문은 can을 주어 앞으로: Can you …?", "Can + 주어 + 동사원형?", "조동사가 있으면 do가 필요 없습니다.", "Can your sister drive?", "네 언니 운전할 줄 알아?"),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:can"], sentence: "Can your dad cook? — No, he ___.",
        answers: ["can't", "cannot"], traps: { "doesn't": "can으로 물었으니 can't로 답합니다.", "don't": "can으로 물었으니 can't로 답합니다." },
        feedback: fb("짧은 대답은 질문의 조동사를 그대로: Yes, he can. / No, he can't.", "No, he can't.", "동사(cook)는 반복하지 않습니다.", "Can they ski? — Yes, they can.", "그들 스키 탈 줄 알아? — 응."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:can"], instruction: "부정문으로 바꾸세요.",
        source: "I can read Japanese.", answers: ["I can't read Japanese", "I cannot read Japanese"],
        feedback: fb("부정은 can't 또는 cannot(붙여 씀).", "can't / cannot + 동사원형", "can not은 띄어 쓰지 않는 것이 보통입니다.", "We can't come tomorrow.", "우리 내일 못 가."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:can"], prompt: "Which means '전혀 못 해'?",
        options: [
          { text: "I can't sing at all.", why: "정답. not … at all = 전혀 ~않다." },
          { text: "I can sing a little.", why: "조금은 할 수 있다는 뜻입니다." },
          { text: "I can sing well.", why: "sing well은 '잘 부른다'입니다. '전혀 못 한다'는 can't … at all로 말합니다." },
        ],
        answer: 0,
        feedback: fb("정도: well(잘) > a little(조금) > not … at all(전혀).", "can't … at all", "정도 표현은 문장 끝에 둡니다.", "I can swim a little.", "수영 조금 할 줄 알아."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:can"], ko: "몇 개 언어를 할 수 있어요?",
        words: ["How", "many", "languages", "can", "you", "speak"], answers: ["How many languages can you speak"],
        feedback: fb("의문사 + can + 주어 + 동사원형?", "How many … can you …?", "languages는 셀 수 있어 How many.", "What can you cook?", "뭐 요리할 줄 알아?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:can"], source: "나는 기타는 칠 수 있지만 피아노는 못 쳐.",
        answers: ["I can play the guitar, but I can't play the piano", "I can play the guitar but I can't play the piano", "I can play the guitar, but I cannot play the piano", "I can play guitar, but I can't play piano"],
        feedback: fb("대조는 but으로 잇습니다. 악기 앞에는 the.", "I can …, but I can't …", "뒤 문장에서도 can't + 동사원형.", "I can read English, but I can't speak it well.", "영어를 읽을 수는 있지만 잘 말하진 못해."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: can and can't", titleKo: "발음: can 과 can't",
    objective: "약한 can /kən/과 강한 can't /kænt/를 강세와 모음 길이로 구별해 듣고 말합니다.",
    pronunciationId: "can-cant",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:can-cant", "listening"],
        audio: "I can't drive.", options: ["can", "can't"], answers: ["can't"],
        feedback: fb("can't는 강하고 길게 [캔(ㅌ)] 들립니다. t보다 강세로 판단하세요.", "CAN'T = 강세", "부정은 can't에 힘이 실립니다.", "She can't come.", "그녀는 못 와."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:can-cant", "listening"],
        audio: "He can swim.", options: ["can", "can't"], answers: ["can"],
        feedback: fb("긍정 can은 약한 [큰]으로 스쳐 가고, swim이 강하게 들립니다.", "can SWIM", "동사에 강세가 있으면 긍정일 가능성이 큽니다.", "We can help.", "우리가 도와줄 수 있어."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:can-cant"], prompt: "In 'I can cook', which word is stressed?",
        options: [
          { text: "can", why: "긍정문의 can은 약하게 말합니다." },
          { text: "cook", why: "정답. 본동사에 강세." },
        ],
        answer: 1,
        feedback: fb("긍정문에서는 can이 약해지고 본동사가 강해집니다.", "I can COOK", "can을 세게 말하면 can't로 들릴 수 있습니다.", "I can DANCE.", "나 춤출 수 있어."),
      },
      {
        id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:can-cant", "speaking"],
        target: "I can swim, but I can't dive.",
        feedback: fb("첫 can은 [큰]으로 약하게, can't는 [캔]으로 강하게.", "can SWIM / CAN'T DIVE", "can't의 t는 터뜨리지 않고 멈추기만 하세요.", "I can read, but I can't write.", "읽을 순 있는데 쓰진 못해."),
      },
      {
        id: `${U}-l3-e5`, type: "listen", mode: "type", tags: ["pron:can-cant", "listening"],
        audio: "My sister can't ride a bike.", answers: ["My sister can't ride a bike", "My sister cannot ride a bike"],
        feedback: fb("can't ride에서 t는 거의 들리지 않지만 can't의 모음이 길고 강합니다.", "can't ride = [캔라이드]", "문맥과 강세를 함께 들으세요.", "He can't ride a horse.", "그는 말을 못 탄다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:can-cant", "speaking"],
        target: "Can you help me? Yes, I can.",
        feedback: fb("질문의 Can은 약하게 [큰], 대답 끝의 can은 강하게 [캔].", "Can you HELP me? — Yes, I CAN.", "짧은 대답에서는 can이 문장 끝이라 강해집니다.", "Can you come? — No, I can't.", "올 수 있어? — 아니, 못 가."),
      },
      {
        id: `${U}-l3-e7`, type: "listen", mode: "choose", tags: ["pron:can-cant", "listening"],
        audio: "We can't come on Saturday, but we can come on Sunday.", options: ["They can come on Saturday.", "They can come on Sunday.", "They can't come at all."], answers: ["They can come on Sunday."],
        feedback: fb("앞의 can't는 강하게, 뒤의 can은 약하게. but이 대조 신호입니다.", "can't … but … can", "but 뒤가 결론인 경우가 많습니다.", "I can't today, but I can tomorrow.", "오늘은 안 되고 내일은 돼."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: what can you do?", titleKo: "말하기: 할 수 있는 것",
    objective: "자신이 할 수 있는 것과 없는 것을 정도 표현(well, a little, not at all)과 함께 말하고, 상대에게도 질문합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:can"],
        target: "I can cook a little, but I can't bake.",
        feedback: fb("can은 약하게, can't는 강하게, a little은 [어리를]처럼 이어서.", "can … a little / can't …", "but 앞에서 살짝 쉬세요.", "I can sing a little.", "노래 조금 할 줄 알아."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:can"],
        target: "What sports can you do?", promptKo: "할 수 있는 운동을 can으로 말하세요. 잘하는 정도(well / a little)도 넣어 보세요.",
        requirements: [
          { pattern: "\\bi can\\s+(?!not\\b|'t\\b)\\w+", label: "I can + 동사" },
          { pattern: "\\b(well|a little|a bit|very well|quite well)\\b", label: "정도 표현 (well / a little)" },
        ],
        feedback: fb("I can + 동사원형 + 정도 표현.", "I can swim quite well.", "운동별 동사(play / go / do)를 확인하세요.", "I can play tennis quite well.", "테니스 꽤 잘 쳐."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:can"],
        target: "Is there anything you can't do?", promptKo: "못 하는 것을 can't로 말하고, 배우고 싶다면 I want to learn으로 덧붙이세요.",
        requirements: [
          { pattern: "\\b(i can't|i cannot|i can not)\\b", label: "I can't …" },
        ],
        feedback: fb("못 하는 것을 말할 때 can't + 동사원형. 정도는 at all로 강조.", "I can't … (at all).", "I'd like to learn …으로 대화를 이어가 보세요.", "I can't drive, but I want to learn.", "운전은 못 하는데 배우고 싶어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:can"],
        target: "Ask me about one of my skills.", promptKo: "상대의 능력을 Can you …?로 하나 물어보세요.",
        requirements: [
          { pattern: "^\\s*can you\\s+\\w+", label: "Can you + 동사원형 …?" },
        ],
        feedback: fb("의문문은 Can you로 시작하고 끝을 올립니다.", "Can you …? ↗", "Do you can …? ✗", "Can you play chess?", "체스 둘 줄 알아?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:speak"],
        target: "How many languages can you speak?", promptKo: "할 수 있는 언어를 말하고, 각각 얼마나 잘하는지 덧붙이세요.",
        requirements: [
          { pattern: "\\bspeak\\b", label: "speak" },
          { pattern: "\\b(korean|english|japanese|chinese|spanish|french|german|vietnamese|russian)\\b", label: "언어 이름" },
        ],
        feedback: fb("I can speak + 언어 + 정도.", "I can speak Korean and a little English.", "언어 이름은 대문자로 씁니다.", "I can speak English quite well.", "영어를 꽤 잘해."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:can-cant"],
        audio: "I can play the drums, but I can't read music.", options: ["The speaker can read music.", "The speaker can't play the drums.", "The speaker can play the drums but can't read music."], answers: ["The speaker can play the drums but can't read music."],
        feedback: fb("can PLAY(약한 can) / CAN'T read(강한 can't).", "can … but can't …", "read music = 악보를 읽다.", "I can play by ear.", "듣고 바로 연주할 수 있어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Classroom requests", titleKo: "교실 요청 표현",
    objective: "수업이나 일상에서 자주 하는 부탁 표현(borrow, repeat, open, close, explain, spell)을 익힙니다.",
    vocabIds: ["borrow", "repeat", "open", "close", "explain", "spell"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:borrow"], prompt: "You need a pen. What do you say?",
        options: [
          { text: "Can I lend your pen?", why: "lend는 '빌려주다'입니다." },
          { text: "Can I borrow your pen?", why: "정답." },
          { text: "Can you borrow me your pen?", why: "상대가 주는 것은 lend: Can you lend me your pen?" },
        ],
        answer: 1,
        feedback: fb("내가 빌리는 것 = borrow, 상대가 빌려주는 것 = lend.", "Can I borrow …? / Can you lend me …?", "주어가 누구인지 먼저 보세요.", "Can you lend me some money?", "돈 좀 빌려줄래?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:spell"], sentence: "How do you ___ your last name?",
        answers: ["spell"], traps: { write: "철자를 묻는 고정 표현은 spell입니다.", say: "say는 발음을 묻는 것입니다." },
        feedback: fb("철자를 물을 때는 How do you spell …?", "How do you spell …?", "발음은 How do you say/pronounce …?", "How do you spell 'Busan'?", "'부산'은 철자가 어떻게 돼요?"),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:explain"], sentence: "Can you explain me this grammar?",
        answers: ["Can you explain this grammar to me", "Can you explain this grammar to me?"],
        feedback: fb("explain은 사람을 바로 목적어로 받지 않습니다: explain + 내용 + to + 사람.", "explain something to someone", "tell me, show me와 다릅니다.", "Can you explain the rules to us?", "우리에게 규칙을 설명해 줄래요?"),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:close"], prompt: "It's cold. You ask a classmate:",
        options: [
          { text: "Can you close the window, please?", why: "정답." },
          { text: "Can you open the window, please?", why: "추운데 창문을 열면 더 추워집니다." },
          { text: "Can I closing the window?", why: "can 뒤에는 동사원형입니다." },
        ],
        answer: 0,
        feedback: fb("상대에게 부탁은 Can you …, please?", "Can you close …, please?", "please를 붙이면 부드러워집니다.", "Can you turn on the heater?", "히터 좀 켜 줄래?"),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:repeat"], sentence: "Sorry, I didn't catch that. Could you ___ it, please?",
        answers: ["repeat"], traps: { "repeat again": "repeat에 이미 '다시'의 뜻이 있습니다.", again: "Could you say it again?도 되지만 빈칸 한 칸에는 repeat." },
        feedback: fb("못 알아들었을 때: Could you repeat that? / Could you say that again?", "Could you repeat that?", "catch = 알아듣다.", "Pardon? Could you repeat the number?", "네? 번호 다시 말씀해 주시겠어요?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:open"], ko: "책 25쪽을 펴세요.",
        words: ["Open", "your", "books", "to", "page", "twenty-five"], answers: ["Open your books to page twenty-five", "Open your books to page 25"],
        feedback: fb("교실 지시문은 동사원형으로 시작합니다. 쪽수 앞에는 to(미국)나 at(영국).", "Open your books to page …", "page 뒤 숫자에는 the를 쓰지 않습니다.", "Close your books, please.", "책을 덮으세요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:repeat", "grammar:can"], source: "좀 더 천천히 말해 주실 수 있어요?",
        answers: ["Can you speak more slowly?", "Could you speak more slowly?", "Can you speak more slowly, please?", "Could you speak more slowly, please?", "Could you talk more slowly?", "Can you talk more slowly?"],
        feedback: fb("부탁은 Can/Could you …? '더 천천히'는 more slowly(부사).", "Could you speak more slowly?", "slower도 구어에서 쓰지만 more slowly가 표준입니다.", "Could you speak up, please?", "좀 더 크게 말해 주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "can for permission and requests", titleKo: "허락·요청의 can",
    objective: "Can I …?로 허락을 구하고, Can/Could you …?로 부탁하며, 상황에 맞게 정중하게 대답합니다.",
    grammarTopicId: "can",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:can"], prompt: "You want to sit in an empty seat. You ask:",
        options: [
          { text: "Can you sit here?", why: "상대에게 앉으라고 부탁하는 말이 됩니다." },
          { text: "Can I sit here?", why: "정답. 내가 해도 되는지 허락을 구합니다." },
          { text: "Do I can sit here?", why: "can 의문문에 do를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("내가 하는 행동의 허락은 Can I …?", "Can I + 동사원형?", "Is this seat free?도 자주 씁니다.", "Can I use your phone?", "전화 좀 써도 될까요?"),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:can"], prompt: "Which is the MOST polite request to a stranger?",
        options: [
          { text: "Open the door.", why: "명령문이라 무례하게 들릴 수 있습니다." },
          { text: "Can you open the door?", why: "괜찮지만 가장 정중하지는 않습니다." },
          { text: "Could you open the door, please?", why: "정답. could + please." },
        ],
        answer: 2,
        feedback: fb("정중함: 명령문 < Can you …? < Could you …, please?", "Could you …, please?", "could는 여기서 과거가 아니라 정중함입니다.", "Could you help me with my bag?", "가방 좀 들어 주시겠어요?"),
      },
      {
        id: `${U}-l6-e3`, type: "fill", tags: ["grammar:can"], sentence: "Can I use your charger? — Sure, go ___.",
        answers: ["ahead"], traps: { on: "허락할 때 쓰는 표현은 Go ahead입니다." },
        feedback: fb("허락할 때: Sure. / Of course. / Go ahead.", "Go ahead.", "거절할 때: Sorry, I'm using it.", "Can I sit here? — Go ahead.", "여기 앉아도 돼요? — 그러세요."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:can"], sentence: "Could you to help me, please?",
        answers: ["Could you help me, please?", "Could you help me please", "Could you help me?"],
        feedback: fb("could도 조동사라서 뒤에 to 없이 동사원형.", "Could you + 동사원형?", "can, could, will, would 모두 같은 규칙.", "Could you wait a minute?", "잠깐만 기다려 주시겠어요?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:can"], instruction: "Can I …?를 사용해 허락을 구하는 문장으로 바꾸세요.",
        source: "I want to open the window.", answers: ["Can I open the window?", "Can I open the window", "Could I open the window?", "Could I open the window"],
        feedback: fb("want to + 동사 → Can I + 동사?", "Can I open …?", "Is it OK if I open the window?도 같은 뜻.", "Can I leave early today?", "오늘 일찍 가도 될까요?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:can"], prompt: "\"Can I take a photo here?\" — The guard says no. Which answer fits?",
        options: [
          { text: "Sorry, you can't.", why: "정답." },
          { text: "Sorry, you don't.", why: "can으로 물었으니 can't로 답합니다." },
          { text: "No, I can't.", why: "허락 질문에서 상대(you)가 못 하는 것이니 you can't." },
        ],
        answer: 0,
        feedback: fb("Can I …?에 대한 거절은 Sorry, you can't. 이유를 덧붙이면 좋습니다.", "Sorry, you can't.", "규칙 표지판: You can't take photos here.", "Sorry, you can't park here.", "죄송하지만 여기 주차하시면 안 돼요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:can"], source: "창문 좀 열어 주시겠어요?",
        answers: ["Could you open the window, please?", "Could you open the window?", "Can you open the window, please?", "Can you open the window?", "Could you please open the window?", "Can you please open the window?"],
        feedback: fb("부탁은 Could/Can you …? please를 붙이면 더 정중합니다.", "Could you open the window?", "please는 끝이나 you 뒤에 둘 수 있습니다.", "Could you close the door?", "문 좀 닫아 주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a job advert", titleKo: "읽기: 아르바이트 공고",
    objective: "여름 캠프 아르바이트 공고를 읽고, 꼭 필요한 능력과 있으면 좋은 능력, 규칙(can't)을 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:can"], passage: ADVERT, question: "Which skill is necessary for the job?",
        options: [
          { text: "Playing an instrument", why: "'great if … but it's not necessary'라고 했습니다." },
          { text: "Swimming well", why: "정답: 'You need to: swim well'." },
          { text: "Drawing", why: "그림은 있으면 좋지만 필수가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("You need to = 반드시 해야 한다, not necessary = 필수가 아니다.", "need to vs not necessary", "필수와 선택 조건을 구별하는 연습이 중요합니다.", "You need to speak English.", "영어를 할 줄 알아야 합니다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:can"], passage: ADVERT, question: "How can helpers get to the camp?",
        options: [
          { text: "By their own car", why: "'You can't bring your car'라고 했습니다." },
          { text: "By the camp's free bus from the station", why: "정답." },
          { text: "On foot from the station", why: "걸어가라는 말은 없습니다." },
        ],
        answer: 1,
        feedback: fb("can't bring your car → 자차 불가, you can take our free bus → 무료 버스 이용 가능.", "can't … but you can …", "규칙 문장의 can/can't를 정확히 읽으세요.", "You can take the subway.", "지하철을 타면 됩니다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: ADVERT, question: "Who CANNOT apply?",
        options: [
          { text: "A 17-year-old student", why: "정답. 18세 이상이어야 합니다." },
          { text: "Someone who can't draw", why: "그림은 필수가 아닙니다." },
          { text: "Someone without a car", why: "차는 가져올 수 없으니 오히려 상관없습니다." },
        ],
        answer: 0,
        feedback: fb("You must be 18 or older = 18세 이상이어야 한다.", "18 or older", "or older/younger 같은 범위 표현에 주의하세요.", "Children 12 or younger are free.", "12세 이하 어린이는 무료."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:pay"], passage: ADVERT, question: "How much is the pay?",
        options: [
          { text: "£11 a day", why: "an hour(시간당)입니다." },
          { text: "£11 an hour", why: "정답." },
          { text: "£110 a week", why: "주급은 나오지 않습니다." },
        ],
        answer: 1,
        feedback: fb("an hour = 시간당(시급). a day = 일당, a week = 주급.", "£11 an hour", "hour는 h가 묵음이라 an hour.", "The pay is 10,000 won an hour.", "시급은 만 원이에요."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:can"], source: "You can't smoke at the camp.",
        answers: ["캠프에서 담배를 피우면 안 됩니다", "캠프에서는 흡연할 수 없습니다", "캠프에서 담배 피우면 안 돼요", "캠프에서는 담배를 피울 수 없어요", "캠프에서 흡연하면 안 됩니다"],
        feedback: fb("규칙에서 can't는 '~하면 안 된다'(금지)는 뜻입니다.", "You can't … = ~하면 안 된다", "능력의 can't(못 하다)와 문맥으로 구별합니다.", "You can't park here.", "여기 주차하면 안 됩니다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: can I help you?", titleKo: "듣기: 도와드릴까요",
    objective: "가게·안내 데스크·교실에서 오가는 요청과 허락의 대화를 듣고, 누가 무엇을 원하는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:can"],
        audio: "Can I help you?", answers: ["Can I help you?", "Can I help you"],
        feedback: fb("점원이 가장 먼저 하는 말. Can I는 [크나이]로 이어집니다.", "Can I help you?", "대답: Yes, I'm looking for … / I'm just looking.", "How can I help you?", "무엇을 도와드릴까요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:can"],
        audio: "Could you show me where the toilets are?", options: ["The speaker wants to clean the toilets.", "The speaker is asking for directions to the toilets.", "The speaker is giving directions."], answers: ["The speaker is asking for directions to the toilets."],
        feedback: fb("Could you show me where … are? = ~가 어디 있는지 알려 주시겠어요?", "Could you show me where …?", "where 뒤는 평서문 어순(the toilets are).", "Could you tell me where the station is?", "역이 어디 있는지 알려 주시겠어요?"),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:can-cant"],
        audio: "Sorry, you can't pay by card here. Cash only.", options: ["Card is OK.", "Only cash is OK.", "Both are OK."], answers: ["Only cash is OK."],
        feedback: fb("can't(강하게) + Cash only로 카드 불가를 두 번 알려 줍니다.", "can't pay by card / cash only", "only 같은 단어가 확인 힌트가 됩니다.", "Sorry, we don't take cards.", "죄송하지만 카드는 안 받아요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:spell"],
        audio: "Can you spell your name, please?", answers: ["Can you spell your name, please?", "Can you spell your name please", "Can you spell your name?"],
        feedback: fb("spell your name = 이름 철자를 말하다.", "Can you spell …?", "대답은 알파벳으로: P-A-R-K.", "How do you spell that?", "철자가 어떻게 되죠?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:borrow"],
        audio: "Can I borrow your dictionary? Sorry, I'm using it right now.", options: ["The second speaker lends the dictionary.", "The second speaker says no.", "The first speaker has a dictionary."], answers: ["The second speaker says no."],
        feedback: fb("Sorry, I'm using it = 지금 쓰고 있어서 안 돼(정중한 거절).", "Sorry, I'm using it.", "Sorry로 시작하면 보통 거절입니다.", "Sorry, I need it.", "미안, 나도 필요해."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:can"],
        audio: "Can you help me carry these boxes? Of course!", options: ["The second speaker agrees to help.", "The second speaker can't help.", "The boxes are empty."], answers: ["The second speaker agrees to help."],
        feedback: fb("Of course! = 물론이죠(수락).", "Of course! / Sure! / No problem!", "help + 사람 + 동사원형: help me carry.", "Can you help me move? — Sure!", "이사 좀 도와줄래? — 그럼!"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my skills", titleKo: "쓰기: 나의 능력",
    objective: "아르바이트 지원 이메일에 할 수 있는 것과 못 하는 것을 can/can't와 정도 표현으로 소개합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:can"], sentence: "I can speaking English and I can to drive.",
        answers: ["I can speak English and I can drive", "I can speak English and drive"],
        feedback: fb("can 뒤에는 -ing도, to도 없이 동사원형만.", "can speak / can drive", "두 동사를 and로 이을 때 can을 한 번만 써도 됩니다.", "I can cook and clean.", "요리와 청소를 할 수 있어요."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:can"], ko: "저는 주말에도 일할 수 있습니다.",
        words: ["I", "can", "also", "work", "on", "weekends"], answers: ["I can also work on weekends"],
        feedback: fb("also는 조동사 can 뒤, 본동사 앞에 옵니다.", "can also + 동사원형", "I also can work도 쓰이지만 can also가 더 자연스럽습니다.", "I can also start next week.", "다음 주부터 시작할 수도 있어요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:can"],
        prompt: "Write an email to apply for the summer camp job (5–7 sentences).",
        promptKo: "여름 캠프 아르바이트 지원 이메일을 5~7문장으로 쓰세요. 인사(Dear …), 자기소개, 할 수 있는 것 2가지(can + 정도 표현), 못 하는 것 1가지(can't), 일할 수 있는 시간, 마무리 인사를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "^\\s*(dear|hello|hi)\\b", label: "Dear …로 시작" },
          { pattern: "\\bcan\\s+(?!not\\b)(swim|speak|play|draw|cook|drive|ride|teach|sing|dance|use|work|help|run|climb|paint|make|read|write|start)\\b", label: "can + 동사원형" },
          { pattern: "\\b(can't|cannot)\\b", label: "can't + 동사원형" },
          { pattern: "\\b(well|a little|quite well|very well|a bit)\\b", label: "정도 표현" },
          { pattern: "\\b(best wishes|regards|thank you|thanks|yours)\\b", label: "마무리 인사" },
        ],
        sample: "Dear Ms Carter, my name is Seojun Lee and I'm a university student in Seoul. I would like to apply for the helper job at Sunny Kids Camp. I can swim very well, and I can speak English quite well. I can also play the guitar a little, so I can sing songs with the children. I can't drive, but I can take the free bus from the station. I can work every weekend in July and August. Thank you for reading my email. Best wishes, Seojun",
        feedback: fb("지원 이메일은 인사 → 소개 → 능력(can + 정도) → 한계(can't, 그러나 해결책) → 가능한 시간 → 마무리 순서가 좋습니다.", "Dear … / I can … well / I can't …, but …", "can 뒤 동사원형, 정도 표현 위치를 확인하세요.", "I can't drive, but I can take the bus.", "운전은 못 하지만 버스를 탈 수 있어요."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 9 exam", titleKo: "9단원 시험",
    objective: "능력·교실 요청 어휘, 능력과 허락·요청의 can, can/can't 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:can"], sentence: "My grandfather can ___ (speak) Japanese.",
        answers: ["speak"], traps: { speaks: "can 뒤에는 동사원형입니다.", speaking: "can 뒤에는 동사원형입니다." },
        feedback: fb("can + 동사원형, 주어와 상관없이 같은 모양.", "can speak", "3인칭 단수 -s가 붙지 않습니다.", "She can ski.", "그녀는 스키를 탈 수 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["vocab:borrow"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Can you borrow me your umbrella?", why: "상대가 주는 것은 lend입니다." },
          { text: "Can you lend me your umbrella?", why: "정답." },
          { text: "Can I lend your umbrella?", why: "내가 빌리는 것은 borrow입니다." },
        ],
        answer: 1,
        feedback: fb("lend = 빌려주다(주는 사람), borrow = 빌리다(받는 사람).", "lend me / I borrow", "Can I borrow your umbrella?도 정답이 될 수 있는 표현입니다.", "I lent him my book.", "그에게 내 책을 빌려줬다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:can"], sentence: "Do you can come to my party?",
        answers: ["Can you come to my party", "Can you come to my party?"],
        feedback: fb("can 의문문은 Can + 주어 + 동사원형.", "Can you come …?", "do와 can을 함께 쓰지 않습니다.", "Can they come too?", "그들도 올 수 있어?"),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:can-cant"],
        audio: "I'm sorry, I can't come to the meeting.", options: ["The speaker can come.", "The speaker can't come."], answers: ["The speaker can't come."],
        feedback: fb("I'm sorry + 강한 can't = 참석 불가.", "can't come", "사과 표현 뒤에는 거절이 오는 경우가 많습니다.", "Sorry, I can't make it.", "미안, 못 갈 것 같아."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:can"], prompt: "Your teacher speaks very fast. What do you say?",
        options: [
          { text: "Could you speak more slowly, please?", why: "정답." },
          { text: "Can I speak more slowly?", why: "내가 천천히 말해도 되냐고 묻는 말입니다." },
          { text: "You speak slowly.", why: "부탁이 아니라 사실을 말하는 문장입니다." },
        ],
        answer: 0,
        feedback: fb("상대에게 부탁할 때는 Could you …, please?", "Could you speak more slowly?", "Can I …?는 내 행동에 대한 허락.", "Could you write it down?", "적어 주시겠어요?"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:can"], instruction: "의문문으로 바꾸세요.",
        source: "She can ride a horse.", answers: ["Can she ride a horse?", "Can she ride a horse"],
        feedback: fb("can을 주어 앞으로 옮기면 의문문.", "Can she ride …?", "동사는 그대로 원형.", "Can he swim?", "그는 수영할 줄 알아?"),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: ADVERT, question: "Which is true about the job?",
        options: [
          { text: "Helpers don't work on weekends.", why: "work on weekends가 필수 조건입니다." },
          { text: "Helpers must speak basic English.", why: "정답." },
          { text: "Helpers can smoke outside.", why: "캠프에서 흡연할 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("You need to: … speak basic English.", "need to speak basic English", "보기를 본문과 하나씩 대조하세요.", "You need to be friendly.", "친절해야 합니다."),
      },
      {
        id: `${U}-ex-e8`, type: "fill", tags: ["vocab:spell"], sentence: "How do you ___ 'Gyeongbokgung'? — G-Y-E-O-N-G…",
        answers: ["spell"], traps: { write: "철자를 묻는 고정 표현은 spell." },
        feedback: fb("철자 = spell.", "How do you spell …?", "대답이 알파벳이면 spell 질문입니다.", "Can you spell it for me?", "철자 좀 불러 줄래요?"),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:can-cant"],
        target: "I can't ski, but I can skate.",
        feedback: fb("CAN'T ski(강) / can SKATE(약한 can + 강한 동사).", "CAN'T … / can …", "강세 대비로 긍정·부정을 분명히 하세요.", "I can't sing, but I can dance.", "노래는 못 하지만 춤은 출 수 있어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:can", "vocab:borrow"], source: "펜 좀 빌려도 될까요? 제 거는 집에 있어요.",
        answers: ["Can I borrow your pen? Mine is at home", "Could I borrow your pen? Mine is at home", "Can I borrow your pen? My pen is at home", "Could I borrow your pen? My pen is at home", "Can I borrow a pen? Mine is at home"],
        feedback: fb("허락 요청 Can/Could I borrow …? '제 것'은 mine.", "Can I borrow …? / Mine is …", "mine = my pen.", "Can I use yours? Mine is broken.", "네 거 써도 돼? 내 건 고장 났어."),
      },
    ],
  },
];
