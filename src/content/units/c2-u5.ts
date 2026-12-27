import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u5";

const SWIFT =
  "How satire works: Jonathan Swift's 'A Modest Proposal' (1729)\nIn 1729, the Irish writer Jonathan Swift, best known today as the author of Gulliver's Travels, published a short pamphlet with a long title. It is usually known simply as 'A Modest Proposal'. In it, a calm, reasonable-sounding narrator describes the terrible poverty of Ireland, where many families could not afford to feed their children. He then offers his solution: the children of the poor should be sold as food to the rich.\nThe narrator presents this idea in the dry language of an economist. He calculates costs and profits, suggests recipes and argues that the scheme would reduce poverty, improve marriages and benefit the national economy. He even assures the reader that he has been told that a young healthy child is 'a most delicious, nourishing and wholesome food'.\nOf course, Swift did not mean a word of it. The proposal is a piece of satire: it uses exaggeration and irony to attack a real target. That target was the cold, calculating attitude of wealthy landlords and politicians who treated the Irish poor as numbers rather than people. By taking that attitude to its logical, monstrous conclusion, Swift forced his readers to see how inhuman it already was.\nThe essay's power lies in its tone. At no point does the narrator wink at the reader or admit that he is joking. This deadpan delivery is precisely what makes the piece so disturbing, and so funny. Readers who take it literally miss the point entirely; readers who understand the irony are left uncomfortable, because they recognise that the 'modest' proposal is only slightly more extreme than the policies of the day.\nNearly three centuries later, 'A Modest Proposal' is still taught as a model of satire, and the phrase itself has become shorthand for any outrageous suggestion made with a straight face.";

export const c2u5: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Humour vocabulary", titleKo: "유머 어휘",
      objective: "유머의 종류와 전달 방식을 설명하는 어휘(deadpan, wit, punchline, satire, slapstick, self-deprecating)를 익힙니다.",
      vocabIds: ["deadpan", "wit", "punchline", "satire", "slapstick", "self-deprecating"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:deadpan"], prompt: "She told the joke with a completely straight face. Her delivery was ___.",
          options: [
            { text: "deadpan", why: "정답. 무표정하게 진지한 척하는." },
            { text: "slapstick", why: "slapstick은 몸개그입니다." },
            { text: "hysterical", why: "hysterical은 지나치게 흥분한 상태입니다." },
          ],
          answer: 0,
          feedback: fb("deadpan = 무표정한 (유머).", "Her delivery was deadpan.", "영국 유머의 특징.", "deadpan humour", "무표정 유머"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:punchline"], sentence: "He forgot the ___, so the joke fell flat.",
          answers: ["punchline", "punch line"], traps: { headline: "headline은 기사 제목입니다.", deadline: "deadline은 마감입니다." },
          feedback: fb("punchline = 농담의 결정적 한마디.", "He forgot the punchline, so the joke fell flat.", "fall flat = 반응이 없다.", "fall flat", "썰렁해지다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:self-deprecating"], prompt: "'I'm so bad at directions, I once got lost in my own house.' This humour is ___.",
          options: [
            { text: "self-deprecating", why: "정답. 자기 비하 유머." },
            { text: "self-confident", why: "자신감 있는은 반대 뉘앙스입니다." },
            { text: "satirical", why: "satire는 사회나 권력을 겨냥합니다." },
          ],
          answer: 0,
          feedback: fb("self-deprecating = 자신을 낮추는.", "His self-deprecating humour made him likeable.", "영국 문화에서 특히 흔함.", "self-deprecating humour", "자기 비하 유머"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:wit"], sentence: "Oscar Wilde was famous for his witty.",
          answers: ["Oscar Wilde was famous for his wit"],
          feedback: fb("명사 wit / 형용사 witty.", "Oscar Wilde was famous for his wit.", "his + 명사.", "a sharp wit", "날카로운 재치"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:satire"], sentence: "The programme is a ___ of modern politics, mocking politicians' empty promises.",
          answers: ["satire", "parody", "send-up"], traps: { satyr: "satyr는 그리스 신화의 반인반수입니다.", sartire: "철자는 satire입니다." },
          feedback: fb("satire = 풍자.", "The programme is a satire of modern politics.", "형용사 satirical.", "political satire", "정치 풍자"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:slapstick"], ko: "아이들은 사람들이 바나나 껍질에 미끄러지는 몸개그를 좋아한다.",
          words: ["Children", "love", "slapstick", "where", "people", "slip", "on", "banana", "skins"], answers: ["Children love slapstick where people slip on banana skins"],
          feedback: fb("slapstick = 몸개그.", "Children love slapstick where people slip on banana skins.", "찰리 채플린.", "slapstick comedy", "슬랩스틱 코미디"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:deadpan", "vocab:wit"], source: "그의 무표정한 재치 덕분에 청중은 웃음을 멈추지 못했다.",
          answers: ["Thanks to his deadpan wit, the audience couldn't stop laughing", "His deadpan wit kept the audience laughing", "Thanks to his deadpan wit, the audience could not stop laughing", "His deadpan wit meant the audience couldn't stop laughing", "Because of his deadpan wit, the audience couldn't stop laughing"],
          feedback: fb("deadpan wit.", "Thanks to his deadpan wit, the audience couldn't stop laughing.", "can't stop + -ing.", "couldn't stop laughing", "웃음을 멈출 수 없었다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Understatement and overstatement", titleKo: "절제와 과장",
      objective: "부정 + 반대어로 말하는 절제 표현(not bad, not exactly cheap, a bit of a problem)과 과장 표현(I've told you a million times, I'm starving)의 구조와 효과를 이해하고, 상황에 맞게 사용합니다.",
      grammarTopicId: "understatement-overstatement",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:understatement-overstatement"], prompt: "A hurricane destroyed half the town. A British resident says: 'It was a bit windy.' This is ___.",
          options: [
            { text: "understatement for comic effect", why: "정답. 심각한 일을 일부러 작게 말함." },
            { text: "an accurate description", why: "실제 상황보다 훨씬 약하게 표현했습니다." },
            { text: "overstatement", why: "과장이 아니라 축소입니다." },
          ],
          answer: 0,
          feedback: fb("understatement = 절제 표현.", "It was a bit windy. (hurricane)", "영국식 유머의 핵심.", "a bit", "약간"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:understatement-overstatement"], sentence: "The restaurant was ___ exactly cheap: dinner cost £200.",
          answers: ["not"], traps: { "very": "very exactly cheap은 성립하지 않습니다.", "so": "not exactly가 정형 절제 표현입니다." },
          feedback: fb("not exactly + 형용사 = 전혀 ~하지 않다 (완곡).", "It was not exactly cheap.", "litotes(곡언법).", "not exactly", "그다지 ~하지 않은"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:understatement-overstatement"], sentence: "I've told you a million time to close the door!",
          answers: ["I've told you a million times to close the door!", "I've told you a million times to close the door", "I have told you a million times to close the door!"],
          feedback: fb("a million times (복수).", "I've told you a million times to close the door!", "과장 = 짜증 표현.", "a million times", "백만 번"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:understatement-overstatement"], instruction: "Rewrite as understatement using 'not … the best'.", source: "The film was terrible.",
          answers: ["The film wasn't the best", "The film was not the best", "It wasn't the best film", "The film wasn't the best I've seen", "That wasn't the best film"],
          feedback: fb("부정 + 반대 의미 = 완곡한 비판.", "The film wasn't the best.", "직설 비판보다 부드러움.", "not the best", "최고는 아닌"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:understatement-overstatement"], prompt: "Which is an example of overstatement (hyperbole)?",
          options: [
            { text: "This bag weighs a ton!", why: "정답. 과장법." },
            { text: "This bag is rather heavy.", why: "rather heavy는 오히려 차분하게 줄여 말한 표현입니다. 과장은 가방이 1톤이라고 하는 것입니다." },
            { text: "This bag weighs five kilos.", why: "5킬로그램은 사실 그대로입니다. 과장은 가방이 1톤이라고 하는 것입니다." },
          ],
          answer: 0,
          feedback: fb("hyperbole = 과장.", "This bag weighs a ton!", "강조·유머 효과.", "weigh a ton", "엄청 무겁다"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:understatement-overstatement"], ko: "우리에게 약간 문제가 생긴 것 같아. (실은 심각함)",
          words: ["I", "think", "we", "might", "have", "a", "bit", "of", "a", "problem"], answers: ["I think we might have a bit of a problem"],
          feedback: fb("a bit of a + 명사 = 완곡.", "I think we might have a bit of a problem.", "영화 속 위기 장면의 단골 대사.", "a bit of a problem", "약간의 문제"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:understatement-overstatement"], source: "(절제 표현으로) 시험 결과가 기대만큼 좋지는 않았어. (실은 낙제)",
          answers: ["The exam didn't go quite as well as I'd hoped", "The exam didn't go quite as well as I had hoped", "The exam results weren't quite what I'd hoped for", "My exam didn't go quite as well as I'd hoped", "The exam didn't go as well as I'd hoped"],
          feedback: fb("not quite as … as hoped.", "The exam didn't go quite as well as I'd hoped.", "실패를 부드럽게.", "go well", "잘 되다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: comic timing", titleKo: "발음: 코믹 타이밍",
      objective: "농담에서 결정적 한마디(punchline) 앞의 멈춤, 무표정(deadpan) 전달의 평평한 억양, 과장 표현의 넓은 음역을 연습해 유머를 효과적으로 전달합니다.",
      pronunciationId: "comic-timing",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:comic-timing"], prompt: "Where should a short pause usually go when telling a joke?",
          options: [
            { text: "Just before the punchline", why: "정답. 기대감을 높임." },
            { text: "After every word", why: "단어마다 쉬면 리듬이 깨집니다. 웃음이 터지는 말(punchline) 바로 앞에서 한 번만 쉬세요." },
            { text: "Nowhere; jokes should be told as fast as possible", why: "타이밍이 유머의 핵심입니다." },
          ],
          answer: 0,
          feedback: fb("punchline 앞 멈춤.", "… and the doctor said | (pause) | 'Next!'", "기대 → 반전.", "timing is everything", "타이밍이 전부다"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:comic-timing", "speaking"],
          target: "I'm on a seafood diet. I see food, and I eat it.",
          feedback: fb("멈춤 + 말장난 (seafood / see food).", "i'm on a SEAfood DIet | (pause) | i SEE FOOD | and i EAT it", "두 번째 문장을 천천히.", "see food", "음식을 보다"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:comic-timing", "listening"],
          audio: "My flat is so small that when I order a pizza, I have to go outside to open the box.",
          options: ["Exaggeration for comic effect", "A serious complaint to a landlord", "A description of a pizza shop"], answers: ["Exaggeration for comic effect"],
          feedback: fb("so … that 과장 유머.", "my FLAT is SO SMALL | that … i have to go OUTside to OPen the BOX", "punchline은 마지막.", "so small that", "너무 작아서"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:comic-timing"], prompt: "How is a deadpan joke usually delivered?",
          options: [
            { text: "In a flat, serious voice, without laughing", why: "정답. 진지한 척이 웃음을 만듦." },
            { text: "With loud laughter before the punchline", why: "스스로 웃으면 효과가 줄어듭니다." },
            { text: "In a high, excited voice", why: "그것은 과장 전달 방식입니다." },
          ],
          answer: 0,
          feedback: fb("deadpan = 평평한 억양 + 무표정.", "(flat) i LOVE MONdays", "웃지 않기.", "keep a straight face", "웃음을 참다"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:comic-timing", "speaking"],
          target: "I'm not saying the meeting was long, but I arrived young and left with grey hair.",
          feedback: fb("I'm not saying … but 구조 + 멈춤.", "i'm NOT SAYing the MEETing was LONG | but | i arRIVED YOUNG | and LEFT with GREY HAIR", "과장 punchline.", "I'm not saying … but", "~라는 건 아니지만"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:comic-timing", "listening"],
          audio: "Well, that went well.",
          answers: ["Well, that went well.", "Well, that went well", "Well that went well"],
          feedback: fb("평평한 어조 = 반어 (실패했다는 뜻).", "WELL | that went WELL (flat)", "deadpan 반어.", "that went well", "잘됐네(반어)"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Tell a funny story", titleKo: "말하기: 웃긴 이야기",
      objective: "자신이 겪은 우스운 일을 설정-전개-반전 구조로 이야기하며, 과장·절제·타이밍을 활용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:understatement-overstatement"],
          target: "So there I was, in a job interview, with coffee all over my shirt.",
          feedback: fb("So there I was = 이야기 도입 정형.", "SO THERE i WAS | in a JOB INterview | with COFfee ALL over my SHIRT", "장면 설정.", "so there I was", "그래서 나는 거기 있었지"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:understatement-overstatement"],
          target: "Friend: What happened next?", promptKo: "과장 표현으로 상황을 이어 가세요 (a million / literally / the size of / I nearly died).",
          requirements: [
            { pattern: "\\b(million|thousand|literally|the size of|nearly died|forever|ages|huge|enormous|tons? of)\\b", label: "과장 표현" },
          ],
          feedback: fb("과장 = 생생함.", "The interviewer stared at the stain for what felt like a million years.", "for what felt like = ~처럼 느껴진.", "what felt like", "~처럼 느껴진"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:understatement-overstatement"],
          target: "Friend: Did you get the job?", promptKo: "절제 표현으로 결과를 말하세요 (not exactly / a bit of / not the best).",
          requirements: [
            { pattern: "\\b(not exactly|a bit of|not the best|not quite|didn't exactly|wasn't exactly|not my finest)\\b", label: "절제 표현" },
          ],
          feedback: fb("절제 = 웃음 포인트.", "Let's just say it wasn't exactly my finest hour.", "not my finest hour = 최악의 순간.", "not my finest hour", "최고의 순간은 아니었지"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:self-deprecating"],
          target: "Friend: That's so embarrassing!", promptKo: "자기 비하 유머로 마무리하세요.",
          requirements: [
            { pattern: "\\b(i'm|i am|i was|me|my)\\b", label: "자기 언급" },
          ],
          feedback: fb("자기 비하로 마무리.", "I know. On the bright side, at least they'll remember me!", "on the bright side = 좋게 보면.", "on the bright side", "좋게 생각하면"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which ending keeps a funny story light?",
          options: [
            { text: "Anyway, I didn't get the job, but I did get a new shirt.", why: "정답. 반전 + 가벼운 마무리." },
            { text: "And then I cried for three weeks and never recovered.", why: "분위기가 지나치게 무거워집니다." },
            { text: "That's it. Nothing else happened.", why: "punchline이 없습니다." },
          ],
          answer: 0,
          feedback: fb("마지막에 작은 반전.", "I didn't get the job, but I did get a new shirt.", "강조의 did.", "did get", "정말로 얻었다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Wordplay", titleKo: "말장난 어휘",
      objective: "말장난의 종류(pun, play on words, double entendre, malapropism, spoonerism)와 tongue-in-cheek 같은 표현을 익히고 예를 분석합니다.",
      vocabIds: ["pun", "play-on-words", "double-entendre", "malapropism", "spoonerism", "tongue-in-cheek"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:pun"], prompt: "'I used to be a banker, but I lost interest.' The joke is a ___.",
          options: [
            { text: "pun", why: "정답. interest = 관심 / 이자." },
            { text: "spoonerism", why: "spoonerism은 첫소리를 바꾸는 말실수입니다." },
            { text: "malapropism", why: "malapropism은 비슷한 소리의 단어를 잘못 쓰는 것입니다." },
          ],
          answer: 0,
          feedback: fb("pun = 동음이의·다의어 말장난.", "I lost interest. (관심 / 이자)", "groan(신음)을 유발하는 유머.", "make a pun", "말장난을 하다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:tongue-in-cheek"], sentence: "His 'guide to being lazy' was written tongue-in-___, not as serious advice.",
          answers: ["cheek"], traps: { mouth: "정형 표현은 tongue-in-cheek입니다.", chin: "tongue-in-cheek (뺨)." },
          feedback: fb("tongue-in-cheek = 반농담조의.", "It was written tongue-in-cheek.", "진지한 척하는 농담.", "a tongue-in-cheek remark", "농담조의 말"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:malapropism"], prompt: "'He's the pineapple of politeness' (instead of 'pinnacle'). This is a ___.",
          options: [
            { text: "malapropism", why: "정답. 비슷한 소리의 엉뚱한 단어 사용." },
            { text: "pun", why: "의도된 말장난이 아니라 실수입니다." },
            { text: "metaphor", why: "일부러 빗댄 은유가 아닙니다. 소리가 비슷한 pinnacle을 잘못 바꿔 쓴 말실수입니다." },
          ],
          answer: 0,
          feedback: fb("malapropism: 셰리든 희곡의 Mrs Malaprop에서.", "the pineapple (pinnacle) of politeness", "『The Rivals』(1775)의 대사.", "malapropism", "말 오용"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:play-on-words"], sentence: "The headline was a clever play of words.",
          answers: ["The headline was a clever play on words"],
          feedback: fb("a play on words (on).", "The headline was a clever play on words.", "pun과 비슷.", "a play on words", "말장난"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:spoonerism"], sentence: "Saying 'You have hissed all my mystery lectures' instead of 'missed all my history lectures' is a ___.",
          answers: ["spoonerism"], traps: { malapropism: "malapropism은 단어를 잘못 고르는 것이고, 첫소리를 맞바꾸는 것은 spoonerism.", pun: "의도된 말장난이 아니라 소리 바꿈 실수입니다." },
          feedback: fb("spoonerism = 첫소리 교환.", "missed my history → hissed my mystery", "옥스퍼드 교수 Spooner의 이름에서.", "spoonerism", "두음 전환"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:double-entendre"], ko: "그 코미디언의 농담은 이중 의미로 가득했다.",
          words: ["The", "comedian's", "jokes", "were", "full", "of", "double", "entendres"], answers: ["The comedian's jokes were full of double entendres"],
          feedback: fb("double entendre = 이중 의미 (종종 성적 함의).", "The comedian's jokes were full of double entendres.", "프랑스어 차용.", "double entendre", "이중 의미"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:pun"], source: "그 광고 문구는 브랜드 이름을 이용한 영리한 말장난이다.",
          answers: ["The slogan is a clever pun on the brand name", "The advertising slogan is a clever play on the brand name", "The slogan is a clever play on words using the brand name", "The ad slogan is a clever pun on the brand name", "The slogan is a clever pun based on the brand name"],
          feedback: fb("a pun on + 명사.", "The slogan is a clever pun on the brand name.", "a play on + 명사도 가능.", "a pun on", "~을 이용한 말장난"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Implicature", titleKo: "함축",
      objective: "문장의 문자적 의미와 화자가 함축하는 의미(implicature)를 구별합니다. 'Some students passed'(→ 전부는 아님), 추천서의 'He has excellent handwriting'(→ 다른 장점은 없음)처럼 그라이스의 대화 격률에 기반한 함축을 해석합니다.",
      grammarTopicId: "implicature",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:implicature"], prompt: "A: 'Did everyone pass the exam?' B: 'Some of them did.' What does B imply?",
          options: [
            { text: "Not all of them passed", why: "정답. 'some'은 '전부는 아님'을 함축." },
            { text: "All of them passed", why: "전부라면 'yes'나 'all'이라고 했을 것입니다." },
            { text: "Nobody passed", why: "Some did라고 했으니 합격한 사람이 있습니다. all 대신 some을 골라 '모두는 아니다'를 암시합니다." },
          ],
          answer: 0,
          feedback: fb("양의 격률: 필요한 만큼 말하기.", "Some of them did. (→ not all)", "scalar implicature.", "implicature", "함축"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:implicature"], sentence: "A reference letter says only: 'He was always punctual and has very neat ___.' The writer implies he was not a strong candidate.",
          answers: ["handwriting"], traps: { hand: "정형 예시는 neat handwriting입니다.", writings: "handwriting(필체)." },
          feedback: fb("관련성 결여 → 부정적 함축.", "He has very neat handwriting. (→ nothing else good to say)", "그라이스의 고전적 예.", "damn with faint praise", "칭찬하는 척 깎아내리다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:implicature"], sentence: "When she said 'It's cold in here', she literally meant 'please close the window'.",
          answers: ["When she said 'It's cold in here', she implied 'please close the window'", "When she said 'It's cold in here', she meant 'please close the window'", "When she said 'It's cold in here', she was implying 'please close the window'"],
          feedback: fb("literally ✗ → implied (함축).", "she implied 'please close the window'", "간접 요청.", "imply", "함축하다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:implicature"], instruction: "Say what B implies, starting 'B implies that'.", source: "A: 'Is the new manager any good?' B: 'Well, she's very punctual.'",
          answers: ["B implies that the new manager is not very good", "B implies that she isn't very good", "B implies that the new manager isn't very good", "B implies that she is not a good manager", "B implies that she isn't a good manager"],
          feedback: fb("관련 없는 칭찬 = 부정적 함축.", "B implies that the new manager isn't very good.", "Well 망설임도 단서.", "imply that", "~임을 함축하다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:implicature"], prompt: "A: 'Are you coming to the party?' B: 'I have an exam tomorrow morning.' What does B mean?",
          options: [
            { text: "Probably not", why: "정답. 관련성의 격률로 거절을 함축." },
            { text: "Yes, definitely", why: "시험 언급은 참석하기 어렵다는 이유입니다." },
            { text: "B doesn't understand the question", why: "질문에 간접적으로 답하고 있습니다." },
          ],
          answer: 0,
          feedback: fb("간접 거절.", "I have an exam tomorrow morning. (→ No)", "이유 = 답.", "an indirect refusal", "간접 거절"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:implicature"], ko: "그녀는 그 계획이 실패할 것이라고 직접 말하지는 않았지만 그렇게 암시했다.",
          words: ["She", "didn't", "say", "the", "plan", "would", "fail,", "but", "she", "implied", "it"], answers: ["She didn't say the plan would fail, but she implied it"],
          feedback: fb("say vs imply.", "She didn't say the plan would fail, but she implied it.", "명시 vs 함축.", "imply", "암시하다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:implicature"], source: "듣는 사람은 함축을 추론하고, 말하는 사람은 그것을 암시한다.",
          answers: ["The listener infers the implication, and the speaker implies it", "Listeners infer implications, and speakers imply them", "The listener infers what the speaker implies", "The listener infers the meaning and the speaker implies it", "The hearer infers the implication, and the speaker implies it"],
          feedback: fb("imply(화자) vs infer(청자).", "The listener infers what the speaker implies.", "혼동 주의.", "infer", "추론하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a satirical text", titleKo: "읽기: 풍자 글",
      objective: "조너선 스위프트의 「겸손한 제안」(1729)을 설명하는 글을 읽고, 풍자가 과장, 아이러니, 무표정한 어조로 실제 대상을 공격하는 방식을 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:satire"], passage: SWIFT, question: "What does the narrator of 'A Modest Proposal' suggest?",
          options: [
            { text: "That the children of the poor be sold as food to the rich", why: "정답 (풍자적 제안)." },
            { text: "That the rich give money to the poor", why: "그것은 스위프트가 실제로 바랐을 수 있는 방향이지만 화자의 제안은 아닙니다." },
            { text: "That poor families move to England", why: "이사하자는 말은 없습니다. offers his solution 뒤의 충격적인 제안이 답입니다." },
          ],
          answer: 0,
          feedback: fb("충격적 제안 = 풍자 장치.", "the children of the poor should be sold as food to the rich", "should be sold (가정법적 제안).", "a modest proposal", "겸손한 제안"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:deadpan"], passage: SWIFT, question: "How does the narrator present his idea?",
          options: [
            { text: "In the calm, dry language of an economist", why: "정답." },
            { text: "With jokes and laughter", why: "화자는 농담하는 티를 내지 않습니다." },
            { text: "In an angry, emotional speech", why: "본문은 calm, reasonable-sounding이라고 합니다." },
          ],
          answer: 0,
          feedback: fb("dry = 건조한, 감정 없는.", "the dry language of an economist", "어조와 내용의 충돌.", "dry humour", "건조한 유머"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:satire"], passage: SWIFT, question: "What was Swift's real target?",
          options: [
            { text: "The cold, calculating attitude of the wealthy towards the poor", why: "정답." },
            { text: "Irish cooking", why: "음식은 풍자의 수단일 뿐입니다." },
            { text: "Economists in general", why: "본문은 부유한 지주와 정치인을 대상으로 지목합니다." },
          ],
          answer: 0,
          feedback: fb("풍자의 대상 = 실제 사회 문제.", "the cold, calculating attitude of wealthy landlords and politicians", "treat as numbers.", "landlord", "지주"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:deadpan"], passage: SWIFT, question: "Why is the 'deadpan delivery' important?",
          options: [
            { text: "Because the narrator never admits he is joking, which makes the piece disturbing and funny", why: "정답." },
            { text: "Because it makes the essay easier to read", why: "본문은 효과를 불편함과 웃음으로 설명합니다." },
            { text: "Because Swift was a serious economist", why: "스위프트는 작가였습니다." },
          ],
          answer: 0,
          feedback: fb("At no point does the narrator wink …", "This deadpan delivery is precisely what makes the piece so disturbing, and so funny.", "부정어 도치 At no point.", "wink at", "~에게 윙크하다(눈치 주다)"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:implicature"], passage: SWIFT, question: "Why are readers who understand the irony left 'uncomfortable'?",
          options: [
            { text: "They see that the proposal is only slightly more extreme than real policies", why: "정답." },
            { text: "They think Swift really wanted to eat children", why: "아이러니를 이해한 독자는 그렇게 생각하지 않습니다." },
            { text: "The essay is too long", why: "본문은 short pamphlet이라고 합니다." },
          ],
          answer: 0,
          feedback: fb("함축된 비판.", "only slightly more extreme than the policies of the day", "of the day = 당대의.", "of the day", "당시의"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: SWIFT, question: "What does the phrase 'a modest proposal' mean today?",
          options: [
            { text: "An outrageous suggestion made with a straight face", why: "정답." },
            { text: "A small, sensible idea", why: "문자적 의미와 반대로 쓰입니다." },
            { text: "A marriage proposal", why: "proposal에 청혼이라는 뜻도 있지만, 여기서는 진지한 얼굴로 내놓는 터무니없는 제안입니다." },
          ],
          answer: 0,
          feedback: fb("shorthand for = ~의 대명사.", "shorthand for any outrageous suggestion made with a straight face", "with a straight face = 진지한 얼굴로.", "with a straight face", "정색하고"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: stand-up comedy", titleKo: "듣기: 스탠드업 코미디",
      objective: "연습용 가상 스탠드업 코미디를 듣고, 과장, 절제, 말장난, 함축이 어떻게 웃음을 만드는지 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:understatement-overstatement"],
          audio: "(practice comedy) My landlord said he'd fix the heating 'soon'. That was in 2019.",
          options: ["The landlord has not fixed it for years.", "The heating was fixed quickly.", "The comedian loves the landlord."], answers: ["The landlord has not fixed it for years."],
          feedback: fb("'soon' + 날짜 = 반어.", "he'd FIX the HEATing SOON | (pause) | that was in twenty NINETEEN", "함축된 불만.", "fix the heating", "난방을 고치다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:pun"],
          audio: "I told my friend a joke about paper. It was tearable.",
          answers: ["I told my friend a joke about paper. It was tearable.", "I told my friend a joke about paper. It was tearable", "I told my friend a joke about paper. It was terrible."],
          feedback: fb("tearable(찢을 수 있는) / terrible(끔찍한).", "it was TEARable", "동음 말장난.", "tear paper", "종이를 찢다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:implicature"],
          audio: "My mother asked if I'd eaten. I said I'd had a coffee. She asked again, slowly.",
          options: ["She meant a coffee isn't a real meal.", "She didn't hear the answer.", "She wanted a coffee too."], answers: ["She meant a coffee isn't a real meal."],
          feedback: fb("다시 천천히 묻기 = 불만족 함축.", "she ASKED aGAIN | SLOWly", "행동의 함축.", "ask again", "다시 묻다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:self-deprecating"],
          audio: "I'm not saying I'm unfit, but my smartwatch keeps asking if I'm still alive.",
          answers: ["I'm not saying I'm unfit, but my smartwatch keeps asking if I'm still alive.", "I'm not saying I'm unfit, but my smartwatch keeps asking if I'm still alive", "I'm not saying I'm unfit but my smartwatch keeps asking if I'm still alive"],
          feedback: fb("자기 비하 + 과장.", "i'm NOT SAYing i'm unFIT | but my SMARTwatch keeps ASKing if i'm STILL aLIVE", "I'm not saying … but.", "unfit", "체력이 약한"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:comic-timing"],
          audio: "I love camping. Nothing says 'relaxing holiday' like sleeping on a rock in the rain.",
          options: ["The comedian does not enjoy camping.", "The comedian thinks rocks are comfortable.", "The comedian is giving camping advice."], answers: ["The comedian does not enjoy camping."],
          feedback: fb("Nothing says X like Y = 반어.", "NOTHing says reLAXing HOLiday | like SLEEPing on a ROCK | in the RAIN", "반어적 칭찬.", "nothing says … like …", "~만큼 …한 건 없지(반어)"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:understatement-overstatement"],
          target: "Friend: How was your camping trip?", promptKo: "과장이나 절제, 반어를 이용해 유머러스하게 답하세요.",
          requirements: [
            { pattern: "\\b(not exactly|a bit|million|literally|nothing says|loved every|absolutely|thrilling|delightful|lovely|wonderful)\\b", label: "유머 장치" },
          ],
          feedback: fb("반어·과장.", "Oh, it was lovely. It only rained for, ooh, every single minute.", "반어 + 과장 결합.", "every single minute", "매 순간"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a humorous column", titleKo: "쓰기: 유머 칼럼",
      objective: "일상의 작은 불편(지하철 출근, 단체 대화방, 운동 앱 등)을 주제로 짧은 유머 칼럼을 씁니다. 과장, 절제, 자기 비하, 반어를 활용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which opening line works best for a humorous column?",
          options: [
            { text: "There are two kinds of people in this world: those who reply to group chats, and me.", why: "정답. 기대를 비트는 구조 + 자기 비하." },
            { text: "Group chats are a type of messaging service.", why: "사실 진술일 뿐 유머가 없습니다." },
            { text: "I will now write a funny column.", why: "웃기겠다고 예고하면 기대만 높아지고 재미가 없습니다. 첫 줄부터 예상을 비트는 말로 시작하세요." },
          ],
          answer: 0,
          feedback: fb("there are two kinds of people … 비틀기.", "those who reply to group chats, and me.", "예상 밖 결말.", "two kinds of people", "두 종류의 사람"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:understatement-overstatement"], instruction: "Rewrite as hyperbole.", source: "The group chat has a lot of messages.",
          answers: ["The group chat has about a million messages", "The group chat has a million messages", "The group chat has roughly a million unread messages", "The group chat has a thousand messages", "The group chat has about ten thousand messages"],
          feedback: fb("과장 = 숫자 부풀리기.", "The group chat has about a million messages.", "about이 오히려 웃음.", "a million", "백만 개"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:understatement-overstatement", "vocab:self-deprecating", "grammar:implicature"],
          prompt: "Write a short humorous column (150–190 words) about a small everyday annoyance.",
          promptKo: "일상의 작은 불편에 관한 유머 칼럼을 150~190단어로 쓰세요. 과장(a million / literally / the size of …) 1회 이상, 절제(not exactly / a bit of / not the best) 1회 이상, 자기 비하(I / me / my) 표현, 반어 또는 함축(Nothing says … like / I'm not saying …, but …) 1회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(million|thousand|literally|the size of|forever|ages|a ton|tons)\\b", label: "과장" },
            { pattern: "\\b(not exactly|a bit of|not the best|not quite|slightly|not my finest)\\b", label: "절제" },
            { pattern: "\\b(nothing says|i'm not saying|i am not saying|which is fine|what could possibly go wrong|of course)\\b", label: "반어·함축" },
          ],
          sample: "There are two kinds of people in this world: those who reply to group chats promptly, and me.\nIt starts innocently enough. Someone in the family chat posts a photo of their lunch. By the time I check my phone, there are approximately a million new messages, three polls and a heated debate about whether Grandma's birthday dinner should be Korean or Italian.\nI'm not saying my family talks a lot, but my phone now sighs when it sees their names. I scroll up, and up, and up, trying to find out what I've agreed to. It is not exactly a relaxing experience.\nThe real problem is that once you fall behind, you can never catch up. Answering a question from two hours ago feels like replying to a letter from the eighteenth century. Nothing says 'I love you' like a thumbs-up emoji sent four days late.\nSo I've developed a strategy. I wait until someone asks me a direct question, then I reply 'Sounds great!' and hope for the best. What could possibly go wrong? Well, I am now hosting Grandma's birthday dinner. For twenty people. Literally.",
          feedback: fb("자기 비하 도입 → 과장 → 반어 → 반전 결말.", "Nothing says 'I love you' like a thumbs-up emoji sent four days late.", "짧은 문장으로 punchline.", "hope for the best", "잘되길 바라다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "British vs American humour and usage", titleKo: "영국·미국식 유머와 어법",
      objective: "영국식 유머의 절제·반어와 미국식 유머의 직설·과장 경향을 이해하고, 같은 단어가 다르게 해석되는 예(quite good, not bad, brilliant)를 구별합니다.",
      grammarTopicId: "british-american-humour",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:british-american-humour"], prompt: "A British manager says your report is 'quite good'. What do they most likely mean?",
          options: [
            { text: "It's fairly good, but not excellent", why: "정답. 영국 영어의 quite + 칭찬 형용사 = 그럭저럭." },
            { text: "It's extremely good", why: "미국 영어에서는 그렇게 들릴 수 있지만 영국식은 다소 약합니다." },
            { text: "It's very bad", why: "부정적 평가는 아닙니다." },
          ],
          answer: 0,
          feedback: fb("BrE quite good = 꽤 괜찮은 / AmE quite good = 아주 좋은.", "It's quite good. (BrE: fairly good)", "억양에 따라서도 달라짐.", "quite", "꽤, 상당히"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:british-american-humour"], sentence: "In British understatement, 'That's ___ bad' can actually mean 'That's very good'.",
          answers: ["not"], traps: { "very": "'very bad'는 그냥 나쁘다는 뜻입니다.", "so": "'not bad'가 정형 절제 표현입니다." },
          feedback: fb("not bad = 꽤 좋은 (영국식 칭찬).", "Not bad at all!", "부정 + 부정 = 긍정.", "not bad at all", "아주 괜찮은"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:british-american-humour"], sentence: "When the train was cancelled again, he said 'Brilliant' because he was really happy.",
          answers: ["When the train was cancelled again, he said 'Brilliant' because he was really annoyed", "When the train was cancelled again, he said 'Brilliant' sarcastically", "When the train was cancelled again, he said 'Brilliant' because he was annoyed"],
          feedback: fb("나쁜 상황 + Brilliant = 반어.", "He said 'Brilliant' because he was really annoyed.", "영국식 반어의 전형.", "brilliant (ironic)", "잘됐네(반어)"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:british-american-humour"], instruction: "Rewrite in a more British, understated way using 'a bit'.", source: "This weather is absolutely awful!",
          answers: ["This weather is a bit grim", "The weather's a bit grim", "This weather is a bit miserable", "This weather is a bit much", "It's a bit grim out there"],
          feedback: fb("과장 → 절제.", "This weather is a bit grim.", "grim = 우중충한 (영국 구어).", "a bit grim", "좀 우울한"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:british-american-humour"], prompt: "Which response is more typical of American enthusiasm?",
          options: [
            { text: "That's awesome! Great job!", why: "정답. 직설적이고 열정적인 칭찬." },
            { text: "Well, it's not the worst thing I've ever seen.", why: "영국식 절제(혹은 비꼼)에 가깝습니다." },
            { text: "Mustn't grumble.", why: "영국식 체념 표현입니다." },
          ],
          answer: 0,
          feedback: fb("미국식 = 직설적 긍정.", "That's awesome! Great job!", "문화 차이 이해.", "great job", "잘했어"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:british-american-humour"], ko: "영국 사람들은 종종 감정을 절제해서 표현한다.",
          words: ["British", "people", "often", "express", "their", "feelings", "through", "understatement"], answers: ["British people often express their feelings through understatement"],
          feedback: fb("through understatement.", "British people often express their feelings through understatement.", "일반화는 often으로 한정.", "understatement", "절제 표현"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:british-american-humour"], source: "(영국식 절제로) 우리 팀이 10대 0으로 졌어. 썩 좋은 날은 아니었지.",
          answers: ["Our team lost ten-nil. Not the best day", "Our team lost 10-0. Not our best day", "We lost ten-nil. It wasn't the best day", "Our team lost ten-nil. Not exactly our finest hour", "We lost 10-0. Not the greatest day"],
          feedback: fb("not the best / not our finest hour.", "Our team lost ten-nil. Not the best day.", "nil = 0 (영국식 스포츠 점수).", "ten-nil", "10대 0"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 5 exam", titleKo: "5단원 시험",
      objective: "C2 5단원의 유머·말장난 어휘, 절제와 과장, 함축, 영국·미국식 유머, 코믹 타이밍, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:implicature"], prompt: "A: 'How was the date?' B: 'Well, the food was nice.' What does B imply?",
          options: [
            { text: "The date itself didn't go well", why: "정답." },
            { text: "The date was perfect", why: "음식만 칭찬한 것이 단서입니다." },
            { text: "B didn't eat", why: "음식이 좋았다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("부분 칭찬 = 나머지에 대한 부정 함축.", "Well, the food was nice. (→ the date wasn't)", "Well = 망설임.", "the food was nice", "음식은 좋았어"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:punchline"], sentence: "Wait for it… here comes the ___!",
          answers: ["punchline", "punch line"], traps: { deadline: "마감입니다.", lifeline: "구명줄입니다." },
          feedback: fb("punchline.", "Here comes the punchline!", "농담의 핵심.", "wait for it", "기다려 봐"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:satire"], sentence: "The novel is a satirical of consumer culture.",
          answers: ["The novel is a satire of consumer culture", "The novel is a satire on consumer culture"],
          feedback: fb("명사 satire / 형용사 satirical.", "The novel is a satire of consumer culture.", "a + 명사.", "a satire on", "~에 대한 풍자"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:understatement-overstatement"], instruction: "Rewrite as understatement using 'not exactly'.", source: "The hotel was very dirty.",
          answers: ["The hotel wasn't exactly clean", "The hotel was not exactly clean", "The hotel wasn't exactly spotless", "The hotel was not exactly spotless"],
          feedback: fb("not exactly + 반대어.", "The hotel wasn't exactly clean.", "완곡한 비판.", "not exactly", "그다지 ~하지 않은"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:malapropism"], prompt: "'Let's not jump to confusions' (instead of 'conclusions') is a ___.",
          options: [
            { text: "malapropism", why: "정답. 비슷한 소리의 엉뚱한 단어." },
            { text: "spoonerism", why: "첫소리를 바꾼 것이 아닙니다." },
            { text: "double entendre", why: "이중 의미가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("malapropism.", "jump to confusions (conclusions)", "의도하면 말장난이 되기도.", "jump to conclusions", "성급히 결론 내리다"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: SWIFT, question: "What is Swift best known for today, apart from 'A Modest Proposal'?",
          options: [
            { text: "Gulliver's Travels", why: "정답." },
            { text: "Robinson Crusoe", why: "『로빈슨 크루소』는 대니얼 디포의 작품입니다." },
            { text: "Hamlet", why: "『햄릿』은 셰익스피어의 작품입니다." },
          ],
          answer: 0,
          feedback: fb("best known as the author of.", "best known today as the author of Gulliver's Travels", "1726년 출간.", "best known as", "~로 가장 잘 알려진"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:comic-timing"],
          audio: "Oh good. Another email marked 'urgent'. My favourite.",
          options: ["The speaker is annoyed.", "The speaker is delighted.", "The speaker is confused about email."], answers: ["The speaker is annoyed."],
          feedback: fb("평평한 어조 + 긍정어 = 반어.", "oh GOOD | aNOTHer EMAIL … my FAVourite (flat)", "deadpan 반어.", "my favourite (ironic)", "참 좋네(반어)"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:tongue-in-cheek"], ko: "그 기사는 반농담조로 쓰였지만 진지한 메시지를 담고 있었다.",
          words: ["The", "article", "was", "written", "tongue-in-cheek,", "but", "it", "had", "a", "serious", "message"], answers: ["The article was written tongue-in-cheek, but it had a serious message"],
          feedback: fb("tongue-in-cheek.", "The article was written tongue-in-cheek, but it had a serious message.", "풍자의 핵심.", "a serious message", "진지한 메시지"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:british-american-humour"], prompt: "A British colleague says 'I'll bear it in mind' about your suggestion. This often implies ___.",
          options: [
            { text: "they probably won't act on it", why: "정답. 정중한 거절의 함축." },
            { text: "they will do it immediately", why: "즉시 실행을 약속하는 말이 아닙니다." },
            { text: "they didn't hear you", why: "들었고 반응한 것입니다." },
          ],
          answer: 0,
          feedback: fb("영국식 완곡 거절.", "I'll bear it in mind. (→ probably not)", "문맥과 어조로 판단.", "bear in mind", "명심하다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:pun", "grammar:implicature"], source: "그 말장난은 너무 썰렁해서 모두가 신음 소리를 냈다.",
          answers: ["The pun was so bad that everyone groaned", "The pun was so terrible that everyone groaned", "The pun fell so flat that everyone groaned", "The pun was so awful that everybody groaned", "That pun was so bad that everyone groaned"],
          feedback: fb("so … that + groan.", "The pun was so bad that everyone groaned.", "말장난에는 웃음보다 groan.", "groan", "신음하다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "understatement-overstatement",
      level: "C2",
      title: "Understatement and overstatement",
      titleKo: "절제와 과장 (understatement, litotes, hyperbole)",
      concept:
        "절제(understatement)는 실제보다 일부러 약하게 말하는 것이고, 과장(overstatement, hyperbole)은 일부러 부풀려 말하는 것입니다. 절제의 대표적 형태는 부정 + 반대어로 말하는 곡언법(litotes: not bad = 좋다, not exactly cheap = 비싸다)과 축소어(a bit, slightly, rather)입니다. 과장은 큰 숫자(a million times), 극단적 형용사(starving, freezing), literally의 강조 용법 등으로 나타납니다. 둘 다 유머, 공손함, 강조를 위해 쓰입니다.",
      structure: {
        formulas: [
          "litotes: not + 반대 의미 형용사 (not bad, not exactly cheap, not the best)",
          "축소: a bit (of a) + 명사/형용사, slightly, rather, somewhat",
          "과장: a million / a thousand times, forever, ages, a ton",
          "극단 형용사: starving, freezing, exhausted, enormous",
          "I'm not saying …, but … (함축된 과장)",
        ],
        parts: [
          { label: "understatement", ko: "일부러 약하게: 유머·공손함" },
          { label: "litotes", ko: "부정 + 반대어로 긍정·부정 강조" },
          { label: "hyperbole", ko: "일부러 부풀림: 강조·유머" },
        ],
        wordOrder: "'a bit of a + 명사'(a bit of a problem)와 'a bit + 형용사'(a bit windy)를 구별합니다. not exactly는 형용사 앞에 둡니다: 'It wasn't exactly cheap.' 과장 숫자는 복수형을 씁니다: 'a million times'(time ✗).",
      },
      explanation: [
        {
          heading: "절제: 작게 말해 크게 전달하기",
          body:
            "허리케인이 마을의 절반을 부순 뒤 'It was a bit windy'라고 말하는 것은 영국식 절제 유머의 전형입니다. 상황의 심각성과 말의 가벼움 사이의 간극이 웃음을 만들고, 동시에 침착함과 강인함을 보여 줍니다. 비즈니스에서도 'We might have a bit of a problem'은 실제로는 큰 문제를 침착하게 알리는 방식입니다. 곡언법(litotes)은 부정어와 반대 의미의 단어를 결합합니다. 'not bad'는 '좋다', 'not exactly cheap'은 '비싸다', 'not the best film'은 '별로인 영화'를 뜻합니다. 직접적인 비판이나 칭찬보다 부드럽고 세련된 느낌을 주지만, 문화에 따라 진짜 의미를 놓치기 쉬우므로 주의해야 합니다.",
        },
        {
          heading: "과장: 크게 말해 감정 전달하기",
          body:
            "'I've told you a million times'는 실제 횟수가 아니라 짜증을 표현하고, 'This bag weighs a ton'은 무게에 대한 놀라움을 표현합니다. 과장은 일상 대화에서 감정을 생생하게 전달하고 유머를 만드는 기본 도구입니다. 'I'm starving'(배고파 죽겠어), 'It took forever'(한참 걸렸어), 'I nearly died laughing'(웃겨 죽는 줄 알았어) 등이 흔한 예입니다. literally는 원래 '문자 그대로'라는 뜻이지만, 구어에서는 'I literally died'처럼 과장을 강조하는 데도 쓰입니다. 이 용법은 널리 퍼져 있지만 격식 글에서는 비판받을 수 있으니 피하는 것이 좋습니다.",
        },
        {
          heading: "유머와 공손함 사이",
          body:
            "절제와 과장은 유머뿐 아니라 공손함에도 관여합니다. 'The film wasn't the best'는 'The film was terrible'보다 덜 공격적이고, 'I didn't do quite as well as I'd hoped'는 실패를 덜 고통스럽게 전합니다. 반대로 칭찬에서 과장하면(That's absolutely amazing!) 열정과 친밀함을 표현합니다. 문제는 문화마다 기준이 다르다는 점입니다. 직설적 표현에 익숙한 사람은 영국식 절제를 문자 그대로 받아들여 'not bad'를 미지근한 평가로 오해할 수 있고, 절제에 익숙한 사람은 미국식 과장을 과하다고 느낄 수 있습니다. C2 학습자는 상대의 문화와 어조를 고려해 의도된 의미를 해석해야 합니다.",
        },
      ],
      examples: [
        { en: "It was a bit windy. (after a hurricane)", ko: "바람이 좀 불었지. (허리케인 후)", note: "understatement" },
        { en: "The restaurant was not exactly cheap.", ko: "그 식당은 그다지 싸지 않았다 (= 비쌌다).", note: "litotes" },
        { en: "I think we might have a bit of a problem.", ko: "우리한테 약간 문제가 생긴 것 같아.", note: "a bit of a" },
        { en: "I've told you a million times to close the door!", ko: "문 닫으라고 백만 번은 말했잖아!", note: "hyperbole" },
        { en: "This bag weighs a ton!", ko: "이 가방 엄청 무거워!", note: "hyperbole" },
        { en: "The exam didn't go quite as well as I'd hoped.", ko: "시험이 기대만큼 잘되지는 않았어.", note: "softened failure" },
      ],
      mistakes: [
        { wrong: "I've told you a million time.", right: "I've told you a million times.", why: "복수형 times." },
        { wrong: "It was a bit of windy.", right: "It was a bit windy.", why: "형용사 앞은 a bit." },
        { wrong: "It wasn't exactly expensive. (meaning: it was expensive)", right: "It wasn't exactly cheap. (= it was expensive)", why: "반대어를 부정해야 함." },
      ],
      comparison: {
        title: "직접 표현 vs 절제 vs 과장",
        headers: ["직접 표현", "절제 / 과장"],
        rows: [
          { a: "The film was terrible.", b: "It wasn't the best. (절제)" },
          { a: "It was expensive.", b: "It wasn't exactly cheap. (곡언법)" },
          { a: "I'm very hungry.", b: "I'm starving. (과장)" },
          { a: "I've told you many times.", b: "I've told you a million times. (과장)" },
        ],
        summary: "절제와 과장은 의도적인 왜곡입니다. 상황과 문화에 맞게 쓰고, 상대의 의도를 정확히 해석하세요.",
      },
    },
    {
      id: "implicature",
      level: "C2",
      title: "Implicature",
      titleKo: "함축 (말하지 않고 전달하는 의미)",
      concept:
        "함축(implicature)은 문장이 문자 그대로 말하는 것 이상으로 화자가 전달하는 의미입니다. 철학자 폴 그라이스(Paul Grice)는 1975년 논문 'Logic and Conversation'에서, 사람들은 대화가 협력적이라고 가정하고 양(필요한 만큼), 질(진실하게), 관련성(관련 있게), 방식(명확하게)의 격률을 따른다고 보았습니다. 화자가 이 격률을 일부러 어기는 듯하면, 청자는 그 이유를 추론해 숨은 의미를 찾아냅니다.",
      structure: {
        formulas: [
          "양: 'Some students passed.' → 전부는 아님",
          "관련성: 'I have an exam tomorrow.' (파티 초대에) → 못 간다",
          "부분 칭찬: 'The food was nice.' → 다른 것은 별로였다",
          "간접 요청: 'It's cold in here.' → 창문 좀 닫아 줘",
          "imply (화자가 암시하다) vs infer (청자가 추론하다)",
        ],
        parts: [
          { label: "said", ko: "문자적으로 말한 내용" },
          { label: "implied", ko: "화자가 의도한 추가 의미" },
          { label: "inferred", ko: "청자가 추론한 의미" },
        ],
        wordOrder: "함축을 설명할 때는 'B implies that …'(B는 ~을 암시한다), 'The listener infers that …'(청자는 ~라고 추론한다) 구조를 씁니다. imply의 주어는 화자나 말, infer의 주어는 청자입니다. 'She didn't say it, but she implied it'처럼 say와 대조해 쓰기도 합니다.",
      },
      explanation: [
        {
          heading: "말하지 않은 것이 말하는 것",
          body:
            "'Did everyone pass?'라는 질문에 'Some of them did'라고 답하면, 문자적으로는 '일부가 통과했다'일 뿐 '전부가 통과하지 않았다'고 말하지 않았습니다. 하지만 모두 통과했다면 화자는 더 강한 표현(yes, all)을 썼을 것이므로, 청자는 '전부는 아니다'라고 추론합니다. 이것을 척도 함축(scalar implicature)이라고 합니다. 마찬가지로 파티 초대에 'I have an exam tomorrow morning'이라고 답하면, 질문과 직접 관련 없어 보이는 말이 '그래서 못 간다'는 답이 됩니다. 이처럼 원어민의 대화는 많은 부분이 함축으로 이루어지므로, 문자적 의미만 이해하면 대화의 핵심을 놓칠 수 있습니다.",
        },
        {
          heading: "칭찬 속의 비판",
          body:
            "그라이스가 든 유명한 예는 철학과 교수 지원자를 위한 추천서입니다. 추천서에 '그는 영어를 잘하고 수업에 성실히 출석했다'는 내용만 있다면, 철학 실력에 관해서는 할 말이 없다는 강한 부정적 함축이 생깁니다. 일상에서도 'How was the date?'에 'Well, the food was nice'라고 답하면 데이트 자체는 별로였다는 뜻이고, 'Is the new manager any good?'에 'She's very punctual'이라고 하면 관리 능력은 별로라는 뜻입니다. 영어에는 이를 가리키는 'damn with faint praise'(약한 칭찬으로 깎아내리다)라는 표현도 있습니다. 앞의 Well 같은 망설임 표지어도 중요한 단서입니다.",
        },
        {
          heading: "유머와 함축, 그리고 imply/infer",
          body:
            "많은 유머는 함축에 기대고 있습니다. 코미디언이 'My landlord said he'd fix the heating \"soon\". That was in 2019'라고 하면, 집주인을 직접 비난하지 않고도 '몇 년째 안 고쳤다'는 불만이 전달됩니다. 풍자와 반어도 문자적 의미와 의도된 의미의 차이를 이용합니다. 마지막으로 혼동하기 쉬운 두 동사를 구별하세요. imply는 화자가 '암시하다'이고, infer는 청자가 '추론하다'입니다. 'She implied that the plan would fail'(그녀가 암시했다), 'I inferred from her tone that she was unhappy'(나는 그녀의 어조에서 추론했다). 원어민도 자주 혼동하지만, 격식 글에서는 정확히 구별해야 합니다.",
        },
      ],
      examples: [
        { en: "A: Did everyone pass? B: Some of them did.", ko: "A: 다 통과했어? B: 몇 명은 했어. (→ 전부는 아님)", note: "scalar implicature" },
        { en: "A: Are you coming to the party? B: I have an exam tomorrow morning.", ko: "A: 파티 올 거야? B: 내일 아침에 시험 있어. (→ 못 가)", note: "relevance" },
        { en: "A: How was the date? B: Well, the food was nice.", ko: "A: 데이트 어땠어? B: 음, 음식은 좋았어. (→ 데이트는 별로)", note: "faint praise" },
        { en: "It's cold in here.", ko: "여기 춥네. (→ 창문 좀 닫아 줘)", note: "indirect request" },
        { en: "She didn't say the plan would fail, but she implied it.", ko: "그녀는 계획이 실패할 거라고 말하진 않았지만 암시했다.", note: "say vs imply" },
        { en: "I inferred from her tone that she was unhappy.", ko: "나는 그녀의 어조에서 그녀가 기분이 안 좋다고 추론했다.", note: "infer" },
      ],
      mistakes: [
        { wrong: "When she said 'It's cold', she literally meant 'close the window'.", right: "When she said 'It's cold', she implied 'close the window'.", why: "문자적 의미가 아니라 함축." },
        { wrong: "I implied from his silence that he was angry.", right: "I inferred from his silence that he was angry.", why: "청자는 infer." },
        { wrong: "'Some passed' means exactly 'not all passed'.", right: "'Some passed' implies, but does not state, that not all passed.", why: "함축은 취소 가능 (Some, in fact all, passed)." },
      ],
      comparison: {
        title: "말한 것 vs 함축한 것",
        headers: ["말한 것", "함축한 것"],
        rows: [
          { a: "Some of them passed.", b: "Not all of them passed." },
          { a: "I have an exam tomorrow.", b: "I can't come to the party." },
          { a: "She's very punctual.", b: "She isn't a good manager." },
          { a: "It's cold in here.", b: "Please close the window." },
        ],
        summary: "원어민 대화의 핵심은 종종 말하지 않은 곳에 있습니다. 격률이 어긋나는 지점에서 함축을 찾으세요.",
      },
    },
    {
      id: "british-american-humour",
      level: "C2",
      title: "British vs American humour and usage",
      titleKo: "영국·미국식 유머와 어법 차이",
      concept:
        "영국식 유머는 일반적으로 절제(understatement), 반어(irony), 무표정(deadpan), 자기 비하(self-deprecation)를 즐겨 쓰는 경향이 있고, 미국식 유머는 상대적으로 직설적이고 열정적이며 과장(exaggeration)을 더 자주 쓰는 경향이 있습니다. 물론 개인과 지역에 따라 차이가 크므로 고정관념이 아닌 '경향'으로 이해해야 합니다. 이 차이는 quite, not bad, brilliant 같은 단어의 해석에도 영향을 줍니다.",
      structure: {
        formulas: [
          "BrE quite + 칭찬 형용사 = 꽤 (fairly): quite good = 그럭저럭 괜찮은",
          "AmE quite + 형용사 = 매우 (very): quite good = 아주 좋은",
          "not bad (at all) = 꽤 좋은 (영국식 칭찬)",
          "Brilliant / Lovely / Great (평평한 어조, 나쁜 상황) = 반어",
          "I'll bear it in mind / That's an interesting idea = 완곡한 거절일 수 있음",
        ],
        parts: [
          { label: "understatement", ko: "영국식: 감정을 줄여 말하기" },
          { label: "enthusiasm", ko: "미국식: 긍정을 분명히 표현하기" },
          { label: "irony", ko: "어조와 상황으로 반대 의미 전달" },
        ],
        wordOrder: "quite의 의미는 억양에도 좌우됩니다. 영국 영어에서 'QUITE good'(quite에 강세)은 '그럭저럭'에 가깝고, 'quite GOOD'(good에 강세)은 더 긍정적입니다. 극단 형용사와 결합하면(quite amazing, quite impossible) 영국 영어에서도 '완전히'라는 뜻이 됩니다.",
      },
      explanation: [
        {
          heading: "같은 단어, 다른 의미",
          body:
            "영국인 상사가 보고서를 'quite good'이라고 하면 '꽤 괜찮지만 뛰어나지는 않다'는 뜻일 가능성이 높습니다. 같은 말을 미국인이 하면 '아주 좋다'에 가깝게 들립니다. 이 차이 때문에 국제적인 직장에서 오해가 자주 생깁니다. 반대로 영국식 'not bad at all'은 상당히 높은 칭찬일 수 있습니다. 또 영국 영어에서 quite가 amazing, impossible, perfect 같은 극단 형용사와 결합하면 '완전히'라는 뜻이 됩니다: 'That's quite impossible.' 따라서 quite를 해석할 때는 화자의 출신, 결합하는 형용사의 종류, 억양을 함께 고려해야 합니다.",
        },
        {
          heading: "반어와 절제의 일상화",
          body:
            "영국에서는 기차가 또 취소되었을 때 'Brilliant'라고 하거나, 비가 쏟아지는 날 'Lovely weather for it'이라고 하는 반어가 일상적입니다. 평평한 어조와 상황의 부조화가 진짜 의미를 알려 줍니다. 'Mustn't grumble'(불평하면 안 되지), 'It could be worse'(더 나쁠 수도 있었지) 같은 체념적 표현도 흔합니다. 'I'll bear it in mind'나 'That's a very brave proposal'은 문자적으로는 긍정적이지만 실제로는 '아마 안 할 것', '무모하다'는 뜻일 수 있습니다. 이런 표현을 문자 그대로 받아들이면 상대의 진짜 의도를 놓치게 됩니다.",
        },
        {
          heading: "미국식 열정과 문화 간 소통",
          body:
            "미국 영어에서는 'That's awesome!', 'Great job!', 'I love it!'처럼 긍정적 감정을 분명하고 열정적으로 표현하는 경향이 있습니다. 영국식 절제에 익숙한 사람에게는 과장처럼 들릴 수 있지만, 미국 문화에서는 진심 어린 격려로 받아들여집니다. 반대로 미국인에게 영국식 'not bad'는 실망스러운 평가로 들릴 수 있습니다. 한국어 화자는 두 방식을 모두 알아 두고, 상대에 따라 조절하는 것이 좋습니다. 국제 회의처럼 청중이 다양할 때는 반어와 지나친 절제를 줄이고, 의도를 분명히 하는 것이 오해를 막는 가장 안전한 방법입니다.",
        },
      ],
      examples: [
        { en: "It's quite good. (BrE: fairly good)", ko: "꽤 괜찮네. (영국식: 그럭저럭)", note: "quite" },
        { en: "Not bad at all!", ko: "아주 괜찮은데!", note: "litotes as praise" },
        { en: "Oh, brilliant. The train's cancelled again.", ko: "아, 잘됐네. 기차가 또 취소됐어.", note: "irony" },
        { en: "Mustn't grumble.", ko: "불평하면 안 되지. (그럭저럭 지내)", note: "British stoicism" },
        { en: "That's awesome! Great job!", ko: "멋지다! 정말 잘했어!", note: "American enthusiasm" },
        { en: "I'll bear it in mind.", ko: "염두에 둘게요. (→ 아마 안 할 것)", note: "polite refusal" },
      ],
      mistakes: [
        { wrong: "(Hearing a British 'quite good') 'Thank you, I'm glad you loved it!'", right: "Recognise 'quite good' may mean 'fairly good' in British English.", why: "quite의 영국식 의미." },
        { wrong: "He said 'Brilliant' because he was happy the train was cancelled.", right: "He said 'Brilliant' ironically because he was annoyed.", why: "반어 해석." },
        { wrong: "British people never show enthusiasm.", right: "British people often express feelings through understatement.", why: "고정관념은 often으로 한정." },
      ],
      comparison: {
        title: "영국식 vs 미국식 경향",
        headers: ["영국식 경향", "미국식 경향"],
        rows: [
          { a: "Not bad at all.", b: "That's awesome!" },
          { a: "It's a bit grim out there.", b: "The weather is terrible!" },
          { a: "Brilliant. (ironic)", b: "Seriously? That's so annoying." },
          { a: "I'll bear it in mind.", b: "I don't think that'll work." },
        ],
        summary: "경향일 뿐 규칙은 아닙니다. 어조와 상황을 보고 의도를 해석하고, 다양한 청중 앞에서는 분명하게 말하세요.",
      },
    },
  ],
  pron: [
    {
      id: "comic-timing",
      level: "C2",
      title: "Comic timing",
      titleKo: "코믹 타이밍 (멈춤, 무표정, 과장의 억양)",
      sounds: [
        { symbol: "| beat |", label: "punchline 앞 짧은 멈춤" },
        { symbol: "flat →", label: "deadpan: 평평한 억양, 무표정" },
        { symbol: "wide ↗↘", label: "과장: 넓은 음역과 긴 모음" },
        { symbol: "slow + clear", label: "punchline은 천천히, 분명하게" },
      ],
      mouth:
        "무표정 유머는 얼굴 근육을 움직이지 않고, 입을 평소처럼만 벌려 담담하게 말합니다. 과장 유머는 반대로 강조 모음을 길게 늘이고(so-o-o small) 입을 크게 엽니다. punchline의 핵심 단어는 자음을 분명히 끝까지 발음해 청중이 놓치지 않게 합니다.",
      voicing:
        "농담의 설정 부분은 자연스러운 속도로 말하다가, punchline 직전에 반 박자에서 한 박자 정도 멈춥니다(the beat). punchline은 조금 느리고 분명하게 말하고, 말한 뒤 바로 웃거나 설명하지 않고 청중의 반응을 기다립니다. deadpan 반어는 긍정적인 단어(lovely, brilliant)를 평평하고 낮게 말해 의미를 뒤집습니다.",
      koreanDifficulty:
        "한국어 유머는 말끝의 억양 변화나 의성어·의태어에 많이 기대는 반면, 영어 유머는 멈춤과 강세 이동, 어조와 내용의 부조화에 크게 의존합니다. 한국인 학습자는 긴장하면 농담을 빠르게 말하거나 punchline 전에 스스로 웃어 효과를 잃는 경우가 많습니다. 또 deadpan 반어를 들을 때 단어만 듣고 진짜 의미를 놓치기도 합니다. 녹음하며 멈춤 위치를 연습해 보세요.",
      stress:
        "punchline의 핵심 단어에 가장 강한 강세가 옵니다: 'I see FOOD, and I EAT it.' 말장난에서는 이중 의미를 가진 단어를 강조합니다: 'I lost INTEREST.' 'I'm not saying …, but …' 구조에서는 but 뒤의 반전 부분에 강세를 둡니다.",
      linking:
        "설정 부분은 자연스럽게 이어 말하고, punchline 직전에서는 연음을 끊고 멈춥니다: 'I'm on a seafood diet. | I see food, | and I eat it.' 멈춤 뒤에는 다시 자연스럽게 연결합니다.",
      intonation:
        "deadpan 반어: 'Well, that went well →'(평평). 과장: 'It was SO ↗ small ↘'(넓은 음역). 질문형 도입: 'You know what I hate? ↗' 뒤에 멈추고 답을 말합니다.",
      examples: [
        { word: "punchline", ipa: "/ˈpʌntʃlaɪn/", ko: "결정적 한마디" },
        { word: "deadpan", ipa: "/ˈdedpæn/", ko: "무표정한" },
        { word: "hilarious", ipa: "/hɪˈleəriəs/", ko: "아주 웃긴" },
        { word: "satire", ipa: "/ˈsætaɪə/", ko: "풍자" },
        { word: "satirical", ipa: "/səˈtɪrɪkl/", ko: "풍자적인" },
        { word: "ironic", ipa: "/aɪˈrɒnɪk/", ko: "반어적인" },
        { word: "sarcastic", ipa: "/sɑːˈkæstɪk/", ko: "빈정대는" },
        { word: "hyperbole", ipa: "/haɪˈpɜːbəli/", ko: "과장법" },
        { word: "understatement", ipa: "/ˈʌndəsteɪtmənt/", ko: "절제 표현" },
        { word: "comedian", ipa: "/kəˈmiːdiən/", ko: "코미디언" },
        { word: "entendre", ipa: "/ɒnˈtɒndrə/", ko: "(double entendre) 이중 의미" },
      ],
    },
  ],
  vocab: [
    {
      id: "deadpan", word: "deadpan", ko: "무표정한, 진지한 척하는 (유머)", ipa: "/ˈdedpæn/", pos: "adjective", level: "C2",
      examples: [
        { en: "She told the joke with deadpan delivery.", ko: "그녀는 무표정하게 농담을 했다." },
        { en: "His deadpan humour isn't for everyone.", ko: "그의 무표정 유머는 모두에게 맞지는 않는다." },
      ],
      synonyms: ["straight-faced", "dry", "expressionless"], antonyms: ["animated"], collocations: ["deadpan humour", "a deadpan expression", "deadpan delivery"],
      mistake: "부사적으로도 쓰임 (say something deadpan).",
      usage: "웃기는 말을 감정 없이 진지하게 하는.",
    },
    {
      id: "wit", word: "wit", ko: "재치, 기지", ipa: "/wɪt/", pos: "noun", level: "C2",
      examples: [
        { en: "Oscar Wilde was famous for his wit.", ko: "오스카 와일드는 재치로 유명했다." },
        { en: "She has a sharp wit.", ko: "그녀는 날카로운 재치를 지녔다." },
      ],
      synonyms: ["humour", "cleverness", "repartee"], antonyms: ["dullness"], collocations: ["a sharp wit", "a dry wit", "keep your wits about you"],
      mistake: "형용사 witty. wits(복수) = 지혜, 정신.",
      usage: "말을 빠르고 영리하게 해서 웃음을 주는 능력.",
    },
    {
      id: "punchline", word: "punchline", ko: "(농담의) 결정적 한마디", ipa: "/ˈpʌntʃlaɪn/", pos: "noun", level: "C2",
      examples: [
        { en: "He forgot the punchline, so the joke fell flat.", ko: "그가 결정적 한마디를 잊어서 농담이 썰렁해졌다." },
        { en: "Wait for it… here comes the punchline!", ko: "기다려 봐… 이제 결정적인 한마디!" },
      ],
      synonyms: ["climax", "payoff"], antonyms: ["set-up"], collocations: ["deliver the punchline", "the punchline of a joke"],
      mistake: "punch line으로 띄어 쓰기도 함.",
      usage: "농담의 웃음을 터뜨리는 마지막 부분.",
    },
    {
      id: "satire", word: "satire", ko: "풍자", ipa: "/ˈsætaɪə/", pos: "noun", level: "C2",
      examples: [
        { en: "The programme is a satire of modern politics.", ko: "그 프로그램은 현대 정치에 대한 풍자다." },
        { en: "'A Modest Proposal' is still taught as a model of satire.", ko: "「겸손한 제안」은 여전히 풍자의 모범으로 가르쳐진다." },
      ],
      synonyms: ["parody", "send-up", "mockery"], antonyms: [], collocations: ["political satire", "a biting satire", "satire on/of"],
      mistake: "형용사 satirical. satyr(반인반수)와 구별.",
      usage: "유머와 과장으로 사회나 권력의 문제를 비판하는 것.",
    },
    {
      id: "slapstick", word: "slapstick", ko: "슬랩스틱, 몸개그", ipa: "/ˈslæpstɪk/", pos: "noun", level: "C2",
      examples: [
        { en: "Children love slapstick where people slip on banana skins.", ko: "아이들은 사람들이 바나나 껍질에 미끄러지는 몸개그를 좋아한다." },
        { en: "Charlie Chaplin was a master of slapstick.", ko: "찰리 채플린은 슬랩스틱의 대가였다." },
      ],
      synonyms: ["physical comedy", "farce"], antonyms: ["verbal humour"], collocations: ["slapstick comedy", "pure slapstick"],
      mistake: "불가산.",
      usage: "넘어지기, 부딪히기 같은 과장된 신체 동작으로 웃기는 코미디.",
    },
    {
      id: "self-deprecating", word: "self-deprecating", ko: "자기 비하적인", ipa: "/ˌself ˈdeprəkeɪtɪŋ/", pos: "adjective", level: "C2",
      examples: [
        { en: "His self-deprecating humour made him likeable.", ko: "그의 자기 비하 유머 덕분에 그는 호감을 샀다." },
        { en: "She gave a self-deprecating laugh.", ko: "그녀는 자기를 낮추는 웃음을 지었다." },
      ],
      synonyms: ["modest", "self-mocking"], antonyms: ["boastful", "arrogant"], collocations: ["self-deprecating humour", "a self-deprecating remark"],
      mistake: "deprecate(반대하다)와 depreciate(가치가 떨어지다) 혼동 주의.",
      usage: "자신을 낮추거나 놀리는 방식의.",
    },
    {
      id: "pun", word: "pun", ko: "말장난, 동음이의 농담", ipa: "/pʌn/", pos: "noun", level: "C2",
      examples: [
        { en: "'I used to be a banker, but I lost interest' is a pun.", ko: "'은행원이었는데 흥미(이자)를 잃었어'는 말장난이다." },
        { en: "The pun was so bad that everyone groaned.", ko: "그 말장난이 너무 썰렁해서 모두 신음했다." },
      ],
      synonyms: ["play on words", "wordplay"], antonyms: [], collocations: ["make a pun", "a terrible pun", "pun intended"],
      mistake: "동사로도 쓰임 (punned).",
      usage: "소리나 뜻이 여러 가지인 단어를 이용한 농담.",
    },
    {
      id: "play-on-words", word: "play on words", ko: "말장난", ipa: "/ˌpleɪ ɒn ˈwɜːdz/", pos: "noun", level: "C2",
      examples: [
        { en: "The headline was a clever play on words.", ko: "그 헤드라인은 영리한 말장난이었다." },
        { en: "The title is a play on a famous song.", ko: "그 제목은 유명한 노래를 비튼 말장난이다." },
      ],
      synonyms: ["pun", "wordplay"], antonyms: [], collocations: ["a clever play on words", "a play on"],
      mistake: "play of words ✗.",
      usage: "단어의 여러 의미나 비슷한 소리를 이용한 재치.",
    },
    {
      id: "double-entendre", word: "double entendre", ko: "이중 의미 (종종 성적 함의)", ipa: "/ˌduːbl ɒnˈtɒndrə/", pos: "noun", level: "C2",
      examples: [
        { en: "The comedian's jokes were full of double entendres.", ko: "그 코미디언의 농담은 이중 의미로 가득했다." },
        { en: "The song lyrics contain several double entendres.", ko: "그 노래 가사에는 이중 의미가 여럿 있다." },
      ],
      synonyms: ["innuendo", "double meaning"], antonyms: [], collocations: ["a double entendre", "full of double entendres"],
      mistake: "프랑스어 차용, 발음 주의.",
      usage: "두 가지로 해석되며 그중 하나가 종종 외설적인 표현.",
    },
    {
      id: "malapropism", word: "malapropism", ko: "말 오용 (비슷한 소리의 엉뚱한 단어)", ipa: "/ˈmæləprɒpɪzəm/", pos: "noun", level: "C2",
      examples: [
        { en: "'The pineapple of politeness' is a famous malapropism.", ko: "'예의의 파인애플(정점)'은 유명한 말 오용이다." },
        { en: "'Let's not jump to confusions' is a malapropism.", ko: "'혼란으로 뛰어들지 말자'는 말 오용이다." },
      ],
      synonyms: ["misuse", "verbal slip"], antonyms: [], collocations: ["a classic malapropism"],
      mistake: "셰리든의 희곡 『The Rivals』(1775)의 Mrs Malaprop에서 유래.",
      usage: "비슷한 소리의 단어를 잘못 써서 우스운 결과가 되는 것.",
    },
    {
      id: "spoonerism", word: "spoonerism", ko: "두음 전환 (첫소리 맞바꾸기)", ipa: "/ˈspuːnərɪzəm/", pos: "noun", level: "C2",
      examples: [
        { en: "'You have hissed all my mystery lectures' is a spoonerism.", ko: "'missed my history'를 'hissed my mystery'로 바꾼 것은 두음 전환이다." },
        { en: "Comedians sometimes use spoonerisms deliberately.", ko: "코미디언들은 때때로 두음 전환을 일부러 쓴다." },
      ],
      synonyms: ["slip of the tongue"], antonyms: [], collocations: ["a famous spoonerism"],
      mistake: "옥스퍼드 교수 William Spooner의 이름에서 유래.",
      usage: "두 단어의 첫소리를 바꿔 말하는 실수나 말장난.",
    },
    {
      id: "tongue-in-cheek", word: "tongue-in-cheek", ko: "반농담조의, 진지한 척하는", ipa: "/ˌtʌŋ ɪn ˈtʃiːk/", pos: "adjective", level: "C2",
      examples: [
        { en: "His 'guide to being lazy' was written tongue-in-cheek.", ko: "그의 '게으름 가이드'는 반농담조로 쓰였다." },
        { en: "It was a tongue-in-cheek remark.", ko: "그건 농담조의 말이었다." },
      ],
      synonyms: ["ironic", "facetious", "joking"], antonyms: ["serious", "earnest"], collocations: ["a tongue-in-cheek remark", "written tongue-in-cheek"],
      mistake: "명사 앞에서는 하이픈.",
      usage: "진지하게 말하는 것처럼 보이지만 실은 농담인.",
    },
  ],
};
