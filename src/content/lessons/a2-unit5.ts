import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u5";

const HABITS =
  "Small habits, big results\nDoctors say that small changes can make a big difference to your health. First, you should drink enough water. Many people only drink when they feel thirsty, but by then the body already needs water. Second, try to walk at least 7,000 steps a day. You don't have to go to a gym: why don't you take the stairs or get off the bus one stop early?\nSleep is also important. Adults should sleep seven to nine hours a night. If you can't sleep, you shouldn't look at your phone in bed, because the light keeps your brain awake.\nFinally, don't skip breakfast. People who eat a good breakfast usually eat less junk food later in the day. None of these habits is difficult, but together they can help you feel better in just a few weeks.";

export const a2Unit5: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "The body", titleKo: "신체 어휘",
    objective: "아픈 곳을 설명할 때 필요한 신체 부위(head, back, stomach, throat, shoulder, knee)와 자주 쓰는 짝을 익힙니다.",
    vocabIds: ["head", "back", "stomach", "throat", "shoulder", "knee"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:back"], prompt: "You sit at a desk all day and the lower part of your body behind you hurts. What do you say?",
        options: [
          { text: "My back hurts.", why: "정답. 한국어 '허리가 아프다'는 영어로 대부분 back으로 말합니다." },
          { text: "My waist hurts.", why: "waist는 바지 치수의 허리둘레입니다. 통증에는 잘 쓰지 않습니다." },
          { text: "My stomach hurts.", why: "stomach은 배(앞쪽)입니다." },
        ],
        answer: 0,
        feedback: fb("허리 통증은 back pain / my (lower) back hurts로 말합니다.", "My back hurts. / I have back pain.", "lower back(허리 아래쪽), upper back(등 위쪽)으로 위치를 더 정확히 말할 수 있습니다.", "I hurt my back lifting boxes.", "상자를 들다가 허리를 다쳤다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:throat"], sentence: "I can't sing today. I have a sore ___.",
        answers: ["throat"], traps: { neck: "neck은 목의 바깥쪽입니다. 노래할 때 아픈 목구멍은 throat입니다.", head: "노래와 관련된 부위는 목구멍입니다." },
        feedback: fb("목 안쪽(목구멍)은 throat, 목 바깥쪽은 neck입니다.", "sore throat = 목 아픔", "감기 증상을 말할 때 가장 많이 쓰는 표현 중 하나입니다.", "My neck is stiff from sleeping badly.", "잠을 잘못 자서 목이 뻐근하다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:stomach"], prompt: "How do you pronounce 'stomach'?",
        options: [
          { text: "/ˈstʌmək/ [스터먹]", why: "정답. ch가 /k/ 소리입니다." },
          { text: "/ˈstoʊmætʃ/ [스토마치]", why: "철자대로 읽으면 원어민이 알아듣기 어렵습니다." },
          { text: "/stəˈmæk/ [스터맥]", why: "강세는 첫 음절에 옵니다." },
        ],
        answer: 0,
        feedback: fb("stomach은 [스터먹]으로 첫 음절에 강세가 있고, ch는 /k/로 발음합니다.", "STOM-ach /ˈstʌmək/", "ache도 ch가 /k/입니다: stomach ache [스터먹 에이크].", "I have a stomach ache.", "배가 아파."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:head"], sentence: "I want to cut my head this weekend.",
        answers: ["I want to get a haircut this weekend", "I want to get my hair cut this weekend", "I want to cut my hair this weekend"],
        feedback: fb("'머리를 자르다'의 머리는 머리카락(hair)입니다. cut my head는 '머리에 상처를 내다'라는 뜻이 됩니다.", "get a haircut / get my hair cut", "미용실에서 남이 잘라 주면 get my hair cut이 가장 자연스럽습니다.", "I got my hair cut yesterday.", "어제 머리를 잘랐어."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:knee"], sentence: "Bend your ___ when you lift something heavy.",
        answers: ["knees"], traps: { knee: "무릎은 두 개라 복수 knees입니다.", backs: "등은 하나라 복수가 어색하고, 굽히는 것은 무릎입니다." },
        feedback: fb("무거운 것을 들 때 굽히는 곳은 무릎이고, 두 개라 knees입니다. k는 묵음입니다.", "bend your knees [니즈]", "Don't bend your back.(허리를 굽히지 마세요)도 함께 익혀 두세요.", "My knees hurt when I run.", "달리면 무릎이 아파."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:shoulder"], ko: "컴퓨터 때문에 어깨가 뻐근해.",
        words: ["My", "shoulders", "are", "stiff", "from", "the", "computer"], answers: ["My shoulders are stiff from the computer"],
        feedback: fb("'뻐근하다, 뭉쳤다'는 stiff, 원인은 from + 명사로 말합니다.", "be stiff from + 원인", "어깨는 둘이라 shoulders are로 씁니다.", "My legs are stiff from the long flight.", "오랜 비행으로 다리가 뻐근하다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:stomach"], source: "배가 아파.",
        answers: ["I have a stomach ache", "My stomach hurts", "I have a stomachache", "I've got a stomach ache"],
        feedback: fb("아픈 곳 + ache 또는 아픈 곳 + hurts로 말합니다.", "I have a stomach ache. / My stomach hurts.", "My stomach is sick ✗. sick은 사람에게 씁니다.", "I have a toothache.", "이가 아파."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "should and shouldn't", titleKo: "should 조언",
    objective: "should / shouldn't + 동사원형으로 조언하고, Should I …?로 조언을 구합니다.",
    grammarTopicId: "should",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:should"], sentence: "You look tired. You ___ go to bed early tonight.",
        answers: ["should"], traps: { must: "must는 강한 의무입니다. 피곤해 보이는 친구에게는 부드러운 조언 should가 자연스럽습니다.", "should to": "should 뒤에는 to 없이 동사원형이 옵니다." },
        feedback: fb("상대에게 좋을 것 같은 일을 말할 때 should + 동사원형을 씁니다.", "You should + 동사원형", "I think you should …로 시작하면 더 부드럽습니다.", "You should eat something.", "뭐라도 먹는 게 좋겠어."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:should"], sentence: "She should to see a doctor.",
        answers: ["She should see a doctor"],
        feedback: fb("should는 조동사라 뒤에 to 없이 동사원형이 옵니다.", "should + 동사원형 (to ✗)", "have to, want to와 헷갈려 to를 넣는 실수가 많습니다.", "He should call his mom.", "그는 엄마께 전화하는 게 좋겠다."),
      },
      {
        id: `${U}-l2-e3`, type: "transform", tags: ["grammar:should"], instruction: "Make it negative.", source: "You should drink coffee at night.",
        answers: ["You shouldn't drink coffee at night", "You should not drink coffee at night"],
        feedback: fb("부정은 should 바로 뒤에 not을 붙입니다. don't를 쓰지 않습니다.", "shouldn't = should not", "shouldn't의 l은 소리가 나지 않습니다: [슈든트].", "You shouldn't skip meals.", "끼니를 거르지 않는 게 좋아."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:should"], instruction: "Make a question.", source: "I should take this medicine before meals.",
        answers: ["Should I take this medicine before meals?", "Should I take this medicine before meals"],
        feedback: fb("의문문은 should를 주어 앞으로 보냅니다. Do를 쓰지 않습니다.", "Should + 주어 + 동사원형?", "대답: Yes, you should. / No, you shouldn't.", "Should I bring anything?", "뭐 가져가야 해?"),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:should"], prompt: "Which is the most natural NEGATIVE advice?",
        options: [
          { text: "I don't think you should drive today.", why: "정답. 부정 조언은 think 쪽을 부정하는 것이 자연스럽습니다." },
          { text: "I think you don't should drive today.", why: "don't should는 틀린 형태입니다." },
          { text: "I don't think you should to drive today.", why: "should 뒤에 to를 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("영어는 부정을 앞쪽 동사(think)에 두는 경향이 있습니다.", "I don't think you should …", "I think you shouldn't …도 가능하지만 덜 자연스럽습니다.", "I don't think you should worry.", "걱정 안 해도 될 것 같아."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:should"], ko: "어떻게 해야 할까?",
        words: ["What", "should", "I", "do"], answers: ["What should I do"],
        feedback: fb("의문사 + should + 주어 + 동사원형 순서입니다.", "What should I do?", "도움을 청할 때 가장 많이 쓰는 질문입니다.", "Where should we meet?", "어디서 만날까?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:should"], source: "물을 더 마시는 게 좋겠어.",
        answers: ["You should drink more water", "I think you should drink more water", "You should drink more water."],
        feedback: fb("조언은 You should + 동사원형으로 말합니다.", "You should drink more water.", "more water처럼 '더'는 more + 명사.", "You should get more sleep.", "잠을 더 자는 게 좋겠어."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: silent letters", titleKo: "발음: 묵음",
    objective: "should, knee, wrist, thumb, listen처럼 쓰지만 소리 나지 않는 글자를 알고, 신체 부위와 조동사를 정확히 발음합니다.",
    pronunciationId: "silent-letters",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:silent-letters"], prompt: "Which letter is silent in 'should'?",
        options: [
          { text: "l", why: "정답. should는 /ʃʊd/로 l이 소리 나지 않습니다." },
          { text: "d", why: "d는 소리 납니다: [슈드]." },
          { text: "h", why: "sh는 함께 /ʃ/ 소리를 냅니다." },
        ],
        answer: 0,
        feedback: fb("should, could, would의 l은 모두 묵음입니다.", "should /ʃʊd/ · could /kʊd/ · would /wʊd/", "walk, talk, half의 l도 소리 나지 않습니다.", "Could you help me?", "도와줄 수 있어?"),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:silent-letters", "listening"],
        audio: "knee", options: ["knee", "key"], answers: ["knee"],
        feedback: fb("knee는 /niː/로 k가 소리 나지 않아 [니]로 들립니다. key는 /kiː/[키]입니다.", "knee /niː/ (k 묵음)", "kn-으로 시작하는 단어: know, knife, knock, knee.", "I know her.", "나 그녀 알아."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:silent-letters"], prompt: "Which word has a SILENT letter?",
        options: [
          { text: "thumb", why: "정답. 끝의 b가 소리 나지 않습니다: /θʌm/." },
          { text: "hand", why: "모든 글자가 소리 납니다." },
          { text: "leg", why: "모든 글자가 소리 납니다." },
        ],
        answer: 0,
        feedback: fb("-mb로 끝나는 단어는 b가 묵음입니다: thumb, climb, comb.", "-mb → /m/", "climbing도 [클라이밍]입니다.", "I climbed the hill.", "언덕을 올랐다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:silent-letters", "listening"],
        audio: "I've had a cough for three days.", options: ["cough /kɔːf/", "coat /koʊt/"], answers: ["cough /kɔːf/"],
        feedback: fb("cough의 gh는 /f/로 소리 나 [코프]입니다.", "cough /kɔːf/", "enough /ɪˈnʌf/, laugh /læf/도 gh가 /f/입니다.", "That's enough.", "그거면 충분해."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:silent-letters", "speaking"],
        target: "You should listen to the doctor.",
        feedback: fb("should의 l, listen의 t는 소리 내지 않습니다: [유슈드 리슨 투더 닥터r].", "should /ʃʊd/ · listen /ˈlɪsən/", "doctor의 강세는 첫 음절 DOC-입니다.", "You should listen to your body.", "몸이 하는 말을 들어야 해."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:silent-letters", "speaking"],
        target: "My knee and my wrist hurt.",
        feedback: fb("knee는 [니], wrist는 [리스트]로 첫 글자 k와 w를 소리 내지 않습니다.", "knee /niː/ · wrist /rɪst/", "wr-로 시작하는 단어: write, wrong, wrist.", "I wrote the wrong answer.", "틀린 답을 썼다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "At the doctor's", titleKo: "말하기: 병원에서",
    objective: "병원에서 어디가 언제부터 어떻게 아픈지 설명하고, 의사에게 조언을 구하는 질문을 합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:headache"],
        target: "I've had a headache since yesterday.",
        feedback: fb("증상이 언제부터인지는 I've had … since / for …로 말합니다.", "I've had + 증상 + since / for", "since + 시작점(yesterday), for + 기간(two days).", "I've had a cough for a week.", "일주일째 기침이 나요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:hurt"],
        target: "What seems to be the problem?", promptKo: "아픈 곳을 말하세요. 예: My back hurts. / I have a sore throat.",
        requirements: [
          { pattern: "\\b(hurts?|ache|sore|pain|fever|cough|headache)\\b", label: "증상 (hurts / sore / ache…)" },
        ],
        feedback: fb("의사의 첫 질문에는 아픈 곳과 증상을 한 문장으로 말합니다.", "My … hurts. / I have a …", "What seems to be the problem?은 '어디가 불편하세요?'라는 정중한 질문입니다.", "I have a fever and a sore throat.", "열이 나고 목이 아파요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
        target: "How long have you felt like this?", promptKo: "언제부터인지 for 또는 since로 말하세요.",
        requirements: [
          { pattern: "\\b(for|since)\\b", label: "for / since" },
        ],
        feedback: fb("기간은 for, 시작 시점은 since로 말합니다.", "for two days / since Monday", "짧게 For three days.라고만 답해도 됩니다.", "Since last night.", "어젯밤부터요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:should"],
        target: "Do you have any questions?", promptKo: "Should I …?로 의사에게 질문하세요. 예: Should I stay at home?",
        requirements: [
          { pattern: "^\\s*(should i|what should i|how often should i|when should i)\\b", label: "Should I …?" },
        ],
        feedback: fb("조언을 구할 때는 Should I + 동사원형?으로 묻습니다.", "Should I …? / How often should I …?", "약에 대해서는 How often should I take it?을 기억하세요.", "Should I take it with food?", "음식과 같이 먹어야 하나요?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:should"],
        target: "Your friend says: I have a terrible cold. What should I do?", promptKo: "친구에게 should로 조언 두 가지를 하세요.",
        requirements: [
          { pattern: "\\bshould\\b", label: "should" },
          { pattern: "\\b(and|also)\\b", label: "조언 두 가지 (and / also)" },
        ],
        feedback: fb("조언 두 가지를 and로 이으면 더 도움이 됩니다.", "You should … and …", "You should stay home and drink warm tea.", "You should rest and take some medicine.", "쉬고 약을 좀 먹어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:should"],
        audio: "You should stay in bed and drink plenty of water.",
        answers: ["You should stay in bed and drink plenty of water"],
        feedback: fb("should 뒤 동사원형 두 개(stay, drink)가 and로 이어집니다. plenty of는 '충분히 많은'입니다.", "should + 동사1 and 동사2", "stay in bed는 '누워서 쉬다'라는 뜻입니다.", "Get plenty of rest.", "충분히 쉬세요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Symptoms", titleKo: "증상 표현",
    objective: "감기와 통증 증상(headache, fever, cough, sore, medicine, hurt)을 have / take 같은 동사와 함께 정확히 말합니다.",
    vocabIds: ["headache", "fever", "cough", "sore", "medicine", "hurt"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:medicine"], sentence: "Don't forget to ___ your medicine after dinner.",
        answers: ["take"], traps: { eat: "약은 eat이 아니라 take를 씁니다.", drink: "물약도 보통 take를 씁니다." },
        feedback: fb("약을 '먹다'는 take medicine입니다.", "take medicine / take a pill", "한국어 '먹다'를 그대로 옮기지 마세요.", "Take two tablets every six hours.", "6시간마다 두 알씩 드세요."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:fever"], sentence: "I'm fever, so I can't go to school.",
        answers: ["I have a fever, so I can't go to school", "I've got a fever, so I can't go to school", "I have a fever so I can't go to school"],
        feedback: fb("fever는 명사라서 have a fever로 말합니다.", "have a fever / have a temperature", "I'm sick.은 가능하지만 I'm fever는 틀립니다.", "The baby has a high fever.", "아기가 열이 높다."),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:hurt"], prompt: "Choose the correct sentence.",
        options: [
          { text: "My leg hurt yesterday, and it still hurts.", why: "정답. hurt의 과거형은 hurt, 현재 3인칭은 hurts." },
          { text: "My leg hurted yesterday.", why: "hurt는 불규칙: hurt – hurt – hurt." },
          { text: "My leg is hurt me.", why: "어순과 형태가 모두 어색합니다." },
        ],
        answer: 0,
        feedback: fb("hurt는 현재·과거·과거분사가 모두 hurt입니다. 현재 3인칭 단수 주어에는 hurts.", "hurt – hurt – hurt", "아픈 부위가 주어면 My knee hurts.", "I hurt my hand while cooking.", "요리하다가 손을 다쳤다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:sore"], sentence: "My legs are ___ after yesterday's hike.",
        answers: ["sore"], traps: { hurt: "be 동사 뒤에는 형용사 sore가 자연스럽습니다(My legs hurt도 가능하지만 are와는 함께 쓰지 않음).", sick: "sick은 사람이 아플 때 씁니다." },
        feedback: fb("운동 후 근육이 쑤시는 것은 sore입니다.", "be sore / sore muscles", "sore throat(목 아픔), sore eyes(눈 피로)도 자주 씁니다.", "My arms are sore from swimming.", "수영 때문에 팔이 쑤셔."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:cough", "vocab:headache"], prompt: "Which pair is pronounced correctly?",
        options: [
          { text: "cough [코프] · headache [헤데이크]", why: "정답. gh = /f/, ache = /eɪk/." },
          { text: "cough [코우] · headache [헤드에이치]", why: "gh는 /f/, ache의 ch는 /k/입니다." },
          { text: "cough [커프] · headache [헤다체]", why: "ache는 [에이크]입니다." },
        ],
        answer: 0,
        feedback: fb("cough의 gh는 /f/, -ache의 ch는 /k/로 발음합니다.", "cough /kɔːf/ · headache /ˈhedeɪk/", "stomach ache, toothache, backache 모두 [에이크]입니다.", "I have a toothache.", "이가 아파."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:cough"], ko: "일주일째 기침이 나.",
        words: ["I've", "had", "a", "cough", "for", "a", "week"], answers: ["I've had a cough for a week"],
        feedback: fb("계속되는 증상은 현재완료 I've had + 증상 + for + 기간으로 말합니다.", "I've had a cough for a week.", "I have a cough since a week ✗. 기간은 for입니다.", "I've had this headache for two days.", "이틀째 두통이 있어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:headache"], source: "머리가 너무 아파.",
        answers: ["I have a terrible headache", "I have a bad headache", "My head really hurts", "I've got a terrible headache", "My head hurts so much", "I have a really bad headache"],
        feedback: fb("'너무 아프다'는 a terrible / bad headache 또는 My head really hurts로 말합니다.", "a terrible headache", "very headache ✗. 명사 앞에는 형용사 bad, terrible을 씁니다.", "I have a bad cold.", "감기가 심하게 들었어."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Giving advice", titleKo: "다양한 조언 표현",
    objective: "Why don't you …?, If I were you, I'd …, You'd better …, Try + -ing로 상황에 맞는 세기의 조언을 합니다.",
    grammarTopicId: "giving-advice",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:giving-advice"], prompt: "\"Why don't you lie down?\" means…",
        options: [
          { text: "Tell me the reason you are not lying down.", why: "형태는 질문이지만 이유를 묻는 것이 아닙니다." },
          { text: "I suggest you lie down.", why: "정답. '누워 있는 게 어때?'라는 제안입니다." },
          { text: "You must not lie down.", why: "금지의 뜻이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("Why don't you + 동사원형?은 친근한 제안입니다.", "Why don't you …? = ~하는 게 어때?", "대답: That's a good idea. / Maybe I will.", "Why don't you call her?", "그녀에게 전화해 보는 게 어때?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:giving-advice"], sentence: "If I ___ you, I'd see a dentist.",
        answers: ["were"], traps: { am: "가정이라 현재형 am을 쓰지 않습니다.", was: "구어에서 들리기도 하지만 표준 형태는 were입니다." },
        feedback: fb("'내가 너라면'은 사실이 아닌 가정이므로 If I were you입니다.", "If I were you, I'd + 동사원형", "I'd = I would.", "If I were you, I'd take a taxi.", "내가 너라면 택시 탈 거야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:giving-advice"], sentence: "You'd better to hurry. The pharmacy closes at six.",
        answers: ["You'd better hurry. The pharmacy closes at six", "You had better hurry. The pharmacy closes at six", "You'd better hurry The pharmacy closes at six"],
        feedback: fb("had better 뒤에는 to 없이 동사원형이 옵니다.", "You'd better + 동사원형", "따르지 않으면 문제가 생긴다는 경고의 느낌입니다.", "You'd better leave now.", "지금 출발하는 게 좋을 거야."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:giving-advice"], instruction: "Make it negative.", source: "You'd better eat that fish.",
        answers: ["You'd better not eat that fish", "You had better not eat that fish"],
        feedback: fb("had better의 부정은 better 뒤에 not을 둡니다.", "You'd better not + 동사원형", "You'd not better ✗, You don't better ✗.", "You'd better not tell him.", "그에게 말하지 않는 게 좋을 거야."),
      },
      {
        id: `${U}-l6-e5`, type: "fill", tags: ["grammar:giving-advice"], sentence: "Can't sleep? Try ___ (read) a book instead of using your phone.",
        answers: ["reading"], traps: { read: "Try 뒤 '시도해 보라'는 제안은 -ing입니다.", "to read": "try to read는 '읽으려고 애쓰다'라는 다른 뜻입니다." },
        feedback: fb("해결책을 시도해 보라고 할 때 Try + -ing를 씁니다.", "Try + -ing = ~해 봐", "Have you tried + -ing?로 물을 수도 있습니다.", "Try drinking chamomile tea.", "캐모마일 차를 마셔 봐."),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:giving-advice"], prompt: "Which advice is the STRONGEST warning?",
        options: [
          { text: "Maybe you could rest a little.", why: "가장 부드러운 제안입니다." },
          { text: "Why don't you rest?", why: "Why don't you …?는 부드러운 제안입니다. 안 하면 나빠진다는 경고는 had better입니다." },
          { text: "You'd better rest, or you'll get worse.", why: "정답. You'd better는 결과를 경고하는 강한 조언입니다." },
        ],
        answer: 2,
        feedback: fb("You'd better에는 '안 하면 나쁜 일이 생긴다'는 경고가 담겨 있습니다.", "Maybe you could < Why don't you < should < You'd better", "윗사람에게 You'd better를 쓰면 무례하게 들릴 수 있습니다.", "You'd better call the doctor.", "의사에게 전화하는 게 좋겠어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:giving-advice"], source: "내가 너라면 오늘 집에 있을 거야.",
        answers: ["If I were you, I'd stay home today", "If I were you, I would stay home today", "If I were you, I'd stay at home today", "I'd stay home today if I were you", "If I were you I'd stay home today"],
        feedback: fb("If I were you, I'd + 동사원형으로 공감하는 조언을 합니다.", "If I were you, I'd …", "순서를 바꿔 I'd … if I were you도 가능합니다.", "If I were you, I'd apologize.", "내가 너라면 사과할 거야."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: healthy habits", titleKo: "읽기: 건강 습관",
    objective: "건강 습관에 관한 글을 읽고 각 조언과 그 이유를 찾으며, 글 속 조언 표현(should, why don't you, don't)을 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: HABITS, question: "Why should you drink water before you feel thirsty?",
        options: [
          { text: "Because the body already needs water when you feel thirsty.", why: "정답: 'by then the body already needs water.'" },
          { text: "Because water helps you sleep.", why: "물이 잠을 돕는다는 말은 없습니다. by then the body already needs water가 이유입니다." },
          { text: "Because doctors drink a lot of water.", why: "의사들은 조언을 한 사람으로만 나옵니다. 물을 많이 마신다는 말은 없습니다." },
        ],
        answer: 0,
        feedback: fb("by then은 '그때쯤이면(목마를 때쯤이면)'이라는 뜻으로, 이미 늦었다는 이유를 알려 줍니다.", "by then = 그때쯤이면 이미", "but 뒤의 문장이 이유가 되는 경우가 많습니다.", "By the time we arrived, the shop was closed.", "우리가 도착했을 때는 가게가 닫혀 있었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:giving-advice"], passage: HABITS, question: "What does the writer suggest instead of going to a gym?",
        options: [
          { text: "Running every morning", why: "달리기는 나오지 않습니다. why don't you 뒤의 계단 이용과 한 정거장 먼저 내리기가 제안입니다." },
          { text: "Taking the stairs or getting off the bus early", why: "정답: 'why don't you take the stairs or get off the bus one stop early?'" },
          { text: "Buying a bike", why: "자전거를 사라는 말은 없습니다. 헬스장 대신 제안한 것은 계단과 걷기입니다." },
        ],
        answer: 1,
        feedback: fb("why don't you …?는 질문 형태의 제안입니다.", "Why don't you + 동사원형?", "You don't have to(~할 필요 없다)도 함께 나왔습니다.", "Why don't you walk to work?", "걸어서 출근해 보는 게 어때?"),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:should"], passage: HABITS, question: "Why shouldn't you look at your phone in bed?",
        options: [
          { text: "It uses too much battery.", why: "배터리 이야기는 없습니다. because the light keeps your brain awake가 이유입니다." },
          { text: "The light keeps your brain awake.", why: "정답: 'because the light keeps your brain awake.'" },
          { text: "It's bad for your eyes.", why: "본문은 눈이 아니라 뇌가 깨어 있게 된다고 말합니다." },
        ],
        answer: 1,
        feedback: fb("because 뒤가 이유입니다. keep + 목적어 + 형용사 = ~를 ~한 상태로 두다.", "keep your brain awake", "shouldn't 조언 뒤에 because가 이유를 붙입니다.", "Coffee keeps me awake.", "커피를 마시면 잠이 안 와."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: HABITS, question: "How many hours should adults sleep?",
        options: [
          { text: "Five to six", why: "본문의 숫자와 다릅니다." },
          { text: "Seven to nine", why: "정답: 'Adults should sleep seven to nine hours a night.'" },
          { text: "Ten or more", why: "본문의 숫자와 다릅니다." },
        ],
        answer: 1,
        feedback: fb("숫자 질문은 본문의 숫자와 단위(hours a night)를 함께 확인하세요.", "seven to nine hours a night", "a night, a day, a week는 '~마다'입니다.", "I exercise three times a week.", "나는 일주일에 세 번 운동한다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: HABITS, question: "What is the main idea of the text?",
        options: [
          { text: "Going to the gym is the best way to be healthy.", why: "오히려 gym에 갈 필요가 없다고 말합니다." },
          { text: "Small, easy habits can improve your health.", why: "정답. 제목과 마지막 문장이 핵심입니다." },
          { text: "Breakfast is the most important meal.", why: "여러 조언 중 하나일 뿐입니다." },
        ],
        answer: 1,
        feedback: fb("제목(Small habits, big results)과 마지막 문장이 글의 핵심을 요약합니다.", "제목 + 결론 = 주제", "세부 내용 하나를 주제로 고르지 않도록 주의하세요.", "Small steps lead to big changes.", "작은 걸음이 큰 변화를 만든다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "You don't have to go to a gym.",
        answers: ["헬스장에 갈 필요는 없다", "헬스장에 갈 필요 없어", "체육관에 갈 필요는 없다", "헬스장에 가지 않아도 된다", "헬스장에 안 가도 돼"],
        feedback: fb("don't have to는 '~하면 안 된다'가 아니라 '~할 필요가 없다'입니다.", "don't have to = ~할 필요 없다", "다음 단원에서 must not(~하면 안 된다)과 비교해 배웁니다.", "You don't have to pay.", "돈 안 내도 돼."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a pharmacy visit", titleKo: "듣기: 약국에서",
    objective: "약국에서 증상을 설명하고 복용법을 듣는 대화를 이해하며, 횟수와 시간 정보를 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:throat"],
        audio: "Hi. I have a sore throat and a slight fever.",
        answers: ["Hi. I have a sore throat and a slight fever", "Hi I have a sore throat and a slight fever"],
        feedback: fb("slight는 '약간의'라는 뜻입니다. 증상 두 개를 and로 이었습니다.", "a sore throat and a slight fever", "slight [슬라이트]의 gh는 묵음입니다.", "I have a slight headache.", "머리가 살짝 아파."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "Take one tablet three times a day, after meals.", options: ["Once a day, before meals", "Three times a day, after meals", "Three tablets, before bed"], answers: ["Three times a day, after meals"],
        feedback: fb("횟수(three times a day)와 시점(after meals)을 모두 들어야 합니다.", "three times a day, after meals", "once(한 번), twice(두 번), three times(세 번).", "Take it twice a day.", "하루 두 번 드세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:should"],
        audio: "You shouldn't drink alcohol with this medicine.",
        answers: ["You shouldn't drink alcohol with this medicine", "You should not drink alcohol with this medicine"],
        feedback: fb("shouldn't의 t는 약해서 [슈든]처럼 들립니다. 금지에 가까운 중요한 주의 사항입니다.", "shouldn't + 동사원형", "약국에서는 이런 주의 사항을 꼭 확인하세요.", "You shouldn't drive after taking it.", "복용 후에는 운전하지 마세요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:giving-advice"],
        audio: "If you still feel ill after three days, you'd better see a doctor.", options: ["See a doctor today.", "See a doctor if you're not better in three days.", "Don't see a doctor."], answers: ["See a doctor if you're not better in three days."],
        feedback: fb("If 조건(사흘 뒤에도 아프면)과 you'd better(병원 가는 게 좋겠다)를 연결해야 합니다.", "If …, you'd better …", "ill과 sick은 '아픈'이라는 같은 뜻입니다.", "If it hurts, you'd better stop.", "아프면 멈추는 게 좋겠어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:should"],
        audio: "How often should I take it?",
        answers: ["How often should I take it?", "How often should I take it"],
        feedback: fb("복용 횟수를 묻는 핵심 질문입니다. should I가 이어져 [슈다이]처럼 들립니다.", "How often should I take it?", "대답은 Twice a day.처럼 횟수로 합니다.", "How long should I rest?", "얼마나 쉬어야 하나요?"),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:medicine"],
        target: "Hello, how can I help you?", promptKo: "약사에게 증상을 말하고 약을 요청하세요. 예: I have a cough. Do you have any cough medicine?",
        requirements: [
          { pattern: "\\b(have a|hurts?|sore|fever|cough|headache|ache)\\b", label: "증상" },
          { pattern: "\\b(do you have|can i have|could i have|i need|i'd like)\\b", label: "요청 (Do you have …?)" },
        ],
        feedback: fb("증상 → 요청 순서로 말하면 약사가 바로 도와줄 수 있습니다.", "I have … Do you have anything for …?", "anything for + 증상: Do you have anything for a headache?", "Do you have anything for a sore throat?", "목 아픈 데 먹는 약 있나요?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: advice for a friend", titleKo: "쓰기: 친구에게 조언",
    objective: "몸이 안 좋은 친구에게 공감 → 조언 2~3가지 → 격려 순서로 짧은 메시지를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Your friend is sick. Which sentence is the best way to START your message?",
        options: [
          { text: "I'm sorry to hear you're not feeling well.", why: "정답. 먼저 공감을 표현하는 것이 자연스럽습니다." },
          { text: "You must go to the hospital now.", why: "처음부터 강한 명령은 차갑게 들립니다." },
          { text: "I'm fine, thank you.", why: "친구의 상황과 관계없는 말입니다." },
        ],
        answer: 0,
        feedback: fb("조언 메시지는 공감(I'm sorry to hear …)으로 시작하면 따뜻하게 읽힙니다.", "I'm sorry to hear (that) …", "마무리는 Get well soon! / Take care!", "I'm sorry to hear about your cold.", "감기 걸렸다니 안됐다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:should"], sentence: "You should drinking hot tea and you shouldn't to go out.",
        answers: ["You should drink hot tea and you shouldn't go out", "You should drink hot tea and you should not go out", "You should drink hot tea, and you shouldn't go out"],
        feedback: fb("should와 shouldn't 뒤에는 모두 동사원형이 옵니다.", "should + 원형 / shouldn't + 원형", "-ing나 to를 붙이지 않았는지 다시 확인하세요.", "You should rest and you shouldn't work late.", "쉬고, 늦게까지 일하지 마."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:should", "grammar:giving-advice"],
        prompt: "Your friend has a bad cold. Write a message (5–7 sentences) with advice.",
        promptKo: "심한 감기에 걸린 친구에게 5~7문장의 메시지를 쓰세요. 공감 표현, should 조언, 다른 조언 표현(Why don't you … / If I were you … / You'd better … / Try + -ing) 하나 이상, 격려 인사를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\b(sorry to hear|poor you|that sounds)\\b", label: "공감 (I'm sorry to hear …)" },
          { pattern: "\\bshould(n't)?\\b", label: "should / shouldn't" },
          { pattern: "\\b(why don't you|if i were you|you'd better|you had better|try [a-z]+ing)\\b", label: "다른 조언 표현" },
          { pattern: "\\b(get well|feel better|take care)\\b", label: "격려 (Get well soon …)" },
        ],
        sample: "Hi Minji, I'm sorry to hear you have a bad cold. You should stay at home and get plenty of rest today. You shouldn't go to the gym until you feel better. Why don't you drink some warm ginger tea with honey? If I were you, I'd go to bed early tonight. Get well soon!",
        feedback: fb("공감 → 조언(should, 다른 표현) → 격려의 흐름이 있으면 따뜻하고 도움이 되는 메시지가 됩니다.", "sorry to hear → should / Why don't you → Get well soon", "조언 표현을 섞으면 명령처럼 들리지 않습니다.", "Try drinking warm water. Take care!", "따뜻한 물을 마셔 봐. 몸조심해!"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 5 exam", titleKo: "5단원 시험",
    objective: "A2 5단원의 신체·증상 어휘, should, 다양한 조언 표현, 묵음, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:should"], sentence: "You ___ eat so much sugar. It's bad for your teeth.",
        answers: ["shouldn't", "should not"], traps: { should: "이가 상한다는 이유가 있으니 부정 조언입니다.", "don't should": "부정은 shouldn't입니다." },
        feedback: fb("하지 않는 게 좋다는 조언은 shouldn't + 동사원형입니다.", "shouldn't + 동사원형", "이유를 덧붙이면 조언이 설득력 있어집니다.", "You shouldn't stay up so late.", "그렇게 늦게까지 안 자면 안 좋아."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["vocab:medicine"], prompt: "Which sentence is correct?",
        options: [
          { text: "Did you eat your medicine?", why: "약은 eat이 아니라 take입니다." },
          { text: "Did you take your medicine?", why: "정답. take medicine." },
          { text: "Did you drink your medicine pills?", why: "알약은 take를 씁니다." },
        ],
        answer: 1,
        feedback: fb("약을 먹다는 take medicine입니다.", "take medicine", "약국 = pharmacy, 처방전 = prescription.", "Take this with water.", "물과 함께 드세요."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:should"], sentence: "Do I should call an ambulance?",
        answers: ["Should I call an ambulance?", "Should I call an ambulance"],
        feedback: fb("should 의문문은 do 없이 should를 주어 앞으로 보냅니다.", "Should I …?", "조동사(can, will, should)는 의문문에 do를 쓰지 않습니다.", "Should we wait here?", "여기서 기다려야 할까?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["grammar:giving-advice"], sentence: "Why don't you ___ (lie) down for a few minutes?",
        answers: ["lie"], traps: { lying: "Why don't you 뒤에는 동사원형입니다.", "to lie": "to를 쓰지 않습니다." },
        feedback: fb("Why don't you + 동사원형?은 친근한 제안입니다.", "Why don't you + 동사원형?", "lie down(눕다)과 lay(놓다)를 구별하세요.", "Why don't you take a break?", "좀 쉬는 게 어때?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["pron:silent-letters"], prompt: "In which word is the 'k' silent?",
        options: [
          { text: "knee", why: "정답. kn-의 k는 묵음입니다." },
          { text: "back", why: "back의 k는 소리 납니다." },
          { text: "kind", why: "kind의 k는 소리 납니다." },
        ],
        answer: 0,
        feedback: fb("kn-으로 시작하는 단어의 k는 소리 나지 않습니다.", "knee, know, knife, knock", "철자와 소리를 함께 외우세요.", "Knock before you come in.", "들어오기 전에 노크해."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:giving-advice"], instruction: "Rewrite with 'If I were you, I'd …'.", source: "You should take a taxi.",
        answers: ["If I were you, I'd take a taxi", "If I were you, I would take a taxi", "If I were you I'd take a taxi"],
        feedback: fb("should 조언을 If I were you, I'd …로 바꾸면 공감하는 느낌이 됩니다.", "If I were you, I'd + 동사원형", "were를 잊지 마세요.", "If I were you, I'd say sorry.", "내가 너라면 사과하겠어."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:giving-advice"],
        audio: "You'd better stay at home today.",
        answers: ["You'd better stay at home today", "You had better stay at home today", "You'd better stay home today"],
        feedback: fb("You'd better의 'd는 아주 약하게 들려 You better처럼 들릴 수 있습니다.", "You'd better + 동사원형", "받아 쓸 때는 You'd better로 씁니다.", "You'd better hurry up.", "서두르는 게 좋겠어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: HABITS, question: "What happens to people who eat a good breakfast?",
        options: [
          { text: "They sleep better.", why: "잠은 휴대폰 이야기에서 나옵니다. 아침을 잘 먹는 사람은 junk food를 덜 먹는다고 했습니다." },
          { text: "They usually eat less junk food later.", why: "정답: 'usually eat less junk food later in the day.'" },
          { text: "They drink more water.", why: "물은 첫 번째 습관에서 나온 말로 아침 식사와 관계없습니다." },
        ],
        answer: 1,
        feedback: fb("less junk food는 '정크푸드를 덜'입니다.", "eat less junk food", "less + 셀 수 없는 명사.", "I'm trying to eat less sugar.", "설탕을 덜 먹으려고 노력 중이야."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:silent-letters", "speaking"],
        target: "You should rest your knee for a week.",
        feedback: fb("should의 l과 knee의 k는 소리 내지 않습니다.", "should /ʃʊd/ · knee /niː/", "rest와 knee, week에 강세를 두세요.", "You should rest your back.", "허리를 쉬게 해야 해."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:should"],
        prompt: "Write 3–4 sentences of advice for someone who can't sleep.",
        promptKo: "잠을 못 자는 사람에게 3~4문장으로 조언하세요. should와 shouldn't를 각각 한 번 이상 쓰세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\bshould\\s+(?!not\\b)[a-z]+", label: "should + 동사원형" },
          { pattern: "\\b(shouldn't|should not)\\b", label: "shouldn't" },
        ],
        sample: "You should go to bed at the same time every night. You shouldn't drink coffee in the afternoon. You should also put your phone in another room. A warm shower before bed can help too.",
        feedback: fb("해야 할 일(should)과 하지 말아야 할 일(shouldn't)을 함께 제시하면 균형 잡힌 조언이 됩니다.", "should … / shouldn't …", "also, too로 조언을 이어 보세요.", "You shouldn't eat late, and you should exercise.", "늦게 먹지 말고 운동해."),
      },
    ],
  },
];
