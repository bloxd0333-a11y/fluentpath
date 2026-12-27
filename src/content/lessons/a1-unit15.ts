import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u15";

const BLOG =
  "MY LAZY-BUSY WEEKEND\nOn Saturday I stayed in bed until eleven. Then I cleaned my flat and washed all my clothes. In the afternoon my friend Sora invited me to a picnic by the river. We walked for an hour, chatted, and watched the boats. We didn't stay late because it started to rain.\nOn Sunday I visited the new science museum with my little brother. He loved the space room, but he hated the long queue! We had noodles for lunch and got home at five. I didn't study at all this weekend… oops.";

export const a1Unit15: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Weekend activities", titleKo: "주말 활동",
    objective: "relax, invite, chat, walk, picnic, museum 같은 주말 활동 단어를 익히고 과거형으로 바꿔 말합니다.",
    vocabIds: ["relax", "invite", "chat", "walk", "picnic", "museum"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:picnic"], prompt: "Which is correct?",
        options: [
          { text: "We made a picnic in the park.", why: "소풍은 have a picnic." },
          { text: "We had a picnic in the park.", why: "정답." },
          { text: "We did a picnic in the park.", why: "소풍은 have a picnic." },
        ],
        answer: 1,
        feedback: fb("소풍을 하다 = have a picnic / go on a picnic.", "have a picnic", "had는 have의 과거형.", "We had a barbecue on Sunday.", "일요일에 바비큐를 했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:invite"], sentence: "Jun ___ (invite) us to his house for dinner last Friday.",
        answers: ["invited"], traps: { invite: "last Friday는 과거입니다.", inviteed: "e로 끝나면 -d만 붙입니다." },
        feedback: fb("e로 끝나는 동사 + -d: invite → invited.", "invited", "invite someone to/for ….", "She invited me to the wedding.", "그녀가 결혼식에 초대해 줬다."),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:chat"], sentence: "We chated for hours.",
        answers: ["We chatted for hours"],
        feedback: fb("'단모음 + 자음'으로 끝나면 자음을 겹칩니다: chat → chatted.", "chat → chatted", "stop → stopped, plan → planned.", "We chatted online.", "우리는 온라인으로 수다를 떨었다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:museum"], prompt: "Where is the stress in 'museum'?",
        options: [
          { text: "MU-se-um", why: "첫 음절 MU를 강하게 읽은 형태입니다. museum은 둘째 음절 SE에 강세가 있습니다." },
          { text: "mu-SE-um", why: "정답." },
          { text: "mu-se-UM", why: "마지막 음절이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("museum = /mjuˈziːəm/, 가운데 강세.", "mu-SE-um", "한국어 '뮤지엄'과 리듬이 다릅니다.", "We went to the mu-SE-um.", "우리는 박물관에 갔다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:walk"], sentence: "After dinner, we went for a ___ by the river.",
        answers: ["walk"], traps: { walking: "go for a walk가 고정 표현입니다.", work: "work는 '일'입니다." },
        feedback: fb("산책하러 가다 = go for a walk.", "go for a walk", "go for a run / a swim도 같은 모양.", "Let's go for a walk.", "산책하러 가자."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:relax"], ko: "일요일에 나는 집에서 쉬었어.",
        words: ["On", "Sunday", "I", "relaxed", "at", "home"], answers: ["On Sunday I relaxed at home", "I relaxed at home on Sunday"],
        feedback: fb("relax → relaxed. at home에는 관사가 없습니다.", "I relaxed at home.", "시간 표현은 앞이나 끝에.", "I relaxed by the pool.", "수영장 옆에서 쉬었어."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:museum"], source: "토요일에 남동생이랑 박물관에 갔어.",
        answers: ["I went to a museum with my brother on Saturday", "I went to the museum with my brother on Saturday", "I visited a museum with my brother on Saturday", "I visited the museum with my brother on Saturday", "On Saturday I went to the museum with my brother", "On Saturday I visited a museum with my younger brother", "I went to the museum with my younger brother on Saturday", "On Saturday I went to a museum with my brother"],
        feedback: fb("go → went (불규칙), visit → visited (규칙).", "went to / visited a museum", "누구와: with + 사람.", "I visited my grandma on Sunday.", "일요일에 할머니 댁에 갔어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Past simple: regular verbs", titleKo: "규칙동사 과거형",
    objective: "-ed 철자 규칙(-d, -ied, 자음 겹침)에 맞게 규칙동사 과거형을 만들고, 모든 주어에 같은 모양으로 씁니다.",
    grammarTopicId: "past-simple-regular",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:past-simple-regular"], sentence: "Last night I ___ (watch) a documentary.",
        answers: ["watched"], traps: { watch: "last night은 과거입니다.", watchd: "watch에는 -ed." },
        feedback: fb("규칙동사 과거 = 동사 + -ed.", "watch → watched", "발음은 /wɑːtʃt/, 1음절.", "I cooked pasta.", "파스타를 만들었다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:past-simple-regular"], sentence: "She ___ (study) for six hours yesterday.",
        answers: ["studied"], traps: { studyed: "자음 + y → -ied.", studies: "yesterday는 과거입니다." },
        feedback: fb("자음 + y로 끝나면 y → i + ed.", "study → studied", "모음 + y(play)는 그대로 played.", "He tried sushi for the first time.", "그는 처음으로 초밥을 먹어 봤다."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:past-simple-regular"], prompt: "Which past form is spelled correctly?",
        options: [
          { text: "stoped", why: "단모음 + 자음 → 자음을 겹칩니다." },
          { text: "stopped", why: "정답." },
          { text: "stopt", why: "철자 규칙에 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("stop처럼 '짧은 모음 + 자음 하나'로 끝나면 자음을 겹칩니다.", "stop → stopped", "visit(강세가 앞)은 visited로 겹치지 않습니다.", "The bus stopped suddenly.", "버스가 갑자기 멈췄다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:past-simple-regular"], sentence: "My brother playyed football and I danceed.",
        answers: ["My brother played football and I danced", "My brother played football, and I danced"],
        feedback: fb("play → played(모음 + y), dance → danced(e로 끝나면 -d).", "played / danced", "규칙을 하나씩 적용하세요.", "We played cards and laughed a lot.", "우리는 카드놀이를 하며 많이 웃었다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:past-simple-regular"], instruction: "yesterday를 넣어 과거형 문장으로 바꾸세요.",
        source: "He works late.", answers: ["He worked late yesterday", "Yesterday he worked late"],
        feedback: fb("works → worked. 과거에는 3인칭 -s가 없습니다.", "He worked late yesterday.", "-s와 -ed를 함께 붙이지 않습니다.", "She lives in Paris. → She lived in Paris.", "그녀는 파리에 산다 → 살았다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:past-simple-regular"], ko: "우리는 작년에 일본 여행을 계획했어.",
        words: ["We", "planned", "a", "trip", "to", "Japan", "last", "year"], answers: ["We planned a trip to Japan last year", "Last year we planned a trip to Japan"],
        feedback: fb("plan → planned(자음 겹침). last year는 전치사 없이.", "planned a trip", "trip to + 장소.", "We booked a hotel last week.", "지난주에 호텔을 예약했다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-simple-regular"], source: "그녀는 어제 나에게 전화해서 30분 동안 이야기했어.",
        answers: ["She called me yesterday and talked for thirty minutes", "She called me yesterday and we talked for thirty minutes", "Yesterday she called me and talked for thirty minutes", "She called me yesterday and talked for 30 minutes", "She phoned me yesterday and talked for thirty minutes", "Yesterday she called me and we talked for thirty minutes"],
        feedback: fb("두 동사 모두 과거: called, talked.", "called … and talked …", "한국어처럼 마지막만 과거로 하지 마세요.", "He cleaned his room and washed the car.", "그는 방을 치우고 세차했다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: -ed endings", titleKo: "발음: -ed 세 가지",
    objective: "-ed를 앞소리에 따라 /t/, /d/, /ɪd/로 구별해 발음하고, 모음을 덧붙이지 않는 연습을 합니다.",
    pronunciationId: "ed-endings",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:ed-endings"], prompt: "How many syllables does 'walked' have?",
        options: [
          { text: "1 — /wɔːkt/", why: "정답. -ed가 /t/로 붙습니다." },
          { text: "2 — /wɔːk-ɪd/", why: "/ɪd/는 t, d 뒤에서만." },
          { text: "3", why: "walk + /t/ = 1음절." },
        ],
        answer: 0,
        feedback: fb("무성음 /k/ 뒤 -ed는 /t/, 음절이 늘지 않습니다.", "walked = [웍트]", "[워크드]로 늘리지 마세요.", "I talked to her.", "그녀와 이야기했다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:ed-endings"], prompt: "Which word ends in /ɪd/?",
        options: [
          { text: "played", why: "played는 유성음 뒤라 /d/로 끝납니다. /ɪd/는 t나 d로 끝나는 동사 뒤에서만 납니다." },
          { text: "wanted", why: "정답. t 뒤 → /ɪd/." },
          { text: "watched", why: "watched는 무성음 /tʃ/ 뒤라 /t/로 끝납니다. /ɪd/는 t나 d로 끝나는 동사 뒤에서만 납니다." },
        ],
        answer: 1,
        feedback: fb("t나 d로 끝나는 동사만 /ɪd/로 한 음절이 늘어납니다.", "want → WANT-ed", "visited, needed, decided도 /ɪd/.", "I needed help.", "도움이 필요했다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:ed-endings", "listening"],
        audio: "visited", options: ["/t/", "/d/", "/ɪd/"], answers: ["/ɪd/"],
        feedback: fb("visit은 t로 끝나므로 visited = /ˈvɪzɪtɪd/.", "VIS-it-ed", "음절이 하나 늘어난 게 들리면 /ɪd/.", "We visited Rome.", "우리는 로마를 방문했다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:ed-endings", "listening"],
        audio: "cleaned", options: ["/t/", "/d/", "/ɪd/"], answers: ["/d/"],
        feedback: fb("/n/은 유성음 → -ed도 유성 /d/.", "cleaned = [클린드]", "목이 울리는 소리 뒤에는 /d/.", "I cleaned the kitchen.", "부엌을 청소했다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:ed-endings", "speaking"],
        target: "I walked, I played, I visited.",
        feedback: fb("/t/ – /d/ – /ɪd/ 세 가지를 차례로.", "walked /t/ · played /d/ · visited /ɪd/", "walked와 played는 1음절, visited는 3음절.", "I stopped, I called, I waited.", "멈췄고, 전화했고, 기다렸어."),
      },
      {
        id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:ed-endings", "listening"],
        audio: "We watched a film and laughed a lot.", answers: ["We watched a film and laughed a lot", "We watched a film and laughed a lot."],
        feedback: fb("watched /t/, laughed /t/(gh = /f/). 작은 /t/ 소리가 과거의 신호입니다.", "watched · laughed", "-ed를 놓치면 현재로 들립니다.", "We talked and laughed.", "우리는 이야기하고 웃었다."),
      },
      {
        id: `${U}-l3-e7`, type: "speak", mode: "repeat", tags: ["pron:ed-endings", "speaking"],
        target: "She decided to stay, so we waited for her.",
        feedback: fb("decided, waited 모두 /ɪd/. stay는 현재형 그대로.", "de-CID-ed · WAIT-ed", "/ɪd/ 음절은 약하고 짧게.", "He started and finished on time.", "그는 제시간에 시작하고 끝냈다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: how was your weekend?", titleKo: "말하기: 주말 어땠어?",
    objective: "지난 주말에 한 일을 과거형 동사로 순서대로 이야기하고, 상대에게 Did you …?로 질문합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:past-simple-regular"],
        target: "What did you do last weekend?",
        feedback: fb("What did you do는 [왓디쥬두]로 이어집니다.", "What did you DO last WEEK-end? ↘", "did you → [디쥬].", "Where did you go?", "어디 갔었어?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-regular"],
        target: "What did you do on Saturday?", promptKo: "토요일에 한 일 두 가지를 과거형 동사로 말하세요.",
        requirements: [
          { pattern: "\\b\\w+ed\\b|\\b(went|had|saw|ate|got|came|met|bought|made|did|took|read|slept)\\b", label: "과거형 동사" },
          { pattern: "\\b(and|then|after that)\\b", label: "and / then으로 두 가지" },
        ],
        feedback: fb("First I …, then I …로 순서를 이어 보세요.", "I cleaned my room and then I went shopping.", "모든 동사를 과거형으로.", "I relaxed at home and watched TV.", "집에서 쉬면서 TV를 봤어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-regular"],
        target: "I went to a new café on Sunday.", promptKo: "상대에게 그 카페가 마음에 들었는지 Did you …?로 물어보세요.",
        requirements: [
          { pattern: "^\\s*did you\\s+(like|enjoy|love|try|have|go)\\b", label: "Did you + 동사원형 …?" },
        ],
        feedback: fb("Did you + 동사원형? (liked ✗)", "Did you like it?", "끝을 올리세요 ↗.", "Did you enjoy the film?", "영화 재밌었어?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-regular"],
        target: "Did you study last weekend?", promptKo: "짧은 대답(Yes, I did / No, I didn't)으로 시작하고, 대신 한 일을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i did|no,? i didn't|no,? i did not)\\b", label: "짧은 대답" },
          { pattern: "\\b\\w+ed\\b|\\b(went|had|saw|ate|got|came|met|bought|made|took|slept)\\b", label: "과거형 동사로 덧붙이기" },
        ],
        feedback: fb("No, I didn't. I relaxed instead.", "No, I didn't. I …ed.", "instead = 대신에.", "Yes, I did. I studied for three hours.", "응. 세 시간 공부했어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-regular"],
        target: "Tell me one thing you didn't do last weekend.", promptKo: "지난 주말에 하지 않은 일을 didn't + 동사원형으로 말하세요.",
        requirements: [
          { pattern: "\\b(didn't|did not)\\s+(?!\\w+ed\\b)\\w+", label: "didn't + 동사원형" },
        ],
        feedback: fb("didn't 뒤에는 원형: I didn't clean (cleaned ✗).", "I didn't …", "과거 표시는 did 한 번만.", "I didn't go out.", "밖에 안 나갔어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-simple-regular"],
        audio: "I wanted to go hiking, but it rained, so I stayed home and baked cookies.", options: ["The speaker went hiking.", "The speaker stayed home and baked.", "It didn't rain."], answers: ["The speaker stayed home and baked."],
        feedback: fb("wanted to go(계획) → but it rained → stayed home and baked.", "wanted … but … so …", "but 뒤에서 계획이 바뀝니다.", "I wanted to swim, but the pool was closed.", "수영하고 싶었는데 수영장이 닫혀 있었어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Common irregular verbs", titleKo: "기초 불규칙동사",
    objective: "가장 자주 쓰는 불규칙동사 과거형 went, saw, had, ate, got, came을 익히고 자연스러운 짝과 함께 씁니다.",
    vocabIds: ["went", "saw", "had", "ate", "got", "came"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:went"], prompt: "What is the past of 'go'?",
        options: [
          { text: "goed", why: "go는 불규칙동사입니다." },
          { text: "went", why: "정답." },
          { text: "gone", why: "gone은 과거분사(have gone)입니다." },
        ],
        answer: 1,
        feedback: fb("go – went – gone.", "went", "부정·의문에서는 go: Did you go?", "We went to the beach.", "우리는 해변에 갔다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:had"], sentence: "We ___ a great time at the festival.",
        answers: ["had"], traps: { haved: "have의 과거는 had.", have: "과거 이야기입니다." },
        feedback: fb("즐거운 시간을 보냈다 = had a great time.", "had a great time", "have breakfast → had breakfast.", "Did you have fun? — Yes, we had a lot of fun.", "재밌었어? — 응, 정말 재밌었어."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:ate"], sentence: "I eated kimchi stew for lunch.",
        answers: ["I ate kimchi stew for lunch"],
        feedback: fb("eat – ate – eaten. ate는 eight와 같은 발음.", "ate", "-ed를 붙이지 않는 동사입니다.", "We ate out last night.", "어젯밤 외식했어."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:got"], prompt: "\"We ___ home at midnight.\"",
        options: [
          { text: "got", why: "정답. get home = 집에 도착하다." },
          { text: "got to", why: "home 앞에는 to를 쓰지 않습니다." },
          { text: "getted", why: "get의 과거는 got." },
        ],
        answer: 0,
        feedback: fb("get home / get there: to 없이.", "got home", "get to + 장소: got to the station.", "What time did you get home?", "몇 시에 집에 왔어?"),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:saw"], sentence: "I ___ (see) your sister at the supermarket yesterday.",
        answers: ["saw"], traps: { seed: "see의 과거는 saw.", seen: "seen은 과거분사입니다." },
        feedback: fb("see – saw – seen.", "saw", "과거 문장에는 saw.", "Did you see the news?", "뉴스 봤어?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:came"], ko: "내 친구들이 토요일에 놀러 왔어.",
        words: ["My", "friends", "came", "over", "on", "Saturday"], answers: ["My friends came over on Saturday", "On Saturday my friends came over"],
        feedback: fb("come over = (집에) 놀러 오다. come → came.", "came over", "요일 앞 on.", "My aunt came over for dinner.", "이모가 저녁 먹으러 오셨어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:got", "vocab:went"], source: "나는 늦게 일어나서 오후에 쇼핑하러 갔어.",
        answers: ["I got up late and went shopping in the afternoon", "I got up late, and I went shopping in the afternoon", "I woke up late and went shopping in the afternoon", "I got up late and I went shopping in the afternoon", "I got up late, so I went shopping in the afternoon", "I woke up late, and I went shopping in the afternoon"],
        feedback: fb("get up → got up, go shopping → went shopping.", "got up late / went shopping", "in the afternoon.", "I got up early and went running.", "일찍 일어나서 달리기를 했어."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "did and didn't", titleKo: "did 의문문과 부정문",
    objective: "과거 부정문(didn't + 원형)과 의문문(Did + 주어 + 원형), 짧은 대답, 의문사 + did 질문을 정확히 만듭니다.",
    grammarTopicId: "past-simple-regular",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:did"], sentence: "I didn't watched the match.",
        answers: ["I didn't watch the match", "I did not watch the match"],
        feedback: fb("didn't 뒤에는 원형.", "didn't watch", "과거 표시는 did가 이미 했습니다.", "She didn't like the soup.", "그녀는 수프를 좋아하지 않았다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:did"], sentence: "___ you enjoy the trip?",
        answers: ["Did"], traps: { Do: "과거 일을 묻고 있습니다(the trip).", Were: "enjoy는 일반동사라 Did." },
        feedback: fb("과거 Yes/No 질문: Did + 주어 + 원형?", "Did you enjoy …?", "끝을 올리세요.", "Did they arrive on time?", "그들은 제시간에 도착했어?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:did"], prompt: "\"Did your sister call you?\" — \"No, ___.\"",
        options: [
          { text: "she didn't", why: "정답." },
          { text: "she doesn't", why: "과거 질문에는 didn't." },
          { text: "she didn't call", why: "짧은 대답에서는 동사를 반복하지 않습니다." },
        ],
        answer: 0,
        feedback: fb("Did …? — Yes, she did. / No, she didn't.", "No, she didn't.", "짧은 대답은 did로 받습니다.", "Did it snow? — Yes, it did.", "눈 왔어? — 응."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:did"], instruction: "부정문으로 바꾸세요.",
        source: "He cooked dinner.", answers: ["He didn't cook dinner", "He did not cook dinner"],
        feedback: fb("cooked → didn't cook.", "He didn't cook …", "3인칭이어도 didn't.", "We didn't stay long.", "우리는 오래 있지 않았다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:did", "grammar:wh-questions"], instruction: "밑줄 친 부분(at a hotel)을 묻는 질문을 만드세요.",
        source: "They stayed at a hotel.", answers: ["Where did they stay?", "Where did they stay"],
        feedback: fb("장소 → Where + did + 주어 + 원형.", "Where did they stay?", "stayed → did … stay.", "What did you buy?", "뭐 샀어?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:did"], prompt: "Which question is correct?",
        options: [
          { text: "Did you went to the party?", why: "Did 뒤에는 원형 go." },
          { text: "Did you go to the party?", why: "정답." },
          { text: "Were you go to the party?", why: "be동사와 동사원형을 함께 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("불규칙동사도 Did 뒤에서는 원형.", "Did you go …?", "went는 긍정문에서만.", "Did you see it?", "그거 봤어?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:did"], source: "어젯밤에 숙제 안 했어?",
        answers: ["Didn't you do your homework last night?", "Did you not do your homework last night?", "Didn't you do the homework last night?", "Didn't you do your homework last night"],
        feedback: fb("부정 의문문: Didn't you + 원형?", "Didn't you do …?", "놀람이나 확인의 느낌이 있습니다.", "Didn't you call her?", "그녀한테 전화 안 했어?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a weekend blog", titleKo: "읽기: 주말 블로그",
    objective: "주말 일상을 적은 블로그 글을 읽고, 과거형 동사를 따라가며 언제 무엇을 했는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:past-simple-regular"], passage: BLOG, question: "What did the writer do on Saturday morning?",
        options: [
          { text: "Went to a museum", why: "박물관은 일요일입니다." },
          { text: "Stayed in bed, then cleaned and did the washing", why: "정답." },
          { text: "Had a picnic", why: "소풍은 토요일 오후입니다." },
        ],
        answer: 1,
        feedback: fb("stayed in bed until eleven. Then I cleaned … and washed ….", "stayed / cleaned / washed", "Then이 순서를 알려 줍니다.", "First I showered, then I had breakfast.", "먼저 샤워하고 아침을 먹었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:invite"], passage: BLOG, question: "Who invited the writer to a picnic?",
        options: [
          { text: "Her little brother", why: "남동생과는 박물관에 갔습니다." },
          { text: "Sora", why: "정답." },
          { text: "Nobody", why: "Sora가 초대했습니다." },
        ],
        answer: 1,
        feedback: fb("my friend Sora invited me to a picnic.", "invited me to …", "invite + 사람 + to + 행사.", "Tom invited me to dinner.", "톰이 저녁에 초대했다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:did"], passage: BLOG, question: "Why didn't they stay late at the river?",
        options: [
          { text: "It started to rain.", why: "정답." },
          { text: "They were bored.", why: "지루했다는 말은 없습니다. because 뒤의 it started to rain이 이유입니다." },
          { text: "The museum closed.", why: "박물관은 일요일 이야기입니다." },
        ],
        answer: 0,
        feedback: fb("We didn't stay late because it started to rain.", "didn't stay … because …", "부정 + because로 이유를 설명합니다.", "We didn't go out because it was cold.", "추워서 나가지 않았다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: BLOG, question: "What did the brother NOT like?",
        options: [
          { text: "The space room", why: "그는 우주관을 정말 좋아했습니다(loved)." },
          { text: "The long queue", why: "정답: he hated the long queue." },
          { text: "The noodles", why: "국수는 점심으로 먹었을 뿐 싫어했다는 말은 없습니다. hated 뒤의 the long queue가 답입니다." },
        ],
        answer: 1,
        feedback: fb("loved ↔ hated. queue = 줄.", "hated the long queue", "미국에서는 line.", "I hate waiting in queues.", "줄 서서 기다리는 거 싫어."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:did"], source: "I didn't study at all this weekend.",
        answers: ["이번 주말에 공부를 전혀 안 했다", "이번 주말에는 공부를 하나도 안 했어", "이번 주말에 전혀 공부하지 않았다", "나는 이번 주말에 공부를 전혀 하지 않았다", "이번 주말에 공부를 아예 안 했어"],
        feedback: fb("didn't … at all = 전혀 ~하지 않았다.", "didn't … at all", "at all은 부정을 강조합니다.", "I didn't sleep at all.", "한숨도 못 잤어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: Monday morning chat", titleKo: "듣기: 월요일 아침 대화",
    objective: "월요일 아침 동료들의 주말 이야기를 듣고 과거형 -ed 소리와 did 질문을 알아듣습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:did"],
        audio: "Did you have a good weekend?", answers: ["Did you have a good weekend?", "Did you have a good weekend"],
        feedback: fb("Did you는 [디쥬], 월요일 아침 단골 인사.", "Did you have a good weekend?", "대답: Yes, thanks. I …", "Did you have a nice holiday?", "휴가 잘 보냈어?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "pron:ed-endings"],
        audio: "I painted my bedroom.", options: ["I paint my bedroom.", "I painted my bedroom."], answers: ["I painted my bedroom."],
        feedback: fb("painted는 /ɪd/로 한 음절 늘어납니다: [페인티드].", "PAINT-ed", "음절 수로 과거를 구별하세요.", "I wanted a change.", "변화가 필요했어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-simple-regular"],
        audio: "We travelled to Gangneung and walked along the beach.", options: ["They went to Gangneung and walked on the beach.", "They live in Gangneung.", "They want to go to Gangneung."], answers: ["They went to Gangneung and walked on the beach."],
        feedback: fb("travelled(영국 철자, 미국은 traveled), walked: 둘 다 과거.", "travelled … and walked …", "along the beach = 해변을 따라.", "We travelled around Jeju.", "우리는 제주를 여행했다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:did"],
        audio: "I didn't do anything special.", answers: ["I didn't do anything special", "I did not do anything special"],
        feedback: fb("didn't do anything = 아무것도 안 했다. anything + 형용사 어순.", "I didn't do anything special.", "주말 인사에 자주 하는 대답입니다.", "Nothing special.", "별일 없었어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:ed-endings"],
        audio: "She stopped working at six and started cooking.", options: ["She worked after six.", "She stopped work at six and then cooked.", "She didn't cook."], answers: ["She stopped work at six and then cooked."],
        feedback: fb("stopped /t/, started /ɪd/.", "stopped · started", "stop + -ing = ~하는 것을 멈추다.", "He stopped smoking.", "그는 담배를 끊었다."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:did"],
        audio: "Did you finish the report? Yes, I did. I finished it on Sunday night.", options: ["The report isn't finished.", "The speaker finished the report on Sunday night.", "The speaker finished it on Monday."], answers: ["The speaker finished the report on Sunday night."],
        feedback: fb("Yes, I did. + finished it on Sunday night.", "Yes, I did. I finished …", "짧은 대답 뒤에 세부 정보가 옵니다.", "Did you call him? — Yes, I did. I called him yesterday.", "그에게 전화했어? — 응, 어제 했어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my last weekend", titleKo: "쓰기: 지난 주말",
    objective: "지난 주말을 순서 표현과 과거형 동사(규칙·불규칙), 부정문을 사용해 짧은 블로그 글로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:past-simple-regular"], sentence: "On Sunday I visit my grandma and we cook lunch together.",
        answers: ["On Sunday I visited my grandma and we cooked lunch together", "On Sunday I visited my grandma, and we cooked lunch together"],
        feedback: fb("지난 주말 이야기의 모든 동작 동사는 과거형.", "visited / cooked", "문장마다 시제를 맞추세요.", "On Saturday I played tennis and relaxed.", "토요일에 테니스를 치고 쉬었다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:past-simple-regular"], ko: "그 다음에 우리는 공원까지 걸어갔어.",
        words: ["After", "that", "we", "walked", "to", "the", "park"], answers: ["After that we walked to the park", "After that, we walked to the park"],
        feedback: fb("순서 표현 After that을 문장 앞에.", "After that, we walked …", "First → Then → After that → Finally.", "Finally, we went home.", "마지막으로 집에 갔다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:past-simple-regular", "grammar:did"],
        prompt: "Write about your last weekend (6–8 sentences).",
        promptKo: "지난 주말에 대해 6~8문장으로 쓰세요. 규칙동사 과거형(-ed) 3개 이상, 불규칙동사 과거형 2개 이상, 부정문(didn't + 원형) 1개, 순서 표현(First / Then / After that / Finally) 2개 이상을 넣으세요.",
        minWords: 55,
        requirements: [
          { pattern: "\\b\\w+ed\\b[\\s\\S]*\\b\\w+ed\\b[\\s\\S]*\\b\\w+ed\\b", label: "-ed 과거형 3개" },
          { pattern: "\\b(went|had|saw|ate|got|came|met|bought|made|took|slept|read|wrote|drank|ran|swam|gave|left)\\b[\\s\\S]*\\b(went|had|saw|ate|got|came|met|bought|made|took|slept|read|wrote|drank|ran|swam|gave|left)\\b", label: "불규칙 과거형 2개" },
          { pattern: "\\b(didn't|did not)\\s+(?!\\w+ed\\b)\\w+", label: "didn't + 동사원형" },
          { pattern: "\\b(first|then|after that|finally|later)\\b[\\s\\S]*\\b(first|then|after that|finally|later)\\b", label: "순서 표현 2개" },
        ],
        sample: "Last weekend was really nice. On Saturday I got up late and had a big breakfast. First, I cleaned my room and washed my clothes. Then my cousin visited, and we played board games all afternoon. After that, we walked to a new pizza place and ate too much! On Sunday I didn't go out at all. I stayed at home, watched two films and relaxed. Finally, I prepared my bag for Monday.",
        feedback: fb("주말 글은 요일 → 순서 표현 → 과거형 동사로 흐름을 만들고, 하지 않은 일은 didn't + 원형으로 씁니다.", "First I …ed. Then I went … I didn't …", "모든 동작 동사가 과거형인지, didn't 뒤가 원형인지 확인하세요.", "Finally, we got home at ten.", "마지막으로 10시에 집에 도착했다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 15 exam", titleKo: "15단원 시험",
    objective: "주말 활동 어휘, 기초 불규칙동사, 규칙동사 과거형과 철자, did 의문문·부정문, -ed 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:past-simple-regular"], sentence: "We ___ (try) a new restaurant on Friday.",
        answers: ["tried"], traps: { tryed: "자음 + y → -ied.", try: "과거 이야기입니다." },
        feedback: fb("try → tried.", "tried", "모음 + y(stay)는 stayed.", "I tried yoga last week.", "지난주에 요가를 해 봤어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:did"], prompt: "Choose the correct sentence.",
        options: [
          { text: "She didn't went to work.", why: "didn't 뒤에는 원형." },
          { text: "She didn't go to work.", why: "정답." },
          { text: "She doesn't went to work.", why: "현재 조동사와 과거형을 섞었습니다." },
        ],
        answer: 1,
        feedback: fb("didn't + 동사원형.", "didn't go", "불규칙동사도 같은 규칙.", "He didn't eat breakfast.", "그는 아침을 안 먹었다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:ate"], sentence: "Yesterday we goed to the market and eated street food.",
        answers: ["Yesterday we went to the market and ate street food", "Yesterday, we went to the market and ate street food"],
        feedback: fb("go → went, eat → ate (불규칙).", "went / ate", "자주 쓰는 동사일수록 불규칙인 경우가 많습니다.", "We saw a show and came home late.", "공연을 보고 늦게 집에 왔다."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:ed-endings"],
        audio: "needed", options: ["/t/", "/d/", "/ɪd/"], answers: ["/ɪd/"],
        feedback: fb("d로 끝나는 동사 → /ɪd/.", "NEED-ed", "t, d 뒤에서만 /ɪd/.", "We needed more time.", "시간이 더 필요했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:did"], prompt: "\"What ___ you do on Saturday?\"",
        options: [
          { text: "did", why: "정답." },
          { text: "were", why: "do(하다)는 일반동사라 did." },
          { text: "do", why: "Saturday는 지난 일이므로 did." },
        ],
        answer: 0,
        feedback: fb("의문사 + did + 주어 + 원형.", "What did you do?", "do가 두 번 나오는 질문.", "Where did you go?", "어디 갔어?"),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["grammar:past-simple-regular"], sentence: "The train ___ (stop) because of the snow.",
        answers: ["stopped"], traps: { stoped: "단모음 + 자음 → 자음 겹침.", stops: "과거 이야기입니다." },
        feedback: fb("stop → stopped.", "stopped", "plan → planned, chat → chatted.", "The rain stopped at noon.", "비는 정오에 그쳤다."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: BLOG, question: "What time did they get home on Sunday?",
        options: [
          { text: "At eleven", why: "11시는 토요일에 일어난 시각입니다." },
          { text: "At five", why: "정답: got home at five." },
          { text: "At noon", why: "noon은 나오지 않습니다. got home at five에서 시간을 찾으세요." },
        ],
        answer: 1,
        feedback: fb("got home at five = 5시에 집에 도착했다.", "got home at …", "get → got.", "We got home at nine.", "9시에 집에 왔어."),
      },
      {
        id: `${U}-ex-e8`, type: "transform", tags: ["grammar:did"], instruction: "의문문으로 바꾸세요.",
        source: "They enjoyed the concert.", answers: ["Did they enjoy the concert?", "Did they enjoy the concert"],
        feedback: fb("Did + 주어 + 원형?", "Did they enjoy …?", "enjoyed → enjoy.", "Did she like it?", "그녀가 좋아했어?"),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:ed-endings"],
        target: "We visited my aunt and played cards.",
        feedback: fb("visited /ɪd/(3음절), played /d/(1음절).", "VIS-it-ed · PLAYED", "played를 [플레이에드]로 늘리지 마세요.", "We watched TV and talked.", "TV를 보고 이야기했어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:did", "grammar:past-simple-regular"], source: "주말에 뭐 했어? 집에서 쉬었고 아무 데도 안 갔어.",
        answers: ["What did you do on the weekend? I relaxed at home and didn't go anywhere", "What did you do at the weekend? I relaxed at home and didn't go anywhere", "What did you do over the weekend? I relaxed at home and didn't go anywhere", "What did you do last weekend? I relaxed at home and didn't go anywhere", "What did you do on the weekend? I rested at home and didn't go anywhere", "What did you do at the weekend? I rested at home and I didn't go anywhere", "What did you do last weekend? I relaxed at home and I didn't go anywhere"],
        feedback: fb("What did you do …? / relaxed / didn't go anywhere.", "didn't go anywhere = 아무 데도 안 갔다", "부정문에서는 anywhere.", "I didn't buy anything.", "아무것도 안 샀어."),
      },
    ],
  },
];
