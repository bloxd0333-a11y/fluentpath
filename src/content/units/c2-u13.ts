import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u13";

const PROVERBS =
  "Same wisdom, different pictures: proverbs across cultures\nEvery language has proverbs: short, memorable sayings that pass on practical wisdom from one generation to the next. The study of proverbs even has its own name, paremiology. One of the most striking discoveries of people who compare proverbs is how often different cultures arrive at the same idea using completely different images.\nTake the danger of having too many people in charge. English speakers say 'Too many cooks spoil the broth', picturing a kitchen. Korean speakers say '사공이 많으면 배가 산으로 간다', which means that if there are too many boatmen, the boat ends up on a mountain. The message is the same; only the picture changes.\nSimilarly, the English expression 'Speak of the devil' is used when someone appears just as you are talking about them. The Korean equivalent, '호랑이도 제 말 하면 온다', replaces the devil with a tiger. And where Korean says that even monkeys fall from trees, to remind us that experts make mistakes too, English might say 'Nobody's perfect' or, more poetically, 'Even Homer nods', a reference to the ancient Greek poet.\nSome proverbs, however, do not travel well. Their images depend on local farming, weather, food or religion, and a direct translation can sound strange or even meaningless. A learner who translates a Korean proverb word for word into English may be met with polite confusion.\nFor this reason, experienced translators look for a functional equivalent: a proverb that does the same job in the other language, even if the words are different. When no equivalent exists, they explain the meaning instead. Either way, comparing proverbs offers a small window into what different cultures notice, value and laugh at.";

export const c2u13: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Common English proverbs", titleKo: "영어 속담",
      objective: "자주 쓰이는 영어 속담(The early bird catches the worm, Actions speak louder than words, Too many cooks spoil the broth, Every cloud has a silver lining, Rome wasn't built in a day, Better late than never)의 의미와 쓰임을 익힙니다.",
      vocabIds: ["early-bird", "actions-speak-louder", "too-many-cooks", "every-cloud", "rome-wasnt-built", "better-late-than-never"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:too-many-cooks"], prompt: "Ten people tried to plan the party together, and it was a disaster. Which proverb fits?",
          options: [
            { text: "Too many cooks spoil the broth.", why: "정답. 사공이 많으면 배가 산으로 간다." },
            { text: "The early bird catches the worm.", why: "부지런함에 관한 속담입니다." },
            { text: "Better late than never.", why: "늦더라도 하는 것이 낫다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("too many cooks = 관여자가 많으면 망친다.", "Too many cooks spoil the broth.", "흔히 'too many cooks'로 줄여 말함.", "too many cooks", "사공이 너무 많다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:every-cloud"], sentence: "I lost my job, but I found a better one. Every cloud has a silver ___.",
          answers: ["lining"], traps: { line: "정형 표현은 silver lining.", side: "a silver lining = 구름의 은빛 가장자리." },
          feedback: fb("나쁜 일에도 좋은 면이 있다.", "Every cloud has a silver lining.", "a silver lining만 따로도 씀.", "a silver lining", "희망의 빛"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:rome-wasnt-built"], prompt: "'Rome wasn't built in a day' is usually said to someone who…",
          options: [
            { text: "is impatient because progress is slow", why: "정답. 큰일은 시간이 걸린다." },
            { text: "is planning a trip to Italy", why: "로마 여행 이야기가 아닙니다. 큰일은 하루아침에 되지 않는다며 조급한 사람을 달래는 말입니다." },
            { text: "has finished a task very quickly", why: "빨리 끝낸 사람이 아니라 더디다고 조급해하는 사람에게 하는 말입니다." },
          ],
          answer: 0,
          feedback: fb("인내를 권하는 속담.", "Be patient; Rome wasn't built in a day.", "천 리 길도 한 걸음부터와 비슷.", "Rome wasn't built in a day", "로마는 하루아침에 이루어지지 않았다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:actions-speak-louder"], sentence: "Actions speak loud than words.",
          answers: ["Actions speak louder than words"],
          feedback: fb("비교급 louder.", "Actions speak louder than words.", "고정 형태.", "speak louder than words", "말보다 행동"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:early-bird"], sentence: "I always arrive at the sales at 7 a.m. The early bird catches the ___!",
          answers: ["worm"], traps: { bird: "The early bird catches the worm.", fish: "정형 속담은 worm(벌레)." },
          feedback: fb("부지런한 사람이 기회를 잡는다.", "The early bird catches the worm.", "an early bird = 아침형 인간.", "early bird", "일찍 일어나는 사람"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:better-late-than-never"], ko: "드디어 운전면허를 땄어. 늦더라도 안 하는 것보단 낫지!",
          words: ["I've", "finally", "passed", "my", "driving", "test.", "Better", "late", "than", "never!"], answers: ["I've finally passed my driving test. Better late than never!"],
          feedback: fb("better late than never.", "Better late than never!", "생략 구조 속담.", "better late than never", "늦어도 안 하는 것보다 낫다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:actions-speak-louder"], source: "그는 약속만 하고 아무것도 안 해. 말보다 행동이 중요하잖아.",
          answers: ["He only makes promises and does nothing. Actions speak louder than words", "He just makes promises and never does anything. Actions speak louder than words", "He keeps making promises but does nothing. Actions speak louder than words", "He only makes promises but does nothing. Actions speak louder than words", "All he does is make promises. Actions speak louder than words"],
          feedback: fb("상황 + 속담.", "He only makes promises and does nothing. Actions speak louder than words.", "속담으로 결론.", "make promises", "약속하다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Fixed and semi-fixed expressions", titleKo: "고정 표현과 반고정 표현",
      objective: "형태를 바꿀 수 없는 고정 표현(by and large, all of a sudden, as a matter of fact)과 일부를 바꿔 쓸 수 있는 반고정 표현(It's not the end of the world, It's high time …, the last thing I need)을 구별하고 정확한 형태로 사용합니다.",
      grammarTopicId: "fixed-expression-patterns",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:fixed-expression-patterns"], prompt: "Which is the correct fixed expression?",
          options: [
            { text: "all of a sudden", why: "정답. 고정 형태." },
            { text: "all of the sudden", why: "관사가 틀렸습니다 (미국 구어에서 들리지만 표준은 a)." },
            { text: "all of sudden", why: "sudden이 여기서는 명사처럼 쓰여 a가 꼭 필요합니다: all of a sudden." },
          ],
          answer: 0,
          feedback: fb("고정 표현은 관사까지 고정.", "All of a sudden, the lights went out.", "suddenly와 같은 뜻.", "all of a sudden", "갑자기"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:fixed-expression-patterns"], sentence: "___ and large, the project was a success, despite a few problems.",
          answers: ["By"], traps: { On: "고정 표현은 by and large.", In: "by and large = 대체로." },
          feedback: fb("by and large = 대체로.", "By and large, the project was a success.", "어순·단어 변경 불가.", "by and large", "대체로"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:fixed-expression-patterns"], sentence: "As a matter of facts, I've never been to Paris.",
          answers: ["As a matter of fact, I've never been to Paris"],
          feedback: fb("단수 fact 고정.", "As a matter of fact, I've never been to Paris.", "사실은.", "as a matter of fact", "사실은"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:fixed-expression-patterns"], instruction: "Use the semi-fixed frame 'It's high time (somebody + past tense)'.", source: "You should start revising now.",
          answers: ["It's high time you started revising", "It is high time you started revising", "It's high time you began revising", "It's high time that you started revising"],
          feedback: fb("It's high time + 과거형 (반고정 틀).", "It's high time you started revising.", "주어·동사 자리는 교체 가능.", "it's high time", "~할 때가 됐다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:fixed-expression-patterns"], prompt: "Which change to a semi-fixed expression is acceptable?",
          options: [
            { text: "The last thing I need → The last thing she needs", why: "정답. 주어·동사 슬롯은 교체 가능." },
            { text: "by and large → by and big", why: "고정 표현은 단어를 바꿀 수 없습니다." },
            { text: "all of a sudden → all of a sudden one", why: "형태를 바꿀 수 없습니다." },
          ],
          answer: 0,
          feedback: fb("반고정 = 틀 + 슬롯.", "The last thing she needs is more work.", "the last thing + 주어 + need.", "the last thing I need", "가장 원치 않는 것"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:fixed-expression-patterns"], ko: "시험에 떨어졌지만 세상이 끝난 건 아니야.",
          words: ["You", "failed", "the", "test,", "but", "it's", "not", "the", "end", "of", "the", "world"], answers: ["You failed the test, but it's not the end of the world"],
          feedback: fb("반고정: it's not the end of the world.", "It's not the end of the world.", "위로 표현.", "the end of the world", "세상의 끝"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:fixed-expression-patterns"], source: "당분간은 재택근무를 할 거야.",
          answers: ["For the time being, I'll be working from home", "I'll be working from home for the time being", "For the time being, I'm going to work from home", "For the time being I will work from home", "I'm working from home for the time being"],
          feedback: fb("for the time being = 당분간 (고정).", "For the time being, I'll be working from home.", "the 생략 불가.", "for the time being", "당분간"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: the rhythm of proverbs", titleKo: "발음: 속담의 리듬",
      objective: "속담의 균형 잡힌 리듬(No PAIN, no GAIN), 두운(Practice makes perfect), 대구 구조의 두 부분 억양을 연습해 속담을 자연스럽게 말합니다.",
      pronunciationId: "proverb-rhythm",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:proverb-rhythm"], prompt: "Why are many proverbs easy to remember?",
          options: [
            { text: "They often use rhythm, rhyme or alliteration", why: "정답. 소리의 패턴." },
            { text: "They are always very long", why: "속담은 대부분 짧습니다. 리듬과 운, 두운이 있어서 기억에 남습니다." },
            { text: "They use rare words", why: "주로 쉬운 단어입니다." },
          ],
          answer: 0,
          feedback: fb("리듬·각운·두운.", "No pain, no gain. / Practice makes perfect.", "소리가 기억을 돕는다.", "alliteration", "두운"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:proverb-rhythm", "speaking"],
          target: "No pain, no gain.",
          feedback: fb("2박자 대구 + 각운.", "NO PAIN | NO GAIN", "pain / gain 각운.", "no pain, no gain", "고통 없이는 얻는 것도 없다"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:proverb-rhythm", "listening"],
          audio: "Easy come, easy go.",
          options: ["Things gained easily are lost easily.", "Come and go whenever you like.", "Travel is easy."], answers: ["Things gained easily are lost easily."],
          feedback: fb("균형 리듬.", "EASy COME | EASy GO", "반복 + 대조.", "easy come, easy go", "쉽게 얻은 건 쉽게 잃는다"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:proverb-rhythm"], prompt: "Which proverb uses alliteration (repeated first sounds)?",
          options: [
            { text: "Practice makes perfect.", why: "정답. p-p 두운." },
            { text: "Better late than never.", why: "두운이 두드러지지 않습니다." },
            { text: "Actions speak louder than words.", why: "Actions, speak, louder의 첫소리가 모두 다릅니다. 두운은 Practice, perfect처럼 첫소리가 같습니다." },
          ],
          answer: 0,
          feedback: fb("PRACtice makes PERfect.", "p 소리 반복.", "두운은 강세 음절에서 두드러짐.", "practice makes perfect", "연습이 완벽을 만든다"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:proverb-rhythm", "speaking"],
          target: "When the cat's away, the mice will play.",
          feedback: fb("두 부분 대구 + 각운(away/play).", "when the CAT'S aWAY ↗ | the MICE will PLAY ↘", "앞 부분 상승, 뒤 부분 하강.", "when the cat's away", "호랑이 없는 굴에 여우가 왕"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:proverb-rhythm", "listening"],
          audio: "Out of sight, out of mind.",
          answers: ["Out of sight, out of mind.", "Out of sight, out of mind", "out of sight, out of mind"],
          feedback: fb("반복 대구.", "OUT of SIGHT | OUT of MIND", "of는 약하게 /əv/.", "out of sight, out of mind", "눈에서 멀어지면 마음도 멀어진다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Using proverbs in conversation", titleKo: "말하기: 대화에서 속담 쓰기",
      objective: "대화에서 속담을 자연스럽게 도입하고(As they say …), 상황에 맞게 적용하며, 줄여 쓰거나 가볍게 비틀어 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:every-cloud"],
          target: "Well, as they say, every cloud has a silver lining.",
          feedback: fb("as they say = 흔히 말하듯.", "WELL | as THEY SAY | EVery CLOUD has a SILver LINing", "속담 도입.", "as they say", "흔히 말하듯"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:rome-wasnt-built"],
          target: "Friend: I've been learning the guitar for a month and I'm still terrible.", promptKo: "알맞은 속담으로 격려하세요.",
          requirements: [
            { pattern: "\\b(rome wasn't built|practice makes perfect|slow and steady|patience|every cloud|don't give up)\\b", label: "격려 속담" },
          ],
          feedback: fb("상황 + 속담.", "Don't worry, Rome wasn't built in a day. Practice makes perfect.", "두 속담 결합도 가능.", "practice makes perfect", "연습이 완벽을 만든다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:too-many-cooks"],
          target: "Colleague: Should we invite the whole department to the planning meeting?", promptKo: "속담을 줄여 써서 의견을 말하세요 (too many cooks …).",
          requirements: [
            { pattern: "\\b(too many cooks|cooks)\\b", label: "줄인 속담" },
          ],
          feedback: fb("속담 축약.", "I'd keep it small. You know what they say: too many cooks…", "원어민은 앞부분만 말하기도 함.", "you know what they say", "흔히 그러잖아"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: What's a proverb you really believe in?", promptKo: "좋아하는 속담과 그 이유를 말하세요.",
          requirements: [
            { pattern: "\\b(because|since|i believe|i think|it reminds me|in my experience)\\b", label: "이유" },
          ],
          feedback: fb("속담 + 개인적 근거.", "'Actions speak louder than words', because in my experience, people show who they are by what they do.", "in my experience.", "in my experience", "내 경험상"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "When is using a proverb LEAST appropriate?",
          options: [
            { text: "Responding to a friend's serious bereavement with 'Every cloud has a silver lining'", why: "정답. 무신경하게 들림." },
            { text: "Encouraging a friend who is learning a language", why: "공부하는 친구를 응원할 때는 어울립니다. 큰 슬픔 앞에서는 속담이 가볍게 들립니다." },
            { text: "Joking about a messy group project", why: "가벼운 상황에 적절합니다." },
          ],
          answer: 0,
          feedback: fb("속담은 상황에 따라 무신경할 수 있음.", "Avoid clichéd comfort in serious situations.", "공감이 먼저.", "bereavement", "사별"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Similes", titleKo: "직유 표현",
      objective: "as … as와 like를 쓴 관용적 직유(as cool as a cucumber, as busy as a bee, as clear as mud, as fit as a fiddle, like a fish out of water)의 의미와 반어적 용법을 익힙니다.",
      vocabIds: ["simile", "as-cool-as-a-cucumber", "as-busy-as-a-bee", "as-clear-as-mud", "as-fit-as-a-fiddle", "like-a-fish-out-of-water"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:as-clear-as-mud"], prompt: "'The instructions were as clear as mud.' The instructions were…",
          options: [
            { text: "very confusing", why: "정답. 반어적 직유." },
            { text: "very clear", why: "진흙은 맑지 않으므로 반어입니다." },
            { text: "dirty", why: "종이가 더러운 것이 아닙니다. 진흙처럼 '맑다'는 말은 전혀 알 수 없다는 반어입니다." },
          ],
          answer: 0,
          feedback: fb("반어적 직유.", "as clear as mud = 전혀 명확하지 않은", "유머러스한 표현.", "as clear as mud", "도통 알 수 없는"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:as-cool-as-a-cucumber"], sentence: "Everyone else panicked, but she stayed as cool as a ___.",
          answers: ["cucumber"], traps: { cucumbers: "단수 a cucumber.", ice: "cool as ice가 아니라 정형은 cucumber." },
          feedback: fb("as cool as a cucumber = 아주 침착한.", "She stayed as cool as a cucumber.", "고정 직유.", "cool as a cucumber", "아주 침착한"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:like-a-fish-out-of-water"], prompt: "'At the formal dinner, I felt like a fish out of water.' The speaker felt…",
          options: [
            { text: "uncomfortable in an unfamiliar situation", why: "정답." },
            { text: "very hungry", why: "fish가 있어도 음식 이야기가 아닙니다. 물 밖의 물고기처럼 낯설고 불편하다는 말입니다." },
            { text: "happy and relaxed", why: "물 밖의 물고기는 편할 수 없습니다. 낯설고 불편하다는 뜻이라 반대입니다." },
          ],
          answer: 0,
          feedback: fb("like + 명사 직유.", "I felt like a fish out of water.", "낯선 환경의 불편함.", "a fish out of water", "물 밖의 물고기"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:as-busy-as-a-bee"], sentence: "She's been as busy like a bee all week.",
          answers: ["She's been as busy as a bee all week"],
          feedback: fb("as … as 구조.", "She's been as busy as a bee all week.", "as와 like 혼용 금지.", "as busy as a bee", "몹시 바쁜"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:as-fit-as-a-fiddle"], sentence: "My grandfather is ninety, but he's as fit as a ___.",
          answers: ["fiddle"], traps: { horse: "as strong as a horse는 있지만 fit은 fiddle.", violin: "고정 표현은 fiddle." },
          feedback: fb("as fit as a fiddle = 아주 건강한.", "He's as fit as a fiddle.", "fiddle = 바이올린(구어).", "fit as a fiddle", "아주 건강한"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:simile"], ko: "'벌처럼 바쁜'은 직유의 한 예다.",
          words: ["'As", "busy", "as", "a", "bee'", "is", "an", "example", "of", "a", "simile"], answers: ["'As busy as a bee' is an example of a simile"],
          feedback: fb("simile = 직유 (as/like 사용).", "'As busy as a bee' is an example of a simile.", "metaphor(은유)와 구별.", "simile", "직유"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:as-cool-as-a-cucumber", "vocab:like-a-fish-out-of-water"], source: "처음에는 어색했지만, 발표할 때 그녀는 아주 침착했다.",
          answers: ["At first she felt like a fish out of water, but she was as cool as a cucumber during the presentation", "She felt like a fish out of water at first, but during the presentation she was as cool as a cucumber", "At first she felt awkward, but she was as cool as a cucumber when she presented", "At first she felt like a fish out of water, but when she gave the presentation she was as cool as a cucumber", "She felt awkward at first, but she was as cool as a cucumber during the presentation"],
          feedback: fb("직유 두 개 대조.", "At first she felt like a fish out of water, but she was as cool as a cucumber during the presentation.", "대조 구조.", "at first", "처음에는"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Shortening and twisting proverbs", titleKo: "속담 줄이기와 비틀기",
      objective: "원어민이 속담을 앞부분만 말하거나(When in Rome…), 일부를 바꿔 유머·광고·헤드라인에 쓰는 방식(The early bird catches the worm, but the second mouse gets the cheese)을 이해하고 활용합니다.",
      grammarTopicId: "proverb-twisting",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:proverb-twisting"], prompt: "Someone says 'Well, when in Rome…' and stops. What do they mean?",
          options: [
            { text: "Follow local customs (do as the Romans do)", why: "정답. 뒷부분 생략." },
            { text: "They are going to Italy", why: "이탈리아에 간다는 말이 아닙니다. When in Rome, do as the Romans do의 앞부분입니다." },
            { text: "They forgot the rest", why: "잊은 것이 아니라 누구나 아는 속담이라 뒷부분을 일부러 생략했습니다." },
          ],
          answer: 0,
          feedback: fb("속담 축약: 듣는 사람이 완성.", "When in Rome (do as the Romans do).", "공유 지식 전제.", "when in Rome", "로마에서는 로마법을"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:proverb-twisting"], sentence: "The early bird catches the worm, but the second ___ gets the cheese. (a humorous twist)",
          answers: ["mouse"], traps: { bird: "비튼 속담: 두 번째 쥐가 치즈를 얻는다(첫 쥐는 덫에 걸림).", cat: "정형 농담은 mouse." },
          feedback: fb("원래 속담 + 반전 추가.", "…but the second mouse gets the cheese.", "기존 지혜를 뒤집는 유머.", "anti-proverb", "비튼 속담"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:proverb-twisting"], sentence: "Talk of the devil! We were just talk about you.",
          answers: ["Talk of the devil! We were just talking about you", "Speak of the devil! We were just talking about you"],
          feedback: fb("과거진행형 were talking.", "Speak of the devil! We were just talking about you.", "호랑이도 제 말 하면 온다.", "speak of the devil", "호랑이도 제 말 하면 온다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:proverb-twisting"], instruction: "Shorten the proverb naturally, as a native speaker might.", source: "If you have a cloud, you know that every cloud has a silver lining.",
          answers: ["Every cloud…", "Every cloud", "Every cloud...", "Well, every cloud…"],
          feedback: fb("앞부분만 말하기.", "Well, every cloud…", "억양을 올리며 멈춤.", "every cloud", "구름마다 (은빛 테두리가)"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:proverb-twisting"], prompt: "A gym advert says 'No pain, no gain. No gym, no gain either.' Why does this work?",
          options: [
            { text: "It plays on a familiar proverb, so readers notice the twist", why: "정답." },
            { text: "It invents a completely new proverb", why: "기존 속담을 활용합니다." },
            { text: "It is grammatically incorrect", why: "틀린 문장이 아니라 일부러 비튼 것입니다. 익숙한 속담에 gym을 끼워 넣어 눈길을 끕니다." },
          ],
          answer: 0,
          feedback: fb("익숙함 + 변형 = 주의 끌기.", "No pain, no gain → No gym, no gain", "광고·헤드라인 기법.", "play on", "~을 이용한 말장난"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:proverb-twisting"], ko: "백지장도 맞들면 낫다고 하지만, 사공이 많으면 배가 산으로 가.",
          words: ["Many", "hands", "make", "light", "work,", "but", "too", "many", "cooks", "spoil", "the", "broth"], answers: ["Many hands make light work, but too many cooks spoil the broth"],
          feedback: fb("서로 모순되는 속담 대비.", "Many hands make light work, but too many cooks spoil the broth.", "속담끼리의 긴장.", "many hands make light work", "백지장도 맞들면 낫다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:proverb-twisting"], source: "로마에서는 로마법을 따르라고 하잖아. 그래서 나도 맨손으로 먹었어.",
          answers: ["When in Rome… so I ate with my hands too", "When in Rome, do as the Romans do, so I ate with my hands too", "Well, when in Rome… so I ate with my hands as well", "When in Rome, do as the Romans do. So I ate with my hands too", "As they say, when in Rome… so I ate with my hands too"],
          feedback: fb("속담 축약 + 결과.", "When in Rome… so I ate with my hands too.", "공유 지식 활용.", "eat with your hands", "손으로 먹다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: proverbs across cultures", titleKo: "읽기: 문화 간 속담 비교",
      objective: "한국어와 영어 속담을 비교하는 글을 읽고, 같은 지혜를 다른 이미지로 표현하는 방식과 속담 번역의 기능적 등가 개념을 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: PROVERBS, question: "What is 'paremiology'?",
          options: [
            { text: "The study of proverbs", why: "정답." },
            { text: "A type of proverb", why: "속담의 한 종류가 아닙니다. The study of proverbs even has its own name, 연구하는 학문의 이름입니다." },
            { text: "A Korean cooking style", why: "요리 이야기가 아닙니다. The study of proverbs even has its own name이 답입니다." },
          ],
          answer: 0,
          feedback: fb("정의 찾기.", "The study of proverbs even has its own name, paremiology.", "동격 구조.", "paremiology", "속담학"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:too-many-cooks"], passage: PROVERBS, question: "What is the main point of comparing 'too many cooks' with the Korean boatmen proverb?",
          options: [
            { text: "The message is the same, but the image is different", why: "정답." },
            { text: "Koreans and English speakers disagree about cooking", why: "요리에 대한 의견 차이가 아닙니다. The message is the same; only the picture changes가 요점입니다." },
            { text: "The Korean proverb is about mountains", why: "이미지일 뿐 메시지는 같습니다." },
          ],
          answer: 0,
          feedback: fb("핵심 비교.", "The message is the same; only the picture changes.", "세미콜론 대조.", "the same message", "같은 메시지"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: PROVERBS, question: "Which animal replaces 'the devil' in the Korean equivalent of 'Speak of the devil'?",
          options: [
            { text: "A tiger", why: "정답. 호랑이도 제 말 하면 온다." },
            { text: "A monkey", why: "다른 속담에 나옵니다." },
            { text: "A cat", why: "고양이는 나오지 않습니다. replaces the devil with a tiger라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "replaces the devil with a tiger", "replace A with B.", "replace A with B", "A를 B로 대체하다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: PROVERBS, question: "What does 'Even Homer nods' mean?",
          options: [
            { text: "Even experts make mistakes", why: "정답. 원숭이도 나무에서 떨어진다." },
            { text: "Everyone agrees with Homer", why: "nod = 졸다(실수하다)의 의미." },
            { text: "Homer was always tired", why: "nods는 '깜빡 졸다'지만 호메로스가 늘 피곤했다는 말이 아닙니다. 대가도 실수한다는 비유입니다." },
          ],
          answer: 0,
          feedback: fb("문맥 추론.", "to remind us that experts make mistakes too", "기능적 등가.", "even experts make mistakes", "전문가도 실수한다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: PROVERBS, question: "Why do some proverbs 'not travel well'?",
          options: [
            { text: "Their images depend on local farming, weather, food or religion", why: "정답." },
            { text: "They are too short", why: "짧은 것이 문제라는 말은 없습니다. Their images depend on 뒤가 이유입니다." },
            { text: "They are always rude", why: "무례하다는 말은 없습니다. Their images depend on 뒤가 이유입니다." },
          ],
          answer: 0,
          feedback: fb("원인 찾기.", "Their images depend on local farming, weather, food or religion", "travel well = 다른 곳에서도 통하다.", "travel well", "다른 문화에서도 통하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: PROVERBS, question: "What is a 'functional equivalent'?",
          options: [
            { text: "A proverb that does the same job in another language, even with different words", why: "정답." },
            { text: "A word-for-word translation", why: "단어를 그대로 옮기는 것은 반대 방법입니다. even if the words are different라고 했습니다." },
            { text: "A proverb with the same number of words", why: "단어 수는 기준이 아닙니다. does the same job, 같은 역할을 하는 속담입니다." },
          ],
          answer: 0,
          feedback: fb("정의 파악.", "a proverb that does the same job in the other language", "콜론 뒤 정의.", "functional equivalent", "기능적 등가어"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: wise sayings", titleKo: "듣기: 지혜로운 말",
      objective: "연습용 가상 대화와 강연에서 속담과 격언이 쓰이는 맥락을 듣고, 화자의 의도와 축약·변형된 속담을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:every-cloud"],
          audio: "(practice chat) My flight was cancelled, but I met my future wife in the airport café. Every cloud, eh?",
          options: ["Something good came from something bad.", "The weather was cloudy.", "He missed his wedding."], answers: ["Something good came from something bad."],
          feedback: fb("축약 속담 + eh?", "EVery CLOUD | EH ↗", "silver lining 생략.", "every cloud", "전화위복"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "pron:proverb-rhythm"],
          audio: "Don't count your chickens before they hatch.",
          answers: ["Don't count your chickens before they hatch.", "Don't count your chickens before they hatch", "Don't count your chickens before they've hatched."],
          feedback: fb("김칫국부터 마시지 마.", "DON'T COUNT your CHICKens beFORE they HATCH", "확실해지기 전에 기대하지 마라.", "count your chickens", "김칫국부터 마시다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:proverb-twisting"],
          audio: "(practice chat) A: I'm sure I'll get the job. B: Well, don't count your chickens…",
          options: ["B is warning A not to be too confident yet.", "B wants to buy chickens.", "B is congratulating A."], answers: ["B is warning A not to be too confident yet."],
          feedback: fb("축약 = 경고.", "WELL | DON'T COUNT your CHICKens…", "끝을 올리며 생략.", "don't count your chickens", "섣불리 기대하지 마"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:actions-speak-louder"],
          audio: "He talks a good game, but actions speak louder than words.",
          answers: ["He talks a good game, but actions speak louder than words.", "He talks a good game, but actions speak louder than words", "He talks a good game but actions speak louder than words."],
          feedback: fb("talk a good game = 말만 번지르르하다.", "he TALKS a GOOD GAME | but ACtions speak LOUDer than WORDS", "관용구 + 속담.", "talk a good game", "말은 잘한다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:proverb-grammar"],
          audio: "(practice talk) Notice how many English proverbs use the simple present: 'Time flies', 'Money talks', 'History repeats itself'. They present ideas as timeless truths.",
          options: ["Proverbs often use the present simple to express general truths.", "Proverbs are always in the past tense.", "Proverbs never use verbs."], answers: ["Proverbs often use the present simple to express general truths."],
          feedback: fb("일반적 진리 = 현재형.", "TIME FLIES | MONey TALKS", "속담 문법.", "timeless truth", "영원한 진리"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:rome-wasnt-built"],
          target: "Friend: I want to be fluent in English by next month!", promptKo: "속담으로 현실적인 조언을 하세요.",
          requirements: [
            { pattern: "\\b(rome wasn't built|practice makes perfect|slow and steady|one step at a time|don't count)\\b", label: "속담 조언" },
          ],
          feedback: fb("속담 + 조언.", "I admire your ambition, but Rome wasn't built in a day. Take it one step at a time.", "격려하며 현실적으로.", "one step at a time", "한 걸음씩"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: an essay on a proverb", titleKo: "쓰기: 속담에 관한 에세이",
      objective: "하나의 속담을 골라 그 의미를 설명하고, 개인적 경험이나 사례로 뒷받침하며, 한계나 반대 속담까지 고려하는 짧은 에세이를 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best opening for an essay on 'Actions speak louder than words'?",
          options: [
            { text: "Anyone can make a promise; far fewer people keep one.", why: "정답. 속담의 핵심을 대조로 제시." },
            { text: "This essay is about a proverb.", why: "밋밋하고 정보가 없습니다." },
            { text: "Actions are things people do.", why: "누구나 아는 뜻풀이라 흥미를 끌지 못합니다. 말과 행동을 맞세우는 문장으로 시작하세요." },
          ],
          answer: 0,
          feedback: fb("대조형 도입.", "Anyone can make a promise; far fewer people keep one.", "세미콜론 대조.", "keep a promise", "약속을 지키다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:proverb-grammar"], instruction: "Introduce the proverb formally, using 'As the saying goes'.", source: "Too many cooks spoil the broth.",
          answers: ["As the saying goes, too many cooks spoil the broth", "As the saying goes, 'Too many cooks spoil the broth'", "As the saying goes, too many cooks spoil the broth."],
          feedback: fb("속담 도입 표현.", "As the saying goes, too many cooks spoil the broth.", "as they say보다 글에 적합.", "as the saying goes", "속담에 이르기를"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:proverb-grammar", "vocab:actions-speak-louder"],
          prompt: "Write a short essay (150–190 words) about an English proverb. Explain its meaning, support it with an example, and consider one limitation or an opposing proverb.",
          promptKo: "영어 속담 하나에 관한 짧은 에세이를 150~190단어로 쓰세요. 속담 도입(as the saying goes / the proverb …) 1회 이상, 예시(for example / for instance / take …) 1회 이상, 한계나 반대 속담을 다루는 대조(however / on the other hand / yet) 1회 이상을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(as the saying goes|the proverb|the saying|as they say)\\b", label: "속담 도입" },
            { pattern: "\\b(for example|for instance|take|consider)\\b", label: "예시" },
            { pattern: "\\b(however|on the other hand|yet|although|that said)\\b", label: "한계·반론" },
          ],
          sample: "Actions speak louder than words\nAnyone can make a promise; far fewer people keep one. As the saying goes, actions speak louder than words. The proverb reminds us that what people do reveals far more about them than what they say.\nTake my first part-time job. My manager often told us how much she valued her staff, yet she rarely remembered our names and never thanked anyone. By contrast, an older colleague who hardly spoke would quietly cover my shifts when I had exams. Within a month, I knew which of them I trusted.\nThe proverb is also useful in public life. Politicians, companies and celebrities make impressive statements, but their records tell the real story.\nThat said, the proverb has limits. Words can be actions too: an apology, a word of encouragement or a public stand against injustice can change lives. Martin Luther King's speeches, for example, were themselves a powerful form of action.\nPerhaps the wisest view is that words and actions should match. When they do, we call it integrity, and that is something every proverb, in every language, seems to admire.",
          feedback: fb("대조 도입 → 의미 → 개인 사례 → 사회적 적용 → 한계 → 종합.", "Perhaps the wisest view is that words and actions should match.", "균형 잡힌 결론.", "integrity", "진실성"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "The grammar of proverbs: Korean and English", titleKo: "속담의 문법: 한국어와 영어",
      objective: "영어 속담의 문법적 특징(일반적 진리의 현재형, 명령형, 생략 구조 No X, no Y, the + 비교급, he who …)을 익히고, 한국어 속담을 영어의 같은 구조나 기능적 등가 속담으로 옮깁니다.",
      grammarTopicId: "proverb-grammar",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:proverb-grammar"], prompt: "Why do proverbs like 'Time flies' and 'Money talks' use the present simple?",
          options: [
            { text: "To present an idea as a general, timeless truth", why: "정답." },
            { text: "Because they describe something happening right now", why: "그것은 현재진행형입니다." },
            { text: "Because proverbs cannot use other tenses", why: "다른 시제도 있지만 현재형이 일반적입니다." },
          ],
          answer: 0,
          feedback: fb("일반적 진리 = 현재 단순.", "Time flies. Money talks.", "시간을 초월한 진술.", "general truth", "일반적 진리"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:proverb-grammar"], sentence: "The ___ the merrier. (more people make it more fun)",
          answers: ["more"], traps: { most: "the + 비교급, the + 비교급.", many: "비교급 more." },
          feedback: fb("the 비교급, the 비교급 (생략형).", "The more the merrier.", "많을수록 즐겁다.", "the more the merrier", "다다익선"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:proverb-grammar"], sentence: "He who laugh last laughs longest.",
          answers: ["He who laughs last laughs longest", "He who laughs last laughs best"],
          feedback: fb("he who + 3인칭 단수 동사.", "He who laughs last laughs longest.", "고어적 he who 구조.", "he who", "~하는 자는"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:proverb-grammar"], instruction: "Write the English functional equivalent of '천 리 길도 한 걸음부터' using the structure 'A journey of a thousand miles …'.", source: "천 리 길도 한 걸음부터",
          answers: ["A journey of a thousand miles begins with a single step", "A journey of a thousand miles starts with a single step", "A journey of a thousand miles begins with one step", "A journey of a thousand miles starts with one step"],
          feedback: fb("중국 고전(노자) 기원, 영어로도 널리 쓰임.", "A journey of a thousand miles begins with a single step.", "같은 이미지의 등가 속담.", "a single step", "한 걸음"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:proverb-grammar"], prompt: "What is the English functional equivalent of '원숭이도 나무에서 떨어진다'?",
          options: [
            { text: "Nobody's perfect. / Even the best make mistakes.", why: "정답. 같은 기능의 영어 표현." },
            { text: "Monkeys fall from trees.", why: "직역은 영어 화자에게 속담으로 인식되지 않습니다." },
            { text: "The early bird catches the worm.", why: "부지런하면 기회를 얻는다는 다른 속담입니다. '전문가도 실수한다'와 같은 뜻을 고르세요." },
          ],
          answer: 0,
          feedback: fb("기능적 등가.", "Even the best make mistakes.", "직역보다 등가 표현.", "nobody's perfect", "완벽한 사람은 없다"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:proverb-grammar"], ko: "쇠뿔도 단김에 빼라. (영어 속담: 쇠는 뜨거울 때 쳐라)",
          words: ["Strike", "while", "the", "iron", "is", "hot"], answers: ["Strike while the iron is hot"],
          feedback: fb("명령형 속담.", "Strike while the iron is hot.", "기회를 놓치지 마라.", "strike while the iron is hot", "쇠뿔도 단김에 빼라"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:proverb-grammar"], source: "고생 끝에 낙이 온다. (영어 속담 구조 No …, no … 사용)",
          answers: ["No pain, no gain", "No pain, no gain."],
          feedback: fb("생략 구조 No X, no Y.", "No pain, no gain.", "동사 없는 속담.", "no pain, no gain", "고생 끝에 낙이 온다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 13 exam", titleKo: "13단원 시험",
      objective: "C2 13단원의 속담, 고정·반고정 표현, 직유, 속담 축약·변형, 속담 문법, 속담의 리듬, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:early-bird"], prompt: "'I'm an early bird.' This means…",
          options: [
            { text: "I like getting up early", why: "정답." },
            { text: "I keep birds as pets", why: "새를 기른다는 말이 아닙니다. 일찍 일어나는 사람을 early bird라고 합니다." },
            { text: "I'm always late", why: "early가 있으니 늦는 사람과 반대입니다. 일찍 일어나는 사람을 말합니다." },
          ],
          answer: 0,
          feedback: fb("early bird = 아침형 인간.", "I'm an early bird.", "night owl(올빼미형)과 대조.", "early bird", "아침형 인간"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:as-clear-as-mud"], sentence: "His explanation was as clear as ___; nobody understood it.",
          answers: ["mud"], traps: { crystal: "crystal clear는 매우 명확함; 반어적 직유는 mud." },
          feedback: fb("반어적 직유.", "as clear as mud", "crystal clear와 반대.", "clear as mud", "도통 모를"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:fixed-expression-patterns"], sentence: "For the times being, we'll use the old system.",
          answers: ["For the time being, we'll use the old system"],
          feedback: fb("단수 time 고정.", "For the time being, we'll use the old system.", "당분간.", "for the time being", "당분간"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:proverb-twisting"], prompt: "'Speak of the devil…' is usually said when…",
          options: [
            { text: "the person you were talking about suddenly appears", why: "정답." },
            { text: "someone tells a scary story", why: "무서운 이야기와 관계없습니다. '호랑이도 제 말 하면 온다'처럼 말하던 사람이 나타났을 때 씁니다." },
            { text: "you want to change the subject", why: "화제를 바꾸는 말이 아닙니다. '호랑이도 제 말 하면 온다'처럼 말하던 사람이 나타났을 때 씁니다." },
          ],
          answer: 0,
          feedback: fb("호랑이도 제 말 하면 온다.", "Speak of the devil!", "뒷부분 생략 형태.", "speak of the devil", "호랑이도 제 말 하면 온다"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:proverb-grammar"], instruction: "Complete with 'the + comparative'.", source: "If you practise more, you become better.",
          answers: ["The more you practise, the better you become", "The more you practice, the better you become", "The more you practise, the better you get", "The more you practice, the better you get"],
          feedback: fb("the 비교급, the 비교급.", "The more you practise, the better you become.", "속담식 구조.", "the more … the better", "~할수록 더 …"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:proverb-rhythm"],
          audio: "Out of sight, out of mind.",
          options: ["People forget what they don't see.", "Someone has lost their glasses.", "Someone is mentally ill."], answers: ["People forget what they don't see."],
          feedback: fb("반복 대구 리듬.", "OUT of SIGHT | OUT of MIND", "눈에서 멀어지면 마음도.", "out of mind", "잊힌"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:like-a-fish-out-of-water"], ko: "새 학교에서 나는 물 밖에 나온 물고기 같았다.",
          words: ["At", "my", "new", "school,", "I", "felt", "like", "a", "fish", "out", "of", "water"], answers: ["At my new school, I felt like a fish out of water"],
          feedback: fb("felt like + 명사.", "I felt like a fish out of water.", "낯선 환경.", "a fish out of water", "어색한 처지"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: PROVERBS, question: "What do experienced translators do when no equivalent proverb exists?",
          options: [
            { text: "They explain the meaning instead", why: "정답." },
            { text: "They invent a new proverb", why: "새 속담을 지어낸다는 말은 없습니다. When no equivalent exists 뒤의 explain the meaning이 답입니다." },
            { text: "They leave it out completely", why: "빼 버리지 않습니다. When no equivalent exists 뒤의 explain the meaning이 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "When no equivalent exists, they explain the meaning instead.", "instead = 대신.", "explain the meaning", "뜻을 설명하다"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:every-cloud", "vocab:better-late-than-never"], source: "늦게 도착했지만 안 오는 것보단 낫지. 게다가 전화위복이었어.",
          answers: ["I arrived late, but better late than never. Plus, every cloud has a silver lining", "I got there late, but better late than never. And every cloud has a silver lining", "I arrived late, but better late than never. Besides, every cloud has a silver lining", "I was late, but better late than never. Plus, it was a blessing in disguise", "I arrived late, but better late than never, and it turned out to be a blessing in disguise"],
          feedback: fb("속담 두 개.", "Better late than never. Plus, every cloud has a silver lining.", "blessing in disguise도 가능.", "a blessing in disguise", "전화위복"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "grammar:proverb-grammar"],
          target: "Friend: What's a Korean proverb you like? How would you say it in English?", promptKo: "한국 속담을 소개하고 영어 등가 표현이나 의미를 설명하세요.",
          requirements: [
            { pattern: "\\b(it means|the english equivalent|in english|similar to|like the english|literally)\\b", label: "등가·의미 설명" },
          ],
          feedback: fb("직역 + 의미 + 등가.", "'Even monkeys fall from trees.' It means even experts make mistakes, similar to 'Nobody's perfect' in English.", "literally로 직역 소개.", "literally", "글자 그대로"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "fixed-expression-patterns",
      level: "C2",
      title: "Fixed and semi-fixed expressions",
      titleKo: "고정 표현과 반고정 표현",
      concept:
        "영어에는 단어의 순서, 관사, 수까지 완전히 굳어진 고정 표현(by and large, all of a sudden, as a matter of fact, for the time being)과, 기본 틀은 정해져 있지만 일부 자리(슬롯)를 바꿔 쓸 수 있는 반고정 표현(It's high time + 주어 + 과거형, The last thing + 주어 + need, It's not the end of the world)이 있습니다. 고정 표현은 한 글자도 바꾸면 어색해지고, 반고정 표현은 정해진 슬롯만 문맥에 맞게 바꿉니다.",
      structure: {
        formulas: [
          "고정: by and large, all of a sudden, as a matter of fact, for the time being, at the end of the day",
          "반고정: It's high time + 주어 + 과거형 (It's high time you started.)",
          "반고정: The last thing + 주어 + need/want + is … (The last thing she needs is more work.)",
          "반고정: It's not the end of the world (if …)",
          "반고정: What's the point of + -ing?",
        ],
        parts: [
          { label: "fixed", ko: "모든 요소 고정" },
          { label: "semi-fixed", ko: "틀 고정 + 슬롯 교체" },
          { label: "slot", ko: "주어, 시제, 명사구 등 바꿀 수 있는 자리" },
        ],
        wordOrder: "고정 표현의 관사와 수는 바꾸지 않습니다: 'as a matter of fact'(facts ✗), 'for the time being'(times ✗), 'all of a sudden'(the sudden은 비표준). 반고정 표현의 동사 형태는 틀이 요구하는 대로: 'It's high time you went'(go ✗).",
      },
      explanation: [
        {
          heading: "고정 표현: 한 덩어리로 기억하기",
          body:
            "고정 표현은 문법 규칙으로 분석하기보다 한 덩어리(chunk)로 기억해야 합니다. 'by and large'(대체로)는 단어 하나하나의 뜻으로는 의미를 추론하기 어렵고, 'on and large'나 'by and big'처럼 바꾸면 원어민에게 즉시 어색하게 들립니다. 'as a matter of fact'(사실은), 'for the time being'(당분간), 'all of a sudden'(갑자기)도 관사와 단·복수가 고정되어 있습니다. 한국인 학습자는 문법적으로 '논리적인' 변형(facts, times)을 만들기 쉬운데, 고정 표현에서는 이런 변형이 오히려 오류가 됩니다.",
        },
        {
          heading: "반고정 표현: 틀과 슬롯",
          body:
            "반고정 표현은 고정된 틀 안에 바꿀 수 있는 자리가 있습니다. 'It's high time + 주어 + 과거형'은 'It's high time you started revising', 'It's high time the government acted'처럼 주어와 동사를 바꿀 수 있지만, 동사는 반드시 과거형이어야 합니다. 'The last thing I need is …'는 'The last thing she needs is more work'처럼 주어와 동사의 수를 맞춰 바꿉니다. 'It's not the end of the world'는 'It wouldn't be the end of the world if …'처럼 시제와 조건절을 더할 수 있습니다. 틀과 슬롯을 구별하면 이런 표현을 다양한 상황에 정확하게 적용할 수 있습니다.",
        },
        {
          heading: "왜 중요한가",
          body:
            "언어 연구에 따르면 원어민의 말과 글의 상당 부분은 이런 미리 만들어진 표현(prefabricated chunks)으로 이루어져 있습니다. 고정·반고정 표현을 정확히 쓰면 말이 유창하고 자연스럽게 들리며, 듣기와 읽기에서도 처리 속도가 빨라집니다. 반대로 한 단어만 틀려도(as a matter of facts) 오히려 비원어민 티가 크게 납니다. 새로운 표현을 배울 때는 '이 중 어느 부분이 고정이고 어느 부분을 바꿀 수 있는가?'를 예문 여러 개로 확인하는 습관을 들이세요. 사전의 예문과 코퍼스 검색이 큰 도움이 됩니다.",
        },
      ],
      examples: [
        { en: "All of a sudden, the lights went out.", ko: "갑자기 불이 나갔다.", note: "고정" },
        { en: "By and large, the project was a success.", ko: "대체로 그 프로젝트는 성공적이었다.", note: "고정" },
        { en: "As a matter of fact, I've never been to Paris.", ko: "사실 나는 파리에 가 본 적이 없다.", note: "고정" },
        { en: "It's high time you started revising.", ko: "이제 복습을 시작할 때가 됐다.", note: "반고정" },
        { en: "The last thing she needs is more work.", ko: "그녀에게 가장 필요 없는 건 일이 더 느는 것이다.", note: "반고정" },
        { en: "You failed the test, but it's not the end of the world.", ko: "시험에 떨어졌지만 세상이 끝난 건 아니야.", note: "반고정" },
      ],
      mistakes: [
        { wrong: "As a matter of facts, …", right: "As a matter of fact, …", why: "단수 고정." },
        { wrong: "It's high time you start revising.", right: "It's high time you started revising.", why: "틀이 과거형 요구." },
        { wrong: "For the times being, …", right: "For the time being, …", why: "단수 고정." },
      ],
      comparison: {
        title: "고정 표현 vs 반고정 표현",
        headers: ["고정 (변경 불가)", "반고정 (슬롯 교체)"],
        rows: [
          { a: "by and large", b: "It's high time [you started / we left]" },
          { a: "all of a sudden", b: "The last thing [I need / he wants] is …" },
          { a: "as a matter of fact", b: "It's not the end of the world [if …]" },
          { a: "for the time being", b: "What's the point of [waiting / trying]?" },
        ],
        summary: "고정 표현은 통째로, 반고정 표현은 틀을 지키며 슬롯만 바꾸세요.",
      },
    },
    {
      id: "proverb-twisting",
      level: "C2",
      title: "Shortening and twisting proverbs",
      titleKo: "속담 줄이기와 비틀기",
      concept:
        "원어민은 속담을 늘 완전한 형태로 말하지 않습니다. 듣는 사람이 나머지를 알고 있다고 전제하고 앞부분만 말하거나(When in Rome…, Every cloud…, Too many cooks…), 일부를 바꾸어 유머·광고·신문 헤드라인에 활용합니다(The early bird catches the worm, but the second mouse gets the cheese). 이런 축약과 변형을 이해하려면 원래 속담을 알아야 하며, 사용하려면 청중이 원형을 알고 있는지 판단해야 합니다.",
      structure: {
        formulas: [
          "축약: 앞부분 + 멈춤 (When in Rome… / Speak of the devil… / Don't count your chickens…)",
          "반전 추가: 원래 속담 + but + 반전 (… but the second mouse gets the cheese.)",
          "단어 교체: No pain, no gain → No gym, no gain",
          "모순 속담 대비: Many hands make light work, but too many cooks spoil the broth.",
        ],
        parts: [
          { label: "truncation", ko: "앞부분만 말하고 나머지는 청자에게 맡김" },
          { label: "anti-proverb", ko: "원래 지혜를 뒤집거나 비튼 속담" },
          { label: "shared knowledge", ko: "청자가 원형을 알아야 효과" },
        ],
        wordOrder: "축약할 때는 의미를 알 수 있을 만큼 핵심 이미지까지 말하고 억양을 살짝 올리며 멈춥니다: 'Well, every cloud… ↗'. 글에서는 말줄임표(…)로 표시합니다.",
      },
      explanation: [
        {
          heading: "속담 줄이기",
          body:
            "'When in Rome…'이라고만 말해도 원어민은 'do as the Romans do'를 떠올립니다. 'Speak of the devil'도 원래는 'Speak of the devil and he shall appear' 같은 더 긴 형태에서 왔지만, 지금은 앞부분만 쓰는 것이 일반적입니다. 이렇게 속담을 줄이면 말이 간결해지고, 화자와 청자가 공유된 문화 지식을 확인하는 친밀감이 생깁니다. 한국어에서도 '호랑이도 제 말 하면…'처럼 줄여 말하는 것과 같은 원리입니다. 그러나 영어 학습자에게는 이런 축약이 듣기의 함정이 되므로, 자주 쓰이는 속담의 전체 형태를 알아 두는 것이 중요합니다.",
        },
        {
          heading: "속담 비틀기",
          body:
            "속담을 비틀어 새 의미를 만드는 것을 '반속담'(anti-proverb)이라고도 합니다. 'The early bird catches the worm, but the second mouse gets the cheese'는 부지런함을 칭찬하는 원래 속담에 '첫 번째 쥐는 덫에 걸린다'는 반전을 더해 신중함의 가치를 유머러스하게 표현합니다. 광고와 헤드라인은 익숙한 속담의 한 단어를 바꿔 주의를 끕니다: 'No pain, no gain'을 'No gym, no gain'으로 바꾸는 식입니다. 이런 비틀기는 독자가 원형을 알 때만 효과가 있으므로, 국제적인 청중에게는 신중하게 사용해야 합니다.",
        },
        {
          heading: "서로 모순되는 속담",
          body:
            "속담은 절대적 진리가 아니라 상황에 맞는 지혜입니다. 그래서 서로 모순되는 속담이 함께 존재합니다. 'Many hands make light work'(백지장도 맞들면 낫다)와 'Too many cooks spoil the broth'(사공이 많으면 배가 산으로 간다), 'Look before you leap'(돌다리도 두들겨 보고 건너라)와 'He who hesitates is lost'(망설이는 자는 기회를 잃는다)가 대표적입니다. 에세이나 토론에서 이런 모순을 지적하면 속담을 비판적으로 다루는 성숙한 시각을 보여 줄 수 있습니다.",
        },
      ],
      examples: [
        { en: "Well, when in Rome…", ko: "음, 로마에선 로마법을…", note: "축약" },
        { en: "Speak of the devil! We were just talking about you.", ko: "호랑이도 제 말 하면 온다더니! 방금 네 얘기 하고 있었어.", note: "축약 고정형" },
        { en: "Don't count your chickens…", ko: "김칫국부터 마시지 마…", note: "축약" },
        { en: "The early bird catches the worm, but the second mouse gets the cheese.", ko: "일찍 일어난 새가 벌레를 잡지만, 두 번째 쥐가 치즈를 얻는다.", note: "반전 추가" },
        { en: "No pain, no gain. No gym, no gain either.", ko: "고통 없이 얻는 것 없다. 헬스장 없이도 얻는 것 없다.", note: "광고 변형" },
        { en: "Many hands make light work, but too many cooks spoil the broth.", ko: "백지장도 맞들면 낫지만, 사공이 많으면 배가 산으로 간다.", note: "모순 대비" },
      ],
      mistakes: [
        { wrong: "When in Rome, do like Romans. (full form)", right: "When in Rome, do as the Romans do.", why: "원형을 정확히." },
        { wrong: "Talk of the devil! We were just talk about you.", right: "Speak of the devil! We were just talking about you.", why: "과거진행형." },
        { wrong: "Every clouds… (shortened)", right: "Every cloud…", why: "every + 단수." },
      ],
      comparison: {
        title: "원형 vs 축약·변형",
        headers: ["원형", "축약·변형"],
        rows: [
          { a: "When in Rome, do as the Romans do.", b: "When in Rome…" },
          { a: "Every cloud has a silver lining.", b: "Every cloud…" },
          { a: "The early bird catches the worm.", b: "…but the second mouse gets the cheese." },
          { a: "No pain, no gain.", b: "No gym, no gain." },
        ],
        summary: "원형을 알아야 축약과 변형을 이해하고, 청중을 고려해 사용할 수 있습니다.",
      },
    },
    {
      id: "proverb-grammar",
      level: "C2",
      title: "The grammar of proverbs",
      titleKo: "속담의 문법 (한국어와 영어 비교)",
      concept:
        "영어 속담에는 반복되는 문법 구조가 있습니다. 일반적 진리를 나타내는 현재 단순형(Time flies, Money talks), 충고하는 명령형(Strike while the iron is hot, Look before you leap), 동사를 생략한 대구(No pain, no gain; Easy come, easy go), 'the + 비교급' 구조(The more the merrier), 고어적인 'He who …' 구조(He who laughs last laughs longest)가 대표적입니다. 한국어 속담을 영어로 옮길 때는 직역보다 이런 구조를 가진 기능적 등가 속담을 찾는 것이 효과적입니다.",
      structure: {
        formulas: [
          "현재 단순 = 일반적 진리: Time flies. / History repeats itself.",
          "명령형 = 충고: Strike while the iron is hot. / Don't judge a book by its cover.",
          "동사 생략 대구: No pain, no gain. / Out of sight, out of mind.",
          "the + 비교급: The more the merrier. / The bigger they are, the harder they fall.",
          "He who + 3인칭 단수 동사: He who hesitates is lost.",
        ],
        parts: [
          { label: "generic present", ko: "시간을 초월한 진술" },
          { label: "imperative", ko: "직접적 충고" },
          { label: "ellipsis", ko: "동사 생략으로 간결함과 리듬" },
        ],
        wordOrder: "'He who …'는 3인칭 단수이므로 동사에 -s를 붙입니다: 'He who laughs last laughs longest.' 현대 영어에서는 성 중립적으로 'Whoever laughs last …'나 'The person who …'로 바꿔 말하기도 하지만, 속담 원형은 그대로 인용합니다.",
      },
      explanation: [
        {
          heading: "시간을 초월한 현재형",
          body:
            "속담은 특정한 사건이 아니라 언제나 적용되는 지혜를 전하므로 대부분 현재 단순형을 씁니다. 'Time flies'(시간은 빨리 간다), 'Money talks'(돈이면 다 된다), 'History repeats itself'(역사는 반복된다)는 모두 일반적 진리를 단정적으로 진술합니다. 현재진행형(Time is flying)으로 바꾸면 지금 이 순간의 이야기가 되어 속담의 힘이 사라집니다. 명령형 속담은 듣는 사람에게 직접 충고합니다: 'Look before you leap'(돌다리도 두들겨 보고 건너라), 'Don't judge a book by its cover'(겉만 보고 판단하지 마라).",
        },
        {
          heading: "생략과 대구",
          body:
            "많은 영어 속담은 동사를 생략하고 두 부분을 대칭으로 배치합니다. 'No pain, no gain'(고통 없이는 얻는 것도 없다), 'Easy come, easy go'(쉽게 얻은 것은 쉽게 잃는다), 'Out of sight, out of mind'(눈에서 멀어지면 마음도 멀어진다)는 짧고 리듬감 있어 기억하기 쉽습니다. 'the + 비교급, the + 비교급' 구조도 흔합니다: 'The more the merrier'(많을수록 좋다), 'The bigger they are, the harder they fall'(높이 오를수록 떨어질 때 더 아프다). 한국어 속담도 대구 구조를 많이 쓰므로, 영어로 옮길 때 이런 구조를 활용하면 속담다운 느낌을 살릴 수 있습니다.",
        },
        {
          heading: "한국어 속담을 영어로",
          body:
            "한국어 속담을 영어로 옮길 때는 세 가지 방법이 있습니다. 첫째, 같은 이미지를 가진 영어 속담이 있으면 그것을 씁니다: '천 리 길도 한 걸음부터' → 'A journey of a thousand miles begins with a single step'(노자에서 유래, 영어에서도 널리 쓰임). 둘째, 이미지는 달라도 기능이 같은 속담을 씁니다: '쇠뿔도 단김에 빼라' → 'Strike while the iron is hot', '고생 끝에 낙이 온다' → 'No pain, no gain'. 셋째, 등가 속담이 없으면 직역한 뒤 뜻을 설명합니다: 'We say that even monkeys fall from trees, meaning that even experts make mistakes.' 상황과 청중에 따라 알맞은 방법을 선택하세요.",
        },
      ],
      examples: [
        { en: "Time flies.", ko: "시간은 쏜살같다.", note: "현재 단순" },
        { en: "Strike while the iron is hot.", ko: "쇠뿔도 단김에 빼라.", note: "명령형" },
        { en: "No pain, no gain.", ko: "고생 끝에 낙이 온다.", note: "생략 대구" },
        { en: "The more the merrier.", ko: "다다익선.", note: "the + 비교급" },
        { en: "He who laughs last laughs longest.", ko: "마지막에 웃는 자가 가장 오래 웃는다.", note: "He who …" },
        { en: "A journey of a thousand miles begins with a single step.", ko: "천 리 길도 한 걸음부터.", note: "같은 이미지" },
      ],
      mistakes: [
        { wrong: "He who laugh last laughs longest.", right: "He who laughs last laughs longest.", why: "3인칭 단수 -s." },
        { wrong: "Time is flying. (as a proverb)", right: "Time flies.", why: "일반적 진리 = 현재 단순." },
        { wrong: "Monkeys also fall from trees. (as an English proverb)", right: "Even the best make mistakes. / Nobody's perfect.", why: "기능적 등가 표현." },
      ],
      comparison: {
        title: "한국어 속담과 영어 등가 표현",
        headers: ["한국어", "영어"],
        rows: [
          { a: "사공이 많으면 배가 산으로 간다", b: "Too many cooks spoil the broth." },
          { a: "쇠뿔도 단김에 빼라", b: "Strike while the iron is hot." },
          { a: "호랑이도 제 말 하면 온다", b: "Speak of the devil." },
          { a: "원숭이도 나무에서 떨어진다", b: "Nobody's perfect. / Even Homer nods." },
        ],
        summary: "직역보다 같은 기능의 영어 속담을 찾고, 없으면 의미를 설명하세요.",
      },
    },
  ],
  pron: [
    {
      id: "proverb-rhythm",
      level: "C2",
      title: "The rhythm of proverbs",
      titleKo: "속담의 리듬 (대구, 각운, 두운)",
      sounds: [
        { symbol: "X | X", label: "2박자 대구: NO PAIN | NO GAIN" },
        { symbol: "rhyme", label: "각운: pain/gain, away/play" },
        { symbol: "alliteration", label: "두운: Practice makes perfect" },
        { symbol: "↗ | ↘", label: "두 부분 억양: 앞 상승, 뒤 하강" },
      ],
      mouth:
        "속담은 짧기 때문에 강세 단어 하나하나를 분명히 발음해야 합니다. 'No pain, no gain'처럼 모든 단어가 강세를 받는 경우에는 각 단어를 같은 길이로, 리듬감 있게 끊어 말합니다. 두운(practice/perfect)은 첫 자음을 조금 더 힘주어 발음하면 효과가 살아납니다.",
      voicing:
        "두 부분으로 된 속담은 앞부분을 약간 올리거나 평평하게 유지하고 짧게 멈춘 뒤, 뒷부분을 내려 완결감을 줍니다: 'When the cat's away ↗ | the mice will play ↘.' 대화 속에서 속담을 인용할 때는 앞에 'As they say,'를 붙이고 살짝 멈추어 인용임을 표시합니다.",
      koreanDifficulty:
        "한국어 속담은 음절 수와 대구로 리듬을 만들지만, 영어 속담은 강세 박자와 각운으로 리듬을 만듭니다. 한국인 학습자가 모든 음절을 같은 세기로 읽으면 'out of sight, out of mind'의 반복 리듬이나 'pain/gain'의 각운이 살지 않습니다. 기능어(of, the, a)를 약하게 처리하고 강세 단어 사이 간격을 일정하게 맞추는 연습을 하세요.",
      stress:
        "대구 속담은 대응하는 위치의 단어에 강세: 'EASy COME | EASy GO', 'OUT of SIGHT | OUT of MIND'. 비교 구조는 비교급과 대조어에: 'The BIGger they ARE | the HARDer they FALL'. 명령형은 동사와 핵심 명사에: 'STRIKE while the IRon is HOT'.",
      linking:
        "기능어는 앞뒤 단어에 붙여 약하게: 'out_of' → /aʊtəv/, 'cat's_away' → /kætsəˈweɪ/. 대구의 경계에서는 짧게 멈춥니다.",
      intonation:
        "평서 속담: 'Time FLIES ↘.' 두 부분 속담: 'Easy COME ↗ | easy GO ↘.' 축약 인용: 'Well, every CLOUD… ↗' (뒷부분을 상대에게 맡기듯 올리며 멈춤).",
      examples: [
        { word: "proverb", ipa: "/ˈprɒvɜːb/", ko: "속담" },
        { word: "proverbial", ipa: "/prəˈvɜːbiəl/", ko: "속담의" },
        { word: "simile", ipa: "/ˈsɪməli/", ko: "직유" },
        { word: "alliteration", ipa: "/əˌlɪtəˈreɪʃn/", ko: "두운" },
        { word: "rhyme", ipa: "/raɪm/", ko: "각운" },
        { word: "cucumber", ipa: "/ˈkjuːkʌmbə/", ko: "오이" },
        { word: "fiddle", ipa: "/ˈfɪdl/", ko: "바이올린(구어)" },
        { word: "broth", ipa: "/brɒθ/", ko: "수프, 국물" },
        { word: "lining", ipa: "/ˈlaɪnɪŋ/", ko: "안감, 가장자리" },
        { word: "paremiology", ipa: "/pəˌriːmiˈɒlədʒi/", ko: "속담학" },
        { word: "equivalent", ipa: "/ɪˈkwɪvələnt/", ko: "등가물" },
      ],
    },
  ],
  vocab: [
    {
      id: "early-bird", word: "the early bird catches the worm", ko: "일찍 일어나는 새가 벌레를 잡는다", ipa: "/ði ˌɜːli ˈbɜːd ˌkætʃɪz ðə ˈwɜːm/", pos: "proverb", level: "C2",
      examples: [
        { en: "I always arrive at the sales at 7 a.m. The early bird catches the worm!", ko: "나는 세일에 항상 아침 7시에 가. 일찍 일어나는 새가 벌레를 잡지!" },
        { en: "I'm an early bird; I do my best work before 8 a.m.", ko: "나는 아침형 인간이라 8시 전에 일이 제일 잘돼." },
      ],
      synonyms: ["first come, first served"], antonyms: ["night owl (사람)"], collocations: ["an early bird", "early-bird discount"],
      mistake: "early-bird discount = 조기 예약 할인.",
      usage: "부지런히 먼저 움직이는 사람이 기회를 잡는다.",
    },
    {
      id: "actions-speak-louder", word: "actions speak louder than words", ko: "말보다 행동이 중요하다", ipa: "/ˈækʃnz spiːk ˈlaʊdə ðən ˈwɜːdz/", pos: "proverb", level: "C2",
      examples: [
        { en: "He only makes promises. Actions speak louder than words.", ko: "그는 약속만 해. 말보다 행동이지." },
        { en: "If you really care, show it. Actions speak louder than words.", ko: "정말 신경 쓴다면 보여 줘. 행동이 말보다 중요해." },
      ],
      synonyms: ["deeds, not words"], antonyms: [], collocations: ["actions speak louder than words"],
      mistake: "비교급 louder (loud ✗).",
      usage: "사람의 진짜 모습은 말이 아니라 행동으로 드러난다.",
    },
    {
      id: "too-many-cooks", word: "too many cooks spoil the broth", ko: "사공이 많으면 배가 산으로 간다", ipa: "/ˌtuː ˌmeni ˈkʊks spɔɪl ðə ˈbrɒθ/", pos: "proverb", level: "C2",
      examples: [
        { en: "Ten people planned the party, and it was a disaster. Too many cooks spoil the broth.", ko: "열 명이 파티를 기획했더니 엉망이었어. 사공이 많으면 배가 산으로 가." },
        { en: "Let's keep the team small; too many cooks…", ko: "팀을 작게 유지하자. 사공이 많으면…" },
      ],
      synonyms: ["too many chiefs and not enough Indians (구식·논란 표현)"], antonyms: ["many hands make light work"], collocations: ["too many cooks"],
      mistake: "broth 대신 soup도 가끔 들리지만 원형은 broth.",
      usage: "관여하는 사람이 너무 많으면 일을 망친다.",
    },
    {
      id: "every-cloud", word: "every cloud has a silver lining", ko: "모든 구름 뒤엔 은빛 테두리가 있다 (전화위복)", ipa: "/ˌevri ˈklaʊd həz ə ˌsɪlvə ˈlaɪnɪŋ/", pos: "proverb", level: "C2",
      examples: [
        { en: "I lost my job, but I found a better one. Every cloud has a silver lining.", ko: "직장을 잃었지만 더 좋은 곳을 찾았어. 전화위복이지." },
        { en: "The silver lining is that we have more time together.", ko: "좋은 점은 함께할 시간이 더 생겼다는 거야." },
      ],
      synonyms: ["a blessing in disguise"], antonyms: [], collocations: ["a silver lining", "every cloud…"],
      mistake: "lining (line ✗).",
      usage: "나쁜 상황에도 좋은 면이 있다.",
    },
    {
      id: "rome-wasnt-built", word: "Rome wasn't built in a day", ko: "로마는 하루아침에 이루어지지 않았다", ipa: "/ˌrəʊm ˌwɒznt bɪlt ɪn ə ˈdeɪ/", pos: "proverb", level: "C2",
      examples: [
        { en: "Be patient with your English. Rome wasn't built in a day.", ko: "영어는 인내심을 가져. 로마는 하루아침에 이루어지지 않았어." },
        { en: "The new system will take time; Rome wasn't built in a day.", ko: "새 시스템은 시간이 걸릴 거야. 하루아침에 되진 않아." },
      ],
      synonyms: ["slow and steady wins the race", "good things take time"], antonyms: [], collocations: ["Rome wasn't built in a day"],
      mistake: "수동태 과거 wasn't built.",
      usage: "큰일은 시간이 걸리니 조급해하지 마라.",
    },
    {
      id: "better-late-than-never", word: "better late than never", ko: "늦더라도 안 하는 것보다 낫다", ipa: "/ˌbetə ˌleɪt ðən ˈnevə/", pos: "proverb", level: "C2",
      examples: [
        { en: "I've finally passed my driving test. Better late than never!", ko: "드디어 운전면허를 땄어. 늦어도 안 하는 것보단 낫지!" },
        { en: "He apologised a year later, but better late than never.", ko: "그는 1년 뒤에 사과했지만, 안 하는 것보다는 낫다." },
      ],
      synonyms: ["it's never too late"], antonyms: [], collocations: ["better late than never"],
      mistake: "동사 없는 생략형 고정.",
      usage: "늦게라도 하는 것이 아예 안 하는 것보다 낫다.",
    },
    {
      id: "simile", word: "simile", ko: "직유", ipa: "/ˈsɪməli/", pos: "noun", level: "C2",
      examples: [
        { en: "'As busy as a bee' is an example of a simile.", ko: "'벌처럼 바쁜'은 직유의 예다." },
        { en: "The poem is full of vivid similes.", ko: "그 시는 생생한 직유로 가득하다." },
      ],
      synonyms: ["comparison"], antonyms: [], collocations: ["use a simile", "a vivid simile"],
      mistake: "metaphor(은유)는 like/as 없이 비유.",
      usage: "like나 as를 써서 두 대상을 비교하는 비유법.",
    },
    {
      id: "as-cool-as-a-cucumber", word: "as cool as a cucumber", ko: "아주 침착한", ipa: "/əz ˌkuːl əz ə ˈkjuːkʌmbə/", pos: "simile", level: "C2",
      examples: [
        { en: "Everyone else panicked, but she stayed as cool as a cucumber.", ko: "다들 당황했지만 그녀는 아주 침착했다." },
        { en: "He walked into the exam as cool as a cucumber.", ko: "그는 아주 태연하게 시험장에 들어갔다." },
      ],
      synonyms: ["calm", "composed", "unflappable"], antonyms: ["flustered", "panicky"], collocations: ["stay as cool as a cucumber"],
      mistake: "단수 a cucumber.",
      usage: "어려운 상황에서도 매우 침착한.",
    },
    {
      id: "as-busy-as-a-bee", word: "as busy as a bee", ko: "몹시 바쁜", ipa: "/əz ˌbɪzi əz ə ˈbiː/", pos: "simile", level: "C2",
      examples: [
        { en: "She's been as busy as a bee all week.", ko: "그녀는 일주일 내내 몹시 바빴다." },
        { en: "The kitchen staff were as busy as bees.", ko: "주방 직원들은 정신없이 바빴다." },
      ],
      synonyms: ["very busy", "rushed off your feet"], antonyms: ["idle"], collocations: ["as busy as a bee"],
      mistake: "as … as (like ✗).",
      usage: "벌처럼 쉴 새 없이 바쁜.",
    },
    {
      id: "as-clear-as-mud", word: "as clear as mud", ko: "도통 알 수 없는 (반어)", ipa: "/əz ˌklɪər əz ˈmʌd/", pos: "simile", level: "C2",
      examples: [
        { en: "The instructions were as clear as mud.", ko: "설명서는 도통 알 수가 없었다." },
        { en: "'Is that clear?' 'As clear as mud!'", ko: "'이해됐어?' '전혀!'" },
      ],
      synonyms: ["confusing", "baffling"], antonyms: ["crystal clear"], collocations: ["as clear as mud"],
      mistake: "반어적 직유 (의미는 '불명확한').",
      usage: "전혀 명확하지 않은 (유머러스한 반어).",
    },
    {
      id: "as-fit-as-a-fiddle", word: "as fit as a fiddle", ko: "아주 건강한", ipa: "/əz ˌfɪt əz ə ˈfɪdl/", pos: "simile", level: "C2",
      examples: [
        { en: "My grandfather is ninety, but he's as fit as a fiddle.", ko: "할아버지는 아흔이시지만 정정하시다." },
        { en: "After the holiday, I feel as fit as a fiddle.", ko: "휴가 후에 아주 건강해진 느낌이야." },
      ],
      synonyms: ["in great shape", "hale and hearty"], antonyms: ["under the weather"], collocations: ["as fit as a fiddle"],
      mistake: "fiddle = 바이올린의 구어.",
      usage: "몸 상태가 아주 좋은.",
    },
    {
      id: "like-a-fish-out-of-water", word: "like a fish out of water", ko: "물 밖에 나온 물고기처럼 (어색한)", ipa: "/laɪk ə ˌfɪʃ aʊt əv ˈwɔːtə/", pos: "simile", level: "C2",
      examples: [
        { en: "At the formal dinner, I felt like a fish out of water.", ko: "격식 있는 만찬에서 나는 어색하기 짝이 없었다." },
        { en: "He was like a fish out of water in the big city.", ko: "그는 대도시에서 물 밖의 물고기 같았다." },
      ],
      synonyms: ["out of place", "out of your element"], antonyms: ["in your element"], collocations: ["feel like a fish out of water"],
      mistake: "feel like + 명사.",
      usage: "낯선 환경에서 불편하고 어색한.",
    },
  ],
};
