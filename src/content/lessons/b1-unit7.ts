import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u7";

const ADULT =
  "Learning a language as an adult\nMany people believe that it is impossible to become fluent in a new language after the age of twenty. Recent research suggests this is not true. Children are good at copying sounds, but adults have one big advantage: they know how to learn.\nMin-jun, a 42-year-old engineer from Daejeon, decided to learn Spanish three years ago. \"I kept giving up at first,\" he says. \"I tried memorizing long word lists, but I always forgot them.\" Then a friend suggested watching Spanish series with subtitles. \"I started enjoying it, and I stopped worrying about mistakes.\"\nExperts agree that motivation is more important than age. Adults who have a clear goal, like getting a job or traveling, usually make faster progress. They also recommend practising a little every day instead of studying for hours once a week.\nToday Min-jun can hold a conversation in Spanish. \"I'm not perfect,\" he laughs, \"but I've managed to make friends in Madrid. If you really want to learn, don't let anyone tell you you're too old.\"";

export const b1Unit7: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Goals and ambitions", titleKo: "목표와 꿈 어휘",
    objective: "꿈과 목표를 말하는 단어(ambition, succeed, determined, effort, give up, attempt)를 익힙니다.",
    vocabIds: ["ambition", "succeed", "determined", "effort", "give-up", "attempt"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:ambition"], prompt: "My ___ is to work for a company in London.",
        options: [
          { text: "ambition", why: "정답. 큰 꿈, 포부." },
          { text: "attempt", why: "attempt는 한 번의 시도입니다." },
          { text: "effort", why: "effort는 노력입니다." },
        ],
        answer: 0,
        feedback: fb("My ambition is to + 동사원형.", "My ambition is to work in London.", "ambitious = 야심 찬.", "Her ambition is to become a doctor.", "그녀의 꿈은 의사가 되는 것이다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:give-up"], sentence: "Learning Chinese is hard, but I won't give ___.",
        answers: ["up"], traps: { in: "give in = 굴복하다. '포기하다'는 give up.", out: "give out = 나눠주다, 바닥나다." },
        feedback: fb("give up = 포기하다.", "I won't give up.", "give up + -ing.", "Never give up on your dreams.", "꿈을 절대 포기하지 마."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:effort"], sentence: "If you want to improve, you have to make an ___.",
        answers: ["effort"], traps: { afford: "afford = ~할 여유가 있다. 발음이 비슷하니 주의.", attempt: "make an attempt도 가능하지만 '노력하다'는 make an effort." },
        feedback: fb("make an effort = 노력하다.", "make an effort", "do effort ✗.", "He made an effort to be friendly.", "그는 친절하게 대하려고 애썼다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:succeed"], sentence: "She succeeded to pass the exam.",
        answers: ["She succeeded in passing the exam", "She managed to pass the exam"],
        feedback: fb("succeed in + -ing.", "succeeded in passing", "manage to와 같은 뜻.", "I succeeded in getting a ticket.", "표를 구하는 데 성공했다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:determined"], prompt: "'I'm determined to finish the marathon' means …",
        options: [
          { text: "I'm not sure if I'll run.", why: "determined는 굳게 결심한 상태입니다. 확신이 없다는 말과 반대입니다." },
          { text: "I have decided firmly and won't stop.", why: "정답. 강한 의지." },
          { text: "I've already finished.", why: "아직 앞으로 할 일입니다." },
        ],
        answer: 1,
        feedback: fb("be determined to = 꼭 ~하기로 굳게 결심하다.", "I'm determined to finish.", "발음 [디터민드].", "She's determined to win.", "그녀는 반드시 이기겠다고 다짐했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:attempt"], ko: "그는 운전면허 시험에 한 번에 붙었다.",
        words: ["He", "passed", "his", "driving", "test", "on", "his", "first", "attempt"], answers: ["He passed his driving test on his first attempt"],
        feedback: fb("on the first attempt = 첫 시도에.", "on his first attempt", "attempt = try (격식).", "I passed on my second attempt.", "두 번째 시도에 붙었다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:give-up", "vocab:succeed"], source: "포기하지 않으면 성공할 거야.",
        answers: ["If you don't give up, you'll succeed", "If you don't give up you'll succeed", "If you don't give up, you will succeed", "You'll succeed if you don't give up", "You will succeed if you don't give up", "If you never give up, you'll succeed"],
        feedback: fb("1차 조건문 + give up / succeed.", "If you don't give up, you'll succeed.", "if절은 현재시제.", "If you keep trying, you'll get there.", "계속 노력하면 해낼 거야."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Verb + -ing", titleKo: "동사 + 동명사",
    objective: "enjoy, finish, avoid, mind, keep, suggest 뒤와 전치사 뒤에 -ing를 쓰고, 동명사를 주어로 씁니다.",
    grammarTopicId: "verb-gerund",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:verb-gerund"], sentence: "I really enjoy ___ (watch) Korean dramas with English subtitles.",
        answers: ["watching"], traps: { "to watch": "enjoy 뒤에는 -ing.", watch: "enjoy 뒤에는 -ing." },
        feedback: fb("enjoy + -ing.", "I enjoy watching …", "enjoy to ✗.", "She enjoys cooking.", "그녀는 요리를 즐긴다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:verb-gerund"], prompt: "I'm interested in ___ a new language.",
        options: [
          { text: "learn", why: "전치사 in 뒤에는 -ing." },
          { text: "to learn", why: "전치사 뒤에 to부정사 ✗." },
          { text: "learning", why: "정답." },
        ],
        answer: 2,
        feedback: fb("전치사 + -ing.", "interested in learning", "good at, tired of, thank you for도 같음.", "Thank you for helping me.", "도와줘서 고마워."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:verb-gerund"], sentence: "He suggested to meet at the library.",
        answers: ["He suggested meeting at the library", "He suggested that we meet at the library", "He suggested that we should meet at the library"],
        feedback: fb("suggest + -ing (또는 that절).", "He suggested meeting …", "suggest to ✗.", "I suggest taking the subway.", "지하철 타는 걸 추천해."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:verb-gerund"], sentence: "Do you mind to wait a few minutes?",
        answers: ["Do you mind waiting a few minutes", "Would you mind waiting a few minutes"],
        feedback: fb("mind + -ing.", "Do you mind waiting …?", "'No, not at all.' = 괜찮아요.", "I don't mind walking.", "걷는 거 괜찮아."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:verb-gerund"], instruction: "Rewrite with a gerund as the subject.", source: "To learn grammar is useful.",
        answers: ["Learning grammar is useful"],
        feedback: fb("동명사 주어가 더 자연스럽습니다.", "Learning grammar is useful.", "동명사 주어 = 단수 동사.", "Reading helps you relax.", "독서는 긴장을 풀어준다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:verb-gerund"], ko: "나는 새 단어를 자꾸 잊어버린다.",
        words: ["I", "keep", "forgetting", "new", "words"], answers: ["I keep forgetting new words"],
        feedback: fb("keep + -ing = 계속, 자꾸.", "I keep forgetting …", "반복되는 짜증스러운 일에 자주 씀.", "My phone keeps freezing.", "폰이 자꾸 멈춘다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:verb-gerund"], source: "자기 전에 휴대폰 사용을 피하도록 해.",
        answers: ["Try to avoid using your phone before bed", "Try to avoid using your phone before going to bed", "Try to avoid using your phone before you go to bed", "Try to avoid using your phone before sleeping", "Avoid using your phone before bed", "Try to avoid using your phone before bedtime"],
        feedback: fb("avoid + -ing, before + -ing.", "avoid using your phone before bed", "전치사 before 뒤도 -ing.", "Avoid eating late at night.", "밤늦게 먹는 걸 피해."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: weak to", titleKo: "발음: to 약형 [터]",
    objective: "want to, need to, decided to의 to를 [터]처럼 약하게 붙여 말하고, 문장 끝의 강형 to와 -ing의 /ŋ/을 구별합니다.",
    pronunciationId: "to-weak",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:to-weak"], prompt: "How is 'to' usually pronounced in 'I need to go'?",
        options: [
          { text: "/tuː/ [투-] with round lips", why: "문장 중간의 to는 약하게 말합니다." },
          { text: "/tə/ [터]", why: "정답. 자음 앞의 약형." },
          { text: "It's silent.", why: "약하지만 소리는 납니다." },
        ],
        answer: 1,
        feedback: fb("자음 앞 to = /tə/.", "i NEED tə GO", "need to → [니터].", "I have to leave.", "가야 해."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:to-weak"], prompt: "In which sentence is 'to' STRONG /tuː/?",
        options: [
          { text: "I want to learn.", why: "learn 앞이라 약형." },
          { text: "Yes, I'd love to.", why: "정답. 문장 끝, 뒤에 동사가 없으면 강형." },
          { text: "I decided to stay.", why: "stay 앞이라 약형." },
        ],
        answer: 1,
        feedback: fb("문장 끝 to = 강형 /tuː/.", "I'd LOVE TOO", "생략된 동사를 대신하므로 강하게.", "I don't want to.", "하기 싫어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:to-weak", "listening"],
        audio: "I've decided to learn Spanish.",
        answers: ["I've decided to learn Spanish.", "I've decided to learn Spanish", "I have decided to learn Spanish"],
        feedback: fb("decided to → [디사이디터]: to가 묻혀서 들립니다.", "i've deCIDed tə LEARN SPANish", "to를 빠뜨리지 마세요.", "She's decided to move.", "그녀는 이사하기로 했다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:to-weak", "listening"],
        audio: "I stopped to buy coffee.", options: ["I stopped to buy coffee.", "I stopped buying coffee."], answers: ["I stopped to buy coffee."],
        feedback: fb("약한 [터] + buy vs -ing의 /ŋ/.", "i STOPT tə BUY COFfee", "의미가 완전히 다릅니다.", "We stopped to rest.", "쉬려고 멈췄다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:to-weak", "speaking"],
        target: "I want to improve my English this year.",
        feedback: fb("want to → [원터], improve에 강세.", "i WAN-tə imPROVE my ENGlish this YEAR", "to는 [투]가 아니라 [터].", "I want to travel more.", "여행을 더 하고 싶다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:to-weak", "speaking"],
        target: "I managed to finish, but I forgot to save it.",
        feedback: fb("managed to [매니지터], forgot to [퍼가터].", "i MANaged tə FINish, but i forGOT tə SAVE it", "두 to 모두 약하게.", "I forgot to call her.", "그녀에게 전화하는 걸 잊었다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Talk about your ambitions", titleKo: "말하기: 나의 꿈",
    objective: "want to, hope to, would like to, be determined to와 enjoy -ing, give up -ing로 나의 꿈과 목표, 노력을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:ambition"],
        target: "My ambition is to work abroad for a few years.",
        feedback: fb("My ambition is to + 동사원형.", "my amBItion is tə WORK aBROAD", "is to의 to도 약하게.", "My dream is to visit Iceland.", "내 꿈은 아이슬란드에 가는 것이다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:verb-infinitive"],
        target: "What do you hope to do in the next five years?", promptKo: "앞으로 5년 안에 하고 싶은 일을 hope to / want to / would like to / plan to로 말하세요.",
        requirements: [
          { pattern: "\\b(hope|want|would like|'d like|plan|am planning|'m planning|intend) to \\w+", label: "hope / want / plan to + 동사원형" },
        ],
        feedback: fb("미래의 목표 = 동사 + to.", "I hope to get a job at a game company.", "would like to가 더 정중합니다.", "I'd like to learn to surf.", "서핑을 배우고 싶다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:verb-gerund"],
        target: "What do you enjoy doing in your free time, and what would you like to try?", promptKo: "enjoy + -ing로 즐기는 것, would like to로 해 보고 싶은 것을 말하세요.",
        requirements: [
          { pattern: "\\benjoy \\w+ing\\b", label: "enjoy + -ing" },
          { pattern: "\\b(would like|'d like|want|hope) to \\w+", label: "would like / want to" },
        ],
        feedback: fb("enjoy doing / would like to do.", "I enjoy cooking, and I'd like to try baking bread.", "enjoy to ✗.", "I enjoy hiking.", "나는 등산을 즐긴다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:determined"],
        target: "What's one thing you're determined to do this year?", promptKo: "I'm determined to …로 올해 꼭 하고 싶은 일과 이유(because)를 말하세요.",
        requirements: [
          { pattern: "\\bdetermined to \\w+", label: "determined to + 동사원형" },
          { pattern: "\\b(because|so|as)\\b", label: "이유 (because / so)" },
        ],
        feedback: fb("be determined to + 동사원형.", "I'm determined to run a half marathon because I want to get fit.", "이유를 덧붙이면 더 설득력 있습니다.", "I'm determined to save money.", "꼭 돈을 모을 거야."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:give-up"],
        target: "Have you ever given up something? What happened?", promptKo: "give up + -ing(또는 명사)로 포기했던 일과 그 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(gave|give|given) up\\b", label: "give up" },
        ],
        feedback: fb("give up + -ing / 명사.", "I gave up playing the piano because I didn't have time.", "give up to ✗.", "He gave up eating meat.", "그는 고기를 끊었다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Learning and study", titleKo: "학습 어휘",
    objective: "공부와 학습 과정을 말하는 단어(fluent, memorize, revise, motivation, progress, concentrate)를 익힙니다.",
    vocabIds: ["fluent", "memorize", "revise", "motivation", "progress", "concentrate"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:fluent"], prompt: "She lived in Japan for ten years, so she's ___ in Japanese.",
        options: [
          { text: "fluent", why: "정답. be fluent in + 언어." },
          { text: "fluently", why: "be동사 뒤에는 형용사." },
          { text: "fluency", why: "fluency는 명사 '유창함'입니다. she's 뒤에서 상태를 말하려면 형용사 fluent가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("be fluent in + 언어.", "she's fluent in Japanese", "speak fluently = 유창하게 말하다.", "He speaks English fluently.", "그는 영어를 유창하게 한다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:concentrate"], sentence: "Turn off the music. I can't concentrate ___ my homework.",
        answers: ["on"], traps: { to: "concentrate on.", in: "concentrate on." },
        feedback: fb("concentrate on + 명사/-ing.", "concentrate on my homework", "focus on과 같은 전치사.", "Concentrate on the road!", "운전에 집중해!"),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:progress"], sentence: "Your speaking has improved a lot. You've made great ___.",
        answers: ["progress"], traps: { progresses: "progress는 셀 수 없는 명사.", improvement: "make improvements는 가능하지만 make great progress가 자연스러운 짝입니다." },
        feedback: fb("make progress = 발전하다.", "You've made great progress.", "a progress ✗.", "We're making progress.", "진전이 있다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:motivation"], sentence: "I lost my motivate after two weeks.",
        answers: ["I lost my motivation after two weeks", "I lost motivation after two weeks", "I lost my motivation after 2 weeks"],
        feedback: fb("my 뒤에는 명사 motivation.", "lost my motivation", "motivate = 동기를 부여하다(동사).", "Music motivates me.", "음악은 내게 동기를 준다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:memorize", "vocab:revise"], prompt: "Which is the best advice before an exam?",
        options: [
          { text: "Revise your notes every day.", why: "정답. revise = 복습하다." },
          { text: "Memorize your friends.", why: "사람을 외우지 않습니다." },
          { text: "Concentrate your phone.", why: "concentrate on이 필요하고 의미도 맞지 않습니다." },
        ],
        answer: 0,
        feedback: fb("revise = 시험 대비 복습(영국식).", "Revise your notes every day.", "미국식은 review.", "I'm revising for my test.", "시험 공부하는 중이야."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:memorize"], ko: "나는 매일 새 단어 열 개를 외운다.",
        words: ["I", "memorize", "ten", "new", "words", "every", "day"], answers: ["I memorize ten new words every day"],
        feedback: fb("memorize = 암기하다.", "memorize ten new words", "learn by heart = 통째로 외우다.", "She memorized the whole speech.", "그녀는 연설문을 통째로 외웠다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:fluent"], source: "나는 영어를 유창하게 하고 싶다.",
        answers: ["I want to speak English fluently", "I want to be fluent in English", "I want to become fluent in English", "I'd like to be fluent in English", "I would like to be fluent in English", "I'd like to speak English fluently", "I want to speak fluent English"],
        feedback: fb("be fluent in / speak … fluently.", "I want to be fluent in English.", "형용사 vs 부사 위치.", "She wants to speak French fluently.", "그녀는 프랑스어를 유창하게 하고 싶어 한다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Verb + to-infinitive", titleKo: "동사 + to부정사",
    objective: "want, decide, hope, plan, manage, afford 뒤에 to부정사를 쓰고, 목적의 to와 동사 + 목적어 + to 구조를 익힙니다.",
    grammarTopicId: "verb-infinitive",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:verb-infinitive"], sentence: "I've decided ___ (learn) Chinese next year.",
        answers: ["to learn"], traps: { learning: "decide 뒤에는 to부정사.", learn: "to가 필요합니다." },
        feedback: fb("decide + to.", "I've decided to learn …", "결심 = 앞으로 할 일.", "She decided to stay.", "그녀는 머물기로 했다."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:verb-infinitive", "grammar:verb-gerund"], prompt: "Which sentence is correct?",
        options: [
          { text: "I hope seeing you soon.", why: "hope 뒤에는 to." },
          { text: "I hope to see you soon.", why: "정답." },
          { text: "I enjoy to see you.", why: "enjoy 뒤에는 -ing." },
        ],
        answer: 1,
        feedback: fb("hope + to / enjoy + -ing.", "I hope to see you soon.", "동사마다 짝이 정해져 있습니다.", "I'm planning to visit.", "방문할 계획이야."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:verb-infinitive"], sentence: "I went to the library for study.",
        answers: ["I went to the library to study", "I went to the library in order to study"],
        feedback: fb("목적 = to + 동사원형.", "I went to the library to study.", "for + 명사만: for a book.", "I called to say sorry.", "미안하다고 말하려고 전화했어."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:verb-infinitive"], sentence: "My teacher wants that I read more books.",
        answers: ["My teacher wants me to read more books", "My teacher wants me to read more"],
        feedback: fb("want + 목적어 + to.", "wants me to read …", "that절 ✗.", "I want you to be happy.", "네가 행복했으면 좋겠어."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:verb-infinitive"], instruction: "Rewrite with 'managed to'.", source: "It was difficult, but I finished the project on time.",
        answers: ["I managed to finish the project on time"],
        feedback: fb("manage to = 어렵게 해내다.", "I managed to finish …", "succeed in -ing와 같은 뜻.", "We managed to catch the last bus.", "간신히 막차를 탔다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:verb-infinitive"], ko: "나는 차를 살 여유가 없다.",
        words: ["I", "can't", "afford", "to", "buy", "a", "car"], answers: ["I can't afford to buy a car"],
        feedback: fb("afford + to = ~할 (돈·시간) 여유가 있다.", "can't afford to buy", "주로 can / can't와 함께.", "We can't afford to wait.", "기다릴 여유가 없다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:verb-infinitive"], source: "그녀는 늦지 않겠다고 약속했다.",
        answers: ["She promised not to be late", "She promised that she wouldn't be late", "She promised she wouldn't be late", "She promised that she would not be late"],
        feedback: fb("부정 = not to + 동사원형.", "She promised not to be late.", "to not보다 not to가 표준.", "I decided not to go.", "나는 가지 않기로 했다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: learning a language as an adult", titleKo: "읽기: 성인의 언어 학습",
    objective: "성인이 외국어를 배운 경험담을 읽고 동명사와 to부정사로 표현된 노력, 실패, 조언을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:verb-gerund"], passage: ADULT, question: "What advantage do adults have, according to the text?",
        options: [
          { text: "They are good at copying sounds.", why: "그것은 아이들의 장점입니다." },
          { text: "They know how to learn.", why: "정답: 'adults have one big advantage: they know how to learn.'" },
          { text: "They have more free time.", why: "시간이 많다는 말은 없습니다. 콜론(:) 뒤의 they know how to learn이 장점입니다." },
        ],
        answer: 1,
        feedback: fb("good at + -ing (copying), know how to + 동사원형.", "they know how to learn", "how to = ~하는 방법.", "Do you know how to swim?", "수영할 줄 알아?"),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:verb-gerund"], passage: ADULT, question: "What didn't work for Min-jun at first?",
        options: [
          { text: "Memorizing long word lists", why: "정답: 'I tried memorizing long word lists, but I always forgot them.'" },
          { text: "Watching series with subtitles", why: "그 방법은 효과가 있었습니다." },
          { text: "Talking to friends in Madrid", why: "나중에 이룬 결과입니다." },
        ],
        answer: 0,
        feedback: fb("try + -ing = 시험 삼아 해 보다.", "I tried memorizing long word lists", "효과가 없던 방법.", "I tried using flashcards.", "단어 카드를 써 봤다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:verbs-change-meaning"], passage: ADULT, question: "What does 'I stopped worrying about mistakes' mean?",
        options: [
          { text: "He paused so he could worry.", why: "그것은 stopped to worry입니다." },
          { text: "He didn't worry about mistakes any more.", why: "정답. stop + -ing = 그만두다." },
          { text: "He made more mistakes.", why: "실수가 늘었다는 뜻이 아닙니다. stop + -ing는 하던 것을 그만두었다는 말입니다." },
        ],
        answer: 1,
        feedback: fb("stop + -ing = 하던 것을 그만두다.", "I stopped worrying", "stop to + 동사 = ~하려고 멈추다.", "Stop worrying!", "걱정 그만해!"),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:progress"], passage: ADULT, question: "Who usually makes faster progress?",
        options: [
          { text: "Adults who study for hours once a week", why: "전문가들은 매일 조금씩을 권합니다." },
          { text: "Adults who have a clear goal", why: "정답: 'Adults who have a clear goal … usually make faster progress.'" },
          { text: "Children under twenty", why: "본문 내용과 다릅니다." },
        ],
        answer: 1,
        feedback: fb("make progress = 발전하다.", "make faster progress", "who = 관계대명사.", "Students who practise daily improve faster.", "매일 연습하는 학생이 더 빨리 늘어."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:verb-infinitive"], passage: ADULT, question: "What has Min-jun managed to do?",
        options: [
          { text: "Become perfect at Spanish", why: "'I'm not perfect'라고 했습니다." },
          { text: "Make friends in Madrid", why: "정답: 'I've managed to make friends in Madrid.'" },
          { text: "Get a job in Spain", why: "취업은 어른들의 목표를 설명하는 예입니다. managed to 뒤의 make friends in Madrid가 해낸 일입니다." },
        ],
        answer: 1,
        feedback: fb("manage to = 해내다.", "I've managed to make friends", "어렵게 이룬 일에 씁니다.", "I managed to order in Spanish!", "스페인어로 주문하는 데 성공했어!"),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:verb-gerund"], source: "They recommend practising a little every day.",
        answers: ["그들은 매일 조금씩 연습하는 것을 추천한다", "그들은 매일 조금씩 연습하라고 권한다", "그들은 매일 조금씩 연습할 것을 권장한다", "그들은 매일 조금씩 연습하는 것을 권한다", "그들은 매일 조금씩 연습하기를 추천한다", "전문가들은 매일 조금씩 연습하는 것을 추천한다", "그들은 매일 조금씩 연습하라고 추천한다"],
        feedback: fb("recommend + -ing = ~하는 것을 추천하다.", "recommend practising", "recommend to ✗.", "I recommend reading this book.", "이 책 읽는 거 추천해."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: study tips", titleKo: "듣기: 공부 요령",
    objective: "선생님의 공부 요령 강의를 듣고 동명사·to부정사로 전달되는 조언(try -ing, avoid -ing, remember to)을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:verb-gerund"],
        audio: "First of all, avoid studying for hours without a break.",
        answers: ["First of all, avoid studying for hours without a break", "First of all avoid studying for hours without a break"],
        feedback: fb("avoid + -ing, without + 명사.", "avoid studying … without a break", "for hours = 몇 시간씩.", "Avoid working without breaks.", "쉬지 않고 일하는 걸 피해."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:verbs-change-meaning"],
        audio: "If you can't remember new words, try writing them in sentences.", options: ["Put new words into sentences.", "Try hard to remember every word.", "Stop writing new words."], answers: ["Put new words into sentences."],
        feedback: fb("try + -ing = 해결책으로 한번 해 보다.", "try writing them in sentences", "조언에서 자주 씁니다.", "Try using a different app.", "다른 앱을 한번 써 봐."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:concentrate"],
        audio: "Put your phone in another room. It's much easier to concentrate.", options: ["The phone makes it hard to focus.", "You should call a friend.", "Phones help you study."], answers: ["The phone makes it hard to focus."],
        feedback: fb("easier to concentrate = 집중하기 더 쉽다.", "It's much easier to concentrate.", "형용사 + to부정사.", "It's hard to concentrate here.", "여기선 집중하기 힘들어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:verbs-change-meaning"],
        audio: "And remember to revise what you learned the day before.",
        answers: ["And remember to revise what you learned the day before", "And remember to revise what you learnt the day before", "Remember to revise what you learned the day before"],
        feedback: fb("remember to = 잊지 말고 ~하다.", "remember to revise", "앞으로 할 일.", "Remember to bring your ID.", "신분증 가져오는 거 잊지 마."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:motivation"],
        audio: "If you lose motivation, think about why you started learning in the first place.", options: ["Remember your original reason for learning.", "Start a new language.", "Stop learning for a while."], answers: ["Remember your original reason for learning."],
        feedback: fb("in the first place = 애초에.", "why you started learning", "start + -ing / to 둘 다 가능.", "Why did you start learning English?", "왜 영어를 배우기 시작했어?"),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:verb-gerund", "grammar:verbs-change-meaning"],
        target: "Now give a friend two study tips of your own.", promptKo: "try + -ing, avoid + -ing, remember to 중 두 가지 이상을 써서 친구에게 공부 요령을 말하세요.",
        requirements: [
          { pattern: "\\b(try \\w+ing|avoid \\w+ing|remember to \\w+|don't forget to \\w+)", label: "try -ing / avoid -ing / remember to" },
          { pattern: "\\b(try \\w+ing|avoid \\w+ing|remember to \\w+|don't forget to \\w+)[\\s\\S]*\\b(try \\w+ing|avoid \\w+ing|remember to \\w+|don't forget to \\w+)", label: "조언 두 가지 이상" },
        ],
        feedback: fb("try -ing / avoid -ing / remember to.", "Try watching dramas with English subtitles, and avoid studying late at night.", "조언은 명령문으로 간결하게.", "Remember to take breaks.", "쉬는 거 잊지 마."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: a study plan", titleKo: "쓰기: 학습 계획",
    objective: "목표(want to / hope to), 방법(-ing), 피할 것(avoid -ing), 다짐(determined to)으로 구성된 개인 학습 계획을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:verb-infinitive"], prompt: "Which sentence is the best GOAL statement for a study plan?",
        options: [
          { text: "English is a language.", why: "목표가 아니라 사실입니다." },
          { text: "My goal is to pass the B1 exam by June.", why: "정답. 구체적인 목표 + to부정사 + 기한." },
          { text: "I enjoy to study.", why: "enjoy 뒤에는 -ing이고 목표도 아닙니다." },
        ],
        answer: 1,
        feedback: fb("목표 = My goal is to + 동사원형 + 기한.", "My goal is to pass … by June.", "구체적일수록 좋습니다.", "I aim to read one book a month.", "한 달에 한 권 읽는 것이 목표다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:verb-gerund"], sentence: "I will avoid to use translation apps.",
        answers: ["I will avoid using translation apps", "I'll avoid using translation apps"],
        feedback: fb("avoid + -ing.", "I will avoid using …", "avoid to ✗.", "I'll avoid eating junk food.", "정크푸드를 피할 거야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:verb-gerund", "grammar:verb-infinitive"],
        prompt: "Write your study plan for the next three months (7–9 sentences).",
        promptKo: "앞으로 3개월 학습 계획을 7~9문장으로 쓰세요. 목표(want to / hope to / my goal is to), 방법 두 가지 이상(-ing 포함), avoid + -ing 한 번, I'm determined to로 마무리하세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\b(want|hope|plan|would like|'d like|goal is|aim) to \\w+", label: "목표 (want / hope / plan to)" },
          { pattern: "\\b(enjoy|practise|practice|keep|start|try|finish) \\w+ing\\b", label: "동사 + -ing (방법)" },
          { pattern: "\\bavoid \\w+ing\\b", label: "avoid + -ing" },
          { pattern: "\\bdetermined to \\w+", label: "determined to" },
        ],
        sample: "My goal is to pass the B1 speaking test by the end of June. I want to feel more confident when I talk to foreign colleagues. First, I'm going to practise speaking for fifteen minutes every morning with a language app. I'll also keep writing a short diary in English before bed. On weekends, I plan to watch one episode of a British drama with English subtitles. I will try shadowing the actors to improve my pronunciation. I'm going to avoid using translation apps for every word, because I want to guess meanings from context. It won't be easy, but I'm determined to reach my goal.",
        feedback: fb("목표 → 방법(-ing) → 피할 것(avoid -ing) → 다짐(determined to).", "My goal is to … I'll keep -ing … I'll avoid -ing … I'm determined to …", "동사마다 -ing / to 짝을 확인하세요.", "I'm determined to keep going.", "꼭 계속할 거야."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "stop, remember, try: two meanings", titleKo: "의미가 바뀌는 동사",
    objective: "stop, remember, forget, try 뒤에 -ing와 to가 올 때 달라지는 의미(과거의 일 vs 앞으로 할 일)를 구별해 씁니다.",
    grammarTopicId: "verbs-change-meaning",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:verbs-change-meaning"], prompt: "My dad smoked for 20 years, but he ___ last year.",
        options: [
          { text: "stopped to smoke", why: "그것은 '피우려고 멈췄다'입니다." },
          { text: "stopped smoking", why: "정답. 끊었다." },
          { text: "stopped smoke", why: "stop 뒤에 동사원형만 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("stop + -ing = 그만두다.", "he stopped smoking", "stop to = ~하려고 멈추다.", "I stopped drinking cola.", "콜라를 끊었다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:verbs-change-meaning"], sentence: "Don't forget ___ (lock) the door when you leave.",
        answers: ["to lock"], traps: { locking: "앞으로 할 일은 forget to.", lock: "to가 필요합니다." },
        feedback: fb("forget to = (해야 할 일을) 잊다.", "Don't forget to lock …", "미래의 일.", "I forgot to buy milk.", "우유 사는 걸 잊었다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:verbs-change-meaning"], sentence: "I remember to visit this beach when I was five.",
        answers: ["I remember visiting this beach when I was five", "I remember visiting this beach when I was 5"],
        feedback: fb("과거의 기억 = remember + -ing.", "I remember visiting …", "remember to = 잊지 않고 하다.", "I remember seeing that film.", "그 영화 본 게 기억나."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:verbs-change-meaning"], prompt: "Your friend can't sleep. What's the best advice?",
        options: [
          { text: "Try reading a book before bed.", why: "정답. try + -ing = 해결책으로 한번 해 봐." },
          { text: "Try to read a book before bed.", why: "틀리진 않지만 '어렵지만 애써 봐'라는 뜻이 되어 조언으로는 덜 자연스럽습니다." },
          { text: "Stop to read before bed.", why: "'읽으려고 멈춰'라는 뜻이 됩니다." },
        ],
        answer: 0,
        feedback: fb("해결책 제안 = try + -ing.", "Try reading a book.", "try to = 노력하다.", "Try drinking warm milk.", "따뜻한 우유를 마셔 봐."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:verbs-change-meaning"], instruction: "Rewrite with 'stopped to'.", source: "We were driving, and we stopped because we wanted to take a photo.",
        answers: ["We stopped to take a photo", "We stopped to take a picture"],
        feedback: fb("stop + to = ~하려고 멈추다 (목적).", "We stopped to take a photo.", "because we wanted to → to.", "He stopped to tie his shoes.", "그는 신발 끈을 묶으려고 멈췄다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:verbs-change-meaning"], ko: "처음 바다를 본 것을 절대 잊지 못할 거야.",
        words: ["I'll", "never", "forget", "seeing", "the", "sea", "for", "the", "first", "time"], answers: ["I'll never forget seeing the sea for the first time"],
        feedback: fb("forget + -ing = (과거의 일을) 잊다.", "never forget seeing …", "주로 never forget과 함께.", "I'll never forget meeting you.", "너를 만난 걸 절대 못 잊을 거야."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:verbs-change-meaning"], source: "창문을 열려고 했는데 열리지 않았다.",
        answers: ["I tried to open the window, but it didn't open", "I tried to open the window but it didn't open", "I tried to open the window, but it was stuck", "I tried to open the window but it was stuck", "I tried to open the window, but it wouldn't open", "I tried to open the window but it wouldn't open"],
        feedback: fb("애썼지만 실패 = try to.", "I tried to open the window, but it was stuck.", "try opening = 시험 삼아 열어 보다.", "I tried to call him, but he didn't answer.", "그에게 전화하려 했는데 받지 않았다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 7 exam", titleKo: "7단원 시험",
    objective: "B1 7단원의 목표·학습 어휘, 동사 + -ing, 동사 + to부정사, 의미가 바뀌는 동사, to 약형 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:verb-gerund"], sentence: "Have you finished ___ (write) your essay?",
        answers: ["writing"], traps: { "to write": "finish 뒤에는 -ing.", writting: "철자: writing (t 하나)." },
        feedback: fb("finish + -ing.", "finished writing", "write → writing.", "I finished reading it.", "다 읽었어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:verb-infinitive"], prompt: "We can't ___ to stay in an expensive hotel.",
        options: [
          { text: "afford", why: "정답. can't afford to = ~할 여유가 없다." },
          { text: "avoid", why: "avoid 뒤에는 -ing이고 의미도 맞지 않습니다." },
          { text: "enjoy", why: "enjoy 뒤에는 -ing." },
        ],
        answer: 0,
        feedback: fb("afford + to.", "can't afford to stay", "돈·시간의 여유.", "I can't afford to miss work.", "일을 빠질 여유가 없다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:verbs-change-meaning"], sentence: "Remember calling your grandma on her birthday tomorrow.",
        answers: ["Remember to call your grandma on her birthday tomorrow", "Don't forget to call your grandma on her birthday tomorrow"],
        feedback: fb("앞으로 할 일 = remember to.", "Remember to call …", "tomorrow가 단서.", "Remember to drink water.", "물 마시는 거 잊지 마."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:effort"], sentence: "She put a lot of ___ into her presentation.",
        answers: ["effort", "work", "time"], traps: { afford: "afford는 동사입니다.", efforts: "put a lot of effort가 자연스럽습니다 (셀 수 없는 쓰임)." },
        feedback: fb("put effort into … = ~에 노력을 쏟다.", "put a lot of effort into", "make an effort도 기억.", "He put a lot of effort into the project.", "그는 그 프로젝트에 많은 노력을 쏟았다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:progress"], prompt: "Which sentence is correct?",
        options: [
          { text: "You've made a big progress.", why: "progress는 셀 수 없어 a를 쓰지 않습니다." },
          { text: "You've made great progress.", why: "정답." },
          { text: "You've done many progresses.", why: "복수형이 없고 make와 짝입니다." },
        ],
        answer: 1,
        feedback: fb("make progress (셀 수 없음).", "made great progress", "a progress ✗.", "I'm making progress.", "나아지고 있어."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:verb-gerund"], instruction: "Rewrite with 'good at'.", source: "She can remember names very well.",
        answers: ["She is good at remembering names", "She's good at remembering names", "She is very good at remembering names", "She's very good at remembering names"],
        feedback: fb("good at + -ing.", "She's good at remembering names.", "전치사 뒤 -ing.", "He's good at drawing.", "그는 그림을 잘 그린다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:to-weak"],
        audio: "I forgot to bring it.", options: ["I forgot to bring it.", "I forgot bringing it."], answers: ["I forgot to bring it."],
        feedback: fb("약한 [터] 다음 bring을 들으세요.", "i forGOT tə BRING it", "forgot to = 가져오는 걸 잊었다.", "I forgot to tell you.", "말하는 걸 잊었어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ADULT, question: "According to experts, what is more important than age?",
        options: [
          { text: "Motivation", why: "정답: 'motivation is more important than age.'" },
          { text: "Grammar books", why: "문법책은 나오지 않습니다. motivation is more important than age라고 했습니다." },
          { text: "Living abroad", why: "해외 생활은 비교 대상이 아닙니다. more important than age의 주어 motivation이 답입니다." },
        ],
        answer: 0,
        feedback: fb("motivation = 동기.", "motivation is more important than age", "비교급 more … than.", "Practice is more important than talent.", "재능보다 연습이 중요하다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:to-weak", "speaking"],
        target: "I've decided to stop worrying and start speaking.",
        feedback: fb("decided to [디사이디터], -ing의 /ŋ/.", "i've deCIDed tə STOP WORrying and START SPEAKing", "stop + -ing = 그만두다.", "I've decided to start running.", "달리기를 시작하기로 했다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:verb-infinitive", "vocab:ambition"], source: "내 꿈은 언젠가 내 회사를 차리는 것이다.",
        answers: ["My ambition is to start my own company one day", "My dream is to start my own company one day", "My ambition is to start my own business one day", "My dream is to start my own business one day", "My ambition is to open my own company one day", "My ambition is to start my own company someday", "My dream is to start my own company someday", "My dream is to have my own company one day"],
        feedback: fb("My ambition is to + 동사원형.", "My ambition is to start my own company one day.", "one day = 언젠가 (미래).", "My dream is to live by the sea.", "내 꿈은 바닷가에 사는 것이다."),
      },
    ],
  },
];
