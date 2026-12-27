import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u7";

const TOUR =
  "Jongno walking tour (about 90 minutes)\nStart at Gyeongbokgung Station. First, take exit 5 and walk straight to the main gate of Gyeongbokgung Palace. Spend at least an hour inside, and don't miss the changing of the guard at 10 a.m.\nWhen you leave the palace, turn right and walk along the stone wall until you reach the National Folk Museum. It's free, so you don't need a ticket. Then cross the road at the traffic lights and go into Samcheong-dong. This street is full of small cafés and galleries.\nAfter that, go up the hill to Bukchon Hanok Village. Please be quiet here, because people live in these traditional houses. Finally, walk down to Anguk Station. It's about ten minutes from the village, and the station is on your left at the bottom of the hill.";

export const a2Unit7: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Directions", titleKo: "길 안내 어휘",
    objective: "길을 묻고 안내할 때 쓰는 단어(turn, straight, corner, traffic lights, cross, along)를 전치사와 함께 익힙니다.",
    vocabIds: ["turn", "straight", "corner", "traffic-lights", "cross", "along"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "fill", tags: ["vocab:turn"], sentence: "___ left at the bank.",
        answers: ["Turn"], traps: { Go: "go left도 들리지만, 방향을 바꾸라는 안내는 turn left가 기본입니다.", Cross: "cross는 길을 건널 때 씁니다." },
        feedback: fb("방향을 바꾸는 안내는 Turn left / right입니다.", "turn left / turn right", "turn to the left보다 turn left가 간단하고 자연스럽습니다.", "Turn right after the bridge.", "다리를 지나서 오른쪽으로 도세요."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:corner"], prompt: "The café is ___ the corner of Main Street and Park Road.",
        options: [
          { text: "on", why: "정답. 길모퉁이는 on the corner입니다." },
          { text: "in", why: "in the corner는 방 안의 구석입니다." },
          { text: "at", why: "at the corner도 들리지만, 건물 위치는 on the corner가 가장 자연스럽습니다." },
        ],
        answer: 0,
        feedback: fb("길모퉁이에 있는 건물은 on the corner, 방의 구석은 in the corner입니다.", "on the corner (길) / in the corner (방)", "around the corner는 '바로 근처에'입니다.", "There's a bank on the corner.", "모퉁이에 은행이 있다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:along"], prompt: "Which picture fits 'Walk along the river'?",
        options: [
          { text: "You walk next to the river, following it.", why: "정답. along은 무언가를 따라 나란히 가는 것입니다." },
          { text: "You walk from one side of the river to the other.", why: "그것은 across / cross입니다." },
          { text: "You swim in the river.", why: "걷는 동작이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("along = ~을 따라서, across = ~을 가로질러.", "walk along the river / walk across the bridge", "강을 건너는 건 cross the river입니다.", "We walked along the beach.", "우리는 해변을 따라 걸었다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:traffic-lights"], sentence: "Stop at the traffic ___ and wait for the green light.",
        answers: ["lights"], traps: { light: "신호등은 보통 복수 traffic lights로 씁니다.", signs: "표지판이 아니라 신호등입니다." },
        feedback: fb("신호등은 traffic lights, 줄여서 the lights라고 합니다.", "at the (traffic) lights", "Turn left at the lights.는 아주 흔한 안내입니다.", "Turn left at the second set of lights.", "두 번째 신호등에서 왼쪽으로 도세요."),
      },
      {
        id: `${U}-l1-e5`, type: "correct", tags: ["vocab:straight"], sentence: "Go street on for two blocks.",
        answers: ["Go straight on for two blocks", "Go straight for two blocks", "Go straight ahead for two blocks"],
        feedback: fb("직진은 straight입니다. street은 '거리'라는 명사입니다.", "go straight (on / ahead)", "straight의 gh는 묵음: [스트레잇].", "Go straight ahead.", "쭉 가세요."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:cross"], ko: "횡단보도에서 길을 건너세요.",
        words: ["Cross", "the", "road", "at", "the", "crosswalk"], answers: ["Cross the road at the crosswalk"],
        feedback: fb("cross는 바로 목적어(the road)를 받습니다.", "cross the road", "영국에서는 zebra crossing이라고도 합니다.", "Don't cross here. It's dangerous.", "여기서 건너지 마. 위험해."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:turn"], source: "두 번째 길에서 오른쪽으로 도세요.",
        answers: ["Take the second right", "Turn right at the second street", "Take the second street on the right", "Take the second turn on the right", "Turn right into the second street", "Take the second road on the right"],
        feedback: fb("'두 번째 오른쪽 길'은 the second right / the second street on the right입니다.", "Take the second right.", "서수(first, second, third)를 강하게 말하세요.", "Take the first left.", "첫 번째 왼쪽 길로 가세요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Imperatives", titleKo: "명령문",
    objective: "동사원형으로 시작하는 명령문, Don't 부정 명령, please로 공손하게, Let's로 함께 하자는 제안을 씁니다.",
    grammarTopicId: "imperatives",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:imperatives"], prompt: "Which is a correct direction?",
        options: [
          { text: "You go straight and you turn left.", why: "틀리진 않지만 안내에서는 주어를 생략한 명령문이 기본입니다." },
          { text: "Go straight and turn left.", why: "정답. 명령문은 동사원형으로 시작합니다." },
          { text: "Going straight and turning left.", why: "-ing로 시작하면 명령문이 되지 않습니다." },
        ],
        answer: 1,
        feedback: fb("길 안내는 주어 없이 동사원형으로 시작하는 명령문을 씁니다.", "동사원형 + …", "명령문은 무례한 것이 아니라 간결한 안내입니다.", "Take the bus and get off at the third stop.", "버스를 타고 세 번째 정류장에서 내리세요."),
      },
      {
        id: `${U}-l2-e2`, type: "transform", tags: ["grammar:imperatives"], instruction: "Make it a negative imperative.", source: "Take the first street.",
        answers: ["Don't take the first street", "Do not take the first street"],
        feedback: fb("부정 명령은 Don't + 동사원형입니다.", "Don't + 동사원형", "Not take ✗, No take ✗.", "Don't miss the exit.", "출구를 놓치지 마세요."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:imperatives"], sentence: "Don't be worry. It's easy to find.",
        answers: ["Don't worry. It's easy to find", "Don't worry It's easy to find", "Do not worry. It is easy to find"],
        feedback: fb("worry는 동사라서 be 없이 Don't worry입니다.", "Don't worry. / Don't be late.", "형용사 앞에서만 be가 필요합니다: Don't be shy.", "Don't be nervous.", "긴장하지 마."),
      },
      {
        id: `${U}-l2-e4`, type: "fill", tags: ["grammar:imperatives"], sentence: "It's raining. ___ take a taxi together.",
        answers: ["Let's"], traps: { "Let": "'우리 ~하자'는 Let's(Let us)입니다.", "Lets": "아포스트로피가 필요합니다: Let's." },
        feedback: fb("함께 하자는 제안은 Let's + 동사원형입니다.", "Let's + 동사원형", "부정은 Let's not + 동사원형.", "Let's ask someone for directions.", "누구한테 길 좀 물어보자."),
      },
      {
        id: `${U}-l2-e5`, type: "correct", tags: ["grammar:imperatives"], sentence: "Let's to walk. It isn't far.",
        answers: ["Let's walk. It isn't far", "Let's walk. It's not far", "Let's walk It isn't far"],
        feedback: fb("Let's 뒤에는 to 없이 동사원형이 옵니다.", "Let's walk.", "Let's go, Let's eat처럼 짧게 씁니다.", "Let's meet at the station.", "역에서 만나자."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:imperatives"], ko: "여기서 잠깐 기다려 주세요.",
        words: ["Please", "wait", "here", "for", "a", "moment"], answers: ["Please wait here for a moment"],
        feedback: fb("please를 앞에 두면 명령문이 공손한 요청이 됩니다.", "Please + 동사원형", "뒤에 둘 때는 쉼표: Wait here, please.", "Please sit down.", "앉으세요."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:imperatives"], source: "조심하세요! 바닥이 젖었어요.",
        answers: ["Be careful! The floor is wet", "Be careful. The floor is wet", "Be careful! The floor's wet", "Watch out! The floor is wet"],
        feedback: fb("형용사(careful) 앞에서는 Be를 써서 명령문을 만듭니다.", "Be + 형용사!", "Watch out!도 '조심해!'라는 경고입니다.", "Be quiet, please.", "조용히 해 주세요."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: stress in directions", titleKo: "발음: 길 안내 강세",
    objective: "길 안내에서 동사·방향·장소에 강세를 두고 기능어를 약하게 말하며, left와 right를 분명히 구별합니다.",
    pronunciationId: "directions-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:directions-stress"], prompt: "Which words should be stressed in 'Turn left at the bank'?",
        options: [
          { text: "Turn, left, bank", why: "정답. 동사·방향·장소가 핵심 정보입니다." },
          { text: "at, the", why: "at, the는 기능어라 약하게 말합니다." },
          { text: "All words equally", why: "모든 단어를 같은 세기로 말하면 핵심이 묻힙니다." },
        ],
        answer: 0,
        feedback: fb("길 안내의 핵심 정보에 강세를 둡니다.", "TURN LEFT at the BANK", "기능어는 짧고 약하게: [어더].", "GO STRAIGHT to the PARK.", "공원까지 직진하세요."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:directions-stress", "listening"],
        audio: "Turn right at the lights.", options: ["Turn right", "Turn light"], answers: ["Turn right"],
        feedback: fb("right의 /r/은 혀끝이 어디에도 닿지 않습니다. light의 /l/은 혀끝이 윗잇몸에 닿습니다.", "right /raɪt/ ≠ light /laɪt/", "방향 단어의 /r/과 /l/을 틀리면 길을 잘못 안내하게 됩니다.", "The lights are on the right.", "신호등은 오른쪽에 있어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:directions-stress", "listening"],
        audio: "Not the first street. The SECOND street.", options: ["The first street", "The second street"], answers: ["The second street"],
        feedback: fb("정정할 때는 맞는 정보(SECOND)에 강한 대조 강세를 둡니다.", "Not the FIRST — the SECOND.", "대조 강세는 '그게 아니라 이것'이라는 신호입니다.", "Not LEFT — RIGHT!", "왼쪽 말고 오른쪽!"),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:directions-stress"], prompt: "How do you check a direction you're not sure about?",
        options: [
          { text: "\"Turn LEFT?\" with rising intonation ↗", why: "정답. 평서문 끝을 올리면 확인 질문이 됩니다." },
          { text: "\"Turn LEFT.\" with falling intonation ↘", why: "내리면 확인이 아니라 단정하는 말이 됩니다." },
          { text: "Whisper it.", why: "억양이 의미를 만듭니다." },
        ],
        answer: 0,
        feedback: fb("끝을 올리면 '왼쪽이요?'라는 확인 질문이 됩니다.", "statement + ↗ = 확인 질문", "So I turn left at the bank? ↗", "The second street? ↗", "두 번째 길이요?"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:directions-stress", "speaking"],
        target: "Go straight on and take the second left.",
        feedback: fb("STRAIGHT, SECOND, LEFT에 강세를 두고 and, the는 약하게 말하세요.", "go STRAIGHT on and take the SECOND LEFT", "straight에 모음을 넣지 마세요: [스트레잇].", "Take the first right.", "첫 번째 오른쪽 길로 가세요."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:directions-stress", "speaking"],
        target: "The station is on your right.",
        feedback: fb("STATION과 RIGHT에 강세, on your는 [오뉴어]로 이어 말하세요.", "the STATION is on your RIGHT", "right의 /r/은 입술을 살짝 둥글게 하고 시작합니다.", "The bank is on your left.", "은행은 왼쪽에 있어요."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Give directions", titleKo: "말하기: 길 안내",
    objective: "길을 묻는 사람에게 명령문과 위치 표현으로 길을 안내하고, 거리와 시간을 덧붙입니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:imperatives"],
        target: "Excuse me, how do I get to the station?",
        feedback: fb("길을 물을 때는 Excuse me로 시작하고 How do I get to + 장소?로 묻습니다.", "Excuse me, how do I get to …?", "Where is …?보다 가는 방법을 묻는 느낌이 강합니다.", "Excuse me, is there a pharmacy near here?", "실례합니다, 이 근처에 약국 있나요?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:imperatives"],
        target: "Excuse me, how do I get to the nearest subway station?", promptKo: "명령문 두 개 이상으로 길을 안내하세요. 예: Go straight and turn left at the bank.",
        requirements: [
          { pattern: "\\b(go|turn|walk|take|cross)\\b", label: "명령문 동사 (go / turn / walk…)" },
          { pattern: "\\b(left|right|straight)\\b", label: "방향 (left / right / straight)" },
        ],
        feedback: fb("동사원형으로 시작하는 짧은 지시를 순서대로 말하면 알아듣기 쉽습니다.", "Go straight … and turn left …", "장소를 하나 넣어 기준점을 주세요: at the bank.", "Go straight and turn right at the lights.", "직진하다가 신호등에서 오른쪽으로 도세요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:corner"],
        target: "Where exactly is it?", promptKo: "위치 표현으로 말하세요. 예: It's on your left, next to a bank.",
        requirements: [
          { pattern: "\\b(on your (left|right)|next to|opposite|on the corner|in front of|behind|across from)\\b", label: "위치 표현" },
        ],
        feedback: fb("목적지는 on your left / right나 주변 건물을 기준으로 설명합니다.", "It's on your left, next to …", "You can't miss it.(쉽게 찾을 거예요)를 덧붙이면 친절합니다.", "It's opposite the post office.", "우체국 맞은편에 있어요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
        target: "Is it far from here?", promptKo: "거리나 시간으로 답하세요. 예: No, it's about five minutes on foot.",
        requirements: [
          { pattern: "\\b(minutes?|metres|meters|kilometres|kilometers|not far|very close|blocks?)\\b", label: "거리·시간" },
        ],
        feedback: fb("거리는 about + 시간 + on foot / by bus로 말하면 정확합니다.", "It's about … minutes on foot.", "It's a five-minute walk.도 자연스럽습니다.", "It's about ten minutes by bus.", "버스로 10분쯤 걸려요."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:imperatives"],
        target: "Should I take a taxi?", promptKo: "Don't …로 하지 말라고 하고, 다른 방법을 제안하세요.",
        requirements: [
          { pattern: "\\b(don't|do not|no need)\\b", label: "Don't …" },
          { pattern: "\\b(walk|take|go|just|bus|subway)\\b", label: "다른 방법" },
        ],
        feedback: fb("Don't + 동사원형으로 말리고, 이유와 대안을 덧붙입니다.", "Don't take a taxi. Just walk. It's close.", "just는 '그냥'이라는 편한 느낌입니다.", "Don't take the bus. The subway is faster.", "버스 타지 마. 지하철이 더 빨라."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:imperatives"],
        audio: "Cross the road and walk along the river for five minutes.",
        answers: ["Cross the road and walk along the river for five minutes", "Cross the road and walk along the river for 5 minutes"],
        feedback: fb("명령문 두 개(cross, walk)가 and로 연결됩니다. along은 '~을 따라'입니다.", "Cross … and walk along …", "for + 시간 = ~ 동안.", "Walk along this street for two minutes.", "이 길을 따라 2분 걸으세요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "At the airport", titleKo: "공항 어휘",
    objective: "공항에서 꼭 필요한 단어(airport, passport, boarding pass, gate, luggage, delay)를 자주 쓰는 표현과 함께 익힙니다.",
    vocabIds: ["airport", "passport", "boarding-pass", "gate", "luggage", "delay"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:luggage"], prompt: "Which is correct?",
        options: [
          { text: "I have two luggages.", why: "luggage는 셀 수 없는 명사라 복수형이 없습니다." },
          { text: "I have two pieces of luggage.", why: "정답. 개수는 pieces of luggage 또는 bags로 셉니다." },
          { text: "I have a luggages.", why: "a와 복수형을 함께 쓸 수 없고, luggage는 셀 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("luggage(=baggage)는 셀 수 없는 명사입니다.", "two pieces of luggage / two bags", "How much luggage do you have?처럼 much로 묻습니다.", "I only have hand luggage.", "기내 반입 짐만 있어요."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:delay"], sentence: "Our flight delayed for two hours.",
        answers: ["Our flight was delayed for two hours", "Our flight was delayed by two hours", "Our flight was delayed two hours"],
        feedback: fb("비행기가 '지연되다'는 수동태 be delayed입니다.", "The flight was delayed (by two hours).", "취소는 be cancelled.", "The train was delayed because of snow.", "눈 때문에 기차가 지연됐다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:boarding-pass"], sentence: "Show your passport and boarding ___ at the gate.",
        answers: ["pass"], traps: { ticket: "게이트에서 보여 주는 것은 boarding pass(탑승권)입니다.", card: "boarding card도 영국에서 쓰지만 여기서는 pass가 이어집니다." },
        feedback: fb("탑승권은 boarding pass입니다.", "boarding pass", "We're now boarding.(지금 탑승을 시작합니다)", "Please have your boarding pass ready.", "탑승권을 준비해 주세요."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:airport"], sentence: "We arrived ___ the airport at 6 a.m.",
        answers: ["at"], traps: { to: "arrive 뒤에는 to를 쓰지 않습니다.", in: "도시·나라는 arrive in, 건물·장소는 arrive at입니다." },
        feedback: fb("공항, 역 같은 장소에 도착하다는 arrive at입니다.", "arrive at + 장소 / arrive in + 도시", "go to the airport와 구별하세요.", "We arrived in Tokyo at noon.", "우리는 정오에 도쿄에 도착했다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:gate"], prompt: "\"Flight KE703 is now boarding at Gate 15.\" What should you do?",
        options: [
          { text: "Go to Gate 15 now.", why: "정답. 지금 15번 게이트에서 탑승 중입니다." },
          { text: "Wait for two hours.", why: "now boarding은 지금 탑승한다는 뜻입니다." },
          { text: "Go to check-in.", why: "체크인은 이미 끝났어야 할 단계입니다." },
        ],
        answer: 0,
        feedback: fb("now boarding = 지금 탑승 중. 해당 게이트로 바로 가야 합니다.", "boarding at Gate + 번호", "final call은 마지막 탑승 안내입니다.", "This is the final call for flight KE703.", "KE703편 마지막 탑승 안내입니다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:passport"], ko: "여권 좀 보여 주시겠어요?",
        words: ["Can", "I", "see", "your", "passport", "please"], answers: ["Can I see your passport please", "Can I see your passport, please"],
        feedback: fb("공항 직원이 가장 자주 하는 말입니다. Can I see …?는 정중한 요청입니다.", "Can I see your passport, please?", "대답: Here you are.", "Can I see your ticket, please?", "표 좀 보여 주시겠어요?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:delay"], source: "비행기가 한 시간 지연됐어.",
        answers: ["The flight was delayed by an hour", "The flight was delayed for an hour", "My flight was delayed by an hour", "Our flight was delayed by one hour", "The flight was delayed by one hour", "My flight was delayed for an hour", "The flight was delayed an hour"],
        feedback: fb("지연은 수동태 was delayed, 시간은 by / for + 기간입니다.", "was delayed by an hour", "an hour의 h는 묵음이라 an입니다.", "The bus was delayed by ten minutes.", "버스가 10분 늦었다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Sequencing directions", titleKo: "순서대로 안내하기",
    objective: "First / Then / After that / Finally로 단계를 나누고, until과 when 뒤에 현재시제를 써서 조건을 붙입니다.",
    grammarTopicId: "sequencing-directions",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:sequencing-directions"], sentence: "Go straight ___ you see a big church.",
        answers: ["until", "till"], traps: { when: "when은 '~하면 그때'입니다. 직진을 계속하는 끝 지점은 until.", by: "by는 '~까지(기한)'로 시간에 씁니다." },
        feedback: fb("어떤 지점이 나올 때까지 계속하라는 뜻은 until입니다.", "Go … until you see …", "until 뒤에는 현재시제(see)를 씁니다.", "Walk until you reach the bridge.", "다리에 닿을 때까지 걸으세요."),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:sequencing-directions"], sentence: "When you will get to the bank, turn left.",
        answers: ["When you get to the bank, turn left", "When you get to the bank turn left"],
        feedback: fb("when 뒤에는 미래의 일이라도 현재시제를 씁니다.", "When you get to …, turn …", "until, as soon as도 같은 규칙입니다.", "When you arrive, call me.", "도착하면 전화해."),
      },
      {
        id: `${U}-l6-e3`, type: "order", tags: ["grammar:sequencing-directions"], ko: "먼저 2호선을 타고, 그다음 시청에서 갈아타세요.",
        words: ["First", "take", "Line", "2", "then", "change", "at", "City", "Hall"], answers: ["First take Line 2 then change at City Hall", "First, take Line 2, then change at City Hall"],
        feedback: fb("First로 첫 단계를, then으로 다음 단계를 잇습니다.", "First, … then …", "change (trains)는 '갈아타다'입니다.", "First, buy a ticket. Then go to platform 3.", "먼저 표를 사세요. 그다음 3번 승강장으로 가세요."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:sequencing-directions"], prompt: "Which word starts the LAST step?",
        options: [
          { text: "First,", why: "First는 첫 단계를 시작하는 말입니다. 마지막 단계는 Finally로 엽니다." },
          { text: "Then", why: "Then은 중간 단계를 잇는 말입니다. 마지막 단계는 Finally로 엽니다." },
          { text: "Finally,", why: "정답. 마지막 단계를 알립니다." },
        ],
        answer: 2,
        feedback: fb("마지막 단계는 Finally,로 시작합니다.", "First → Then → After that → Finally", "Finally 뒤에는 쉼표를 찍습니다.", "Finally, take exit 3.", "마지막으로 3번 출구로 나가세요."),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:sequencing-directions"], sentence: "The museum is ___ your right, next to the park.",
        answers: ["on"], traps: { in: "방향은 on your right입니다.", at: "on your right가 고정 표현입니다." },
        feedback: fb("듣는 사람 기준의 방향은 on your left / right입니다.", "on your left / right", "You'll see it on your right.", "The entrance is on your left.", "입구는 왼쪽에 있어요."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:sequencing-directions"], instruction: "Join with 'When'.", source: "You get to the crossroads. Turn right.",
        answers: ["When you get to the crossroads, turn right", "When you get to the crossroads turn right", "Turn right when you get to the crossroads"],
        feedback: fb("When + 현재시제 절, + 명령문으로 두 문장을 연결합니다.", "When you …, turn …", "When절이 앞에 오면 쉼표를 찍습니다.", "When you see the sign, turn left.", "표지판이 보이면 왼쪽으로 도세요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:sequencing-directions"], source: "왼쪽에 큰 공원이 보일 거예요.",
        answers: ["You'll see a big park on your left", "You will see a big park on your left", "You'll see a large park on your left", "You'll see a big park on the left"],
        feedback: fb("목적지나 기준점은 You'll see … on your left로 알려 줍니다.", "You'll see … on your left / right", "안내의 마지막에 확인용으로 자주 씁니다.", "You'll see a red building.", "빨간 건물이 보일 거예요."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a city walking tour", titleKo: "읽기: 도보 여행 안내",
    objective: "종로 도보 여행 안내문을 읽고 경로의 순서와 조건을 파악하며, 명령문과 순서 표현의 쓰임을 확인합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: TOUR, question: "Which exit should you take at the start?",
        options: [
          { text: "Exit 3", why: "3번 출구는 나오지 않습니다. First, take exit 5가 첫 안내입니다." },
          { text: "Exit 5", why: "정답: 'First, take exit 5.'" },
          { text: "Exit 10", why: "10은 근위병 교대식 시간(10 a.m.)입니다." },
        ],
        answer: 1,
        feedback: fb("First 뒤가 첫 단계입니다.", "First, take exit 5.", "숫자가 여러 번 나오면 무엇의 숫자인지 확인하세요.", "Take exit 2 for the museum.", "박물관은 2번 출구로 나가세요."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:sequencing-directions"], passage: TOUR, question: "How far do you walk along the stone wall?",
        options: [
          { text: "Until you reach the National Folk Museum", why: "정답: 'walk along the stone wall until you reach the National Folk Museum.'" },
          { text: "Until you see Anguk Station", why: "안국역은 마지막 단계입니다." },
          { text: "For one hour", why: "한 시간은 궁 안에서 보내는 시간입니다." },
        ],
        answer: 0,
        feedback: fb("until 뒤가 걷기를 멈추는 지점입니다.", "walk along … until you reach …", "reach = 도착하다(뒤에 전치사 없음).", "Keep going until you reach the end.", "끝에 닿을 때까지 계속 가세요."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: TOUR, question: "Why don't you need a ticket for the National Folk Museum?",
        options: [
          { text: "Because it's free.", why: "정답: 'It's free, so you don't need a ticket.'" },
          { text: "Because it's closed.", why: "닫혔다는 말은 없습니다. It's free, so에서 so 앞이 이유입니다." },
          { text: "Because the palace ticket includes it.", why: "궁 입장권에 포함된다는 말은 없습니다. 박물관 자체가 무료(free)입니다." },
        ],
        answer: 0,
        feedback: fb("so 앞이 이유, 뒤가 결과입니다.", "It's free, so you don't need …", "don't need = don't have to.", "It's close, so we don't need a taxi.", "가까워서 택시는 필요 없어."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:imperatives"], passage: TOUR, question: "What does the guide ask you to do in Bukchon Hanok Village?",
        options: [
          { text: "Take lots of photos", why: "사진을 찍으라는 말은 없습니다. Please 뒤의 be quiet here가 부탁입니다." },
          { text: "Be quiet", why: "정답: 'Please be quiet here, because people live in these traditional houses.'" },
          { text: "Buy a ticket", why: "표를 사라는 말은 없습니다. 사람이 사는 집이라 조용히 해 달라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("Please + be + 형용사는 공손한 요청입니다. because 뒤가 이유입니다.", "Please be quiet.", "주민이 사는 곳이라는 이유가 함께 나옵니다.", "Please be patient.", "조금만 기다려 주세요."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: TOUR, question: "Where is Anguk Station?",
        options: [
          { text: "At the top of the hill, on your right", why: "위치가 정반대입니다. on your left at the bottom of the hill이므로 언덕 아래 왼쪽입니다." },
          { text: "At the bottom of the hill, on your left", why: "정답: 'the station is on your left at the bottom of the hill.'" },
          { text: "Next to the palace", why: "마을에서 10분 거리입니다." },
        ],
        answer: 1,
        feedback: fb("at the bottom of = ~의 아래쪽, at the top of = ~의 꼭대기.", "at the bottom of the hill, on your left", "위치를 묻는 질문은 방향과 위치 표현을 모두 확인하세요.", "The café is at the top of the stairs.", "카페는 계단 꼭대기에 있다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:imperatives"], source: "Don't miss the changing of the guard at 10 a.m.",
        answers: ["오전 10시 수문장 교대식을 놓치지 마세요", "오전 10시에 있는 수문장 교대식을 놓치지 마세요", "오전 10시 근위병 교대식을 놓치지 마세요", "오전 10시의 수문장 교대식을 꼭 보세요", "오전 10시 교대식을 놓치지 마세요"],
        feedback: fb("Don't miss는 '놓치지 마세요', 즉 '꼭 보세요'라는 추천입니다.", "Don't miss … = 꼭 보세요", "여행 안내문에서 아주 자주 쓰는 표현입니다.", "Don't miss the night market.", "야시장을 꼭 가 보세요."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: lost in the city", titleKo: "듣기: 길을 잃다",
    objective: "길을 잃은 관광객과 행인의 대화를 듣고 경로와 기준 건물을 파악하며, 안내 문장을 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening"],
        audio: "Excuse me, I think I'm lost. Where is the art museum?",
        answers: ["Excuse me, I think I'm lost. Where is the art museum?", "Excuse me I think I'm lost Where is the art museum", "Excuse me, I think I am lost. Where is the art museum?"],
        feedback: fb("I'm lost는 '길을 잃었어요'라는 뜻입니다. lose의 과거분사 lost를 형용사처럼 씁니다.", "I'm lost.", "I lost my way.도 같은 뜻입니다.", "Sorry, I'm a bit lost.", "죄송해요, 길을 좀 잃었어요."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:imperatives"],
        audio: "Go back to the main road and turn right at the post office.", options: ["Turn left at the post office.", "Turn right at the post office.", "Go past the post office."], answers: ["Turn right at the post office."],
        feedback: fb("go back은 '왔던 길로 돌아가다', at the post office가 방향을 바꾸는 기준점입니다.", "go back … turn right at …", "기준 건물(landmark)을 잘 들어 두세요.", "Go back and turn left at the church.", "돌아가서 교회에서 왼쪽으로 도세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:sequencing-directions"],
        audio: "Walk along that street until you see a big bookshop.",
        answers: ["Walk along that street until you see a big bookshop", "Walk along that street until you see a big bookstore"],
        feedback: fb("until you see는 '보일 때까지'입니다. along은 [얼롱]으로 약하게 시작합니다.", "until you see …", "until 뒤 현재시제(see)를 확인하세요.", "Keep going until you see the sea.", "바다가 보일 때까지 계속 가."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "The museum is opposite the bookshop. It's a white building. You can't miss it.", options: ["Next to the bookshop", "Across the street from the bookshop", "Behind the bookshop"], answers: ["Across the street from the bookshop"],
        feedback: fb("opposite = across (the street) from, 맞은편입니다.", "opposite = across from", "You can't miss it.은 '쉽게 찾을 거예요'라는 안심 표현입니다.", "The bank is opposite the station.", "은행은 역 맞은편에 있다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening"],
        audio: "It's about ten minutes on foot.",
        answers: ["It's about ten minutes on foot", "It is about ten minutes on foot", "It's about 10 minutes on foot"],
        feedback: fb("on foot = 걸어서. about은 '약'입니다.", "about + 시간 + on foot", "It's a ten-minute walk.도 같은 뜻입니다.", "It's five minutes by bus.", "버스로 5분이에요."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:sequencing-directions"],
        target: "So, can you tell me the way again?", promptKo: "들은 길을 순서 표현(First / Then)과 명령문으로 다시 정리해 말하세요.",
        requirements: [
          { pattern: "\\b(first|then|after that|finally)\\b", label: "순서 표현 (First / Then)" },
          { pattern: "\\b(go|turn|walk)\\b", label: "명령문 동사" },
        ],
        feedback: fb("들은 내용을 순서대로 정리해 말하면 이해했는지 확인할 수 있습니다.", "First, go back … Then turn right …", "끝을 올려 말하면 확인 질문이 됩니다.", "First I go back, then turn right at the post office?", "먼저 돌아가서 우체국에서 오른쪽으로 도는 거죠?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: directions to my home", titleKo: "쓰기: 우리 집 오는 길",
    objective: "친구에게 가장 가까운 역에서 집까지 오는 길을 순서 표현, 명령문, 위치 표현으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:sequencing-directions"], prompt: "Which sentence gives a clear landmark?",
        options: [
          { text: "Walk for a while.", why: "얼마나 걸어야 할지 알 수 없습니다." },
          { text: "Turn left when you see a big Starbucks on the corner.", why: "정답. 눈에 띄는 기준 건물과 위치를 함께 줍니다." },
          { text: "Go somewhere near there.", why: "somewhere near there만으로는 어디인지 알 수 없습니다. 눈에 띄는 건물 이름이 있어야 합니다." },
        ],
        answer: 1,
        feedback: fb("좋은 길 안내는 눈에 띄는 기준 건물(landmark)을 줍니다.", "Turn … when you see …", "색깔·크기·간판을 덧붙이면 더 찾기 쉽습니다.", "Turn right at the red church.", "빨간 교회에서 오른쪽으로 도세요."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:sequencing-directions"], sentence: "When you will come out of the station, turn right.",
        answers: ["When you come out of the station, turn right", "When you come out of the station turn right"],
        feedback: fb("when 뒤에는 현재시제를 씁니다.", "When you come out …, turn …", "글을 쓴 뒤 when / until 뒤에 will이 없는지 확인하세요.", "When you get off the bus, cross the road.", "버스에서 내리면 길을 건너세요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:imperatives", "grammar:sequencing-directions"],
        prompt: "Write directions (5–7 sentences) from the nearest station or bus stop to your home.",
        promptKo: "가장 가까운 역이나 정류장에서 집까지 오는 길을 5~7문장으로 쓰세요. 순서 표현(First / Then / Finally), 명령문 두 개 이상, when 또는 until, 위치 표현을 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(first|then|after that|finally)\\b", label: "순서 표현" },
          { pattern: "\\b(go|turn|walk|take|cross)\\b", label: "명령문 동사" },
          { pattern: "\\b(when you|until you)\\b", label: "when / until" },
          { pattern: "\\b(on your (left|right)|next to|opposite|on the corner|in front of|across from)\\b", label: "위치 표현" },
        ],
        sample: "First, take exit 4 at Mangwon Station. Then walk straight for about three minutes until you see a big GS25 convenience store. When you get to the store, turn left. After that, cross the road at the traffic lights. Finally, my building is the grey one on your right, next to a small flower shop. It takes about seven minutes on foot.",
        feedback: fb("순서 표현으로 단계를 나누고, 기준 건물과 위치 표현으로 마무리하면 길을 잃지 않는 안내가 됩니다.", "First → Then → When you … → Finally + on your right", "시간(about seven minutes on foot)을 덧붙이면 더 친절합니다.", "Finally, my house is the third one on the left.", "마지막으로 우리 집은 왼쪽 세 번째 집이야."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 7 exam", titleKo: "7단원 시험",
    objective: "A2 7단원의 길 안내·공항 어휘, 명령문, 순서 표현, 안내 강세, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:imperatives"], sentence: "___ forget your passport!",
        answers: ["Don't", "Do not"], traps: { "Not": "부정 명령은 Don't입니다.", "No": "No는 명령문 앞에 쓰지 않습니다." },
        feedback: fb("부정 명령은 Don't + 동사원형입니다.", "Don't forget …!", "Don't forget to + 동사원형: Don't forget to call me.", "Don't forget your umbrella.", "우산 잊지 마."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:sequencing-directions"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Wait here until the bus will come.", why: "until 뒤에는 현재시제를 씁니다." },
          { text: "Wait here until the bus comes.", why: "정답." },
          { text: "Wait here until the bus came.", why: "앞으로의 일이므로 과거형은 어색합니다." },
        ],
        answer: 1,
        feedback: fb("until, when 뒤에는 미래의 일이라도 현재시제를 씁니다.", "until + 현재시제", "When it comes, get on.", "Stay here until I come back.", "내가 돌아올 때까지 여기 있어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:luggage"], sentence: "How many luggages do you have?",
        answers: ["How much luggage do you have?", "How many bags do you have?", "How many pieces of luggage do you have?", "How much luggage do you have"],
        feedback: fb("luggage는 셀 수 없는 명사라 How much luggage, 또는 bags로 셉니다.", "How much luggage / How many bags", "pieces of luggage로 개수를 말할 수도 있습니다.", "I have three bags.", "가방이 세 개 있어요."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:corner"], sentence: "There's a bakery ___ the corner.",
        answers: ["on", "at"], traps: { in: "in the corner는 방의 구석입니다." },
        feedback: fb("길모퉁이는 on (the) corner입니다.", "on the corner", "around the corner = 아주 가까이.", "The bus stop is just around the corner.", "버스 정류장은 바로 근처야."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:imperatives"], prompt: "You want to suggest taking the subway TOGETHER. What do you say?",
        options: [
          { text: "Take the subway.", why: "상대에게만 하는 지시입니다." },
          { text: "Let's take the subway.", why: "정답. 함께 하자는 제안입니다." },
          { text: "You take the subway.", why: "명령처럼 들리고 나는 포함되지 않습니다." },
        ],
        answer: 1,
        feedback: fb("함께 하자는 제안은 Let's + 동사원형입니다.", "Let's + 동사원형", "부정: Let's not walk.", "Let's go by train.", "기차로 가자."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:imperatives"], instruction: "Make it polite with 'please'.", source: "Wait here.",
        answers: ["Please wait here", "Wait here, please", "Please wait here.", "Wait here please"],
        feedback: fb("please를 앞이나 뒤에 붙이면 공손해집니다.", "Please + 동사원형 / …, please.", "낯선 사람에게는 Could you …?도 좋습니다.", "Please take a seat.", "앉으세요."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:sequencing-directions"],
        audio: "When you get to the lights, turn left.",
        answers: ["When you get to the lights, turn left", "When you get to the lights turn left", "When you get to the traffic lights, turn left"],
        feedback: fb("When you get to …, turn …은 길 안내의 기본 틀입니다.", "When you get to …, turn left.", "lights는 신호등(traffic lights)입니다.", "When you get to the end, turn right.", "끝에 다다르면 오른쪽으로 도세요."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: TOUR, question: "Where do you go just after crossing the road at the traffic lights?",
        options: [
          { text: "Into Samcheong-dong", why: "정답: 'cross the road at the traffic lights and go into Samcheong-dong.'" },
          { text: "To Anguk Station", why: "안국역은 Finally로 시작하는 마지막 장소입니다. 신호등을 건넌 직후는 삼청동입니다." },
          { text: "Back to the palace", why: "궁으로 돌아가라는 말은 없습니다. cross the road 바로 뒤의 go into Samcheong-dong을 보세요." },
        ],
        answer: 0,
        feedback: fb("cross … and go into …로 두 행동이 이어집니다.", "cross … and go into …", "순서 질문은 Then, After that을 기준으로 찾으세요.", "Cross the bridge and go into the park.", "다리를 건너 공원으로 들어가세요."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:directions-stress", "speaking"],
        target: "Turn right at the second traffic lights.",
        feedback: fb("RIGHT, SECOND, LIGHTS에 강세를 두고 /r/과 /l/을 구별하세요.", "turn RIGHT at the SECOND traffic LIGHTS", "right와 lights의 첫소리 차이에 주의하세요.", "Turn left at the first lights.", "첫 신호등에서 왼쪽으로 도세요."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:sequencing-directions"],
        prompt: "Write 3–4 sentences giving directions from your classroom or office to the nearest café.",
        promptKo: "교실이나 사무실에서 가장 가까운 카페까지 가는 길을 3~4문장으로 쓰세요. 순서 표현과 명령문을 쓰세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\b(first|then|after that|finally)\\b", label: "순서 표현" },
          { pattern: "\\b(go|turn|walk|take|cross)\\b", label: "명령문 동사" },
        ],
        sample: "First, go out of the main door and turn left. Then walk straight until you see a bank. The café is next to the bank, on your right. It takes about three minutes.",
        feedback: fb("순서 표현과 명령문으로 짧고 분명하게 안내했는지 확인하세요.", "First, … Then … + 위치", "기준 건물을 하나 넣으면 훨씬 찾기 쉽습니다.", "Then cross the road and it's on your left.", "그다음 길을 건너면 왼쪽에 있어요."),
      },
    ],
  },
];
