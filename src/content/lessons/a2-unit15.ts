import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u15";

const DETOX =
  "My week without a smartphone\nLast month, I looked at my screen time. I was shocked: I used my smartphone for six hours a day! So I decided to try a digital detox. For one week, I turned my phone off and put it in a drawer.\nThe first two days were hard. I kept reaching for my pocket, but my phone wasn't there. My friends couldn't text me, so I called them from my old home phone. My sister thought I was crazy. \"How will you find restaurants? How will you take photos?\" she asked me.\nBy day four, things were different. I slept better because I didn't look at a screen in bed. I read two books, and I cooked dinner with my roommate every night. We talked a lot more.\nOn day seven, I turned my phone back on. There were 214 messages, but only five were important. Now I keep my phone in the kitchen at night, and I turned off most notifications. My phone is still useful, but it isn't the boss of my life anymore.";

export const a2Unit15: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Technology", titleKo: "기술 어휘",
    objective: "휴대폰과 기술에 관한 기본 단어(smartphone, battery, charger, password, screen, app)를 자주 쓰는 표현과 함께 익힙니다.",
    vocabIds: ["smartphone", "battery", "charger", "password", "screen", "app"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:battery"], prompt: "Your phone is at 1%. What do you say?",
        options: [
          { text: "My battery is almost dead.", why: "정답. 배터리가 거의 다 됐다는 자연스러운 표현입니다." },
          { text: "My battery is almost died.", why: "dead(형용사)를 써야 합니다. died는 과거형 동사입니다." },
          { text: "My battery went out.", why: "배터리에는 went out을 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("배터리가 다 되면 The battery is dead.라고 합니다.", "My battery is dead. / My phone died.", "low battery = 배터리 부족.", "My phone died during the call.", "통화 중에 폰이 꺼졌어."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:charger"], sentence: "My phone is dying. Can I borrow your ___?",
        answers: ["charger", "phone charger"], traps: { charge: "charge는 '충전하다'라는 동사입니다. 물건은 charger.", battery: "배터리를 빌리지는 않죠. 빌리는 것은 충전기입니다." },
        feedback: fb("충전기 = charger, 충전하다 = charge.", "borrow your charger / charge my phone", "-er이 붙으면 그 일을 하는 물건이나 사람이 됩니다.", "I need to charge my laptop.", "노트북을 충전해야 해."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:password"], sentence: "I can't open my email. I forgot my ___.",
        answers: ["password"], traps: { pin: "이메일에는 보통 password를 씁니다. PIN은 숫자 비밀번호입니다.", passport: "passport는 여권입니다." },
        feedback: fb("로그인할 때 필요한 것은 password입니다.", "forget / change / enter your password", "passport(여권)와 철자를 구별하세요.", "Please enter your password.", "비밀번호를 입력하세요."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:screen"], sentence: "There's a message in the screen.",
        answers: ["There's a message on the screen", "There is a message on the screen"],
        feedback: fb("화면 '위에' 보인다고 생각해 on the screen을 씁니다.", "on the screen", "on TV, on the radio, on the internet도 on.", "What's on your screen?", "화면에 뭐가 떠 있어?"),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:app"], prompt: "How do you say '어플 다운받았어' in English?",
        options: [
          { text: "I downloaded the appl.", why: "appl이라는 말은 없습니다." },
          { text: "I downloaded the app.", why: "정답. app /æp/." },
          { text: "I downloaded the apple.", why: "apple은 사과입니다." },
        ],
        answer: 1,
        feedback: fb("application의 줄임말은 app이고 [앱]으로 발음합니다.", "download / open / update an app", "'어플'은 콩글리시입니다.", "Is there an app for that?", "그거 하는 앱 있어?"),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:smartphone", "vocab:screen"], ko: "나는 폰을 떨어뜨려서 화면이 깨졌어.",
        words: ["I", "dropped", "my", "phone", "and", "cracked", "the", "screen"], answers: ["I dropped my phone and cracked the screen"],
        feedback: fb("crack = 금이 가게 하다. 휴대폰 사고에서 자주 씁니다.", "crack the screen / a cracked screen", "drop = 떨어뜨리다.", "My screen is cracked.", "내 화면이 깨졌어."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:smartphone", "vocab:app"], source: "나는 스마트폰으로 영어 앱을 매일 써.",
        answers: ["I use an English app on my smartphone every day", "I use an English app on my phone every day", "I use English apps on my smartphone every day", "I use an English app every day on my smartphone", "Every day I use an English app on my smartphone"],
        feedback: fb("'스마트폰으로'는 on my smartphone입니다.", "use an app on my phone", "with my phone보다 on my phone이 자연스럽습니다.", "I watch videos on my phone.", "나는 폰으로 영상을 봐."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Object pronouns", titleKo: "목적격 대명사",
    objective: "동사와 전치사 뒤에 me, him, her, us, them, it을 쓰고, 물건을 it / them으로 받아 목적어를 빠뜨리지 않습니다.",
    grammarTopicId: "object-pronouns",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:object-pronouns"], sentence: "Minsu didn't answer, so I texted ___ again.",
        answers: ["him"], traps: { he: "동사 texted 뒤 목적어 자리이므로 him입니다.", his: "his는 '그의'라는 소유격입니다." },
        feedback: fb("동사 뒤 목적어 자리에는 목적격 him.", "I texted him.", "he(주격) → him(목적격).", "I called her last night.", "어젯밤에 그녀에게 전화했어."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:object-pronouns"], prompt: "Where's my charger? I can't find ___.",
        options: [
          { text: "it", why: "정답. 물건 하나(charger)는 it으로 받습니다." },
          { text: "them", why: "charger는 하나이므로 it입니다." },
          { text: "(nothing)", why: "find는 목적어가 필요합니다. 생략하면 틀린 문장입니다." },
        ],
        answer: 0,
        feedback: fb("물건 하나는 it, 여러 개는 them. 목적어를 빠뜨리지 마세요.", "I can't find it.", "한국어처럼 목적어를 생략하지 않습니다.", "I like this app. I use it a lot.", "이 앱 좋아. 많이 써."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:object-pronouns"], sentence: "Can you send the photos to we?",
        answers: ["Can you send the photos to us?", "Can you send the photos to us", "Can you send us the photos?", "Can you send us the photos"],
        feedback: fb("전치사 to 뒤에는 목적격 us.", "send … to us / send us …", "we(주격) → us(목적격).", "Come with us!", "우리랑 같이 가자!"),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:object-pronouns"], prompt: "I bought new earphones, but I lost ___ on the bus.",
        options: [
          { text: "it", why: "earphones는 복수이므로 them입니다." },
          { text: "them", why: "정답. 복수 물건은 them." },
          { text: "they", why: "they는 주어 자리에 씁니다." },
        ],
        answer: 1,
        feedback: fb("복수 명사(earphones, glasses, keys)는 them으로 받습니다.", "I lost them.", "earphones, headphones, glasses는 항상 복수.", "Where are my keys? I need them.", "내 열쇠 어디 있지? 필요한데."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:object-pronouns"], instruction: "Replace the underlined words with a pronoun: I showed (my sister) (the app).", source: "I showed my sister the app.",
        answers: ["I showed her the app", "I showed it to her"],
        feedback: fb("my sister → her (목적격).", "show + 사람 + 물건", "물건까지 대명사면 show it to her.", "Show me your new phone!", "새 폰 보여 줘!"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:object-pronouns"], ko: "이거 하는 방법 좀 보여 줄래?",
        words: ["Can", "you", "show", "me", "how", "to", "do", "this"], answers: ["Can you show me how to do this"],
        feedback: fb("show + me + how to 동사 = 나에게 ~하는 법을 보여 주다.", "show me how to …", "기술 도움을 청할 때 자주 씁니다.", "Can you teach me how to use it?", "그거 쓰는 법 좀 가르쳐 줄래?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:object-pronouns"], source: "그녀가 나에게 링크를 보내 줬어.",
        answers: ["She sent me the link", "She sent the link to me", "She sent me a link", "She sent a link to me"],
        feedback: fb("send + 사람 + 물건 또는 send + 물건 + to + 사람.", "She sent me the link.", "나에게 = me (to I ✗).", "Send me a message.", "나한테 메시지 보내."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: phrasal verbs", titleKo: "발음: 구동사 연음과 강세",
    objective: "turn it off, set it up처럼 구동사를 한 덩어리로 이어 말하고, 동사일 때는 뒤쪽 부사에 강세를 둡니다.",
    pronunciationId: "phrasal-verb-linking",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:phrasal-verb-linking"], prompt: "How does 'set it up' usually sound in American English?",
        options: [
          { text: "[셋 / 잇 / 업]", why: "단어마다 끊으면 부자연스럽습니다." },
          { text: "[세리럽]", why: "정답. 모음 사이 t가 [ㄹ]로 바뀌고 모두 이어집니다." },
          { text: "[세트이트업]", why: "'으' 소리를 넣으면 음절이 늘어납니다." },
        ],
        answer: 1,
        feedback: fb("자음 + 모음은 이어지고, 모음 사이 t는 [ㄹ]처럼 됩니다.", "set_it_up → [세리럽]", "put it on → [푸리론]도 같은 원리.", "Let me set it up for you.", "내가 설치해 줄게."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:phrasal-verb-linking"], prompt: "Which word gets the main stress? 'Please turn it off.'",
        options: [
          { text: "turn", why: "구동사는 보통 뒤쪽 부사가 더 강합니다." },
          { text: "it", why: "대명사는 약하게 말합니다." },
          { text: "off", why: "정답. 구동사는 부사(off)에 주강세가 옵니다." },
        ],
        answer: 2,
        feedback: fb("구동사를 동사로 쓸 때는 부사에 강세: turn it OFF.", "turn it OFF / set it UP", "명사가 되면 앞 강세: a BACKup.", "Can you turn it DOWN?", "소리 좀 줄여 줄래?"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:phrasal-verb-linking", "listening"],
        audio: "The TV is too loud. Can you turn it down?",
        answers: ["The TV is too loud. Can you turn it down?", "The TV is too loud. Can you turn it down", "The TV is too loud Can you turn it down"],
        feedback: fb("turn it down이 [터니라운]처럼 이어서 들립니다.", "turn_it_DOWN", "turn down = 소리를 줄이다.", "Turn it up! I love this song.", "소리 키워! 나 이 노래 좋아해."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:phrasal-verb-linking", "listening"],
        audio: "Plug it in and wait a minute.", options: ["Plug it in and wait a minute.", "Pick it up and wait a minute."], answers: ["Plug it in and wait a minute."],
        feedback: fb("plug it in [플러기린] vs pick it up [피키럽]: 마지막 부사를 잘 들으세요.", "plug_it_IN", "강세 받은 부사가 뜻을 결정합니다.", "Pick it up, please.", "그거 좀 집어 줘."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:phrasal-verb-linking", "speaking"],
        target: "Turn it off and turn it on again.",
        feedback: fb("[터니로프 앤 터니론 어게인]처럼 이어 말하고 OFF와 ON에 강세를 두세요.", "turn it OFF and turn it ON aGAIN", "기술 지원의 첫 번째 조언으로 유명한 문장입니다.", "Have you tried turning it off and on again?", "껐다가 다시 켜 봤어요?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:phrasal-verb-linking", "speaking"],
        target: "I backed up my photos and logged in again.",
        feedback: fb("backed up [백텁], logged in [로그딘]처럼 -ed 뒤 모음과 이어집니다.", "I BACKED UP my PHOtos and LOGGED IN aGAIN", "-ed의 /t/ /d/가 다음 모음에 붙습니다.", "I logged out and logged in again.", "로그아웃했다가 다시 로그인했어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Explain how to use an app", titleKo: "말하기: 앱 사용법 설명하기",
    objective: "자주 쓰는 앱을 소개하고 사용 순서(First, Then, After that)와 구동사, 목적격 대명사를 써서 사용법을 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:object-pronouns"],
        target: "Which app do you use the most, and how do you use it?",
        feedback: fb("가장 많이 쓰는 앱과 사용법을 묻는 질문입니다.", "Which app …? How do you use it?", "it = the app.", "I use it every morning.", "나는 매일 아침 그걸 써."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:app"],
        target: "Which app do you use the most?", promptKo: "가장 많이 쓰는 앱이 무엇인지, 무엇에 쓰는지 말하세요.",
        requirements: [
          { pattern: "\\b(app|application)\\b", label: "app" },
          { pattern: "\\b(use|for|to)\\b", label: "use … / for … / to …" },
        ],
        feedback: fb("I use + 앱 + to 동사 / for 명사로 용도를 말합니다.", "I use … to … / for …", "the most = 가장 많이.", "I use a map app the most. I use it to find places.", "지도 앱을 제일 많이 써. 장소 찾을 때 써."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:separable-phrasal-verbs"],
        target: "How do you start using it?", promptKo: "처음 사용하는 방법을 순서어(First, Then)와 구동사(download, log in, set up 등)로 설명하세요.",
        requirements: [
          { pattern: "\\b(first|then|next|after that)\\b", label: "순서어 (First / Then)" },
          { pattern: "\\b(download|log in|sign up|set (it )?up|open|turn (it )?on|install)\\b", label: "기술 동사 (download / log in …)" },
        ],
        feedback: fb("순서어 + 명령문으로 단계를 차례로 설명합니다.", "First, download it. Then, log in.", "명령문은 주어 없이 동사로 시작합니다.", "First, download the app. Then, log in with your email.", "먼저 앱을 받고, 그다음 이메일로 로그인해."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:object-pronouns"],
        target: "Who uses it with you?", promptKo: "그 앱을 누구와 함께 쓰는지 목적격 대명사(me, him, her, us, them)를 넣어 말하세요.",
        requirements: [
          { pattern: "\\b(me|him|her|us|them)\\b", label: "목적격 대명사" },
        ],
        feedback: fb("with, to, for 뒤나 동사 뒤에 목적격을 씁니다.", "I chat with them. / They send me …", "with he ✗ → with him.", "My friends use it too. I send them photos.", "친구들도 써. 나는 걔들한테 사진을 보내."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:turn-off"],
        target: "Is there anything you don't like about it?", promptKo: "그 앱의 단점이나 불편한 점을 말하세요. but, because, sometimes 등을 활용하세요.",
        requirements: [
          { pattern: "\\b(but|because|sometimes|too|annoying|slow|expensive|ads?)\\b", label: "단점 표현 (but / too / annoying …)" },
        ],
        feedback: fb("단점은 but, too, sometimes로 부드럽게 말할 수 있습니다.", "It's great, but sometimes …", "too + 형용사 = 너무 ~해서 문제.", "It's useful, but there are too many ads.", "유용한데 광고가 너무 많아."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:separable-phrasal-verbs"],
        audio: "First, download the app. Then sign up with your email.",
        answers: ["First, download the app. Then sign up with your email", "First download the app. Then sign up with your email", "First, download the app. Then, sign up with your email"],
        feedback: fb("sign up [사이넙]: 가입하다.", "sign up with your email", "sign up = 가입, log in = 로그인.", "Sign up for free!", "무료로 가입하세요!"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Tech phrasal verbs", titleKo: "기술 구동사",
    objective: "기기를 다룰 때 쓰는 구동사(turn on, turn off, plug in, set up, back up, log in)의 뜻과 반대말을 익힙니다.",
    vocabIds: ["turn-on", "turn-off", "plug-in", "set-up", "back-up", "log-in"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:turn-on"], prompt: "It's dark in here. Can you ___ the light?",
        options: [
          { text: "open", why: "불은 open하지 않고 turn on 합니다." },
          { text: "turn on", why: "정답." },
          { text: "turn off", why: "어두우니 끄는 것이 아니라 켜야 합니다." },
        ],
        answer: 1,
        feedback: fb("전원을 '켜다'는 turn on / switch on.", "turn on the light / TV / computer", "open the TV는 콩글리시입니다.", "Turn on the air conditioner.", "에어컨 켜."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:log-in"], sentence: "I can't ___ in to my account. Is my password wrong?",
        answers: ["log", "sign"], traps: { login: "동사는 두 단어 log in입니다. 빈칸 뒤에 in이 있습니다.", logged: "can 뒤에는 동사원형입니다." },
        feedback: fb("로그인하다 = log in (to) / sign in (to).", "log in to my account", "명사는 한 단어 login.", "Log in with your email.", "이메일로 로그인하세요."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:turn-off"], sentence: "Please close the light when you leave.",
        answers: ["Please turn off the light when you leave", "Please turn the light off when you leave", "Please switch off the light when you leave"],
        feedback: fb("불을 '끄다'는 turn off / switch off.", "turn off the light", "close the light ✗.", "Turn off your phone, please.", "휴대폰 꺼 주세요."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:back-up"], sentence: "I lost my phone, but luckily I ___ up all my photos last week.",
        answers: ["backed"], traps: { back: "last week이 있으니 과거형입니다.", saved: "빈칸 뒤 up과 어울리는 동사는 back입니다." },
        feedback: fb("back up의 과거형은 backed up.", "I backed up my photos.", "명사는 a backup.", "Did you back up your files?", "파일 백업했어?"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:plug-in"], prompt: "The printer isn't working. What's the first thing to check?",
        options: [
          { text: "Is it plugged in?", why: "정답. 전원이 꽂혀 있는지 확인하는 질문입니다." },
          { text: "Is it logged in?", why: "프린터의 기본 확인 사항으로는 어색합니다." },
          { text: "Is it backed up?", why: "백업은 파일에 쓰는 말입니다." },
        ],
        answer: 0,
        feedback: fb("be plugged in = 플러그가 꽂혀 있다.", "Is it plugged in?", "반대: unplug.", "Unplug it before you clean it.", "청소하기 전에 플러그를 뽑아."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:set-up"], ko: "새 폰 설정하는 것 좀 도와줄 수 있어?",
        words: ["Can", "you", "help", "me", "set", "up", "my", "new", "phone"], answers: ["Can you help me set up my new phone"],
        feedback: fb("help + 사람 + 동사원형 = ~가 …하는 것을 돕다.", "help me set up …", "set up = 설치하다, 설정하다.", "I'll help you set it up.", "설정하는 거 도와줄게."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:turn-off", "vocab:turn-on"], source: "폰을 껐다가 다시 켜 봐.",
        answers: ["Turn your phone off and turn it on again", "Turn off your phone and turn it on again", "Turn your phone off and on again", "Try turning your phone off and on again", "Turn off your phone and turn it back on", "Turn your phone off and turn it back on"],
        feedback: fb("명사 목적어는 두 자리 모두, 대명사는 가운데입니다.", "turn it off / turn it on again", "turn it back on = 다시 켜다.", "Turn the Wi-Fi off and on again.", "와이파이를 껐다 켜 봐."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Separable phrasal verbs", titleKo: "분리 가능한 구동사",
    objective: "turn on the TV / turn the TV on처럼 명사 목적어의 두 위치를 익히고, 대명사는 반드시 가운데(turn it on)에 둡니다.",
    grammarTopicId: "separable-phrasal-verbs",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:separable-phrasal-verbs"], sentence: "The music is too loud. Please turn ___ down.",
        answers: ["it"], traps: { them: "music은 단수(셀 수 없는 명사)라서 it입니다.", "the it": "대명사 앞에는 the를 쓰지 않습니다." },
        feedback: fb("대명사 it은 turn과 down 사이에 들어갑니다.", "turn it down", "turn down it ✗.", "Turn it up!", "소리 키워!"),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:separable-phrasal-verbs"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I set up it last night.", why: "대명사는 동사와 부사 사이에 와야 합니다." },
          { text: "I set it up last night.", why: "정답." },
          { text: "I it set up last night.", why: "영어 어순이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("set + 대명사 + up.", "set it up", "명사라면 set up the TV / set the TV up 둘 다 가능.", "I'll set it up for you.", "내가 설치해 줄게."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:separable-phrasal-verbs"], sentence: "Your phones are ringing. Turn off them, please.",
        answers: ["Your phones are ringing. Turn them off, please", "Your phones are ringing. Turn them off please", "Your phones are ringing. Please turn them off"],
        feedback: fb("대명사 them은 turn과 off 사이로.", "turn them off", "복수 명사 → them.", "Your shoes are dirty. Take them off.", "신발이 더러워. 벗어."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:separable-phrasal-verbs"], prompt: "Which TWO-position sentence is correct? 'Plug ___.'",
        options: [
          { text: "Plug in the charger. / Plug the charger in.", why: "정답. 명사 목적어는 두 위치 모두 가능합니다." },
          { text: "Plug in it. / Plug it in.", why: "Plug in it은 틀립니다. 대명사는 가운데만 가능합니다." },
          { text: "Plug in the charger. / Plug in charger it.", why: "두 번째 문장은 성립하지 않습니다." },
        ],
        answer: 0,
        feedback: fb("명사는 앞뒤 어디든, 대명사는 가운데만.", "plug in the charger / plug the charger in / plug it in", "규칙 하나로 모든 분리형 구동사에 적용됩니다.", "Pick up the box. / Pick the box up. / Pick it up.", "상자를 들어."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:separable-phrasal-verbs"], sentence: "I can't log my account in.",
        answers: ["I can't log in to my account", "I can't log into my account", "I cannot log in to my account"],
        feedback: fb("log in은 분리할 수 없는 구동사이고 to + 대상을 씁니다.", "log in to my account", "into 한 단어로도 씁니다.", "I can't sign in to the app.", "앱에 로그인이 안 돼."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:separable-phrasal-verbs"], instruction: "Replace 'your files' with a pronoun.", source: "Don't forget to back up your files.",
        answers: ["Don't forget to back them up"],
        feedback: fb("your files → them, 그리고 가운데로 이동.", "back them up", "back up them ✗.", "Write down the number. → Write it down.", "번호를 적어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:separable-phrasal-verbs"], source: "TV 좀 꺼 줄래? 나 공부해야 돼.",
        answers: ["Can you turn off the TV? I have to study", "Can you turn the TV off? I have to study", "Could you turn off the TV? I have to study", "Could you turn the TV off? I need to study", "Can you turn off the TV? I need to study", "Can you turn the TV off? I need to study", "Could you turn off the TV? I need to study", "Could you turn the TV off? I have to study"],
        feedback: fb("명사 목적어(the TV)는 turn off 뒤나 가운데 모두 가능합니다.", "turn off the TV / turn the TV off", "공손한 부탁은 Could you …?", "Could you turn the music down?", "음악 소리 좀 줄여 줄래?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a digital detox", titleKo: "읽기: 디지털 디톡스",
    objective: "스마트폰 없이 일주일을 보낸 경험담을 읽고, 시간 순서에 따른 변화와 글쓴이가 바꾼 습관을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:screen"], passage: DETOX, question: "Why did the writer decide to try a digital detox?",
        options: [
          { text: "The phone was broken.", why: "고장 났다는 말은 없습니다. 하루 여섯 시간이나 쓴 것에 놀라 So I decided라고 이어집니다." },
          { text: "The writer used the phone for six hours a day.", why: "정답: 'I used my smartphone for six hours a day!'" },
          { text: "The writer's sister asked them to.", why: "언니(누나)는 오히려 이상하다고 생각했습니다." },
        ],
        answer: 1,
        feedback: fb("첫 문단에서 계기(screen time)가 나옵니다.", "I looked at my screen time. I was shocked.", "screen time = 화면 사용 시간.", "My screen time is too high.", "내 화면 사용 시간이 너무 길어."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:turn-off"], passage: DETOX, question: "What did the writer do with the phone?",
        options: [
          { text: "Turned it off and put it in a drawer", why: "정답: 'I turned my phone off and put it in a drawer.'" },
          { text: "Gave it to a roommate", why: "룸메이트는 저녁을 함께 요리한 사람입니다. 휴대폰은 put it in a drawer, 서랍에 넣었습니다." },
          { text: "Sold it", why: "일주일 뒤 다시 켰습니다." },
        ],
        answer: 0,
        feedback: fb("turned my phone off: 명사 목적어가 가운데에 들어간 구동사입니다.", "turned my phone off / put it in a drawer", "it = my phone.", "I put it in my bag.", "그거 가방에 넣었어."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:object-pronouns"], passage: DETOX, question: "How did the writer contact friends?",
        options: [
          { text: "By email", why: "이메일은 나오지 않습니다. I called them from my old home phone이 답입니다." },
          { text: "By calling them from an old home phone", why: "정답: 'I called them from my old home phone.'" },
          { text: "The writer didn't contact anyone.", why: "집 전화로 친구들에게 전화했습니다." },
        ],
        answer: 1,
        feedback: fb("them = my friends (목적격 대명사).", "I called them.", "앞 문장의 friends를 them이 받습니다.", "I miss my friends. I'll call them.", "친구들 보고 싶다. 전화해야지."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: DETOX, question: "Which was NOT a good change during the week?",
        options: [
          { text: "The writer slept better.", why: "I slept better로 본문에 나온 좋은 변화입니다. 문제는 좋은 변화가 '아닌' 것을 묻습니다." },
          { text: "The writer read two books.", why: "I read two books로 본문에 나온 좋은 변화입니다. 문제는 좋은 변화가 '아닌' 것을 묻습니다." },
          { text: "The writer got 214 important messages.", why: "정답. 214개 중 중요한 메시지는 5개뿐이었습니다." },
        ],
        answer: 2,
        feedback: fb("NOT 문제는 본문과 다른 선택지를 찾습니다.", "There were 214 messages, but only five were important.", "숫자 정보를 꼼꼼히 확인하세요.", "Only a few were important.", "중요한 것은 몇 개뿐이었다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:smartphone"], passage: DETOX, question: "What does the writer do now?",
        options: [
          { text: "Never uses a phone", why: "폰은 여전히 유용하다고 했습니다." },
          { text: "Keeps the phone in the kitchen at night and turned off most notifications", why: "정답: 마지막 문단에 나옵니다." },
          { text: "Uses the phone for eight hours a day", why: "여덟 시간은 나오지 않습니다. 여섯 시간도 디지털 디톡스를 하기 전의 일입니다." },
        ],
        answer: 1,
        feedback: fb("마지막 문단이 현재의 새로운 습관을 알려 줍니다.", "Now I keep … / I turned off most notifications.", "notification = 알림.", "I turned off my notifications.", "알림을 껐어."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "My phone is still useful, but it isn't the boss of my life anymore.",
        answers: ["내 폰은 여전히 유용하지만 더 이상 내 삶의 주인이 아니다", "휴대폰은 아직 유용하지만 이제 내 삶의 주인은 아니야", "내 폰은 여전히 쓸모 있지만 더 이상 내 인생을 지배하지 않는다", "내 휴대폰은 여전히 유용하지만 더는 내 삶의 보스가 아니다", "폰은 여전히 유용하지만 이제 더 이상 내 삶을 지배하지 않아"],
        feedback: fb("not … anymore = 더 이상 ~아니다.", "It isn't … anymore.", "still(여전히)과 anymore(더 이상)를 대비해 보세요.", "I don't play that game anymore.", "그 게임 이제 안 해."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a tech support call", titleKo: "듣기: 고객 지원 전화",
    objective: "인터넷 고장으로 고객 센터에 전화한 대화를 듣고 문제, 지시 사항, 해결 방법을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:app"],
        audio: "Hello, my internet isn't working, and the app won't open.",
        answers: ["Hello, my internet isn't working, and the app won't open", "Hello my internet isn't working and the app won't open", "Hello, my internet is not working, and the app will not open"],
        feedback: fb("won't open = (아무리 해도) 열리지 않는다.", "isn't working / won't open", "기계가 말을 안 들을 때 won't를 씁니다.", "My car won't start.", "차 시동이 안 걸려."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:plug-in"],
        audio: "OK. First, can you check the router? Is it plugged in?", options: ["The agent asks about the router's power.", "The agent asks for a password.", "The agent asks for the customer's address."], answers: ["The agent asks about the router's power."],
        feedback: fb("Is it plugged in? = 전원이 꽂혀 있나요?", "Is it plugged in?", "router = 공유기.", "Check that the cable is plugged in.", "케이블이 꽂혀 있는지 확인하세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:separable-phrasal-verbs"],
        audio: "Great. Now turn it off, wait thirty seconds, and turn it back on.", options: ["Restart the router.", "Buy a new router.", "Call back tomorrow."], answers: ["Restart the router."],
        feedback: fb("turn it off … turn it back on = 재시작하다.", "turn it off / turn it back on", "restart = 다시 시작하다.", "Restart your computer.", "컴퓨터를 다시 시작하세요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:log-in"],
        audio: "It's working now, but I can't log in to my account.",
        answers: ["It's working now, but I can't log in to my account", "It's working now but I can't log in to my account", "It is working now, but I cannot log in to my account"],
        feedback: fb("log in to [로긴투]가 이어서 들립니다.", "log in to my account", "account = 계정.", "I can't log in to the website.", "웹사이트에 로그인이 안 돼."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:password"],
        audio: "No problem. I'll send you a link. You can reset your password with it.", options: ["The agent will change the password for the customer.", "The customer will get a link to reset the password.", "The customer needs to visit the store."], answers: ["The customer will get a link to reset the password."],
        feedback: fb("send you a link: 목적격 you. with it = 그 링크로.", "I'll send you a link.", "reset = 재설정하다.", "Click the link to reset your password.", "링크를 눌러 비밀번호를 재설정하세요."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:separable-phrasal-verbs"],
        target: "My laptop is really slow. What should I do?", promptKo: "느린 노트북에 대해 구동사(turn off, back up, set up 등)를 써서 조언 두 가지를 하세요.",
        requirements: [
          { pattern: "\\b(turn|restart|back|close|delete|update|clean|plug|shut|switch|try|should)\\b", label: "조언 동사" },
          { pattern: "\\b(off|on|up|down|out|in|again)\\b", label: "구동사 부사 (off / up …)" },
        ],
        feedback: fb("명령문이나 You should + 동사로 조언합니다.", "Turn it off and on again. / Back up your files.", "대명사는 가운데: turn it off.", "Try turning it off and on again, and close some apps.", "껐다 켜 보고 앱 몇 개를 닫아 봐."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a product review", titleKo: "쓰기: 제품 후기",
    objective: "최근에 산 기기나 앱의 장점과 단점, 추천 여부를 담은 짧은 온라인 후기를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence is the best way to END a product review?",
        options: [
          { text: "I bought it last week.", why: "구매 시기는 보통 후기의 시작에 씁니다." },
          { text: "Overall, I'd recommend it to students who need a light laptop.", why: "정답. 전체 평가와 추천 대상을 정리합니다." },
          { text: "The battery is good.", why: "세부 장점이라 마무리로는 약합니다." },
        ],
        answer: 1,
        feedback: fb("후기는 Overall, I'd (not) recommend it …으로 마무리합니다.", "Overall, I'd recommend it to …", "recommend it to + 사람.", "I'd recommend it to anyone.", "누구에게나 추천해요."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:separable-phrasal-verbs"], sentence: "It was easy to set up it, and I use it every day.",
        answers: ["It was easy to set it up, and I use it every day", "It was easy to set it up and I use it every day"],
        feedback: fb("대명사는 구동사 가운데: set it up.", "easy to set it up", "후기에서 자주 쓰는 표현입니다.", "It's easy to turn it on.", "켜기 쉬워요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:object-pronouns", "grammar:separable-phrasal-verbs"],
        prompt: "Write a review of a device or app you use (6–8 sentences).",
        promptKo: "사용 중인 기기나 앱의 후기를 6~8문장으로 쓰세요. 장점과 단점(but / however), 구동사(set up, turn on 등), 목적격 대명사(it / them), 추천 문장(I'd recommend it …)을 넣으세요.",
        minWords: 55,
        requirements: [
          { pattern: "\\b(but|however)\\b", label: "장단점 대조 (but / however)" },
          { pattern: "\\b(set (it |them )?up|turn(s|ed)? (it |them )?(on|off)|plug(ged)? (it )?in|back(ed)? (it |them )?up|log(ged)? in|sign(ed)? up)\\b", label: "구동사" },
          { pattern: "\\b(it|them)\\b", label: "it / them" },
          { pattern: "\\brecommend\\b", label: "recommend" },
        ],
        sample: "I bought a pair of wireless earphones last month, and I use them every day. It was really easy to set them up. I just turned them on and connected them to my phone. The sound is clear, and the battery lasts about six hours. However, the case is a little big, so I can't carry it in my small pocket. Also, they sometimes turn off by themselves. Overall, I'd recommend them to people who listen to music on the bus.",
        feedback: fb("구매 → 장점 → 단점 → 전체 평가 순서로 쓰면 읽기 쉬운 후기가 됩니다.", "I bought … It was easy to set it up. However, … Overall, I'd recommend it …", "복수 물건(earphones)은 them으로 일관되게 받으세요.", "It's cheap, but the battery doesn't last long.", "저렴하지만 배터리가 오래가지 않아요."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Possessive pronouns", titleKo: "소유대명사 (mine, yours)",
    objective: "my / mine, your / yours처럼 소유격과 소유대명사를 구별하고, Whose …?로 누구 것인지 묻고 답합니다.",
    grammarTopicId: "possessive-pronouns",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:possessive-pronouns"], sentence: "Is this your charger? No, it isn't ___. Mine is white.",
        answers: ["mine"], traps: { my: "뒤에 명사가 없으니 소유대명사 mine입니다.", me: "me는 목적격입니다." },
        feedback: fb("명사 없이 혼자 쓰는 '내 것'은 mine.", "It isn't mine.", "my + 명사 / mine 혼자.", "That bag is mine.", "그 가방 내 거야."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:possessive-pronouns"], prompt: "___ phone is ringing?",
        options: [
          { text: "Who's", why: "Who's는 Who is의 줄임말입니다." },
          { text: "Whose", why: "정답. 누구의 = Whose." },
          { text: "Who", why: "명사 앞에서 소유를 물을 때는 Whose입니다." },
        ],
        answer: 1,
        feedback: fb("소유를 묻는 의문사는 Whose. Who's와 발음이 같습니다.", "Whose phone is ringing?", "Who's calling? = Who is calling?", "Whose laptop is this?", "이거 누구 노트북이야?"),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:possessive-pronouns"], sentence: "Is this charger your's?",
        answers: ["Is this charger yours?", "Is this charger yours", "Is this your charger?"],
        feedback: fb("소유대명사에는 아포스트로피가 없습니다.", "yours, hers, ours, theirs", "your's ✗, her's ✗.", "Is this pen yours?", "이 펜 네 거야?"),
      },
      {
        id: `${U}-l10-e4`, type: "fill", tags: ["grammar:possessive-pronouns"], sentence: "Their Wi-Fi is much faster than ___. We should change our provider.",
        answers: ["ours"], traps: { our: "뒤에 명사가 없으니 ours입니다.", us: "us는 목적격입니다." },
        feedback: fb("ours = our Wi-Fi. 비교에서 반복을 피합니다.", "faster than ours", "than 뒤 소유대명사.", "Your house is bigger than ours.", "너희 집이 우리 집보다 커."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:possessive-pronouns"], prompt: "Choose the correct sentence.",
        options: [
          { text: "This is mine phone.", why: "명사 앞에는 소유격 my입니다." },
          { text: "This phone is mine.", why: "정답." },
          { text: "This phone is my.", why: "명사 없이 혼자일 때는 mine입니다." },
        ],
        answer: 1,
        feedback: fb("뒤에 명사가 있으면 my, 없으면 mine.", "my phone = mine", "This is my phone.도 맞습니다.", "That seat is mine.", "그 자리 내 자리야."),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:possessive-pronouns"], instruction: "Rewrite with a possessive pronoun.", source: "This laptop is her laptop.",
        answers: ["This laptop is hers"],
        feedback: fb("her laptop → hers.", "This laptop is hers.", "her's ✗.", "That car is their car. → That car is theirs.", "그 차는 그들 것이다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:possessive-pronouns"], source: "내 배터리가 다 됐어. 네 거 빌려도 돼?",
        answers: ["My battery is dead. Can I borrow yours?", "My battery is dead. Can I borrow yours", "My battery died. Can I borrow yours?", "My battery is dead. Could I borrow yours?", "My battery is dead. May I borrow yours?", "My phone is dead. Can I borrow yours?"],
        feedback: fb("'네 거' = yours (your phone).", "Can I borrow yours?", "같은 명사를 반복하지 않습니다.", "I forgot my pen. Can I use yours?", "펜을 깜빡했어. 네 거 써도 돼?"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 15 exam", titleKo: "15단원 시험",
    objective: "A2 15단원의 기술 어휘와 구동사, 목적격 대명사, 분리 가능한 구동사, 소유대명사, 구동사 연음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:object-pronouns"], sentence: "I like this app. I use ___ every day.",
        answers: ["it"], traps: { them: "app은 하나이므로 it입니다.", its: "its는 소유격입니다. 목적어 자리에는 it." },
        feedback: fb("물건 하나는 it으로 받고, 목적어를 빠뜨리지 않습니다.", "I use it every day.", "use는 목적어가 필요합니다.", "I love this song. I listen to it a lot.", "이 노래 좋아. 많이 들어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:separable-phrasal-verbs"], prompt: "The light is on. ___",
        options: [
          { text: "Turn off it.", why: "대명사는 동사와 부사 사이로 와야 합니다." },
          { text: "Turn it off.", why: "정답." },
          { text: "Close it.", why: "불은 close하지 않고 turn off 합니다." },
        ],
        answer: 1,
        feedback: fb("동사 + 대명사 + 부사.", "Turn it off.", "turn off the light / turn the light off도 가능.", "Turn them off.", "그것들을 꺼."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:possessive-pronouns"], sentence: "Your phone is newer than my.",
        answers: ["Your phone is newer than mine", "Your phone is newer than my phone"],
        feedback: fb("뒤에 명사가 없으므로 mine.", "newer than mine", "my 뒤에는 반드시 명사.", "Her bag is bigger than mine.", "그녀의 가방이 내 것보다 커."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:charger"], sentence: "I need to ___ my phone. The battery is at 2%.",
        answers: ["charge"], traps: { charger: "charger는 충전기(명사)입니다. to 뒤에는 동사 charge.", plug: "plug 뒤에는 in이 필요합니다." },
        feedback: fb("동사 charge(충전하다) / 명사 charger(충전기).", "charge my phone", "to + 동사원형.", "Did you charge your laptop?", "노트북 충전했어?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:log-in"], prompt: "Which is the opposite of 'log in'?",
        options: [
          { text: "log off", why: "일부에서 쓰지만 짝으로 가장 흔한 것은 log out입니다." },
          { text: "log out", why: "정답." },
          { text: "log down", why: "log down은 쓰지 않습니다. in의 반대인 out을 써서 log out이라고 합니다." },
        ],
        answer: 1,
        feedback: fb("log in ↔ log out, sign in ↔ sign out.", "log in / log out", "turn on ↔ turn off처럼 짝으로 외우세요.", "Don't forget to log out.", "로그아웃하는 거 잊지 마."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:separable-phrasal-verbs", "grammar:object-pronouns"], instruction: "Replace 'the new printer' with a pronoun.", source: "Can you set up the new printer?",
        answers: ["Can you set it up?", "Can you set it up"],
        feedback: fb("the new printer → it, 구동사 가운데로.", "set it up", "set up it ✗.", "Can you plug it in?", "그거 꽂아 줄래?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:phrasal-verb-linking"],
        audio: "Did you back it up?", options: ["Did you back it up?", "Did you pick it up?"], answers: ["Did you back it up?"],
        feedback: fb("back it up [배키럽] vs pick it up [피키럽]: 첫 모음 /æ/와 /ɪ/를 구별하세요.", "back_it_UP", "구동사는 부사 UP이 강하게 들립니다.", "Yes, I backed it up yesterday.", "응, 어제 백업했어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: DETOX, question: "How did the writer feel about the phone at the end of the story?",
        options: [
          { text: "It's useless, so they threw it away.", why: "여전히 유용하다고 했습니다." },
          { text: "It's useful, but it doesn't control their life anymore.", why: "정답: 'My phone is still useful, but it isn't the boss of my life anymore.'" },
          { text: "They need it more than before.", why: "더 필요해진 것이 아니라 it isn't the boss of my life anymore, 더는 휘둘리지 않는다고 했습니다." },
        ],
        answer: 1,
        feedback: fb("글의 마지막 문장이 결론입니다.", "still useful / not the boss anymore", "still ↔ not … anymore.", "I still use it, but not so much.", "아직 쓰지만 그렇게 많이는 아니야."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:phrasal-verb-linking", "speaking"],
        target: "Plug it in, turn it on, and log in.",
        feedback: fb("[플러기린, 터니론, 앤 로긴]: 세 구동사 모두 이어서 말하고 부사에 강세를 두세요.", "PLUG it IN, TURN it ON, and LOG IN", "쉼표에서 살짝 끊고 다시 이어 갑니다.", "Set it up and turn it on.", "설치하고 켜."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:possessive-pronouns", "grammar:object-pronouns"], source: "이거 누구 충전기야? 내가 그녀한테 줄게.",
        answers: ["Whose charger is this? I'll give it to her", "Whose charger is this? I will give it to her", "Whose is this charger? I'll give it to her", "Whose charger is this? I'll give it back to her"],
        feedback: fb("Whose + 명사 / give it to her (물건이 it이면 to + 사람).", "Whose …? / give it to her", "give her it보다 give it to her가 자연스럽습니다.", "Whose bag is this? I'll take it to him.", "이거 누구 가방이야? 내가 그에게 가져다줄게."),
      },
    ],
  },
];
