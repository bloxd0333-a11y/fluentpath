import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u11";

const CARD =
  "You're invited!\nMinho Park and Sarah Lee are getting married.\nWould you like to join us on Saturday, 16 May at 1 p.m. at the Garden Hall, Hannam-dong?\nThe ceremony starts at 1 p.m. and lunch is served at 2 p.m. After lunch, we're having a small party with music and games, so please bring your dancing shoes!\nPlease reply by 30 April and let us know if you are bringing a guest. If you have any food allergies, please tell us in your reply.\nThere is no parking at the hall, so please take the subway (Hangangjin Station, exit 3). It's a five-minute walk.\nNo gifts, please. Your company is the best gift!";

export const a2Unit11: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Events and celebrations", titleKo: "행사와 축하 어휘",
    objective: "행사와 축하에 관한 단어(wedding, celebrate, anniversary, graduation, guest, housewarming)를 자주 쓰는 표현과 함께 익힙니다.",
    vocabIds: ["wedding", "celebrate", "anniversary", "graduation", "guest", "housewarming"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:housewarming"], prompt: "You move into a new apartment and invite friends. It's a ___ party.",
        options: [
          { text: "housewarming", why: "정답. 새집으로 이사한 뒤 여는 집들이입니다." },
          { text: "graduation", why: "graduation은 졸업입니다." },
          { text: "anniversary", why: "anniversary는 기념일입니다." },
        ],
        answer: 0,
        feedback: fb("집들이는 housewarming (party)입니다.", "have a housewarming party", "새집을 '따뜻하게 데운다'는 뜻에서 나왔습니다.", "I'm bringing a plant to her housewarming.", "그녀 집들이에 화분을 가져갈 거야."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:anniversary"], sentence: "My parents are celebrating their 30th wedding ___ this year.",
        answers: ["anniversary"], traps: { birthday: "결혼 30주년은 wedding anniversary입니다.", celebration: "celebration은 축하 행사 자체입니다." },
        feedback: fb("결혼기념일은 wedding anniversary입니다.", "a (wedding) anniversary", "서수와 함께: their 30th anniversary.", "Happy anniversary!", "기념일 축하해!"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:guest"], sentence: "We invited fifty customers to our wedding.",
        answers: ["We invited fifty guests to our wedding", "We invited 50 guests to our wedding"],
        feedback: fb("초대받은 손님은 guest, 가게 손님은 customer입니다.", "wedding guests", "초대한 사람은 host.", "The guests arrived at 6.", "손님들이 6시에 도착했다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:celebrate"], sentence: "Let's go out for dinner to ___ your new job!",
        answers: ["celebrate"], traps: { congratulate: "congratulate는 사람에게 축하를 전하는 것(congratulate you)입니다.", celebration: "to 뒤에는 동사원형이 필요합니다." },
        feedback: fb("어떤 일을 '기념해 축하하다'는 celebrate입니다.", "celebrate + 일/행사", "사람에게는 Congratulations!", "We celebrated her birthday at a café.", "카페에서 그녀의 생일을 축하했다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:wedding"], prompt: "Which is correct?",
        options: [
          { text: "I'm going to my friend's marriage on Saturday.", why: "결혼식이라는 행사는 wedding입니다." },
          { text: "I'm going to my friend's wedding on Saturday.", why: "정답." },
          { text: "I'm going to my friend's married on Saturday.", why: "married는 형용사(결혼한)입니다." },
        ],
        answer: 1,
        feedback: fb("결혼식은 wedding, 결혼 생활은 marriage, 결혼한은 married입니다.", "go to a wedding / get married / a happy marriage", "'결혼하다'는 get married.", "They got married last year.", "그들은 작년에 결혼했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:graduation"], ko: "부모님이 내 졸업식에 오셨다.",
        words: ["My", "parents", "came", "to", "my", "graduation"], answers: ["My parents came to my graduation"],
        feedback: fb("행사에 오다는 come to + 행사입니다.", "come to my graduation", "graduation 강세: gra-du-A-tion.", "Will you come to my graduation?", "내 졸업식에 올래?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:housewarming", "vocab:guest"], source: "토요일에 집들이를 하는데 손님이 열 명 와요.",
        answers: ["We're having a housewarming party on Saturday, and ten guests are coming", "I'm having a housewarming party on Saturday, and ten guests are coming", "We're having a housewarming on Saturday, and ten guests are coming", "We're having a housewarming party on Saturday and ten guests are coming", "I'm having a housewarming party on Saturday and 10 guests are coming", "We are having a housewarming party on Saturday, and ten guests are coming"],
        feedback: fb("정해진 행사는 현재진행형 We're having …으로 말합니다.", "We're having a housewarming party …", "guests are coming = 손님이 온다(예정).", "We're having a barbecue on Sunday.", "일요일에 바비큐 해요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Would you like to …?", titleKo: "Would you like to …?",
    objective: "Would you like to로 정중하게 초대하고, I'd love to로 수락하며, 아쉬움과 이유를 담아 부드럽게 거절합니다.",
    grammarTopicId: "would-you-like-to",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:would-you-like-to"], prompt: "Which is an invitation?",
        options: [
          { text: "Do you like to watch movies?", why: "평소 취향을 묻는 질문입니다." },
          { text: "Would you like to watch a movie with me?", why: "정답. Would you like to는 초대입니다." },
          { text: "Did you watch a movie?", why: "과거 일을 묻는 질문입니다." },
        ],
        answer: 1,
        feedback: fb("초대는 Would you like to + 동사원형?입니다.", "Would you like to …? (초대) / Do you like to …? (취향)", "would를 빼면 초대가 아니게 됩니다.", "Would you like to have lunch together?", "같이 점심 먹을래요?"),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:would-you-like-to"], sentence: "Would you like to coming to my party?",
        answers: ["Would you like to come to my party?", "Would you like to come to my party"],
        feedback: fb("to 뒤에는 동사원형이 옵니다.", "Would you like to + 동사원형?", "Would you like + 명사도 가능: Would you like a drink?", "Would you like to join us?", "우리랑 같이 할래요?"),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:would-you-like-to"], sentence: "A: Would you like to come to the beach with us? B: I'd love ___! What time?",
        answers: ["to"], traps: { it: "I'd love to에서 to로 끝냅니다.", come: "I'd love to 뒤의 동사는 반복하지 않습니다(to 필요)." },
        feedback: fb("수락은 I'd love to!이고 동사는 반복하지 않습니다.", "I'd love to!", "수락 뒤에 시간·장소를 묻으면 대화가 이어집니다.", "I'd love to. Where should we meet?", "좋아. 어디서 만날까?"),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:would-you-like-to"], prompt: "Which is the most polite way to say no?",
        options: [
          { text: "No. I don't want.", why: "차갑게 들리고 문법도 어색합니다." },
          { text: "I'd love to, but I'm afraid I can't. I'm working that day.", why: "정답. 아쉬움 + 거절 + 이유." },
          { text: "No way!", why: "'절대 싫어!'처럼 강하게 들립니다." },
        ],
        answer: 1,
        feedback: fb("부드러운 거절은 아쉬움 → 거절 → 이유 순서입니다.", "I'd love to, but … + 이유", "I'm afraid = 유감이지만.", "Thanks, but I'm afraid I'm busy.", "고맙지만 아쉽게도 바빠요."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:would-you-like-to"], instruction: "Make it more polite with 'Would you like to'.", source: "Do you want to have dinner with us?",
        answers: ["Would you like to have dinner with us?", "Would you like to have dinner with us"],
        feedback: fb("Do you want to를 Would you like to로 바꾸면 더 정중합니다.", "Do you want to → Would you like to", "동료·윗사람에게는 Would you like to.", "Would you like to sit down?", "앉으시겠어요?"),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:would-you-like-to"], ko: "초대해 줘서 고마워. 다음에 할까?",
        words: ["Thanks", "for", "inviting", "me", "Maybe", "another", "time"], answers: ["Thanks for inviting me Maybe another time", "Thanks for inviting me. Maybe another time"],
        feedback: fb("거절 뒤 감사와 다음 기회를 말하면 관계를 지킬 수 있습니다.", "Thanks for inviting me. Maybe another time?", "for 뒤에는 -ing: inviting.", "Thanks for asking.", "물어봐 줘서 고마워."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:would-you-like-to"], source: "토요일에 같이 등산 갈래요?",
        answers: ["Would you like to go hiking on Saturday?", "Would you like to go hiking with me on Saturday?", "Would you like to go hiking together on Saturday?", "Do you want to go hiking on Saturday?", "Would you like to go hiking with us on Saturday?", "Would you like to go hiking on Saturday"],
        feedback: fb("정중한 초대는 Would you like to + 동사원형?입니다.", "Would you like to go hiking …?", "go + -ing: go hiking, go shopping.", "Would you like to go shopping?", "쇼핑 갈래요?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: polite intonation", titleKo: "발음: 공손한 억양",
    objective: "초대·수락·거절 문장을 넓은 음폭의 억양으로 말하고, Would you를 [우쥬]로 이어 말합니다.",
    pronunciationId: "polite-intonation",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:polite-intonation"], prompt: "Why does a flat voice sound bad when you say 'I'd love to'?",
        options: [
          { text: "It sounds bored or not sincere.", why: "정답. 평평한 억양은 무관심하게 들립니다." },
          { text: "It sounds too excited.", why: "평평한 억양은 반대로 감정이 없게 들립니다." },
          { text: "It changes the grammar.", why: "문법은 그대로이고 느낌이 달라집니다." },
        ],
        answer: 0,
        feedback: fb("영어에서는 억양이 진심과 공손함을 전달합니다.", "I'd LOVE to! ↘ (넓게 내림)", "미소를 지으며 말하면 목소리가 밝아집니다.", "That sounds GREAT!", "좋네요!"),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:polite-intonation"], prompt: "How is 'Would you' usually said in fast speech?",
        options: [
          { text: "[우드 유]", why: "또박또박 끊으면 부자연스럽습니다." },
          { text: "[우쥬]", why: "정답. d + y가 /dʒ/로 이어집니다." },
          { text: "[워드유]", why: "would의 모음은 /ʊ/입니다." },
        ],
        answer: 1,
        feedback: fb("d 뒤에 you가 오면 /dʒ/로 이어집니다.", "would_you → [우쥬], did_you → [디쥬]", "could you → [쿠쥬]도 같습니다.", "Could you help me?", "도와줄 수 있어요?"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:polite-intonation", "listening"],
        audio: "I'd love to, but I'm working on Saturday.", options: ["She is accepting.", "She is saying no."], answers: ["She is saying no."],
        feedback: fb("I'd love to 뒤의 but이 거절의 신호입니다.", "I'd love to ↘↗, but … = 거절", "but 앞에서 살짝 올라가는 억양을 들어 보세요.", "I'd love to, but I can't.", "가고 싶지만 못 가."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:polite-intonation", "listening"],
        audio: "Would you like to join us?",
        answers: ["Would you like to join us?", "Would you like to join us"],
        feedback: fb("Would you는 [우쥬], like to는 [라익투]로 이어 들립니다.", "Would_you like_to JOIN us? ↗", "초대 질문은 끝을 올립니다.", "Would you like to come?", "올래요?"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:polite-intonation", "speaking"],
        target: "Would you like to come to my party on Saturday?",
        feedback: fb("Would you를 [우쥬]로 이어 말하고, COME과 PARty에 강세, 끝을 올리세요.", "Would_you like to COME to my PARty on SATurday? ↗", "평평하게 말하지 마세요.", "Would you like to see a movie?", "영화 볼래요?"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:polite-intonation", "speaking"],
        target: "I'd love to, but I'm afraid I can't.",
        feedback: fb("LOVE를 크게 말하고 to에서 살짝 올렸다가, CAN'T에서 내리세요.", "I'd LOVE to ↘↗, but I'm aFRAID I CAN'T ↘", "아쉬움이 목소리에 담기도록 말하세요.", "I'd love to, but I'm busy.", "가고 싶은데 바빠."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Invite and reply", titleKo: "말하기: 초대하고 답하기",
    objective: "친구를 행사에 초대하고, 초대를 수락하거나 이유를 들어 거절하며, 약속을 현재진행형으로 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-continuous-future"],
        target: "Are you doing anything on Friday night?",
        feedback: fb("초대하기 전에 상대의 일정을 먼저 묻는 질문입니다.", "Are you doing anything on …?", "현재진행형이 미래 일정을 묻습니다.", "Are you free on Sunday?", "일요일에 시간 돼?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-you-like-to"],
        target: "No, I'm not doing anything. Why?", promptKo: "Would you like to …?로 친구를 행사에 초대하세요.",
        requirements: [
          { pattern: "\\bwould you like to\\b", label: "Would you like to …?" },
        ],
        feedback: fb("상대가 시간이 된다고 하면 Would you like to로 초대합니다.", "Would you like to come to …?", "행사와 장소를 함께 말하세요.", "Would you like to come to a concert with me?", "나랑 콘서트 갈래?"),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-you-like-to"],
        target: "Would you like to come to my birthday dinner on Saturday?", promptKo: "초대를 수락하고(I'd love to / That sounds great) 시간이나 장소를 물어보세요.",
        requirements: [
          { pattern: "\\b(i'd love to|i would love to|sounds great|sounds good|sounds fun|sure)\\b", label: "수락 (I'd love to …)" },
          { pattern: "\\b(what time|where|when|should i bring)\\b", label: "질문 (What time / Where …)" },
        ],
        feedback: fb("수락한 뒤 시간·장소를 확인하면 대화가 자연스럽게 이어집니다.", "I'd love to! What time …?", "Should I bring anything?도 좋습니다.", "That sounds great! Where is it?", "좋아! 어디서 해?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous-future"],
        target: "Would you like to go to the cinema with me on Sunday?", promptKo: "부드럽게 거절하고, 이미 잡힌 약속을 현재진행형으로 이유로 말하세요.",
        requirements: [
          { pattern: "\\b(i'd love to,? but|sorry|i'm afraid|unfortunately|thanks,? but)\\b", label: "부드러운 거절" },
          { pattern: "\\b(i'm|i am|we're|we are) \\w+ing\\b", label: "현재진행형 이유 (I'm …ing)" },
        ],
        feedback: fb("현재진행형으로 이미 정해진 약속을 말하면 자연스러운 거절 이유가 됩니다.", "I'd love to, but I'm …ing on Sunday.", "Maybe another time?으로 마무리하세요.", "I'd love to, but I'm visiting my grandma on Sunday.", "가고 싶은데 일요일에 할머니 댁에 가."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-continuous-future"],
        target: "What are you doing this weekend?", promptKo: "이번 주말 약속 두 가지를 현재진행형으로 말하세요.",
        requirements: [
          { pattern: "\\b(i'm|i am|we're|we are) \\w+ing\\b", label: "I'm …ing" },
          { pattern: "\\b(saturday|sunday|weekend|tonight|tomorrow|morning|afternoon|evening)\\b", label: "미래 시간 표현" },
        ],
        feedback: fb("주말 계획은 현재진행형 + 시간 표현으로 말합니다.", "On Saturday I'm …ing, and on Sunday I'm …ing.", "시간 표현을 빼면 '지금'으로 들립니다.", "I'm meeting friends on Saturday and I'm resting on Sunday.", "토요일엔 친구 만나고 일요일엔 쉬어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:present-continuous-future"],
        audio: "Sorry, I can't. I'm flying to Jeju on Friday.",
        answers: ["Sorry, I can't. I'm flying to Jeju on Friday", "Sorry I can't I'm flying to Jeju on Friday", "Sorry, I cannot. I am flying to Jeju on Friday"],
        feedback: fb("I'm flying … on Friday는 이미 예약된 미래 일정입니다.", "I'm …ing + 미래 시간", "can't는 /æ/로 길게 들립니다.", "Sorry, I'm working late tonight.", "미안, 오늘 야근해."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Accepting and declining", titleKo: "수락과 거절 어휘",
    objective: "초대에 답할 때 쓰는 단어(invitation, accept, decline, available, unfortunately, bring)를 익힙니다.",
    vocabIds: ["invitation", "accept", "decline", "available", "unfortunately", "bring"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:invitation"], sentence: "Thanks for the ___! I'll be there.",
        answers: ["invitation", "invite"], traps: { invited: "for the 뒤에는 명사가 필요합니다.", inviting: "Thanks for inviting me.는 되지만 the 뒤에는 명사 invitation." },
        feedback: fb("초대(명사)는 invitation, 구어에서는 invite도 씁니다.", "Thanks for the invitation. / Thanks for inviting me.", "강세: in-vi-TA-tion.", "We got a wedding invitation.", "청첩장을 받았어."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:accept"], prompt: "The opposite of 'accept an invitation' is…",
        options: [
          { text: "decline an invitation", why: "정답. decline = 정중히 거절하다." },
          { text: "except an invitation", why: "except는 '~을 제외하고'라는 전치사입니다." },
          { text: "bring an invitation", why: "bring은 '가져오다'입니다." },
        ],
        answer: 0,
        feedback: fb("accept(수락) ↔ decline / turn down(거절).", "accept ↔ decline", "accept와 except의 발음 차이에 주의.", "She declined the job offer.", "그녀는 입사 제안을 거절했다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:available"], sentence: "Are you ___ on Thursday afternoon? I'd like to have a meeting.",
        answers: ["available", "free"], traps: { busy: "시간이 되는지 묻는 질문이라 available / free입니다.", possible: "사람에게는 available을 씁니다(Are you possible ✗)." },
        feedback: fb("사람이 시간이 되는지는 available / free로 묻습니다.", "Are you available …?", "Is it possible?은 일이 가능한지 묻는 말입니다.", "I'm available after 3.", "3시 이후에 시간 돼요."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:bring"], sentence: "Should I bring something? I bringed a cake last time.",
        answers: ["Should I bring something? I brought a cake last time", "Should I bring anything? I brought a cake last time", "Should I bring something I brought a cake last time"],
        feedback: fb("bring의 과거형은 brought입니다.", "bring → brought", "buy → bought와 소리가 비슷합니다.", "She brought flowers.", "그녀가 꽃을 가져왔다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:unfortunately"], prompt: "Which word makes bad news sound softer?",
        options: [
          { text: "Luckily", why: "luckily는 좋은 소식 앞에 씁니다." },
          { text: "Unfortunately", why: "정답. 나쁜 소식·거절 앞에 붙입니다." },
          { text: "Definitely", why: "definitely는 '확실히'입니다." },
        ],
        answer: 1,
        feedback: fb("Unfortunately(안타깝게도)는 나쁜 소식을 부드럽게 전합니다.", "Unfortunately, I can't come.", "I'm afraid …도 비슷한 역할입니다.", "Unfortunately, the event is cancelled.", "아쉽게도 행사가 취소됐어요."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:decline"], ko: "유감스럽게도 초대를 거절해야 할 것 같아요.",
        words: ["I'm", "afraid", "I", "have", "to", "decline", "the", "invitation"], answers: ["I'm afraid I have to decline the invitation"],
        feedback: fb("I'm afraid + decline은 아주 정중한 거절입니다.", "I'm afraid I have to decline …", "글이나 이메일에서 자주 씁니다.", "I'm afraid I can't make it.", "아쉽게도 못 갈 것 같아요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:bring"], source: "뭐 가져갈까요?",
        answers: ["Should I bring anything?", "Should I bring something?", "Can I bring anything?", "What should I bring?", "Shall I bring anything?", "Do you want me to bring anything?", "Should I bring anything"],
        feedback: fb("초대받았을 때의 필수 질문입니다.", "Should I bring anything?", "대답: Just bring yourself!(몸만 와!)", "Can I bring a friend?", "친구 데려가도 돼요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Present continuous for arrangements", titleKo: "약속을 말하는 현재진행형",
    objective: "이미 정해진 미래 약속을 현재진행형 + 미래 시간 표현으로 말하고, 주말 계획을 묻고 답합니다.",
    grammarTopicId: "present-continuous-future",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:present-continuous-future"], prompt: "How do you ask about a friend's weekend plans?",
        options: [
          { text: "What do you do this weekend?", why: "현재시제는 평소 습관을 묻습니다." },
          { text: "What are you doing this weekend?", why: "정답. 정해진 계획은 현재진행형으로 묻습니다." },
          { text: "What did you do this weekend?", why: "지난 주말을 묻는 과거 질문입니다." },
        ],
        answer: 1,
        feedback: fb("주말 계획은 What are you doing this weekend?로 묻습니다.", "What are you doing + 미래 시간?", "this weekend가 미래임을 알려 줍니다.", "What are you doing tonight?", "오늘 밤 뭐 해?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:present-continuous-future"], sentence: "I can't come on Friday. I ___ my parents in Daegu.",
        answers: ["am visiting", "'m visiting"], traps: { visit: "정해진 미래 약속은 현재진행형이 자연스럽습니다.", visited: "Friday는 미래입니다." },
        feedback: fb("이미 정해진 약속은 am / is / are + -ing입니다.", "I'm visiting … (on Friday)", "거절 이유로 아주 자연스럽습니다.", "I'm meeting a client on Friday.", "금요일에 고객을 만나요."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:present-continuous-future"], sentence: "We have a party next Saturday. Can you come?",
        answers: ["We're having a party next Saturday. Can you come?", "We are having a party next Saturday. Can you come?", "We're having a party next Saturday Can you come"],
        feedback: fb("다음 주 토요일의 정해진 행사는 현재진행형으로 말합니다.", "We're having a party next Saturday.", "have a party는 동작이라 진행형이 가능합니다.", "We're having a meeting at 3.", "3시에 회의가 있어요."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:present-continuous-future"], prompt: "'I'm meeting Jisu.' What's missing to make it clearly about the FUTURE?",
        options: [
          { text: "A future time, like 'tomorrow'", why: "정답. 시간 표현이 없으면 '지금 만나는 중'으로 들립니다." },
          { text: "The word 'will'", why: "현재진행형 미래에는 will이 필요 없습니다." },
          { text: "Nothing. It's always future.", why: "시간 표현이 없으면 현재로 들립니다." },
        ],
        answer: 0,
        feedback: fb("현재진행형으로 미래를 말할 때는 미래 시간 표현이 필요합니다.", "I'm meeting Jisu tomorrow.", "tonight, on Saturday, next week …", "I'm playing tennis tomorrow.", "내일 테니스 쳐."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:present-continuous-future"], instruction: "Make a question about the arrangement.", source: "She is coming to the wedding.",
        answers: ["Is she coming to the wedding?", "Is she coming to the wedding"],
        feedback: fb("현재진행형 의문문은 Is / Are를 주어 앞으로 보냅니다.", "Is she coming …?", "대답: Yes, she is. / No, she isn't.", "Are they coming to the party?", "그들 파티에 와?"),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:present-continuous-future"], ko: "우리는 다음 주 금요일에 제주로 날아가.",
        words: ["We're", "flying", "to", "Jeju", "next", "Friday"], answers: ["We're flying to Jeju next Friday"],
        feedback: fb("예약이 끝난 여행 일정은 현재진행형으로 말합니다.", "We're flying to … next Friday.", "next 앞에는 on을 쓰지 않습니다.", "I'm leaving next week.", "다음 주에 떠나."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-continuous-future"], source: "미안, 내일 저녁에 친구들이랑 저녁 먹기로 했어.",
        answers: ["Sorry, I'm having dinner with my friends tomorrow evening", "Sorry, I'm having dinner with friends tomorrow evening", "Sorry, I'm eating dinner with my friends tomorrow evening", "Sorry, I'm having dinner with my friends tomorrow night", "Sorry, I'm meeting my friends for dinner tomorrow evening", "Sorry, I am having dinner with my friends tomorrow evening", "Sorry I'm having dinner with my friends tomorrow evening"],
        feedback: fb("'~하기로 했어'라는 약속은 현재진행형으로 옮깁니다.", "I'm having dinner with … tomorrow.", "have dinner(먹다)는 동작이라 진행형 가능.", "I'm having lunch with my boss tomorrow.", "내일 상사랑 점심 먹기로 했어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a wedding invitation", titleKo: "읽기: 청첩장",
    objective: "영어 청첩장을 읽고 날짜·시간·장소·회신 방법·부탁 사항을 찾아냅니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: CARD, question: "What time does the ceremony start?",
        options: [
          { text: "At 1 p.m.", why: "정답: 'The ceremony starts at 1 p.m.'" },
          { text: "At 2 p.m.", why: "2시는 점심 시간입니다." },
          { text: "At 3 p.m.", why: "3시는 나오지 않습니다. 예식은 1시, 점심이 2시입니다." },
        ],
        answer: 0,
        feedback: fb("초대장에서는 시간 정보가 여러 개 나오니 무엇의 시간인지 확인하세요.", "The ceremony starts at 1 p.m.", "ceremony = 식, 예식.", "The party starts at 7.", "파티는 7시에 시작해요."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: CARD, question: "By when should guests reply?",
        options: [
          { text: "16 May", why: "5월 16일은 결혼식 날짜입니다. 답장 마감은 reply by 뒤의 30 April입니다." },
          { text: "30 April", why: "정답: 'Please reply by 30 April.'" },
          { text: "1 May", why: "5월 1일은 나오지 않습니다. by 30 April은 4월 30일까지라는 뜻입니다." },
        ],
        answer: 1,
        feedback: fb("reply by + 날짜 = ~까지 회신하다.", "Please reply by …", "by는 기한(~까지)입니다.", "Please send it by Friday.", "금요일까지 보내 주세요."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:present-continuous-future"], passage: CARD, question: "What is happening after lunch?",
        options: [
          { text: "A small party with music and games", why: "정답: 'After lunch, we're having a small party with music and games.'" },
          { text: "A photo session", why: "사진 촬영은 나오지 않습니다. After lunch 뒤의 a small party를 보세요." },
          { text: "Everyone goes home", why: "점심 뒤에 바로 끝나지 않고 음악과 게임이 있는 파티가 이어집니다." },
        ],
        answer: 0,
        feedback: fb("we're having은 이미 정해진 행사 일정을 나타내는 현재진행형입니다.", "we're having a small party", "청첩장에 현재진행형이 자연스럽게 쓰였습니다.", "We're having a reception after the ceremony.", "예식 후에 피로연이 있습니다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: CARD, question: "How should guests get to the hall?",
        options: [
          { text: "By car", why: "'There is no parking at the hall'이라고 했습니다." },
          { text: "By subway", why: "정답: 'please take the subway (Hangangjin Station, exit 3).'" },
          { text: "By taxi from the airport", why: "택시나 공항은 나오지 않습니다. 주차장이 없으니 take the subway라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("주차가 안 되므로 지하철을 이용해 달라고 부탁합니다.", "There is no parking, so please take the subway.", "so 앞이 이유, 뒤가 결과입니다.", "There's no bus, so take a taxi.", "버스가 없으니 택시를 타세요."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:guest"], passage: CARD, question: "What should you tell them in your reply?",
        options: [
          { text: "Your favourite song", why: "노래를 알려 달라는 말은 없습니다. 답장에 쓸 것은 동반 손님과 음식 알레르기입니다." },
          { text: "If you are bringing a guest and any food allergies", why: "정답: 'let us know if you are bringing a guest … tell us in your reply.'" },
          { text: "What gift you are bringing", why: "'No gifts, please.'라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("let us know if … = ~인지 알려 주세요.", "Let us know if you are bringing a guest.", "allergy = 알레르기.", "Let me know if you're coming.", "올 건지 알려 줘."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "No gifts, please. Your company is the best gift!",
        answers: ["선물은 사양합니다. 와 주시는 것이 가장 큰 선물입니다", "선물은 필요 없어요. 와 주시는 게 최고의 선물이에요", "선물은 사양할게요. 함께해 주시는 것이 최고의 선물입니다", "선물은 받지 않습니다. 와 주시는 것이 최고의 선물입니다", "선물은 괜찮아요. 함께해 주시는 게 가장 큰 선물이에요"],
        feedback: fb("여기서 company는 '회사'가 아니라 '함께 있어 줌'이라는 뜻입니다.", "Your company = 함께해 주는 것", "I enjoy your company.(너랑 있는 게 좋아)", "Thanks for your company.", "함께해 줘서 고마워."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: party plans", titleKo: "듣기: 파티 계획",
    objective: "파티 초대 전화를 듣고 날짜·시간·장소·준비물을 파악하며, 수락과 거절을 구별합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:present-continuous-future"],
        audio: "Hi Jun! We're having a barbecue on Sunday afternoon.",
        answers: ["Hi Jun! We're having a barbecue on Sunday afternoon", "Hi Jun We're having a barbecue on Sunday afternoon", "Hi Jun! We are having a barbecue on Sunday afternoon"],
        feedback: fb("We're having + 행사 + 시간은 초대의 시작입니다.", "We're having a … on …", "barbecue는 [바비큐].", "We're having a picnic on Saturday.", "토요일에 소풍 가."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:would-you-like-to"],
        audio: "Would you like to come? It's at our new place in Mapo.", options: ["The party is at a restaurant.", "The party is at their new home.", "The party is at the office."], answers: ["The party is at their new home."],
        feedback: fb("our new place = 우리 새집입니다.", "place = 집 (구어)", "Come over to my place.(우리 집에 놀러 와)", "Let's meet at my place.", "우리 집에서 만나자."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:bring"],
        audio: "You don't need to bring anything, but if you want, bring some drinks.", options: ["He must bring food.", "He can bring drinks if he wants.", "He must not bring anything."], answers: ["He can bring drinks if he wants."],
        feedback: fb("don't need to = 할 필요 없다, if you want = 원하면.", "You don't need to …, but if you want, …", "must not(금지)과 don't need to(불필요)는 다릅니다.", "You don't need to come early.", "일찍 올 필요 없어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:polite-intonation"],
        audio: "Oh, I'd love to! What time should I come?", options: ["Jun accepts.", "Jun declines.", "Jun isn't sure."], answers: ["Jun accepts."],
        feedback: fb("I'd love to! + 시간 질문 = 수락입니다.", "I'd love to! ↘ = 수락", "but이 없다는 점을 확인하세요.", "Sounds great! See you there.", "좋아! 거기서 봐."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening"],
        audio: "Come around four. My sister is bringing her guitar.",
        answers: ["Come around four. My sister is bringing her guitar", "Come around 4. My sister is bringing her guitar", "Come around four My sister is bringing her guitar"],
        feedback: fb("around four = 4시쯤. is bringing은 정해진 미래입니다.", "Come around … / … is bringing …", "around = about.", "Come around seven.", "7시쯤 와."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-you-like-to"],
        target: "Can your girlfriend come too? We'd love to meet her.", promptKo: "여자친구는 못 온다고 부드럽게 말하고, 그 이유를 현재진행형으로 말하세요.",
        requirements: [
          { pattern: "\\b(sorry|unfortunately|i'm afraid|she'd love to,? but|she can't|she cannot)\\b", label: "부드러운 거절" },
          { pattern: "\\b(she's|she is) \\w+ing\\b", label: "현재진행형 이유 (She's …ing)" },
        ],
        feedback: fb("다른 사람의 불참도 현재진행형으로 이유를 말합니다.", "Unfortunately, she can't. She's …ing on Sunday.", "주어가 she이므로 She's …ing.", "I'm afraid she can't. She's working on Sunday.", "아쉽게도 못 와. 일요일에 일하거든."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: decline an invitation", titleKo: "쓰기: 초대 거절 메시지",
    objective: "친구나 동료의 초대에 감사·아쉬움·거절·이유(현재진행형)·다른 제안을 담아 정중한 거절 메시지를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best first sentence for a reply that says no?",
        options: [
          { text: "I can't come.", why: "바로 거절하면 차갑게 들립니다." },
          { text: "Thank you so much for inviting me to your wedding!", why: "정답. 감사로 시작하면 거절이 부드러워집니다." },
          { text: "Why is your wedding on a Saturday?", why: "결혼식 날짜를 따지는 말처럼 들립니다. 거절할 때는 먼저 초대에 감사하는 말로 시작하세요." },
        ],
        answer: 1,
        feedback: fb("거절 메시지는 감사로 시작합니다.", "Thank you so much for inviting me …", "감사 → 아쉬움 → 거절 → 이유 → 축하·제안.", "Thanks a lot for the invitation.", "초대해 줘서 정말 고마워."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:present-continuous-future"], sentence: "Unfortunately, I travel to Japan that weekend for work.",
        answers: ["Unfortunately, I'm traveling to Japan that weekend for work", "Unfortunately, I'm travelling to Japan that weekend for work", "Unfortunately, I am traveling to Japan that weekend for work", "Unfortunately I'm travelling to Japan that weekend for work"],
        feedback: fb("이미 정해진 출장 일정은 현재진행형입니다.", "I'm traveling to … that weekend.", "travelling(영국) / traveling(미국) 둘 다 맞습니다.", "I'm working that day.", "그날 일해."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:would-you-like-to", "grammar:present-continuous-future"],
        prompt: "A friend invited you to their birthday party next Saturday, but you can't go. Write a reply (5–7 sentences).",
        promptKo: "친구가 다음 주 토요일 생일 파티에 초대했지만 갈 수 없습니다. 감사, 아쉬움(I'd love to, but / Unfortunately), 이유(현재진행형), 축하, 다른 날 제안을 담아 5~7문장으로 답장을 쓰세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(thank you|thanks)\\b", label: "감사" },
          { pattern: "\\b(i'd love to,? but|unfortunately|i'm afraid)\\b", label: "부드러운 거절" },
          { pattern: "\\b(i'm|i am|we're|we are) \\w+ing\\b", label: "현재진행형 이유" },
          { pattern: "\\b(how about|maybe|would you like to|why don't we|let's)\\b", label: "다른 제안" },
        ],
        sample: "Hi Mina, thank you so much for inviting me to your birthday party! I'd love to come, but unfortunately I can't. I'm flying to Busan on Saturday morning for my cousin's wedding, and I'm staying there until Sunday night. I'm really sorry to miss it. I hope you have a wonderful birthday with everyone! How about having dinner together next week? It's my treat!",
        feedback: fb("감사 → 아쉬움 → 거절 → 현재진행형 이유 → 축하 → 다른 제안 순서로 쓰면 따뜻한 거절 메시지가 됩니다.", "Thanks … I'd love to, but … I'm …ing … How about …?", "It's my treat!(내가 살게!)로 마무리하면 더 좋습니다.", "Have a great time, and let's meet soon!", "즐거운 시간 보내고 곧 만나자!"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 11 exam", titleKo: "11단원 시험",
    objective: "A2 11단원의 행사·초대 어휘, Would you like to, 수락·거절 표현, 약속의 현재진행형, 공손한 억양, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:would-you-like-to"], sentence: "___ you like to join us for dinner?",
        answers: ["Would"], traps: { Do: "Do you like to는 취향 질문입니다. 초대는 Would.", Will: "Would you like to가 고정 표현입니다." },
        feedback: fb("정중한 초대는 Would you like to …?입니다.", "Would you like to …?", "Would you는 [우쥬]로 이어 말합니다.", "Would you like to dance?", "춤출래요?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:present-continuous-future"], prompt: "Choose the best answer: 'Can you come on Saturday?'",
        options: [
          { text: "Sorry, I visit my grandmother on Saturday.", why: "정해진 약속에는 현재진행형이 자연스럽습니다." },
          { text: "Sorry, I'm visiting my grandmother on Saturday.", why: "정답." },
          { text: "Sorry, I visited my grandmother on Saturday.", why: "과거형이라 미래 약속과 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("정해진 미래 약속은 현재진행형입니다.", "I'm …ing on Saturday.", "거절 이유로 가장 자연스러운 형태입니다.", "Sorry, I'm working on Saturday.", "미안, 토요일에 일해."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:would-you-like-to"], sentence: "Do you like to come to my wedding?",
        answers: ["Would you like to come to my wedding?", "Would you like to come to my wedding"],
        feedback: fb("초대는 Would you like to입니다.", "Would you like to come …?", "Do you like to …?는 평소 취향 질문.", "Would you like to come with us?", "우리랑 같이 갈래?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:accept"], sentence: "I'm happy to ___ your invitation. See you on Friday!",
        answers: ["accept"], traps: { except: "except는 '~을 제외하고'입니다.", decline: "See you on Friday!이니 수락입니다." },
        feedback: fb("초대를 수락하다는 accept an invitation입니다.", "accept ↔ decline", "accept /æk/, except /ɪk/.", "She accepted the job.", "그녀는 그 일자리를 수락했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:guest"], prompt: "The person who gives a party is the host. The people who come are the ___.",
        options: [
          { text: "customers", why: "customer는 가게 손님입니다." },
          { text: "guests", why: "정답." },
          { text: "colleagues", why: "colleague는 직장 동료입니다." },
        ],
        answer: 1,
        feedback: fb("host(초대한 사람) ↔ guest(초대받은 사람).", "host / guest", "guest의 u는 묵음.", "The host welcomed the guests.", "주최자가 손님들을 맞이했다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:present-continuous-future"], instruction: "Make a question with 'What … doing'.", source: "I'm meeting Sora tonight.",
        answers: ["What are you doing tonight?", "What are you doing tonight"],
        feedback: fb("계획을 묻는 질문은 What are you doing + 미래 시간?입니다.", "What are you doing tonight?", "대답이 현재진행형이면 질문도 현재진행형.", "What are you doing tomorrow?", "내일 뭐 해?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:polite-intonation"],
        audio: "I'd love to, but I'm afraid I'm busy that night.", options: ["Accepting", "Declining"], answers: ["Declining"],
        feedback: fb("I'd love to, but … I'm afraid는 부드러운 거절입니다.", "I'd love to ↘↗, but … = 거절", "but을 놓치지 마세요.", "I'd love to, but I can't.", "가고 싶지만 못 가."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CARD, question: "Which exit should guests use at Hangangjin Station?",
        options: [
          { text: "Exit 1", why: "1번 출구는 나오지 않습니다. 괄호 안에 exit 3이라고 적혀 있습니다." },
          { text: "Exit 3", why: "정답: 'Hangangjin Station, exit 3'" },
          { text: "Exit 5", why: "5는 역에서 걷는 시간(five-minute walk)입니다. 출구 번호는 3입니다." },
        ],
        answer: 1,
        feedback: fb("교통 안내는 역 이름과 출구 번호를 함께 확인합니다.", "Hangangjin Station, exit 3", "It's a five-minute walk.(걸어서 5분)", "Take exit 2 and walk straight.", "2번 출구로 나와 직진하세요."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:polite-intonation", "speaking"],
        target: "Thanks for asking. Maybe another time?",
        feedback: fb("ASKing에서 내리고, another TIME?에서 끝을 올리세요.", "THANKS for ASKing ↘. MAYbe another TIME? ↗", "평평하지 않게, 따뜻하게.", "Thanks anyway!", "어쨌든 고마워!"),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:would-you-like-to", "vocab:available"], source: "금요일 저녁에 시간 돼요? 저녁 같이 할래요?",
        answers: ["Are you available on Friday evening? Would you like to have dinner together?", "Are you free on Friday evening? Would you like to have dinner together?", "Are you free on Friday evening? Would you like to have dinner with me?", "Are you available on Friday evening? Would you like to have dinner with me?", "Are you free Friday evening? Would you like to have dinner together?", "Are you available on Friday evening? Would you like to eat dinner together?"],
        feedback: fb("일정 확인(available / free) → 초대(Would you like to) 순서입니다.", "Are you available …? Would you like to …?", "on Friday evening: 요일 앞 on.", "Are you free tomorrow? Would you like to see a movie?", "내일 시간 돼? 영화 볼래?"),
      },
    ],
  },
];
