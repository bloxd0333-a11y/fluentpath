import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u3";

const HOUR =
  "A classic short story: Kate Chopin's 'The Story of an Hour' (1894)\nThe American writer Kate Chopin's 'The Story of an Hour' is barely a thousand words long, yet it remains one of the most widely studied short stories in English. It opens with a single, carefully balanced sentence: 'Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband's death.'\nThe news is that Brently Mallard has been killed in a railway accident. Mrs Mallard weeps, then goes alone to her room, where she sits in an armchair facing an open window. Outside, the trees are alive with the new spring, and patches of blue sky are breaking through the clouds. Chopin uses this imagery of renewal to prepare the reader for something unexpected: slowly, Mrs Mallard realises that she feels not only grief but a sense of freedom. She begins to whisper, 'Free! Body and soul free!'\nMuch of the story's power comes from the way Chopin moves between the narrator's voice and the character's thoughts. We are never told directly that Mrs Mallard's marriage was unhappy; instead, we share her private recognition that the years ahead will belong to her alone.\nThe ending is a masterpiece of irony. The front door opens, and Brently Mallard walks in, unharmed; he had been nowhere near the accident. Mrs Mallard collapses and dies. When the doctors arrive, they declare that she died of heart disease, 'of the joy that kills'. The reader, of course, knows that it was not joy that killed her, but the sudden loss of the freedom she had glimpsed for just one hour.";

export const c2u3: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Literary terms", titleKo: "문학 용어",
      objective: "문학 작품을 분석할 때 쓰는 용어(metaphor, protagonist, narrator, irony, motif, allegory)를 익힙니다.",
      vocabIds: ["metaphor", "protagonist", "narrator", "irony", "motif", "allegory"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:protagonist"], prompt: "The main character in a story is called the ___.",
          options: [
            { text: "protagonist", why: "정답. 주인공." },
            { text: "antagonist", why: "antagonist는 주인공과 대립하는 인물입니다." },
            { text: "narrator", why: "narrator는 이야기를 들려주는 화자로, 주인공과 다를 수 있습니다." },
          ],
          answer: 0,
          feedback: fb("protagonist = 주인공.", "Mrs Mallard is the protagonist of the story.", "반대 antagonist.", "the protagonist", "주인공"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:metaphor"], sentence: "'Time is a thief' is a ___: it describes time as if it were a thief.",
          answers: ["metaphor"], traps: { simile: "simile은 like/as를 써서 비교합니다 (Time is like a thief).", metaphysics: "형이상학입니다." },
          feedback: fb("metaphor = 은유 (like/as 없이).", "'Time is a thief' is a metaphor.", "simile = 직유.", "an extended metaphor", "확장된 은유"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:irony"], prompt: "A fire station burns down. This is an example of ___.",
          options: [
            { text: "situational irony", why: "정답. 기대와 정반대의 결과." },
            { text: "a metaphor", why: "비유가 아니라 실제 사건입니다." },
            { text: "an allegory", why: "allegory는 이야기 전체가 다른 의미를 상징하는 것입니다." },
          ],
          answer: 0,
          feedback: fb("situational irony = 상황적 아이러니.", "A fire station burning down is situational irony.", "dramatic irony = 독자만 아는 것.", "dramatic irony", "극적 아이러니"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:narrator"], sentence: "The story is told by a first-person narration who cannot be trusted.",
          answers: ["The story is told by a first-person narrator who cannot be trusted", "The story is told by an unreliable first-person narrator"],
          feedback: fb("사람 = narrator, 행위 = narration.", "The story is told by a first-person narrator who cannot be trusted.", "unreliable narrator.", "an unreliable narrator", "신뢰할 수 없는 화자"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:motif"], sentence: "The open window is a recurring ___ in the story, suggesting freedom.",
          answers: ["motif", "symbol", "image"], traps: { motive: "motive는 동기입니다.", motion: "motion은 움직임입니다." },
          feedback: fb("motif = 반복되는 모티프.", "The open window is a recurring motif.", "motive와 구별.", "a recurring motif", "반복되는 모티프"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:allegory"], ko: "'동물농장'은 러시아 혁명에 대한 우화로 읽힌다.",
          words: ["Animal", "Farm", "is", "read", "as", "an", "allegory", "of", "the", "Russian", "Revolution"], answers: ["Animal Farm is read as an allegory of the Russian Revolution"],
          feedback: fb("allegory = 우화, 풍유.", "Animal Farm is read as an allegory of the Russian Revolution.", "조지 오웰, 1945.", "a political allegory", "정치적 우화"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:irony", "vocab:protagonist"], source: "이야기의 결말은 아이러니하다. 주인공은 기쁨이 아니라 자유를 잃은 충격으로 죽는다.",
          answers: ["The ending of the story is ironic. The protagonist dies not of joy but of the shock of losing her freedom", "The story's ending is ironic. The protagonist dies not of joy but of the shock of losing her freedom", "The ending of the story is ironic: the protagonist dies not from joy but from the shock of losing her freedom", "The ending is ironic. The protagonist dies not of joy but from the shock of losing her freedom", "The story's ending is ironic: the protagonist dies not of joy but of the shock of losing her freedom"],
          feedback: fb("not A but B.", "The protagonist dies not of joy but of the shock of losing her freedom.", "die of = ~으로 죽다.", "ironic", "아이러니한"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Figurative language", titleKo: "비유 표현",
      objective: "은유(metaphor), 직유(simile), 의인화(personification), 환유(metonymy)의 문법적 형태를 구별하고, 영어에 깊이 박힌 개념적 은유(Time is money, Argument is war)를 알아봅니다.",
      grammarTopicId: "figurative-language",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:figurative-language"], prompt: "'The wind whispered through the trees.' What device is this?",
          options: [
            { text: "Personification", why: "정답. 바람에 사람의 행동(속삭이다)을 부여." },
            { text: "Simile", why: "like/as가 없습니다." },
            { text: "Metonymy", why: "환유는 연관된 것으로 대상을 가리키는 것입니다." },
          ],
          answer: 0,
          feedback: fb("personification = 의인화.", "The wind whispered through the trees.", "동사로 의인화.", "personify", "의인화하다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:figurative-language"], sentence: "Simile: 'Her voice was ___ smooth as silk.'",
          answers: ["as"], traps: { like: "as + 형용사 + as 구조입니다.", so: "직유 정형은 as … as." },
          feedback: fb("as + 형용사 + as / like + 명사.", "Her voice was as smooth as silk.", "직유의 두 형태.", "as smooth as silk", "비단처럼 부드러운"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:figurative-language"], sentence: "He was like a lion in battle, is a metaphor.",
          answers: ["'He was like a lion in battle' is a simile", "He was like a lion in battle is a simile"],
          feedback: fb("like가 있으면 직유.", "'He was like a lion in battle' is a simile.", "은유: He was a lion in battle.", "simile vs metaphor", "직유 vs 은유"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:figurative-language"], instruction: "Turn the simile into a metaphor.", source: "Life is like a journey.",
          answers: ["Life is a journey"],
          feedback: fb("like 삭제 → 은유.", "Life is a journey.", "더 강한 동일시.", "life is a journey", "인생은 여정이다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:figurative-language"], prompt: "'The White House announced new sanctions.' Why is this metonymy?",
          options: [
            { text: "'The White House' stands for the US President and government", why: "정답. 장소로 기관을 가리킴." },
            { text: "The building itself made an announcement", why: "건물이 말한다는 의인화 해석은 맞지 않습니다." },
            { text: "It compares the White House to something else", why: "다른 것에 빗댄 비교가 아닙니다. 관련된 장소로 그곳의 사람과 정부를 대신 부른 환유입니다." },
          ],
          answer: 0,
          feedback: fb("metonymy = 환유.", "Downing Street, Hollywood, the press도 환유.", "연관된 것으로 대신 가리킴.", "Downing Street", "영국 총리실"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:figurative-language"], ko: "그는 그녀의 주장의 모든 약점을 공격했다. (논쟁은 전쟁이다 은유)",
          words: ["He", "attacked", "every", "weak", "point", "in", "her", "argument"], answers: ["He attacked every weak point in her argument"],
          feedback: fb("ARGUMENT IS WAR: attack, defend, win.", "He attacked every weak point in her argument.", "일상 속 개념적 은유.", "defend a position", "입장을 방어하다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:figurative-language"], source: "그 도시는 잠들어 있었고, 가로등만이 지켜보고 있었다.",
          answers: ["The city was asleep, and only the street lamps were keeping watch", "The city was sleeping, and only the street lights were keeping watch", "The city slept, and only the street lamps kept watch", "The city was asleep, with only the street lamps keeping watch", "The city was asleep and only the streetlights were watching"],
          feedback: fb("의인화: 도시가 잠들다, 가로등이 지켜보다.", "The city was asleep, and only the street lamps were keeping watch.", "keep watch = 지켜보다.", "keep watch", "망을 보다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: reading poetry aloud", titleKo: "발음: 시 낭독",
      objective: "약강 5보격(iambic pentameter)의 리듬을 느끼며 시를 읽고, 행 끝에서 멈추지 않고 이어 읽는 행간 걸침(enjambment)과 구두점에서의 멈춤을 구별합니다.",
      pronunciationId: "poetry-reading",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:poetry-reading"], prompt: "What is the basic rhythm of iambic pentameter?",
          options: [
            { text: "Five pairs of weak-STRONG syllables", why: "정답. da-DUM × 5." },
            { text: "Five strong syllables in a row", why: "약-강의 교대가 핵심입니다." },
            { text: "Ten weak syllables", why: "강세가 없으면 리듬이 생기지 않습니다." },
          ],
          answer: 0,
          feedback: fb("iamb = 약강, penta = 5.", "shall I com-PARE thee TO a SUM-mer's DAY", "셰익스피어 소네트의 기본 리듬.", "iambic pentameter", "약강 5보격"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:poetry-reading", "speaking"],
          target: "Shall I compare thee to a summer's day?",
          feedback: fb("셰익스피어 소네트 18번 첫 행.", "shall I comPARE thee TO a SUMmer's DAY ↗", "da-DUM 리듬, 끝은 의문 상승.", "thee", "그대를 (고어)"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:poetry-reading", "listening"],
          audio: "Thou art more lovely and more temperate.",
          options: ["You are more lovely and more gentle.", "You were less lovely than the summer.", "The weather is very hot."], answers: ["You are more lovely and more gentle."],
          feedback: fb("thou art = you are (고어).", "thou ART more LOVEly AND more TEMperATE", "temperate = 온화한.", "thou art", "그대는 ~이다"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:poetry-reading"], prompt: "A line of poetry has no punctuation at the end, and the sentence continues on the next line. How should you read it?",
          options: [
            { text: "Carry on into the next line with little or no pause", why: "정답. 행간 걸침(enjambment)." },
            { text: "Stop for a long pause at the end of every line", why: "줄이 끝나도 문장은 끝나지 않았습니다. 길게 쉬면 뜻이 끊기니 다음 줄로 이어 읽으세요." },
            { text: "Read the next line faster", why: "속도가 아니라 연결이 핵심입니다." },
          ],
          answer: 0,
          feedback: fb("enjambment = 행간 걸침.", "구두점이 멈춤의 기준.", "행 끝 ≠ 문장 끝.", "enjambment", "행간 걸침"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:poetry-reading", "speaking"],
          target: "So long as men can breathe or eyes can see, so long lives this, and this gives life to thee.",
          feedback: fb("소네트 18번 마지막 2행 (couplet).", "so LONG as MEN can BREATHE or EYES can SEE | so LONG lives THIS | and THIS gives LIFE to THEE", "this = 이 시.", "so long as", "~하는 한"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:poetry-reading", "listening"],
          audio: "Rough winds do shake the darling buds of May.",
          answers: ["Rough winds do shake the darling buds of May.", "Rough winds do shake the darling buds of May"],
          feedback: fb("강조의 do (운율 맞춤).", "ROUGH WINDS do SHAKE the DARling BUDS of MAY", "소네트 18번 3행.", "the darling buds of May", "5월의 사랑스러운 꽃봉오리"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Discuss a poem", titleKo: "말하기: 시 토론",
      objective: "셰익스피어 소네트 18번에 대해 비유, 어조, 주제를 근거로 들어 의견을 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:figurative-language"],
          target: "The poet compares his beloved to a summer's day, but finds that she is even more beautiful.",
          feedback: fb("주제 요약.", "the POet comPARES his beLOVed to a SUMmer's DAY", "compare A to B.", "his beloved", "사랑하는 이"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:metaphor"],
          target: "Tutor: What do you think is the main idea of the poem?", promptKo: "주제를 말하고 근거를 드세요 (The poem suggests … / The central idea is …).",
          requirements: [
            { pattern: "\\b(suggests?|central idea|main idea|theme|argues|is about)\\b", label: "주제 진술" },
          ],
          feedback: fb("주제 + 근거.", "The central idea is that poetry can make beauty last forever, because the poem will live as long as people read it.", "구체적 행 인용.", "the central idea", "중심 생각"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:figurative-language"],
          target: "Tutor: Can you find an example of personification?", promptKo: "의인화의 예를 찾아 설명하세요 (… is personified as … / gives human qualities to …).",
          requirements: [
            { pattern: "\\b(personif\\w*|human qualit\\w*|like a person|as if it were)\\b", label: "의인화 설명" },
          ],
          feedback: fb("예시 + 설명.", "Death is personified when the poet says that Death shall not brag, as if it were a person.", "as if it were.", "be personified", "의인화되다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Tutor: Do you find the poem convincing?", promptKo: "개인적 평가를 근거와 함께 말하세요 (I find it … because … / What strikes me is …).",
          requirements: [
            { pattern: "\\b(i find|what strikes me|i'm struck|i am struck|personally|in my view|i'd argue|i would argue)\\b", label: "개인적 평가" },
          ],
          feedback: fb("평가 + 이유.", "What strikes me is how confident the poet is; I find it moving, if a little arrogant.", "if a little = 다소 ~하긴 하지만.", "what strikes me", "인상적인 점은"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which comment is the most analytical?",
          options: [
            { text: "The shift from 'summer' to 'eternal summer' suggests that art can defeat time.", why: "정답. 구체적 표현 + 해석." },
            { text: "It's a nice poem about love.", why: "분석 없이 인상만 말합니다." },
            { text: "I don't like old poems.", why: "근거 없는 취향 표현입니다." },
          ],
          answer: 0,
          feedback: fb("인용 + suggests + 해석.", "The shift … suggests that art can defeat time.", "분석의 기본 구조.", "eternal summer", "영원한 여름"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Descriptive imagery", titleKo: "묘사 이미지 어휘",
      objective: "문학적 묘사에 쓰는 어휘(imagery, evocative, luminous, desolate, serene, ominous)를 익힙니다.",
      vocabIds: ["imagery", "evocative", "luminous", "desolate", "serene", "ominous"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:ominous"], prompt: "Dark clouds gathered, and the birds fell silent. The atmosphere was ___.",
          options: [
            { text: "ominous", why: "정답. 불길한." },
            { text: "serene", why: "serene은 평온한으로 분위기가 반대입니다." },
            { text: "luminous", why: "빛나는이라는 뜻으로 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("ominous = 불길한 징조의.", "The atmosphere was ominous.", "omen(징조)에서 파생.", "an ominous silence", "불길한 침묵"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:desolate"], sentence: "After the factory closed, the town became bleak and ___.",
          answers: ["desolate", "deserted", "empty"], traps: { desperate: "desperate는 필사적인입니다.", delicate: "delicate는 섬세한입니다." },
          feedback: fb("desolate = 황량한, 쓸쓸한.", "The town became bleak and desolate.", "사람에게 쓰면 비참한.", "a desolate landscape", "황량한 풍경"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:evocative"], prompt: "The smell of the sea is ___ of my childhood holidays.",
          options: [
            { text: "evocative", why: "정답. (기억·감정을) 불러일으키는." },
            { text: "evasive", why: "evasive는 회피하는입니다." },
            { text: "evolving", why: "evolving은 진화하는입니다." },
          ],
          answer: 0,
          feedback: fb("evocative of = ~을 떠올리게 하는.", "The smell of the sea is evocative of my childhood holidays.", "동사 evoke.", "evocative of", "~을 떠올리게 하는"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:serene"], sentence: "The lake was perfectly serenity in the early morning.",
          answers: ["The lake was perfectly serene in the early morning"],
          feedback: fb("형용사 serene / 명사 serenity.", "The lake was perfectly serene in the early morning.", "be + 형용사.", "a serene smile", "평온한 미소"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:luminous"], sentence: "Her ___ eyes seemed to shine in the candlelight.",
          answers: ["luminous", "bright", "shining"], traps: { voluminous: "voluminous는 부피가 큰입니다.", luxurious: "luxurious는 호화로운입니다." },
          feedback: fb("luminous = 빛나는 (문학적).", "Her luminous eyes seemed to shine.", "lumen(빛).", "luminous paint", "야광 페인트"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:imagery"], ko: "그 시는 바다와 빛의 강렬한 이미지를 사용한다.",
          words: ["The", "poem", "uses", "powerful", "imagery", "of", "the", "sea", "and", "light"], answers: ["The poem uses powerful imagery of the sea and light"],
          feedback: fb("imagery = 심상 (불가산).", "The poem uses powerful imagery of the sea and light.", "images (가산)와 구별.", "vivid imagery", "생생한 심상"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:evocative", "vocab:imagery"], source: "작가는 봄의 이미지를 사용해 새로운 시작을 떠올리게 한다.",
          answers: ["The writer uses spring imagery to evoke a new beginning", "The author uses images of spring to evoke a new beginning", "The writer uses the imagery of spring to suggest a new beginning", "The writer uses imagery of spring to evoke a fresh start", "The author uses spring imagery to evoke new beginnings"],
          feedback: fb("evoke = 불러일으키다.", "The writer uses spring imagery to evoke a new beginning.", "형용사 evocative.", "evoke a feeling", "감정을 불러일으키다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Archaic and literary structures", titleKo: "고어·문어 구조",
      objective: "현대 문어와 정형 표현에 남아 있는 고어적 구조(lest + 동사원형, albeit, Come what may, Be that as it may, Gone are the days when …, thou/thee)를 이해하고 적절히 사용합니다.",
      grammarTopicId: "literary-archaic-forms",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:literary-archaic-forms"], prompt: "She spoke quietly ___ she wake the baby.",
          options: [
            { text: "lest", why: "정답. lest + 동사원형 = ~하지 않도록." },
            { text: "unless", why: "unless는 '~하지 않는 한'으로 의미가 다릅니다." },
            { text: "least", why: "least는 최소의입니다." },
          ],
          answer: 0,
          feedback: fb("lest + (should) + 동사원형.", "She spoke quietly lest she wake the baby.", "현대어: so that she wouldn't.", "lest we forget", "잊지 않도록"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:literary-archaic-forms"], sentence: "It was a successful, ___ expensive, project.",
          answers: ["albeit", "if", "though"], traps: { although: "although 뒤에는 절이 와야 합니다. 형용사만 오면 albeit.", despite: "despite는 전치사로 명사가 옵니다." },
          feedback: fb("albeit + 형용사/부사구 = 비록 ~이지만.", "a successful, albeit expensive, project", "although + 절.", "albeit slowly", "비록 느리지만"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:literary-archaic-forms"], sentence: "Gone is the days when people wrote letters by hand.",
          answers: ["Gone are the days when people wrote letters by hand"],
          feedback: fb("도치: Gone are + 복수 주어.", "Gone are the days when people wrote letters by hand.", "the days가 주어.", "gone are the days", "~하던 시절은 지났다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:literary-archaic-forms"], instruction: "Rewrite using 'Come what may'.", source: "Whatever happens, I will support you.",
          answers: ["Come what may, I will support you", "Come what may, I'll support you"],
          feedback: fb("Come what may = 무슨 일이 있어도 (가정법 고어).", "Come what may, I will support you.", "정형 표현.", "come what may", "무슨 일이 있어도"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:literary-archaic-forms"], prompt: "'Be that as it may, we must continue.' What does 'Be that as it may' mean?",
          options: [
            { text: "Even if that is true", why: "정답. 그렇다 하더라도." },
            { text: "Because that is true", why: "이유가 아니라 양보입니다." },
            { text: "If that happens", why: "조건이 아니라 양보입니다." },
          ],
          answer: 0,
          feedback: fb("Be that as it may = 그렇긴 하지만.", "Be that as it may, we must continue.", "nevertheless와 비슷.", "be that as it may", "그렇다 하더라도"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:literary-archaic-forms"], ko: "우리가 그들의 희생을 잊지 않도록.",
          words: ["Lest", "we", "forget", "their", "sacrifice"], answers: ["Lest we forget their sacrifice"],
          feedback: fb("Lest we forget = 추모 문구.", "Lest we forget their sacrifice.", "영연방 전쟁 기념일에 쓰는 문구.", "Lest we forget", "잊지 않으리"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:literary-archaic-forms"], source: "그 계획은 비록 느리긴 하지만 효과가 있었다.",
          answers: ["The plan worked, albeit slowly", "The plan was effective, albeit slowly", "The plan worked, albeit very slowly", "The plan worked, though slowly", "The plan succeeded, albeit slowly"],
          feedback: fb("albeit + 부사.", "The plan worked, albeit slowly.", "간결한 양보.", "albeit", "비록 ~이지만"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a classic short story", titleKo: "읽기: 고전 단편",
      objective: "케이트 쇼팽의 「한 시간 동안의 이야기」(1894)를 소개하는 글을 읽고, 이미지, 서술 방식, 아이러니가 의미를 만드는 방식을 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: HOUR, question: "Why was great care taken to tell Mrs Mallard the news?",
          options: [
            { text: "She had a heart condition", why: "정답." },
            { text: "She did not speak English", why: "영어를 못한다는 말은 없습니다. afflicted with a heart trouble, 심장이 약해서입니다." },
            { text: "She was asleep", why: "자고 있었다는 말은 없습니다. afflicted with a heart trouble, 심장이 약해서입니다." },
          ],
          answer: 0,
          feedback: fb("afflicted with a heart trouble.", "Knowing that Mrs. Mallard was afflicted with a heart trouble, …", "be afflicted with = ~을 앓다.", "afflicted with", "~으로 고통받는"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:imagery"], passage: HOUR, question: "What is the purpose of the spring imagery outside the window?",
          options: [
            { text: "To prepare the reader for her unexpected feeling of renewal and freedom", why: "정답." },
            { text: "To show that it was a cold day", why: "추운 날이 아니라 new spring입니다. imagery of renewal to prepare the reader가 목적을 알려 줍니다." },
            { text: "To describe the accident", why: "사고와 관련 없습니다." },
          ],
          answer: 0,
          feedback: fb("이미지 = 내면의 변화 암시.", "Chopin uses this imagery of renewal to prepare the reader for something unexpected", "renewal = 재생.", "imagery of renewal", "재생의 이미지"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:narrator"], passage: HOUR, question: "How does the reader learn about Mrs Mallard's marriage?",
          options: [
            { text: "Indirectly, through her private thoughts", why: "정답." },
            { text: "The narrator states directly that it was unhappy", why: "We are never told directly라고 합니다." },
            { text: "Her husband explains it", why: "남편은 마지막에 문으로 들어올 뿐 설명하지 않습니다. 부인의 생각을 통해 짐작하게 합니다." },
          ],
          answer: 0,
          feedback: fb("간접 제시.", "We are never told directly …; instead, we share her private recognition …", "화자와 인물 시점의 이동.", "indirectly", "간접적으로"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:irony"], passage: HOUR, question: "What makes the ending ironic?",
          options: [
            { text: "The doctors think she died of joy, but she died of losing her freedom", why: "정답." },
            { text: "Her husband really died in the accident", why: "남편은 살아 있었습니다." },
            { text: "She lived a long and happy life", why: "부인은 쓰러져 죽습니다. 의사는 '기쁨' 때문이라 하지만 독자는 자유를 잃은 탓임을 알아서 아이러니입니다." },
          ],
          answer: 0,
          feedback: fb("극적 아이러니: 독자만 진실을 앎.", "of the joy that kills … it was not joy that killed her", "인물과 독자의 이해 차이.", "dramatic irony", "극적 아이러니"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:literary-archaic-forms"], passage: HOUR, question: "The first sentence begins 'Knowing that Mrs. Mallard was afflicted …, great care was taken …'. Why do modern readers sometimes notice it?",
          options: [
            { text: "The participle 'Knowing' has no clear subject in the main clause (a 'dangling' participle)", why: "정답. 주절 주어 great care가 아는 주체가 아님." },
            { text: "It contains a spelling mistake", why: "철자 오류가 아니라 구조의 문제입니다." },
            { text: "It is written in the future tense", why: "was taken은 과거 시제입니다. 눈에 띄는 점은 Knowing의 주인이 주절에 없다는 것입니다." },
          ],
          answer: 0,
          feedback: fb("dangling participle = 현수 분사.", "Knowing …, great care was taken (who knew?)", "19세기 문어에서는 흔했음.", "dangling participle", "현수 분사"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: HOUR, question: "According to the passage, what did Mrs Mallard really lose at the end?",
          options: [
            { text: "The freedom she had glimpsed for just one hour", why: "정답." },
            { text: "Her house", why: "집을 잃었다는 말은 없습니다. the sudden loss of 뒤의 the freedom이 답입니다." },
            { text: "Her husband", why: "남편은 살아 돌아옵니다." },
          ],
          answer: 0,
          feedback: fb("glimpse = 잠깐 보다.", "the sudden loss of the freedom she had glimpsed for just one hour", "제목의 의미.", "glimpse", "얼핏 보다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an audiobook extract", titleKo: "듣기: 오디오북",
      objective: "연습용 가상 소설의 오디오북 발췌를 듣고, 묘사 어휘와 비유, 자유 간접 화법을 통해 인물의 감정과 분위기를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:ominous"],
          audio: "(practice extract) The house stood alone at the end of the lane, its windows dark, its gate swinging in the wind.",
          options: ["The atmosphere is lonely and slightly threatening.", "The house is cheerful and busy.", "The scene takes place on a sunny beach."], answers: ["The atmosphere is lonely and slightly threatening."],
          feedback: fb("이미지 = 분위기.", "the HOUSE stood aLONE | its WINdows DARK | its GATE SWINGing in the WIND", "병렬 분사구.", "stood alone", "홀로 서 있었다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:figurative-language"],
          audio: "The silence was as heavy as a stone.",
          answers: ["The silence was as heavy as a stone.", "The silence was as heavy as a stone"],
          feedback: fb("직유 as … as.", "the SIlence was as HEAVy as a STONE", "추상 + 구체 비교.", "a heavy silence", "무거운 침묵"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:free-indirect-speech"],
          audio: "She put down the letter. So he was not coming back. Well, she would manage. She always had.",
          options: ["We hear the character's thoughts in the narrator's voice.", "The narrator is speaking directly to the reader.", "Two characters are having a conversation."], answers: ["We hear the character's thoughts in the narrator's voice."],
          feedback: fb("자유 간접 화법.", "So he was not coming back. Well, she would manage.", "인용부호 없이 인물의 생각.", "free indirect speech", "자유 간접 화법"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:luminous"],
          audio: "The moon hung low and luminous over the sea.",
          answers: ["The moon hung low and luminous over the sea.", "The moon hung low and luminous over the sea"],
          feedback: fb("hung + 형용사 보어.", "the MOON hung LOW and LUminous over the SEA", "hang - hung.", "hang low", "낮게 걸려 있다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:literary-archaic-forms"],
          audio: "He did not dare speak, lest the spell be broken.",
          options: ["He stayed silent so that the magical moment would continue.", "He spoke loudly to break the spell.", "He did not know the words."], answers: ["He stayed silent so that the magical moment would continue."],
          feedback: fb("lest + be = ~하지 않도록.", "he did NOT DARE SPEAK | LEST the SPELL be BROKen", "문어적 구조.", "break the spell", "마법을 깨다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:imagery"],
          target: "Friend: What kind of mood does the extract create?", promptKo: "분위기를 묘사 어휘와 근거로 설명하세요 (The imagery of … creates an ominous/serene mood).",
          requirements: [
            { pattern: "\\b(ominous|serene|desolate|eerie|lonely|melancholy|tense|peaceful|gloomy|threatening)\\b", label: "분위기 형용사" },
          ],
          feedback: fb("분위기 + 근거.", "The imagery of the dark windows and the swinging gate creates an ominous, desolate mood.", "imagery of …", "create a mood", "분위기를 자아내다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a literary analysis", titleKo: "쓰기: 문학 분석",
      objective: "「한 시간 동안의 이야기」의 한 측면(이미지, 서술, 아이러니)을 분석하는 글을 씁니다. 짧은 인용, 문학 용어, 분석 동사(suggests, conveys, highlights)를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence is the best thesis for a literary analysis?",
          options: [
            { text: "In 'The Story of an Hour', Chopin uses imagery and irony to reveal the hidden cost of a restrictive marriage.", why: "정답. 작품 + 장치 + 주장." },
            { text: "This story is about a woman and it is very good.", why: "분석적 주장이 없습니다." },
            { text: "Kate Chopin was born in 1850.", why: "전기적 사실일 뿐 논지가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("논지 = 작품 + 장치 + 해석.", "Chopin uses imagery and irony to reveal …", "주장이 분명해야.", "a restrictive marriage", "억압적인 결혼"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "vocab:imagery"], instruction: "Make it more analytical using 'suggests'.", source: "There are trees and blue sky outside the window.",
          answers: ["The imagery of trees and blue sky outside the window suggests renewal", "The trees and blue sky outside the window suggest a sense of renewal", "The image of trees and blue sky outside the window suggests freedom", "The trees and blue sky outside the window suggest renewal and freedom", "The imagery of trees and blue sky suggests a new beginning"],
          feedback: fb("묘사 → 해석 (suggests).", "The imagery of trees and blue sky outside the window suggests renewal.", "요약이 아니라 분석.", "suggest renewal", "재생을 암시하다"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "vocab:irony", "vocab:imagery", "grammar:figurative-language"],
          prompt: "Write a short literary analysis (150–190 words) of one aspect of 'The Story of an Hour'.",
          promptKo: "「한 시간 동안의 이야기」의 한 측면을 분석하는 글을 150~190단어로 쓰세요. 논지 문장, 작품 속 짧은 인용(작은따옴표 ' '), 문학 용어(imagery, irony, narrator, protagonist, metaphor 등) 2개 이상, 분석 동사(suggests / conveys / highlights / reveals) 2회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "'[^']{3,}'", label: "짧은 인용" },
            { pattern: "\\b(imagery|irony|ironic|narrator|protagonist|metaphor|symbol\\w*|motif)\\b[\\s\\S]*\\b(imagery|irony|ironic|narrator|protagonist|metaphor|symbol\\w*|motif)\\b", label: "문학 용어 2개" },
            { pattern: "\\b(suggests?|conveys?|highlights?|reveals?|implies)\\b[\\s\\S]*\\b(suggests?|conveys?|highlights?|reveals?|implies)\\b", label: "분석 동사 2회" },
          ],
          sample: "In 'The Story of an Hour', Kate Chopin uses irony to reveal the hidden cost of a marriage that, on the surface, seems perfectly ordinary.\nThe story's central irony lies in the gap between what the characters believe and what the reader knows. When the protagonist, Mrs Mallard, hears of her husband's death, everyone assumes that she will be overcome by grief. Instead, alone in her room, she whispers 'Free! Body and soul free!' This moment highlights a desire that she could never express in public.\nThe final line is even more powerful. The doctors announce that she has died 'of the joy that kills', believing that the shock of seeing her husband alive was too much for her weak heart. However, the reader understands that it was not joy but despair that killed her. This dramatic irony suggests that society was unable, or unwilling, to imagine that a wife might feel trapped.\nBy allowing the reader alone to see the truth, Chopin conveys how invisible women's inner lives could be in the 1890s.",
          feedback: fb("논지 → 인용 + 분석 → 결론.", "This dramatic irony suggests that society was unable, or unwilling, to imagine that a wife might feel trapped.", "인용 뒤에는 반드시 해석.", "dramatic irony", "극적 아이러니"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Free indirect speech", titleKo: "자유 간접 화법",
      objective: "인용부호나 전달 동사 없이 3인칭 과거 시제로 인물의 생각을 그대로 전하는 자유 간접 화법(So he was not coming back. Well, she would manage.)을 알아보고, 직접·간접 화법과 비교합니다.",
      grammarTopicId: "free-indirect-speech",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:free-indirect-speech"], prompt: "Which sentence is free indirect speech?",
          options: [
            { text: "She looked at the clock. Where on earth was he?", why: "정답. 전달 동사 없이 인물의 생각을 3인칭 과거로." },
            { text: "She thought, 'Where on earth is he?'", why: "인용부호가 있는 직접 화법입니다." },
            { text: "She wondered where he was.", why: "전달 동사 wondered가 있는 간접 화법입니다." },
          ],
          answer: 0,
          feedback: fb("자유 간접 화법 = 직접 화법의 어조 + 간접 화법의 시제·인칭.", "Where on earth was he?", "의문문 어순 유지.", "on earth", "도대체"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:free-indirect-speech"], sentence: "Direct: 'I'll go tomorrow,' she thought. → Free indirect: She ___ go tomorrow.",
          answers: ["would"], traps: { will: "시제가 과거로 이동합니다 (will → would).", "'ll": "축약된 will도 과거로 바뀌어 would." },
          feedback: fb("will → would, I → she.", "She would go tomorrow.", "tomorrow는 유지 가능.", "she would go tomorrow", "그녀는 내일 갈 것이다"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:free-indirect-speech"], sentence: "He stared at the letter. How could she do this to me?",
          answers: ["He stared at the letter. How could she do this to him?"],
          feedback: fb("1인칭 → 3인칭 (me → him).", "How could she do this to him?", "의문 어순과 감정은 유지.", "do this to someone", "~에게 이런 짓을 하다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:free-indirect-speech"], instruction: "Rewrite as free indirect speech (third person, past tense, no 'she thought').", source: "'I can't stay here any longer,' she thought.",
          answers: ["She couldn't stay here any longer", "She could not stay here any longer", "She couldn't stay there any longer"],
          feedback: fb("can't → couldn't, I → she.", "She couldn't stay here any longer.", "here는 인물 시점이라 유지 가능.", "any longer", "더 이상"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:free-indirect-speech"], prompt: "Why do novelists use free indirect speech?",
          options: [
            { text: "To let readers share a character's thoughts while keeping the narrator's voice", why: "정답." },
            { text: "To avoid using the past tense", why: "오히려 과거 시제를 씁니다." },
            { text: "To make dialogue louder", why: "대화가 아니라 내면 묘사 기법입니다." },
          ],
          answer: 0,
          feedback: fb("화자와 인물 목소리의 융합.", "Jane Austen과 Virginia Woolf가 즐겨 쓴 기법.", "아이러니에도 활용.", "inner life", "내면"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:free-indirect-speech"], ko: "그녀는 창밖을 보았다. 이제 모든 것이 달라질 것이다.",
          words: ["She", "looked", "out", "of", "the", "window.", "Everything", "would", "be", "different", "now"], answers: ["She looked out of the window. Everything would be different now"],
          feedback: fb("would + now (인물의 현재 시점).", "She looked out of the window. Everything would be different now.", "과거 시제 + now 공존.", "would be different", "달라질 것이다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:free-indirect-speech"], source: "(자유 간접 화법으로) 그는 시계를 확인했다. 왜 그녀는 아직도 안 오는 거지?",
          answers: ["He checked his watch. Why was she still not here?", "He checked his watch. Why hadn't she arrived yet?", "He checked the clock. Why was she still not here?", "He checked his watch. Why wasn't she here yet?", "He looked at his watch. Why was she still not here?"],
          feedback: fb("3인칭 + 과거 + 의문 어순.", "He checked his watch. Why was she still not here?", "전달 동사 없이.", "still not here", "아직도 안 온"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 3 exam", titleKo: "3단원 시험",
      objective: "C2 3단원의 문학 용어, 묘사 어휘, 비유 표현, 고어·문어 구조, 자유 간접 화법, 시 낭독, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:figurative-language"], prompt: "'Her heart was a locked box.' This is a ___.",
          options: [
            { text: "metaphor", why: "정답. like/as 없는 비유." },
            { text: "simile", why: "like/as가 없습니다." },
            { text: "metonymy", why: "환유가 아니라 은유입니다." },
          ],
          answer: 0,
          feedback: fb("A is B = 은유.", "Her heart was a locked box.", "감정을 닫았다는 뜻.", "a locked box", "잠긴 상자"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:literary-archaic-forms"], sentence: "Take an umbrella ___ it rain.",
          answers: ["lest"], traps: { unless: "unless는 의미가 다릅니다.", least: "least는 최소의입니다." },
          feedback: fb("lest + 동사원형.", "Take an umbrella lest it rain.", "현대어: in case it rains.", "lest", "~하지 않도록"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:imagery"], sentence: "The poem is full of vivid imageries of the sea.",
          answers: ["The poem is full of vivid imagery of the sea", "The poem is full of vivid images of the sea"],
          feedback: fb("imagery = 불가산.", "The poem is full of vivid imagery of the sea.", "images는 가산.", "vivid imagery", "생생한 심상"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:free-indirect-speech"], instruction: "Rewrite as free indirect speech.", source: "'Will I ever see him again?' she wondered.",
          answers: ["Would she ever see him again?"],
          feedback: fb("will → would, I → she, 의문 어순 유지.", "Would she ever see him again?", "전달 동사 삭제.", "ever again", "다시는"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:allegory"], prompt: "A story in which characters and events represent political ideas is an ___.",
          options: [
            { text: "allegory", why: "정답." },
            { text: "allergy", why: "allergy는 '알레르기'입니다. 인물과 사건이 다른 뜻을 나타내는 '우화적 이야기'는 allegory입니다." },
            { text: "anecdote", why: "anecdote는 짧은 '일화'입니다. 인물과 사건이 다른 뜻을 나타내는 이야기는 allegory입니다." },
          ],
          answer: 0,
          feedback: fb("allegory = 우화.", "Animal Farm is a political allegory.", "상징적 이야기.", "allegorical", "우화적인"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: HOUR, question: "Where was Brently Mallard when the accident happened?",
          options: [
            { text: "Nowhere near it", why: "정답." },
            { text: "On the train", why: "그는 사고와 무관했습니다." },
            { text: "At home with his wife", why: "아내는 혼자 집에 있었습니다. 남편은 nowhere near the accident라고만 나옵니다." },
          ],
          answer: 0,
          feedback: fb("nowhere near = 근처에도 없던.", "he had been nowhere near the accident", "강한 부정.", "nowhere near", "전혀 ~하지 않은"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:poetry-reading"],
          audio: "But thy eternal summer shall not fade.",
          options: ["Your beauty will last forever.", "Summer is ending soon.", "Your summer holiday is over."], answers: ["Your beauty will last forever."],
          feedback: fb("thy = your, shall not fade = 바래지 않으리.", "but THY eTERnal SUMmer SHALL not FADE", "소네트 18번 9행.", "fade", "바래다"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["grammar:literary-archaic-forms"], ko: "손으로 편지를 쓰던 시절은 지났다.",
          words: ["Gone", "are", "the", "days", "when", "people", "wrote", "letters", "by", "hand"], answers: ["Gone are the days when people wrote letters by hand"],
          feedback: fb("Gone are the days when …", "Gone are the days when people wrote letters by hand.", "문어적 도치.", "gone are the days", "~하던 시절은 갔다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["vocab:serene"], prompt: "Which word does NOT fit a peaceful scene?",
          options: [
            { text: "ominous", why: "정답. 불길한 = 평화와 반대." },
            { text: "serene", why: "평온한으로 평화로운 장면에 맞습니다." },
            { text: "tranquil", why: "고요한으로 평화로운 장면에 맞습니다." },
          ],
          answer: 0,
          feedback: fb("ominous ↔ serene.", "The lake was serene and tranquil.", "분위기 어휘 대조.", "tranquil", "고요한"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:evocative"], source: "그 노래는 내 어린 시절을 떠올리게 한다.",
          answers: ["The song is evocative of my childhood", "That song is evocative of my childhood", "The song evokes my childhood", "The song evokes memories of my childhood", "The song reminds me of my childhood"],
          feedback: fb("be evocative of / evoke.", "The song is evocative of my childhood.", "remind me of는 일상어.", "evocative of", "~을 떠올리게 하는"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "figurative-language",
      level: "C2",
      title: "Figurative language",
      titleKo: "비유 표현 (은유, 직유, 의인화, 환유)",
      concept:
        "비유는 한 대상을 다른 대상과 연결해 새로운 의미를 만드는 언어 장치입니다. 은유(metaphor)는 'A is B'처럼 직접 동일시하고, 직유(simile)는 like나 as … as로 비교를 드러내며, 의인화(personification)는 사물에 사람의 행동이나 감정을 부여하고, 환유(metonymy)는 연관된 것으로 대상을 대신 가리킵니다(the White House = 미국 정부). 문학뿐 아니라 일상 영어에도 개념적 은유(ARGUMENT IS WAR, TIME IS MONEY)가 깊이 스며 있습니다.",
      structure: {
        formulas: [
          "은유: A is/was B (Life is a journey.)",
          "직유: A is like B / A is as + 형용사 + as B",
          "의인화: 사물 주어 + 사람의 동사 (The wind whispered.)",
          "환유: 장소·사물 → 기관·사람 (Downing Street said …)",
          "개념적 은유: attack an argument, spend time, invest energy",
        ],
        parts: [
          { label: "metaphor", ko: "직접 동일시 (더 강함)" },
          { label: "simile", ko: "like / as … as로 비교" },
          { label: "personification", ko: "주로 동사로 생명 부여" },
        ],
        wordOrder: "직유는 'as + 형용사 + as + 명사'(as smooth as silk) 또는 '동사 + like + 명사'(fought like a lion)입니다. 의인화는 동사 선택으로 만드는 경우가 많습니다: 'The city slept', 'Death shall not brag'. 은유는 be동사 외에도 동사와 형용사로 표현됩니다: 'She sailed through the exam', 'a heated debate'.",
      },
      explanation: [
        {
          heading: "은유와 직유의 차이",
          body:
            "'He was like a lion in battle'은 직유이고 'He was a lion in battle'은 은유입니다. 직유는 비교하고 있다는 것을 드러내므로 다소 조심스럽고 설명적이며, 은유는 둘을 직접 동일시하므로 더 강하고 압축적입니다. 그래서 시와 연설에서는 은유가, 설명적 글에서는 직유가 더 자주 쓰입니다. 은유는 be동사 문장뿐 아니라 동사(She sailed through the exam), 형용사(a heated debate), 명사구(a sea of faces)로도 나타납니다. 이런 숨은 은유를 알아보는 것이 C2 독해의 핵심 능력 중 하나입니다. 또 한 은유를 글 전체에 걸쳐 발전시키는 것을 확장된 은유(extended metaphor)라고 합니다.",
        },
        {
          heading: "의인화와 환유",
          body:
            "의인화는 사람이 아닌 것에 인간의 특성을 부여합니다. 'The wind whispered through the trees', 'The city was asleep', 'Opportunity knocked'처럼 주로 동사를 통해 이루어집니다. 존 던의 시 'Death, be not proud'처럼 죽음 같은 추상 개념에 말을 거는 것도 의인화입니다. 환유는 대상과 밀접하게 연관된 것으로 그 대상을 가리킵니다. 뉴스에서 'The White House announced …', 'Downing Street denied …', 'Hollywood loves sequels'라고 하면 건물이나 장소가 아니라 그곳의 기관과 사람들을 뜻합니다. 'The pen is mightier than the sword'에서 pen은 글을, sword는 무력을 가리키는 환유입니다.",
        },
        {
          heading: "일상 속 개념적 은유",
          body:
            "언어학자 조지 레이코프와 마크 존슨은 『삶으로서의 은유(Metaphors We Live By, 1980)』에서 은유가 문학 장식이 아니라 사고방식 자체라고 주장했습니다. 예를 들어 영어에서는 논쟁을 전쟁처럼 말합니다: attack a position, defend a claim, win an argument, shoot down an idea. 시간은 돈처럼 다룹니다: spend time, waste time, save time, invest time. 이런 개념적 은유를 알면 단어를 덩어리로 기억하기 쉽고, 한국어와 다른 은유 체계를 이해할 수 있습니다. 반대로 이런 표현을 직역하면 어색해질 수 있으므로, 영어에서 실제로 쓰이는 결합(spend time ○, use time △)을 확인하는 습관이 필요합니다.",
        },
      ],
      examples: [
        { en: "Life is a journey.", ko: "인생은 여정이다.", note: "metaphor" },
        { en: "Her voice was as smooth as silk.", ko: "그녀의 목소리는 비단처럼 부드러웠다.", note: "simile: as … as" },
        { en: "He fought like a lion.", ko: "그는 사자처럼 싸웠다.", note: "simile: like" },
        { en: "The wind whispered through the trees.", ko: "바람이 나무 사이로 속삭였다.", note: "personification" },
        { en: "The White House announced new sanctions.", ko: "백악관이 새로운 제재를 발표했다.", note: "metonymy" },
        { en: "He attacked every weak point in her argument.", ko: "그는 그녀 주장의 모든 약점을 공격했다.", note: "conceptual metaphor" },
      ],
      mistakes: [
        { wrong: "'He was like a lion' is a metaphor.", right: "'He was like a lion' is a simile.", why: "like가 있으면 직유." },
        { wrong: "Her voice was smooth as like silk.", right: "Her voice was as smooth as silk.", why: "as … as 구조." },
        { wrong: "The White House (the building) spoke.", right: "The White House (= the US government) announced …", why: "환유는 기관을 가리킴." },
      ],
      comparison: {
        title: "비유의 종류",
        headers: ["장치", "예"],
        rows: [
          { a: "metaphor (은유)", b: "Time is a thief." },
          { a: "simile (직유)", b: "Time runs like a river." },
          { a: "personification (의인화)", b: "Time crept by." },
          { a: "metonymy (환유)", b: "The crown (= the monarch) approved it." },
        ],
        summary: "비유의 형태를 알아보고, 그것이 만드는 의미와 효과를 분석하세요.",
      },
    },
    {
      id: "literary-archaic-forms",
      level: "C2",
      title: "Archaic and literary structures",
      titleKo: "고어·문어 구조 (lest, albeit, come what may, gone are the days)",
      concept:
        "현대 영어에는 오래된 문법 구조가 정형 표현이나 격식 문어 속에 화석처럼 남아 있습니다. lest + 동사원형(~하지 않도록), albeit + 형용사/부사(비록 ~이지만), 가정법 현재의 흔적인 Come what may(무슨 일이 있어도), Be that as it may(그렇다 하더라도), So be it(그렇게 하라지), 강조 도치 Gone are the days when …(~하던 시절은 지났다), 그리고 고전 문학과 성경의 thou/thee/thy가 대표적입니다.",
      structure: {
        formulas: [
          "lest + 주어 + (should) + 동사원형",
          "albeit + 형용사 / 부사 / 전치사구",
          "Come what may, … / Be that as it may, … / So be it.",
          "Gone are the days when + 절",
          "thou (you 주격), thee (you 목적격), thy (your), thou art (you are)",
        ],
        parts: [
          { label: "lest", ko: "~하지 않도록 (부정 목적)" },
          { label: "albeit", ko: "비록 ~이지만 (절이 아닌 구)" },
          { label: "subjunctive fossils", ko: "come what may, be that as it may" },
        ],
        wordOrder: "lest 뒤에는 동사원형(가정법) 또는 should + 동사원형이 옵니다: 'lest she wake the baby'. albeit 뒤에는 절이 아니라 형용사·부사구가 오며 쉼표로 감쌉니다: 'a successful, albeit expensive, project'. Gone are the days는 보어가 앞으로 나간 도치이므로 동사는 뒤의 주어(the days)에 맞춰 are를 씁니다.",
      },
      explanation: [
        {
          heading: "lest와 albeit",
          body:
            "lest는 '~하지 않도록, ~할까 봐'라는 뜻의 문어적 접속사로, 뒤에 가정법 동사원형이나 should + 동사원형이 옵니다. 'She spoke quietly lest she wake the baby'는 현대 구어로 'so that she wouldn't wake the baby'에 해당합니다. 영연방 국가의 전쟁 추모 문구 'Lest we forget'(잊지 않도록)이 가장 유명한 예입니다. albeit는 '비록 ~이지만'이라는 뜻으로 although와 비슷하지만, 뒤에 완전한 절이 아니라 형용사나 부사가 온다는 점이 다릅니다. 'The plan worked, albeit slowly', 'a successful, albeit expensive, project'. 학술 글에서도 간결한 양보 표현으로 자주 쓰입니다.",
        },
        {
          heading: "가정법의 화석: come what may, be that as it may",
          body:
            "고대·중세 영어의 가정법은 대부분 사라졌지만 몇몇 정형 표현에 그 흔적이 남아 있습니다. 'Come what may'는 '무엇이 오든'이라는 뜻으로 'Whatever happens'를 극적으로 표현합니다: 'Come what may, I will support you.' 'Be that as it may'는 '그것이 그렇다 하더라도'라는 양보로, 상대의 말을 일부 인정하면서 자신의 주장을 이어 갈 때 씁니다: 'Be that as it may, we must continue.' 'So be it'은 '그렇다면 어쩔 수 없지'라는 체념이나 수용을 나타냅니다. 이 표현들은 형태를 바꾸지 않고 덩어리째 써야 하며, 'Come whatever may'나 'Being that as it may'처럼 변형하면 틀립니다.",
        },
        {
          heading: "도치와 고어 대명사",
          body:
            "'Gone are the days when people wrote letters by hand'는 'The days when … are gone'을 도치해 향수나 강조의 느낌을 주는 문어적 구조입니다. 동사는 뒤에 오는 주어에 일치하므로 'Gone is the days'는 틀립니다. 같은 방식으로 'Long gone are …', 'Happy is the man who …' 같은 표현이 있습니다. 셰익스피어와 킹 제임스 성경에서 볼 수 있는 thou(주격), thee(목적격), thy(소유격)는 원래 친밀한 2인칭이었으며, 동사도 'thou art', 'thou hast'처럼 변합니다. 현대 영어에서는 문학 인용이나 의도적으로 예스러운 효과를 낼 때만 씁니다. 이런 구조를 이해하면 고전 문학과 격식 연설을 훨씬 정확하게 읽을 수 있습니다.",
        },
      ],
      examples: [
        { en: "She spoke quietly lest she wake the baby.", ko: "그녀는 아기를 깨우지 않도록 조용히 말했다.", note: "lest + base form" },
        { en: "The plan worked, albeit slowly.", ko: "그 계획은 비록 느리지만 효과가 있었다.", note: "albeit" },
        { en: "Come what may, I will support you.", ko: "무슨 일이 있어도 너를 지지할게.", note: "come what may" },
        { en: "Be that as it may, we must continue.", ko: "그렇다 하더라도 우리는 계속해야 한다.", note: "be that as it may" },
        { en: "Gone are the days when people wrote letters by hand.", ko: "사람들이 손으로 편지를 쓰던 시절은 지났다.", note: "inversion" },
        { en: "Thou art more lovely and more temperate.", ko: "그대는 더 사랑스럽고 더 온화하다.", note: "thou art (Shakespeare)" },
      ],
      mistakes: [
        { wrong: "It was successful, although expensive project.", right: "It was a successful, albeit expensive, project.", why: "형용사만 올 때는 albeit." },
        { wrong: "Gone is the days when …", right: "Gone are the days when …", why: "주어 the days에 일치." },
        { wrong: "She spoke quietly lest she wakes the baby.", right: "She spoke quietly lest she wake the baby.", why: "lest + 동사원형." },
      ],
      comparison: {
        title: "문어적 표현 vs 현대 일상 표현",
        headers: ["문어적", "일상적"],
        rows: [
          { a: "lest she wake the baby", b: "so that she wouldn't wake the baby" },
          { a: "albeit slowly", b: "although it was slow" },
          { a: "Come what may", b: "Whatever happens" },
          { a: "Be that as it may", b: "Even so / Anyway" },
        ],
        summary: "고어·문어 구조는 이해는 정확히, 사용은 효과가 필요할 때만 절제해서 하세요.",
      },
    },
    {
      id: "free-indirect-speech",
      level: "C2",
      title: "Free indirect speech",
      titleKo: "자유 간접 화법",
      concept:
        "자유 간접 화법(free indirect speech / free indirect discourse)은 인물의 생각이나 말을 인용부호나 전달 동사(she thought, he wondered) 없이, 3인칭과 과거 시제로 서술 속에 녹여 내는 기법입니다. 시제와 인칭은 간접 화법처럼 바뀌지만, 의문문 어순, 감탄, 구어 표현, 지시어(now, here, tomorrow)는 직접 화법처럼 인물의 시점을 유지합니다. 제인 오스틴 이후 영어 소설의 핵심 기법입니다.",
      structure: {
        formulas: [
          "직접: She thought, 'Where on earth is he?'",
          "간접: She wondered where he was.",
          "자유 간접: Where on earth was he?",
          "시제 이동: will → would, can → could, is → was",
          "인칭 이동: I/me → she/her; now, here, tomorrow는 유지 가능",
        ],
        parts: [
          { label: "tense & person", ko: "간접 화법처럼 과거·3인칭" },
          { label: "word order & tone", ko: "직접 화법처럼 의문 어순, 감탄, 구어" },
          { label: "no reporting verb", ko: "she thought 등 생략" },
        ],
        wordOrder: "간접 화법은 의문문을 평서문 어순으로 바꾸지만(She wondered where he was), 자유 간접 화법은 의문 어순을 유지합니다(Where was he?). 시간 부사도 인물의 시점에 맞춰 now, today, tomorrow를 그대로 쓰므로 과거 시제와 함께 나타납니다: 'Everything would be different now.'",
      },
      explanation: [
        {
          heading: "세 가지 화법 비교",
          body:
            "인물의 생각을 전하는 방법은 세 가지입니다. 직접 화법은 She thought, 'I can't stay here any longer.'처럼 인용부호 안에 인물의 말을 그대로 씁니다. 간접 화법은 She thought that she couldn't stay there any longer.처럼 전달 동사와 that절을 쓰고, 시제·인칭·지시어를 서술자 시점으로 바꿉니다. 자유 간접 화법은 그 중간입니다: 'She couldn't stay here any longer.' 전달 동사와 that이 사라지고, 시제와 인칭은 간접 화법처럼 바뀌지만, here 같은 지시어와 감정적인 어조는 인물의 것입니다. 그래서 독자는 서술자의 목소리로 읽으면서도 인물의 머릿속에 들어간 느낌을 받습니다.",
        },
        {
          heading: "알아보는 단서",
          body:
            "자유 간접 화법은 인용부호가 없어서 처음에는 일반 서술과 구별하기 어렵습니다. 단서는 다음과 같습니다. 첫째, 서술 속에 갑자기 의문문이나 감탄문이 나타납니다: 'She looked at the clock. Where on earth was he?' 둘째, 서술자가 쓰기에는 지나치게 감정적이거나 구어적인 표현이 있습니다: 'Well, she would manage. She always had.' 셋째, 과거 시제와 now, today, tomorrow가 함께 나타납니다: 'Everything would be different now.' 넷째, 1인칭이 3인칭으로 바뀌었을 뿐 내용은 인물의 주관적 판단입니다. 「한 시간 동안의 이야기」에서 남편이 죽은 뒤의 '그녀만의 세월'에 대한 인식도 이런 방식으로 전달됩니다.",
        },
        {
          heading: "효과와 아이러니",
          body:
            "자유 간접 화법의 가장 큰 효과는 독자를 인물의 내면 가까이 데려가는 것입니다. 동시에 서술자의 목소리가 남아 있기 때문에, 작가는 인물의 생각을 보여 주면서 은근히 거리를 두거나 비꼴 수도 있습니다. 제인 오스틴의 소설에서 인물의 허영심이나 착각이 이 기법으로 드러나는 것이 대표적입니다. 독자는 인물이 믿는 것과 실제 상황 사이의 차이를 느끼며 아이러니를 경험합니다. 버지니아 울프나 제임스 조이스 같은 모더니즘 작가들은 이 기법을 더 확장해 의식의 흐름을 표현했습니다. 영어 소설을 읽을 때 이 기법을 알아보면, 누구의 관점에서 쓰인 문장인지 정확히 파악할 수 있습니다.",
        },
      ],
      examples: [
        { en: "She looked at the clock. Where on earth was he?", ko: "그녀는 시계를 보았다. 도대체 그는 어디 있는 거야?", note: "question order kept" },
        { en: "She put down the letter. So he was not coming back.", ko: "그녀는 편지를 내려놓았다. 그러니까 그는 돌아오지 않는 거였다.", note: "realisation" },
        { en: "Well, she would manage. She always had.", ko: "뭐, 그녀는 해낼 것이다. 언제나 그래 왔으니까.", note: "colloquial tone" },
        { en: "She couldn't stay here any longer.", ko: "그녀는 여기 더는 있을 수 없었다.", note: "here kept" },
        { en: "Everything would be different now.", ko: "이제 모든 것이 달라질 것이었다.", note: "would + now" },
        { en: "He checked his watch. Why was she still not here?", ko: "그는 시계를 확인했다. 왜 그녀는 아직도 안 오는 거지?", note: "third person + question" },
      ],
      mistakes: [
        { wrong: "He stared at the letter. How could she do this to me?", right: "How could she do this to him?", why: "1인칭 → 3인칭." },
        { wrong: "She wondered where was he.", right: "She wondered where he was. (간접) / Where was he? (자유 간접)", why: "전달 동사가 있으면 평서 어순." },
        { wrong: "She thought she will go tomorrow.", right: "She would go tomorrow.", why: "will → would." },
      ],
      comparison: {
        title: "세 가지 화법",
        headers: ["화법", "예"],
        rows: [
          { a: "직접 화법", b: "She thought, 'Where on earth is he?'" },
          { a: "간접 화법", b: "She wondered where he was." },
          { a: "자유 간접 화법", b: "Where on earth was he?" },
        ],
        summary: "시제·인칭은 간접 화법처럼, 어순·어조는 직접 화법처럼: 인물과 서술자의 목소리가 겹칩니다.",
      },
    },
  ],
  pron: [
    {
      id: "poetry-reading",
      level: "C2",
      title: "Reading poetry aloud",
      titleKo: "시 낭독 (약강 5보격과 행간 걸침)",
      sounds: [
        { symbol: "da-DUM", label: "iamb: 약강 한 쌍" },
        { symbol: "× 5", label: "pentameter: 한 행에 다섯 쌍" },
        { symbol: "→ (enjambment)", label: "행 끝에 구두점이 없으면 이어 읽기" },
        { symbol: "| (caesura)", label: "행 중간의 구두점에서 멈춤" },
      ],
      mouth:
        "시를 읽을 때는 평소보다 모음을 조금 더 길고 분명하게 발음하되, 과장하지 않습니다. 강세 음절에서 입을 충분히 열고, 약한 음절은 /ə/로 가볍게 처리해 리듬이 살아나게 합니다. 행 끝의 운(rhyme)이 되는 단어는 끝소리를 분명히 냅니다: day / May, see / thee.",
      voicing:
        "리듬에 너무 기계적으로 맞추면 노래처럼 들리므로, 의미 단위와 구두점을 우선합니다. 강세 음절은 약간 높고 길게, 약한 음절은 낮고 짧게 말합니다. 마지막 두 행(couplet)처럼 결론이 되는 부분은 속도를 늦추고 분명한 하강조로 마무리합니다.",
      koreanDifficulty:
        "한국어는 음절 박자 언어라 모든 음절을 비슷한 길이로 발음하는 경향이 있어, 영어 시의 약강 리듬이 사라지기 쉽습니다. 또 행이 끝날 때마다 습관적으로 멈춰 의미가 끊기기도 합니다. thee, thy, thou 같은 고어도 낯설어 어색하게 발음하기 쉽습니다. 먼저 손뼉으로 da-DUM 리듬을 치며 읽고, 그다음 구두점에 따라 멈추는 연습을 하세요.",
      stress:
        "셰익스피어 소네트 18번 첫 행 'Shall I compare thee to a summer's day?'는 'shall I | com-PARE | thee TO | a SUM | mer's DAY'로 다섯 개의 약강 쌍입니다. 실제 낭독에서는 to 같은 기능어의 강세를 약하게 하고 의미상 중요한 단어를 더 강조해 자연스럽게 조절합니다.",
      linking:
        "시에서도 자연스러운 연음은 유지합니다: 'compare_thee', 'more_lovely_and_more temperate'. 다만 쉼표와 마침표에서는 연음하지 않고 멈춥니다: 'So long lives this, | and this gives life to thee.'",
      intonation:
        "의문으로 끝나는 행은 상승조(…a summer's day? ↗), 진술은 하강조로 읽습니다. 행간 걸침이 있는 곳에서는 행 끝을 평평하게 유지해 다음 행으로 이어진다는 신호를 줍니다.",
      examples: [
        { word: "compare", ipa: "/kəmˈpeə/", ko: "비교하다" },
        { word: "thee", ipa: "/ðiː/", ko: "그대를 (고어)" },
        { word: "thou", ipa: "/ðaʊ/", ko: "그대는 (고어)" },
        { word: "thy", ipa: "/ðaɪ/", ko: "그대의 (고어)" },
        { word: "temperate", ipa: "/ˈtempərət/", ko: "온화한" },
        { word: "eternal", ipa: "/ɪˈtɜːnl/", ko: "영원한" },
        { word: "iambic", ipa: "/aɪˈæmbɪk/", ko: "약강격의" },
        { word: "pentameter", ipa: "/penˈtæmɪtə/", ko: "5보격" },
        { word: "enjambment", ipa: "/ɪnˈdʒæmmənt/", ko: "행간 걸침" },
        { word: "sonnet", ipa: "/ˈsɒnɪt/", ko: "소네트" },
        { word: "couplet", ipa: "/ˈkʌplət/", ko: "2행 연구" },
      ],
    },
  ],
  vocab: [
    {
      id: "metaphor", word: "metaphor", ko: "은유", ipa: "/ˈmetəfə/", pos: "noun", level: "C2",
      examples: [
        { en: "'Time is a thief' is a metaphor.", ko: "'시간은 도둑이다'는 은유다." },
        { en: "The poem is built around an extended metaphor of a journey.", ko: "그 시는 여정이라는 확장된 은유를 중심으로 구성된다." },
      ],
      synonyms: ["figure of speech", "image"], antonyms: [], collocations: ["an extended metaphor", "a mixed metaphor", "a metaphor for"],
      mistake: "simile(직유)와 구별. 형용사 metaphorical.",
      usage: "한 대상을 다른 대상으로 직접 표현하는 비유.",
    },
    {
      id: "protagonist", word: "protagonist", ko: "주인공", ipa: "/prəˈtæɡənɪst/", pos: "noun", level: "C2",
      examples: [
        { en: "Mrs Mallard is the protagonist of the story.", ko: "맬러드 부인이 그 이야기의 주인공이다." },
        { en: "The protagonist undergoes a dramatic change.", ko: "주인공은 극적인 변화를 겪는다." },
      ],
      synonyms: ["main character", "hero", "heroine"], antonyms: ["antagonist"], collocations: ["the protagonist of", "a female protagonist"],
      mistake: "antagonist(적대자)와 구별.",
      usage: "이야기의 중심인물.",
    },
    {
      id: "narrator", word: "narrator", ko: "화자, 서술자", ipa: "/nəˈreɪtə/", pos: "noun", level: "C2",
      examples: [
        { en: "The story is told by a first-person narrator.", ko: "그 이야기는 1인칭 화자가 들려준다." },
        { en: "Can we trust the narrator?", ko: "그 화자를 믿을 수 있을까?" },
      ],
      synonyms: ["storyteller", "speaker"], antonyms: [], collocations: ["a first-person narrator", "an unreliable narrator", "an omniscient narrator"],
      mistake: "narration(서술 행위)과 구별.",
      usage: "이야기를 들려주는 목소리.",
    },
    {
      id: "irony", word: "irony", ko: "아이러니, 반어", ipa: "/ˈaɪrəni/", pos: "noun", level: "C2",
      examples: [
        { en: "The irony is that the fire station burned down.", ko: "아이러니하게도 소방서가 불탔다." },
        { en: "The ending is a masterpiece of irony.", ko: "그 결말은 아이러니의 걸작이다." },
      ],
      synonyms: ["paradox", "sarcasm"], antonyms: [], collocations: ["dramatic irony", "situational irony", "the irony is that"],
      mistake: "형용사 ironic. 단순히 '우연'이나 '불운'의 뜻으로 남용하지 않기.",
      usage: "기대와 실제의 차이, 또는 말과 뜻의 반대.",
    },
    {
      id: "motif", word: "motif", ko: "모티프, 반복되는 주제·이미지", ipa: "/məʊˈtiːf/", pos: "noun", level: "C2",
      examples: [
        { en: "The open window is a recurring motif in the story.", ko: "열린 창문은 그 이야기에서 반복되는 모티프다." },
        { en: "Water is a common motif in his paintings.", ko: "물은 그의 그림에서 흔한 모티프다." },
      ],
      synonyms: ["theme", "recurring image", "pattern"], antonyms: [], collocations: ["a recurring motif", "a central motif"],
      mistake: "motive(동기)와 구별.",
      usage: "작품 속에서 반복되며 의미를 만드는 요소.",
    },
    {
      id: "allegory", word: "allegory", ko: "우화, 풍유", ipa: "/ˈæləɡəri/", pos: "noun", level: "C2",
      examples: [
        { en: "Animal Farm is read as an allegory of the Russian Revolution.", ko: "『동물농장』은 러시아 혁명의 우화로 읽힌다." },
        { en: "The film is a political allegory.", ko: "그 영화는 정치적 우화다." },
      ],
      synonyms: ["parable", "fable"], antonyms: [], collocations: ["a political allegory", "an allegory of/for"],
      mistake: "allergy(알레르기)와 구별.",
      usage: "인물과 사건이 다른 의미를 상징하는 이야기.",
    },
    {
      id: "imagery", word: "imagery", ko: "심상, 이미지", ipa: "/ˈɪmɪdʒəri/", pos: "noun", level: "C2",
      examples: [
        { en: "The poem uses powerful imagery of the sea and light.", ko: "그 시는 바다와 빛의 강렬한 이미지를 사용한다." },
        { en: "Chopin uses imagery of renewal.", ko: "쇼팽은 재생의 이미지를 사용한다." },
      ],
      synonyms: ["images", "description", "symbolism"], antonyms: [], collocations: ["vivid imagery", "religious imagery", "imagery of"],
      mistake: "불가산 (imageries ✗).",
      usage: "감각에 호소하는 묘사적 언어.",
    },
    {
      id: "evocative", word: "evocative", ko: "(기억·감정을) 불러일으키는", ipa: "/ɪˈvɒkətɪv/", pos: "adjective", level: "C2",
      examples: [
        { en: "The smell of the sea is evocative of my childhood holidays.", ko: "바다 냄새는 어린 시절 휴가를 떠올리게 한다." },
        { en: "It's a beautifully evocative piece of writing.", ko: "아름답게 감성을 자극하는 글이다." },
      ],
      synonyms: ["suggestive", "reminiscent", "atmospheric"], antonyms: [], collocations: ["evocative of", "highly evocative"],
      mistake: "evasive(회피하는)와 구별. 동사 evoke.",
      usage: "기억이나 감정, 이미지를 생생하게 떠올리게 하는.",
    },
    {
      id: "luminous", word: "luminous", ko: "빛나는, 환한", ipa: "/ˈluːmɪnəs/", pos: "adjective", level: "C2",
      examples: [
        { en: "Her luminous eyes seemed to shine in the candlelight.", ko: "그녀의 빛나는 눈이 촛불 속에서 반짝이는 듯했다." },
        { en: "The moon hung low and luminous over the sea.", ko: "달이 바다 위에 낮고 환하게 걸려 있었다." },
      ],
      synonyms: ["shining", "radiant", "glowing"], antonyms: ["dark", "dull"], collocations: ["luminous paint", "a luminous glow"],
      mistake: "voluminous(부피가 큰)와 구별.",
      usage: "빛을 내거나 반사해 밝게 빛나는 (문학적).",
    },
    {
      id: "desolate", word: "desolate", ko: "황량한, 쓸쓸한", ipa: "/ˈdesələt/", pos: "adjective", level: "C2",
      examples: [
        { en: "After the factory closed, the town became bleak and desolate.", ko: "공장이 문을 닫은 뒤 그 마을은 황량하고 쓸쓸해졌다." },
        { en: "She felt utterly desolate after he left.", ko: "그가 떠난 뒤 그녀는 몹시 외로웠다." },
      ],
      synonyms: ["bleak", "deserted", "barren"], antonyms: ["lively", "bustling"], collocations: ["a desolate landscape", "feel desolate"],
      mistake: "desperate(필사적인)와 구별.",
      usage: "사람이 없고 황량한; 몹시 외롭고 비참한.",
    },
    {
      id: "serene", word: "serene", ko: "평온한, 고요한", ipa: "/səˈriːn/", pos: "adjective", level: "C2",
      examples: [
        { en: "The lake was perfectly serene in the early morning.", ko: "이른 아침 호수는 완벽하게 고요했다." },
        { en: "She gave a serene smile.", ko: "그녀는 평온한 미소를 지었다." },
      ],
      synonyms: ["calm", "tranquil", "peaceful"], antonyms: ["agitated", "turbulent"], collocations: ["a serene smile", "serene beauty"],
      mistake: "명사 serenity.",
      usage: "조용하고 평화로운.",
    },
    {
      id: "ominous", word: "ominous", ko: "불길한", ipa: "/ˈɒmɪnəs/", pos: "adjective", level: "C2",
      examples: [
        { en: "Dark clouds gathered, and the atmosphere was ominous.", ko: "먹구름이 모였고 분위기는 불길했다." },
        { en: "There was an ominous silence.", ko: "불길한 침묵이 흘렀다." },
      ],
      synonyms: ["threatening", "sinister", "foreboding"], antonyms: ["promising", "reassuring"], collocations: ["an ominous sign", "an ominous silence"],
      mistake: "omen(징조)에서 파생.",
      usage: "나쁜 일이 일어날 것 같은.",
    },
  ],
};
