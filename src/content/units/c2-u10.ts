import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u10";

const GETTYSBURG =
  "Two minutes that changed a nation: Lincoln's Gettysburg Address\nOn 19 November 1863, in the middle of the American Civil War, a cemetery for Union soldiers was dedicated at Gettysburg, Pennsylvania, where one of the war's bloodiest battles had been fought that July. The main speaker, the famous orator Edward Everett, spoke for about two hours. President Abraham Lincoln followed with a speech of only around 270 words. It took about two minutes.\nLincoln opened with a deliberately formal, almost biblical phrase: 'Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.' 'Four score and seven' means eighty-seven, taking listeners back to 1776 and the Declaration of Independence.\nThe speech is a masterclass in rhetoric. In the third paragraph, Lincoln uses repetition and a rising pattern of three: 'we can not dedicate — we can not consecrate — we can not hallow — this ground.' He then sets the living against the dead in a famous antithesis: 'The world will little note, nor long remember what we say here, but it can never forget what they did here.'\nThe final sentence builds to one of the best-known phrases in English: the nation must ensure 'that government of the people, by the people, for the people, shall not perish from the earth.'\nIronically, Lincoln's prediction that the world would 'little note' his words proved completely wrong. The day after the ceremony, Everett reportedly wrote to Lincoln that he wished he had come as close to the central idea of the occasion in two hours as Lincoln had in two minutes.";

export const c2u10: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Speech vocabulary", titleKo: "연설 어휘",
      objective: "연설과 연설가를 묘사하는 어휘(rhetoric, orator, rousing, galvanise, posterity, podium)를 익힙니다.",
      vocabIds: ["rhetoric", "orator", "rousing", "galvanise", "posterity", "podium"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:orator"], prompt: "Someone who is skilled at giving public speeches is an ___.",
          options: [
            { text: "orator", why: "정답. 웅변가." },
            { text: "auditor", why: "auditor는 회계 감사관입니다." },
            { text: "operator", why: "operator는 기계 조작자, 교환원입니다." },
          ],
          answer: 0,
          feedback: fb("orator = 웅변가.", "Edward Everett was a famous orator.", "oratory = 웅변술.", "a gifted orator", "뛰어난 웅변가"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:rousing"], sentence: "The coach gave a ___ speech that fired up the whole team before the final.",
          answers: ["rousing", "stirring", "inspiring"], traps: { arousing: "arousing은 다른 뉘앙스(성적 자극 등)가 있어 피합니다.", roused: "roused는 과거분사입니다." },
          feedback: fb("rousing = 고무적인, 열정을 불러일으키는.", "a rousing speech", "stirring과 유사.", "a rousing speech", "열띤 연설"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:rhetoric"], prompt: "'His promises are just empty rhetoric.' Here 'rhetoric' means…",
          options: [
            { text: "impressive-sounding words without real action or meaning", why: "정답. 부정적 용법." },
            { text: "the study of poetry", why: "시를 연구한다는 뜻이 아닙니다. empty와 함께 쓰면 말만 그럴듯한 빈말입니다." },
            { text: "an honest promise", why: "just empty가 붙어 있으니 정직한 약속과 반대로, 말뿐이라는 비판입니다." },
          ],
          answer: 0,
          feedback: fb("rhetoric: 수사학 / 빈말.", "empty rhetoric", "문맥에 따라 중립·부정.", "empty rhetoric", "공허한 말"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:galvanise"], sentence: "The scandal galvanised voters into action against the government.",
          answers: ["The scandal galvanised voters into action against the government", "The scandal galvanized voters into action against the government"],
          feedback: fb("galvanise someone into action (정답 문장).", "The scandal galvanised voters into action.", "미국식 철자 galvanize.", "galvanise into action", "행동하도록 자극하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:posterity"], sentence: "The speech was recorded for ___, so future generations could hear it.",
          answers: ["posterity"], traps: { prosperity: "prosperity는 번영입니다.", poverty: "poverty는 빈곤입니다." },
          feedback: fb("for posterity = 후세를 위해.", "recorded for posterity", "prosperity와 혼동 주의.", "for posterity", "후세를 위해"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:podium"], ko: "그녀는 연단에 올라 청중을 바라보았다.",
          words: ["She", "stepped", "up", "to", "the", "podium", "and", "looked", "at", "the", "audience"], answers: ["She stepped up to the podium and looked at the audience"],
          feedback: fb("podium = 연단.", "She stepped up to the podium.", "lectern도 비슷.", "step up to the podium", "연단에 오르다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:rousing", "vocab:galvanise"], source: "그녀의 열띤 연설은 젊은 유권자들이 행동에 나서도록 자극했다.",
          answers: ["Her rousing speech galvanised young voters into action", "Her rousing speech galvanized young voters into action", "Her stirring speech galvanised young voters into action", "Her rousing speech galvanised young voters to act", "Her rousing speech spurred young voters into action"],
          feedback: fb("rousing + galvanise into action.", "Her rousing speech galvanised young voters into action.", "연설 효과 묘사.", "young voters", "젊은 유권자"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Anaphora and antithesis", titleKo: "두어 반복과 대조법",
      objective: "문장이나 절 첫머리에서 같은 말을 반복하는 두어 반복(anaphora: We shall fight… we shall fight…)과 대조되는 생각을 균형 있게 나란히 놓는 대조법(antithesis: not because it is easy, but because it is hard)의 구조와 효과를 익힙니다.",
      grammarTopicId: "anaphora-antithesis",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:anaphora-antithesis"], prompt: "'We can not dedicate — we can not consecrate — we can not hallow — this ground.' Which device is used?",
          options: [
            { text: "Anaphora: repeating 'we can not' at the start of each part", why: "정답." },
            { text: "Understatement", why: "절제 표현이 아닙니다." },
            { text: "A pun", why: "소리나 두 가지 뜻으로 장난친 것이 아닙니다. we can not이 세 번 첫머리에 되풀이됩니다." },
          ],
          answer: 0,
          feedback: fb("anaphora = 첫머리 반복.", "we can not … we can not … we can not …", "링컨 게티즈버그 연설.", "anaphora", "두어 반복"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:anaphora-antithesis"], sentence: "We choose to do this not because it is easy, ___ because it is hard.",
          answers: ["but"], traps: { and: "not A but B 대조 구조.", or: "대조법은 not … but …" },
          feedback: fb("not A but B = 대조법.", "not because it is easy, but because it is hard", "케네디 1962년 연설의 구조.", "not … but …", "~이 아니라 …"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:anaphora-antithesis"], sentence: "We will rebuild our schools, our hospitals we will rebuild, and rebuilding our roads.",
          answers: ["We will rebuild our schools, we will rebuild our hospitals, and we will rebuild our roads", "We will rebuild our schools, our hospitals and our roads"],
          feedback: fb("anaphora는 같은 형태로 반복.", "We will rebuild our schools, we will rebuild our hospitals, and we will rebuild our roads.", "형태가 흐트러지면 효과 상실.", "we will rebuild", "우리는 재건할 것이다"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:anaphora-antithesis"], instruction: "Rewrite as an antithesis using 'not … but …'.", source: "This is a beginning. It is not an ending.",
          answers: ["This is not an ending but a beginning", "This is not an ending, but a beginning", "This is not the end but the beginning", "This is not an end but a beginning"],
          feedback: fb("not A but B.", "This is not an ending, but a beginning.", "균형 잡힌 대조.", "not an ending but a beginning", "끝이 아니라 시작"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:anaphora-antithesis"], prompt: "Which sentence is an antithesis?",
          options: [
            { text: "The world will little note what we say here, but it can never forget what they did here.", why: "정답. say vs did, we vs they의 대조." },
            { text: "We met, we talked, we agreed.", why: "짧은 병렬 나열입니다." },
            { text: "Thank you all for coming tonight.", why: "대비되는 두 생각이 없는 인사말입니다. 대조법은 what we say와 what they did처럼 맞세웁니다." },
          ],
          answer: 0,
          feedback: fb("antithesis = 대조되는 균형.", "what we say here … what they did here", "링컨.", "antithesis", "대조법"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:anaphora-antithesis"], ko: "우리는 해변에서 싸울 것이고, 들판에서 싸울 것이다.",
          words: ["We", "shall", "fight", "on", "the", "beaches,", "we", "shall", "fight", "in", "the", "fields"], answers: ["We shall fight on the beaches, we shall fight in the fields"],
          feedback: fb("처칠 1940년 연설의 anaphora.", "We shall fight on the beaches, we shall fight in the fields", "shall = 결의.", "we shall fight", "우리는 싸울 것이다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:anaphora-antithesis"], source: "중요한 것은 우리가 넘어지는지가 아니라, 다시 일어서는지이다.",
          answers: ["What matters is not whether we fall, but whether we get up again", "What matters is not whether we fall but whether we get back up", "It's not whether we fall that matters, but whether we get up again", "What matters is not whether we fall, but whether we rise again", "What matters is not if we fall, but whether we get up again"],
          feedback: fb("not whether A, but whether B.", "What matters is not whether we fall, but whether we get up again.", "균형 잡힌 대조.", "get up again", "다시 일어서다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: delivering a speech", titleKo: "발음: 연설 전달하기",
      objective: "연설에서 반복 구문의 리듬, 점점 고조되는 음높이와 음량(climax), 핵심 구절 앞뒤의 멈춤, 대조어 강세를 연습합니다.",
      pronunciationId: "speech-climax-delivery",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:speech-climax-delivery"], prompt: "How should a speaker usually deliver three repeated phrases that build to a climax?",
          options: [
            { text: "Gradually louder or more intense, with the strongest on the last", why: "정답. 점층적 고조." },
            { text: "All exactly the same, very quietly", why: "똑같이 작게 읽으면 고조되는 느낌이 사라집니다. 점점 힘을 더해 마지막을 가장 강하게 읽으세요." },
            { text: "As fast as possible without pauses", why: "청중이 따라오지 못합니다." },
          ],
          answer: 0,
          feedback: fb("점층 = 음높이·음량 상승.", "we can not DEDicate | we can not CONsecrate | we can not HALLOW", "마지막이 정점.", "build to a climax", "절정으로 치닫다"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:speech-climax-delivery", "speaking"],
          target: "Government of the people, by the people, for the people.",
          feedback: fb("전치사에 강세 (대조의 초점).", "GOVernment of the PEOple | BY the PEOple | FOR the PEOple", "반복어 people은 약간 약하게.", "of, by, for", "의, 의한, 위한"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:speech-climax-delivery", "listening"],
          audio: "We did not come here to complain. We came here to change things.",
          options: ["The speaker stresses the contrast between 'complain' and 'change'.", "The speaker is asking a question.", "The speaker is apologising."], answers: ["The speaker stresses the contrast between 'complain' and 'change'."],
          feedback: fb("대조어 강세.", "we did NOT come here to comPLAIN | we came here to CHANGE things", "antithesis 전달.", "contrastive stress", "대조 강세"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:speech-climax-delivery"], prompt: "Where is a pause most effective in 'And so, my friends, the answer is simple: we act now.'?",
          options: [
            { text: "After 'simple', before 'we act now'", why: "정답. 콜론 = 핵심 직전 멈춤." },
            { text: "Between 'my' and 'friends'", why: "의미 단위를 끊습니다." },
            { text: "Nowhere", why: "핵심 메시지 전 멈춤이 효과적입니다." },
          ],
          answer: 0,
          feedback: fb("핵심 직전의 멈춤.", "the ANswer is SIMple || WE ACT NOW", "기대감 형성.", "pause for effect", "효과를 위한 멈춤"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:speech-climax-delivery", "speaking"],
          target: "This is not the end. It is not even the beginning of the end.",
          feedback: fb("처칠 1942년 연설 구조: not 반복 + 대조.", "this is NOT the END || it is NOT EVen the beGINning of the END", "even에 강세.", "the beginning of the end", "끝의 시작"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:speech-climax-delivery", "listening"],
          audio: "Together, we can do this.",
          answers: ["Together, we can do this.", "Together, we can do this", "Together we can do this"],
          feedback: fb("마무리 구호: 느리고 분명하게.", "toGETHer || we CAN DO THIS", "can에 강세 = 결의.", "together", "함께"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Deliver a short speech", titleKo: "말하기: 짧은 연설",
      objective: "청중을 사로잡는 시작, 반복과 대조를 활용한 본론, 행동을 촉구하는 결론으로 1분 연설을 합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:anaphora-antithesis"],
          target: "Imagine a city where every child can walk to school safely.",
          feedback: fb("Imagine = 청중 끌어들이기.", "imAGine a CITy | where EVery CHILD can WALK to SCHOOL SAFEly", "비전 제시.", "imagine a …", "~을 상상해 보세요"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:anaphora-antithesis"],
          target: "Topic: Why we need more green spaces. Give the main argument.", promptKo: "같은 구절을 반복하는 anaphora를 사용하세요.",
          requirements: [
            { pattern: "\\b(we need|it's time|green spaces are|parks are|imagine)\\b.*\\b(we need|it's time|green spaces are|parks are|imagine)\\b", label: "반복 구조" },
          ],
          feedback: fb("anaphora.", "We need parks for our health. We need parks for our children. We need parks for our future.", "세 번 반복.", "we need", "우리에게 필요하다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:anaphora-antithesis"],
          target: "Audience member: Isn't it too expensive?", promptKo: "not … but … 대조법으로 답하세요.",
          requirements: [
            { pattern: "\\bnot\\b.*\\bbut\\b", label: "not … but" },
          ],
          feedback: fb("대조법으로 반론 전환.", "The question is not whether we can afford it, but whether we can afford not to.", "역전된 반복.", "afford not to", "~하지 않을 여유가 있다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:galvanise"],
          target: "Now finish your speech with a call to action.", promptKo: "청중에게 행동을 촉구하며 마무리하세요 (let's / join us / together / today).",
          requirements: [
            { pattern: "\\b(let's|let us|join|together|today|now|sign|vote)\\b", label: "행동 촉구" },
          ],
          feedback: fb("call to action.", "So let's start today. Sign the petition, and together we can do this.", "구체적 행동 + 연대.", "call to action", "행동 촉구"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which is the strongest way to open a speech?",
          options: [
            { text: "Last year, three children were hit by cars outside our school.", why: "정답. 구체적이고 충격적인 사실." },
            { text: "Um, so, today I'm going to talk about some stuff.", why: "Um, so와 some stuff는 준비가 안 된 느낌을 줍니다. 구체적인 사실이나 장면으로 시작하세요." },
            { text: "I'm not a very good speaker, sorry.", why: "신뢰도를 떨어뜨립니다." },
          ],
          answer: 0,
          feedback: fb("hook = 구체적 사실·이야기.", "Last year, three children were hit by cars outside our school.", "사과로 시작하지 않기.", "hook", "도입부의 미끼"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Political language", titleKo: "정치 언어",
      objective: "정치 연설과 보도에서 쓰는 어휘(soundbite, spin, euphemism, electorate, U-turn, grassroots)를 익히고 정치 언어를 비판적으로 읽습니다.",
      vocabIds: ["soundbite", "spin", "euphemism", "electorate", "u-turn", "grassroots"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:euphemism"], prompt: "Calling job cuts 'workforce optimisation' is an example of a…",
          options: [
            { text: "euphemism", why: "정답. 불쾌한 사실을 부드럽게 감싼 말." },
            { text: "soundbite", why: "soundbite은 짧고 인상적인 인용구입니다." },
            { text: "slogan", why: "slogan은 구호입니다." },
          ],
          answer: 0,
          feedback: fb("euphemism = 완곡어.", "workforce optimisation = job cuts", "오웰이 비판한 정치 언어.", "a euphemism for", "~의 완곡어"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:u-turn"], sentence: "After the protests, the government did a ___ and scrapped the new tax.",
          answers: ["U-turn", "u-turn", "U turn"], traps: { "turnaround": "turnaround도 가능하지만 정형 정치 표현은 do a U-turn.", "return": "return은 돌아오다입니다." },
          feedback: fb("do a U-turn = 정책을 번복하다.", "The government did a U-turn.", "비판적 뉘앙스.", "do a U-turn", "번복하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:spin"], prompt: "'The minister's team put a positive spin on the bad figures.' They…",
          options: [
            { text: "presented the bad news in a way that made it look better", why: "정답." },
            { text: "corrected the figures", why: "수치 자체를 바꾼 것이 아닙니다." },
            { text: "refused to talk about the figures", why: "오히려 유리하게 해석했습니다." },
          ],
          answer: 0,
          feedback: fb("spin = 유리하게 포장하기.", "put a positive spin on", "spin doctor = 홍보 전문가.", "put a spin on", "~을 유리하게 포장하다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:electorate"], sentence: "The electorates are tired of broken promises.",
          answers: ["The electorate is tired of broken promises", "The electorate are tired of broken promises", "Voters are tired of broken promises"],
          feedback: fb("electorate = 유권자 전체 (집합 명사, 보통 단수).", "The electorate is tired of broken promises.", "영국에서는 복수 동사도 가능.", "the electorate", "유권자"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:soundbite"], sentence: "The interview was edited down to a ten-second ___ for the evening news.",
          answers: ["soundbite", "sound bite", "clip"], traps: { "soundbyte": "철자는 soundbite (bite)." },
          feedback: fb("soundbite = 짧고 인상적인 인용.", "a ten-second soundbite", "뉴스용 발언.", "soundbite", "짧은 인용구"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:grassroots"], ko: "그 캠페인은 풀뿌리 지지자들에 의해 시작되었다.",
          words: ["The", "campaign", "was", "started", "by", "grassroots", "supporters"], answers: ["The campaign was started by grassroots supporters"],
          feedback: fb("grassroots = 풀뿌리, 일반 시민.", "grassroots supporters", "지도부가 아닌 일반 구성원.", "grassroots", "풀뿌리"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:euphemism", "vocab:spin"], source: "'부수적 피해'는 민간인 사망을 뜻하는 완곡어다.",
          answers: ["'Collateral damage' is a euphemism for civilian deaths", "'Collateral damage' is a euphemism for the deaths of civilians", "\"Collateral damage\" is a euphemism for civilian deaths", "Collateral damage is a euphemism for civilian deaths", "'Collateral damage' is a euphemism meaning civilian deaths"],
          feedback: fb("a euphemism for + 명사.", "'Collateral damage' is a euphemism for civilian deaths.", "군사 언어의 대표적 완곡어.", "collateral damage", "부수적 피해"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Balance and chiasmus", titleKo: "균형 구조와 교차 대구법",
      objective: "연설에서 길이와 구조가 같은 절을 나란히 놓는 균형 구조(isocolon)와, 단어 순서를 뒤집어 반복하는 교차 대구법(chiasmus: Ask not what your country can do for you — ask what you can do for your country)을 이해하고 만듭니다.",
      grammarTopicId: "chiasmus-balance",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:chiasmus-balance"], prompt: "'Ask not what your country can do for you — ask what you can do for your country.' What structure is this?",
          options: [
            { text: "Chiasmus: A–B, then B–A", why: "정답. country/you의 순서가 뒤집힘." },
            { text: "A simple list", why: "여러 가지를 늘어놓은 것이 아닙니다. country–you를 you–country로 뒤집은 교차 대구입니다." },
            { text: "A rhetorical question", why: "질문이 아니라 명령형입니다." },
          ],
          answer: 0,
          feedback: fb("chiasmus = 교차 반복.", "your country … you / you … your country", "케네디 1961년 취임 연설.", "chiasmus", "교차 대구법"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:chiasmus-balance"], sentence: "We should eat to live, not live to ___.",
          answers: ["eat"], traps: { food: "chiasmus는 같은 단어를 뒤집어 반복합니다: eat to live / live to eat." },
          feedback: fb("A to B, B to A.", "eat to live, not live to eat", "고전적 chiasmus.", "eat to live", "살기 위해 먹다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:chiasmus-balance"], sentence: "Never let a fear make you negotiate, but never fear to negotiation.",
          answers: ["Let us never negotiate out of fear, but let us never fear to negotiate", "Never negotiate out of fear, but never fear to negotiate"],
          feedback: fb("negotiate / fear 교차 + 형태 일치.", "Let us never negotiate out of fear, but let us never fear to negotiate.", "케네디 취임 연설.", "fear to negotiate", "협상을 두려워하다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:chiasmus-balance"], instruction: "Rewrite as a chiasmus.", source: "Do not let your work control your life; you should control your work.",
          answers: ["Don't let your work control your life; let your life control your work", "Do not let your work control your life; let your life control your work", "Don't let your work run your life; let your life run your work", "Let your life control your work, not your work control your life"],
          feedback: fb("work–life / life–work.", "Don't let your work control your life; let your life control your work.", "순서 뒤집기.", "work-life balance", "일과 삶의 균형"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:chiasmus-balance"], prompt: "Which sentence shows isocolon (balanced clauses of similar length and structure)?",
          options: [
            { text: "Easy to promise, hard to deliver.", why: "정답. 형용사 + to + 동사 × 2." },
            { text: "It is easy to promise many things but it turns out that delivering them can be quite difficult.", why: "앞은 짧고 뒤는 길어 균형이 없습니다. isocolon은 두 부분의 길이와 구조가 같아야 합니다." },
            { text: "Promises.", why: "한 단어로는 균형을 만들 수 없습니다. 길이와 구조가 같은 두 부분이 필요합니다." },
          ],
          answer: 0,
          feedback: fb("isocolon = 같은 길이·구조.", "Easy to promise, hard to deliver.", "슬로건에 효과적.", "isocolon", "등장(等長) 구문"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:chiasmus-balance"], ko: "우리가 건물을 만들고, 그 후에는 건물이 우리를 만든다.",
          words: ["We", "shape", "our", "buildings;", "thereafter", "they", "shape", "us"], answers: ["We shape our buildings; thereafter they shape us"],
          feedback: fb("처칠 1943년 발언의 chiasmus.", "We shape our buildings; thereafter they shape us.", "we/buildings 교차.", "shape", "형성하다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:chiasmus-balance"], source: "말은 쉽고 행동은 어렵다.",
          answers: ["Easy to say, hard to do", "Easier said than done", "It's easy to say and hard to do", "Words are easy; actions are hard", "Talking is easy; doing is hard"],
          feedback: fb("균형 구조.", "Easy to say, hard to do.", "관용구 Easier said than done.", "easier said than done", "말이 쉽지"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a famous speech", titleKo: "읽기: 유명한 연설",
      objective: "링컨의 게티즈버그 연설(1863)에 관한 글을 읽고, 연설의 배경과 수사 장치(두어 반복, 점층, 대조법, 세 요소 구조)를 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: GETTYSBURG, question: "How long was Lincoln's speech compared with Everett's?",
          options: [
            { text: "About two minutes, compared with about two hours", why: "정답." },
            { text: "Both spoke for two hours", why: "링컨은 약 2분입니다." },
            { text: "Lincoln spoke for longer", why: "긴 쪽은 두 시간 말한 에버렛입니다. 링컨은 about two minutes였습니다." },
          ],
          answer: 0,
          feedback: fb("세부 대조.", "spoke for about two hours … It took about two minutes.", "짧음의 힘.", "compared with", "~와 비교하여"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: GETTYSBURG, question: "What does 'four score and seven' mean?",
          options: [
            { text: "Eighty-seven", why: "정답. score = 20." },
            { text: "Forty-seven", why: "four score = 80입니다." },
            { text: "Four hundred and seven", why: "score는 20입니다." },
          ],
          answer: 0,
          feedback: fb("score = 20 (고어).", "four score and seven = 87", "1863 − 87 = 1776.", "score", "20"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:anaphora-antithesis"], passage: GETTYSBURG, question: "Which device does 'we can not dedicate — we can not consecrate — we can not hallow' show?",
          options: [
            { text: "Repetition with a rising pattern of three", why: "정답. anaphora + 점층." },
            { text: "Understatement", why: "줄여 말하는 표현이 아니라 we can not을 세 번 되풀이하며 고조시킵니다." },
            { text: "A euphemism", why: "불편한 말을 부드럽게 바꾼 것이 아닙니다. we can not을 세 번 되풀이하며 고조시킵니다." },
          ],
          answer: 0,
          feedback: fb("anaphora + tricolon.", "we can not … we can not … we can not …", "의미도 점점 강해짐.", "rising pattern of three", "점층적 3요소"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:anaphora-antithesis"], passage: GETTYSBURG, question: "In the antithesis 'what we say here … what they did here', who are 'they'?",
          options: [
            { text: "The soldiers who fought and died at Gettysburg", why: "정답. 산 자 vs 죽은 자." },
            { text: "The newspaper reporters", why: "본문은 living vs dead를 대조합니다." },
            { text: "Everett and his family", why: "에버렛의 가족은 나오지 않습니다. sets the living against the dead, they는 전사한 군인들입니다." },
          ],
          answer: 0,
          feedback: fb("sets the living against the dead.", "what we say here … what they did here", "say vs did 대조.", "set A against B", "A와 B를 대비시키다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: GETTYSBURG, question: "Why does the writer call Lincoln's prediction ironic?",
          options: [
            { text: "He said the world would not remember his words, but they became famous", why: "정답." },
            { text: "He forgot his speech", why: "연설을 잊었다는 말은 없습니다. '기억하지 않을 것'이라던 예측이 완전히 빗나가서 아이러니입니다." },
            { text: "He spoke for too long", why: "2분뿐이었으니 길지 않았습니다. '기억하지 않을 것'이라던 예측이 완전히 빗나가서 아이러니입니다." },
          ],
          answer: 0,
          feedback: fb("상황적 아이러니.", "Lincoln's prediction that the world would 'little note' his words proved completely wrong.", "prove wrong = 틀린 것으로 드러나다.", "prove wrong", "틀렸음이 드러나다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: GETTYSBURG, question: "What did Everett reportedly say to Lincoln?",
          options: [
            { text: "Lincoln had captured the central idea in two minutes better than he had in two hours", why: "정답." },
            { text: "Lincoln's speech was too short to be useful", why: "짧아서 쓸모없다는 말이 아니라, 2분 만에 핵심에 닿았다며 부러워했습니다." },
            { text: "He would never speak in public again", why: "연설을 그만두겠다는 말은 없습니다. wished he had come as close가 답입니다." },
          ],
          answer: 0,
          feedback: fb("reportedly = 전해지는 바로는.", "he wished he had come as close … in two hours as Lincoln had in two minutes", "출처 신중 표현.", "reportedly", "전해지는 바에 따르면"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a graduation address", titleKo: "듣기: 졸업 축사",
      objective: "연습용 가상 졸업 축사를 듣고, 반복, 대조, 수사 의문문, 행동 촉구 등 연설 기법과 핵심 메시지를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:anaphora-antithesis"],
          audio: "(practice speech) Today is not the end of your education. It is the beginning of it.",
          options: ["Graduation is a beginning, not an end.", "Education is now finished.", "The speaker is leaving the university."], answers: ["Graduation is a beginning, not an end."],
          feedback: fb("not the end … the beginning.", "TOday is NOT the END | it is the beGINning", "antithesis.", "the beginning of", "~의 시작"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:hypophora-tricolon"],
          audio: "So what should you do next? Be curious, be kind, and be brave.",
          answers: ["So what should you do next? Be curious, be kind, and be brave.", "So what should you do next? Be curious, be kind, and be brave", "So what should you do next? Be curious, be kind and be brave."],
          feedback: fb("질문 + 3요소 답.", "so WHAT should you do NEXT || be CUrious | be KIND | and be BRAVE", "hypophora + tricolon.", "be brave", "용감해라"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:chiasmus-balance"],
          audio: "(practice speech) Don't measure your life by what you have. Measure what you have by the life you live.",
          options: ["Value your life by how you live, not by your possessions.", "Count your money carefully.", "Possessions are the most important thing."], answers: ["Value your life by how you live, not by your possessions."],
          feedback: fb("chiasmus.", "MEASure your LIFE by what you HAVE | MEASure what you HAVE by the LIFE you LIVE", "순서 뒤집기.", "measure", "평가하다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:speech-climax-delivery"],
          audio: "You will fail. You will fall. And you will get up again.",
          answers: ["You will fail. You will fall. And you will get up again.", "You will fail. You will fall. And you will get up again", "You will fail, you will fall, and you will get up again."],
          feedback: fb("anaphora + 반전.", "you will FAIL | you will FALL || and you WILL GET UP aGAIN", "마지막에 고조.", "get up again", "다시 일어나다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:posterity"],
          audio: "(practice speech) The choices you make in the next ten years will be remembered long after you are gone.",
          options: ["Their choices will affect future generations.", "Their choices are unimportant.", "They should not make any choices."], answers: ["Their choices will affect future generations."],
          feedback: fb("posterity 개념.", "will be reMEMbered LONG after you are GONE", "후세에 남는 선택.", "long after", "훨씬 뒤에도"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:anaphora-antithesis"],
          target: "Friend: What did you think of the speech?", promptKo: "연설에서 기억에 남는 기법을 언급하며 평가하세요.",
          requirements: [
            { pattern: "\\b(repetition|repeated|contrast|question|rhetoric|powerful|moving|rousing|memorable|the line)\\b", label: "연설 평가" },
          ],
          feedback: fb("구체적 기법 언급.", "It was really moving. The repetition of 'you will' at the end was powerful.", "평가 + 근거.", "moving", "감동적인"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a commencement speech", titleKo: "쓰기: 졸업식 축사",
      objective: "졸업생에게 하는 짧은 축사를 씁니다. 인상적인 도입, 개인적 이야기, 반복·대조·3요소 구조, 행동 촉구 결론을 포함합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which closing line is most memorable?",
          options: [
            { text: "Go out there, be bold, and make the world a little kinder.", why: "정답. 명령형 + 3요소 + 구체적 이미지." },
            { text: "That is all I wanted to say. Thank you.", why: "끝났다고 알리기만 하면 남는 것이 없습니다. 청중이 할 일을 짧고 강하게 말하며 끝내세요." },
            { text: "In conclusion, there are many things to think about.", why: "many things는 무엇인지 알 수 없습니다. 청중이 할 일을 짧고 강하게 말하며 끝내세요." },
          ],
          answer: 0,
          feedback: fb("명령형 3요소 마무리.", "Go out there, be bold, and make the world a little kinder.", "기억에 남는 결론.", "make the world kinder", "세상을 더 친절하게"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:anaphora-antithesis"], instruction: "Rewrite as an antithesis with 'not … but …'.", source: "Success is about getting back up. It is not about never falling.",
          answers: ["Success is not about never falling, but about getting back up", "Success is not about never falling but about getting back up", "Success is not about never falling; it is about getting back up", "Success isn't about never falling, but about getting back up"],
          feedback: fb("not A but B.", "Success is not about never falling, but about getting back up.", "균형 대조.", "get back up", "다시 일어서다"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:anaphora-antithesis", "grammar:hypophora-tricolon", "grammar:chiasmus-balance"],
          prompt: "Write a short commencement speech (150–190 words) for students graduating from your school or university.",
          promptKo: "학교나 대학 졸업생을 위한 짧은 축사를 150~190단어로 쓰세요. 대조법(not … but …) 1회 이상, 같은 구절의 반복(anaphora) 1회 이상, 수사 의문문 1회 이상, 행동 촉구(let's / go / be …) 결론을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\bnot\\b[^.?!]*\\bbut\\b", label: "대조법" },
            { pattern: "\\?", label: "수사 의문문" },
            { pattern: "\\b(you will|we will|be|remember|it is time)\\b[^.?!]*[.?!]\\s*\\1\\b", label: "반복 구조" },
            { pattern: "\\b(go out|let's|let us|be bold|be brave|be kind|go and)\\b", label: "행동 촉구" },
          ],
          sample: "Graduates, families, teachers: good afternoon.\nFour years ago, most of you walked through these gates nervous, unsure and, let's be honest, a little lost. I know, because I was one of you once. So what has changed?\nYou have changed. You have learned to argue and to listen. You have learned to fail and to try again. You have learned that the hardest questions rarely have simple answers.\nToday, people will tell you that this is the end of something. It is not an end, but a beginning. The world you are entering is uncertain. Jobs will change, technologies will change, and some of your plans will fall apart. Remember this: you are not defined by what happens to you, but by what you do next.\nSo I will not wish you an easy life. I will wish you a meaningful one. I will wish you good friends, hard problems and the courage to face both.\nGo out there and be curious. Be kind. Be brave. And when you stumble, as you will, get up, dust yourself off and keep walking.\nCongratulations, graduates. The world is waiting.",
          feedback: fb("인사 → 질문 → 반복 → 대조 → 소망 → 행동 촉구.", "It is not an end, but a beginning.", "짧은 마무리 문장.", "dust yourself off", "털고 일어나다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Question and answer, rising threes", titleKo: "자문자답과 점층적 3요소",
      objective: "연설가가 스스로 질문하고 바로 답하는 자문자답(hypophora: So what do we do? We act.)과 점점 강해지는 세 요소(ascending tricolon: I came, I saw, I conquered)를 이해하고 사용합니다.",
      grammarTopicId: "hypophora-tricolon",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:hypophora-tricolon"], prompt: "'Why does this matter? Because our children will live with the consequences.' What is this device?",
          options: [
            { text: "Hypophora: asking a question and answering it yourself", why: "정답." },
            { text: "A rhetorical question with no answer", why: "여기서는 바로 답을 줍니다." },
            { text: "An interview question", why: "청중에게 답을 요구하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("hypophora = 자문자답.", "Why does this matter? Because …", "청중의 궁금증을 대신 제기.", "hypophora", "자문자답"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:hypophora-tricolon"], sentence: "Veni, vidi, vici: I came, I saw, I ___.",
          answers: ["conquered"], traps: { won: "고전적 번역은 I conquered.", fought: "카이사르의 말: I came, I saw, I conquered." },
          feedback: fb("ascending tricolon의 고전 예.", "I came, I saw, I conquered.", "율리우스 카이사르.", "tricolon", "3요소 구문"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:hypophora-tricolon"], sentence: "Why does it matter? Because of our children will live with the consequences.",
          answers: ["Why does it matter? Because our children will live with the consequences"],
          feedback: fb("Because + 절 (because of + 명사).", "Why does it matter? Because our children will live with the consequences.", "답은 짧고 분명하게.", "because vs because of", "접속사 vs 전치사"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:hypophora-tricolon"], instruction: "Rewrite as hypophora (question + short answer).", source: "We must act now because waiting will cost more.",
          answers: ["Why must we act now? Because waiting will cost more", "Why act now? Because waiting will cost more", "Why must we act now? Because waiting will cost us more", "Why should we act now? Because waiting will cost more"],
          feedback: fb("Why …? Because …", "Why must we act now? Because waiting will cost more.", "주장 강조.", "why … because", "왜? 왜냐하면"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:hypophora-tricolon"], prompt: "Which tricolon builds most effectively?",
          options: [
            { text: "We will meet the challenge, we will overcome it, and we will emerge stronger.", why: "정답. 의미가 점점 강해짐." },
            { text: "We will emerge stronger, we will overcome it, and we will meet the challenge.", why: "가장 강한 emerge stronger가 맨 앞에 와서 뒤로 갈수록 약해집니다. 약한 것부터 쌓으세요." },
            { text: "We will meet it, and maybe something else.", why: "두 가지뿐이고 maybe가 힘을 뺍니다. 삼단 구성은 같은 형태를 세 번 쌓아야 합니다." },
          ],
          answer: 0,
          feedback: fb("ascending = 약→강.", "meet → overcome → emerge stronger", "가장 강한 것을 마지막에.", "emerge stronger", "더 강해지다"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:hypophora-tricolon"], ko: "우리가 무엇을 원하는가? 공정함. 언제 원하는가? 지금.",
          words: ["What", "do", "we", "want?", "Fairness.", "When", "do", "we", "want", "it?", "Now"], answers: ["What do we want? Fairness. When do we want it? Now"],
          feedback: fb("구호형 자문자답.", "What do we want? Fairness. When do we want it? Now.", "시위 구호의 전형.", "when do we want it", "언제 원하나"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:hypophora-tricolon"], source: "우리는 무엇을 배웠는가? 인내, 협력, 그리고 무엇보다 겸손을.",
          answers: ["What have we learned? Patience, cooperation and, above all, humility", "What have we learnt? Patience, cooperation and, above all, humility", "What did we learn? Patience, cooperation and, above all, humility", "What have we learned? Patience, teamwork and, above all, humility", "What have we learned? Patience, cooperation, and above all, humility"],
          feedback: fb("질문 + 점층 3요소.", "What have we learned? Patience, cooperation and, above all, humility.", "above all로 정점.", "above all", "무엇보다도"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 10 exam", titleKo: "10단원 시험",
      objective: "C2 10단원의 연설·정치 어휘, 두어 반복과 대조법, 균형 구조와 교차 대구법, 자문자답과 3요소, 연설 전달, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:euphemism"], prompt: "'Passed away' is a ___ for 'died'.",
          options: [
            { text: "euphemism", why: "정답." },
            { text: "soundbite", why: "soundbite는 방송에서 인용하기 좋은 짧은 말입니다. 부드럽게 돌려 말한 것은 euphemism입니다." },
            { text: "chiasmus", why: "chiasmus는 A–B, B–A로 뒤집는 구조입니다. 부드럽게 돌려 말한 것은 euphemism입니다." },
          ],
          answer: 0,
          feedback: fb("euphemism.", "'Passed away' is a euphemism for 'died'.", "완곡어.", "euphemism", "완곡어"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:posterity"], sentence: "Take a photo for ___!",
          answers: ["posterity"], traps: { prosperity: "prosperity는 번영입니다." },
          feedback: fb("for posterity.", "Take a photo for posterity!", "일상에서 농담처럼도 씀.", "for posterity", "후세를 위해"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:anaphora-antithesis"], sentence: "It's not about winning, it's about to take part.",
          answers: ["It's not about winning; it's about taking part", "It's not about winning, it's about taking part", "It's not about winning but about taking part"],
          feedback: fb("about + -ing로 균형.", "It's not about winning, it's about taking part.", "대조 요소 형태 일치.", "take part", "참가하다"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:chiasmus-balance"], prompt: "Which is a chiasmus?",
          options: [
            { text: "Fair is foul, and foul is fair.", why: "정답. 『맥베스』의 A–B / B–A." },
            { text: "We came, we saw, we won.", why: "tricolon입니다." },
            { text: "What do we want? Change.", why: "hypophora입니다." },
          ],
          answer: 0,
          feedback: fb("A–B / B–A.", "Fair is foul, and foul is fair.", "마녀들의 대사.", "chiasmus", "교차 대구법"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:hypophora-tricolon"], instruction: "Add a question before the answer (hypophora).", source: "The answer is education.",
          answers: ["What is the answer? Education", "So what is the answer? Education", "What's the answer? Education", "And what is the answer? Education"],
          feedback: fb("질문 + 한 단어 답.", "What is the answer? Education.", "강조 효과.", "the answer", "해답"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:speech-climax-delivery"],
          audio: "We will not wait. We will not stop. We will not give up.",
          options: ["The speaker repeats 'we will not' to show determination.", "The speaker is unsure.", "The speaker is asking a question."], answers: ["The speaker repeats 'we will not' to show determination."],
          feedback: fb("anaphora = 결의.", "we will NOT WAIT | we will NOT STOP | we will NOT GIVE UP", "점층 강세.", "give up", "포기하다"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:u-turn"], ko: "정부는 거센 비판 후 정책을 번복했다.",
          words: ["The", "government", "did", "a", "U-turn", "after", "fierce", "criticism"], answers: ["The government did a U-turn after fierce criticism"],
          feedback: fb("do a U-turn.", "The government did a U-turn after fierce criticism.", "fierce criticism = 거센 비판.", "fierce criticism", "거센 비판"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: GETTYSBURG, question: "What does the final sentence of the speech say must not perish?",
          options: [
            { text: "Government of the people, by the people, for the people", why: "정답." },
            { text: "The cemetery", why: "묘지는 연설이 있었던 장소입니다. shall not perish의 주어는 government of the people입니다." },
            { text: "Everett's speech", why: "에버렛의 연설 이야기가 아닙니다. shall not perish의 주어는 government of the people입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "government of the people, by the people, for the people, shall not perish from the earth", "of / by / for 3요소.", "perish", "사라지다"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:spin", "vocab:soundbite"], source: "그 정치인은 나쁜 소식을 유리하게 포장하고 짧은 인상적 문구만 되풀이했다.",
          answers: ["The politician put a positive spin on the bad news and kept repeating soundbites", "The politician spun the bad news and just repeated soundbites", "The politician put a positive spin on the bad news and repeated the same soundbites", "The politician put a spin on the bad news and only repeated soundbites", "The politician put a positive spin on the bad news and just kept repeating soundbites"],
          feedback: fb("spin + soundbite.", "The politician put a positive spin on the bad news and kept repeating soundbites.", "정치 언어 비판.", "keep repeating", "계속 되풀이하다"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "grammar:anaphora-antithesis"],
          target: "Give one powerful sentence to end a speech about protecting the environment.", promptKo: "반복이나 대조를 이용한 강렬한 마무리 문장을 말하세요.",
          requirements: [
            { pattern: "\\b(not\\b.*\\bbut|we will|let's|let us|together|now)\\b", label: "수사 장치·촉구" },
          ],
          feedback: fb("대조 + 촉구.", "We did not inherit this planet from our parents; we are borrowing it from our children. Let's act now.", "대조로 메시지 강화.", "inherit", "물려받다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "anaphora-antithesis",
      level: "C2",
      title: "Anaphora and antithesis",
      titleKo: "두어 반복(anaphora)과 대조법(antithesis)",
      concept:
        "두어 반복(anaphora)은 연속된 문장이나 절의 첫머리에서 같은 단어나 구를 반복하는 수사법입니다: 'We shall fight on the beaches, we shall fight on the landing grounds…'(처칠, 1940). 대조법(antithesis)은 반대되는 생각을 비슷한 구조로 나란히 놓아 차이를 선명하게 만듭니다: 'not because they are easy, but because they are hard'(케네디, 1962). 두 장치 모두 리듬, 강조, 기억하기 쉬움을 만들어 연설에서 특히 많이 쓰입니다.",
      structure: {
        formulas: [
          "anaphora: X + A, X + B, X + C (We will …, we will …, we will …)",
          "antithesis: not A but B / A, not B / A …; B … (대조 구조 일치)",
          "결합: We did not come to complain. We came to change things.",
          "대조어 강세: what we SAY here … what they DID here",
        ],
        parts: [
          { label: "anaphora", ko: "첫머리 반복 → 리듬과 결의" },
          { label: "antithesis", ko: "대조 병치 → 선명함과 균형" },
          { label: "parallel form", ko: "반복·대조 요소는 같은 문법 형태" },
        ],
        wordOrder: "anaphora에서 반복되는 부분 뒤의 요소는 같은 형태를 유지해야 합니다: 'we will rebuild our schools, we will rebuild our hospitals'. antithesis의 두 요소도 형태가 같아야 균형이 생깁니다: 'not about winning, but about taking part'(-ing / -ing).",
      },
      explanation: [
        {
          heading: "두어 반복: 리듬과 결의",
          body:
            "두어 반복은 청중의 귀에 리듬을 만들고 메시지를 각인시킵니다. 1940년 처칠은 'We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields and in the streets'라고 말해 영국의 결의를 보여 주었고, 1963년 마틴 루서 킹은 'I have a dream'을 반복해 비전을 쌓아 올렸습니다. 링컨은 게티즈버그 연설에서 'we can not dedicate — we can not consecrate — we can not hallow'를 썼습니다. 반복은 글에서는 지루할 수 있지만 말에서는 청중이 구조를 따라가도록 돕는 길잡이 역할을 합니다. 보통 세 번 정도의 반복이 가장 효과적입니다.",
        },
        {
          heading: "대조법: 선명한 대비",
          body:
            "대조법은 반대되는 두 생각을 같은 구조 안에 넣어 대비를 극대화합니다. 케네디는 1962년 라이스 대학 연설에서 달에 가기로 한 것은 'not because they are easy, but because they are hard'라고 말했습니다. 링컨의 'The world will little note, nor long remember what we say here, but it can never forget what they did here'는 산 자와 죽은 자, 말과 행동을 대조합니다. 대조법의 핵심은 두 부분의 문법 형태와 길이를 맞추는 것이며, 말할 때는 대조되는 단어에 강세를 두어 차이를 귀로 들리게 합니다.",
        },
        {
          heading: "일상과 글쓰기에서",
          body:
            "이 장치들은 유명한 연설에만 있는 것이 아닙니다. 발표, 자기소개서, 광고 문구, 에세이 결론에서도 효과적입니다. 'It's not about winning; it's about taking part'처럼 짧은 대조는 일상 대화에서도 흔합니다. 다만 학술 에세이에서 지나친 반복은 감정적이거나 과장되게 보일 수 있으므로, 결론이나 핵심 주장처럼 강조가 필요한 곳에 절제해서 쓰는 것이 좋습니다. 또 형태가 어긋난 반복('We will rebuild our schools, our hospitals we will rebuild')은 효과를 잃고 오류처럼 보이므로 병렬 구조를 정확히 지켜야 합니다.",
        },
      ],
      examples: [
        { en: "We shall fight on the beaches, we shall fight in the fields.", ko: "우리는 해변에서 싸울 것이고, 들판에서 싸울 것이다.", note: "anaphora (Churchill, 1940)" },
        { en: "We choose to do these things not because they are easy, but because they are hard.", ko: "우리가 이 일을 하기로 한 것은 쉬워서가 아니라 어렵기 때문이다.", note: "antithesis (Kennedy, 1962)" },
        { en: "We can not dedicate — we can not consecrate — we can not hallow — this ground.", ko: "우리는 이 땅을 봉헌할 수도, 신성하게 할 수도, 거룩하게 할 수도 없다.", note: "anaphora (Lincoln, 1863)" },
        { en: "We did not come here to complain. We came here to change things.", ko: "우리는 불평하러 온 것이 아니라 바꾸러 왔다.", note: "antithesis" },
        { en: "What matters is not whether we fall, but whether we get up again.", ko: "중요한 건 넘어지느냐가 아니라 다시 일어서느냐다.", note: "antithesis" },
        { en: "This is not an ending, but a beginning.", ko: "이것은 끝이 아니라 시작이다.", note: "antithesis" },
      ],
      mistakes: [
        { wrong: "We will rebuild our schools, our hospitals we will rebuild.", right: "We will rebuild our schools, we will rebuild our hospitals.", why: "반복 구조 형태 유지." },
        { wrong: "It's not about winning, it's about to take part.", right: "It's not about winning, it's about taking part.", why: "대조 요소 형태 일치." },
        { wrong: "not because it is easy, and because it is hard", right: "not because it is easy, but because it is hard", why: "not … but." },
      ],
      comparison: {
        title: "평범한 문장 vs 수사적 문장",
        headers: ["평범한 표현", "anaphora / antithesis"],
        rows: [
          { a: "We will fight everywhere.", b: "We shall fight on the beaches, we shall fight in the fields…" },
          { a: "It is hard, so we chose it.", b: "not because it is easy, but because it is hard" },
          { a: "Our words won't be remembered, but their actions will.", b: "what we say here … what they did here" },
          { a: "This is a new start.", b: "This is not an ending, but a beginning." },
        ],
        summary: "반복과 대조는 형태를 정확히 맞출 때 힘을 발휘합니다.",
      },
    },
    {
      id: "chiasmus-balance",
      level: "C2",
      title: "Balance and chiasmus",
      titleKo: "균형 구조(isocolon)와 교차 대구법(chiasmus)",
      concept:
        "균형 구조(isocolon)는 길이와 문법 구조가 비슷한 두 개 이상의 절이나 구를 나란히 놓는 것입니다: 'Easy to promise, hard to deliver.' 교차 대구법(chiasmus)은 두 요소를 A–B 순서로 말한 뒤 B–A 순서로 뒤집어 반복하는 것입니다: 'Ask not what your country can do for you — ask what you can do for your country'(케네디, 1961). 두 장치 모두 대칭이 주는 만족감과 기억하기 쉬움을 이용해 메시지를 인상적으로 만듭니다.",
      structure: {
        formulas: [
          "isocolon: 형용사 + to + 동사, 형용사 + to + 동사 (Easy to say, hard to do.)",
          "chiasmus: A … B, B … A (eat to live, not live to eat)",
          "chiasmus + 명령형: Don't let your work control your life; let your life control your work.",
          "chiasmus + 부정: Let us never negotiate out of fear, but let us never fear to negotiate.",
        ],
        parts: [
          { label: "isocolon", ko: "같은 길이·구조의 나란한 절" },
          { label: "chiasmus", ko: "A–B / B–A 교차 반복" },
          { label: "effect", ko: "대칭, 재치, 기억하기 쉬움" },
        ],
        wordOrder: "chiasmus에서는 두 핵심어가 정확히 자리를 바꿔야 효과가 있습니다: 'We shape our buildings; thereafter they shape us'(처칠). 품사가 바뀌는 경우도 있습니다: 'negotiate out of fear' / 'fear to negotiate'(동사·명사 교차).",
      },
      explanation: [
        {
          heading: "균형 구조의 힘",
          body:
            "균형 구조는 두 생각을 같은 틀에 넣어 비교를 쉽게 만듭니다. 'Easy to promise, hard to deliver'는 단 여섯 단어로 정치인의 약속에 대한 비판을 전달합니다. 슬로건과 광고 문구, 속담에 이런 구조가 많은 이유는 짧고 대칭적인 문장이 기억에 오래 남기 때문입니다. 영어 속담 'Easy come, easy go', 'Out of sight, out of mind'도 균형 구조입니다. 한국어의 '말은 쉽고 행동은 어렵다' 같은 대구 표현과도 원리가 같아서, 한국인 학습자에게도 익숙하게 느껴질 수 있습니다.",
        },
        {
          heading: "교차 대구법의 재치",
          body:
            "교차 대구법은 순서를 뒤집어 듣는 사람에게 '아하' 하는 순간을 줍니다. 1961년 케네디 대통령 취임 연설의 'Ask not what your country can do for you — ask what you can do for your country'는 국민과 국가의 관계를 뒤집어 시민의 책임을 강조했습니다. 같은 연설의 'Let us never negotiate out of fear. But let us never fear to negotiate'도 교차 대구법입니다. 셰익스피어 『맥베스』의 'Fair is foul, and foul is fair'처럼 문학에서도 오랫동안 쓰여 왔습니다. 처칠의 'We shape our buildings; thereafter they shape us'는 건축과 인간의 상호 영향을 간결하게 표현합니다.",
        },
        {
          heading: "직접 만들어 보기",
          body:
            "교차 대구법을 만드는 간단한 방법은 핵심 개념 두 개를 고르고, 첫 문장에서 A가 B에 영향을 주는 관계를 말한 뒤, 두 번째 문장에서 그 관계를 뒤집는 것입니다: 'Don't let your work control your life; let your life control your work.' 이때 두 문장의 문법 구조를 최대한 똑같이 맞추어야 대칭이 살아납니다. 너무 자주 쓰면 말장난처럼 가볍게 들릴 수 있으므로, 연설이나 에세이의 핵심 메시지 한 곳에만 쓰는 것이 효과적입니다. 말할 때는 교차되는 두 단어에 강세를 두어 구조가 귀에 들리게 합니다.",
        },
      ],
      examples: [
        { en: "Ask not what your country can do for you — ask what you can do for your country.", ko: "국가가 당신을 위해 무엇을 할 수 있는지 묻지 말고, 당신이 국가를 위해 무엇을 할 수 있는지 물어라.", note: "chiasmus (Kennedy, 1961)" },
        { en: "Let us never negotiate out of fear, but let us never fear to negotiate.", ko: "두려움 때문에 협상하지 말되, 협상을 두려워하지도 말자.", note: "chiasmus (Kennedy, 1961)" },
        { en: "We shape our buildings; thereafter they shape us.", ko: "우리가 건물을 만들고, 그 후 건물이 우리를 만든다.", note: "chiasmus (Churchill, 1943)" },
        { en: "Eat to live, not live to eat.", ko: "살기 위해 먹어라, 먹기 위해 살지 말고.", note: "chiasmus" },
        { en: "Easy to promise, hard to deliver.", ko: "약속은 쉽고 실행은 어렵다.", note: "isocolon" },
        { en: "Fair is foul, and foul is fair.", ko: "고운 것은 더럽고, 더러운 것은 곱다.", note: "chiasmus (Macbeth)" },
      ],
      mistakes: [
        { wrong: "Don't let your work control your life; your life should be the thing that controls work.", right: "Don't let your work control your life; let your life control your work.", why: "구조를 맞춰야 대칭이 살아남." },
        { wrong: "Eat to live, not living for eating.", right: "Eat to live, not live to eat.", why: "같은 형태로 뒤집기." },
        { wrong: "Easy to promise, but the delivering is hard.", right: "Easy to promise, hard to deliver.", why: "균형 구조 유지." },
      ],
      comparison: {
        title: "isocolon vs chiasmus",
        headers: ["isocolon (균형)", "chiasmus (교차)"],
        rows: [
          { a: "Easy to say, hard to do.", b: "Eat to live, not live to eat." },
          { a: "Easy come, easy go.", b: "Fair is foul, and foul is fair." },
          { a: "Out of sight, out of mind.", b: "We shape our buildings; they shape us." },
          { a: "No pain, no gain.", b: "Ask not what your country can do for you…" },
        ],
        summary: "균형은 나란히, 교차는 뒤집어서. 둘 다 구조를 정확히 맞추세요.",
      },
    },
    {
      id: "hypophora-tricolon",
      level: "C2",
      title: "Hypophora and the ascending tricolon",
      titleKo: "자문자답(hypophora)과 점층적 3요소(ascending tricolon)",
      concept:
        "자문자답(hypophora)은 연설가가 청중이 품을 만한 질문을 스스로 던지고 곧바로 답하는 기법입니다: 'What is our aim? I can answer in one word: It is victory.'(처칠, 1940). 답이 없는 수사 의문문과 달리 답을 제시해 논리를 이끕니다. 점층적 3요소(ascending tricolon)는 세 요소를 나열하되 뒤로 갈수록 의미나 길이가 강해지게 배열하는 것입니다: 'I came, I saw, I conquered.' 둘을 결합하면 'So what should you do? Be curious, be kind, and be brave.'처럼 강력한 효과를 냅니다.",
      structure: {
        formulas: [
          "hypophora: 질문? + 짧은 답. (Why does this matter? Because …)",
          "short answer: What is our aim? … Victory.",
          "ascending tricolon: A, B, and C (C가 가장 강하거나 김)",
          "결합: What have we learned? Patience, cooperation and, above all, humility.",
        ],
        parts: [
          { label: "hypophora", ko: "질문 → 즉시 답" },
          { label: "tricolon", ko: "세 요소의 나열" },
          { label: "ascending", ko: "약 → 강, 짧음 → 긺" },
        ],
        wordOrder: "점층적 3요소에서는 가장 강하거나 긴 요소를 마지막에 둡니다: 'meet the challenge, overcome it, and emerge stronger'. 마지막 요소 앞에 'and, above all,'이나 'and, most importantly,'를 넣어 정점을 표시할 수 있습니다.",
      },
      explanation: [
        {
          heading: "자문자답으로 청중 이끌기",
          body:
            "연설은 청중이 질문할 수 없는 일방적인 소통입니다. 자문자답은 청중의 머릿속에 떠오를 질문을 연설가가 대신 던짐으로써 대화하는 듯한 느낌을 주고, 다음 내용에 주의를 집중시킵니다. 처칠은 1940년 5월 연설에서 'You ask, what is our aim? I can answer in one word: It is victory'라고 말했습니다. 이때 답은 짧을수록 강력합니다. 'Why does this matter? Because our children will live with the consequences'처럼 Why 질문과 Because 답의 조합은 논리를 명확히 보여 주는 데 특히 효과적입니다. 에세이에서도 단락 시작에 쓰면 논지 전환을 자연스럽게 만듭니다.",
        },
        {
          heading: "점층적 3요소",
          body:
            "영어 수사학에서 3은 특별한 숫자입니다. 두 개는 대조처럼 느껴지고 네 개 이상은 목록처럼 느껴지지만, 세 개는 완결감을 줍니다. 율리우스 카이사르의 'Veni, vidi, vici'(I came, I saw, I conquered)는 짧은 세 동사가 점점 강해지는 고전적 예입니다. 점층적 3요소에서는 순서가 중요합니다. 'We will meet the challenge, we will overcome it, and we will emerge stronger'는 마지막 요소가 가장 강해 정점을 만들지만, 순서를 뒤집으면 힘이 빠집니다. 길이도 마지막 요소를 가장 길게 하면 리듬상 자연스럽습니다.",
        },
        {
          heading: "결합과 절제",
          body:
            "자문자답과 점층적 3요소를 결합하면 연설의 핵심 메시지를 강하게 전달할 수 있습니다: 'What have we learned? Patience, cooperation and, above all, humility.' 시위 구호 'What do we want? Fairness! When do we want it? Now!'도 같은 원리입니다. 그러나 모든 단락을 질문으로 시작하거나 모든 목록을 세 개로 맞추면 기계적이고 작위적으로 들립니다. 연설의 도입, 전환점, 결론처럼 강조가 필요한 몇 곳에만 사용하고, 나머지는 자연스러운 문장으로 쓰는 균형 감각이 C2 수준의 수사 능력입니다.",
        },
      ],
      examples: [
        { en: "You ask, what is our aim? I can answer in one word: It is victory.", ko: "우리의 목표가 무엇이냐고 묻는다면, 한마디로 답할 수 있다: 승리다.", note: "hypophora (Churchill, 1940)" },
        { en: "I came, I saw, I conquered.", ko: "왔노라, 보았노라, 이겼노라.", note: "tricolon (Caesar)" },
        { en: "Why must we act now? Because waiting will cost more.", ko: "왜 지금 행동해야 하는가? 기다리면 대가가 더 크기 때문이다.", note: "hypophora" },
        { en: "We will meet the challenge, we will overcome it, and we will emerge stronger.", ko: "우리는 도전에 맞서고, 극복하고, 더 강해질 것이다.", note: "ascending tricolon" },
        { en: "So what should you do next? Be curious, be kind, and be brave.", ko: "그럼 이제 무엇을 해야 할까? 호기심을 갖고, 친절하고, 용감해라.", note: "결합" },
        { en: "What have we learned? Patience, cooperation and, above all, humility.", ko: "무엇을 배웠는가? 인내, 협력, 그리고 무엇보다 겸손.", note: "결합" },
      ],
      mistakes: [
        { wrong: "We will emerge stronger, overcome it and meet the challenge.", right: "We will meet the challenge, overcome it and emerge stronger.", why: "가장 강한 요소를 마지막에." },
        { wrong: "Why does it matter? Because of our children will suffer.", right: "Why does it matter? Because our children will suffer.", why: "절 앞에는 because." },
        { wrong: "Why act now? Waiting, because it will cost more, is the reason.", right: "Why act now? Because waiting will cost more.", why: "답은 짧고 분명하게." },
      ],
      comparison: {
        title: "수사 의문문 vs 자문자답",
        headers: ["수사 의문문 (답 없음)", "자문자답 (답 있음)"],
        rows: [
          { a: "Who wouldn't want a better future?", b: "What do we want? A better future." },
          { a: "Isn't it obvious?", b: "Why does it matter? Because …" },
          { a: "How long must we wait?", b: "When should we act? Now." },
          { a: "청중이 답을 안다고 가정", b: "연설가가 답을 제시해 논리 전개" },
        ],
        summary: "답이 분명할 때는 자문자답, 청중의 공감을 원할 때는 수사 의문문을 쓰세요.",
      },
    },
  ],
  pron: [
    {
      id: "speech-climax-delivery",
      level: "C2",
      title: "Delivering repetition and climax in speeches",
      titleKo: "연설의 반복과 절정 전달",
      sounds: [
        { symbol: "↗ ↗ ↗↘", label: "점층: 반복마다 음높이 상승, 마지막에 강한 하강" },
        { symbol: "|| key line ||", label: "핵심 구절 앞뒤 멈춤" },
        { symbol: "CONTRAST", label: "대조어에 강한 강세" },
        { symbol: "slow →", label: "결론은 느리고 분명하게" },
      ],
      mouth:
        "연설에서는 평소 대화보다 입을 크게 벌리고, 강세 모음을 길게 늘이며, 자음을 끝까지 분명하게 발음합니다. 반복되는 구절(we will not, we can not)은 매번 같은 리듬으로 말하되, 반복될수록 입 모양과 턱의 움직임을 조금씩 크게 해 에너지가 커지는 것을 보여 줍니다.",
      voicing:
        "점층적 3요소는 첫 요소를 중간 음높이로, 둘째를 조금 더 높고 크게, 셋째를 가장 높게 시작해 강하게 떨어뜨립니다. 핵심 메시지 직전에는 1~2초 멈추어 청중의 기대를 모으고, 말한 뒤에도 잠시 멈추어 메시지가 스며들게 합니다. 결론은 속도를 늦추고 음량은 오히려 조금 낮추면 진지함이 강조됩니다.",
      koreanDifficulty:
        "한국어 연설은 문장 끝 '~입니다'로 리듬이 정해지는 경우가 많아, 한국인 학습자는 영어 연설에서도 모든 문장을 비슷한 음높이로 끝내는 경향이 있습니다. 또 긴장하면 멈춤 없이 빨리 말해 반복과 대조의 효과가 사라집니다. 원고에 멈춤(||)과 강세(대문자)를 표시하고, 유명 연설 녹음을 따라 하는 섀도잉이 효과적입니다.",
      stress:
        "반복 구절에서는 반복되는 부분보다 새로 바뀌는 단어에 강세를 둡니다: 'we shall fight on the BEACHes, we shall fight on the LANDing grounds'. 'of the people, by the people, for the people'에서는 전치사 OF, BY, FOR가 바뀌는 정보이므로 강세를 받습니다. 대조법에서는 대조어 두 개에 모두 강세: 'what we SAY here … what they DID here'.",
      linking:
        "반복 구절 내부는 자연스럽게 이어 말하고(we_shall_fight), 구절과 구절 사이에서 짧게 끊어 구조를 들리게 합니다. 핵심 단어 앞에서는 연음을 일부러 끊어 단어를 분리해 강조할 수 있습니다: 'we | will | not | give | up.'",
      intonation:
        "점층: 'we can not DEDicate ↗ | we can not CONsecrate ↗ | we can not HALLOW ↘ — this ground.' 자문자답: 'What is our AIM? ↗ || VICtory ↘.' 행동 촉구: 'Let's START ↘ | TOday ↘.'",
      examples: [
        { word: "rhetoric", ipa: "/ˈretərɪk/", ko: "수사학" },
        { word: "rhetorical", ipa: "/rɪˈtɒrɪkl/", ko: "수사적인" },
        { word: "orator", ipa: "/ˈɒrətə/", ko: "웅변가" },
        { word: "anaphora", ipa: "/əˈnæfərə/", ko: "두어 반복" },
        { word: "antithesis", ipa: "/ænˈtɪθəsɪs/", ko: "대조법" },
        { word: "chiasmus", ipa: "/kaɪˈæzməs/", ko: "교차 대구법" },
        { word: "tricolon", ipa: "/traɪˈkəʊlɒn/", ko: "3요소 구문" },
        { word: "consecrate", ipa: "/ˈkɒnsɪkreɪt/", ko: "신성하게 하다" },
        { word: "posterity", ipa: "/pɒˈsterəti/", ko: "후세" },
        { word: "galvanise", ipa: "/ˈɡælvənaɪz/", ko: "자극하다" },
        { word: "euphemism", ipa: "/ˈjuːfəmɪzəm/", ko: "완곡어" },
      ],
    },
  ],
  vocab: [
    {
      id: "rhetoric", word: "rhetoric", ko: "수사학, 미사여구, 빈말", ipa: "/ˈretərɪk/", pos: "noun", level: "C2",
      examples: [
        { en: "His promises are just empty rhetoric.", ko: "그의 약속은 그저 공허한 말뿐이다." },
        { en: "The speech is a masterclass in rhetoric.", ko: "그 연설은 수사학의 모범이다." },
      ],
      synonyms: ["oratory", "eloquence", "bombast"], antonyms: ["plain speech"], collocations: ["empty rhetoric", "political rhetoric", "the rhetoric of"],
      mistake: "h 묵음. 문맥에 따라 중립(수사학) 또는 부정(빈말).",
      usage: "설득을 위한 말의 기술; 내용 없이 멋만 부린 말.",
    },
    {
      id: "orator", word: "orator", ko: "웅변가, 연설가", ipa: "/ˈɒrətə/", pos: "noun", level: "C2",
      examples: [
        { en: "Edward Everett was a famous orator.", ko: "에드워드 에버렛은 유명한 웅변가였다." },
        { en: "She is a gifted orator.", ko: "그녀는 타고난 연설가다." },
      ],
      synonyms: ["speaker", "public speaker", "rhetorician"], antonyms: [], collocations: ["a gifted orator", "a powerful orator"],
      mistake: "명사 oratory = 웅변술.",
      usage: "대중 연설에 능숙한 사람.",
    },
    {
      id: "rousing", word: "rousing", ko: "열띤, 고무적인", ipa: "/ˈraʊzɪŋ/", pos: "adjective", level: "C2",
      examples: [
        { en: "The coach gave a rousing speech.", ko: "감독이 열띤 연설을 했다." },
        { en: "The concert ended with a rousing finale.", ko: "콘서트는 흥겨운 피날레로 끝났다." },
      ],
      synonyms: ["stirring", "inspiring", "uplifting"], antonyms: ["dull", "uninspiring"], collocations: ["a rousing speech", "a rousing reception"],
      mistake: "arousing과 혼동 주의.",
      usage: "사람들의 열정과 감정을 불러일으키는.",
    },
    {
      id: "galvanise", word: "galvanise", ko: "자극하다, 행동하게 만들다", ipa: "/ˈɡælvənaɪz/", pos: "verb", level: "C2",
      examples: [
        { en: "The scandal galvanised voters into action.", ko: "그 스캔들은 유권자들을 행동하게 만들었다." },
        { en: "Her speech galvanised the movement.", ko: "그녀의 연설이 운동에 활력을 불어넣었다." },
      ],
      synonyms: ["spur", "motivate", "energise"], antonyms: ["discourage"], collocations: ["galvanise someone into action", "galvanise support"],
      mistake: "미국식 galvanize. 원래 '아연 도금하다'.",
      usage: "사람들을 갑자기 행동하도록 강하게 자극하다.",
    },
    {
      id: "posterity", word: "posterity", ko: "후세, 후대", ipa: "/pɒˈsterəti/", pos: "noun", level: "C2",
      examples: [
        { en: "The speech was recorded for posterity.", ko: "그 연설은 후세를 위해 녹음되었다." },
        { en: "Posterity will judge our actions.", ko: "후대가 우리의 행동을 평가할 것이다." },
      ],
      synonyms: ["future generations", "descendants"], antonyms: ["ancestors"], collocations: ["for posterity", "posterity will judge"],
      mistake: "prosperity(번영)와 혼동 주의.",
      usage: "미래의 모든 세대.",
    },
    {
      id: "podium", word: "podium", ko: "연단, 시상대", ipa: "/ˈpəʊdiəm/", pos: "noun", level: "C2",
      examples: [
        { en: "She stepped up to the podium.", ko: "그녀는 연단에 올랐다." },
        { en: "Three athletes stood on the podium.", ko: "세 선수가 시상대에 섰다." },
      ],
      synonyms: ["lectern", "rostrum", "platform"], antonyms: [], collocations: ["step up to the podium", "a podium finish"],
      mistake: "복수 podiums 또는 podia.",
      usage: "연설자가 서는 높은 단; 시상대.",
    },
    {
      id: "soundbite", word: "soundbite", ko: "(방송용) 짧은 인용구", ipa: "/ˈsaʊndbaɪt/", pos: "noun", level: "C2",
      examples: [
        { en: "The interview was edited down to a ten-second soundbite.", ko: "인터뷰는 10초짜리 인용구로 편집되었다." },
        { en: "Politicians love a catchy soundbite.", ko: "정치인들은 귀에 쏙 들어오는 짧은 문구를 좋아한다." },
      ],
      synonyms: ["quote", "slogan", "clip"], antonyms: [], collocations: ["a catchy soundbite", "soundbite politics"],
      mistake: "sound bite로 띄어 쓰기도 함.",
      usage: "뉴스에 쓰기 좋은 짧고 인상적인 발언.",
    },
    {
      id: "spin", word: "spin", ko: "(정치적) 유리한 포장", ipa: "/spɪn/", pos: "noun", level: "C2",
      examples: [
        { en: "They put a positive spin on the bad figures.", ko: "그들은 나쁜 수치를 긍정적으로 포장했다." },
        { en: "Voters are tired of political spin.", ko: "유권자들은 정치적 포장에 지쳤다." },
      ],
      synonyms: ["slant", "PR", "propaganda"], antonyms: ["straight talk"], collocations: ["put a spin on", "spin doctor", "political spin"],
      mistake: "동사로도: spin the story.",
      usage: "사실을 자기에게 유리하게 해석·제시하는 것.",
    },
    {
      id: "euphemism", word: "euphemism", ko: "완곡어", ipa: "/ˈjuːfəmɪzəm/", pos: "noun", level: "C2",
      examples: [
        { en: "'Workforce optimisation' is a euphemism for job cuts.", ko: "'인력 최적화'는 감원의 완곡어다." },
        { en: "'Passed away' is a euphemism for 'died'.", ko: "'세상을 떠났다'는 '죽었다'의 완곡어다." },
      ],
      synonyms: ["understatement", "polite term"], antonyms: ["dysphemism", "blunt term"], collocations: ["a euphemism for", "euphemistic"],
      mistake: "형용사 euphemistic.",
      usage: "불쾌하거나 민감한 것을 부드럽게 표현한 말.",
    },
    {
      id: "electorate", word: "electorate", ko: "유권자 (전체)", ipa: "/ɪˈlektərət/", pos: "noun", level: "C2",
      examples: [
        { en: "The electorate is tired of broken promises.", ko: "유권자들은 지켜지지 않는 약속에 지쳤다." },
        { en: "Young people make up a growing share of the electorate.", ko: "젊은 층이 유권자에서 차지하는 비중이 커지고 있다." },
      ],
      synonyms: ["voters", "constituents"], antonyms: [], collocations: ["the electorate", "appeal to the electorate"],
      mistake: "집합 명사. electorates ✗ (한 나라의 유권자 전체).",
      usage: "선거에서 투표할 권리가 있는 사람들 전체.",
    },
    {
      id: "u-turn", word: "U-turn", ko: "유턴, 정책 번복", ipa: "/ˈjuː tɜːn/", pos: "noun", level: "C2",
      examples: [
        { en: "The government did a U-turn and scrapped the tax.", ko: "정부는 정책을 번복하고 세금을 폐지했다." },
        { en: "It was a humiliating U-turn.", ko: "굴욕적인 번복이었다." },
      ],
      synonyms: ["reversal", "about-turn", "climbdown"], antonyms: [], collocations: ["do a U-turn", "a policy U-turn", "a dramatic U-turn"],
      mistake: "대문자 U와 하이픈.",
      usage: "(비유) 계획이나 정책을 완전히 뒤집는 것.",
    },
    {
      id: "grassroots", word: "grassroots", ko: "풀뿌리, 일반 구성원", ipa: "/ˌɡrɑːsˈruːts/", pos: "adjective", level: "C2",
      examples: [
        { en: "The campaign was started by grassroots supporters.", ko: "그 캠페인은 풀뿌리 지지자들이 시작했다." },
        { en: "The party has lost touch with the grassroots.", ko: "그 당은 일반 당원들과 멀어졌다." },
      ],
      synonyms: ["rank-and-file", "community-based", "popular"], antonyms: ["top-down", "elite"], collocations: ["grassroots movement", "grassroots support", "at grassroots level"],
      mistake: "명사(the grassroots)와 형용사로 모두 쓰임.",
      usage: "지도층이 아닌 일반 시민·구성원 차원의.",
    },
  ],
};
