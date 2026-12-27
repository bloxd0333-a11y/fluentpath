import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u6";

const MESSAGE =
  "Hi Sora! I'm writing this on the train. I'm going to Busan for my cousin's wedding. The train is very full today. A man next to me is sleeping, and two kids behind me are playing a game on a phone. I'm not working this week, so I'm reading a lot. Right now I'm reading a mystery novel. It's great! Outside, it's raining a little. What are you doing this weekend? Talk soon, Jiho";

export const a1Unit6: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Everyday actions", titleKo: "일상 동작",
    objective: "요리·청소·기다리기·보기·듣기·말하기 같은 일상 동작 동사를 바른 짝(wait for, listen to, talk to)과 함께 익힙니다.",
    vocabIds: ["cook", "clean", "wait", "watch", "listen", "talk"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "fill", tags: ["vocab:wait"], sentence: "I'm waiting ___ my friend.",
        answers: ["for"], traps: { to: "wait 뒤 대상에는 for를 씁니다.", on: "wait on은 '시중들다'라는 다른 뜻입니다." },
        feedback: fb("'~을 기다리다'는 wait for + 대상입니다.", "wait for + 사람/물건", "한국어 '을/를'에 끌려 전치사를 빼먹지 마세요.", "We're waiting for the rain to stop.", "비가 그치기를 기다리고 있다."),
      },
      {
        id: `${U}-l1-e2`, type: "correct", tags: ["vocab:listen"], sentence: "She is listening music.",
        answers: ["She is listening to music", "She's listening to music"],
        feedback: fb("listen 뒤 대상에는 to가 필요합니다.", "listen to + 대상", "to 없이 쓸 수 있는 것은 Listen!(들어 봐!)처럼 대상이 없을 때뿐입니다.", "I'm listening to the radio.", "라디오를 듣고 있다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:watch"], prompt: "The kids ___ a movie in the living room.",
        options: [
          { text: "are seeing", why: "see는 '보이다'라는 지각동사로 보통 진행형으로 쓰지 않습니다." },
          { text: "are watching", why: "정답. 화면을 지켜보는 것은 watch." },
          { text: "are looking", why: "look 뒤에 대상이 오려면 at이 필요하고, 영화에는 watch가 자연스럽습니다." },
        ],
        answer: 1,
        feedback: fb("TV, 영화, 경기처럼 움직이는 것을 한동안 보는 것은 watch입니다.", "watch TV / a movie / a game", "look at은 정지된 것을 잠깐 보는 것입니다: Look at this photo.", "We're watching the baseball game.", "야구 경기를 보고 있다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:cook"], prompt: "My uncle cooks very well. He is a great ___.",
        options: [
          { text: "cooker", why: "cooker는 요리 기구(가스레인지)입니다." },
          { text: "cook", why: "정답. 요리하는 사람은 cook입니다." },
          { text: "cooking", why: "cooking은 요리(하기)라는 활동입니다." },
        ],
        answer: 1,
        feedback: fb("동사 cook은 명사로 쓰면 '요리하는 사람'입니다. -er을 붙이면 기구가 됩니다.", "cook (사람) / cooker (기구)", "teacher, driver와 달리 예외이니 따로 기억하세요.", "She's an amazing cook.", "그녀는 요리를 정말 잘한다."),
      },
      {
        id: `${U}-l1-e5`, type: "order", tags: ["vocab:talk"], ko: "엄마가 이모랑 통화하고 계셔.",
        words: ["Mom", "is", "talking", "to", "my", "aunt", "on", "the", "phone"], answers: ["Mom is talking to my aunt on the phone"],
        feedback: fb("'~와 이야기하다'는 talk to, '전화로'는 on the phone.", "talk to + 사람 + on the phone", "talk의 l은 소리 나지 않습니다: [토크].", "I'm talking to my boss.", "상사와 이야기 중이야."),
      },
      {
        id: `${U}-l1-e6`, type: "translate", direction: "ko-en", tags: ["vocab:clean"], source: "나 지금 화장실 청소하고 있어.",
        answers: ["I'm cleaning the bathroom now", "I'm cleaning the bathroom right now", "I am cleaning the bathroom now", "I'm cleaning the toilet now"],
        feedback: fb("clean + 장소로 '~을 청소하다'를 간단히 말합니다. 지금 하는 중이므로 진행형.", "I'm cleaning + 장소", "집 안 화장실은 bathroom이 일반적입니다.", "He's cleaning the kitchen.", "그는 부엌을 청소하고 있다."),
      },
      {
        id: `${U}-l1-e7`, type: "listen", mode: "type", tags: ["listening", "vocab:listen"],
        audio: "Listen! Someone is knocking.", answers: ["Listen! Someone is knocking", "Listen, someone is knocking"],
        feedback: fb("listen의 t, knocking의 k는 모두 묵음입니다: [리슨], [나킹].", "listen /ˈlɪsn/ · knock /nɑːk/", "묵음이 있는 단어는 철자와 소리를 따로 외워 두세요.", "Listen! The phone is ringing.", "들어 봐! 전화 울린다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Present continuous", titleKo: "현재진행형",
    objective: "be + 동사-ing로 지금 하고 있는 일을 말하고, -ing 철자 규칙(making, sitting)과 부정문·의문문을 정확히 씁니다.",
    grammarTopicId: "present-continuous",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:present-continuous"], sentence: "I studying English now.",
        answers: ["I'm studying English now", "I am studying English now"],
        feedback: fb("진행형에는 be동사가 꼭 필요합니다.", "am / is / are + -ing", "한국어 '-고 있다'에 be가 안 보여 빼먹기 쉽습니다.", "We're having lunch.", "우리 점심 먹는 중이야."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:present-continuous", "grammar:ing-spelling"], sentence: "Be quiet! The baby is ___ (sleep).",
        answers: ["sleeping"], traps: { sleepping: "ee + p는 '단모음 + 단자음'이 아니라서 자음을 겹치지 않습니다.", sleep: "is 뒤 진행형에는 -ing가 필요합니다." },
        feedback: fb("sleep은 대부분의 동사처럼 -ing만 붙입니다.", "sleep → sleeping", "자음을 겹치는 것은 sit, run, swim처럼 짧은 모음 하나 + 자음 하나일 때뿐입니다.", "The cat is sleeping on my bed.", "고양이가 내 침대에서 자고 있다."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:ing-spelling"], prompt: "Which -ing form is spelled correctly?",
        options: [
          { text: "makeing", why: "묵음 e로 끝나면 e를 빼고 -ing를 붙입니다." },
          { text: "swiming", why: "swim은 단모음 + 단자음이라 m을 겹쳐 swimming." },
          { text: "running", why: "정답. run → running (n 반복)." },
          { text: "lieing", why: "-ie로 끝나면 y로 바꿉니다: lying." },
        ],
        answer: 2,
        feedback: fb("-ing 철자 규칙: e 빼기(make → making), 자음 겹치기(run → running), ie → y(lie → lying).", "run → running / make → making", "자주 쓰는 동사부터 써 보며 손으로 익히세요.", "She's writing and I'm sitting.", "그녀는 쓰고 있고 나는 앉아 있다."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:present-continuous"], instruction: "의문문으로 바꾸세요.",
        source: "He is working today.", answers: ["Is he working today?"],
        feedback: fb("진행형 의문문은 be동사를 주어 앞으로 옮깁니다. do를 쓰지 않습니다.", "Is + 주어 + -ing?", "'Does he working?'처럼 do와 섞지 마세요.", "Are they coming tonight?", "그들 오늘 밤에 와?"),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:present-continuous"], instruction: "부정문으로 바꾸세요.",
        source: "They are watching TV.", answers: ["They aren't watching TV", "They are not watching TV", "They're not watching TV"],
        feedback: fb("부정은 be 뒤에 not: aren't / 're not.", "주어 + be + not + -ing", "I는 I'm not만 가능합니다(amn't ✗).", "I'm not feeling well.", "몸이 좋지 않아."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:present-continuous", "grammar:stative-verbs"], prompt: "Which sentence is correct?",
        options: [
          { text: "I'm wanting a coffee.", why: "want는 상태동사라 진행형으로 쓰지 않습니다." },
          { text: "I want a coffee.", why: "정답." },
          { text: "I wanting a coffee.", why: "be동사도 없고, want는 진행형으로 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("want, like, know, need 같은 상태동사는 지금 그렇더라도 현재시제로 씁니다.", "상태동사 → 현재시제", "'지금 원해도' I want. 진행형 X.", "I need a pen.", "펜이 필요해."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-continuous"], source: "지금 뭐 하고 있어?",
        answers: ["What are you doing now?", "What are you doing right now?", "What are you doing?"],
        feedback: fb("의문사 + be + 주어 + -ing. 'What do you do?'는 직업을 묻는 질문이라 뜻이 다릅니다.", "What are you doing?", "do가 두 번 나오는 것처럼 보여도 are가 be동사, doing이 본동사입니다.", "Where are you going?", "어디 가?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: the -ing ending /ŋ/", titleKo: "발음: -ing 의 /ŋ/",
    objective: "-ing를 'ㅇ' 받침 소리 /ŋ/으로 끝내고, [잉그]처럼 '그'를 붙이지 않으며, /n/과 구별합니다.",
    pronunciationId: "ing-ng",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:ing", "listening"],
        audio: "thing", options: ["thin", "thing"], answers: ["thing"],
        feedback: fb("thing은 'ㅇ' 받침 소리 /ŋ/, thin은 'ㄴ' 받침 소리 /n/으로 끝납니다.", "/ŋ/ = ㅇ 받침 · /n/ = ㄴ 받침", "한국어 '싱'과 '신'의 받침 차이와 같습니다.", "One more thing!", "하나만 더!"),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:ing", "listening"],
        audio: "king", options: ["kin", "king"], answers: ["king"],
        feedback: fb("king은 혀 뒤쪽을 올려 코로 소리 내는 /ŋ/로 끝납니다.", "king /kɪŋ/ vs kin /kɪn/", "단어 끝 받침 소리에 집중하세요.", "The king lives in a castle.", "왕은 성에 산다."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:ing"], prompt: "How should 'working' end?",
        options: [
          { text: "[워킹그] with a /g/ sound", why: "표준 발음에서는 -ing 끝에 /g/를 터뜨리지 않습니다." },
          { text: "[워킹] with /ŋ/ only", why: "정답. 'ㅇ' 받침처럼 /ŋ/으로 끝냅니다." },
          { text: "[워킨] with /n/", why: "아주 편한 구어에서는 들리지만 표준 발음은 /ŋ/입니다." },
        ],
        answer: 1,
        feedback: fb("-ing는 /ɪŋ/ 하나로 끝납니다. 끝에 '그'를 붙이면 음절이 늘어 어색합니다.", "-ing = /ɪŋ/", "'ㅇ' 받침을 낸 뒤 바로 멈추는 연습을 하세요.", "I'm going shopping this morning.", "오늘 아침에 쇼핑 가."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:ing", "listening"],
        audio: "She's singing in the morning.", answers: ["She's singing in the morning", "She is singing in the morning"],
        feedback: fb("singing과 morning 모두 /ŋ/로 끝납니다. in the는 [인더]로 약하게 들립니다.", "singing /ˈsɪŋɪŋ/ · morning /ˈmɔːrnɪŋ/", "-ing가 두 번 나오는 단어(singing)도 /ŋ/을 두 번 냅니다.", "He's running in the evening.", "그는 저녁에 달리고 있다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:ing", "speaking"],
        target: "I'm cooking and listening to music.",
        feedback: fb("cooking, listening 끝을 'ㅇ' 받침으로 닫고, listening의 t는 소리 내지 마세요.", "cooking /ˈkʊkɪŋ/ · listening /ˈlɪsnɪŋ/", "and listening은 [앤리스닝]으로 이어 말하세요.", "We're eating and talking.", "우리는 먹으면서 이야기하고 있다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:ing", "speaking"],
        target: "What are you doing this evening?",
        feedback: fb("doing과 evening 모두 /ŋ/로 끝납니다. What are you는 [와라유]처럼 빠르게 이어집니다.", "doing · evening /ŋ/", "의문사 의문문이라 끝을 내립니다(↘).", "What are you watching?", "뭐 보고 있어?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "What are you doing?", titleKo: "말하기: 지금 뭐 해?",
    objective: "전화나 메시지 상황에서 지금 하고 있는 일을 현재진행형으로 말하고, 상대에게 같은 질문을 합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-continuous"],
        target: "I can't talk now. I'm driving.",
        feedback: fb("지금 통화할 수 없는 이유를 현재진행형으로 말합니다.", "I can't talk now. I'm + -ing.", "can't는 강하게 [캔트], can과 구별되게 말하세요.", "Sorry, I'm in a meeting.", "미안, 회의 중이야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous"],
        target: "Hey, what are you doing right now?", promptKo: "지금 하고 있는 일을 현재진행형으로 말하세요. 예: I'm studying English at a café.",
        requirements: [
          { pattern: "\\b(i'm|i am)\\s+\\w+ing\\b", label: "I'm + -ing" },
        ],
        feedback: fb("'I'm + 동사-ing + (장소)'로 답하면 됩니다.", "I'm + -ing + 장소", "장소나 함께 있는 사람을 덧붙이면 대화가 이어집니다.", "I'm watching a movie with my sister.", "언니랑 영화 보고 있어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous"],
        target: "Are you busy?", promptKo: "Yes, I am / No, I'm not으로 답하고, 하고 있는 일을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i am|no,? i'm not|no,? i am not)\\b", label: "Yes, I am / No, I'm not" },
          { pattern: "\\w+ing\\b", label: "-ing 동사" },
        ],
        feedback: fb("be동사 질문에는 be로 짧게 답한 뒤 이유를 진행형으로 덧붙입니다.", "Yes, I am. I'm …ing.", "No라고 답하면 'Why?'라고 이어질 가능성이 높습니다.", "No, I'm not. I'm just relaxing.", "아니, 그냥 쉬고 있어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous"],
        target: "Look around you. What are other people doing?", promptKo: "주변 사람 두 명이 하고 있는 일을 He/She/They + is/are + -ing로 말하세요.",
        requirements: [
          { pattern: "\\b(he's|she's|he is|she is|they're|they are|a man is|a woman is|people are)\\b", label: "3인칭 주어 + be" },
          { pattern: "\\w+ing\\b[\\s\\S]*\\w+ing\\b", label: "-ing 동사 두 개" },
        ],
        feedback: fb("다른 사람의 동작도 주어에 맞는 be + -ing로 말합니다.", "He's …ing / They're …ing", "주어가 바뀔 때 is와 are를 정확히 고르세요.", "A man is reading and two kids are playing.", "한 남자는 책을 읽고 있고 아이 둘은 놀고 있다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous"],
        target: "What are you doing this week?", promptKo: "이번 주에 일시적으로 하고 있는 일을 말해 보세요. 예: I'm working from home this week.",
        requirements: [
          { pattern: "\\b(i'm|i am)\\s+\\w+ing\\b", label: "I'm + -ing" },
          { pattern: "\\b(this week|these days|this month|at the moment)\\b", label: "this week / these days" },
        ],
        feedback: fb("요즘 잠시 하는 일도 현재진행형으로 말합니다.", "I'm …ing this week.", "these days, this month 같은 표현이 진행형과 잘 어울립니다.", "I'm learning to swim these days.", "요즘 수영을 배우고 있어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:present-continuous"],
        audio: "I'm on the bus. I'm going home now.", options: ["The speaker is at home.", "The speaker is going home by bus.", "The speaker is waiting for the bus."], answers: ["The speaker is going home by bus."],
        feedback: fb("on the bus = 버스 안에(타고 있음), going home = 집에 가는 중.", "I'm on the bus. / I'm going home.", "on the bus는 탑승 중, at the bus stop은 정류장에서 기다리는 중입니다.", "I'm on the train now.", "지금 기차 안이야."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Clothes", titleKo: "옷 어휘",
    objective: "기본 옷 이름을 익히고, 입고 있는 옷을 wear의 진행형으로 묘사하며, 항상 복수인 명사(jeans, shoes)를 바르게 씁니다.",
    vocabIds: ["wear", "shirt", "jacket", "shoes", "jeans", "dress"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:wear"], prompt: "How do you say '그는 안경을 쓰고 모자를 쓰고 있다'?",
        options: [
          { text: "He's wearing glasses and a hat.", why: "정답. 영어는 쓰다·입다·신다를 모두 wear로 표현합니다." },
          { text: "He's writing glasses and a hat.", why: "write는 '글을 쓰다'입니다." },
          { text: "He's using glasses and a hat.", why: "착용 상태는 use가 아니라 wear입니다." },
        ],
        answer: 0,
        feedback: fb("옷·모자·안경·신발·장신구를 착용한 상태는 모두 wear입니다.", "wear = 입다/쓰다/신다/끼다", "한국어 동사를 그대로 옮기지 말고 wear 하나로 기억하세요.", "She's wearing a ring.", "그녀는 반지를 끼고 있다."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:jeans"], sentence: "My jeans is too tight.",
        answers: ["My jeans are too tight"],
        feedback: fb("jeans는 항상 복수 명사라 동사도 are입니다.", "jeans / pants / shorts / glasses = 복수", "한 벌을 셀 때는 a pair of jeans.", "These shorts are comfortable.", "이 반바지는 편하다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:shoes"], sentence: "I bought a new pair of ___.",
        answers: ["shoes", "jeans"], traps: { shoe: "a pair of 뒤에는 복수 명사가 옵니다." },
        feedback: fb("a pair of는 두 부분으로 이루어진 물건을 셀 때 씁니다.", "a pair of + 복수 명사", "two pairs of socks(양말 두 켤레)처럼 pair에 -s를 붙여 셉니다.", "I need a pair of socks.", "양말 한 켤레가 필요해."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:dress"], prompt: "She's wearing a ___ to the wedding. (원피스)",
        options: [
          { text: "one-piece", why: "'원피스'는 콩글리시이고, one-piece는 영어로 수영복을 떠올리게 합니다." },
          { text: "dress", why: "정답. 원피스 = dress." },
          { text: "shirt", why: "shirt는 셔츠입니다." },
        ],
        answer: 1,
        feedback: fb("한 벌로 된 여성복은 영어로 dress입니다.", "원피스 = dress", "와이셔츠(shirt), 후드티(hoodie), 점퍼(jacket)도 함께 알아 두세요.", "That dress looks great on you.", "그 원피스 너한테 정말 잘 어울려."),
      },
      {
        id: `${U}-l5-e5`, type: "order", tags: ["vocab:jacket"], ko: "밖이 추우니까 재킷 입어.",
        words: ["Put", "on", "your", "jacket", "because", "it's", "cold", "outside"], answers: ["Put on your jacket because it's cold outside"],
        feedback: fb("입는 '동작'은 put on, 입고 있는 '상태'는 wear입니다.", "put on (동작) / wear (상태)", "벗는 동작은 take off입니다.", "Take off your shoes, please.", "신발을 벗어 주세요."),
      },
      {
        id: `${U}-l5-e6`, type: "fill", tags: ["vocab:shirt"], sentence: "He's wearing a white ___ and a tie.",
        answers: ["shirt"], traps: { "Y-shirt": "Y-shirt는 콩글리시입니다. 영어로는 shirt 또는 dress shirt.", "T-shirt": "넥타이와 함께 입는 것은 칼라가 있는 셔츠입니다." },
        feedback: fb("넥타이와 함께 입는 와이셔츠는 영어로 shirt(dress shirt)입니다.", "와이셔츠 = shirt", "/ɜːr/ 모음은 혀를 말며 [셔-ㄹ트]처럼 냅니다.", "Can you iron my shirt?", "내 셔츠 좀 다려 줄래?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:wear", "grammar:present-continuous"], source: "그녀는 청바지에 검은 재킷을 입고 있다.",
        answers: ["She's wearing jeans and a black jacket", "She is wearing jeans and a black jacket", "She's wearing blue jeans and a black jacket"],
        feedback: fb("지금 입고 있는 상태는 is wearing. jeans는 복수라 a 없이, jacket은 a black jacket.", "She's wearing … and a …", "색깔 형용사는 명사 바로 앞: a black jacket.", "He's wearing a grey hoodie.", "그는 회색 후드티를 입고 있다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present simple or continuous?", titleKo: "현재 vs 현재진행",
    objective: "평소의 습관(현재시제)과 지금·요즘의 일(현재진행형)을 구별하고, 신호어(usually / now)로 시제를 고릅니다.",
    grammarTopicId: "present-continuous",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:simple-vs-continuous"], prompt: "I usually ___ to work, but today I'm taking the bus.",
        options: [
          { text: "walk", why: "정답. usually = 평소 습관 → 현재시제." },
          { text: "am walking", why: "usually는 습관의 신호라 진행형과 어울리지 않습니다." },
          { text: "walking", why: "be동사 없이 -ing만 쓸 수 없습니다." },
        ],
        answer: 0,
        feedback: fb("평소(usually)와 오늘(today)이 대조되는 문장입니다. 평소는 현재시제, 오늘은 진행형.", "usually → 현재 / today, now → 진행형", "신호어를 먼저 찾고 시제를 고르세요.", "He usually drives, but he's cycling today.", "그는 보통 운전하지만 오늘은 자전거를 탄다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:simple-vs-continuous"], sentence: "Shh! The children ___ (sleep).",
        answers: ["are sleeping", "'re sleeping"], traps: { sleep: "Shh!는 지금 일어나는 일을 가리키는 신호입니다. 진행형이 필요합니다.", "is sleeping": "children은 복수입니다." },
        feedback: fb("Shh!, Look!, Listen!은 지금 진행 중인 일을 말할 때 쓰는 신호입니다.", "Shh! + 진행형", "children은 child의 복수형이라 are.", "Look! It's snowing.", "봐! 눈 와."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:simple-vs-continuous"], sentence: "My father is working at a bank.",
        answers: ["My father works at a bank"],
        feedback: fb("영구적인 직업은 현재시제로 말합니다. 진행형은 '요즘 잠시 그곳에서 일하는 중'이라는 뜻이 됩니다.", "직업 = 현재시제", "임시직이라면 진행형도 맞지만, 일반적인 직업 소개는 현재시제입니다.", "She teaches math at a high school.", "그녀는 고등학교에서 수학을 가르친다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:simple-vs-continuous", "grammar:stative-verbs"], prompt: "Which is correct?",
        options: [
          { text: "I'm not understanding this word.", why: "understand는 상태동사라 진행형으로 쓰지 않습니다." },
          { text: "I don't understand this word.", why: "정답." },
          { text: "I'm not understand this word.", why: "be와 동사원형을 함께 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("understand, know, believe 같은 '생각·지식' 동사는 진행형으로 쓰지 않습니다.", "상태동사 → 현재시제", "지금 이해가 안 되더라도 I don't understand.", "Do you know the answer?", "답 알아?"),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:simple-vs-continuous"], sentence: "We ___ (go) to the gym three times a week.",
        answers: ["go"], traps: { "are going": "three times a week는 반복 습관의 신호입니다.", goes: "주어 We에는 -s를 붙이지 않습니다." },
        feedback: fb("빈도 표현(three times a week)은 습관이므로 현재시제.", "빈도 표현 → 현재시제", "every day, on Mondays도 같은 신호입니다.", "I call my mom every Sunday.", "나는 일요일마다 엄마에게 전화한다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:simple-vs-continuous"], ko: "그녀는 보통 커피를 마시는데 오늘은 차를 마시고 있다.",
        words: ["She", "usually", "drinks", "coffee", "but", "today", "she's", "drinking", "tea"], answers: ["She usually drinks coffee but today she's drinking tea"],
        feedback: fb("한 문장 안에서 평소(drinks)와 오늘(is drinking)을 대조합니다.", "usually + 현재 / today + 진행형", "두 시제를 대비하는 문장은 시험과 회화에 모두 자주 나옵니다.", "I usually cook, but tonight we're eating out.", "보통은 내가 요리하지만 오늘 밤은 외식한다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:simple-vs-continuous"], source: "나는 서울에 살지만, 이번 달에는 부산에서 지내고 있어.",
        answers: ["I live in Seoul, but I'm staying in Busan this month", "I live in Seoul but I'm staying in Busan this month", "I live in Seoul, but this month I'm staying in Busan", "I live in Seoul, but I am staying in Busan this month"],
        feedback: fb("영구적인 거주는 live(현재), 일시적인 체류는 be staying(진행형).", "live (영구) / be staying (일시)", "this month가 일시적이라는 신호입니다.", "He lives in LA, but he's working in Tokyo this year.", "그는 LA에 살지만 올해는 도쿄에서 일하고 있다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a message from a friend", titleKo: "읽기: 친구의 메시지",
    objective: "기차 안에서 보낸 메시지를 읽고 지금 일어나는 일(진행형)과 배경 정보를 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:present-continuous"], passage: MESSAGE, question: "Where is Jiho now?",
        options: [
          { text: "At a wedding", why: "결혼식은 가는 목적지입니다." },
          { text: "On a train", why: "정답: 'I'm writing this on the train.'" },
          { text: "At home in Busan", why: "부산으로 가는 중입니다." },
        ],
        answer: 1,
        feedback: fb("I'm writing this on the train = 기차 안에서 이걸 쓰고 있다.", "on the train", "교통수단 '안에'는 on the train/bus/plane, 자동차는 in the car.", "I'm sitting in the car.", "차 안에 앉아 있다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:present-continuous"], passage: MESSAGE, question: "What are the two kids doing?",
        options: [
          { text: "Sleeping", why: "자고 있는 사람은 옆자리 남자입니다." },
          { text: "Reading a novel", why: "소설을 읽는 사람은 지호입니다." },
          { text: "Playing a game on a phone", why: "정답: 'two kids behind me are playing a game on a phone.'" },
        ],
        answer: 2,
        feedback: fb("주어(two kids)와 진행형 동사(are playing)를 짝지어 읽으세요.", "two kids … are playing", "여러 사람의 동작이 나오면 '누가 무엇을' 표로 정리하면 좋습니다.", "Two dogs are running in the park.", "개 두 마리가 공원에서 뛰고 있다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: MESSAGE, question: "Why is Jiho going to Busan?",
        options: [
          { text: "For work", why: "이번 주에는 일하지 않는다고 합니다." },
          { text: "For a wedding", why: "정답: 'for my cousin's wedding.'" },
          { text: "To see the rain", why: "비 이야기는 창밖 풍경 묘사입니다." },
        ],
        answer: 1,
        feedback: fb("for + 명사는 목적·이유를 나타냅니다: for my cousin's wedding.", "go to … for + 목적", "목적은 to + 동사로도 말합니다: to see my cousin.", "I'm going to Jeju for a conference.", "학회 때문에 제주에 간다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:simple-vs-continuous"], passage: MESSAGE, question: "Which is TRUE?",
        options: [
          { text: "Jiho is working this week.", why: "'I'm not working this week'라고 합니다." },
          { text: "It's raining a little outside.", why: "정답." },
          { text: "The train is almost empty.", why: "기차는 아주 붐빈다(very full)고 합니다." },
        ],
        answer: 1,
        feedback: fb("It's raining은 지금 내리고 있는 비를 말합니다. 날씨도 진행형으로 자주 씁니다.", "It's raining / snowing", "부정 진행형(I'm not working)도 꼼꼼히 확인하세요.", "It's snowing in the mountains.", "산에 눈이 내리고 있다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:present-continuous"], source: "What are you doing this weekend?",
        answers: ["이번 주말에 뭐 해", "이번 주말에 뭐 할 거야", "이번 주말에 뭐 하니", "이번 주말에 뭐 하세요"],
        feedback: fb("현재진행형은 이미 정해진 가까운 미래 계획을 물을 때도 씁니다.", "What are you doing + 미래 시간?", "한국어로는 '뭐 해?' / '뭐 할 거야?'가 자연스럽습니다.", "I'm meeting Jun on Saturday.", "토요일에 준을 만나."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: a phone call", titleKo: "듣기: 전화 통화",
    objective: "짧은 전화 통화를 듣고 상대가 지금 무엇을 하고 있는지, 왜 통화가 어려운지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:present-continuous"],
        audio: "Hi, are you busy right now?", answers: ["Hi, are you busy right now?", "Hi are you busy right now"],
        feedback: fb("right now는 [라잇나우]로 이어지고, 강세는 busy에 옵니다.", "Are you busy right now?", "통화 시작에 자주 쓰는 질문입니다.", "Are you free now?", "지금 시간 돼?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:present-continuous"],
        audio: "Sorry, I'm cooking. Can I call you back in ten minutes?", options: ["The speaker is eating out.", "The speaker is cooking and will call back.", "The speaker is driving."], answers: ["The speaker is cooking and will call back."],
        feedback: fb("I'm cooking(지금 요리 중) + call you back(다시 전화하다).", "call someone back = 다시 전화하다", "Can I call you back?은 통화를 미룰 때 가장 자연스러운 표현입니다.", "I'll call you back later.", "나중에 다시 전화할게."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:present-continuous"],
        audio: "We're having dinner at my aunt's house.", answers: ["We're having dinner at my aunt's house", "We are having dinner at my aunt's house"],
        feedback: fb("have가 '먹다'라는 동작이면 진행형이 가능합니다. aunt's house = 이모 댁.", "be having dinner", "소유의 have(I have a car)는 진행형 불가, 동작의 have는 가능.", "I'm having a great time.", "정말 즐거운 시간을 보내고 있어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:present-continuous"],
        audio: "Is Minsu there? No, he isn't. He's playing soccer in the park.", options: ["Minsu is at home.", "Minsu is playing soccer.", "Minsu is watching soccer."], answers: ["Minsu is playing soccer."],
        feedback: fb("He's playing soccer = 축구를 하고 있다. watching(보는 중)과 구별하세요.", "play soccer / watch soccer", "동사 하나로 의미가 완전히 달라지니 동사에 집중하세요.", "She's playing the piano.", "그녀는 피아노를 치고 있다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:present-continuous"],
        audio: "I'm not sleeping. I'm just resting.", answers: ["I'm not sleeping. I'm just resting", "I am not sleeping. I am just resting", "I'm not sleeping, I'm just resting"],
        feedback: fb("I'm not + -ing 부정 진행형과 just(그냥)를 정확히 들어야 합니다.", "I'm not …ing. I'm just …ing.", "just는 '그냥, 단지'라는 뜻으로 구어에서 아주 자주 씁니다.", "I'm not angry. I'm just tired.", "화난 게 아니라 그냥 피곤해."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous"],
        target: "Sorry, are you busy? Can I call you later?", promptKo: "지금 하고 있는 일을 말하고, 나중에 통화하자고 답하세요.",
        requirements: [
          { pattern: "\\b(i'm|i am)\\s+\\w+ing\\b", label: "I'm + -ing" },
          { pattern: "\\b(later|call you back|in \\w+ minutes)\\b", label: "나중에 (later / call you back)" },
        ],
        feedback: fb("상황 설명(I'm …ing) + 제안(Call me later / I'll call you back)이면 자연스러운 대답입니다.", "I'm …ing. I'll call you back.", "Sorry를 덧붙이면 더 부드럽습니다.", "Yes, I'm working. Can I call you back later?", "응, 일하는 중이야. 이따 다시 전화해도 될까?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: a photo description", titleKo: "쓰기: 사진 묘사",
    objective: "사진 한 장을 보는 것처럼 장소·사람·동작·옷차림을 현재진행형으로 5문장 정도 묘사합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:present-continuous"], sentence: "In the photo, a woman sit on a bench.",
        answers: ["In the photo, a woman is sitting on a bench", "In the photo a woman is sitting on a bench"],
        feedback: fb("사진 속 동작은 진행형으로 묘사합니다: is sitting(t 겹침).", "is sitting", "sit → sitting: 자음을 겹쳐 씁니다.", "In the photo, a man is running.", "사진 속에서 한 남자가 달리고 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "vocab:wear"], ko: "그는 파란 셔츠를 입고 웃고 있다.",
        words: ["He's", "wearing", "a", "blue", "shirt", "and", "smiling"], answers: ["He's wearing a blue shirt and smiling"],
        feedback: fb("한 주어의 두 동작은 and로 연결하고, 두 번째 is는 생략할 수 있습니다.", "He's wearing … and smiling.", "옷차림 + 표정을 함께 쓰면 묘사가 생생해집니다.", "She's holding a cup and laughing.", "그녀는 컵을 들고 웃고 있다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:present-continuous"],
        prompt: "Imagine a photo of a park on a Sunday. Describe it in about 5 sentences.",
        promptKo: "일요일 공원 사진을 떠올리고 5문장 정도로 묘사하세요. There is/are 1개, 세 사람(무리) 이상의 동작을 진행형으로, 옷차림(wearing) 1개를 넣으세요.",
        minWords: 35,
        requirements: [
          { pattern: "\\b(there is|there's|there are)\\b", label: "There is / There are" },
          { pattern: "\\b(is|are|'s|'re) \\w+ing\\b[\\s\\S]*\\b(is|are|'s|'re) \\w+ing\\b[\\s\\S]*\\b(is|are|'s|'re) \\w+ing\\b", label: "진행형 세 번 이상" },
          { pattern: "\\bwearing\\b", label: "wearing (옷차림)" },
        ],
        sample: "It's a sunny Sunday in the park. There are a lot of people here. A man is running with his dog. Two girls are sitting on the grass and eating sandwiches. An old woman is reading a book on a bench. She's wearing a yellow hat. Some kids are playing soccer.",
        feedback: fb("사진 묘사는 전체 장면(There are…) → 사람별 동작(is …ing) → 옷차림·세부 순서로 쓰면 좋습니다.", "There are … / A man is …ing / She's wearing …", "be동사를 빼먹지 않았는지, -ing 철자가 맞는지 점검하세요.", "A boy is flying a kite.", "한 소년이 연을 날리고 있다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 6 exam", titleKo: "6단원 시험",
    objective: "현재진행형, 현재 vs 진행형, 일상 동작·옷 어휘, -ing 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:ing-spelling"], sentence: "She is ___ (write) a letter.",
        answers: ["writing"], traps: { writeing: "묵음 e는 빼고 -ing를 붙입니다.", writting: "write는 장모음이라 t를 겹치지 않습니다." },
        feedback: fb("write → writing (e 빼기). 장모음 /aɪ/라 자음을 겹치지 않습니다.", "write → writing", "비교: sit → sitting (짧은 모음).", "He's making a cake.", "그는 케이크를 만들고 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:simple-vs-continuous"], prompt: "Look! It ___.",
        options: [
          { text: "snows", why: "Look!은 지금 일어나는 일이므로 진행형이 필요합니다." },
          { text: "is snowing", why: "정답." },
          { text: "snowing", why: "be동사가 빠졌습니다." },
        ],
        answer: 1,
        feedback: fb("Look!, Listen!은 지금 진행 중인 일의 신호입니다.", "Look! + 진행형", "날씨 동사도 진행형으로 자주 씁니다: It's raining.", "Listen! Someone is crying.", "들어 봐! 누가 울고 있어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:present-continuous", "grammar:stative-verbs"], sentence: "I'm liking this song.",
        answers: ["I like this song"],
        feedback: fb("like는 상태동사라 진행형으로 쓰지 않습니다(광고 문구 I'm lovin' it은 예외적인 말장난).", "like → 현재시제", "know, want, need, understand도 같은 그룹입니다.", "I love this place.", "여기 정말 좋다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:wait"], sentence: "Who are you waiting ___?",
        answers: ["for"], traps: { to: "wait 뒤에는 for." },
        feedback: fb("wait for에서 의문사 질문을 만들면 for가 문장 끝에 남습니다.", "Who are you waiting for?", "전치사가 끝에 남는 것은 영어 질문에서 자연스럽습니다.", "What are you looking at?", "뭘 보고 있어?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:wear"], prompt: "'그녀는 운동화를 신고 있다' is…",
        options: [
          { text: "She's putting sneakers.", why: "put on은 신는 동작이고, on도 빠졌습니다." },
          { text: "She's wearing sneakers.", why: "정답. 착용 상태 = wear." },
          { text: "She's shoeing sneakers.", why: "shoe를 동사로 이렇게 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("신고 있는 상태는 wear입니다.", "wear (상태) / put on (동작)", "신발·옷·안경 모두 wear.", "He's wearing a cap.", "그는 모자를 쓰고 있다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:present-continuous"], instruction: "밑줄 친 부분(a book)을 묻는 What 의문문으로 바꾸세요.",
        source: "She is reading a book.", answers: ["What is she reading?", "What's she reading?"],
        feedback: fb("What + be + 주어 + -ing?", "What is she reading?", "대답이 될 부분을 What으로 바꾸고 be를 주어 앞으로.", "Where are they going?", "그들은 어디 가고 있어?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["pron:ing", "listening"],
        audio: "They're singing.", options: ["They're sinning.", "They're singing."], answers: ["They're singing."],
        feedback: fb("singing은 /ŋ/(ㅇ 받침)이 두 번, sinning은 /n/(ㄴ 받침)입니다.", "/ŋ/ vs /n/", "받침 소리 차이에 집중하세요.", "The birds are singing.", "새들이 노래하고 있다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: MESSAGE, question: "What is Jiho reading right now?",
        options: [
          { text: "A message from Sora", why: "지호는 소라에게 메시지를 쓰고 있습니다." },
          { text: "A mystery novel", why: "정답: 'Right now I'm reading a mystery novel.'" },
          { text: "A wedding card", why: "결혼식(wedding)은 부산에 가는 이유일 뿐입니다. 읽고 있는 것은 reading a mystery novel입니다." },
        ],
        answer: 1,
        feedback: fb("Right now가 바로 지금 하는 일을 알려 줍니다.", "Right now I'm reading …", "right now는 진행형과 가장 잘 어울리는 신호어입니다.", "Right now I'm studying.", "지금은 공부하고 있어."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:ing"],
        target: "I'm working this morning and running this evening.",
        feedback: fb("working, morning, running, evening 모두 /ŋ/로 끝납니다. 끝에 '그'를 붙이지 마세요.", "-ing = /ɪŋ/", "and running은 [앤러닝]으로 이어 말하세요.", "She's shopping this morning.", "그녀는 오늘 아침 쇼핑 중이다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:simple-vs-continuous"], source: "나는 보통 집에서 일하지만, 오늘은 카페에서 일하고 있어.",
        answers: ["I usually work at home, but today I'm working at a café", "I usually work at home but today I'm working at a cafe", "I usually work from home, but today I'm working at a café", "I usually work from home, but today I'm working at a cafe", "I usually work at home, but I'm working at a café today"],
        feedback: fb("평소(usually) → work, 오늘(today) → am working.", "usually work / today I'm working", "두 시제를 한 문장에서 대비하는 대표 문장입니다.", "I usually walk, but today I'm driving.", "보통은 걷지만 오늘은 운전하고 있어."),
      },
    ],
  },
];
