import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u1";

const SPEECH =
  "'So much owed by so many to so few'\nIn the summer of 1940, Britain stood almost alone against Nazi Germany. France had fallen in June, and the German air force, the Luftwaffe, was attacking British airfields in preparation for a possible invasion. Defending the country were the pilots of the Royal Air Force, many of them barely out of school.\nOn 20 August 1940, in the middle of what became known as the Battle of Britain, Prime Minister Winston Churchill addressed the House of Commons. Paying tribute to the pilots, he said: 'Never in the field of human conflict was so much owed by so many to so few.' From that day on, the RAF pilots of the battle have been remembered as 'the Few'.\nRarely has a single sentence been quoted so often. Part of its power comes from its structure. By placing 'Never' at the very start, Churchill forces the listener to wait for the main verb, and the inversion that follows ('was so much owed') gives the line the slow, solemn rhythm of a formal declaration. The three contrasting phrases — so much, so many, so few — then build to a climax on the final word.\nNot only was Churchill a war leader; he was also a prolific writer. In 1953 he was awarded the Nobel Prize in Literature, in part for what the Nobel committee called his 'brilliant oratory'. Little did the young pilots of 1940 know that their story would be told in his words for generations to come.";

export const c1u1: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Formal adverbials", titleKo: "격식 부사구",
      objective: "도치를 일으키는 격식 있는 부정·제한 부사(seldom, scarcely, nowhere, on no account, by no means, no sooner)의 뜻과 쓰임을 익힙니다.",
      vocabIds: ["seldom", "scarcely", "nowhere", "on-no-account", "by-no-means", "no-sooner"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:seldom"], prompt: "'Seldom' means ___.",
          options: [
            { text: "rarely; not often", why: "정답." },
            { text: "always", why: "seldom은 '좀처럼 ~ 않다'로 always와 반대입니다." },
            { text: "suddenly", why: "suddenly는 '갑자기'입니다. 모양이 비슷하지만 seldom은 빈도를 나타냅니다." },
          ],
          answer: 0,
          feedback: fb("seldom = rarely (격식).", "We seldom go out on weekdays.", "문장 앞에 오면 도치.", "Seldom have I seen such talent.", "그런 재능은 좀처럼 본 적이 없다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:on-no-account"], sentence: "On no ___ should you open this door during the experiment.",
          answers: ["account"], traps: { accounts: "고정 표현 on no account (단수).", way: "no way는 비격식이며 on no way라고 하지 않습니다." },
          feedback: fb("on no account = 어떤 일이 있어도 ~않다.", "On no account should you open this door.", "경고·규칙에 사용.", "Under no circumstances should you…", "어떤 경우에도 ~해서는 안 된다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:scarcely"], prompt: "'I had scarcely sat down when the phone rang.' This means ___.",
          options: [
            { text: "the phone rang almost immediately after I sat down", why: "정답. scarcely … when = ~하자마자." },
            { text: "I never sat down", why: "scarcely는 '~하자마자' 전화가 왔다는 뜻입니다. 앉기는 했습니다." },
            { text: "I sat down for a long time", why: "오래 앉아 있었다는 말과 반대로, 앉자마자 전화가 울렸다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("scarcely … when = hardly … when.", "I had scarcely sat down when the phone rang.", "than이 아니라 when.", "Hardly had I arrived when…", "도착하자마자…"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:by-no-means"], sentence: "The result is by no mean certain.",
          answers: ["The result is by no means certain", "The result is by no means certain."],
          feedback: fb("by no means (복수 means).", "The result is by no means certain.", "= not at all.", "It's by no means easy.", "결코 쉽지 않다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:no-sooner"], sentence: "No sooner had we left the house ___ it started to rain.",
          answers: ["than"], traps: { when: "no sooner는 than과 짝입니다.", then: "철자 주의: than." },
          feedback: fb("No sooner … than.", "No sooner had we left the house than it started to rain.", "hardly/scarcely … when과 구별.", "No sooner said than done.", "말하자마자 해치움."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:nowhere"], ko: "이렇게 친절한 사람들은 어디에서도 찾을 수 없을 것이다.",
          words: ["Nowhere", "will", "you", "find", "kinder", "people", "than", "here"], answers: ["Nowhere will you find kinder people than here"],
          feedback: fb("Nowhere + 조동사 + 주어.", "Nowhere will you find kinder people than here.", "부정어 문두 → 도치.", "Nowhere else is it so cheap.", "다른 어디도 이렇게 싸지 않다."),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:by-no-means", "vocab:seldom"], source: "그 문제는 결코 간단하지 않으며, 쉽게 해결되는 경우도 드물다.",
          answers: ["The problem is by no means simple, and it is seldom solved easily", "The problem is by no means simple and it is seldom solved easily", "The problem is by no means simple, and it is seldom easily solved", "The issue is by no means simple, and it is seldom solved easily", "The problem is by no means simple, and it's seldom solved easily", "The problem is by no means easy, and it is seldom solved easily"],
          feedback: fb("by no means / seldom.", "The problem is by no means simple, and it is seldom solved easily.", "격식 있는 글에 적합.", "It is seldom the case.", "그런 경우는 드물다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Negative inversion", titleKo: "부정어 도치",
      objective: "Never, Rarely, Seldom, Hardly, Little, Under no circumstances 등 부정·제한 표현이 문장 앞에 올 때 '조동사 + 주어' 순서로 도치하여 강조하는 격식 구문을 씁니다.",
      grammarTopicId: "negative-inversion",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:negative-inversion"], prompt: "Never ___ such a beautiful sunset.",
          options: [
            { text: "have I seen", why: "정답. 부정어 + 조동사 + 주어 + p.p." },
            { text: "I have seen", why: "부정어가 문두에 오면 도치해야 합니다." },
            { text: "I saw", why: "도치 없이는 쓸 수 없습니다." },
          ],
          answer: 0,
          feedback: fb("Never + have + I + p.p.", "Never have I seen such a beautiful sunset.", "의문문 어순과 같음.", "Never had she felt so alone.", "그녀는 그렇게 외로웠던 적이 없었다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:negative-inversion"], sentence: "Rarely ___ he arrive on time. (현재 습관)",
          answers: ["does"], traps: { do: "주어 he → does.", is: "arrive(일반동사) 앞에는 does." },
          feedback: fb("일반동사 → do/does/did를 넣어 도치.", "Rarely does he arrive on time.", "does 뒤 원형.", "Seldom do we eat out.", "우리는 좀처럼 외식하지 않는다."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:negative-inversion"], sentence: "Little I knew that my life was about to change.",
          answers: ["Little did I know that my life was about to change", "Little did I know my life was about to change"],
          feedback: fb("Little did + 주어 + 원형 = 전혀 몰랐다.", "Little did I know that my life was about to change.", "이야기에서 극적 효과.", "Little did they suspect…", "그들은 전혀 의심하지 않았다…"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:negative-inversion"], instruction: "Begin with 'Under no circumstances …'.", source: "You must not share your password under any circumstances.",
          answers: ["Under no circumstances must you share your password", "Under no circumstances should you share your password", "Under no circumstances must you share your password."],
          feedback: fb("Under no circumstances + 조동사 + 주어.", "Under no circumstances must you share your password.", "강한 금지.", "On no account should you…", "절대 ~해선 안 된다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:negative-inversion"], prompt: "Hardly ___ the meeting started when the fire alarm went off.",
          options: [
            { text: "had", why: "정답. Hardly had + 주어 + p.p. … when." },
            { text: "has", why: "과거 사건 전의 일이므로 과거완료 had." },
            { text: "did", why: "hardly … when 구문은 과거완료를 씁니다." },
          ],
          answer: 0,
          feedback: fb("Hardly had S p.p. when …", "Hardly had the meeting started when the fire alarm went off.", "= ~하자마자.", "Hardly had I sat down when…", "앉자마자…"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:negative-inversion"], ko: "그렇게 많은 사람이 그 결과에 놀란 적은 거의 없었다.",
          words: ["Seldom", "have", "so", "many", "people", "been", "surprised", "by", "a", "result"], answers: ["Seldom have so many people been surprised by a result"],
          feedback: fb("Seldom + have + 주어 + been.", "Seldom have so many people been surprised by a result.", "주어가 길어도 have 뒤.", "Rarely has it been so easy.", "이렇게 쉬웠던 적이 드물다."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:negative-inversion"], source: "나는 그런 무례한 행동을 본 적이 한 번도 없다.",
          answers: ["Never have I seen such rude behaviour", "Never have I seen such rude behavior", "Never before have I seen such rude behaviour", "Never have I witnessed such rude behaviour", "Never have I seen such rude behaviour before", "Never in my life have I seen such rude behaviour"],
          feedback: fb("Never have I + p.p.", "Never have I seen such rude behaviour.", "such + 불가산 명사.", "Never have I been so happy.", "이렇게 행복했던 적이 없다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: rhythm of inverted sentences", titleKo: "발음: 도치문 리듬",
      objective: "부정어 도치 문장에서 첫 부정어에 강한 강세를 두고, 도치된 조동사를 약하게 이어 말하며, 문장의 긴장을 끝까지 유지하는 격식 연설 리듬을 익힙니다.",
      pronunciationId: "inversion-rhythm",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:inversion-rhythm"], prompt: "In 'Never have I seen such a crowd', which words are strongest?",
          options: [
            { text: "NEVer and CROWD (with SEEN also stressed)", why: "정답. 부정어와 핵심 내용어." },
            { text: "have and I", why: "도치된 조동사와 대명사는 약하게." },
            { text: "such and a", why: "a는 /ə/로 약하게 읽습니다. 앞으로 나온 NEVer와 문장 끝의 CROWD가 가장 강합니다." },
          ],
          answer: 0,
          feedback: fb("부정어 = 가장 강한 시작.", "NEVer have i SEEN such a CROWD", "have /əv/ 약형.", "RAREly do we MEET.", "우리는 좀처럼 만나지 않는다."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:inversion-rhythm", "speaking"],
          target: "Never in my life have I been so proud.",
          feedback: fb("NEVer 뒤 짧은 쉼, PROUD에서 크게 내림.", "NEVer | in my LIFE | have i been SO PROUD ↘", "구 단위로 끊기.", "Never have I felt so alive.", "이렇게 살아 있음을 느낀 적이 없다."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:inversion-rhythm", "listening"],
          audio: "Rarely do we get a chance like this.",
          answers: ["Rarely do we get a chance like this.", "Rarely do we get a chance like this"],
          feedback: fb("do we → [두위] 약하게 연결.", "RAREly do we GET a CHANCE like THIS", "do를 놓치지 않기.", "Seldom do they agree.", "그들은 좀처럼 동의하지 않는다."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:inversion-rhythm"], prompt: "Why do speakers often pause briefly after the opening adverbial in a speech?",
          options: [
            { text: "To build suspense before the main clause", why: "정답." },
            { text: "Because they forgot the words", why: "말을 잊은 것이 아니라 일부러 쉬는 것입니다. 뒤에 올 내용을 기대하게 만듭니다." },
            { text: "Because inversion is a question", why: "도치문은 질문이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("극적 쉼.", "NEVer … in the FIELD of HUman CONflict …", "기대감을 만드는 쉼.", "Not once … did he complain.", "그는 한 번도 불평하지 않았다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:inversion-rhythm", "speaking"],
          target: "Not only did she win, but she also broke the record.",
          feedback: fb("NOT ONly, WIN, ALso, REcord에 강세.", "NOT ONly did she WIN | but she ALso BROKE the RECord", "but 앞 쉼.", "Not only is it cheap…", "쌀 뿐만 아니라…"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:inversion-rhythm", "listening"],
          audio: "Little did they know what was waiting for them.",
          options: ["Little did they know what was waiting for them.", "Little they knew what was waiting for them.", "A little did they know what was waiting for them."], answers: ["Little did they know what was waiting for them."],
          feedback: fb("Little did + 주어.", "LITtle did they KNOW", "did를 약하게 [디드].", "Little did I realise…", "나는 전혀 깨닫지 못했다…"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "A formal speech opening", titleKo: "말하기: 격식 연설 도입",
      objective: "행사나 기념식의 연설을 도치 구문(Never have we …, Not only …, Rarely …)으로 인상적으로 시작하고 청중의 관심을 끕니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:negative-inversion"],
          target: "Never before have so many of us gathered in one place.",
          feedback: fb("Never before + have + 주어.", "NEVer beFORE | have SO MANy of us GAthered in ONE PLACE", "환영 연설 도입.", "Never before has this happened.", "이런 일은 전에 없었다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:negative-inversion"],
          target: "Host: Please open the ceremony for the school's 50th anniversary.", promptKo: "Never / Rarely / Seldom 중 하나로 시작하는 도치 문장으로 연설을 시작하세요.",
          requirements: [
            { pattern: "\\b(never|rarely|seldom|not once|at no time)( before| in| has| have| had| do| does| did| is| are| was| were| will| can)", label: "부정어 도치로 시작" },
          ],
          feedback: fb("부정어 + 조동사 + 주어.", "Never have I been prouder to stand in front of this school than I am today.", "비교로 감정 강조.", "Seldom have we seen such progress.", "이런 발전은 좀처럼 보지 못했습니다."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:not-only-inversion"],
          target: "Host: What has the school achieved?", promptKo: "Not only + 조동사 + 주어 …, but … also … 구문으로 학교의 성과 두 가지를 말하세요.",
          requirements: [
            { pattern: "\\bnot only (has|have|had|did|does|do|is|are|was|were|can|will)\\b", label: "Not only + 도치" },
            { pattern: "\\bbut\\b", label: "but (also)" },
          ],
          feedback: fb("Not only + 도치, but … also.", "Not only has the school doubled in size, but it has also won three national awards.", "두 번째 절은 일반 어순.", "Not only did we grow, but we also…", "성장했을 뿐 아니라…"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:only-so-such-inversion"],
          target: "Host: Why did the school succeed?", promptKo: "Only + 시간/조건 표현으로 시작하는 도치 문장을 쓰세요. (Only with … / Only when … / Only by …)",
          requirements: [
            { pattern: "\\bonly (with|when|by|after|through|because|if|then|in)\\b[^.]*\\b(has|have|had|did|does|do|is|are|was|were|can|could|will|would)\\s+(we|it|they|the|this|our|i|you|he|she)\\b", label: "Only … + 도치" },
          ],
          feedback: fb("Only + 부사구 + 조동사 + 주어.", "Only with the support of parents and teachers has the school been able to grow.", "Only 구 전체 뒤에서 도치.", "Only then did I understand.", "그제야 나는 이해했다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:unprecedented"],
          target: "Host: How would you describe this year?", promptKo: "unprecedented / extraordinary / once-in-a-lifetime 중 하나를 써서 한 문장으로 말하세요.",
          requirements: [
            { pattern: "\\b(unprecedented|extraordinary|once-in-a-lifetime|once in a lifetime|unparalleled|remarkable)\\b", label: "드문 사건 어휘" },
          ],
          feedback: fb("격식 형용사로 마무리.", "It has been an extraordinary year, with challenges that were truly unprecedented.", "형용사 + 명사.", "an unprecedented event", "전례 없는 사건"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Rare and remarkable events", titleKo: "드문 사건 어휘",
      objective: "드물고 놀라운 일을 묘사하는 어휘(unprecedented, phenomenon, once-in-a-lifetime, extraordinary, unparalleled, landmark)를 익힙니다.",
      vocabIds: ["unprecedented", "phenomenon", "once-in-a-lifetime", "extraordinary", "unparalleled", "landmark"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:unprecedented"], prompt: "Something that is 'unprecedented' ___.",
          options: [
            { text: "has never happened before", why: "정답." },
            { text: "happens every year", why: "precedent는 '전례'이고 un-은 '없는'입니다. 해마다 있는 일과 반대입니다." },
            { text: "is not important", why: "중요하지 않다는 뜻이 아닙니다. un(없는) + precedent(전례)로 나누어 보세요." },
          ],
          answer: 0,
          feedback: fb("un + precedent(선례) + ed.", "The pandemic caused unprecedented disruption.", "강세 un-PRE-ce-dent-ed.", "an unprecedented decision", "전례 없는 결정"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:phenomenon"], sentence: "The northern lights are a natural ___ caused by particles from the sun.",
          answers: ["phenomenon"], traps: { phenomena: "단수 a … 뒤에는 phenomenon (복수가 phenomena).", phenomenal: "형용사가 아니라 명사." },
          feedback: fb("phenomenon (단수) / phenomena (복수).", "The northern lights are a natural phenomenon.", "그리스어 기원 복수형.", "social phenomena", "사회 현상들"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:once-in-a-lifetime"], prompt: "Seeing a total solar eclipse from your own home town is often described as a ___ experience.",
          options: [
            { text: "once-in-a-lifetime", why: "정답. 평생 한 번 있을까 말까 한." },
            { text: "once-a-week", why: "자주 일어나는 일입니다." },
            { text: "lifelong", why: "lifelong은 평생 지속되는입니다." },
          ],
          answer: 0,
          feedback: fb("once-in-a-lifetime + 명사.", "It was a once-in-a-lifetime experience.", "명사 앞에서 하이픈.", "a once-in-a-lifetime opportunity", "일생일대의 기회"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:unparalleled"], sentence: "Her success in the sport is unparallel.",
          answers: ["Her success in the sport is unparalleled", "Her success in the sport is unparalleled."],
          feedback: fb("형용사는 unparalleled.", "Her success in the sport is unparalleled.", "= 비할 데 없는.", "unparalleled beauty", "비할 데 없는 아름다움"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:landmark"], sentence: "The court's decision was a ___ ruling that changed the law for everyone.",
          answers: ["landmark", "historic"], traps: { landscape: "landscape는 풍경입니다.", milestone: "milestone은 단계의 이정표이며 ruling과는 landmark가 연어입니다." },
          feedback: fb("a landmark decision / ruling / case.", "It was a landmark ruling.", "건물 랜드마크와 다른 뜻.", "a landmark agreement", "획기적인 합의"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:extraordinary"], ko: "그녀는 위기 속에서 놀라운 용기를 보여 주었다.",
          words: ["She", "showed", "extraordinary", "courage", "during", "the", "crisis"], answers: ["She showed extraordinary courage during the crisis"],
          feedback: fb("extraordinary + 명사.", "She showed extraordinary courage during the crisis.", "발음 /ɪkˈstrɔːdnri/ (a 묵음 경향).", "an extraordinary talent", "비범한 재능"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:unprecedented", "vocab:phenomenon"], source: "그것은 전례 없는 현상이었다.",
          answers: ["It was an unprecedented phenomenon", "That was an unprecedented phenomenon", "It was an unprecedented phenomenon."],
          feedback: fb("an + unprecedented.", "It was an unprecedented phenomenon.", "모음 앞 an.", "an extraordinary event", "놀라운 사건"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Not only … but also", titleKo: "Not only 도치",
      objective: "Not only를 문두에 두어 도치하고(Not only did she …, but she also …), 두 번째 절과의 균형을 맞춰 강조된 추가 정보를 제시합니다.",
      grammarTopicId: "not-only-inversion",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:not-only-inversion"], prompt: "Not only ___ the exam, but she also got the highest mark.",
          options: [
            { text: "did she pass", why: "정답. Not only + did + 주어 + 원형." },
            { text: "she passed", why: "문두 Not only 뒤에는 도치." },
            { text: "she did pass", why: "도치 어순이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("Not only did S + 원형.", "Not only did she pass the exam, but she also got the highest mark.", "두 번째 절은 일반 어순.", "Not only did it rain…", "비가 왔을 뿐 아니라…"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:not-only-inversion"], sentence: "Not only ___ the hotel expensive, but it was also dirty.",
          answers: ["was"], traps: { did: "be동사 문장은 be동사를 도치.", is: "과거 이야기이므로 was." },
          feedback: fb("be동사 → Not only was …", "Not only was the hotel expensive, but it was also dirty.", "do를 넣지 않음.", "Not only is he smart…", "그는 똑똑할 뿐 아니라…"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:not-only-inversion"], sentence: "Not only he speaks French, but he also speaks Arabic.",
          answers: ["Not only does he speak French, but he also speaks Arabic", "Not only does he speak French but he also speaks Arabic"],
          feedback: fb("현재 일반동사 → does + 원형.", "Not only does he speak French, but he also speaks Arabic.", "speaks → speak.", "Not only does it work…", "작동할 뿐 아니라…"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:not-only-inversion"], instruction: "Rewrite beginning with 'Not only …'.", source: "The new phone is lighter, and it also has a better camera.",
          answers: ["Not only is the new phone lighter, but it also has a better camera", "Not only is the new phone lighter, but it has a better camera too", "Not only is the new phone lighter but it also has a better camera"],
          feedback: fb("is → Not only is …", "Not only is the new phone lighter, but it also has a better camera.", "but … also 짝.", "Not only is it fast…", "빠를 뿐 아니라…"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:not-only-inversion"], prompt: "Which sentence does NOT need inversion?",
          options: [
            { text: "She not only wrote the song but also sang it.", why: "정답. not only가 문두가 아니면 도치 없음." },
            { text: "Not only did she write the song…", why: "Not only가 문장 맨 앞에 있어 did she로 도치가 필요합니다. 도치가 필요 없는 것을 골라야 합니다." },
            { text: "Not only has he lied…", why: "Not only가 문장 맨 앞에 있어 has he로 도치가 필요합니다. 도치가 필요 없는 것을 골라야 합니다." },
          ],
          answer: 0,
          feedback: fb("문두일 때만 도치.", "She not only wrote the song but also sang it.", "중간 위치는 일반 어순.", "He not only sings but also dances.", "그는 노래뿐 아니라 춤도 춘다."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:not-only-inversion"], ko: "그 계획은 비쌀 뿐 아니라 위험하기도 하다.",
          words: ["Not", "only", "is", "the", "plan", "expensive,", "but", "it", "is", "also", "dangerous"], answers: ["Not only is the plan expensive, but it is also dangerous"],
          feedback: fb("Not only + is + 주어.", "Not only is the plan expensive, but it is also dangerous.", "also는 be동사 뒤.", "It is also risky.", "그것은 위험하기도 하다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:not-only-inversion"], source: "그 회사는 이익을 늘렸을 뿐 아니라 직원 수도 두 배로 늘렸다.",
          answers: ["Not only did the company increase its profits, but it also doubled its staff", "Not only did the company increase its profits, but it also doubled the number of employees", "Not only did the company increase profits, but it also doubled its staff", "Not only did the company increase its profits, but it also doubled its workforce", "Not only did the company increase its profits but it also doubled its staff", "Not only did the company raise its profits, but it also doubled its staff"],
          feedback: fb("Not only did + 원형.", "Not only did the company increase its profits, but it also doubled its staff.", "double = 두 배로 하다.", "Prices doubled.", "가격이 두 배가 됐다."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a historic speech", titleKo: "읽기: 역사적 연설",
      objective: "1940년 처칠의 'the Few' 연설에 관한 글을 읽고, 연설의 배경과 도치 구문이 만드는 수사적 효과를 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: SPEECH, question: "Who were 'the Few'?",
          options: [
            { text: "The RAF pilots who defended Britain in 1940", why: "정답." },
            { text: "Members of the House of Commons", why: "연설을 들은 사람들입니다." },
            { text: "The Nobel committee", why: "Nobel 위원회는 마지막 단락에서 처칠의 상을 말할 때 나옵니다. the Few는 RAF 조종사들입니다." },
          ],
          answer: 0,
          feedback: fb("지시 대상 찾기.", "the RAF pilots of the battle have been remembered as 'the Few'", "From that day on = 그날 이후로.", "They became known as…", "그들은 ~로 알려지게 됐다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:negative-inversion"], passage: SPEECH, question: "According to the writer, what effect does starting with 'Never' have?",
          options: [
            { text: "It makes listeners wait for the main verb and creates a solemn rhythm.", why: "정답." },
            { text: "It makes the sentence a question.", why: "was so much owed는 도치일 뿐 질문이 아닙니다. 부정어 Never가 앞에 와서 순서가 바뀌었습니다." },
            { text: "It makes the sentence informal.", why: "오히려 격식을 높입니다." },
          ],
          answer: 0,
          feedback: fb("필자의 분석.", "Churchill forces the listener to wait for the main verb …", "도치 = 긴장과 격식.", "a solemn declaration", "엄숙한 선언"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: SPEECH, question: "Why was Britain in danger in the summer of 1940?",
          options: [
            { text: "France had fallen and Germany was preparing a possible invasion.", why: "정답." },
            { text: "Churchill had resigned.", why: "처칠은 사임하지 않고 총리로서 연설했습니다. 두 번째 문장의 France had fallen이 이유입니다." },
            { text: "The RAF had refused to fight.", why: "RAF 조종사들은 나라를 지키고 있었습니다. 싸우기를 거부했다는 말과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("배경 정보.", "France had fallen in June, and the Luftwaffe was attacking … in preparation for a possible invasion", "과거완료 had fallen.", "The city had fallen.", "그 도시는 함락되었다."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: SPEECH, question: "In 'Defending the country were the pilots…', why is the subject placed at the end?",
          options: [
            { text: "To put the focus on 'the pilots' as new, important information", why: "정답. 앞으로 보낸 분사구 뒤 도치." },
            { text: "Because it is a question", why: "물음표가 없는 평서문입니다. 새로운 정보인 the pilots를 뒤로 보내 강조한 도치입니다." },
            { text: "It is a grammar mistake.", why: "의도적인 문체적 도치입니다." },
          ],
          answer: 0,
          feedback: fb("분사구 fronting + 도치 → 끝에 초점.", "Defending the country were the pilots of the Royal Air Force", "새 정보는 문장 끝.", "Standing at the door was a stranger.", "문 앞에 서 있던 것은 낯선 사람이었다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:not-only-inversion"], passage: SPEECH, question: "What does the final paragraph tell us about Churchill?",
          options: [
            { text: "He was also a writer and won the Nobel Prize in Literature.", why: "정답." },
            { text: "He was a pilot himself.", why: "조종사는 그가 칭송한 사람들입니다. 마지막 단락은 a prolific writer였다고 말합니다." },
            { text: "He won the Nobel Peace Prize.", why: "평화상이 아니라 문학상입니다." },
          ],
          answer: 0,
          feedback: fb("Not only … ; he was also …", "Not only was Churchill a war leader; he was also a prolific writer.", "prolific = 다작의.", "a prolific author", "다작 작가"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: SPEECH, question: "'Little did the young pilots of 1940 know…' means the pilots ___.",
          options: [
            { text: "had no idea", why: "정답. Little did … know = 전혀 몰랐다." },
            { text: "knew a little", why: "little은 여기서 부정의 뜻입니다." },
            { text: "were very young", why: "문장의 뜻과 다릅니다." },
          ],
          answer: 0,
          feedback: fb("Little = not at all (도치 시).", "Little did the young pilots know …", "이야기의 극적 결말.", "Little did I know.", "나는 전혀 몰랐다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an award acceptance", titleKo: "듣기: 수상 소감",
      objective: "연습용 가상 과학자의 수상 소감을 듣고, 도치 구문과 격식 표현을 통해 전달되는 감사와 감정을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:negative-inversion"],
          audio: "Never did I imagine that I would be standing here tonight.",
          answers: ["Never did I imagine that I would be standing here tonight.", "Never did I imagine that I would be standing here tonight", "Never did I imagine I would be standing here tonight"],
          feedback: fb("Never did I + 원형.", "Never did I imagine that I would be standing here tonight.", "수상 소감의 전형적 시작.", "Never did I expect this.", "이건 전혀 기대하지 못했어요."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:only-so-such-inversion"],
          audio: "Only after fifteen years of failed experiments did we finally see a result.",
          options: ["The team succeeded after a long period of failure.", "The team succeeded quickly.", "The team stopped after fifteen experiments."], answers: ["The team succeeded after a long period of failure."],
          feedback: fb("Only after … did we = ~후에야 비로소.", "Only after fifteen years of failed experiments did we finally see a result.", "Only + 시간 표현 + 도치.", "Only then did I realise.", "그제야 깨달았다."),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:not-only-inversion"],
          audio: "Not only did my colleagues support me, but they also believed in this project when nobody else did.",
          options: ["Her colleagues supported her and believed in the project.", "Nobody believed in the project.", "Her colleagues left the project."], answers: ["Her colleagues supported her and believed in the project."],
          feedback: fb("Not only … but also = 두 가지 모두.", "Not only did my colleagues support me, but they also believed in this project", "when nobody else did = 다른 누구도 그러지 않았을 때.", "She did when nobody else did.", "아무도 그러지 않을 때 그녀는 했다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:unprecedented"],
          audio: "This award is an unprecedented honour for our small laboratory.",
          answers: ["This award is an unprecedented honour for our small laboratory.", "This award is an unprecedented honour for our small laboratory", "This award is an unprecedented honor for our small laboratory"],
          feedback: fb("an unprecedented honour.", "an unprecedented honour", "honour의 h는 묵음 → an.", "It's an honour.", "영광입니다."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:only-so-such-inversion"],
          audio: "So grateful am I to my family that I cannot find the words to thank them.",
          options: ["She is extremely grateful to her family.", "She forgot to thank her family.", "Her family did not help her."], answers: ["She is extremely grateful to her family."],
          feedback: fb("So + 형용사 + be + 주어 + that.", "So grateful am I to my family that …", "격식·문학적 강조.", "So great was the noise that…", "소음이 너무 커서…"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:negative-inversion"],
          target: "Host: Congratulations! How do you feel?", promptKo: "도치 구문(Never have I … / Rarely have I … / Not only …)을 한 번 이상 써서 수상 소감을 말하세요.",
          requirements: [
            { pattern: "\\b(never|rarely|seldom|not only|only after|only when|little) (have|has|had|did|do|does|am|is|was|were|could|would)\\s+(i|we|they|you|my|our|it)\\b", label: "도치 구문" },
          ],
          feedback: fb("감정 + 감사.", "Never have I felt so honoured. Not only is this award a surprise, but it also belongs to my whole team.", "두 가지 도치 연결.", "Rarely have I been so moved.", "이렇게 감동받은 적이 드물어요."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a formal statement", titleKo: "쓰기: 공식 성명",
      objective: "기관이 사건이나 결정에 대해 발표하는 공식 성명을 씁니다. 부정어 도치, Not only 도치, 격식 부사구로 단호하고 신뢰감 있는 문체를 만듭니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:negative-inversion"], prompt: "Which sentence is most appropriate for a formal statement about safety?",
          options: [
            { text: "At no time were passengers in danger.", why: "정답. 격식 도치로 단호하게." },
            { text: "Passengers were totally fine, honestly.", why: "totally와 honestly는 친구와 말할 때 쓰는 표현입니다. 공식 발표에는 At no time were …가 어울립니다." },
            { text: "No danger for passengers, OK?", why: "공식 성명에 부적절합니다." },
          ],
          answer: 0,
          feedback: fb("At no time + 도치 = 단 한 순간도 ~않았다.", "At no time were passengers in danger.", "공식 해명에 자주 사용.", "At no time did we…", "우리는 한 번도 ~하지 않았다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:negative-inversion"], instruction: "Rewrite beginning with 'Under no circumstances …'.", source: "We will not tolerate discrimination of any kind.",
          answers: ["Under no circumstances will we tolerate discrimination of any kind", "Under no circumstances will we tolerate discrimination", "Under no circumstances will discrimination of any kind be tolerated"],
          feedback: fb("Under no circumstances + will + 주어.", "Under no circumstances will we tolerate discrimination of any kind.", "강한 원칙 선언.", "On no account will we…", "결코 ~하지 않을 것이다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:negative-inversion", "grammar:not-only-inversion"],
          prompt: "Write a formal statement (100–150 words) from a company responding to a temporary service failure.",
          promptKo: "회사의 일시적 서비스 장애에 대한 공식 성명을 100~150단어로 쓰세요. 사과, 원인 설명, 조치를 포함하고, 부정어 도치(At no time / Never / Under no circumstances 등) 1회 이상, Not only 도치 1회 이상, 격식 부사구(by no means, seldom 등) 또는 'We deeply regret'를 쓰세요.",
          minWords: 100,
          requirements: [
            { pattern: "\\b(at no time|never|under no circumstances|on no account|rarely|seldom|nowhere) (was|were|is|are|has|have|had|did|do|does|will|would|can|could|should|must)\\b", label: "부정어 도치" },
            { pattern: "\\bnot only (was|were|is|are|has|have|had|did|do|does|will|can)\\b", label: "Not only 도치" },
            { pattern: "\\b(apologise|apologize|apology|apologies|regret)\\b", label: "사과" },
            { pattern: "\\b(by no means|seldom|scarcely|deeply regret|in no way)\\b", label: "격식 부사구" },
          ],
          sample: "Statement regarding the service disruption on 14 March\nOn 14 March, our online banking service was unavailable for approximately four hours. We deeply regret the inconvenience this caused to our customers, and we sincerely apologise.\nThe disruption was caused by a fault in a server upgrade. At no time was customer data at risk, and no accounts were accessed without authorisation. Not only have we identified the cause, but we have also introduced additional checks to ensure that a similar failure cannot happen again.\nThis was by no means an acceptable level of service, and we recognise that many customers were unable to make urgent payments. Any customer who was charged a late payment fee as a result will receive a full refund. Under no circumstances should customers have to pay for our mistake.\nWe thank our customers for their patience.",
          feedback: fb("사과 → 원인 → 안심 → 조치 → 감사.", "At no time was customer data at risk.", "도치는 핵심 메시지에만.", "We sincerely apologise.", "진심으로 사과드립니다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Inversion after only, so, such", titleKo: "only·so·such 도치",
      objective: "Only + 시간·조건 표현(Only then, Only when, Only by), So + 형용사 + that, Such + be + 명사 + that으로 시작하는 도치 구문을 정확히 씁니다.",
      grammarTopicId: "only-so-such-inversion",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:only-so-such-inversion"], prompt: "Only when I got home ___ that my wallet was missing.",
          options: [
            { text: "did I realise", why: "정답. Only when 절 뒤의 주절을 도치." },
            { text: "I realised", why: "Only when … 뒤에는 도치." },
            { text: "I did realise", why: "Only when절이 앞에 오면 조동사가 주어 앞으로 나와야 합니다: did I realise." },
          ],
          answer: 0,
          feedback: fb("Only when + 절, 도치 주절.", "Only when I got home did I realise that my wallet was missing.", "when절 자체는 도치 ✗.", "Only then did I understand.", "그제야 이해했다."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:only-so-such-inversion"], sentence: "So loud ___ the music that we couldn't hear each other.",
          answers: ["was"], traps: { is: "과거 이야기 → was.", did: "be동사 문장." },
          feedback: fb("So + 형용사 + be + 주어 + that.", "So loud was the music that we couldn't hear each other.", "= The music was so loud that …", "So strong was the wind that…", "바람이 너무 강해서…"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:only-so-such-inversion"], sentence: "Only by working together we can solve this problem.",
          answers: ["Only by working together can we solve this problem", "Only by working together can we solve this problem."],
          feedback: fb("Only by -ing + 조동사 + 주어.", "Only by working together can we solve this problem.", "방법 강조.", "Only by practising will you improve.", "연습해야만 실력이 는다."),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:only-so-such-inversion"], prompt: "Such ___ the demand that the tickets sold out in minutes.",
          options: [
            { text: "was", why: "정답. Such + be + 주어 + that." },
            { text: "a", why: "Such a 다음에는 명사가 와야 합니다." },
            { text: "did", why: "원래 문장은 The demand was such that입니다. 일반동사가 없으니 did가 아니라 was입니다." },
          ],
          answer: 0,
          feedback: fb("Such was + 명사 주어 + that.", "Such was the demand that the tickets sold out in minutes.", "= The demand was so great that …", "Such was his anger that…", "그의 분노가 너무 커서…"),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:only-so-such-inversion"], instruction: "Rewrite beginning with 'Only after …'.", source: "We understood the risks only after the project had started.",
          answers: ["Only after the project had started did we understand the risks", "Only after the project started did we understand the risks"],
          feedback: fb("Only after + 절 + did + 주어 + 원형.", "Only after the project had started did we understand the risks.", "understood → did … understand.", "Only after dinner did he leave.", "저녁 식사 후에야 그는 떠났다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:only-so-such-inversion"], ko: "그 영화가 너무 감동적이어서 관객 모두가 울었다.",
          words: ["So", "moving", "was", "the", "film", "that", "everyone", "in", "the", "audience", "cried"], answers: ["So moving was the film that everyone in the audience cried"],
          feedback: fb("So + adj + was + 주어 + that.", "So moving was the film that everyone in the audience cried.", "문어·연설체.", "So great was the risk that…", "위험이 너무 커서…"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:only-so-such-inversion"], source: "그제서야 나는 그녀가 옳았다는 것을 깨달았다.",
          answers: ["Only then did I realise that she was right", "Only then did I realize that she was right", "Only then did I realise she was right", "Only then did I realize she was right", "Only then did I realise she had been right", "Only then did I understand that she was right"],
          feedback: fb("Only then + did + 주어 + 원형.", "Only then did I realise that she was right.", "realised → did … realise.", "Only then did it make sense.", "그제야 이해가 됐다."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 1 exam", titleKo: "1단원 시험",
      objective: "C1 1단원의 격식 부사구, 부정어 도치, Not only 도치, only·so·such 도치, 도치문 리듬, 드문 사건 어휘, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:negative-inversion"], prompt: "Under no circumstances ___ the building during the alarm.",
          options: [
            { text: "should you re-enter", why: "정답." },
            { text: "you should re-enter", why: "Under no circumstances가 앞에 왔으니 should가 주어 앞으로 나와야 합니다: should you re-enter." },
            { text: "you re-enter", why: "조동사도 도치도 없습니다. 부정 표현이 앞에 오면 should you re-enter로 씁니다." },
          ],
          answer: 0,
          feedback: fb("Under no circumstances + should + 주어.", "Under no circumstances should you re-enter the building.", "안전 수칙.", "On no account should you…", "절대 ~하지 마십시오."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:negative-inversion"], sentence: "Little ___ she know that she would one day run the company.",
          answers: ["did"], traps: { does: "과거 이야기 → did.", had: "Little did + 원형 know." },
          feedback: fb("Little did + 주어 + 원형.", "Little did she know that she would one day run the company.", "would = 과거에서 본 미래.", "Little did we realise…", "우리는 전혀 깨닫지 못했다…"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:not-only-inversion"], sentence: "Not only the train was late, but it was also full.",
          answers: ["Not only was the train late, but it was also full", "Not only was the train late but it was also full"],
          feedback: fb("Not only + was + 주어.", "Not only was the train late, but it was also full.", "be동사 도치.", "Not only was it cold…", "추웠을 뿐 아니라…"),
        },
        {
          id: `${U}-ex-e4`, type: "fill", tags: ["vocab:no-sooner"], sentence: "No sooner had I paid ___ I saw the same jacket on sale next door.",
          answers: ["than"], traps: { when: "No sooner … than.", then: "철자 than." },
          feedback: fb("No sooner had … than.", "No sooner had I paid than I saw the same jacket on sale.", "Hardly … when과 짝이 다름.", "Hardly had I paid when…", "돈을 내자마자…"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:unprecedented", "vocab:landmark"], prompt: "'The ___ agreement was signed in an ___ ceremony attended by 190 countries.'",
          options: [
            { text: "landmark / unprecedented", why: "정답." },
            { text: "landscape / unparallel", why: "단어 형태와 뜻이 틀립니다." },
            { text: "milestone / seldom", why: "seldom은 부사입니다." },
          ],
          answer: 0,
          feedback: fb("a landmark agreement / an unprecedented ceremony.", "The landmark agreement was signed in an unprecedented ceremony.", "연어로 기억.", "a landmark decision", "획기적 결정"),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:only-so-such-inversion"], instruction: "Rewrite beginning with 'So …'.", source: "The storm was so strong that the bridge collapsed.",
          answers: ["So strong was the storm that the bridge collapsed", "So strong was the storm that the bridge collapsed."],
          feedback: fb("So + adj + was + 주어 + that.", "So strong was the storm that the bridge collapsed.", "강조 도치.", "So bad was the traffic that…", "교통이 너무 막혀서…"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:inversion-rhythm"],
          audio: "Seldom have I heard such a moving story.",
          options: ["Seldom have I heard such a moving story.", "Seldom I have heard such a moving story.", "Seldom have I heard so moving a story."], answers: ["Seldom have I heard such a moving story."],
          feedback: fb("have I → [해바이] 약하게.", "SELdom have i HEARD such a MOVing STOry", "도치 어순 듣기.", "Rarely have I seen…", "좀처럼 본 적이 없다…"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: SPEECH, question: "When did Churchill give the 'so few' speech?",
          options: [
            { text: "20 August 1940", why: "정답." },
            { text: "June 1940", why: "프랑스가 함락된 시기입니다." },
            { text: "1953", why: "노벨상 수상 연도입니다." },
          ],
          answer: 0,
          feedback: fb("날짜 정보.", "On 20 August 1940 … Churchill addressed the House of Commons.", "address = 연설하다.", "She addressed the crowd.", "그녀는 군중에게 연설했다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:inversion-rhythm", "speaking"],
          target: "Only by working together can we achieve something truly extraordinary.",
          feedback: fb("ONly by WORKing toGETHer | can we aCHIEVE …", "Only 구 뒤 쉼.", "extraordinary /ɪkˈstrɔːdnri/.", "Only together can we win.", "함께해야만 이길 수 있다."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:negative-inversion", "vocab:seldom"], source: "이렇게 중요한 결정이 이토록 빨리 내려진 적은 좀처럼 없었다.",
          answers: ["Seldom has such an important decision been made so quickly", "Rarely has such an important decision been made so quickly", "Seldom has so important a decision been made so quickly", "Seldom has such an important decision been taken so quickly", "Rarely has such an important decision been taken so quickly", "Seldom has such an important decision been made so fast"],
          feedback: fb("Seldom + has + 주어 + been p.p.", "Seldom has such an important decision been made so quickly.", "수동 완료 도치.", "Rarely has it been done.", "그것이 행해진 적은 드물다."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "negative-inversion",
      level: "C1",
      title: "Negative inversion",
      titleKo: "부정어 도치 (Never have I … / Little did I know …)",
      concept:
        "never, rarely, seldom, hardly, scarcely, little, at no time, under no circumstances, on no account 같은 부정·제한 표현을 문장 맨 앞에 두면, 뒤따르는 주어와 조동사의 순서가 의문문처럼 바뀝니다(도치). 이 구조는 강조와 극적인 효과를 만들며, 연설, 공식 문서, 문학, 뉴스 등 격식 있는 영어에서 주로 씁니다.",
      structure: {
        formulas: [
          "부정어 + 조동사(have/will/can 등) + 주어 + 본동사",
          "부정어 + do / does / did + 주어 + 동사원형 (일반동사 문장)",
          "부정어 + be동사 + 주어 + 보어",
          "Hardly / Scarcely + had + 주어 + p.p. + when …",
          "No sooner + had + 주어 + p.p. + than …",
        ],
        parts: [
          { label: "Never / Rarely / Seldom", ko: "빈도 부정 → 경험·습관 강조" },
          { label: "Little", ko: "Little did I know = 전혀 몰랐다" },
          { label: "At no time / Under no circumstances / On no account", ko: "강한 부정·금지" },
          { label: "Hardly … when / No sooner … than", ko: "~하자마자" },
        ],
        wordOrder: "도치는 의문문과 같은 어순입니다. 조동사가 있으면 그 조동사를 주어 앞으로(Never will I forget), 일반동사만 있으면 do/does/did를 넣고 본동사는 원형으로(Rarely does he call), be동사는 be동사 자체를 앞으로(Never was I so happy) 보냅니다. 부정어가 문두에 있지 않으면 도치하지 않습니다: 'I have never seen it.'",
      },
      explanation: [
        {
          heading: "왜, 어디서 쓰는가",
          body:
            "부정어 도치는 일상 대화보다 연설, 공식 성명, 문학, 신문 칼럼처럼 격식이 높거나 극적인 효과가 필요한 곳에서 씁니다. 'I have never seen such chaos.'와 'Never have I seen such chaos.'는 의미는 같지만, 후자는 never를 맨 앞으로 보내 듣는 사람의 주의를 끌고, 도치된 어순이 문장에 무게감을 줍니다. 그래서 연설가와 작가들이 감정을 강조하거나 공식적인 단호함을 보일 때 자주 사용합니다. 예를 들어 기업의 공식 사과문에서 'At no time was customer data at risk.'라고 쓰면 '고객 데이터는 단 한 순간도 위험에 처하지 않았다'는 메시지가 강하게 전달됩니다. 하지만 친구와의 대화에서 지나치게 쓰면 연극적이거나 과장되게 들릴 수 있습니다.",
        },
        {
          heading: "형태 만들기: 의문문 어순",
          body:
            "도치문을 만드는 가장 쉬운 방법은 '의문문처럼 만든다'고 생각하는 것입니다. 'I have seen' → 'have I seen' → 'Never have I seen'. 'He calls' → 'does he call' → 'Rarely does he call'. 'She knew' → 'did she know' → 'Little did she know'. 'We were in danger' → 'were we in danger' → 'At no time were we in danger'. 수동태와 완료형이 겹쳐도 첫 번째 조동사만 앞으로 갑니다: 'Seldom has such a decision been made.' 한국어 화자가 자주 하는 실수는 일반동사 문장에서 do를 빠뜨리는 것('Rarely he calls')과, do를 넣고도 본동사를 과거형으로 쓰는 것('Little did I knew')입니다.",
        },
        {
          heading: "Hardly / Scarcely … when, No sooner … than",
          body:
            "'~하자마자 …했다'를 격식 있게 말할 때는 과거완료 도치를 씁니다. 'Hardly had I sat down when the phone rang.'과 'No sooner had I sat down than the phone rang.'은 같은 뜻입니다. 짝이 되는 접속사가 다르다는 점에 주의하세요: hardly와 scarcely는 when(또는 before)과, no sooner는 비교급처럼 than과 짝을 이룹니다. 'No sooner … when'은 흔한 오류입니다. 또 첫 번째 사건이 두 번째 사건보다 먼저 일어났으므로 첫 절에는 과거완료(had p.p.), 두 번째 절에는 과거시제를 씁니다. 도치하지 않은 형태 'I had hardly sat down when …'도 가능하지만, 문두에 hardly를 두면 반드시 도치해야 합니다.",
        },
      ],
      examples: [
        { en: "Never have I seen such a beautiful sunset.", ko: "이렇게 아름다운 석양은 본 적이 없다.", note: "Never + have" },
        { en: "Rarely does he complain about anything.", ko: "그는 좀처럼 불평하지 않는다.", note: "일반동사 → does" },
        { en: "Little did I know what was about to happen.", ko: "나는 무슨 일이 일어날지 전혀 몰랐다.", note: "Little did" },
        { en: "At no time were the passengers in danger.", ko: "승객들은 단 한 순간도 위험하지 않았다.", note: "be동사 도치" },
        { en: "Under no circumstances should you share your password.", ko: "어떤 경우에도 비밀번호를 공유해서는 안 된다.", note: "금지" },
        { en: "Hardly had we arrived when it started to snow.", ko: "우리가 도착하자마자 눈이 오기 시작했다.", note: "Hardly … when" },
        { en: "No sooner had she left than he phoned.", ko: "그녀가 떠나자마자 그가 전화했다.", note: "No sooner … than" },
      ],
      mistakes: [
        { wrong: "Never I have seen such chaos.", right: "Never have I seen such chaos.", why: "문두 부정어 뒤에는 조동사 + 주어." },
        { wrong: "Rarely he arrives on time.", right: "Rarely does he arrive on time.", why: "일반동사 문장은 does를 넣고 원형." },
        { wrong: "Little did I knew the truth.", right: "Little did I know the truth.", why: "did 뒤에는 동사원형." },
        { wrong: "No sooner had I left when it rained.", right: "No sooner had I left than it rained.", why: "No sooner는 than과 짝." },
      ],
      comparison: {
        title: "일반 어순 vs 부정어 도치",
        headers: ["일반 어순", "부정어 도치 (격식·강조)"],
        rows: [
          { a: "I have never seen it.", b: "Never have I seen it." },
          { a: "He rarely calls.", b: "Rarely does he call." },
          { a: "I didn't know at all.", b: "Little did I know." },
          { a: "As soon as I left, it rained.", b: "No sooner had I left than it rained." },
        ],
        summary: "부정·제한 부사가 문두에 오면 의문문 어순(조동사/do + 주어)으로 도치. 격식·연설·문학용.",
      },
    },
    {
      id: "not-only-inversion",
      level: "C1",
      title: "Not only … but also (with inversion)",
      titleKo: "Not only 도치 (Not only did she …, but she also …)",
      concept:
        "Not only … but also는 '~일 뿐만 아니라 …도'라는 뜻입니다. Not only를 문장 맨 앞에 두면 첫 번째 절이 도치되어(Not only did she win …) 강조가 강해지고, 두 번째 절은 일반 어순으로 but (주어) also …를 씁니다. 문장 중간에 두면 도치하지 않습니다.",
      structure: {
        formulas: [
          "Not only + 조동사/do/be + 주어 + …, but + 주어 + also + …",
          "Not only + did + 주어 + 원형 …, but … also …",
          "Not only + is/was + 주어 + 보어, but … also …",
          "주어 + not only + 동사 …, but also + 동사 … (도치 없음)",
        ],
        parts: [
          { label: "Not only (문두)", ko: "첫 절 도치" },
          { label: "but … also", ko: "두 번째 절, 일반 어순" },
          { label: "also의 위치", ko: "일반동사 앞, be동사·조동사 뒤" },
          { label: "but … too / as well", ko: "also 대신 쓸 수 있음" },
        ],
        wordOrder: "두 번째 절에서 also는 일반동사 앞(but she also won), be동사 뒤(but it was also dirty), 조동사 뒤(but he has also written)에 둡니다. but 뒤의 주어는 생략하지 않는 것이 일반적이며, 격식 있는 글에서는 but을 생략하고 세미콜론을 쓰기도 합니다: 'Not only was he a leader; he was also a writer.'",
      },
      explanation: [
        {
          heading: "기본 구조와 효과",
          body:
            "'She won the race and broke the record.'는 단순히 두 사실을 나열합니다. 'She not only won the race but also broke the record.'는 두 번째 사실이 더 놀랍다는 느낌을 줍니다. 'Not only did she win the race, but she also broke the record.'는 여기에 도치를 더해 연설이나 기사처럼 극적이고 격식 있는 효과를 줍니다. 일반적으로 두 번째 정보가 첫 번째보다 더 크거나 놀라운 내용이 되도록 배열합니다. 반대로 하면 'Not only did she break the world record, but she also won the race.'처럼 뒤가 약해져 어색합니다. 이 구조는 에세이에서 논거를 쌓을 때, 발표에서 성과를 강조할 때, 추천서에서 인물을 칭찬할 때 특히 유용합니다.",
        },
        {
          heading: "도치 규칙",
          body:
            "Not only를 문두에 둘 때의 도치는 부정어 도치와 같은 원리입니다. 조동사가 있으면 조동사를(Not only has he written five books), 일반동사만 있으면 do/does/did를(Not only does it save time), be동사는 be동사를(Not only is it cheap) 주어 앞으로 보냅니다. 흔한 실수는 'Not only he speaks …'처럼 도치를 빠뜨리거나, 'Not only does he speaks …'처럼 does 뒤에 -s를 남기는 것입니다. 두 번째 절은 절대 도치하지 않습니다: 'but also did she …'(✗). 그리고 not only가 문장 중간에 있을 때, 예컨대 'He not only speaks French but also Arabic.'에서는 도치가 일어나지 않습니다. 이때는 not only와 but also 뒤에 같은 품사를 두어 병렬을 맞춥니다.",
        },
        {
          heading: "병렬 구조와 변형",
          body:
            "도치하지 않는 문장에서는 not only와 but also 뒤에 같은 형태가 와야 자연스럽습니다: 'not only clever but also kind'(형용사-형용사), 'not only in Seoul but also in Busan'(전치사구-전치사구). 'She not only is clever but also kind'처럼 형태가 어긋나면 어색합니다. also 대신 문장 끝에 too나 as well을 쓸 수도 있습니다: 'Not only is it fast, but it's cheap too.' 격식 있는 글에서는 but 없이 'Not only …; … also …'로 쓰거나, 'Not only that, but …'처럼 앞 문장 전체를 받기도 합니다: 'The hotel was dirty. Not only that, but the staff were rude.' 이 마지막 형태는 구어에서도 자주 씁니다.",
        },
      ],
      examples: [
        { en: "Not only did she win the race, but she also broke the record.", ko: "그녀는 경주에서 이겼을 뿐 아니라 기록도 깼다.", note: "did 도치" },
        { en: "Not only is the hotel expensive, but it is also far from the beach.", ko: "그 호텔은 비쌀 뿐 아니라 해변에서도 멀다.", note: "be동사 도치" },
        { en: "Not only has he written five novels, but he has also directed a film.", ko: "그는 소설 다섯 권을 썼을 뿐 아니라 영화도 감독했다.", note: "has 도치" },
        { en: "She is not only talented but also hard-working.", ko: "그녀는 재능 있을 뿐 아니라 성실하다.", note: "도치 없음, 병렬" },
        { en: "Not only does the app save time, but it saves money too.", ko: "그 앱은 시간을 절약할 뿐 아니라 돈도 절약해 준다.", note: "too" },
        { en: "The food was cold. Not only that, but the bill was wrong.", ko: "음식이 식었다. 그뿐만 아니라 계산서도 틀렸다.", note: "Not only that" },
      ],
      mistakes: [
        { wrong: "Not only he is rich, but also famous.", right: "Not only is he rich, but he is also famous.", why: "문두 Not only 뒤 도치, 두 번째 절도 완전한 절로." },
        { wrong: "Not only does she speaks Korean …", right: "Not only does she speak Korean …", why: "does 뒤 원형." },
        { wrong: "…, but also did he win.", right: "…, but he also won.", why: "두 번째 절은 도치하지 않습니다." },
      ],
      comparison: {
        title: "Not only의 위치",
        headers: ["문두 (도치)", "문중 (도치 없음)"],
        rows: [
          { a: "Not only did he sing, but he also danced.", b: "He not only sang but also danced." },
          { a: "Not only is it cheap, but it's also good.", b: "It is not only cheap but also good." },
          { a: "격식, 극적", b: "중립, 일반적" },
        ],
        summary: "문두 Not only는 첫 절을 의문문 어순으로 도치하고, but 뒤 절은 일반 어순 + also.",
      },
    },
    {
      id: "only-so-such-inversion",
      level: "C1",
      title: "Inversion after only, so and such",
      titleKo: "only·so·such 도치 (Only then did I … / So great was … / Such was …)",
      concept:
        "Only가 시간·조건·방법 표현과 함께 문두에 오면(Only then, Only when …, Only by …, Only after …) 주절이 도치됩니다. 또 So + 형용사로 시작하거나(So great was the demand that …), Such + be로 시작하면(Such was the demand that …) 정도의 강조와 결과를 격식 있게 표현할 수 있습니다.",
      structure: {
        formulas: [
          "Only then / later / recently + 조동사 + 주어 + …",
          "Only when / after / if + 절, + 조동사 + 주어 + … (주절 도치)",
          "Only by + -ing / with + 명사, + 조동사 + 주어 + …",
          "So + 형용사 + be + 주어 + that …",
          "Such + be + 명사 주어 + that …",
        ],
        parts: [
          { label: "Only + 시간", ko: "그제야, ~해서야 비로소" },
          { label: "Only by / with", ko: "~해야만, ~이 있어야만" },
          { label: "So + adj + be", ko: "너무 ~해서 (격식)" },
          { label: "Such + be", ko: "~이 너무 대단해서 (격식)" },
        ],
        wordOrder: "Only when / Only after / Only if 뒤의 종속절은 도치하지 않고, 쉼표 뒤의 주절만 도치합니다: 'Only when I saw her did I understand.' Only가 주어를 수식하면 도치하지 않습니다: 'Only Jenny knew the answer.' Such 도치에서는 be동사가 주어의 수에 맞습니다: 'Such were the costs that …'",
      },
      explanation: [
        {
          heading: "Only + 시간·조건·방법",
          body:
            "Only로 시작하는 표현은 '그때가 되어서야 비로소', '~해야만'이라는 제한의 의미가 있어 부정어처럼 도치를 일으킵니다. 'I understood the problem only then.'은 'Only then did I understand the problem.'으로 바꿀 수 있습니다. 시간 절이나 조건 절이 함께 오면 도치는 주절에서 일어납니다: 'Only when the results came in did we realise how serious it was.' 여기서 when절(the results came in)은 일반 어순이고, 주절(did we realise)이 도치됩니다. 'Only by working together can we succeed.'처럼 방법을 강조하는 구문은 연설과 설득문에서 매우 자주 쓰입니다. 주의할 점은 Only가 명사 주어를 수식할 때는 도치가 없다는 것입니다: 'Only two people came.'(○)",
        },
        {
          heading: "So + 형용사 / Such + be",
          body:
            "'The demand was so great that the tickets sold out.'을 격식 있게 강조하려면 'So great was the demand that the tickets sold out.'처럼 so + 형용사를 문두에 두고 be동사와 주어를 도치합니다. 일반동사 문장에서는 'So quickly did she run that …'처럼 do를 씁니다. Such 도치는 'Such + be + 명사 주어 + that'의 형태로, 형용사 없이 명사의 정도를 강조합니다: 'Such was the demand that the tickets sold out.'(수요가 엄청나서) 이 such는 'so great'의 뜻을 담고 있어 뒤에 형용사를 넣지 않습니다. 두 구조 모두 소설, 역사 서술, 뉴스 기사에서 극적인 결과를 소개할 때 사용되며, 일상 대화에서는 거의 쓰지 않습니다.",
        },
        {
          heading: "자주 하는 실수와 선택 기준",
          body:
            "첫째, Only when 절 자체를 도치하는 실수: 'Only when did I see her …'(✗). 둘째, 주절의 도치를 빠뜨리는 실수: 'Only then I realised'(✗). 셋째, So 도치에서 that절을 빠뜨리거나 very를 쓰는 실수: 'Very great was the demand …'(✗). 언제 이런 도치를 쓸지 판단할 때는 글의 격식과 효과를 생각하세요. 보고서나 이메일에서는 'We only realised the problem after the launch.'처럼 일반 어순이 더 명료할 때가 많습니다. 반면 연설, 공식 성명, 이야기의 절정에서는 'Only after the launch did we realise the scale of the problem.'처럼 도치가 긴장감과 무게를 더해 줍니다. C1 수준에서는 이런 문체적 선택을 의식적으로 할 수 있어야 합니다.",
        },
      ],
      examples: [
        { en: "Only then did I realise my mistake.", ko: "그제야 나는 내 실수를 깨달았다.", note: "Only then" },
        { en: "Only when the lights went out did we notice the storm.", ko: "불이 꺼지고 나서야 우리는 폭풍을 알아차렸다.", note: "주절 도치" },
        { en: "Only by working together can we solve this.", ko: "함께 일해야만 이것을 해결할 수 있다.", note: "Only by" },
        { en: "So great was the demand that the tickets sold out in minutes.", ko: "수요가 너무 커서 표가 몇 분 만에 매진됐다.", note: "So + adj" },
        { en: "Such was his anger that he couldn't speak.", ko: "그는 너무 화가 나서 말을 할 수 없었다.", note: "Such + be" },
        { en: "Only two students passed the test.", ko: "단 두 명의 학생만 시험에 통과했다.", note: "주어 수식 → 도치 없음" },
      ],
      mistakes: [
        { wrong: "Only when did I arrive I understood.", right: "Only when I arrived did I understand.", why: "when절은 일반 어순, 주절을 도치." },
        { wrong: "Only then I realised the truth.", right: "Only then did I realise the truth.", why: "Only + 시간 표현 뒤 도치." },
        { wrong: "Such was the noise so we left.", right: "Such was the noise that we left.", why: "Such/So 도치는 that절과 짝." },
      ],
      comparison: {
        title: "일반 어순 vs only·so·such 도치",
        headers: ["일반 어순", "도치 (격식)"],
        rows: [
          { a: "I understood only then.", b: "Only then did I understand." },
          { a: "We can succeed only by working together.", b: "Only by working together can we succeed." },
          { a: "The noise was so loud that …", b: "So loud was the noise that …" },
          { a: "The demand was so great that …", b: "Such was the demand that …" },
        ],
        summary: "Only + 시간·조건·방법 → 주절 도치. So + adj / Such + be → be + 주어 도치 + that.",
      },
    },
  ],
  pron: [
    {
      id: "inversion-rhythm",
      level: "C1",
      title: "Rhythm of inverted sentences",
      titleKo: "도치문 리듬 (강한 부정어, 약한 조동사, 극적 쉼)",
      sounds: [
        { symbol: "/ˈnevə/", label: "문두 부정어 Never: 강하고 높게" },
        { symbol: "/həv aɪ/ → [hə vaɪ]", label: "도치된 have I: 약하게 연결" },
        { symbol: "/dɪd ʃi/ → [dɪʃi]", label: "did she: d 탈락하며 연결" },
        { symbol: "|", label: "부사구 뒤 극적 쉼" },
      ],
      mouth:
        "문두의 Never, Rarely, Only는 입을 충분히 벌리고 첫 음절을 길게 냅니다. 그 뒤 도치된 조동사와 대명사(have I, did we, was it)는 입을 거의 움직이지 않고 약형 /həv/, /dɪd/, /wəz/로 빠르게 넘깁니다. 마지막 핵심 단어에서 다시 입을 크게 벌려 또렷하게 발음합니다.",
      voicing:
        "도치문은 '강-약약-강'의 리듬을 가집니다. 첫 부정어에서 음높이를 높게 시작하고, 중간의 기능어는 낮고 빠르게, 핵심 단어에서 다시 강하게 말합니다. 연설에서는 첫 부사구 다음에 0.5초 정도 쉬어 청중의 기대를 높입니다.",
      koreanDifficulty:
        "한국어 화자는 도치된 조동사(have, did)를 강하게 발음하는 경향이 있는데, 그러면 질문처럼 들릴 수 있습니다. 'Never HAVE I seen'이 아니라 'NEVer have I SEEN'이 자연스럽습니다. 또 도치문 전체를 단조롭게 읽으면 격식의 효과가 사라지므로, 첫 단어와 마지막 핵심어에서 음높이 변화를 크게 해야 합니다.",
      stress:
        "부정어(NEVer, RAREly, SELdom, LITtle)와 핵심 내용어가 강세를 받습니다. Not only는 두 단어 모두 강세(NOT ONly)입니다. Only + 부사구에서는 Only와 부사구의 내용어(ONly THEN, ONly by WORKing)에 강세를 둡니다.",
      linking:
        "have_I → [해바이], did_I → [디다이], was_I → [워자이], did_she → [디쉬], can_we → [캔위]처럼 조동사와 대명사를 이어서 하나의 약한 덩어리로 말합니다.",
      intonation:
        "도치문은 의문문 어순이지만 평서문이므로 끝을 내립니다(Never have I seen such a crowd ↘). 문두 부사구 끝에서는 살짝 올리거나 평평하게 유지해 뒤가 이어질 것을 알립니다(Only after ten years ↗ | did we succeed ↘).",
      examples: [
        { word: "Never have I seen …", ipa: "/ˈnevə həv aɪ ˈsiːn/", ko: "~을 본 적이 없다" },
        { word: "Rarely do we …", ipa: "/ˈreəli də wi/", ko: "우리는 좀처럼 ~않는다" },
        { word: "Little did I know.", ipa: "/ˈlɪtl dɪd aɪ ˈnəʊ/", ko: "전혀 몰랐다." },
        { word: "Not only did she …", ipa: "/ˌnɒt ˈəʊnli dɪd ʃi/", ko: "그녀는 ~했을 뿐 아니라" },
        { word: "Only then did I …", ipa: "/ˈəʊnli ˈðen dɪd aɪ/", ko: "그제야 나는 ~" },
        { word: "Seldom has it …", ipa: "/ˈseldəm həz ɪt/", ko: "좀처럼 ~하지 않았다" },
        { word: "Under no circumstances", ipa: "/ˌʌndə ˈnəʊ ˈsɜːkəmstænsɪz/", ko: "어떤 경우에도 ~않다" },
        { word: "No sooner had we …", ipa: "/ˌnəʊ ˈsuːnə həd wi/", ko: "~하자마자" },
        { word: "So great was …", ipa: "/ˌsəʊ ˈɡreɪt wəz/", ko: "너무 커서" },
        { word: "unprecedented", ipa: "/ʌnˈpresɪdentɪd/", ko: "전례 없는" },
        { word: "extraordinary", ipa: "/ɪkˈstrɔːdnri/", ko: "놀라운" },
      ],
    },
  ],
  vocab: [
    {
      id: "seldom", word: "seldom", ko: "좀처럼 ~않는, 드물게", ipa: "/ˈseldəm/", pos: "adverb", level: "C1",
      examples: [
        { en: "We seldom see each other these days.", ko: "우리는 요즘 좀처럼 만나지 못한다." },
        { en: "Seldom has a film received such praise.", ko: "영화가 이런 찬사를 받은 일은 드물다." },
      ],
      synonyms: ["rarely", "hardly ever"], antonyms: ["often", "frequently"], collocations: ["seldom seen", "seldom if ever", "very seldom"],
      mistake: "문두에서는 도치: Seldom do we …",
      usage: "rarely보다 격식 있는 빈도 부사.", register: "격식",
    },
    {
      id: "scarcely", word: "scarcely", ko: "거의 ~않다; ~하자마자", ipa: "/ˈskeəsli/", pos: "adverb", level: "C1",
      examples: [
        { en: "I could scarcely believe my eyes.", ko: "나는 내 눈을 거의 믿을 수 없었다." },
        { en: "Scarcely had we arrived when the show began.", ko: "우리가 도착하자마자 공연이 시작됐다." },
      ],
      synonyms: ["hardly", "barely"], antonyms: ["fully"], collocations: ["scarcely believe", "scarcely any", "scarcely … when"],
      mistake: "이미 부정 의미 → not과 함께 쓰지 않음 (can't scarcely ✗).",
      usage: "hardly와 비슷하지만 더 격식 있음.", register: "격식",
    },
    {
      id: "nowhere", word: "nowhere", ko: "어디에도 ~않다", ipa: "/ˈnəʊweə/", pos: "adverb", level: "C1",
      examples: [
        { en: "There was nowhere to sit.", ko: "앉을 곳이 아무 데도 없었다." },
        { en: "Nowhere is the problem more obvious than in big cities.", ko: "그 문제가 대도시에서보다 더 분명한 곳은 없다." },
      ],
      synonyms: ["not anywhere"], antonyms: ["everywhere", "somewhere"], collocations: ["nowhere near", "nowhere else", "get nowhere", "out of nowhere"],
      mistake: "문두에서 도치: Nowhere is it …",
      usage: "장소의 부정. 비교와 함께 강조 표현으로 자주.",
    },
    {
      id: "on-no-account", word: "on no account", ko: "어떤 일이 있어도 ~않다", ipa: "/ɒn ˌnəʊ əˈkaʊnt/", pos: "phrase", level: "C1",
      examples: [
        { en: "On no account should you leave the children alone.", ko: "어떤 일이 있어도 아이들만 두면 안 된다." },
        { en: "Visitors must on no account feed the animals.", ko: "방문객은 절대로 동물에게 먹이를 주면 안 된다." },
      ],
      synonyms: ["under no circumstances", "never"], antonyms: [], collocations: ["on no account should", "on no account must"],
      mistake: "문두에서는 도치. account는 단수.",
      usage: "강한 금지나 경고. 규칙·안내문.", register: "격식",
    },
    {
      id: "by-no-means", word: "by no means", ko: "결코 ~아닌", ipa: "/baɪ ˌnəʊ ˈmiːnz/", pos: "phrase", level: "C1",
      examples: [
        { en: "The result is by no means certain.", ko: "결과는 결코 확실하지 않다." },
        { en: "It was by no means an easy decision.", ko: "그것은 결코 쉬운 결정이 아니었다." },
      ],
      synonyms: ["not at all", "in no way"], antonyms: ["by all means (물론이죠, 허락)"], collocations: ["by no means certain", "by no means easy", "by no means the only"],
      mistake: "by all means(물론, 얼마든지)와 반대 뜻. means는 항상 -s.",
      usage: "강한 부정, 격식 있는 글과 말.", register: "격식",
    },
    {
      id: "no-sooner", word: "no sooner … than", ko: "~하자마자 …했다", ipa: "/ˌnəʊ ˈsuːnə ðæn/", pos: "phrase", level: "C1",
      examples: [
        { en: "No sooner had I got home than it started to rain.", ko: "내가 집에 오자마자 비가 오기 시작했다." },
        { en: "I had no sooner sat down than the phone rang.", ko: "내가 앉자마자 전화가 울렸다." },
      ],
      synonyms: ["hardly … when", "as soon as"], antonyms: [], collocations: ["no sooner had … than", "no sooner said than done"],
      mistake: "than과 짝 (when ✗). 첫 절은 과거완료.",
      usage: "한 일이 끝나자마자 다른 일이 일어남을 강조.", register: "격식",
    },
    {
      id: "unprecedented", word: "unprecedented", ko: "전례 없는", ipa: "/ʌnˈpresɪdentɪd/", pos: "adjective", level: "C1",
      examples: [
        { en: "The country faced an unprecedented economic crisis.", ko: "그 나라는 전례 없는 경제 위기를 맞았다." },
        { en: "The decision was unprecedented in the club's history.", ko: "그 결정은 구단 역사상 전례가 없었다." },
      ],
      synonyms: ["unheard of", "unparalleled", "record-breaking"], antonyms: ["common", "routine"], collocations: ["unprecedented levels", "on an unprecedented scale", "an unprecedented step"],
      mistake: "강세 un-PRE-ce-dent-ed.",
      usage: "이전에 한 번도 없었던 일.",
    },
    {
      id: "phenomenon", word: "phenomenon", ko: "현상; 경이로운 사람·것", ipa: "/fəˈnɒmɪnən/", pos: "noun", level: "C1",
      examples: [
        { en: "Global warming is a well-documented phenomenon.", ko: "지구 온난화는 기록이 잘 된 현상이다." },
        { en: "The band became a global phenomenon.", ko: "그 밴드는 전 세계적인 돌풍이 되었다." },
      ],
      synonyms: ["occurrence", "sensation"], antonyms: [], collocations: ["a natural phenomenon", "a social phenomenon", "a global phenomenon"],
      mistake: "복수 phenomena. 형용사 phenomenal(경이적인).",
      usage: "관찰되는 사실이나 사건, 또는 큰 화제가 된 사람·것.",
    },
    {
      id: "once-in-a-lifetime", word: "once-in-a-lifetime", ko: "일생에 한 번뿐인", ipa: "/ˌwʌns ɪn ə ˈlaɪftaɪm/", pos: "adjective", level: "C1",
      examples: [
        { en: "It's a once-in-a-lifetime opportunity.", ko: "그건 일생일대의 기회다." },
        { en: "Watching the eclipse was a once-in-a-lifetime experience.", ko: "일식을 본 것은 평생 한 번뿐인 경험이었다." },
      ],
      synonyms: ["unique", "rare"], antonyms: ["everyday", "routine"], collocations: ["a once-in-a-lifetime chance", "a once-in-a-lifetime trip"],
      mistake: "명사 앞에서는 하이픈, 서술 용법에서는 It happens once in a lifetime.",
      usage: "매우 드물어 다시 오지 않을 기회·경험.",
    },
    {
      id: "extraordinary", word: "extraordinary", ko: "놀라운, 비범한", ipa: "/ɪkˈstrɔːdnri/", pos: "adjective", level: "C1",
      examples: [
        { en: "She has an extraordinary memory for faces.", ko: "그녀는 얼굴을 기억하는 놀라운 능력이 있다." },
        { en: "An extraordinary meeting was called to discuss the crisis.", ko: "위기를 논의하기 위해 임시 회의가 소집되었다." },
      ],
      synonyms: ["remarkable", "exceptional", "amazing"], antonyms: ["ordinary", "unremarkable"], collocations: ["extraordinary talent", "an extraordinary achievement", "an extraordinary general meeting (임시 총회)"],
      mistake: "발음 [익스트로-드너리], extra-ordinary로 끊어 읽지 않음.",
      usage: "매우 특별하거나 놀라운. 공식 용어로는 '임시의'.",
    },
    {
      id: "unparalleled", word: "unparalleled", ko: "비할 데 없는, 유례없는", ipa: "/ʌnˈpærəleld/", pos: "adjective", level: "C1",
      examples: [
        { en: "The hotel offers unparalleled views of the city.", ko: "그 호텔은 도시의 비할 데 없는 전망을 제공한다." },
        { en: "The period saw an unparalleled growth in trade.", ko: "그 시기에는 유례없는 무역 성장이 있었다." },
      ],
      synonyms: ["unmatched", "unequalled", "unrivalled"], antonyms: ["ordinary", "common"], collocations: ["unparalleled success", "unparalleled access", "unparalleled in history"],
      mistake: "철자 -lleled (l 두 개 후 l 하나).",
      usage: "어떤 것과도 비교할 수 없을 만큼 뛰어나거나 큰.", register: "격식",
    },
    {
      id: "landmark", word: "landmark", ko: "랜드마크; 획기적인 사건", ipa: "/ˈlændmɑːk/", pos: "noun / adjective", level: "C1",
      examples: [
        { en: "The court made a landmark ruling on privacy.", ko: "법원은 사생활에 관한 획기적인 판결을 내렸다." },
        { en: "Namsan Tower is one of Seoul's best-known landmarks.", ko: "남산타워는 서울에서 가장 잘 알려진 랜드마크 중 하나다." },
      ],
      synonyms: ["milestone", "turning point", "historic"], antonyms: [], collocations: ["a landmark decision", "a landmark case", "a landmark agreement", "a famous landmark"],
      mistake: "landscape(풍경)와 혼동 주의.",
      usage: "눈에 띄는 건물·장소, 또는 역사의 전환점이 되는 사건.",
    },
  ],
};
