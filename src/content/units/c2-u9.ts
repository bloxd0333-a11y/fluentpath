import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u9";

const NUNCHI =
  "Words that travel: what Korean culture is adding to English\nEvery language borrows. English took 'shampoo' from Hindi, 'tycoon' from Japanese and 'ketchup', most likely, from a word used in southern China. In recent years, a new source has joined the list: Korean.\nIn 2021, the Oxford English Dictionary added more than twenty words of Korean origin, including 'hallyu' (the Korean wave of popular culture), 'K-drama', 'mukbang' (a video of someone eating large amounts of food while talking to viewers) and 'banchan' (small side dishes served with rice). The editors noted that these words reflect the global popularity of Korean film, television, music and food.\nSome Korean ideas are harder to translate. 'Nunchi', often explained in English as the ability to read a room, describes a quick, almost invisible sensitivity to other people's moods and to what a situation requires. The word is made from 'nun' (eye) and 'chi' (measure), which is why some writers translate it as 'eye-measure'. 'Jeong' is even more difficult: it refers to a deep, lasting attachment that grows between people, or between people and places, through shared time and experience. It can exist even in relationships that are not especially warm.\nWhy do such words matter? Partly because they fill gaps. English has 'tact' and 'empathy', but neither quite captures nunchi. More importantly, borrowed words are a sign of contact: people adopt another culture's vocabulary when they start to share its experiences. For learners, explaining these words in English is a valuable skill, because it forces us to describe not only what something is, but how it feels from the inside.";

export const c2u9: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Talking about allusions", titleKo: "인유(引喩)와 문화 어휘",
      objective: "문화적 언급과 전통을 이야기할 때 쓰는 어휘(allusion, allude to, iconic, proverbial, folklore, heritage)를 익힙니다.",
      vocabIds: ["allusion", "allude", "iconic", "proverbial", "folklore", "heritage"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:allusion"], prompt: "Calling a difficult situation 'a real Catch-22' is an ___ to Joseph Heller's novel.",
          options: [
            { text: "allusion", why: "정답. 간접적인 언급, 인유." },
            { text: "illusion", why: "illusion은 착각, 환상입니다." },
            { text: "allergy", why: "allergy는 '알레르기'입니다. 작품을 넌지시 끌어온 '인유'는 allusion입니다." },
          ],
          answer: 0,
          feedback: fb("allusion = 간접 언급.", "It's an allusion to Catch-22.", "allusion / illusion 혼동 주의.", "an allusion to", "~에 대한 인유"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:allude"], sentence: "In her speech, she ___ to Martin Luther King's famous words without naming him.",
          answers: ["alluded", "referred"], traps: { eluded: "elude는 피하다, 빠져나가다입니다.", allured: "allure는 유혹하다입니다." },
          feedback: fb("allude to = 넌지시 언급하다.", "She alluded to his famous words.", "refer to보다 간접적.", "allude to", "넌지시 언급하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:proverbial"], prompt: "'He was like the proverbial kid in a sweet shop.' 'Proverbial' shows that…",
          options: [
            { text: "the speaker is using a well-known expression", why: "정답. '흔히 말하는 그'." },
            { text: "the speaker is quoting the Bible", why: "Proverbs(잠언)와 직접 관련은 없습니다." },
            { text: "the story is completely true", why: "사실 여부와 무관합니다." },
          ],
          answer: 0,
          feedback: fb("the proverbial + 명사 = 속담·관용구 속의 그.", "like the proverbial kid in a sweet shop", "관용구임을 표시.", "the proverbial", "흔히 말하는"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:iconic"], sentence: "The Eiffel Tower is an icon landmark.",
          answers: ["The Eiffel Tower is an iconic landmark", "The Eiffel Tower is an icon"],
          feedback: fb("형용사 iconic.", "The Eiffel Tower is an iconic landmark.", "icon(명사) / iconic(형용사).", "iconic", "상징적인"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:heritage"], sentence: "Hanok villages are an important part of Korea's cultural ___.",
          answers: ["heritage"], traps: { heritance: "heritance는 쓰지 않습니다; inheritance(상속) 또는 heritage.", hermitage: "hermitage는 은둔처입니다." },
          feedback: fb("cultural heritage = 문화유산.", "part of Korea's cultural heritage", "UNESCO World Heritage Site.", "cultural heritage", "문화유산"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:folklore"], ko: "도깨비는 한국 민속에서 흔히 등장한다.",
          words: ["Dokkaebi", "appear", "frequently", "in", "Korean", "folklore"], answers: ["Dokkaebi appear frequently in Korean folklore"],
          feedback: fb("folklore = 민속, 전설.", "Dokkaebi appear frequently in Korean folklore.", "셀 수 없는 명사.", "folklore", "민속"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:allusion", "vocab:iconic"], source: "그 광고는 상징적인 영화 장면을 은근히 언급한다.",
          answers: ["The advert makes an allusion to an iconic film scene", "The advert alludes to an iconic film scene", "The ad alludes to an iconic movie scene", "The advertisement alludes to an iconic film scene", "The commercial alludes to an iconic film scene"],
          feedback: fb("allude to / make an allusion to.", "The advert alludes to an iconic film scene.", "advert(영) / ad, commercial.", "an iconic scene", "상징적인 장면"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Names as common words", titleKo: "고유명사의 일반어화",
      objective: "인물·작품 이름이 일반어로 쓰이는 방식(a real Scrooge, Orwellian, Kafkaesque, a Catch-22 situation)과 접미사 -ian/-esque, 관사, 대소문자 규칙을 익힙니다.",
      grammarTopicId: "eponyms-allusion",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:eponyms-allusion"], prompt: "'My boss is a real Scrooge.' What does this mean?",
          options: [
            { text: "My boss is very mean with money", why: "정답. 디킨스 『크리스마스 캐럴』의 구두쇠." },
            { text: "My boss is very generous", why: "스크루지는 디킨스 소설의 구두쇠입니다. 후하다는 말과 반대입니다." },
            { text: "My boss's name is Scrooge", why: "고유명사가 일반 명사처럼 쓰였습니다." },
          ],
          answer: 0,
          feedback: fb("a + 인물명 = 그런 유형의 사람.", "a real Scrooge", "a Romeo, a Sherlock.", "a Scrooge", "구두쇠"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:eponyms-allusion"], sentence: "The new surveillance law is frankly ___ (Orwell + -ian).",
          answers: ["Orwellian"], traps: { orwellish: "정형 형용사는 Orwellian.", "Orwell-like": "가능하지만 일반적 형태는 Orwellian." },
          feedback: fb("-ian = ~풍의, ~적인.", "frankly Orwellian", "대문자 유지.", "Orwellian", "오웰적인(전체주의적 감시)"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:eponyms-allusion"], sentence: "Getting a visa was a Kafka nightmare.",
          answers: ["Getting a visa was a Kafkaesque nightmare"],
          feedback: fb("Kafka + -esque.", "a Kafkaesque nightmare", "부조리한 관료주의.", "Kafkaesque", "카프카적인"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:eponyms-allusion"], instruction: "Rewrite using 'a Catch-22 situation'.", source: "You need experience to get a job, but you need a job to get experience.",
          answers: ["It's a Catch-22 situation", "It is a Catch-22 situation", "It's a Catch-22 situation: you need experience to get a job, but you need a job to get experience", "That's a Catch-22 situation"],
          feedback: fb("Catch-22 = 빠져나갈 수 없는 모순.", "It's a Catch-22 situation.", "헬러의 1961년 소설.", "Catch-22", "진퇴양난"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:eponyms-allusion"], prompt: "Which is correctly written?",
          options: [
            { text: "a Herculean effort", why: "정답. 고유명사 기원 형용사는 보통 대문자 (소문자 herculean도 허용)." },
            { text: "a hercules effort", why: "형용사형은 Herculean입니다." },
            { text: "an Hercules's effort", why: "Hercules는 h를 발음하므로 an이 아니라 a를 쓰고, 형용사 Herculean으로 바꿉니다." },
          ],
          answer: 0,
          feedback: fb("Hercules → Herculean.", "a Herculean effort", "엄청난 노력.", "Herculean", "초인적인"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:eponyms-allusion"], ko: "그 감독의 영화는 히치콕 풍의 긴장감이 있다.",
          words: ["The", "director's", "films", "have", "a", "Hitchcockian", "sense", "of", "suspense"], answers: ["The director's films have a Hitchcockian sense of suspense"],
          feedback: fb("Hitchcock + -ian.", "a Hitchcockian sense of suspense", "평론에서 흔함.", "Hitchcockian", "히치콕적인"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:eponyms-allusion"], source: "그는 셜록 홈스 같은 사람이라 아무것도 놓치지 않는다.",
          answers: ["He's a real Sherlock, so nothing gets past him", "He's a real Sherlock Holmes, so nothing gets past him", "He's a bit of a Sherlock, so he doesn't miss anything", "He's a real Sherlock and never misses anything", "He's a real Sherlock Holmes; he never misses a thing"],
          feedback: fb("a (real) + 인물명.", "He's a real Sherlock, so nothing gets past him.", "nothing gets past him = 아무것도 못 속인다.", "nothing gets past someone", "아무것도 놓치지 않는다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: regional accents", titleKo: "발음: 지역 억양",
      objective: "영어권 주요 억양의 특징(r 발음 유무, 성문 폐쇄음, bath 모음, 스코틀랜드의 /x/, 호주식 상승 억양)을 듣고 구별합니다.",
      pronunciationId: "regional-accent-features",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:regional-accent-features"], prompt: "In which accent is the 'r' in 'car' usually NOT pronounced?",
          options: [
            { text: "Standard southern British English", why: "정답. 비r음(non-rhotic) 억양." },
            { text: "General American", why: "미국 표준은 r을 발음합니다(rhotic)." },
            { text: "Scottish English", why: "스코틀랜드 영어는 r을 발음합니다." },
          ],
          answer: 0,
          feedback: fb("rhotic vs non-rhotic.", "car: /kɑː/ (UK) vs /kɑːr/ (US)", "호주·뉴질랜드도 non-rhotic.", "rhotic", "r을 발음하는"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:regional-accent-features", "speaking"],
          target: "Would you like a glass of water?",
          feedback: fb("미국식: water → wa[ɾ]er; 런던 일부: wa'er.", "would you LIKE a GLASS of WAter", "t의 다양한 실현.", "glass of water", "물 한 잔"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:regional-accent-features", "listening"],
          audio: "We took a bath after the long path through the grass.",
          options: ["Bath, path and grass share a vowel that differs between northern and southern England.", "All three words rhyme with 'cat' everywhere.", "These words are pronounced the same in every accent."], answers: ["Bath, path and grass share a vowel that differs between northern and southern England."],
          feedback: fb("BATH 모음: 남부 /ɑː/, 북부 /æ/.", "BATH: /bɑːθ/ (south) vs /baθ/ (north)", "영국 지역 구분의 대표 지표.", "bath vowel", "bath 모음"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:regional-accent-features"], prompt: "A glottal stop replacing /t/ (as in 'bu'er' for 'butter') is strongly associated with…",
          options: [
            { text: "London and many other British urban accents", why: "정답." },
            { text: "Standard American newsreaders", why: "미국은 주로 탄설음 [ɾ]입니다." },
            { text: "Formal RP only", why: "전통 RP에서는 드뭅니다." },
          ],
          answer: 0,
          feedback: fb("glottal stop [ʔ].", "butter → bu'er, bottle → bo'le", "점점 더 널리 퍼짐.", "glottal stop", "성문 폐쇄음"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:regional-accent-features", "speaking"],
          target: "We stayed by the loch in the Scottish Highlands.",
          feedback: fb("loch /lɒx/: 목구멍 마찰음 /x/.", "we STAYED by the LOCH | in the SCOTtish HIGHlands", "lock /lɒk/과 구별.", "loch", "(스코틀랜드) 호수"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:regional-accent-features", "listening"],
          audio: "I parked the car in the yard.",
          answers: ["I parked the car in the yard.", "I parked the car in the yard", "i parked the car in the yard"],
          feedback: fb("r 발음 여부로 억양 구별.", "i PARKED the CAR in the YARD", "Boston 억양 농담의 소재.", "park the car", "차를 주차하다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Explain Korean culture", titleKo: "말하기: 한국 문화 설명하기",
      objective: "외국인에게 한국 문화(명절, 음식, 정, 눈치)를 설명하며 정의, 비교, 예시, 개인적 의미를 활용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:heritage"],
          target: "Chuseok is a harvest festival, a bit like Thanksgiving in North America.",
          feedback: fb("정의 + 비교.", "CHUseok is a HARvest FEStival | a BIT like THANKSgiving", "a bit like = 비슷하게.", "harvest festival", "추수 축제"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: What exactly is 'jeong'? Is it just love?", promptKo: "정의하고, 비슷하지만 다른 점을 설명하세요 (it's closer to / not exactly / more like).",
          requirements: [
            { pattern: "\\b(closer to|not exactly|more like|it's a kind of|a sort of|it's similar to|rather than)\\b", label: "정의·비교" },
          ],
          feedback: fb("not exactly X, more like Y.", "Not exactly. It's more like a deep attachment that grows over time, even with people you argue with.", "예외적 특징 덧붙이기.", "more like", "오히려 ~에 가까운"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: Can you give me an example?", promptKo: "구체적인 예를 드세요 (for example / for instance / say).",
          requirements: [
            { pattern: "\\b(for example|for instance|say|imagine|like when)\\b", label: "예시" },
          ],
          feedback: fb("구체적 장면.", "For example, a shop owner might give you extra side dishes because you've been coming for years.", "might로 일반화.", "for instance", "예를 들어"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: Is there a word for that in English?", promptKo: "영어에 정확한 단어가 없다고 설명하세요 (there's no exact / doesn't quite capture).",
          requirements: [
            { pattern: "\\b(no exact|not really|doesn't quite|does not quite|no direct|closest)\\b", label: "번역 불가 설명" },
          ],
          feedback: fb("번역의 한계 설명.", "Not really. 'Affection' is the closest, but it doesn't quite capture it.", "the closest = 가장 가까운 단어.", "doesn't quite capture", "완전히 담아내지 못하다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which explanation of 'nunchi' is best for a foreign listener?",
          options: [
            { text: "It's the ability to sense what others are feeling and what a situation needs, a bit like reading the room.", why: "정답. 정의 + 친숙한 영어 표현." },
            { text: "It's nunchi. Everyone knows it.", why: "모르는 사람에게 '다 안다'고 하면 설명이 되지 않습니다. 뜻을 풀고 reading the room 같은 비슷한 말을 붙이세요." },
            { text: "It's a Korean thing you can't understand.", why: "배타적이고 정보가 없습니다." },
          ],
          answer: 0,
          feedback: fb("정의 + 영어 유사 표현.", "a bit like reading the room", "청자의 지식과 연결.", "read the room", "분위기를 파악하다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Literary and historical references", titleKo: "문학·역사 인유",
      objective: "영어 원어민이 일상에서 쓰는 문학·역사 인유(Catch-22, Big Brother, Scrooge, Pyrrhic victory, meet your Waterloo, quixotic)의 출처와 의미를 익힙니다.",
      vocabIds: ["catch-22", "big-brother", "scrooge", "pyrrhic-victory", "meet-your-waterloo", "quixotic"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:pyrrhic-victory"], prompt: "The company won the court case but lost so much money in legal fees that it went bankrupt. It was a ___.",
          options: [
            { text: "Pyrrhic victory", why: "정답. 너무 큰 대가를 치른 승리." },
            { text: "landslide victory", why: "landslide victory는 큰 차이로 이긴 압승입니다. 이겼지만 잃은 것이 더 많으면 Pyrrhic victory입니다." },
            { text: "moral victory", why: "실제로는 졌지만 도덕적으로 이긴 것입니다." },
          ],
          answer: 0,
          feedback: fb("에페이로스의 왕 피로스의 승리에서.", "It was a Pyrrhic victory.", "로마와의 전투에서 큰 손실.", "Pyrrhic victory", "상처뿐인 승리"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:big-brother"], sentence: "With cameras on every street, some people feel that ___ Brother is watching them.",
          answers: ["Big"], traps: { Great: "오웰 『1984』의 표현은 Big Brother.", Old: "Big Brother is watching you." },
          feedback: fb("Big Brother = 감시하는 권력.", "Big Brother is watching you.", "오웰 『1984』(1949).", "Big Brother", "빅 브라더"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:meet-your-waterloo"], prompt: "'The champion finally met his Waterloo.' This means he…",
          options: [
            { text: "suffered a final, decisive defeat", why: "정답. 1815년 나폴레옹의 패배에서." },
            { text: "visited a station in London", why: "역 이름과 무관한 관용구입니다." },
            { text: "won his greatest victory", why: "워털루는 나폴레옹이 결정적으로 진 전투입니다. 승리와 반대입니다." },
          ],
          answer: 0,
          feedback: fb("meet one's Waterloo = 결정적 패배.", "He finally met his Waterloo.", "1815년 워털루 전투.", "meet one's Waterloo", "결정적으로 패하다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:quixotic"], sentence: "It was a quixote attempt to end world poverty single-handedly.",
          answers: ["It was a quixotic attempt to end world poverty single-handedly"],
          feedback: fb("형용사 quixotic.", "a quixotic attempt", "『돈키호테』에서.", "quixotic", "비현실적으로 이상주의적인"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:scrooge"], sentence: "Don't be such a ___; it's only a few pounds for the office collection!",
          answers: ["Scrooge", "scrooge", "miser"], traps: { Grinch: "Grinch는 크리스마스를 망치는 사람(닥터 수스)이고, 구두쇠는 Scrooge.", stingy: "stingy는 형용사입니다." },
          feedback: fb("a Scrooge = 구두쇠.", "Don't be such a Scrooge!", "디킨스 『크리스마스 캐럴』(1843).", "Scrooge", "구두쇠"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:catch-22"], ko: "경력이 필요한데 경력을 쌓을 일자리가 없으니 진퇴양난이다.",
          words: ["It's", "a", "Catch-22:", "no", "experience,", "no", "job,", "no", "experience"], answers: ["It's a Catch-22: no experience, no job, no experience"],
          feedback: fb("Catch-22 + 콜론 설명.", "It's a Catch-22: no experience, no job, no experience.", "순환 구조.", "Catch-22", "진퇴양난"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:pyrrhic-victory", "vocab:quixotic"], source: "그 선거 승리는 상처뿐인 승리였다. 당은 지지자의 절반을 잃었다.",
          answers: ["The election win was a Pyrrhic victory: the party lost half its supporters", "The election victory was a Pyrrhic victory; the party lost half of its supporters", "Winning the election was a Pyrrhic victory, as the party lost half its supporters", "The election win was a Pyrrhic victory. The party lost half its supporters", "It was a Pyrrhic victory: the party won the election but lost half its supporters"],
          feedback: fb("Pyrrhic victory + 이유.", "The election win was a Pyrrhic victory: the party lost half its supporters.", "콜론으로 설명.", "lose supporters", "지지자를 잃다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Shakespearean expressions", titleKo: "셰익스피어에서 온 표현",
      objective: "셰익스피어 작품에서 유래한 표현(the green-eyed monster, a wild-goose chase, wear your heart on your sleeve, the world is your oyster, the be-all and end-all)의 의미와, 현대 영어에서 형태를 바꿔 쓰는 방식(대명사·시제 조정, 명사 앞 수식)을 익힙니다.",
      grammarTopicId: "shakespearean-phrases",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:shakespearean-phrases"], prompt: "'The green-eyed monster' (from Othello) refers to…",
          options: [
            { text: "jealousy", why: "정답." },
            { text: "greed for money", why: "green이 돈처럼 보이지만, 오셀로에서 초록 눈의 괴물은 질투입니다." },
            { text: "a sea creature", why: "진짜 바다 괴물이 아니라 비유입니다. 오셀로에서 질투를 가리킵니다." },
          ],
          answer: 0,
          feedback: fb("『오셀로』에서 이아고의 대사.", "the green-eyed monster = jealousy", "green with envy와 연결.", "the green-eyed monster", "질투"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:shakespearean-phrases"], sentence: "You're young and talented; the world is ___ oyster. (adapt the pronoun)",
          answers: ["your"], traps: { "mine": "원문 'the world's mine oyster'를 현대 영어로 바꾸면 주어에 맞게 your." },
          feedback: fb("대명사를 상황에 맞게 조정.", "The world is your oyster.", "『윈저의 즐거운 아낙네들』.", "the world is your oyster", "세상은 네 것이다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:shakespearean-phrases"], sentence: "Looking for a cheap flat in the city centre was a wild goose's chase.",
          answers: ["Looking for a cheap flat in the city centre was a wild-goose chase", "Looking for a cheap flat in the city centre was a wild goose chase"],
          feedback: fb("명사 앞 수식: wild-goose chase.", "It was a wild-goose chase.", "『로미오와 줄리엣』.", "a wild-goose chase", "헛수고"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:shakespearean-phrases"], instruction: "Rewrite using 'wear (his) heart on (his) sleeve'.", source: "He always shows his emotions openly.",
          answers: ["He always wears his heart on his sleeve", "He always wears his heart on his sleeve."],
          feedback: fb("소유격을 주어에 맞춤.", "He always wears his heart on his sleeve.", "『오셀로』에서.", "wear your heart on your sleeve", "감정을 숨기지 않다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:shakespearean-phrases"], prompt: "'Money isn't the be-all and end-all.' What does it mean?",
          options: [
            { text: "Money isn't the most important thing", why: "정답. 『맥베스』에서 유래." },
            { text: "Money is the beginning and end of business", why: "문자 그대로가 아닙니다." },
            { text: "Money will run out soon", why: "돈이 떨어진다는 뜻이 아닙니다. the be-all and end-all은 '가장 중요한 전부'입니다." },
          ],
          answer: 0,
          feedback: fb("the be-all and end-all = 가장 중요한 것.", "Money isn't the be-all and end-all.", "주로 부정문.", "the be-all and end-all", "가장 중요한 것"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:shakespearean-phrases"], ko: "그들은 비운의 연인이었다.",
          words: ["They", "were", "a", "pair", "of", "star-crossed", "lovers"], answers: ["They were a pair of star-crossed lovers"],
          feedback: fb("star-crossed = 별의 운명이 엇갈린.", "a pair of star-crossed lovers", "『로미오와 줄리엣』 서막.", "star-crossed lovers", "비운의 연인"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:shakespearean-phrases"], source: "질투에 사로잡히지 마. 그냥 그녀의 성공을 축하해 줘.",
          answers: ["Don't let the green-eyed monster get you. Just congratulate her on her success", "Don't give in to the green-eyed monster. Just congratulate her on her success", "Don't let the green-eyed monster take over. Just celebrate her success", "Don't let the green-eyed monster get the better of you. Just congratulate her", "Don't let jealousy get to you. Just congratulate her on her success"],
          feedback: fb("the green-eyed monster 활용.", "Don't let the green-eyed monster get the better of you.", "get the better of = 이기다.", "get the better of", "~을 이기다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a cultural essay", titleKo: "읽기: 문화 에세이",
      objective: "영어에 들어간 한국어 단어와 번역하기 어려운 개념(눈치, 정)을 다룬 에세이를 읽고, 문화 간 어휘 차용의 의미를 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: NUNCHI, question: "What happened in 2021, according to the essay?",
          options: [
            { text: "The Oxford English Dictionary added more than twenty Korean words", why: "정답." },
            { text: "English stopped borrowing words", why: "영어는 계속 낱말을 빌려 온다고 했습니다. In 2021 뒤의 added more than twenty words가 답입니다." },
            { text: "Korean became an official language in the UK", why: "공용어 이야기는 없습니다. In 2021 뒤의 added more than twenty words가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "the Oxford English Dictionary added more than twenty words of Korean origin", "OED 2021년 업데이트.", "of Korean origin", "한국어에서 온"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: NUNCHI, question: "What is 'banchan'?",
          options: [
            { text: "Small side dishes served with rice", why: "정답." },
            { text: "A video of someone eating", why: "그것은 mukbang입니다." },
            { text: "The Korean wave", why: "그것은 hallyu입니다." },
          ],
          answer: 0,
          feedback: fb("괄호 속 정의 활용.", "'banchan' (small side dishes served with rice)", "괄호 = 정의.", "side dishes", "반찬"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: NUNCHI, question: "Why do some writers translate 'nunchi' as 'eye-measure'?",
          options: [
            { text: "Because of the meanings of its two parts", why: "정답. nun(눈) + chi(헤아림)." },
            { text: "Because it is a medical term", why: "의학 용어가 아닙니다. nun(eye)과 chi(measure)를 하나씩 옮긴 말입니다." },
            { text: "Because it is measured in centimetres", why: "길이를 재는 것이 아닙니다. nun(eye)과 chi(measure)를 하나씩 옮긴 말입니다." },
          ],
          answer: 0,
          feedback: fb("어원 설명.", "made from 'nun' (eye) and 'chi' (measure)", "which is why = 그래서.", "which is why", "그래서 ~이다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: NUNCHI, question: "Which statement about 'jeong' is supported by the text?",
          options: [
            { text: "It can exist even in relationships that are not especially warm", why: "정답." },
            { text: "It means romantic love", why: "본문은 그렇게 말하지 않습니다." },
            { text: "It disappears quickly", why: "deep, lasting attachment입니다." },
          ],
          answer: 0,
          feedback: fb("뉘앙스 파악.", "It can exist even in relationships that are not especially warm.", "even = 심지어.", "lasting attachment", "오래 지속되는 애착"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: NUNCHI, question: "According to the writer, borrowed words are 'a sign of contact'. What does this mean?",
          options: [
            { text: "People borrow words when they start sharing another culture's experiences", why: "정답." },
            { text: "Words are borrowed only by accident", why: "우연이 아니라, 다른 문화의 경험을 나누기 시작할 때(when they start to share) 빌려 온다고 했습니다." },
            { text: "Borrowing words damages a language", why: "언어를 해친다는 말은 없습니다. 오히려 빈자리를 채운다(fill gaps)고 했습니다." },
          ],
          answer: 0,
          feedback: fb("주장 해석.", "people adopt another culture's vocabulary when they start to share its experiences", "More importantly = 더 중요한 근거.", "a sign of", "~의 징후"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: NUNCHI, question: "Why is explaining such words a valuable skill for learners?",
          options: [
            { text: "It makes you describe how something feels from the inside, not just what it is", why: "정답." },
            { text: "It helps you pass spelling tests", why: "철자 시험은 나오지 않습니다. because it forces us to describe 뒤가 이유입니다." },
            { text: "It means you don't need to learn English words", why: "영어로 설명하는 연습이므로 영어 낱말이 더 필요합니다. because it forces us to describe 뒤가 이유입니다." },
          ],
          answer: 0,
          feedback: fb("not only … but …", "not only what something is, but how it feels from the inside", "결론의 핵심.", "from the inside", "안에서 본"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: accents of English", titleKo: "듣기: 영어의 다양한 억양",
      objective: "연습용 가상 강의를 듣고 영어권 여러 지역 억양의 특징과 억양에 대한 태도를 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "pron:regional-accent-features"],
          audio: "(practice lecture) In most American accents, the 'r' after a vowel is pronounced, so 'car' and 'hard' have a clear 'r' sound.",
          options: ["Most American accents are rhotic.", "Americans never pronounce 'r'.", "Only British accents pronounce 'r'."], answers: ["Most American accents are rhotic."],
          feedback: fb("rhotic = 모음 뒤 r 발음.", "in MOST aMERican ACcents | the R … is proNOUNCED", "영국 남부는 non-rhotic.", "rhotic", "r 발음 억양"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "pron:regional-accent-features"],
          audio: "There is no such thing as speaking without an accent.",
          answers: ["There is no such thing as speaking without an accent.", "There is no such thing as speaking without an accent", "There's no such thing as speaking without an accent."],
          feedback: fb("no such thing as = 그런 건 없다.", "there's NO SUCH THING as SPEAKing withOUT an ACcent", "모든 화자는 억양이 있음.", "no such thing as", "~같은 건 없다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:regional-accent-features"],
          audio: "(practice lecture) Some Australian speakers use a rising tone at the end of statements, which can sound like a question to outsiders.",
          options: ["Rising intonation on statements can be misheard as questions.", "Australians only ask questions.", "Australian English has no intonation."], answers: ["Rising intonation on statements can be misheard as questions."],
          feedback: fb("high rising terminal.", "a RISing TONE at the END of STATEments", "의문이 아니라 확인·참여 신호.", "rising tone", "상승조"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:heritage"],
          audio: "An accent is part of a person's identity and heritage.",
          answers: ["An accent is part of a person's identity and heritage.", "An accent is part of a person's identity and heritage", "an accent is part of a person's identity and heritage"],
          feedback: fb("identity and heritage.", "an ACcent is PART of a PERson's iDENtity and HERitage", "억양 = 정체성.", "identity", "정체성"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:regional-accent-features"],
          audio: "(practice lecture) For international communication, clarity matters far more than sounding like a native speaker from any particular region.",
          options: ["Being clear is more important than having a native-like accent.", "Learners must copy a London accent exactly.", "Accents make communication impossible."], answers: ["Being clear is more important than having a native-like accent."],
          feedback: fb("far more than = 훨씬 더.", "CLARity MATters FAR MORE than SOUNDing like a NAtive SPEAKer", "국제 의사소통 관점.", "intelligibility", "명료성"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Lecturer: Which English accent do you find easiest to understand, and why?", promptKo: "선호하는 억양과 이유를 말하세요.",
          requirements: [
            { pattern: "\\b(because|since|as|probably|i think|i find)\\b", label: "이유" },
          ],
          feedback: fb("선호 + 이유.", "I find American accents easiest, probably because I grew up watching American films.", "find + 목적어 + 형용사.", "I find … easiest", "~이 가장 쉽다고 느낀다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a cultural comparison", titleKo: "쓰기: 문화 비교 글",
      objective: "한국과 다른 문화권의 관습(명절, 식사 예절, 선물 문화 등)을 비교하는 짧은 에세이를 씁니다. 비교·대조 연결어, 문화 용어 설명, 일반화를 완화하는 표현을 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence avoids an unfair generalisation?",
          options: [
            { text: "Many Koreans tend to pour drinks for others rather than for themselves.", why: "정답. many + tend to로 완화." },
            { text: "All Koreans always pour drinks for others.", why: "All과 always는 예외를 두지 않는 일반화입니다. Many와 tend to로 범위를 좁히세요." },
            { text: "Koreans never pour their own drinks.", why: "never는 예외를 두지 않는 말입니다. Many와 tend to로 범위를 좁히세요." },
          ],
          answer: 0,
          feedback: fb("완화: many, tend to, often.", "Many Koreans tend to pour drinks for others.", "문화 글의 핵심 예의.", "tend to", "~하는 경향이 있다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "vocab:heritage"], instruction: "Combine with 'whereas' to show contrast.", source: "In Korea, people often bring fruit when they visit someone's home. In many Western countries, guests often bring wine or flowers.",
          answers: ["In Korea, people often bring fruit when they visit someone's home, whereas in many Western countries guests often bring wine or flowers", "Whereas in Korea people often bring fruit when visiting someone's home, in many Western countries guests often bring wine or flowers", "In Korea, people often bring fruit when they visit someone's home, whereas in many Western countries, guests often bring wine or flowers", "In Korea people often bring fruit when they visit someone's home, whereas in many Western countries guests bring wine or flowers"],
          feedback: fb("whereas = 반면에.", "…, whereas in many Western countries guests often bring wine or flowers.", "대조 연결.", "whereas", "반면에"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "vocab:heritage", "grammar:eponyms-allusion"],
          prompt: "Write a short essay (150–190 words) comparing one custom in Korea with the same custom in another country.",
          promptKo: "한국의 관습 하나를 다른 나라의 같은 관습과 비교하는 짧은 에세이를 150~190단어로 쓰세요. 대조 연결어(whereas / while / in contrast / unlike) 1회 이상, 일반화 완화 표현(tend to / many / often / generally) 1회 이상, 한국어 용어를 영어로 설명하는 표현(known as / which means / called) 1회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(whereas|while|in contrast|unlike|on the other hand)\\b", label: "대조" },
            { pattern: "\\b(tend to|tends to|many|often|generally|usually|most)\\b", label: "일반화 완화" },
            { pattern: "\\b(known as|which means|called|meaning|refers to)\\b", label: "용어 설명" },
          ],
          sample: "Family festivals in Korea and the United States\nKorea's Chuseok and America's Thanksgiving are both autumn holidays that bring families together, but they reflect rather different values.\nChuseok, which falls on the fifteenth day of the eighth lunar month, is traditionally a time to honour ancestors. Many families perform a ceremony known as charye, which means setting out food and bowing to the memory of those who have died. Families also tend to visit ancestral graves to tidy them, a custom called beolcho.\nThanksgiving, in contrast, generally focuses on the living. Families gather for a large meal, usually featuring turkey, and many people use the occasion to reflect on what they are grateful for.\nThe two holidays share a love of food and a sense of homecoming. Both also cause enormous traffic jams. However, whereas Chuseok looks back across generations, Thanksgiving tends to look around the table.\nOf course, customs are changing in both countries. Many younger Koreans now skip the formal ceremony, while many Americans celebrate with friends rather than relatives. Yet the heart of both festivals remains the same: making time for the people who matter.",
          feedback: fb("공통점 → 차이(대조) → 변화 → 결론.", "whereas Chuseok looks back across generations, Thanksgiving tends to look around the table", "대구 표현으로 마무리.", "make time for", "~을 위해 시간을 내다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Expressions from myth and the Bible", titleKo: "신화와 성경에서 온 표현",
      objective: "그리스·로마 신화와 성경에서 유래한 표현(Achilles' heel, open Pandora's box, the Midas touch, a Trojan horse, a good Samaritan, the prodigal son, forbidden fruit, David and Goliath)의 의미와 소유격·관사·대소문자 사용을 익힙니다.",
      grammarTopicId: "myth-bible-expressions",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:myth-bible-expressions"], prompt: "'Maths is my Achilles' heel.' What does this mean?",
          options: [
            { text: "Maths is my main weakness", why: "정답. 아킬레우스의 유일한 약점." },
            { text: "Maths hurts my feet", why: "진짜 발뒤꿈치가 아닙니다. 아킬레스의 유일한 급소에서 온 '약점'이라는 비유입니다." },
            { text: "I'm excellent at maths", why: "아킬레스건은 '약점'이므로 잘한다는 말과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("Achilles' heel = 치명적 약점.", "Maths is my Achilles' heel.", "s로 끝나는 고대 이름: Achilles'.", "Achilles' heel", "아킬레스건, 약점"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:myth-bible-expressions"], sentence: "Changing the law could open ___ box: no one knows what problems might follow.",
          answers: ["Pandora's"], traps: { Pandora: "소유격 Pandora's box.", "a Pandora's": "정형 표현은 open Pandora's box (관사 없이 주로 씀)." },
          feedback: fb("open Pandora's box = 화근을 열다.", "It could open Pandora's box.", "판도라의 상자.", "Pandora's box", "판도라의 상자"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:myth-bible-expressions"], sentence: "Everything she invests in makes money; she has the Midas's touch.",
          answers: ["Everything she invests in makes money; she has the Midas touch"],
          feedback: fb("the Midas touch (소유격 없음).", "She has the Midas touch.", "고정 형태.", "the Midas touch", "손대는 것마다 성공하는 능력"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:myth-bible-expressions"], instruction: "Rewrite using 'a David and Goliath battle'.", source: "A tiny local shop is fighting a huge international chain.",
          answers: ["It's a David and Goliath battle between a tiny local shop and a huge international chain", "A tiny local shop is fighting a David and Goliath battle against a huge international chain", "It's a David and Goliath battle", "It is a David and Goliath battle between a tiny local shop and a huge international chain"],
          feedback: fb("David and Goliath = 약자 대 강자.", "It's a David and Goliath battle.", "명사 앞 수식으로 쓰임.", "David and Goliath", "다윗과 골리앗"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:myth-bible-expressions"], prompt: "A stranger stopped to help me change my tyre. He was a real ___.",
          options: [
            { text: "good Samaritan", why: "정답. 낯선 이를 돕는 사람 (누가복음의 비유)." },
            { text: "prodigal son", why: "방탕하다 돌아온 아들입니다." },
            { text: "Trojan horse", why: "내부에서 해를 끼치는 위장입니다." },
          ],
          answer: 0,
          feedback: fb("a good Samaritan.", "He was a real good Samaritan.", "Samaritan은 항상 대문자.", "good Samaritan", "선한 사마리아인"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:myth-bible-expressions"], ko: "그 무료 앱은 사실 데이터를 수집하는 트로이의 목마였다.",
          words: ["The", "free", "app", "was", "actually", "a", "Trojan", "horse", "for", "collecting", "data"], answers: ["The free app was actually a Trojan horse for collecting data"],
          feedback: fb("a Trojan horse = 위장된 위협.", "The free app was a Trojan horse.", "컴퓨터 악성 코드 Trojan도 여기서.", "Trojan horse", "트로이의 목마"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:myth-bible-expressions"], source: "금지된 것일수록 더 매력적이다. 금단의 열매처럼.",
          answers: ["The more forbidden something is, the more attractive it becomes, like forbidden fruit", "Forbidden things are always more attractive, like forbidden fruit", "The more forbidden something is, the more tempting it is, like forbidden fruit", "Something forbidden is more attractive, like forbidden fruit", "The more forbidden it is, the more attractive it is, like forbidden fruit"],
          feedback: fb("the more …, the more … + forbidden fruit.", "The more forbidden something is, the more attractive it becomes, like forbidden fruit.", "창세기의 금단의 열매.", "forbidden fruit", "금단의 열매"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 9 exam", titleKo: "9단원 시험",
      objective: "C2 9단원의 문화 어휘, 인유, 고유명사의 일반어화, 셰익스피어·신화·성경 표현, 지역 억양, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:catch-22"], prompt: "A Catch-22 is…",
          options: [
            { text: "a situation where you can't win because of contradictory rules", why: "정답." },
            { text: "a fishing technique", why: "문자 그대로가 아닙니다." },
            { text: "a lucky number", why: "22는 소설 제목의 번호일 뿐입니다. 규칙이 서로 모순되어 빠져나갈 수 없는 상황을 말합니다." },
          ],
          answer: 0,
          feedback: fb("Catch-22.", "It's a Catch-22.", "헬러 1961.", "Catch-22", "진퇴양난"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:allusion"], sentence: "The title of the film is an ___ to a famous poem.",
          answers: ["allusion", "reference"], traps: { illusion: "illusion은 착각입니다." },
          feedback: fb("an allusion to.", "an allusion to a famous poem", "allusion ≠ illusion.", "allusion", "인유"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:myth-bible-expressions"], sentence: "Public speaking is my Achilles heels.",
          answers: ["Public speaking is my Achilles' heel", "Public speaking is my Achilles heel"],
          feedback: fb("단수 heel.", "Public speaking is my Achilles' heel.", "약점 하나.", "Achilles' heel", "약점"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:shakespearean-phrases"], prompt: "'Searching for my lost ring on the beach was a wild-goose chase.' The search was…",
          options: [
            { text: "pointless and unsuccessful", why: "정답." },
            { text: "fast and exciting", why: "chase(추격)가 있어도 신나는 일이 아닙니다. 잡히지 않는 기러기를 쫓는 '헛수고'입니다." },
            { text: "about birds", why: "새를 찾은 것이 아닙니다. 잡히지 않는 기러기를 쫓는 '헛수고'라는 비유입니다." },
          ],
          answer: 0,
          feedback: fb("wild-goose chase = 헛수고.", "It was a wild-goose chase.", "셰익스피어.", "wild-goose chase", "헛수고"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:eponyms-allusion"], instruction: "Use an adjective formed from 'Kafka'.", source: "The process was absurdly complicated and frustrating, like something from a Kafka novel.",
          answers: ["The process was Kafkaesque", "The process was completely Kafkaesque", "It was a Kafkaesque process", "The whole process was Kafkaesque"],
          feedback: fb("Kafka + -esque.", "The process was Kafkaesque.", "부조리한 관료주의.", "Kafkaesque", "카프카적인"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:regional-accent-features"],
          audio: "(practice lecture) In much of northern England, 'bath' rhymes with 'math', while in the south it sounds more like 'barth'.",
          options: ["The 'bath' vowel differs between northern and southern England.", "Northern and southern English accents are identical.", "Only Americans say 'bath'."], answers: ["The 'bath' vowel differs between northern and southern England."],
          feedback: fb("BATH 모음 차이.", "BATH rhymes with MATH | … more like BARTH", "지역 정체성의 표지.", "rhyme with", "~와 운이 맞다"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:meet-your-waterloo"], ko: "그 무패 팀은 결국 결정적 패배를 당했다.",
          words: ["The", "unbeaten", "team", "finally", "met", "their", "Waterloo"], answers: ["The unbeaten team finally met their Waterloo"],
          feedback: fb("meet one's Waterloo.", "The unbeaten team finally met their Waterloo.", "team → their.", "unbeaten", "무패의"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: NUNCHI, question: "Which English words does the writer say do not quite capture 'nunchi'?",
          options: [
            { text: "Tact and empathy", why: "정답." },
            { text: "Shampoo and ketchup", why: "힌디어와 중국 말에서 빌려 온 예입니다. neither quite captures nunchi 앞의 두 단어가 답입니다." },
            { text: "Hallyu and K-drama", why: "한국어에서 온 단어들입니다. neither quite captures nunchi 앞의 두 단어가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "English has 'tact' and 'empathy', but neither quite captures nunchi.", "neither = 둘 다 아닌.", "neither", "둘 다 ~않다"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:big-brother", "grammar:eponyms-allusion"], source: "회사의 새 감시 프로그램은 정말 오웰적이다. 빅 브라더가 지켜보는 것 같다.",
          answers: ["The company's new monitoring software is truly Orwellian; it feels like Big Brother is watching", "The company's new surveillance program is really Orwellian. It's as if Big Brother is watching", "The company's new monitoring program is really Orwellian: it feels as if Big Brother is watching", "The company's new surveillance software is truly Orwellian; it's like Big Brother is watching", "The new monitoring software at the company is really Orwellian. It feels like Big Brother is watching"],
          feedback: fb("Orwellian + Big Brother.", "It's truly Orwellian; it feels like Big Brother is watching.", "같은 작품의 두 인유.", "Orwellian", "오웰적인"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Visitor: What's 'nunchi'? I keep hearing it in K-dramas.", promptKo: "정의와 비교로 설명하세요.",
          requirements: [
            { pattern: "\\b(it's like|a bit like|similar to|more like|it means|basically|reading the room|kind of)\\b", label: "정의·비교" },
          ],
          feedback: fb("정의 + 영어 유사 표현.", "Basically, it means sensing what others feel without being told, a bit like reading the room.", "without being told.", "read the room", "분위기를 읽다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "eponyms-allusion",
      level: "C2",
      title: "Names as common words",
      titleKo: "고유명사의 일반어화 (a Scrooge, Orwellian, Kafkaesque)",
      concept:
        "영어에서는 유명한 인물, 작가, 작품의 이름이 일반 명사나 형용사로 자주 쓰입니다. 'a real Scrooge'(구두쇠), 'a Romeo'(바람둥이, 연인), 'Orwellian'(전체주의적 감시의), 'Kafkaesque'(부조리하게 복잡한), 'a Catch-22 situation'(빠져나갈 수 없는 모순)이 대표적입니다. 이런 표현은 짧은 단어 하나로 풍부한 문화적 의미를 전달하는 인유(allusion)의 일종이며, 기사와 평론, 일상 대화에서 흔히 나타납니다.",
      structure: {
        formulas: [
          "a (real / bit of a) + 인물명 = 그런 유형의 사람: a real Scrooge, a bit of a Sherlock",
          "이름 + -ian / -ean: Orwellian, Shakespearean, Herculean, Hitchcockian",
          "이름 + -esque: Kafkaesque, Dantesque, picturesque(비고유)",
          "작품명 + 명사: a Catch-22 situation, a Jekyll-and-Hyde character",
          "이름 → 동사 (드묾): to boycott, to bowdlerise",
        ],
        parts: [
          { label: "noun use", ko: "a + 이름 = 유형" },
          { label: "-ian / -esque", ko: "~풍의, ~적인" },
          { label: "capitalisation", ko: "대부분 대문자 유지" },
        ],
        wordOrder: "고유명사 기원 형용사는 보통 대문자를 유지합니다(Orwellian, Kafkaesque). 다만 아주 일반화된 단어는 소문자로도 씁니다: boycott, sandwich, herculean/Herculean. 'a + 이름'에서는 real, typical, bit of a로 강조나 완화를 더합니다.",
      },
      explanation: [
        {
          heading: "인물 이름을 유형으로",
          body:
            "'My boss is a real Scrooge'에서 Scrooge는 찰스 디킨스의 『크리스마스 캐럴』(1843)에 나오는 구두쇠 에버니저 스크루지입니다. 원어민은 작품을 읽지 않았어도 이 표현을 '인색한 사람'의 뜻으로 압니다. 같은 방식으로 'a Romeo'는 낭만적인 연인이나 바람둥이, 'a Sherlock'은 예리한 관찰자, 'a Jekyll and Hyde'는 이중적인 성격의 사람을 가리킵니다. 부정관사 a를 붙여 '그런 유형의 한 사람'이라는 뜻을 만들고, real, typical, bit of a를 앞에 넣어 강조하거나 완화합니다. 이런 표현을 이해하려면 언어뿐 아니라 영어권의 문학과 대중문화에 대한 배경지식이 필요합니다.",
        },
        {
          heading: "-ian과 -esque 형용사",
          body:
            "작가나 예술가의 이름에 -ian(-ean)이나 -esque를 붙이면 '그 사람의 작품 세계 같은'이라는 형용사가 됩니다. 'Orwellian'은 조지 오웰의 『1984』처럼 국가가 시민을 감시하고 언어를 조작하는 상황을, 'Kafkaesque'는 프란츠 카프카의 소설처럼 부조리하고 출구 없는 관료주의를 묘사합니다. 'Hitchcockian'은 앨프리드 히치콕 영화 같은 긴장감을, 'Dickensian'은 디킨스 소설 속 빈곤하고 열악한 환경을 뜻합니다. 평론과 기사에서 매우 흔하며, 짧은 단어로 많은 이미지를 불러일으키는 효과가 있습니다.",
        },
        {
          heading: "사용할 때 주의할 점",
          body:
            "인유는 듣는 사람이 출처를 알 때만 효과가 있습니다. 국제적인 청중에게 쓸 때는 'a Catch-22 situation, where you can't win either way'처럼 짧은 설명을 덧붙이는 것이 좋습니다. 또 이런 표현은 시간이 지나며 원래 의미에서 멀어지기도 합니다. 'Big Brother'는 오웰 소설의 독재자이지만 동명의 리얼리티 TV 프로그램 때문에 의미가 섞이기도 합니다. 한국어 화자에게 익숙한 '놀부 같은 사람', '홍길동처럼'과 비슷한 원리이므로, 한국 문화를 영어로 설명할 때 이런 인유를 소개하고 설명하는 것도 좋은 연습이 됩니다.",
        },
      ],
      examples: [
        { en: "My boss is a real Scrooge.", ko: "우리 사장님은 진짜 구두쇠야.", note: "a + 인물명" },
        { en: "The new surveillance law is frankly Orwellian.", ko: "새 감시법은 솔직히 오웰적이다.", note: "-ian" },
        { en: "Getting a visa was a Kafkaesque nightmare.", ko: "비자 받기는 카프카적인 악몽이었다.", note: "-esque" },
        { en: "It's a Catch-22 situation.", ko: "진퇴양난의 상황이다.", note: "작품명 + 명사" },
        { en: "The director's films have a Hitchcockian sense of suspense.", ko: "그 감독의 영화는 히치콕 같은 긴장감이 있다.", note: "-ian" },
        { en: "He's a bit of a Sherlock.", ko: "그는 좀 셜록 같은 데가 있다.", note: "bit of a" },
      ],
      mistakes: [
        { wrong: "a Kafka nightmare", right: "a Kafkaesque nightmare", why: "형용사형 -esque." },
        { wrong: "My boss is Scrooge-like person.", right: "My boss is a real Scrooge.", why: "a + 이름으로 유형 표현." },
        { wrong: "orwellian (격식 글)", right: "Orwellian", why: "고유명사 기원 형용사는 대문자." },
      ],
      comparison: {
        title: "인유 표현과 일반 표현",
        headers: ["인유", "일반 표현"],
        rows: [
          { a: "a real Scrooge", b: "a very mean person" },
          { a: "Orwellian", b: "involving extreme state control and surveillance" },
          { a: "Kafkaesque", b: "absurdly complicated and frustrating" },
          { a: "a Catch-22", b: "a situation with no way out" },
        ],
        summary: "인유는 짧고 풍부하지만, 청중이 모를 수 있으면 짧은 설명을 덧붙이세요.",
      },
    },
    {
      id: "shakespearean-phrases",
      level: "C2",
      title: "Shakespearean expressions in modern English",
      titleKo: "현대 영어 속 셰익스피어 표현",
      concept:
        "윌리엄 셰익스피어(1564–1616)의 희곡에서 처음 기록되었거나 대중화된 표현 중 상당수가 오늘날 일상 영어에 남아 있습니다. 'the green-eyed monster'(질투, 『오셀로』), 'a wild-goose chase'(헛수고, 『로미오와 줄리엣』), 'wear your heart on your sleeve'(감정을 숨기지 않다, 『오셀로』), 'the world is your oyster'(무엇이든 할 수 있다, 『윈저의 즐거운 아낙네들』), 'the be-all and end-all'(가장 중요한 것, 『맥베스』), 'star-crossed lovers'(비운의 연인, 『로미오와 줄리엣』)가 대표적입니다. 현대 영어에서는 대명사, 시제, 품사를 문맥에 맞게 조정해 사용합니다.",
      structure: {
        formulas: [
          "대명사 조정: the world's mine oyster → the world is your/our oyster",
          "소유격 조정: wear your heart on your sleeve → He wears his heart on his sleeve.",
          "명사 앞 수식: a wild-goose chase, star-crossed lovers",
          "주로 부정문: X isn't the be-all and end-all.",
          "정관사 고정: the green-eyed monster",
        ],
        parts: [
          { label: "fixed core", ko: "핵심 단어는 고정" },
          { label: "adjusted parts", ko: "대명사·소유격·시제는 조정" },
          { label: "source", ko: "출처를 알면 뉘앙스가 깊어짐" },
        ],
        wordOrder: "하이픈은 명사 앞 수식 형용사에 씁니다: 'a wild-goose chase', 'star-crossed lovers', 'green-eyed'. 'the be-all and end-all'은 하이픈 두 개를 포함한 하나의 명사구입니다.",
      },
      explanation: [
        {
          heading: "셰익스피어와 영어",
          body:
            "셰익스피어는 영어 역사에서 가장 많이 인용되는 작가입니다. 옥스퍼드 영어 사전에는 셰익스피어의 작품이 첫 기록인 단어와 표현이 매우 많습니다. 다만 학자들은 이 중 상당수가 셰익스피어가 직접 만든 것이 아니라, 당시 쓰이던 말이 그의 작품에 처음 기록되었거나 그의 작품을 통해 널리 퍼진 것이라고 지적합니다. 어느 쪽이든 그의 희곡이 수백 년 동안 공연되고 교육되면서 많은 표현이 일상어가 되었고, 오늘날 원어민은 출처를 모른 채 이 표현을 쓰는 경우가 많습니다.",
        },
        {
          heading: "형태 조정하기",
          body:
            "셰익스피어의 원문은 초기 현대 영어(Early Modern English)라서 현대 영어와 형태가 다릅니다. 『윈저의 즐거운 아낙네들』의 'the world's mine oyster'는 현대 영어에서 'the world is your oyster'로 주어에 맞게 대명사가 바뀝니다. 『오셀로』의 'I will wear my heart upon my sleeve'는 'He wears his heart on his sleeve'처럼 소유격과 전치사가 조정됩니다. 핵심 단어(heart, sleeve, oyster)는 고정하고 문법적 요소만 바꾸는 것이 원칙입니다. 'a wild goose's chase'처럼 형태를 임의로 바꾸면 어색하게 들립니다.",
        },
        {
          heading: "효과적으로 사용하기",
          body:
            "이런 표현은 대화와 글에 생동감과 교양 있는 느낌을 줍니다. 'Don't let the green-eyed monster get the better of you'는 'Don't be jealous'보다 부드럽고 재치 있게 들립니다. 'Money isn't the be-all and end-all'은 주로 부정문으로 쓰여 '돈이 전부는 아니다'라는 균형 잡힌 관점을 표현합니다. 다만 한 글에 여러 개를 몰아 쓰면 과장되고 상투적으로 느껴질 수 있으므로, 강조하고 싶은 곳에 하나 정도 쓰는 것이 효과적입니다. 출처를 알면 문학 작품, 영화 제목, 기사 헤드라인에 숨어 있는 인유도 더 잘 이해할 수 있습니다.",
        },
      ],
      examples: [
        { en: "Don't let the green-eyed monster get the better of you.", ko: "질투에 지지 마.", note: "Othello" },
        { en: "Looking for a cheap flat in the centre was a wild-goose chase.", ko: "시내에서 싼 집을 찾는 건 헛수고였다.", note: "Romeo and Juliet" },
        { en: "He always wears his heart on his sleeve.", ko: "그는 늘 감정을 숨기지 않는다.", note: "Othello" },
        { en: "You're young and talented; the world is your oyster.", ko: "넌 젊고 재능 있어. 세상이 네 것이야.", note: "The Merry Wives of Windsor" },
        { en: "Money isn't the be-all and end-all.", ko: "돈이 전부는 아니다.", note: "Macbeth" },
        { en: "They were a pair of star-crossed lovers.", ko: "그들은 비운의 연인이었다.", note: "Romeo and Juliet" },
      ],
      mistakes: [
        { wrong: "It was a wild goose's chase.", right: "It was a wild-goose chase.", why: "고정 형태." },
        { wrong: "He wears the heart on the sleeve.", right: "He wears his heart on his sleeve.", why: "소유격을 주어에 맞춤." },
        { wrong: "The world is mine oyster. (현대 대화)", right: "The world is my oyster.", why: "현대 영어 형태." },
      ],
      comparison: {
        title: "셰익스피어 원문 vs 현대 표현",
        headers: ["원문 (작품)", "현대 표현"],
        rows: [
          { a: "the world's mine oyster (Merry Wives)", b: "the world is your oyster" },
          { a: "I will wear my heart upon my sleeve (Othello)", b: "wear your heart on your sleeve" },
          { a: "the green-eyed monster (Othello)", b: "the green-eyed monster (= jealousy)" },
          { a: "be the be-all and the end-all (Macbeth)", b: "isn't the be-all and end-all" },
        ],
        summary: "핵심 단어는 지키고, 대명사·소유격·시제만 문맥에 맞게 바꾸세요.",
      },
    },
    {
      id: "myth-bible-expressions",
      level: "C2",
      title: "Expressions from myth and the Bible",
      titleKo: "신화와 성경에서 온 표현",
      concept:
        "그리스·로마 신화와 성경은 영어 관용 표현의 큰 원천입니다. 신화에서 온 'Achilles' heel'(치명적 약점), 'open Pandora's box'(화근을 열다), 'the Midas touch'(손대는 것마다 성공), 'a Trojan horse'(내부에 숨은 위협), 'a Herculean task'(엄청난 일), 성경에서 온 'a good Samaritan'(낯선 이를 돕는 사람), 'the prodigal son'(돌아온 탕자), 'forbidden fruit'(금단의 열매), 'David and Goliath'(약자 대 강자)가 대표적입니다. 소유격, 관사, 대문자 사용이 표현마다 고정되어 있어 정확한 형태를 익혀야 합니다.",
      structure: {
        formulas: [
          "소유격 고정: Achilles' heel, Pandora's box",
          "소유격 없음: the Midas touch, a Trojan horse, a Herculean task",
          "관사 + 형용사 + 고유명사: a good Samaritan, the prodigal son",
          "무관사: forbidden fruit, David and Goliath (명사 앞 수식: a David and Goliath battle)",
          "동사와 결합: open Pandora's box, have the Midas touch",
        ],
        parts: [
          { label: "myth", ko: "그리스·로마 신화" },
          { label: "Bible", ko: "구약·신약 성경" },
          { label: "fixed form", ko: "소유격·관사·대문자 고정" },
        ],
        wordOrder: "s로 끝나는 고대 이름의 소유격은 보통 아포스트로피만 붙입니다: Achilles' heel(Achilles's도 가끔 보임). 대문자는 고유명사 부분에만: a good Samaritan, a Trojan horse, the Midas touch.",
      },
      explanation: [
        {
          heading: "신화에서 온 표현",
          body:
            "그리스 신화의 영웅 아킬레우스는 어머니가 발뒤꿈치를 잡고 스틱스강에 담갔기 때문에 그 부분만 약점으로 남았다고 전해집니다. 그래서 'Achilles' heel'은 강한 사람이나 조직의 치명적인 약점을 뜻합니다. 판도라는 열지 말라는 상자를 열어 세상에 온갖 재앙을 풀어놓았고, 'open Pandora's box'는 예측할 수 없는 문제들을 일으키는 행동을 가리킵니다. 미다스 왕은 손대는 모든 것이 금이 되었고, 트로이 목마는 선물로 위장한 침입 수단이었습니다. 이 표현들은 정치, 경제, 기술 기사에서 특히 자주 쓰입니다. 'a Trojan horse'는 오늘날 컴퓨터 악성 코드의 이름(Trojan)으로도 쓰입니다.",
        },
        {
          heading: "성경에서 온 표현",
          body:
            "성경은 수백 년 동안 영어권에서 가장 널리 읽힌 책이었기 때문에 많은 표현이 일상어가 되었습니다. 'a good Samaritan'은 누가복음의 비유에서 강도 만난 사람을 도운 사마리아인에서 왔고, 오늘날 낯선 이를 대가 없이 돕는 사람을 뜻합니다. 'the prodigal son'은 재산을 탕진하고 돌아온 아들의 비유에서, 'forbidden fruit'은 창세기의 에덴동산 이야기에서 왔습니다. 'David and Goliath'는 작은 다윗이 거인 골리앗을 이긴 이야기로, 약자가 강자에 맞서는 상황에 씁니다. 종교적 의미와 별개로 세속적인 문맥에서도 널리 쓰입니다.",
        },
        {
          heading: "정확한 형태 익히기",
          body:
            "이 표현들은 형태가 고정되어 있어 작은 변화도 어색하게 들립니다. 'Achilles' heel'은 소유격이지만 'the Midas touch'는 소유격 없이 씁니다('the Midas's touch' ✗). 'Pandora's box'는 보통 'open Pandora's box'처럼 관사 없이 쓰입니다. 'a good Samaritan'에서 good은 소문자, Samaritan은 대문자입니다. 'David and Goliath'는 명사 앞에서 형용사처럼 쓰여 'a David and Goliath battle'이 됩니다. 의미뿐 아니라 이런 문법적 형태까지 하나의 덩어리로 익히는 것이 C2 수준의 정확성입니다.",
        },
      ],
      examples: [
        { en: "Maths is my Achilles' heel.", ko: "수학은 내 약점이다.", note: "myth, 소유격" },
        { en: "Changing the law could open Pandora's box.", ko: "법을 바꾸면 판도라의 상자를 열 수도 있다.", note: "myth" },
        { en: "Everything she invests in makes money; she has the Midas touch.", ko: "그녀가 투자하는 건 다 돈이 된다. 미다스의 손이다.", note: "myth, 소유격 없음" },
        { en: "The free app was a Trojan horse for collecting data.", ko: "그 무료 앱은 데이터 수집을 위한 트로이 목마였다.", note: "myth" },
        { en: "A stranger stopped to help; he was a real good Samaritan.", ko: "낯선 사람이 멈춰서 도와줬다. 진짜 선한 사마리아인이었다.", note: "Bible" },
        { en: "It's a David and Goliath battle.", ko: "다윗과 골리앗의 싸움이다.", note: "Bible, 명사 앞 수식" },
      ],
      mistakes: [
        { wrong: "She has the Midas's touch.", right: "She has the Midas touch.", why: "소유격 없음." },
        { wrong: "Public speaking is my Achilles heels.", right: "Public speaking is my Achilles' heel.", why: "단수 heel." },
        { wrong: "He was a Good samaritan.", right: "He was a good Samaritan.", why: "고유명사만 대문자." },
      ],
      comparison: {
        title: "출처와 의미",
        headers: ["표현 (출처)", "의미"],
        rows: [
          { a: "Achilles' heel (myth)", b: "치명적 약점" },
          { a: "Pandora's box (myth)", b: "예측 못 한 문제의 근원" },
          { a: "a good Samaritan (Bible)", b: "대가 없이 돕는 사람" },
          { a: "David and Goliath (Bible)", b: "약자 대 강자" },
        ],
        summary: "출처를 알면 의미가 선명해지고, 고정된 형태를 지키면 자연스럽습니다.",
      },
    },
  ],
  pron: [
    {
      id: "regional-accent-features",
      level: "C2",
      title: "Features of regional accents",
      titleKo: "영어권 지역 억양의 특징",
      sounds: [
        { symbol: "rhotic /r/", label: "모음 뒤 r 발음: 미국 대부분, 스코틀랜드, 아일랜드" },
        { symbol: "non-rhotic", label: "모음 뒤 r 생략: 잉글랜드 남부, 호주, 뉴질랜드" },
        { symbol: "[ʔ]", label: "성문 폐쇄음: butter → bu'er (런던 등)" },
        { symbol: "[ɾ]", label: "탄설음: water → wa[ɾ]er (미국)" },
        { symbol: "BATH /ɑː/ ~ /a/", label: "잉글랜드 남부 /ɑː/ vs 북부 /a/" },
        { symbol: "/x/", label: "스코틀랜드: loch" },
      ],
      mouth:
        "r 발음 억양에서는 car, hard의 r에서 혀끝을 살짝 말아 올립니다(미국) 또는 가볍게 튕깁니다(스코틀랜드 일부). 성문 폐쇄음 [ʔ]는 혀를 쓰지 않고 성대를 잠깐 막았다 여는 소리로, 'uh-oh'의 가운데 끊김과 같습니다. 스코틀랜드의 /x/는 혀 뒷부분을 연구개에 가까이 대고 바람을 마찰시키며, 한국어 '흐'를 세게 긁는 소리와 비슷합니다.",
      voicing:
        "억양 차이는 개별 소리뿐 아니라 리듬과 음높이에도 나타납니다. 일부 호주·뉴질랜드 화자와 젊은 영미권 화자는 평서문 끝을 올리는 경향(high rising terminal)이 있어, 질문이 아니라 '듣고 있지?'라는 참여 확인 신호로 쓰입니다. 아일랜드 영어는 음높이 변화가 크고 리듬이 노래하듯 들린다고 묘사되기도 합니다.",
      koreanDifficulty:
        "한국 영어 교육은 주로 미국식 발음을 기준으로 하므로, 한국인 학습자는 영국·호주·스코틀랜드 억양을 들을 때 water의 t, car의 r, bath의 모음 차이 때문에 익숙한 단어를 놓치기 쉽습니다. 목표는 특정 억양을 완벽히 흉내 내는 것이 아니라, 다양한 억양을 알아듣는 능력과 국제적으로 명료하게 들리는 자기 발음을 갖추는 것입니다.",
      stress:
        "단어 강세는 억양마다 대체로 같지만 예외도 있습니다: advertisement (영 adVERtisement / 미 ADvertisement), garage (영 GARage / 미 gaRAGE), controversy (영 conTROversy 또는 CONtroversy). 이런 단어는 두 가지 모두 들을 수 있도록 익혀 둡니다.",
      linking:
        "비r음 억양에서도 다음 단어가 모음으로 시작하면 r이 다시 나타납니다(linking r): 'car_ride'에는 r이 없지만 'car_engine'에서는 /r/가 들립니다. 원래 r이 없는 곳에 r을 넣기도 합니다(intrusive r): 'law_and order' → 'law-r-and order'.",
      intonation:
        "평서문 끝 상승(일부 호주·뉴질랜드·젊은 화자): 'I went to the shops ↗ and they were closed ↗.' 이는 질문이 아니라 상대의 주의를 확인하는 기능입니다. 표준 남부 영국 영어와 미국 영어의 평서문은 대체로 하강조입니다.",
      examples: [
        { word: "car", ipa: "/kɑː/ (UK) · /kɑːr/ (US)", ko: "차" },
        { word: "water", ipa: "/ˈwɔːtə/ (UK) · /ˈwɑːɾɚ/ (US)", ko: "물" },
        { word: "bath", ipa: "/bɑːθ/ (S. Eng.) · /baθ/ (N. Eng.)", ko: "목욕" },
        { word: "grass", ipa: "/ɡrɑːs/ (S. Eng.) · /ɡras/ (N. Eng.)", ko: "풀" },
        { word: "butter", ipa: "/ˈbʌtə/ · [ˈbʌʔə] (London)", ko: "버터" },
        { word: "loch", ipa: "/lɒx/", ko: "(스코틀랜드) 호수" },
        { word: "tomato", ipa: "/təˈmɑːtəʊ/ (UK) · /təˈmeɪɾoʊ/ (US)", ko: "토마토" },
        { word: "schedule", ipa: "/ˈʃedjuːl/ (UK) · /ˈskedʒuːl/ (US)", ko: "일정" },
        { word: "garage", ipa: "/ˈɡærɑːʒ/ (UK) · /ɡəˈrɑːʒ/ (US)", ko: "차고" },
        { word: "advertisement", ipa: "/ədˈvɜːtɪsmənt/ (UK) · /ˌædvɚˈtaɪzmənt/ (US)", ko: "광고" },
        { word: "heritage", ipa: "/ˈherɪtɪdʒ/", ko: "유산" },
      ],
    },
  ],
  vocab: [
    {
      id: "allusion", word: "allusion", ko: "인유, 간접적 언급", ipa: "/əˈluːʒn/", pos: "noun", level: "C2",
      examples: [
        { en: "Calling it 'a real Catch-22' is an allusion to Heller's novel.", ko: "그것을 'Catch-22'라고 부르는 건 헬러 소설에 대한 인유다." },
        { en: "The poem is full of biblical allusions.", ko: "그 시는 성경 인유로 가득하다." },
      ],
      synonyms: ["reference", "hint", "mention"], antonyms: [], collocations: ["an allusion to", "literary allusions", "make an allusion"],
      mistake: "illusion(착각)과 혼동 주의.",
      usage: "다른 작품이나 인물, 사건을 간접적으로 언급하는 것.",
    },
    {
      id: "allude", word: "allude (to)", ko: "넌지시 언급하다", ipa: "/əˈluːd/", pos: "verb", level: "C2",
      examples: [
        { en: "She alluded to Martin Luther King's famous words.", ko: "그녀는 마틴 루서 킹의 유명한 말을 넌지시 언급했다." },
        { en: "He alluded to problems without giving details.", ko: "그는 자세히 말하지 않고 문제가 있음을 암시했다." },
      ],
      synonyms: ["refer to", "hint at", "touch on"], antonyms: ["state explicitly"], collocations: ["allude to", "briefly allude to"],
      mistake: "항상 to와 함께. elude(피하다)와 구별.",
      usage: "직접 말하지 않고 간접적으로 가리키다.",
    },
    {
      id: "iconic", word: "iconic", ko: "상징적인, 대표적인", ipa: "/aɪˈkɒnɪk/", pos: "adjective", level: "C2",
      examples: [
        { en: "The Eiffel Tower is an iconic landmark.", ko: "에펠탑은 상징적인 랜드마크다." },
        { en: "It's one of the most iconic scenes in film history.", ko: "그것은 영화사에서 가장 상징적인 장면 중 하나다." },
      ],
      synonyms: ["emblematic", "symbolic", "legendary"], antonyms: ["obscure"], collocations: ["an iconic image", "iconic status", "an iconic landmark"],
      mistake: "명사 icon, 형용사 iconic.",
      usage: "어떤 문화나 시대를 대표하는 상징이 된.",
    },
    {
      id: "proverbial", word: "proverbial", ko: "속담에 나오는, 흔히 말하는", ipa: "/prəˈvɜːbiəl/", pos: "adjective", level: "C2",
      examples: [
        { en: "He was like the proverbial kid in a sweet shop.", ko: "그는 흔히 말하는 사탕 가게 속 아이 같았다." },
        { en: "Her generosity is proverbial.", ko: "그녀의 너그러움은 유명하다." },
      ],
      synonyms: ["well-known", "legendary", "famous"], antonyms: ["unknown"], collocations: ["the proverbial + 명사", "proverbial wisdom"],
      mistake: "the proverbial은 관용구 속 단어임을 표시.",
      usage: "속담·관용구에 나오는; 누구나 아는.",
    },
    {
      id: "folklore", word: "folklore", ko: "민속, 전설", ipa: "/ˈfəʊklɔː/", pos: "noun", level: "C2",
      examples: [
        { en: "Dokkaebi appear frequently in Korean folklore.", ko: "도깨비는 한국 민속에 자주 등장한다." },
        { en: "According to local folklore, the lake is haunted.", ko: "지역 전설에 따르면 그 호수에는 유령이 나온다." },
      ],
      synonyms: ["legend", "myth", "tradition"], antonyms: [], collocations: ["Korean folklore", "according to folklore", "folk tale"],
      mistake: "셀 수 없는 명사 (a folklore ✗).",
      usage: "한 공동체에 전해 내려오는 이야기, 믿음, 관습.",
    },
    {
      id: "heritage", word: "heritage", ko: "유산, 전통", ipa: "/ˈherɪtɪdʒ/", pos: "noun", level: "C2",
      examples: [
        { en: "Hanok villages are part of Korea's cultural heritage.", ko: "한옥 마을은 한국 문화유산의 일부다." },
        { en: "She is proud of her Irish heritage.", ko: "그녀는 아일랜드 혈통을 자랑스러워한다." },
      ],
      synonyms: ["legacy", "tradition", "inheritance"], antonyms: [], collocations: ["cultural heritage", "World Heritage Site", "national heritage"],
      mistake: "inheritance(개인 상속 재산)와 구별.",
      usage: "과거로부터 물려받은 문화, 전통, 건축물 등.",
    },
    {
      id: "catch-22", word: "Catch-22", ko: "진퇴양난, 모순된 상황", ipa: "/ˌkætʃ twenti ˈtuː/", pos: "noun", level: "C2",
      examples: [
        { en: "It's a Catch-22: no experience, no job; no job, no experience.", ko: "진퇴양난이다. 경력이 없으면 일자리가 없고, 일자리가 없으면 경력도 없다." },
        { en: "We're in a Catch-22 situation.", ko: "우리는 빠져나갈 수 없는 상황에 있다." },
      ],
      synonyms: ["no-win situation", "vicious circle", "double bind"], antonyms: [], collocations: ["a Catch-22 situation", "a classic Catch-22"],
      mistake: "조지프 헬러의 소설 『캐치-22』(1961)에서.",
      usage: "모순된 규칙 때문에 어떤 선택으로도 벗어날 수 없는 상황.",
    },
    {
      id: "big-brother", word: "Big Brother", ko: "빅 브라더, 감시하는 권력", ipa: "/ˌbɪɡ ˈbrʌðə/", pos: "noun", level: "C2",
      examples: [
        { en: "With cameras everywhere, it feels like Big Brother is watching.", ko: "카메라가 곳곳에 있어 빅 브라더가 지켜보는 것 같다." },
        { en: "Critics called the scheme a Big Brother policy.", ko: "비평가들은 그 계획을 빅 브라더식 정책이라고 불렀다." },
      ],
      synonyms: ["the surveillance state"], antonyms: [], collocations: ["Big Brother is watching (you)", "Big Brother tactics"],
      mistake: "오웰의 『1984』(1949)에서. 대문자.",
      usage: "시민을 감시하고 통제하는 권력.",
    },
    {
      id: "scrooge", word: "Scrooge", ko: "구두쇠", ipa: "/skruːdʒ/", pos: "noun", level: "C2",
      examples: [
        { en: "Don't be such a Scrooge!", ko: "그렇게 인색하게 굴지 마!" },
        { en: "My boss is a real Scrooge.", ko: "우리 사장은 진짜 구두쇠야." },
      ],
      synonyms: ["miser", "skinflint", "penny-pincher"], antonyms: ["philanthropist"], collocations: ["a real Scrooge", "Scrooge-like"],
      mistake: "디킨스 『크리스마스 캐럴』(1843)의 인물. 소문자로도 씀.",
      usage: "돈을 쓰는 데 지나치게 인색한 사람.",
    },
    {
      id: "pyrrhic-victory", word: "Pyrrhic victory", ko: "상처뿐인 승리", ipa: "/ˌpɪrɪk ˈvɪktəri/", pos: "noun", level: "C2",
      examples: [
        { en: "Winning the lawsuit was a Pyrrhic victory.", ko: "소송에서 이긴 것은 상처뿐인 승리였다." },
        { en: "The election win proved to be a Pyrrhic victory.", ko: "선거 승리는 상처뿐인 승리로 드러났다." },
      ],
      synonyms: ["hollow victory", "costly win"], antonyms: ["clear victory"], collocations: ["a Pyrrhic victory", "prove to be a Pyrrhic victory"],
      mistake: "에페이로스의 왕 피로스가 로마와 싸워 큰 손실을 입고 이긴 데서.",
      usage: "이겼지만 대가가 너무 커서 사실상 손해인 승리.",
    },
    {
      id: "meet-your-waterloo", word: "meet your Waterloo", ko: "결정적인 패배를 당하다", ipa: "/ˌmiːt jɔː ˌwɔːtəˈluː/", pos: "idiom", level: "C2",
      examples: [
        { en: "The unbeaten champion finally met his Waterloo.", ko: "무패의 챔피언이 마침내 결정적 패배를 당했다." },
        { en: "The project met its Waterloo at the budget meeting.", ko: "그 프로젝트는 예산 회의에서 결정적으로 무산되었다." },
      ],
      synonyms: ["suffer a decisive defeat", "come unstuck"], antonyms: ["triumph"], collocations: ["meet his/her/their Waterloo"],
      mistake: "1815년 나폴레옹이 패한 워털루 전투에서. 소유격을 주어에 맞춤.",
      usage: "오랫동안 성공하던 사람이 마침내 결정적으로 패하다.",
    },
    {
      id: "quixotic", word: "quixotic", ko: "비현실적으로 이상주의적인", ipa: "/kwɪkˈsɒtɪk/", pos: "adjective", level: "C2",
      examples: [
        { en: "It was a quixotic attempt to end world poverty single-handedly.", ko: "혼자서 세계 빈곤을 없애려는 비현실적인 시도였다." },
        { en: "His quixotic campaign attracted few supporters.", ko: "그의 이상주의적인 캠페인은 지지자가 거의 없었다." },
      ],
      synonyms: ["idealistic", "unrealistic", "romantic"], antonyms: ["pragmatic", "realistic"], collocations: ["a quixotic quest", "a quixotic attempt"],
      mistake: "세르반테스 『돈키호테』에서. 발음 /kwɪkˈsɒtɪk/.",
      usage: "고귀하지만 현실성이 없는.",
    },
  ],
};
