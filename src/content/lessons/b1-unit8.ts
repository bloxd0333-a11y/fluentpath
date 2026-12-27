import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u8";

const PAINTING =
  "The missing painting\nOn Monday morning, the cleaner at the Hanbit Gallery noticed that a small painting, 'Woman with a Blue Fan', had disappeared. The alarm hadn't gone off, and there was no damage to the doors or windows.\nDetective Yoon looked at the evidence. \"The thief must know the building well,\" she said. \"Only someone with a key could turn off the alarm.\" Five people have keys: the director, two guards, the cleaner and an art student who works part-time.\nThe director can't be the thief. He was in Paris all weekend, and his flight tickets prove it. One of the guards might be involved, because he has money problems. However, the other guard seems honest, and he has worked at the gallery for thirty years.\nThe biggest clue was a pale yellow paint mark on the wall next to where the painting used to hang. \"That's interesting,\" said Detective Yoon. \"The painting doesn't contain any yellow. The person who took it was probably painting something else recently.\" Everyone turned to look at the art student, who suddenly looked very pale.";

export const b1Unit8: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Mysteries", titleKo: "미스터리 어휘",
    objective: "미스터리와 사건을 이야기하는 단어(mystery, clue, evidence, disappear, solve, suspicious)를 익힙니다.",
    vocabIds: ["mystery", "clue", "evidence", "disappear", "solve", "suspicious"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:clue"], prompt: "The detective found a ___: a footprint under the window.",
        options: [
          { text: "clue", why: "정답. 사건을 푸는 실마리." },
          { text: "mystery", why: "mystery는 풀리지 않은 사건 자체입니다." },
          { text: "suspect", why: "suspect는 용의자(사람)입니다." },
        ],
        answer: 0,
        feedback: fb("clue = 단서.", "found a clue", "I have no clue. = 전혀 모르겠어.", "The note was an important clue.", "그 쪽지가 중요한 단서였다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:disappear"], sentence: "My bike ___ from outside the station yesterday.",
        answers: ["disappeared", "vanished"], traps: { "was disappeared": "disappear는 자동사라 수동태가 없습니다.", disappear: "어제 일이므로 과거형." },
        feedback: fb("disappear = 사라지다 (자동사).", "My bike disappeared.", "go missing도 가능.", "The keys disappeared again.", "열쇠가 또 사라졌다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:solve"], sentence: "Nobody could ___ the mystery of the empty room.",
        answers: ["solve"], traps: { solution: "could 뒤에는 동사원형.", resolve: "resolve는 갈등·문제를 해결하다. 미스터리는 solve." },
        feedback: fb("solve a mystery = 미스터리를 풀다.", "solve the mystery", "solution = 해결책.", "Can you solve this riddle?", "이 수수께끼 풀 수 있어?"),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:evidence"], sentence: "The police found many evidences at the house.",
        answers: ["The police found a lot of evidence at the house", "The police found lots of evidence at the house", "The police found much evidence at the house", "The police found plenty of evidence at the house"],
        feedback: fb("evidence는 셀 수 없는 명사.", "a lot of evidence", "a piece of evidence = 증거 하나.", "There isn't enough evidence.", "증거가 충분하지 않다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:suspicious"], prompt: "Which situation is suspicious?",
        options: [
          { text: "A man is checking every car door in a car park at 3 a.m.", why: "정답. 수상한 행동." },
          { text: "A woman is buying bread in the morning.", why: "아침에 빵을 사는 것은 평범한 일입니다. suspicious는 '수상한'이라는 뜻입니다." },
          { text: "Children are walking to school.", why: "아이들이 학교에 걸어가는 것은 평범한 일입니다. suspicious는 '수상한'이라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("suspicious = 수상한.", "suspicious behaviour", "be suspicious of = ~을 의심하다.", "Call the police if you see anything suspicious.", "수상한 것을 보면 경찰에 신고하세요."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:mystery"], ko: "그가 어떻게 탈출했는지는 여전히 수수께끼다.",
        words: ["How", "he", "escaped", "is", "still", "a", "mystery"], answers: ["How he escaped is still a mystery"],
        feedback: fb("How + 주어 + 동사 = 명사절 주어.", "How he escaped is still a mystery.", "간접 의문문 어순.", "Why she left is a mystery.", "그녀가 왜 떠났는지는 수수께끼다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:evidence"], source: "그가 돈을 가져갔다는 증거는 없다.",
        answers: ["There is no evidence that he took the money", "There's no evidence that he took the money", "There is no evidence he took the money", "There's no evidence he took the money", "There is no proof that he took the money", "There's no proof that he took the money"],
        feedback: fb("evidence that + 문장 = ~라는 증거.", "There's no evidence that he took the money.", "no evidence = 증거가 없다.", "There's evidence that it works.", "효과가 있다는 증거가 있다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "must, might, can't (present)", titleKo: "현재 추측: must / might / can't",
    objective: "증거를 바탕으로 must(확실), might / may / could(가능성), can't(불가능)로 현재 상황을 추측합니다.",
    grammarTopicId: "deduction-present",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:deduction-present"], sentence: "She's been working for 14 hours. She ___ be exhausted.",
        answers: ["must"], traps: { can: "확실한 추측은 must.", "can't": "증거가 '피곤함'을 가리키므로 must." },
        feedback: fb("강한 증거 → must.", "She must be exhausted.", "must be = 틀림없이 ~이다.", "You must be hungry.", "배고프겠다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:deduction-present"], prompt: "That ___ be Minho. He's in Japan this week.",
        options: [
          { text: "must", why: "일본에 있으므로 그 사람일 수 없습니다." },
          { text: "mustn't", why: "mustn't는 금지입니다. 부정 추측은 can't." },
          { text: "can't", why: "정답. 불가능하다고 확신." },
        ],
        answer: 2,
        feedback: fb("부정 추측 = can't.", "That can't be Minho.", "mustn't ✗.", "It can't be 10 o'clock already!", "벌써 10시일 리가 없어!"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:deduction-present"], sentence: "He isn't answering his phone. He must drive.",
        answers: ["He isn't answering his phone. He must be driving", "He isn't answering his phone, he must be driving", "He must be driving"],
        feedback: fb("진행 중인 일 = must be + -ing.", "He must be driving.", "must drive = 운전해야 한다(의무).", "They must be sleeping.", "그들은 자고 있나 봐."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:deduction-present"], sentence: "I'm not sure where Jin is. He might to be at the gym.",
        answers: ["I'm not sure where Jin is. He might be at the gym", "He might be at the gym"],
        feedback: fb("조동사 + 동사원형.", "He might be at the gym.", "might to ✗.", "She might be at lunch.", "점심 먹으러 갔을지도 몰라."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:deduction-present"], instruction: "Rewrite with 'must'.", source: "I'm sure he is rich. He drives a Ferrari.",
        answers: ["He must be rich", "He must be rich. He drives a Ferrari", "He must be rich, he drives a Ferrari"],
        feedback: fb("I'm sure + 현재 = must.", "He must be rich.", "확신을 조동사 하나로.", "She must be a doctor.", "그녀는 의사인가 봐."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:deduction-present"], ko: "열쇠가 다른 가방에 있을지도 몰라.",
        words: ["My", "keys", "might", "be", "in", "my", "other", "bag"], answers: ["My keys might be in my other bag"],
        feedback: fb("might be = ~일지도 모른다.", "might be in my other bag", "may / could도 가능.", "It could be in the kitchen.", "부엌에 있을 수도 있어."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:deduction-present"], source: "그게 사실일 리가 없어!",
        answers: ["That can't be true", "It can't be true", "That cannot be true", "That can't be right", "That couldn't be true"],
        feedback: fb("can't be = ~일 리 없다.", "That can't be true!", "놀람과 불신.", "You can't be serious!", "설마 진심은 아니지!"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: stress in deductions", titleKo: "발음: 추측 강세",
    objective: "must를 약하게 [머스]로 말하다가 확신을 강조할 때 강하게 바꾸고, can과 can't를 모음 길이와 강세로 분명히 구별합니다.",
    pronunciationId: "deduction-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:deduction-stress"], prompt: "How can you tell 'can' from 'can't' in fast speech?",
        options: [
          { text: "Only by the t at the end", why: "끝의 t는 거의 들리지 않는 경우가 많습니다." },
          { text: "can't is stressed and has a longer vowel", why: "정답. can은 약하게 [큰], can't는 강하고 길게." },
          { text: "They sound exactly the same.", why: "강세와 모음 길이가 다릅니다." },
        ],
        answer: 1,
        feedback: fb("can [큰] vs CAN'T [캐앤트].", "he can COME / he CAN'T come", "강세가 의미를 구별합니다.", "I can swim, but I can't dive.", "수영은 할 수 있지만 다이빙은 못 해."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:deduction-stress"], prompt: "'She MUST be tired – she worked all night!' Why is MUST stressed?",
        options: [
          { text: "To show it's a rule", why: "의무가 아니라 추측입니다." },
          { text: "To show strong certainty", why: "정답. 확신을 강조하면 조동사에 강세." },
          { text: "must is always stressed", why: "보통은 약형 [머스]입니다." },
        ],
        answer: 1,
        feedback: fb("강조하는 단어에 강세.", "she MUST be tired", "평소: she məs be TIRED.", "You MUST be joking!", "농담이겠지!"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:deduction-stress", "listening"],
        audio: "He must be at home. The lights are on.",
        answers: ["He must be at home. The lights are on.", "He must be at home. The lights are on", "He must be at home, the lights are on"],
        feedback: fb("must be → [머스비]: t가 탈락합니다.", "he məs bi at HOME. the LIGHTS are ON", "내용어에 강세.", "She must be at work.", "그녀는 회사에 있겠다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:deduction-stress", "listening"],
        audio: "That can't be right.", options: ["That can't be right.", "That can be right."], answers: ["That can't be right."],
        feedback: fb("강하고 긴 CAN'T를 들으세요.", "that CAN'T be RIGHT ↘", "부정의 강세.", "It can't be him.", "그 사람일 리 없어."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:deduction-stress", "speaking"],
        target: "You must be joking! That can't be true.",
        feedback: fb("MUST와 CAN'T에 강세를 실어 놀람을 표현하세요.", "you MUST be JOKing! that CAN'T be TRUE ↘", "can't는 길게.", "You can't be serious!", "설마 진심이야!"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:deduction-stress", "speaking"],
        target: "It might be in the car, but I'm not sure.",
        feedback: fb("might [마잇]은 망설이듯, 끝은 살짝 올립니다.", "it MIGHT be in the CAR ↗, but i'm NOT SURE", "might be → [마잇비].", "It might be closed.", "문 닫았을지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Solve a mystery", titleKo: "말하기: 미스터리 풀기",
    objective: "주어진 단서를 보고 must, might, can't와 because로 추측과 근거를 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:deduction-present"],
        target: "It can't be the guard, because he was asleep all night.",
        feedback: fb("추측 + because + 근거.", "it CAN'T be the GUARD, because …", "근거가 있어야 설득력이 생깁니다.", "It must be her, because she has a key.", "그녀일 거야, 열쇠가 있으니까."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:deduction-present"],
        target: "Clue: There's sand on the floor and a wet towel by the door. Where has the person been?", promptKo: "단서를 보고 must로 추측하고 because로 근거를 말하세요.",
        requirements: [
          { pattern: "\\bmust (be|have)\\b", label: "must be / must have" },
          { pattern: "\\b(because|as|since)\\b", label: "근거 (because)" },
        ],
        feedback: fb("강한 증거 → must.", "They must have been to the beach, because there's sand on the floor.", "must have been = ~에 다녀왔음이 틀림없다.", "He must be a swimmer, because his hair is wet.", "머리가 젖었으니 수영 선수인가 봐."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:deduction-present"],
        target: "Clue: The man says he's a chef, but he doesn't know how to boil an egg. What do you think?", promptKo: "can't be로 사실일 리 없다고 추측하고 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(can't|cannot|couldn't) be\\b", label: "can't be" },
        ],
        feedback: fb("불가능 추측 = can't be.", "He can't be a chef, because every chef can boil an egg.", "mustn't be ✗.", "She can't be 20. She looks 40.", "그녀가 스무 살일 리 없어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:deduction-present"],
        target: "Clue: Your friend isn't answering her phone at 2 p.m. on a weekday. Give two possible reasons.", promptKo: "might / may / could be + -ing로 가능한 이유를 두 가지 말하세요.",
        requirements: [
          { pattern: "\\b(might|may|could) be\\b", label: "might / may / could be" },
          { pattern: "\\b(might|may|could) be\\b[\\s\\S]*\\b(might|may|could|or)\\b", label: "가능성 두 가지" },
        ],
        feedback: fb("여러 가능성 = might / could.", "She might be in a meeting, or she could be having lunch.", "진행 중이면 be + -ing.", "He might be driving.", "운전 중일지도 몰라."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:clue", "grammar:deduction-present"],
        target: "Look at the room you're in. Imagine a detective is looking at it. What can they guess about you?", promptKo: "지금 있는 공간의 단서를 보고 탐정이 나에 대해 추측할 만한 것을 must와 might로 하나씩 말하세요.",
        requirements: [
          { pattern: "\\bmust\\b", label: "must" },
          { pattern: "\\b(might|may|could)\\b", label: "might / may / could" },
        ],
        feedback: fb("확실한 것은 must, 불확실한 것은 might.", "This person must love reading, because there are books everywhere. They might be a student.", "단서 → 추측.", "They must have a cat. There's cat hair on the sofa.", "고양이를 키우나 봐. 소파에 털이 있어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Appearance", titleKo: "외모 묘사",
    objective: "사람의 외모를 묘사하는 단어(beard, bald, curly, slim, pale, middle-aged)를 익히고 자연스러운 순서로 묘사합니다.",
    vocabIds: ["beard", "bald", "curly", "slim", "pale", "middle-aged"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:bald"], prompt: "He doesn't have any hair on his head. He's ___.",
        options: [
          { text: "bald", why: "정답." },
          { text: "curly", why: "곱슬머리는 머리카락이 있습니다." },
          { text: "pale", why: "창백한 피부를 말합니다." },
        ],
        answer: 0,
        feedback: fb("bald = 대머리의.", "He's bald.", "go bald = 대머리가 되다.", "He started going bald at 30.", "그는 서른에 머리가 빠지기 시작했다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:curly"], sentence: "She has long, ___ red hair.",
        answers: ["curly", "wavy", "straight"], traps: { curl: "형용사 curly가 필요합니다.", curled: "머리 모양 묘사는 curly." },
        feedback: fb("길이 → 모양 → 색.", "long, curly red hair", "curly ↔ straight.", "He has short, straight black hair.", "그는 짧은 검은 생머리다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:pale"], sentence: "You look ___. Do you feel sick?",
        answers: ["pale", "ill", "sick", "unwell", "tired"], traps: { palely: "look 뒤에는 형용사.", white: "얼굴색이 안 좋을 때는 pale이 자연스럽습니다." },
        feedback: fb("look pale = 창백해 보이다.", "You look pale.", "look + 형용사.", "She turned pale.", "그녀는 얼굴이 하얗게 질렸다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:beard"], sentence: "My grandfather has a long white bird.",
        answers: ["My grandfather has a long white beard"],
        feedback: fb("beard [비어드] = 턱수염, bird = 새.", "a long white beard", "철자와 발음 모두 주의.", "He shaved off his beard.", "그는 수염을 밀었다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:slim"], prompt: "Which word is the most polite way to describe a thin person?",
        options: [
          { text: "skinny", why: "너무 마른 느낌으로 부정적일 수 있습니다." },
          { text: "slim", why: "정답. 칭찬하는 느낌." },
          { text: "bony", why: "뼈만 앙상하다는 부정적인 느낌." },
        ],
        answer: 1,
        feedback: fb("slim = 날씬한 (긍정).", "She's tall and slim.", "skinny는 조심해서.", "He's slim and fit.", "그는 날씬하고 건강하다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:middle-aged"], ko: "중년 남성이 안경을 쓰고 있었다.",
        words: ["A", "middle-aged", "man", "was", "wearing", "glasses"], answers: ["A middle-aged man was wearing glasses"],
        feedback: fb("middle-aged = 중년의 (형용사).", "a middle-aged man", "하이픈으로 연결.", "A middle-aged couple sat down.", "중년 부부가 자리에 앉았다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:slim", "vocab:curly"], source: "그녀는 키가 크고 날씬하며 짧은 곱슬머리다.",
        answers: ["She is tall and slim and has short curly hair", "She's tall and slim and has short curly hair", "She is tall and slim, and she has short curly hair", "She's tall and slim, and she has short, curly hair", "She is tall and slim with short curly hair", "She's tall and slim with short curly hair", "She's tall and slim and she has short curly hair"],
        feedback: fb("be + 체형 / have + 머리.", "She's tall and slim and has short curly hair.", "with + 명사로 연결도 가능.", "He's short with a beard.", "그는 키가 작고 수염이 있다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Degrees of certainty", titleKo: "확신의 정도",
    objective: "definitely, probably, maybe, I doubt, likely로 확신의 정도를 구별하고, probably / definitely를 올바른 위치에 씁니다.",
    grammarTopicId: "certainty-degrees",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:certainty-degrees"], prompt: "Where does 'probably' go? 'He ___ come ___.'",
        options: [
          { text: "He will come probably.", why: "probably는 조동사 뒤, 동사 앞." },
          { text: "He will probably come.", why: "정답." },
          { text: "He probably will come probably.", why: "probably를 두 번 썼습니다. 조동사 will과 동사 come 사이에 한 번만 넣습니다." },
        ],
        answer: 1,
        feedback: fb("will + probably + 동사.", "He will probably come.", "빈도부사와 같은 위치.", "She's probably at home.", "그녀는 아마 집에 있을 거야."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:certainty-degrees"], sentence: "It probably ___ rain today. The sky is clear. (부정)",
        answers: ["won't", "will not"], traps: { "doesn't": "미래 추측은 won't.", "not will": "won't가 맞습니다." },
        feedback: fb("부정문: probably + won't.", "It probably won't rain.", "won't probably ✗.", "He probably won't call.", "그는 아마 전화 안 할 거야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:certainty-degrees"], sentence: "She won't probably agree with the plan.",
        answers: ["She probably won't agree with the plan", "She probably will not agree with the plan"],
        feedback: fb("probably는 won't 앞.", "She probably won't agree.", "부정문 위치 주의.", "It definitely isn't mine.", "그건 확실히 내 것이 아니야."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:certainty-degrees"], prompt: "'I doubt he'll come.' What does the speaker think?",
        options: [
          { text: "He will definitely come.", why: "doubt는 '~일 것 같지 않다고 생각하다'입니다. 반드시 온다는 말과 반대입니다." },
          { text: "He probably won't come.", why: "정답. doubt = ~일 것 같지 않다." },
          { text: "He is lying.", why: "doubt는 '의심하다'처럼 보이지만 '그럴 것 같지 않다'는 뜻입니다." },
        ],
        answer: 1,
        feedback: fb("I doubt (that) … = ~일 것 같지 않다.", "I doubt he'll come.", "suspect = ~일 것 같다.", "I doubt it.", "그럴 것 같지 않아."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:certainty-degrees"], instruction: "Rewrite with 'likely to'.", source: "Prices will probably go up next year.",
        answers: ["Prices are likely to go up next year", "Prices are likely to rise next year"],
        feedback: fb("be likely to = ~할 가능성이 높다.", "Prices are likely to go up.", "likely는 형용사라 be동사와.", "It's likely to snow.", "눈이 올 가능성이 높다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:certainty-degrees"], ko: "그는 아마 차가 막혀서 꼼짝 못 하고 있을 거야.",
        words: ["He's", "probably", "stuck", "in", "traffic"], answers: ["He's probably stuck in traffic"],
        feedback: fb("be동사 뒤 probably.", "He's probably stuck in traffic.", "stuck in traffic = 교통 체증에 갇힌.", "They're probably lost.", "그들은 아마 길을 잃었을 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:certainty-degrees"], source: "그녀는 분명히 올 거야. 약속했거든.",
        answers: ["She'll definitely come. She promised", "She will definitely come. She promised", "She'll definitely be there. She promised", "She will definitely be there. She promised", "She'll definitely come, she promised", "She'll definitely come because she promised", "She will definitely come because she promised", "She'll certainly come. She promised"],
        feedback: fb("definitely = 확실히 (will 뒤).", "She'll definitely come.", "100%에 가까운 확신.", "I'll definitely call you.", "꼭 전화할게."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: the missing painting", titleKo: "읽기: 사라진 그림",
    objective: "사라진 그림에 관한 추리 이야기를 읽고 must, can't, might, probably로 표현된 추측과 근거를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:deduction-present"], passage: PAINTING, question: "Why does the detective think the thief knows the building well?",
        options: [
          { text: "Because the windows were broken", why: "창문은 멀쩡했습니다(no damage). 열쇠를 가진 사람만 경보를 끌 수 있다는 점이 근거입니다." },
          { text: "Because only someone with a key could turn off the alarm", why: "정답: 'Only someone with a key could turn off the alarm.'" },
          { text: "Because the cleaner saw the thief", why: "청소부는 그림이 없어진 것만 발견했습니다." },
        ],
        answer: 1,
        feedback: fb("must know = 틀림없이 안다 (근거: 열쇠).", "The thief must know the building well.", "추측 + 근거 구조.", "He must live nearby.", "그는 근처에 사는 게 틀림없다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:deduction-present"], passage: PAINTING, question: "Why can't the director be the thief?",
        options: [
          { text: "He doesn't have a key.", why: "그는 열쇠가 있는 다섯 명 중 하나입니다." },
          { text: "He was in Paris, and his tickets prove it.", why: "정답: 'He was in Paris all weekend, and his flight tickets prove it.'" },
          { text: "He has worked there for thirty years.", why: "그것은 다른 경비원입니다." },
        ],
        answer: 1,
        feedback: fb("can't be = ~일 리 없다 (근거: 알리바이).", "The director can't be the thief.", "prove = 증명하다.", "She can't be guilty. She was with me.", "그녀가 범인일 리 없어. 나랑 있었거든."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:deduction-present"], passage: PAINTING, question: "Why might one of the guards be involved?",
        options: [
          { text: "He has money problems.", why: "정답: 'because he has money problems.'" },
          { text: "He looked pale.", why: "창백해진 사람은 미술 학생입니다." },
          { text: "He was in Paris.", why: "파리에 있던 사람은 관장입니다." },
        ],
        answer: 0,
        feedback: fb("might = 가능성 (근거가 약함).", "One of the guards might be involved.", "be involved = 연루되다.", "He might be involved.", "그가 연루되었을지도 모른다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:clue"], passage: PAINTING, question: "What was the biggest clue?",
        options: [
          { text: "A broken window", why: "창문에는 손상이 없었습니다. The biggest clue was 뒤의 노란 페인트 자국이 답입니다." },
          { text: "A pale yellow paint mark on the wall", why: "정답: 'The biggest clue was a pale yellow paint mark on the wall.'" },
          { text: "A flight ticket", why: "그것은 관장의 알리바이입니다." },
        ],
        answer: 1,
        feedback: fb("clue = 단서.", "The biggest clue was a … paint mark", "pale yellow = 연노랑.", "The footprint was a useful clue.", "발자국이 유용한 단서였다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:look-seem-appear"], passage: PAINTING, question: "What does the last sentence suggest?",
        options: [
          { text: "The art student is probably the thief.", why: "정답. 노란 물감 + 창백해짐이 그를 가리킵니다." },
          { text: "The art student is ill.", why: "pale은 놀라거나 겁먹었을 때도 씁니다." },
          { text: "The cleaner took the painting.", why: "본문의 단서와 맞지 않습니다." },
        ],
        answer: 0,
        feedback: fb("looked very pale = 얼굴이 하얗게 질렸다 (추측의 근거).", "who suddenly looked very pale", "look + 형용사.", "He looked nervous.", "그는 긴장한 것 같았다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:look-seem-appear"], source: "The other guard seems honest.",
        answers: ["다른 경비원은 정직한 것 같다", "다른 경비원은 정직해 보인다", "나머지 경비원은 정직한 것 같다", "다른 경비원은 정직해보인다", "또 다른 경비원은 정직한 것 같다", "다른 한 경비원은 정직한 것 같다", "나머지 한 경비원은 정직해 보인다"],
        feedback: fb("seem + 형용사 = ~인 것 같다.", "seems honest = 정직한 것 같다", "전체적인 인상.", "She seems nice.", "그녀는 착한 것 같아."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: guess the place", titleKo: "듣기: 장소 맞히기",
    objective: "소리와 대화를 묘사하는 내용을 듣고 단서를 바탕으로 장소를 추측하며, 화자가 쓰는 must / might / can't의 확신 정도를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:deduction-present"],
        audio: "I can hear trains and announcements. We must be at a station.",
        answers: ["I can hear trains and announcements. We must be at a station", "I can hear trains and announcements, we must be at a station"],
        feedback: fb("단서(기차, 안내 방송) → must be.", "We must be at a station.", "강한 증거.", "We must be near the sea.", "바다 근처인가 봐."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:deduction-present"],
        audio: "There are lots of people whispering and the smell of coffee. It might be a library café.", options: ["The speaker isn't completely sure.", "The speaker is 100% sure.", "The speaker thinks it's impossible."], answers: ["The speaker isn't completely sure."],
        feedback: fb("might = 확신이 없는 가능성.", "It might be a library café.", "must와 확신 정도가 다릅니다.", "It might be a museum.", "박물관일지도 몰라."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:deduction-present"],
        audio: "It can't be a hospital. Everyone's laughing and there's loud music.", options: ["It's not a hospital.", "It's probably a hospital.", "It might be a hospital."], answers: ["It's not a hospital."],
        feedback: fb("can't be = ~일 리 없다.", "It can't be a hospital.", "근거: 웃음소리, 큰 음악.", "It can't be a library. It's too noisy.", "도서관일 리 없어. 너무 시끄러워."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:look-seem-appear"],
        audio: "It looks like we're in some kind of market.",
        answers: ["It looks like we're in some kind of market", "It looks like we are in some kind of market", "It looks like we're in some kind of market."],
        feedback: fb("look like + 문장 = ~인 것 같다.", "It looks like we're in …", "some kind of = 일종의.", "It looks like it's closed.", "문 닫은 것 같아."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:certainty-degrees"],
        audio: "I can smell fish and hear seagulls, so we're definitely near the sea.", options: ["They are sure they are by the sea.", "They are probably in a restaurant.", "They don't know where they are."], answers: ["They are sure they are by the sea."],
        feedback: fb("definitely = 확실히.", "we're definitely near the sea", "seagull = 갈매기.", "It's definitely a bakery.", "확실히 빵집이야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:deduction-present"],
        target: "Close your eyes and listen to the sounds around you. Where could someone guess you are?", promptKo: "지금 들리는 소리를 단서로 I can hear …와 must / might / can't를 써서 장소를 추측하세요.",
        requirements: [
          { pattern: "\\b(hear|smell|see)\\b", label: "단서 (I can hear / smell / see)" },
          { pattern: "\\b(must|might|may|could|can't)\\b", label: "추측 조동사" },
        ],
        feedback: fb("단서 + 추측.", "I can hear cars and a coffee machine, so I must be in a café near a road.", "근거를 먼저 말해도 자연스럽습니다.", "I can hear birds. I might be in a park.", "새소리가 들려. 공원일지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a mystery report", titleKo: "쓰기: 미스터리 보고서",
    objective: "사건의 사실, 단서, 용의자별 추측(must / might / can't), 결론으로 구성된 짧은 미스터리 보고서를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:deduction-present"], prompt: "Which sentence gives a deduction WITH a reason?",
        options: [
          { text: "The cook is the thief.", why: "근거도 없고 추측의 정도도 없습니다." },
          { text: "The cook can't be the thief, because she was in hospital that night.", why: "정답. 추측 + 근거." },
          { text: "I like the cook.", why: "의견일 뿐 추측이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("보고서의 추측 = 조동사 + because + 증거.", "The cook can't be the thief, because …", "근거가 핵심입니다.", "He might be involved, because his car was seen nearby.", "그의 차가 근처에서 목격되었으므로 연루되었을 수도 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:certainty-degrees"], sentence: "The thief probably is someone who works here.",
        answers: ["The thief is probably someone who works here"],
        feedback: fb("be동사 뒤에 probably.", "The thief is probably someone …", "위치 규칙: be동사 뒤.", "It's probably a mistake.", "아마 실수일 거야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:deduction-present", "grammar:certainty-degrees"],
        prompt: "Write a short report about a mystery: something has disappeared at your school or office (7–9 sentences).",
        promptKo: "학교나 회사에서 무언가 사라진 사건에 대한 보고서를 7~9문장으로 쓰세요. 사건 설명(disappeared), 단서(clue / evidence) 하나 이상, must / might / can't를 각각 한 번씩(근거 because 포함), 결론에 probably를 넣으세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\bdisappeared\\b", label: "disappeared" },
          { pattern: "\\b(clue|evidence)\\b", label: "clue / evidence" },
          { pattern: "\\bmust (be|have)\\b", label: "must be / must have" },
          { pattern: "\\b(might|may|could) (be|have)\\b", label: "might / may / could" },
          { pattern: "\\b(can't|cannot|couldn't) (be|have)\\b", label: "can't be" },
          { pattern: "\\bprobably\\b", label: "probably" },
        ],
        sample: "On Friday afternoon, the office coffee machine disappeared from the kitchen. Nobody saw anything, but there were some important clues. First, the kitchen door was not damaged, so the person must have a key. The cleaner can't be responsible, because she was on holiday all week. Mr. Park might be involved, because he often complains that our coffee is terrible. However, the best evidence was a small box in the car park with the words 'New office, Busan'. Ms. Lee is moving to our Busan office next week. She is probably the person who took the machine, but we should ask her before we decide.",
        feedback: fb("사실 → 단서 → 용의자별 추측과 근거 → 결론(probably).", "… disappeared. … must … because … can't … because … might … probably …", "각 추측에 근거를 붙이세요.", "The evidence suggests that he is probably innocent.", "증거로 보아 그는 아마 무죄일 것이다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "look like, seem, appear", titleKo: "look like·seem·appear",
    objective: "look + 형용사, look like + 명사·문장, seem / appear + 형용사·to부정사로 겉모습과 인상을 바탕으로 추측합니다.",
    grammarTopicId: "look-seem-appear",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:look-seem-appear"], prompt: "Which sentence is correct?",
        options: [
          { text: "You look like tired.", why: "형용사 앞에 like ✗." },
          { text: "You look tired.", why: "정답. look + 형용사." },
          { text: "You look tiredly.", why: "연결동사 뒤에 부사 ✗." },
        ],
        answer: 1,
        feedback: fb("look + 형용사.", "You look tired.", "look like + 명사.", "You look great!", "너 멋져 보여!"),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:look-seem-appear"], sentence: "Look at those dark clouds. It looks ___ it's going to rain.",
        answers: ["like", "as if", "as though"], traps: { as: "look like / look as if.", that: "look that ✗." },
        feedback: fb("look like + 문장 = ~할 것 같다.", "It looks like it's going to rain.", "격식: look as if.", "It looks like you're right.", "네 말이 맞는 것 같네."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:look-seem-appear"], sentence: "He looks a police officer in that uniform.",
        answers: ["He looks like a police officer in that uniform"],
        feedback: fb("명사 앞에는 look like.", "He looks like a police officer.", "look + 명사 ✗.", "She looks like a movie star.", "그녀는 영화배우 같아."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:look-seem-appear"], sentence: "She seems knowing everyone at the party.",
        answers: ["She seems to know everyone at the party"],
        feedback: fb("seem + to + 동사원형.", "She seems to know everyone.", "seem -ing ✗.", "He seems to like you.", "그가 너를 좋아하는 것 같아."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:look-seem-appear"], prompt: "Which sentence sounds most like a NEWS report?",
        options: [
          { text: "Looks like the guy fell asleep.", why: "아주 구어적인 표현입니다." },
          { text: "The driver appears to have fallen asleep.", why: "정답. appear = 격식체." },
          { text: "The driver seems kind of sleepy.", why: "kind of와 sleepy는 친구와 말할 때 쓰는 표현입니다. 뉴스는 appears to have + p.p.처럼 씁니다." },
        ],
        answer: 1,
        feedback: fb("appear = 격식 있는 seem.", "The driver appears to have fallen asleep.", "뉴스, 보고서에서.", "There appears to be a problem.", "문제가 있는 것 같습니다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:look-seem-appear"], ko: "너 아빠를 많이 닮았다.",
        words: ["You", "look", "a", "lot", "like", "your", "dad"], answers: ["You look a lot like your dad"],
        feedback: fb("look like = 닮다.", "You look a lot like your dad.", "a lot = 많이 (like 앞).", "She looks just like her sister.", "그녀는 언니랑 똑같이 생겼다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:look-seem-appear"], source: "새 상사분 정말 친절한 것 같아.",
        answers: ["Your new boss seems really friendly", "Your new boss seems really nice", "Your new boss seems very friendly", "Your new boss seems really kind", "The new boss seems really friendly", "The new boss seems really nice", "My new boss seems really friendly", "My new boss seems really nice"],
        feedback: fb("seem + 형용사 = ~인 것 같다 (인상).", "Your new boss seems really friendly.", "I think …보다 자연스러움.", "The plan seems good.", "계획이 좋아 보여."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 8 exam", titleKo: "8단원 시험",
    objective: "B1 8단원의 미스터리·외모 어휘, must / might / can't 추측, 확신의 정도, look / seem / appear, 추측 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:deduction-present"], sentence: "He ___ be hungry. He's just eaten a huge pizza.",
        answers: ["can't", "cannot", "couldn't"], traps: { "mustn't": "부정 추측은 can't.", must: "방금 먹었으므로 배고플 리 없습니다." },
        feedback: fb("부정 확신 = can't.", "He can't be hungry.", "mustn't = 금지.", "She can't be serious.", "그녀가 진지할 리 없어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:deduction-present"], prompt: "The phone is ringing but nobody's answering. They ___.",
        options: [
          { text: "must be out", why: "정답. 강한 추측." },
          { text: "must to be out", why: "조동사 must 뒤에는 to 없이 be가 바로 옵니다: must be out." },
          { text: "mustn't be in", why: "부정 추측은 can't." },
        ],
        answer: 0,
        feedback: fb("must + 동사원형.", "They must be out.", "증거: 아무도 안 받음.", "She must be busy.", "그녀는 바쁜가 봐."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:certainty-degrees"], sentence: "It will rain definitely this weekend.",
        answers: ["It will definitely rain this weekend", "It'll definitely rain this weekend"],
        feedback: fb("will + definitely + 동사.", "It will definitely rain.", "위치: 조동사 뒤.", "I'll definitely come.", "꼭 갈게."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:evidence"], sentence: "The police didn't have enough ___ to arrest him.",
        answers: ["evidence", "proof"], traps: { evidences: "셀 수 없는 명사.", clue: "enough 뒤 단수 가산명사 ✗. evidence가 맞습니다." },
        feedback: fb("evidence (셀 수 없음).", "enough evidence", "a piece of evidence.", "There's no evidence.", "증거가 없다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:look-seem-appear"], prompt: "What does she look like?",
        options: [
          { text: "She likes reading.", why: "취미를 묻는 질문이 아닙니다." },
          { text: "She's tall with long curly hair.", why: "정답. 외모 묘사." },
          { text: "She's very friendly.", why: "성격은 What is she like?" },
        ],
        answer: 1,
        feedback: fb("What does she look like? = 외모.", "She's tall with long curly hair.", "What is she like? = 성격.", "He's bald with a beard.", "그는 대머리에 수염이 있다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:deduction-present"], instruction: "Rewrite with 'might'.", source: "Perhaps she is at the gym.",
        answers: ["She might be at the gym"],
        feedback: fb("perhaps = might.", "She might be at the gym.", "may / could도 가능.", "He might be asleep.", "자고 있을지도 몰라."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:deduction-stress"],
        audio: "She can't come today.", options: ["She can't come today.", "She can come today."], answers: ["She can't come today."],
        feedback: fb("강하고 긴 can't.", "she CAN'T come toDAY", "can은 약하게.", "I can't hear you.", "안 들려."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: PAINTING, question: "How many people have keys to the gallery?",
        options: [
          { text: "Two", why: "경비원만 두 명입니다." },
          { text: "Five", why: "정답: 'Five people have keys.'" },
          { text: "Thirty", why: "한 경비원의 근무 연수입니다." },
        ],
        answer: 1,
        feedback: fb("숫자 정보 찾기.", "Five people have keys.", "관장, 경비원 2명, 청소부, 미술 학생.", "Three people know the code.", "세 사람이 비밀번호를 안다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:deduction-stress", "speaking"],
        target: "It must be the student. It can't be the director.",
        feedback: fb("must [머스]는 약하게, CAN'T는 강하게.", "it məs be the STUdent. it CAN'T be the diRECtor", "대비되는 정보에 강세.", "It must be Jin. It can't be Mina.", "진일 거야. 미나일 리 없어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:look-seem-appear"], source: "눈이 올 것 같아.",
        answers: ["It looks like it's going to snow", "It looks like it is going to snow", "It looks as if it's going to snow", "It looks like snow", "It seems like it's going to snow", "It looks like it will snow", "I think it's going to snow"],
        feedback: fb("look like + 문장 = ~할 것 같다.", "It looks like it's going to snow.", "눈에 보이는 근거가 있을 때.", "It looks like rain.", "비가 올 것 같다."),
      },
    ],
  },
];
