import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u16";

const HANGUL =
  "An alphabet by design: the creation of Hangul\nMost writing systems evolved gradually over centuries, shaped by countless anonymous scribes. Hangul, the Korean alphabet, is a rare exception: it was deliberately designed. In 1443, King Sejong of the Joseon dynasty completed a new script, and in 1446 he promulgated it in a document called Hunminjeongeum, 'The Correct Sounds for the Instruction of the People'.\nBefore then, Koreans wrote using Chinese characters, which had to be learned one by one and were largely the preserve of a small educated elite. In his preface, Sejong explained that many ordinary people were unable to express themselves in writing, and that he had created twenty-eight letters so that everyone could learn them easily and use them in daily life.\nWhat makes Hangul remarkable to linguists is not merely its simplicity but its underlying logic. The basic consonant shapes were modelled on the speech organs used to produce them: ㄱ, for example, represents the back of the tongue touching the soft palate, and ㅁ represents the closed lips. Additional strokes mark related sounds, so letters that sound alike also look alike. The vowels were built from symbols representing heaven, earth and humanity.\nThe new script was not universally welcomed. Some scholars at court objected, arguing that abandoning Chinese characters would cut Korea off from classical learning. For centuries afterwards, Chinese characters remained the language of official records, and it was not until the late nineteenth and twentieth centuries that Hangul became the primary script of Korean public life.\nToday, the explanatory edition of Hunminjeongeum is listed in UNESCO's Memory of the World Register, and Koreans celebrate Hangul Day every year on 9 October. Few inventions, arguably, have done more to bring literacy to an entire nation.";

export const c2u16: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Advanced vocabulary review", titleKo: "고급 어휘 총정리",
      objective: "C2 수준의 글과 토론에서 자주 쓰이는 평가 어휘(nuanced, cogent, salient, tenuous, ubiquitous, meticulous)를 정확한 연어와 함께 사용합니다.",
      vocabIds: ["nuanced", "cogent", "salient", "tenuous", "ubiquitous", "meticulous"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:tenuous"], prompt: "'The link between the two events is tenuous.' The link is…",
          options: [
            { text: "very weak and unconvincing", why: "정답." },
            { text: "very strong", why: "tenuous는 실처럼 '가느다란'에서 온 말이라 강하다는 뜻과 반대입니다." },
            { text: "secret", why: "비밀이라는 뜻이 아닙니다. 실처럼 가늘어서 설득력이 약한 연결을 말합니다." },
          ],
          answer: 0,
          feedback: fb("tenuous = 빈약한.", "a tenuous link / connection", "argument, evidence와도 결합.", "tenuous", "빈약한"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:ubiquitous"], sentence: "Smartphones have become ___; you see them absolutely everywhere.",
          answers: ["ubiquitous"], traps: { unique: "unique는 유일한; 어디에나 있는 = ubiquitous.", universal: "universal은 보편적인(모두에게 해당)." },
          feedback: fb("ubiquitous = 어디에나 있는.", "Smartphones have become ubiquitous.", "/juːˈbɪkwɪtəs/.", "ubiquitous", "어디에나 있는"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:cogent"], prompt: "A 'cogent argument' is one that is…",
          options: [
            { text: "clear, logical and convincing", why: "정답." },
            { text: "long and complicated", why: "길이나 복잡함과 관계없습니다. cogent는 논리가 분명해 설득력이 있다는 말입니다." },
            { text: "emotional", why: "감정이 아니라 논리로 설득하는 주장입니다. cogent는 '논리가 탄탄한'입니다." },
          ],
          answer: 0,
          feedback: fb("cogent = 설득력 있는.", "She made a cogent case for reform.", "격식 어휘.", "cogent", "설득력 있는"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:meticulous"], sentence: "She is meticulous on details in her research.",
          answers: ["She is meticulous about details in her research", "She is meticulous about detail in her research", "She pays meticulous attention to detail in her research"],
          feedback: fb("meticulous about + 명사 (on ✗).", "She pays meticulous attention to detail.", "meticulous attention to detail = 대표 연어.", "meticulous", "꼼꼼한"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:salient"], sentence: "Let me summarise the most ___ points of the report.",
          answers: ["salient"], traps: { silent: "silent는 조용한; 두드러진 = salient.", saliant: "철자 salient." },
          feedback: fb("salient = 핵심적인, 두드러진.", "the salient points", "point, feature와 결합.", "salient", "두드러진"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:nuanced"], ko: "그 문제에는 더 미묘한 접근이 필요하다.",
          words: ["The", "issue", "requires", "a", "more", "nuanced", "approach"], answers: ["The issue requires a more nuanced approach"],
          feedback: fb("nuanced = 미묘한 차이를 고려한.", "a more nuanced approach", "simplistic과 대조.", "nuanced", "미묘한 차이를 살린"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:cogent", "vocab:tenuous"], source: "그의 주장은 설득력 있게 들렸지만, 근거는 빈약했다.",
          answers: ["His argument sounded cogent, but the evidence was tenuous", "His argument seemed cogent, but the evidence was tenuous", "His argument sounded cogent, but his evidence was tenuous", "Although his argument sounded cogent, the evidence was tenuous", "His argument sounded convincing, but the evidence was tenuous"],
          feedback: fb("대조 평가 어휘.", "His argument sounded cogent, but the evidence was tenuous.", "평가어 짝.", "evidence", "근거"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Grammar for effect", titleKo: "효과를 위한 문법",
      objective: "부정어 도치(Never have I …), 분열문(What really matters is …), 전치(This I cannot accept), 강조 do(I do understand)를 목적에 맞게 골라 글과 말에 힘과 초점을 더합니다.",
      grammarTopicId: "grammar-for-effect",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:grammar-for-effect"], prompt: "Which version is most emphatic and formal?",
          options: [
            { text: "Never have I seen such a cogent argument.", why: "정답. 부정어 도치." },
            { text: "I have never seen such a cogent argument.", why: "맞지만 평범한 어순입니다." },
            { text: "Never I have seen such a cogent argument.", why: "Never가 앞에 오면 have가 주어 앞으로 나와야 합니다: Never have I seen." },
          ],
          answer: 0,
          feedback: fb("부정어 + 조동사 + 주어.", "Never have I seen …", "격식·강조.", "never have I", "결코 ~한 적이 없다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:grammar-for-effect"], sentence: "I ___ understand your concerns, but we have no choice. (강조)",
          answers: ["do"], traps: { am: "강조 do + 동사원형.", really: "really도 강조하지만 문법적 강조는 do." },
          feedback: fb("강조 do: 상대의 의심에 답할 때.", "I DO understand your concerns.", "do에 강세.", "emphatic do", "강조의 do"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:grammar-for-effect"], sentence: "Not only the plan was expensive, but it was also impractical.",
          answers: ["Not only was the plan expensive, but it was also impractical", "Not only was the plan expensive but it was also impractical"],
          feedback: fb("Not only + 도치.", "Not only was the plan expensive, but it was also impractical.", "was the plan.", "not only … but also", "~뿐만 아니라"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:grammar-for-effect"], instruction: "Rewrite as a wh-cleft to focus on 'consistency'.", source: "Consistency really matters.",
          answers: ["What really matters is consistency", "What matters is consistency", "What really matters is consistency."],
          feedback: fb("What + 절 + is + 초점.", "What really matters is consistency.", "끝 초점(end focus).", "what really matters", "정말 중요한 것은"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:grammar-for-effect"], prompt: "Why might a speaker say 'This I cannot accept'?",
          options: [
            { text: "Fronting 'this' links it to what was just said and adds emphasis", why: "정답. 전치 = 연결 + 강조." },
            { text: "It is the normal word order", why: "일반 어순은 I cannot accept this." },
            { text: "It is a grammar mistake", why: "의도적인 전치로 문법적입니다." },
          ],
          answer: 0,
          feedback: fb("전치(fronting).", "This I cannot accept.", "격식 말하기·글.", "fronting", "전치"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:grammar-for-effect"], ko: "그제야 나는 그 결정의 무게를 깨달았다.",
          words: ["Only", "then", "did", "I", "realise", "the", "weight", "of", "the", "decision"], answers: ["Only then did I realise the weight of the decision"],
          feedback: fb("Only + 시간 + 도치.", "Only then did I realise …", "did + 동사원형.", "only then", "그제야"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:grammar-for-effect"], source: "그 실험을 실패로 만든 것은 바로 시간 부족이었다.",
          answers: ["It was the lack of time that made the experiment fail", "It was a lack of time that caused the experiment to fail", "What made the experiment fail was the lack of time", "It was the lack of time that caused the experiment to fail", "What caused the experiment to fail was a lack of time"],
          feedback: fb("it-cleft / wh-cleft.", "It was the lack of time that made the experiment fail.", "바로 ~ = It was … that.", "lack of time", "시간 부족"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: natural delivery", titleKo: "발음: 자연스러운 전달",
      objective: "지금까지 배운 강세, 연음, 약형, 억양, 멈춤을 통합해 긴 문장과 짧은 연설을 자연스럽고 설득력 있게 전달합니다.",
      pronunciationId: "c2-natural-delivery",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:c2-natural-delivery"], prompt: "In 'What really matters is consistency', where does the strongest stress fall?",
          options: [
            { text: "conSIStency", why: "정답. 분열문의 초점은 끝에." },
            { text: "what", why: "여기의 what은 '~하는 것'이라는 이음말이라 약합니다. 새 정보인 consistency가 가장 강합니다." },
            { text: "is", why: "is는 문법만 담당하는 말이라 약합니다. 새 정보인 consistency가 가장 강합니다." },
          ],
          answer: 0,
          feedback: fb("끝 초점.", "what REALly MATters ‖ is conSIStency ↘", "초점 앞에서 짧게 멈춤.", "end focus", "끝 초점"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:c2-natural-delivery", "speaking"],
          target: "Never have I seen such a cogent argument, and yet I'm still not entirely convinced.",
          feedback: fb("도치 강조 + 대조 + 헤지.", "NEVer have I SEEN such a COgent ARgument ↗ | and YET I'm STILL not enTIREly conVINCED ↘", "and yet 앞에서 멈춤.", "and yet", "그런데도"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:c2-natural-delivery", "listening"],
          audio: "I do understand your concerns.",
          options: ["The speaker is emphasising that they really understand.", "The speaker is asking a question.", "The speaker does not understand."], answers: ["The speaker is emphasising that they really understand."],
          feedback: fb("강조 do에 강세.", "i DO underSTAND your conCERNS", "반박에 대한 응답.", "emphatic do", "강조 do"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:c2-natural-delivery"], prompt: "In fast natural speech, how is 'want to go' usually pronounced?",
          options: [
            { text: "/ˈwɒnə ɡəʊ/ (wanna go)", why: "정답. 구어 축약." },
            { text: "/wɒnt tuː ɡəʊ/ with every sound fully pronounced", why: "또박또박 읽는 형태입니다." },
            { text: "/wɒnt ɡəʊ/", why: "to가 사라지지 않습니다." },
          ],
          answer: 0,
          feedback: fb("구어 축약 이해 (글에서는 want to).", "I WANna GO", "듣기용 지식.", "wanna", "want to의 구어형"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:c2-natural-delivery", "speaking"],
          target: "Taken together, the evidence is promising, but, crucially, it is not yet conclusive.",
          feedback: fb("삽입어 crucially 앞뒤 멈춤.", "TAKen toGETHer ‖ the EVidence is PROMising ↗ | but ‖ CRUcially ‖ it is NOT yet conCLUsive ↘", "삽입어로 긴장감.", "crucially", "결정적으로"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:c2-natural-delivery", "listening"],
          audio: "What I'm trying to say is that it isn't as simple as it looks.",
          answers: ["What I'm trying to say is that it isn't as simple as it looks.", "What I'm trying to say is that it isn't as simple as it looks", "What I'm trying to say is it isn't as simple as it looks."],
          feedback: fb("연음 + 약형.", "what i'm TRYing to SAY ‖ is that it ISn't as SIMple as it LOOKS", "as_it /əzɪt/.", "as simple as it looks", "보기만큼 단순한"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Extended discussion", titleKo: "말하기: 확장 토론",
      objective: "복잡한 주제에 대해 의견을 제시하고, 반론을 인정하며, 구체적 예와 근거를 들고, 신중하게 결론 짓는 확장된 발화를 합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:nuanced"],
          target: "It's a more nuanced issue than it first appears, so let me take it step by step.",
          feedback: fb("복잡성 인정 + 구조 예고.", "it's a MORE NUanced ISsue | than it FIRST apPEARS", "step by step = 차근차근.", "step by step", "차근차근"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Examiner: Some people say that technology makes us lonelier. What's your view?", promptKo: "의견 + 이유 + 예시를 포함해 답하세요.",
          requirements: [
            { pattern: "\\b(i think|i'd argue|in my view|i believe|personally|to my mind)\\b", label: "의견" },
            { pattern: "\\b(for example|for instance|take|such as)\\b", label: "예시" },
          ],
          feedback: fb("의견 + 예시.", "I'd argue it depends on how we use it. Take video calls, for example: they've kept families together.", "Take X, for example.", "I'd argue", "제 생각에는"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Examiner: But isn't it true that people spend hours on their phones instead of talking face to face?", promptKo: "반론을 인정하고 자신의 입장을 유지하세요.",
          requirements: [
            { pattern: "\\b(that's true|granted|admittedly|fair point|i accept|i take your point|to some extent)\\b", label: "반론 인정" },
            { pattern: "\\b(but|however|that said|even so|nevertheless)\\b", label: "입장 유지" },
          ],
          feedback: fb("양보 + 반박.", "Granted, some people do. That said, the problem is the habit, not the technology itself.", "Granted, … That said, …", "that said", "그렇긴 하지만"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:salient"],
          target: "Examiner: Could you sum up your position?", promptKo: "핵심을 요약해 결론을 내리세요.",
          requirements: [
            { pattern: "\\b(in short|to sum up|ultimately|on balance|all in all|in the end)\\b", label: "요약 표현" },
          ],
          feedback: fb("요약 결론.", "On balance, technology isn't the cause of loneliness; how we use it is.", "On balance = 모든 걸 고려하면.", "on balance", "모든 것을 고려할 때"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "What makes a C2-level extended answer stand out?",
          options: [
            { text: "A clear position, concessions, specific examples and a balanced conclusion", why: "정답." },
            { text: "Using as many rare words as possible", why: "어휘보다 구조와 정확성이 중요합니다." },
            { text: "Speaking as fast as possible", why: "속도보다 명료함이 중요합니다." },
          ],
          answer: 0,
          feedback: fb("구조 + 균형 + 근거.", "Position → concession → example → conclusion", "어휘는 도구일 뿐.", "balanced", "균형 잡힌"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Precision vocabulary", titleKo: "정밀한 어휘",
      objective: "비슷한 뜻의 단어 중 가장 정확한 것을 고르는 능력을 기르기 위해 pervasive, scrutinise, ambivalent, pragmatic, exacerbate, intractable을 익힙니다.",
      vocabIds: ["pervasive", "scrutinise", "ambivalent", "pragmatic", "exacerbate", "intractable"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:ambivalent"], prompt: "'I'm ambivalent about moving abroad.' The speaker…",
          options: [
            { text: "has mixed feelings, both positive and negative", why: "정답." },
            { text: "doesn't care at all", why: "그것은 indifferent입니다." },
            { text: "is very excited", why: "ambi-는 '양쪽'입니다. 신나기만 한 것이 아니라 좋은 마음과 싫은 마음이 함께 있습니다." },
          ],
          answer: 0,
          feedback: fb("ambivalent ≠ indifferent.", "I'm ambivalent about moving abroad.", "양가감정.", "ambivalent", "상반된 감정을 가진"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:exacerbate"], sentence: "Cutting the budget will only ___ the problem; it will make it even worse.",
          answers: ["exacerbate"], traps: { solve: "문맥상 더 악화시키다.", exaggerate: "exaggerate는 과장하다." },
          feedback: fb("exacerbate = 악화시키다.", "will only exacerbate the problem", "exaggerate와 혼동 주의.", "exacerbate", "악화시키다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:pragmatic"], prompt: "A 'pragmatic' solution is one that is…",
          options: [
            { text: "practical and realistic rather than ideal", why: "정답." },
            { text: "based on theory alone", why: "이론만 따르는 것과 반대입니다. pragmatic은 실제로 통하는 방법을 고른다는 뜻입니다." },
            { text: "very expensive", why: "가격과 관계없습니다. pragmatic은 '실용적인, 현실적인'입니다." },
          ],
          answer: 0,
          feedback: fb("pragmatic ↔ idealistic.", "a pragmatic solution", "실용적인.", "pragmatic", "실용적인"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:scrutinise"], sentence: "The committee will scrutinise on the proposal carefully.",
          answers: ["The committee will scrutinise the proposal carefully", "The committee will scrutinize the proposal carefully"],
          feedback: fb("scrutinise + 목적어 (전치사 없음).", "The committee will scrutinise the proposal.", "명사 scrutiny.", "scrutinise", "면밀히 조사하다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:intractable"], sentence: "Decades of negotiations have failed to solve this seemingly ___ conflict.",
          answers: ["intractable"], traps: { impossible: "conflict와 결합하는 정밀어는 intractable.", untouchable: "의미가 다릅니다." },
          feedback: fb("intractable = 다루기 힘든, 고질적인.", "an intractable conflict / problem", "격식 어휘.", "intractable", "고질적인"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:pervasive"], ko: "광고의 영향은 현대 생활 전반에 퍼져 있다.",
          words: ["The", "influence", "of", "advertising", "is", "pervasive", "in", "modern", "life"], answers: ["The influence of advertising is pervasive in modern life"],
          feedback: fb("pervasive = 만연한 (주로 부정적·중립).", "The influence of advertising is pervasive.", "ubiquitous는 물리적 존재.", "pervasive", "만연한"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:pragmatic", "vocab:exacerbate"], source: "실용적인 접근이 필요하다. 그렇지 않으면 상황을 악화시킬 뿐이다.",
          answers: ["We need a pragmatic approach; otherwise, we will only exacerbate the situation", "A pragmatic approach is needed; otherwise, we will only exacerbate the situation", "We need a pragmatic approach, or we will only exacerbate the situation", "A pragmatic approach is needed, otherwise we'll only exacerbate the situation", "We need a pragmatic approach; otherwise we'll only make the situation worse"],
          feedback: fb("정밀 어휘 결합.", "We need a pragmatic approach; otherwise, we will only exacerbate the situation.", "otherwise = 그렇지 않으면.", "otherwise", "그렇지 않으면"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Error spotting at C2", titleKo: "C2 수준 오류 찾기",
      objective: "고급 학습자에게 남아 있는 미세한 오류(수 일치, 관사, 전치사 연어, 현수 분사, 불가산명사, 평행 구조)를 찾아 고쳐 글의 정확성을 완성합니다.",
      grammarTopicId: "c2-error-spotting",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:c2-error-spotting"], prompt: "Which sentence contains NO error?",
          options: [
            { text: "The number of applicants has risen sharply.", why: "정답. the number of + 단수 동사." },
            { text: "The number of applicants have risen sharply.", why: "the number는 단수 주어입니다." },
            { text: "A number of applicants has complained.", why: "a number of는 복수 동사입니다." },
          ],
          answer: 0,
          feedback: fb("the number of + 단수 / a number of + 복수.", "The number of applicants has risen.", "수 일치 함정.", "the number of", "~의 수"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:c2-error-spotting"], sentence: "The research ___ that the effect is small. (research = 불가산)",
          answers: ["suggests", "shows", "indicates"], traps: { suggest: "research는 단수 취급 → suggests.", researches: "research는 불가산." },
          feedback: fb("불가산 = 단수 동사.", "The research suggests …", "information, advice, evidence도 동일.", "uncountable", "불가산"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:c2-error-spotting"], sentence: "Walking into the room, the smell of smoke was overwhelming.",
          answers: ["Walking into the room, I found the smell of smoke overwhelming", "When I walked into the room, the smell of smoke was overwhelming", "As I walked into the room, the smell of smoke was overwhelming", "Walking into the room, I noticed the smell of smoke was overwhelming"],
          feedback: fb("현수 분사: 분사의 주어 = 주절 주어.", "Walking into the room, I found the smell overwhelming.", "smell이 걸어 들어간 것이 아님.", "dangling participle", "현수 분사"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:c2-error-spotting"], instruction: "Correct the faulty parallelism.", source: "The course teaches students to write clearly, speaking confidently and how to think critically.",
          answers: ["The course teaches students to write clearly, speak confidently and think critically", "The course teaches students to write clearly, to speak confidently and to think critically", "The course teaches students to write clearly, speak confidently, and think critically"],
          feedback: fb("평행 구조: 같은 형태로.", "to write clearly, speak confidently and think critically", "to + 원형 × 3.", "parallelism", "평행 구조"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:c2-error-spotting"], prompt: "Which sentence uses the correct preposition?",
          options: [
            { text: "The decision was based on careful analysis.", why: "정답. based on." },
            { text: "The decision was based in careful analysis.", why: "based in은 장소(본사 위치)에 씁니다." },
            { text: "The decision was based at careful analysis.", why: "'~에 근거하다'는 base를 on과 함께 씁니다: based on." },
          ],
          answer: 0,
          feedback: fb("전치사 연어.", "based on evidence / analysis", "based in London (장소).", "based on", "~에 근거한"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:c2-error-spotting"], ko: "그 정보는 정확했지만 그 조언은 쓸모가 없었다.",
          words: ["The", "information", "was", "accurate,", "but", "the", "advice", "was", "useless"], answers: ["The information was accurate, but the advice was useless"],
          feedback: fb("불가산명사 두 개 → was.", "The information was accurate, but the advice was useless.", "informations, advices ✗.", "advice", "조언"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:c2-error-spotting"], source: "많은 지원자들이 불만을 제기했다.",
          answers: ["A number of applicants have complained", "A number of applicants complained", "Many applicants have complained", "Many applicants complained", "A large number of applicants have complained"],
          feedback: fb("a number of + 복수.", "A number of applicants have complained.", "the number of와 대조.", "a number of", "많은"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an alphabet by design", titleKo: "읽기: 설계된 문자, 한글",
      objective: "한글 창제의 역사와 원리, 당시의 반대, 오늘날의 평가에 관한 C2 수준의 글을 읽고 세부 정보, 논리 구조, 필자의 태도를 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: HANGUL, question: "According to the text, what makes Hangul 'a rare exception'?",
          options: [
            { text: "It was deliberately designed rather than evolving gradually", why: "정답." },
            { text: "It is the oldest alphabet in the world", why: "가장 오래되었다는 말은 없습니다. 콜론 뒤의 it was deliberately designed가 답입니다." },
            { text: "It uses Chinese characters", why: "한자는 한글이 생기기 전에 쓰던 글자입니다. 콜론 뒤의 it was deliberately designed가 답입니다." },
          ],
          answer: 0,
          feedback: fb("대조 구조 파악.", "Most writing systems evolved gradually … Hangul … was deliberately designed.", "rare exception = 드문 예외.", "deliberately", "의도적으로"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: HANGUL, question: "Why did Sejong create the new script, according to his preface?",
          options: [
            { text: "So that ordinary people could learn to write easily", why: "정답." },
            { text: "To replace the Korean language", why: "언어가 아니라 문자입니다." },
            { text: "To impress foreign scholars", why: "외국 학자는 나오지 않습니다. so that everyone could learn them easily가 목적입니다." },
          ],
          answer: 0,
          feedback: fb("목적 파악.", "so that everyone could learn them easily", "so that = ~하도록.", "so that", "~하도록"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: HANGUL, question: "What were the basic consonant shapes modelled on?",
          options: [
            { text: "The speech organs used to produce the sounds", why: "정답. 발음 기관 상형." },
            { text: "Chinese characters", why: "한자를 본뜬 것이 아닙니다. modelled on 뒤의 the speech organs가 답입니다." },
            { text: "Heaven, earth and humanity", why: "그것은 모음의 원리입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보 구별 (자음 vs 모음).", "modelled on the speech organs", "be modelled on = 본뜨다.", "modelled on", "~을 본뜬"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:salient"], passage: HANGUL, question: "Why did some scholars object to the new script?",
          options: [
            { text: "They feared it would cut Korea off from classical learning", why: "정답." },
            { text: "They thought it was too difficult", why: "오히려 배우기 쉬운 글자였습니다. arguing that 뒤의 cut Korea off from classical learning이 이유입니다." },
            { text: "They wanted a different king", why: "왕을 바꾸려 했다는 말은 없습니다. arguing that 뒤가 이유입니다." },
          ],
          answer: 0,
          feedback: fb("반대 이유.", "abandoning Chinese characters would cut Korea off from classical learning", "cut off from = 단절시키다.", "cut off", "단절하다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:grammar-for-effect"], passage: HANGUL, question: "'It was not until the late nineteenth and twentieth centuries that Hangul became the primary script…' What does this structure emphasise?",
          options: [
            { text: "How late Hangul became the main script", why: "정답. not until 분열문 = 늦음을 강조." },
            { text: "That Hangul was immediately popular", why: "바로 널리 쓰였다는 말과 반대입니다. not until은 '그때가 되어서야'라며 늦었음을 강조합니다." },
            { text: "That Hangul was abandoned", why: "버려진 것이 아니라 주요 문자가 되었습니다. not until은 그 시기가 늦었음을 강조합니다." },
          ],
          answer: 0,
          feedback: fb("It was not until X that … = X가 되어서야.", "It was not until … that Hangul became …", "효과를 위한 문법.", "not until", "~이 되어서야"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: HANGUL, question: "How would you describe the writer's final judgement?",
          options: [
            { text: "Admiring, but carefully hedged ('arguably')", why: "정답." },
            { text: "Strongly critical", why: "비판이 아니라 Few inventions … have done more라고 높이 칭찬합니다. arguably로 단정만 피했습니다." },
            { text: "Completely neutral, with no opinion", why: "Few inventions … have done more라는 칭찬이 있으니 의견이 드러납니다." },
          ],
          answer: 0,
          feedback: fb("헤지된 찬사.", "Few inventions, arguably, have done more …", "Few + 복수 = 거의 없다.", "arguably", "아마도 틀림없이"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Advanced listening", titleKo: "고급 듣기",
      objective: "연습용 가상 토론과 강연에서 함축된 의미, 화자의 태도, 반어, 헤지, 강조 구조를 종합적으로 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:ambivalent"],
          audio: "(practice chat) A: So, are you taking the job in Singapore? B: Well, the salary's fantastic, but I'd be leaving everyone I know. I honestly can't decide.",
          options: ["B is ambivalent about the job.", "B has already accepted.", "B is not interested at all."], answers: ["B is ambivalent about the job."],
          feedback: fb("양가감정 추론.", "the SALary's FANtastic | BUT …", "but 뒤가 갈등.", "ambivalent", "양가적인"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:grammar-for-effect"],
          audio: "Rarely has a single decision had such far-reaching consequences.",
          answers: ["Rarely has a single decision had such far-reaching consequences.", "Rarely has a single decision had such far-reaching consequences"],
          feedback: fb("부정어 도치.", "RAREly has a SINGle deCIsion had SUCH far-REACHing CONsequences", "far-reaching = 광범위한.", "far-reaching", "광범위한"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "(practice chat) A: How was the presentation? B: Oh, brilliant. The projector broke, I forgot my notes, and the CEO fell asleep.",
          options: ["B is being sarcastic; it went badly.", "The presentation was a great success.", "The CEO enjoyed it."], answers: ["B is being sarcastic; it went badly."],
          feedback: fb("반어: 말과 내용의 불일치.", "OH | BRILLiant ↘ (flat)", "평평한 억양 = 반어.", "sarcastic", "빈정대는"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:exacerbate"],
          audio: "Ignoring the issue will only exacerbate it.",
          answers: ["Ignoring the issue will only exacerbate it.", "Ignoring the issue will only exacerbate it"],
          feedback: fb("exacerbate /ɪɡˈzæsəbeɪt/.", "igNORing the ISsue will ONly exACerbate it", "only에 강세.", "exacerbate", "악화시키다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:pragmatic"],
          audio: "(practice talk) In an ideal world, every school would have small classes. We don't live in an ideal world, so the pragmatic question is how to make the best use of the teachers we have.",
          options: ["The speaker focuses on realistic solutions rather than ideals.", "The speaker thinks every school has small classes.", "The speaker wants to hire no more teachers."], answers: ["The speaker focuses on realistic solutions rather than ideals."],
          feedback: fb("이상 vs 현실 대조.", "in an iDEAL WORLD ↗ | we DON'T live in an ideal world ↘", "pragmatic = 현실적.", "in an ideal world", "이상적으로는"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:nuanced"],
          target: "Friend: Is social media good or bad for society?", promptKo: "단순한 답을 피하고 미묘한 입장을 표현하세요.",
          requirements: [
            { pattern: "\\b(it depends|both|on the one hand|it's not (that )?simple|nuanced|neither)\\b", label: "미묘한 입장" },
          ],
          feedback: fb("이분법 피하기.", "It's not that simple. On the one hand, it connects people; on the other, it can spread misinformation.", "on the one hand / on the other.", "it's not that simple", "그렇게 단순하지 않다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a C2 essay", titleKo: "쓰기: C2 에세이",
      objective: "논쟁적 주제에 대해 명확한 입장, 반론 인정, 구체적 근거, 효과를 위한 문법(도치·분열문), 정밀한 어휘를 갖춘 C2 수준의 에세이를 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which thesis statement is strongest for a C2 essay on 'Can apps replace language teachers?'",
          options: [
            { text: "While apps are invaluable for practice, they cannot yet replace the feedback and motivation a skilled teacher provides.", why: "정답. 양보 + 명확한 입장 + 근거 예고." },
            { text: "Apps are good and teachers are good.", why: "둘 다 좋다고만 해서 질문에 답하지 않았습니다. While …, they cannot처럼 입장을 정하세요." },
            { text: "This essay will talk about apps.", why: "주제 소개일 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("양보 + 주장 + 이유.", "While apps are invaluable …, they cannot yet replace …", "nuanced thesis.", "invaluable", "매우 귀중한"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:grammar-for-effect"], instruction: "Rewrite for emphasis using negative inversion with 'Rarely'.", source: "An app rarely notices when a learner is losing motivation.",
          answers: ["Rarely does an app notice when a learner is losing motivation", "Rarely does an app notice when a learner is losing motivation."],
          feedback: fb("Rarely + does + 주어 + 원형.", "Rarely does an app notice …", "notices → notice.", "rarely does", "좀처럼 ~하지 않다"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:grammar-for-effect", "vocab:nuanced"],
          prompt: "Write a C2 discursive essay (160–210 words): 'Language-learning apps will soon make teachers unnecessary.' To what extent do you agree?",
          promptKo: "'언어 학습 앱이 곧 교사를 불필요하게 만들 것이다'에 대해 얼마나 동의하는지 160~210단어 에세이로 쓰세요. 양보 표현(admittedly / granted / while it is true) 1회 이상, 강조 구조(부정어 도치 never / rarely / not only / seldom, 또는 what … is) 1회 이상, 결론 표현(on balance / ultimately / in the final analysis) 1회 이상을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(admittedly|granted|while it is true|it must be acknowledged)\\b", label: "양보" },
            { pattern: "\\b(never (have|has|had|did|does|do|was|were)|rarely (have|has|had|did|does|do|is|was)|not only (is|was|are|were|do|does|did|can|have|has)|seldom (have|has|had|did|does|do)|what [a-z' ]+ is)\\b", label: "강조 구조" },
            { pattern: "\\b(on balance|ultimately|in the final analysis)\\b", label: "결론" },
          ],
          sample: "Will apps make language teachers unnecessary?\nLanguage-learning apps have become ubiquitous, and it is tempting to conclude that the human teacher is on the way out. This view, however, is more simplistic than the evidence suggests.\nAdmittedly, apps offer advantages that no teacher can match. They are available at any hour, they never lose patience, and they can adapt exercises to each learner's mistakes. For vocabulary and basic grammar, they are undeniably efficient.\nYet language is not merely a set of rules to be memorised; it is a means of negotiating meaning with other people. Rarely does an app notice when a learner is losing motivation, and seldom can it explain why a technically correct sentence sounds rude in a particular context. What learners need at advanced levels is precisely this kind of nuanced, personal feedback.\nMoreover, the most successful learners tend to combine tools. Not only do they practise with apps, but they also seek out conversation, correction and encouragement from real people.\nOn balance, apps are best seen as powerful assistants rather than replacements. Ultimately, the question is not whether technology will replace teachers, but how teachers can use it to teach better.",
          feedback: fb("현상 → 양보 → 반박(도치·분열문) → 추가 근거 → 균형 결론.", "Ultimately, the question is not whether …, but how …", "not whether A but how B = 질문 재정의.", "on balance", "종합적으로 보면"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Mixed structures review", titleKo: "복합 구조 총정리",
      objective: "혼합 조건문, 가정법(wish, if only, it's time), 분사구문, 가정법 현재(insist that he be), 도치 조건문(Had I known …)을 한 문장 안에서 정확하게 조합해 사용합니다.",
      grammarTopicId: "mixed-structures-review",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:mixed-structures-review"], prompt: "Which is a correct mixed conditional (past cause, present result)?",
          options: [
            { text: "If I had studied medicine, I would be a doctor now.", why: "정답. had + p.p. / would + 원형 + now." },
            { text: "If I studied medicine, I would have been a doctor now.", why: "시제 조합이 뒤바뀌었습니다." },
            { text: "If I had studied medicine, I will be a doctor now.", why: "will은 가정이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("과거 조건 → 현재 결과.", "If I had studied medicine, I would be a doctor now.", "now가 단서.", "mixed conditional", "혼합 조건문"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:mixed-structures-review"], sentence: "___ I known about the traffic, I would have left earlier.",
          answers: ["Had"], traps: { If: "If 뒤에는 I had known; 도치형은 Had I known.", Have: "과거완료 도치 Had." },
          feedback: fb("도치 조건문.", "Had I known, I would have left earlier.", "If 생략 + 도치.", "had I known", "알았더라면"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:mixed-structures-review"], sentence: "The committee insisted that he resigns immediately.",
          answers: ["The committee insisted that he resign immediately", "The committee insisted that he should resign immediately"],
          feedback: fb("가정법 현재: insist that + 원형.", "insisted that he resign", "영국은 should resign도 흔함.", "insist that", "~해야 한다고 주장하다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:mixed-structures-review"], instruction: "Combine using a perfect participle clause (Having …).", source: "She finished the report. Then she sent it to her manager.",
          answers: ["Having finished the report, she sent it to her manager", "Having finished the report she sent it to her manager"],
          feedback: fb("Having + p.p. = 먼저 일어난 일.", "Having finished the report, she sent it to her manager.", "주어 일치 확인.", "having finished", "끝낸 후"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:mixed-structures-review"], prompt: "Choose the correct sentence.",
          options: [
            { text: "If only I hadn't said that; she wouldn't be upset now.", why: "정답. if only + 과거완료 / 현재 결과." },
            { text: "If only I didn't say that yesterday.", why: "과거 후회는 hadn't said." },
            { text: "I wish I would have said nothing.", why: "wish + 과거완료가 표준입니다 (I wish I had said nothing)." },
          ],
          answer: 0,
          feedback: fb("과거 후회 = 과거완료.", "If only I hadn't said that.", "wish I had + p.p.", "if only", "~했더라면 좋았을 텐데"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:mixed-structures-review"], ko: "이제 우리가 결정을 내려야 할 때다.",
          words: ["It's", "high", "time", "we", "made", "a", "decision"], answers: ["It's high time we made a decision"],
          feedback: fb("It's high time + 과거형.", "It's high time we made a decision.", "가정법 과거.", "it's high time", "~할 때가 됐다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:mixed-structures-review"], source: "그 기회를 잡았더라면, 나는 지금 해외에 살고 있을 텐데.",
          answers: ["If I had taken that opportunity, I would be living abroad now", "Had I taken that opportunity, I would be living abroad now", "If I had taken the opportunity, I would be living abroad now", "If I'd taken that opportunity, I'd be living abroad now", "Had I taken the opportunity, I would now be living abroad"],
          feedback: fb("혼합 조건 + 진행.", "If I had taken that opportunity, I would be living abroad now.", "도치형 Had I taken도 가능.", "take an opportunity", "기회를 잡다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 16 final exam", titleKo: "16단원 최종 시험",
      objective: "C2 과정 전체를 마무리하는 최종 시험입니다. 고급 어휘, 정밀 어휘, 효과를 위한 문법, 오류 찾기, 복합 구조, 자연스러운 전달, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:meticulous"], prompt: "Which word best completes: 'The restoration was carried out with ___ care.'",
          options: [
            { text: "meticulous", why: "정답. 세심한." },
            { text: "tenuous", why: "빈약한 — 의미가 맞지 않습니다." },
            { text: "ambivalent", why: "감정에 쓰는 말입니다." },
          ],
          answer: 0,
          feedback: fb("meticulous care.", "with meticulous care", "정밀한 연어.", "meticulous", "꼼꼼한"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:scrutinise"], sentence: "Every claim in the article was carefully ___ by the editors before publication.",
          answers: ["scrutinised", "scrutinized"], traps: { scrutinise: "수동태: was + p.p.", scrutiny: "명사가 아닌 과거분사." },
          feedback: fb("수동태 + scrutinise.", "was carefully scrutinised", "come under scrutiny.", "scrutinise", "면밀히 검토하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:c2-error-spotting"], sentence: "The evidences suggest that the policy has failed.",
          answers: ["The evidence suggests that the policy has failed"],
          feedback: fb("evidence = 불가산.", "The evidence suggests …", "pieces of evidence로 셈.", "evidence", "증거"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:grammar-for-effect"], instruction: "Begin with 'Not only'.", source: "The plan was expensive, and it was also unpopular.",
          answers: ["Not only was the plan expensive, but it was also unpopular", "Not only was the plan expensive but it was also unpopular", "Not only was the plan expensive, it was also unpopular"],
          feedback: fb("Not only + 도치.", "Not only was the plan expensive, but it was also unpopular.", "was the plan.", "not only", "~뿐만 아니라"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:mixed-structures-review"], prompt: "Which sentence is correct?",
          options: [
            { text: "Were it not for her help, I would have failed.", why: "정답. 도치 가정 (If it were not for)." },
            { text: "Was it not for her help, I would have failed.", why: "가정법 도치는 Were." },
            { text: "Were not it for her help, I would have failed.", why: "if를 생략하면 Were가 주어 it 앞에 오고 not은 주어 뒤에 남습니다: Were it not for." },
          ],
          answer: 0,
          feedback: fb("Were it not for = ~이 없다면.", "Were it not for her help, …", "Had it not been for도 가능.", "were it not for", "~이 없다면"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:c2-natural-delivery"],
          audio: "What really matters is consistency.",
          options: ["Consistency is the most important thing.", "Nothing matters.", "The speaker is asking what matters."], answers: ["Consistency is the most important thing."],
          feedback: fb("분열문 끝 초점.", "what REALly MATters ‖ is conSIStency ↘", "의문문 아님.", "wh-cleft", "wh-분열문"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:intractable"], ko: "그 문제는 고질적인 것으로 드러났다.",
          words: ["The", "problem", "proved", "to", "be", "intractable"], answers: ["The problem proved to be intractable"],
          feedback: fb("prove to be = ~임이 드러나다.", "The problem proved to be intractable.", "turn out to be와 유사.", "prove to be", "~으로 판명되다"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: HANGUL, question: "In which year was Hangul promulgated in the Hunminjeongeum?",
          options: [
            { text: "1446", why: "정답." },
            { text: "1443", why: "창제 완료 연도입니다." },
            { text: "1997", why: "1997은 본문에 없습니다. completed는 1443년, promulgated는 1446년입니다." },
          ],
          answer: 0,
          feedback: fb("연도 구별.", "in 1446 he promulgated it", "promulgate = 반포하다.", "promulgate", "반포하다"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:pervasive", "grammar:grammar-for-effect"], source: "그 문제를 그렇게 만연하게 만든 것은 바로 무관심이었다.",
          answers: ["It was indifference that made the problem so pervasive", "What made the problem so pervasive was indifference", "It was apathy that made the problem so pervasive", "What made the problem so pervasive was apathy", "It was a lack of interest that made the problem so pervasive"],
          feedback: fb("분열문 + 정밀 어휘.", "It was indifference that made the problem so pervasive.", "apathy = 무관심.", "indifference", "무관심"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "vocab:nuanced"],
          target: "Examiner: Looking back on your English journey, what has been the most valuable lesson?", promptKo: "경험을 돌아보며 구체적 예와 균형 잡힌 결론으로 답하세요.",
          requirements: [
            { pattern: "\\b(for example|for instance|when i|i remember|take)\\b", label: "구체적 예" },
            { pattern: "\\b(ultimately|on balance|in the end|above all|most importantly)\\b", label: "결론" },
          ],
          feedback: fb("성찰 + 예 + 결론.", "I remember freezing in my first real conversation. Above all, I've learned that mistakes are part of the process.", "Above all = 무엇보다.", "above all", "무엇보다도"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "grammar-for-effect",
      level: "C2",
      title: "Grammar for effect",
      titleKo: "효과를 위한 문법 (도치, 분열문, 전치, 강조 do)",
      concept:
        "C2 수준에서는 문법이 '맞는가'를 넘어 '어떤 효과를 내는가'를 고려해 구조를 선택합니다. 부정어 도치(Never have I …, Rarely does …, Not only was …)는 격식과 강조를, 분열문(It was X that …, What really matters is X)은 초점을, 전치(This I cannot accept)는 앞 문장과의 연결과 강조를, 강조 do(I do understand)는 상대의 의심에 대한 확인을 나타냅니다. 이 구조들은 남용하면 과장되게 들리므로, 글이나 발표의 핵심 지점에서 아껴 써야 효과가 있습니다.",
      structure: {
        formulas: [
          "부정어 도치: Never/Rarely/Seldom/Not only/Only then + 조동사 + 주어 + 동사",
          "it-분열문: It was + 초점 + that/who + 나머지",
          "wh-분열문: What + 주어 + 동사 + is/was + 초점",
          "전치: 목적어/보어 + 주어 + 동사 (This I cannot accept.)",
          "강조 do: 주어 + do/does/did + 동사원형 (I do understand.)",
        ],
        parts: [
          { label: "inversion", ko: "격식·강조" },
          { label: "cleft", ko: "초점 지정" },
          { label: "fronting", ko: "연결·대조·강조" },
        ],
        wordOrder: "도치에서 일반동사는 do/does/did를 빌립니다: 'Rarely does an app notice' (Rarely an app notices ✗). 'Not only'는 문두에서만 도치하고, 'but (also)' 뒤는 평서 어순입니다.",
      },
      explanation: [
        {
          heading: "형식이 의미를 만든다",
          body:
            "'I have never seen such a cogent argument'와 'Never have I seen such a cogent argument'는 같은 정보를 전달하지만 효과가 다릅니다. 두 번째 문장은 부정어를 문두로 옮겨 놀라움과 강조를 극대화하고, 격식 있는 연설이나 글에 어울립니다. 이처럼 C2 수준의 문법 능력은 여러 구조 중에서 목적에 가장 잘 맞는 것을 고르는 능력입니다. 원어민 작가와 연사들은 이러한 구조를 글의 전환점이나 핵심 주장에서 의도적으로 사용해 독자와 청중의 주의를 모읍니다.",
        },
        {
          heading: "분열문과 끝 초점",
          body:
            "영어는 문장의 끝에 새롭고 중요한 정보를 두는 경향(끝 초점, end focus)이 있습니다. 분열문은 이 원리를 활용해 원하는 요소에 초점을 맞춥니다. 'What really matters is consistency'는 consistency를 문장 끝에 두어 가장 중요한 정보로 만들고, 'It was the lack of time that made the experiment fail'은 원인을 강조합니다. 말할 때는 초점 앞에서 짧게 멈추고 초점 단어에 가장 강한 강세를 두면 효과가 더 커집니다. 한국어의 '바로 ~이다', '~한 것은 ~이다' 구조와 대응합니다.",
        },
        {
          heading: "전치와 강조 do",
          body:
            "전치는 목적어나 보어를 문두로 옮기는 구조입니다. 'This I cannot accept'에서 this는 앞에서 말한 내용을 가리키면서 동시에 강조됩니다. 'I like coffee, but tea I can't stand'처럼 대조를 분명히 할 때도 씁니다. 강조 do는 상대가 의심하거나 반대되는 생각을 할 때 사실을 확인합니다: 'I do understand your concerns, but …'. 이때 do에 강세를 두어야 하며, 과거에는 did('I did call you!'), 3인칭 단수 현재에는 does를 씁니다. 두 구조 모두 구어와 문어 모두에서 쓰입니다.",
        },
        {
          heading: "남용하지 않기",
          body:
            "효과를 위한 문법은 드물게 쓸 때 힘을 발휘합니다. 에세이의 모든 문단을 도치나 분열문으로 시작하면 과장되고 부자연스럽게 들리며, 오히려 핵심이 흐려집니다. 일반적으로 서론의 문제 제기, 본론의 핵심 반박, 결론의 마지막 문장처럼 독자의 주의를 끌어야 하는 지점에 한두 번 사용하는 것이 좋습니다. 또 구어 대화에서 'Never have I …'를 쓰면 지나치게 연설조로 들릴 수 있으므로, 상황의 격식에 맞게 선택하세요.",
        },
      ],
      examples: [
        { en: "Never have I seen such a cogent argument.", ko: "이렇게 설득력 있는 주장은 본 적이 없다.", note: "부정어 도치" },
        { en: "Rarely does an app notice when a learner is losing motivation.", ko: "앱은 학습자가 의욕을 잃어 가는 것을 좀처럼 알아채지 못한다.", note: "Rarely + does" },
        { en: "What really matters is consistency.", ko: "정말 중요한 것은 꾸준함이다.", note: "wh-분열문" },
        { en: "It was the lack of time that made the experiment fail.", ko: "실험을 실패하게 만든 것은 바로 시간 부족이었다.", note: "it-분열문" },
        { en: "This I cannot accept.", ko: "이것만큼은 받아들일 수 없다.", note: "전치" },
        { en: "I do understand your concerns, but we have no choice.", ko: "걱정은 정말 이해하지만 선택의 여지가 없다.", note: "강조 do" },
      ],
      mistakes: [
        { wrong: "Never I have seen such a cogent argument.", right: "Never have I seen such a cogent argument.", why: "도치 누락." },
        { wrong: "Rarely an app notices when a learner is struggling.", right: "Rarely does an app notice when a learner is struggling.", why: "does + 원형." },
        { wrong: "Not only the plan was expensive, but it was also impractical.", right: "Not only was the plan expensive, but it was also impractical.", why: "Not only 뒤 도치." },
      ],
      comparison: {
        title: "구조와 효과",
        headers: ["구조", "효과"],
        rows: [
          { a: "Never have I …", b: "격식, 놀라움, 강조" },
          { a: "What matters is X / It was X that …", b: "초점 지정" },
          { a: "This I cannot accept.", b: "연결 + 강조" },
          { a: "I do understand.", b: "의심에 대한 확인" },
        ],
        summary: "맞는 문법을 넘어, 원하는 효과에 맞는 구조를 아껴서 선택하세요.",
      },
    },
    {
      id: "c2-error-spotting",
      level: "C2",
      title: "Error spotting at C2",
      titleKo: "C2 수준 오류 찾기",
      concept:
        "고급 학습자의 글에도 미세한 오류가 남아 있는 경우가 많고, 이런 오류는 C2 수준의 평가에서 정확성 점수를 낮춥니다. 대표적인 것은 수 일치 함정(the number of + 단수, a number of + 복수), 불가산명사(research, evidence, advice, information)의 복수형, 현수 분사(분사구문의 주어와 주절 주어 불일치), 평행 구조 위반, 전치사 연어(based on, responsible for, consist of) 오류입니다. 자신의 글을 교정할 때 이 목록을 체크리스트로 활용하면 효과적입니다.",
      structure: {
        formulas: [
          "the number of + 복수명사 + 단수 동사 / a number of + 복수명사 + 복수 동사",
          "불가산: research, evidence, advice, information, equipment, feedback + 단수 동사",
          "분사구문 주어 = 주절 주어 (Walking in, I noticed …)",
          "평행 구조: to write, (to) speak and (to) think",
          "전치사 연어: based on, responsible for, consist of, depend on, result in",
        ],
        parts: [
          { label: "agreement", ko: "수 일치" },
          { label: "countability", ko: "가산·불가산" },
          { label: "parallelism", ko: "평행 구조" },
        ],
        wordOrder: "분사구문을 쓸 때는 주절의 주어를 먼저 확인하세요: 'Walking into the room, the smell …'은 냄새가 걸어 들어간 셈이 됩니다. 주어가 다르면 'When I walked into the room, …'처럼 절로 바꿉니다.",
      },
      explanation: [
        {
          heading: "수 일치의 함정",
          body:
            "'The number of applicants has risen'에서 주어는 the number(수)이므로 단수 동사 has를 씁니다. 반면 'A number of applicants have complained'에서 a number of는 many와 같은 뜻의 수량 표현이므로 실제 주어는 applicants이고 복수 동사를 씁니다. 비슷한 함정으로 'One of the main reasons is …'(one이 주어), 'Each of the students has …'(each가 주어), 'Neither of the answers is correct'(격식체 단수)가 있습니다. 주어와 동사 사이에 긴 수식어가 끼어 있을 때 특히 실수가 잦으므로, 핵심 주어를 찾는 습관이 중요합니다.",
        },
        {
          heading: "불가산명사",
          body:
            "research, evidence, advice, information, equipment, feedback, knowledge는 영어에서 불가산명사입니다. 따라서 'researches', 'evidences', 'advices', 'informations'는 일반적으로 틀린 형태이며, 동사도 단수형을 씁니다: 'The evidence suggests …'. 개수를 표현하고 싶을 때는 'a piece of advice', 'two pieces of evidence', 'several studies'처럼 단위 명사나 가산명사를 씁니다. 한국어에서는 이런 구별이 없기 때문에 C2 학습자도 자주 실수하는 부분입니다.",
        },
        {
          heading: "현수 분사와 평행 구조",
          body:
            "분사구문의 의미상 주어는 주절의 주어와 같아야 합니다. 'Walking into the room, the smell of smoke was overwhelming'은 냄새가 방으로 걸어 들어갔다는 우스운 의미가 되므로, 'Walking into the room, I found the smell overwhelming'이나 'When I walked into the room, …'으로 고쳐야 합니다. 평행 구조는 나열되는 요소가 같은 문법 형태여야 한다는 원칙입니다. 'to write clearly, speaking confidently and how to think critically'처럼 형태가 섞이면 읽기 어렵고 부정확해 보이므로, 'to write clearly, speak confidently and think critically'처럼 통일합니다.",
        },
        {
          heading: "교정 전략",
          body:
            "자신의 글을 교정할 때는 한 번에 모든 오류를 찾으려 하지 말고, 오류 유형별로 여러 번 읽는 것이 효과적입니다. 첫 번째 읽기에서는 주어와 동사의 수 일치만, 두 번째에는 관사와 불가산명사만, 세 번째에는 분사구문과 평행 구조만 확인합니다. 소리 내어 읽으면 어색한 구조가 더 잘 들립니다. 또 자신이 자주 하는 실수를 목록으로 만들어 두면, 시간이 지날수록 교정 속도가 빨라지고 같은 실수가 줄어듭니다.",
        },
      ],
      examples: [
        { en: "The number of applicants has risen sharply.", ko: "지원자 수가 급격히 늘었다.", note: "단수" },
        { en: "A number of applicants have complained.", ko: "많은 지원자들이 불만을 제기했다.", note: "복수" },
        { en: "The evidence suggests that the policy has failed.", ko: "증거는 그 정책이 실패했음을 시사한다.", note: "불가산" },
        { en: "Walking into the room, I found the smell of smoke overwhelming.", ko: "방에 들어서자 연기 냄새가 압도적이었다.", note: "분사 주어 일치" },
        { en: "The course teaches students to write clearly, speak confidently and think critically.", ko: "그 과정은 명확하게 쓰고, 자신 있게 말하고, 비판적으로 생각하는 법을 가르친다.", note: "평행 구조" },
        { en: "The decision was based on careful analysis.", ko: "그 결정은 신중한 분석에 근거했다.", note: "전치사 연어" },
      ],
      mistakes: [
        { wrong: "The number of applicants have risen.", right: "The number of applicants has risen.", why: "주어 the number = 단수." },
        { wrong: "The evidences suggest that …", right: "The evidence suggests that …", why: "불가산." },
        { wrong: "Walking into the room, the smell of smoke was overwhelming.", right: "When I walked into the room, the smell of smoke was overwhelming.", why: "현수 분사." },
      ],
      comparison: {
        title: "C2 교정 체크리스트",
        headers: ["점검 항목", "올바른 예"],
        rows: [
          { a: "수 일치", b: "The number of … has / A number of … have" },
          { a: "불가산명사", b: "research, evidence, advice + 단수" },
          { a: "분사구문 주어", b: "Walking in, I noticed …" },
          { a: "평행 구조", b: "to write, speak and think" },
        ],
        summary: "오류 유형별로 나누어 여러 번 읽으며 교정하세요.",
      },
    },
    {
      id: "mixed-structures-review",
      level: "C2",
      title: "Mixed structures review",
      titleKo: "복합 구조 총정리",
      concept:
        "C2 수준의 글과 말에서는 여러 고급 구조가 한 문장 안에서 결합됩니다. 혼합 조건문(If I had studied medicine, I would be a doctor now), 도치 조건문(Had I known …, Were it not for …), 가정법 과거·과거완료(I wish …, If only …, It's high time …), 가정법 현재(insist/recommend that he be), 분사구문(Having finished …)이 대표적입니다. 각 구조의 시제 규칙을 정확히 알고, 시간 관계(과거 원인 → 현재 결과 등)를 따져 조합하는 것이 핵심입니다.",
      structure: {
        formulas: [
          "혼합 조건문: If + had p.p. (과거), would + 원형 (현재)",
          "도치 조건문: Had + 주어 + p.p. / Were + 주어 + to/보어 / Should + 주어 + 원형",
          "후회·소망: wish/if only + 과거(현재) / 과거완료(과거)",
          "It's (high) time + 주어 + 과거형",
          "가정법 현재: insist/demand/recommend that + 주어 + 동사원형",
        ],
        parts: [
          { label: "time reference", ko: "조건과 결과의 시간 따로 판단" },
          { label: "inversion", ko: "If 생략 + 조동사 도치" },
          { label: "subjunctive", ko: "가정법 현재: 동사원형" },
        ],
        wordOrder: "도치 조건문의 부정은 'Had I not known …', 'Were it not for …'처럼 not을 주어 뒤에 둡니다 (Hadn't I known ✗). 분사구문 'Having + p.p.'는 주절보다 먼저 일어난 일을 나타냅니다.",
      },
      explanation: [
        {
          heading: "혼합 조건문: 시간을 나누어 생각하기",
          body:
            "혼합 조건문은 조건과 결과의 시간이 다를 때 씁니다. 가장 흔한 형태는 과거의 조건이 현재에 영향을 미치는 경우입니다: 'If I had studied medicine (과거에 의대를 갔다면), I would be a doctor now (지금 의사일 텐데).' 반대로 현재의 성격이나 상태가 과거의 결과에 영향을 미친 경우도 있습니다: 'If I weren't so shy (지금 수줍음이 많지 않다면), I would have spoken to her yesterday (어제 말을 걸었을 텐데).' 조건절과 주절의 시간을 각각 판단하고, now, yesterday 같은 시간 표현을 단서로 삼으세요.",
        },
        {
          heading: "도치 조건문",
          body:
            "격식 있는 글에서는 if를 생략하고 조동사를 주어 앞으로 옮겨 조건을 표현합니다. 'If I had known' → 'Had I known', 'If it were not for her help' → 'Were it not for her help', 'If you should need help' → 'Should you need help'. 부정형은 not을 주어 뒤에 둡니다: 'Had I not seen the sign, …'. 이 구조는 일상 대화보다 공식 문서, 연설, 에세이에서 많이 쓰이며, 문장에 세련되고 간결한 느낌을 줍니다. 'Was it not for …'처럼 Was를 쓰는 것은 틀린 형태입니다.",
        },
        {
          heading: "소망, 후회, 가정법 현재",
          body:
            "wish와 if only는 현재의 소망에 과거형('I wish I knew'), 과거의 후회에 과거완료('If only I hadn't said that')를 씁니다. 'I wish I would have …'는 구어에서 들리지만 표준 영어에서는 'I wish I had …'가 맞습니다. 'It's high time we made a decision'처럼 It's (high) time 뒤에도 과거형을 씁니다. insist, demand, recommend, suggest 뒤의 that절에서는 주어와 관계없이 동사원형을 쓰는 가정법 현재가 격식체 표준입니다: 'The committee insisted that he resign.' 영국 영어에서는 'should resign'도 흔합니다.",
        },
        {
          heading: "구조를 조합하는 연습",
          body:
            "C2 수준에서는 이런 구조들이 한 문장에 함께 나타납니다: 'Had I taken that opportunity, I would be living abroad now'는 도치 조건문과 혼합 조건문, 진행형을 결합한 문장입니다. 'Having finished the report, she insisted that her manager read it immediately'는 분사구문과 가정법 현재를 결합합니다. 이런 문장을 만들 때는 먼저 시간 관계를 그림으로 그려 보고, 각 부분의 규칙을 적용한 뒤 전체를 소리 내어 읽어 자연스러운지 확인하세요. 정확하게 조합할 수 있다면 C2 문법을 마스터한 것입니다.",
        },
      ],
      examples: [
        { en: "If I had studied medicine, I would be a doctor now.", ko: "의학을 공부했더라면 지금 의사일 텐데.", note: "혼합 조건" },
        { en: "Had I known about the traffic, I would have left earlier.", ko: "교통 체증을 알았더라면 더 일찍 출발했을 텐데.", note: "도치 조건" },
        { en: "Were it not for her help, I would have failed.", ko: "그녀의 도움이 없었다면 나는 실패했을 것이다.", note: "Were it not for" },
        { en: "If only I hadn't said that; she wouldn't be upset now.", ko: "그 말을 하지 말았어야 했는데. 그랬다면 그녀가 지금 화나 있지 않을 텐데.", note: "if only + 혼합" },
        { en: "The committee insisted that he resign immediately.", ko: "위원회는 그가 즉시 사임해야 한다고 주장했다.", note: "가정법 현재" },
        { en: "Having finished the report, she sent it to her manager.", ko: "보고서를 끝낸 뒤 그녀는 그것을 상사에게 보냈다.", note: "완료 분사구문" },
      ],
      mistakes: [
        { wrong: "If I studied medicine, I would have been a doctor now.", right: "If I had studied medicine, I would be a doctor now.", why: "시간 조합." },
        { wrong: "Was it not for her help, I would have failed.", right: "Were it not for her help, I would have failed.", why: "가정법 도치는 Were." },
        { wrong: "The committee insisted that he resigns immediately.", right: "The committee insisted that he resign immediately.", why: "가정법 현재 = 원형." },
      ],
      comparison: {
        title: "조건과 결과의 시간",
        headers: ["조건 (시간)", "결과 (시간)"],
        rows: [
          { a: "If I had studied … (과거)", b: "I would be … now (현재)" },
          { a: "If I weren't so shy (현재)", b: "I would have spoken … yesterday (과거)" },
          { a: "Had I known … (과거)", b: "I would have left … (과거)" },
          { a: "Were it not for … (일반)", b: "I would (have) … (현재/과거)" },
        ],
        summary: "조건과 결과의 시간을 따로 판단한 뒤 구조를 조합하세요.",
      },
    },
  ],
  pron: [
    {
      id: "c2-natural-delivery",
      level: "C2",
      title: "Natural delivery: putting it all together",
      titleKo: "자연스러운 전달: 모든 것을 통합하기",
      sounds: [
        { symbol: "ˈ", label: "핵심어 강세와 끝 초점: what MATters is conSIStency" },
        { symbol: "‿", label: "연음과 약형: as_it /əzɪt/, want to → wanna (듣기)" },
        { symbol: "‖", label: "의미 단위 멈춤: Taken together ‖" },
        { symbol: "↗ ↘", label: "대조와 완결 억양" },
      ],
      mouth:
        "자연스러운 전달은 모든 소리를 또렷하게 발음하는 것이 아니라, 중요한 단어는 분명하게, 기능어는 가볍게 처리하는 것입니다. 강세 음절에서는 입을 충분히 벌리고 길게, 약한 음절은 /ə/로 짧게 발음해 영어 특유의 리듬을 만듭니다.",
      voicing:
        "긴 문장은 의미 단위(thought group)로 나누어 말합니다. 각 단위 안에서는 단어를 이어 말하고, 단위 사이에서 짧게 멈춥니다. 삽입어(crucially, arguably)는 앞뒤에 멈춤을 두어 강조하고, 핵심 결론 앞에서는 조금 더 길게 멈춰 청중의 기대를 높입니다.",
      koreanDifficulty:
        "한국어는 음절 박자 언어여서 한국인 화자는 모든 음절을 비슷한 길이로 말하기 쉽습니다. 그 결과 영어가 단조롭고 기계적으로 들리고, 핵심 정보가 묻힙니다. 또 긴장하면 멈춤 없이 빠르게 말하거나, 반대로 단어마다 끊어 말하는 경향이 있습니다. 의미 단위 표시와 강세 표시를 한 원고로 연습한 뒤, 점차 원고 없이 말하는 단계로 넘어가세요.",
      stress:
        "문장에서 가장 강한 강세(핵 강세)는 보통 마지막 내용어에 옵니다: 'What really matters is conSIStency.' 대조할 때는 대조되는 단어로 이동합니다: 'I said FIFteen, not FIFty.' 강조 do와 부정어 도치의 부정어에도 강세가 옵니다: 'I DO understand', 'NEVer have I …'.",
      linking:
        "자음 + 모음 연결: 'as_it_is' /əzɪtɪz/, 'not_at_all' /nɒtətɔːl/. 약형: 'can' /kən/, 'to' /tə/, 'for' /fə/, 'and' /ən/. 구어 축약(wanna, gonna, gotta)은 듣기에서 이해하되, 격식 있는 발표에서는 쓰지 않습니다.",
      intonation:
        "대조 구조: '… promising ↗ | but not conclusive ↘.' 목록: 'clear ↗, logical ↗ and convincing ↘.' 반어: 평평하거나 과장된 억양 'Oh, BRILLiant →.' 질문 수용: 'That's a FAIR point ↘.'",
      examples: [
        { word: "consistency", ipa: "/kənˈsɪstənsi/", ko: "꾸준함, 일관성" },
        { word: "cogent", ipa: "/ˈkəʊdʒənt/", ko: "설득력 있는" },
        { word: "ubiquitous", ipa: "/juːˈbɪkwɪtəs/", ko: "어디에나 있는" },
        { word: "meticulous", ipa: "/məˈtɪkjələs/", ko: "꼼꼼한" },
        { word: "salient", ipa: "/ˈseɪliənt/", ko: "두드러진" },
        { word: "tenuous", ipa: "/ˈtenjuəs/", ko: "빈약한" },
        { word: "exacerbate", ipa: "/ɪɡˈzæsəbeɪt/", ko: "악화시키다" },
        { word: "intractable", ipa: "/ɪnˈtræktəbl/", ko: "고질적인" },
        { word: "ambivalent", ipa: "/æmˈbɪvələnt/", ko: "양가적인" },
        { word: "crucially", ipa: "/ˈkruːʃəli/", ko: "결정적으로" },
        { word: "arguably", ipa: "/ˈɑːɡjuəbli/", ko: "아마도 틀림없이" },
      ],
    },
  ],
  vocab: [
    {
      id: "nuanced", word: "nuanced", ko: "미묘한 차이를 살린, 섬세한", ipa: "/ˈnjuːɑːnst/", pos: "adjective", level: "C2",
      examples: [
        { en: "The issue requires a more nuanced approach.", ko: "그 문제는 더 섬세한 접근이 필요하다." },
        { en: "Her argument was nuanced and balanced.", ko: "그녀의 주장은 섬세하고 균형 잡혀 있었다." },
      ],
      synonyms: ["subtle", "sophisticated"], antonyms: ["simplistic", "black-and-white"], collocations: ["a nuanced approach", "a nuanced view"],
      mistake: "nuance(명사)와 구별.",
      usage: "단순화하지 않고 미묘한 차이를 고려한.",
    },
    {
      id: "cogent", word: "cogent", ko: "설득력 있는, 논리적인", ipa: "/ˈkəʊdʒənt/", pos: "adjective", level: "C2",
      examples: [
        { en: "She made a cogent case for reform.", ko: "그녀는 개혁을 위한 설득력 있는 주장을 펼쳤다." },
        { en: "The report offers no cogent explanation.", ko: "그 보고서는 설득력 있는 설명을 내놓지 못한다." },
      ],
      synonyms: ["convincing", "compelling", "persuasive"], antonyms: ["weak", "unconvincing"], collocations: ["a cogent argument", "a cogent case"],
      mistake: "사람보다 주장·논거에 씀.",
      usage: "명확하고 논리적이어서 설득력 있는.",
    },
    {
      id: "salient", word: "salient", ko: "두드러진, 핵심적인", ipa: "/ˈseɪliənt/", pos: "adjective", level: "C2",
      examples: [
        { en: "Let me summarise the most salient points of the report.", ko: "보고서의 가장 핵심적인 점들을 요약하겠습니다." },
        { en: "The salient feature of the design is its simplicity.", ko: "그 디자인의 두드러진 특징은 단순함이다." },
      ],
      synonyms: ["key", "main", "prominent"], antonyms: ["minor", "peripheral"], collocations: ["salient points", "salient features"],
      mistake: "silent(조용한)와 혼동 주의.",
      usage: "가장 중요하고 눈에 띄는.",
    },
    {
      id: "tenuous", word: "tenuous", ko: "빈약한, 미약한", ipa: "/ˈtenjuəs/", pos: "adjective", level: "C2",
      examples: [
        { en: "The link between the two events is tenuous.", ko: "두 사건 사이의 연관성은 빈약하다." },
        { en: "The evidence for his claim is tenuous at best.", ko: "그의 주장에 대한 근거는 기껏해야 빈약하다." },
      ],
      synonyms: ["weak", "flimsy", "slight"], antonyms: ["strong", "solid"], collocations: ["a tenuous link", "tenuous evidence", "tenuous at best"],
      mistake: "tenacious(끈질긴)와 혼동 주의.",
      usage: "연결이나 근거가 매우 약한.",
    },
    {
      id: "ubiquitous", word: "ubiquitous", ko: "어디에나 있는", ipa: "/juːˈbɪkwɪtəs/", pos: "adjective", level: "C2",
      examples: [
        { en: "Smartphones have become ubiquitous.", ko: "스마트폰은 어디에나 있게 되었다." },
        { en: "Coffee shops are ubiquitous in Seoul.", ko: "서울에는 커피숍이 어디에나 있다." },
      ],
      synonyms: ["everywhere", "omnipresent"], antonyms: ["rare", "scarce"], collocations: ["become ubiquitous", "the ubiquitous smartphone"],
      mistake: "강세 u-BIQ-ui-tous.",
      usage: "아주 흔해서 어디서나 볼 수 있는.",
    },
    {
      id: "meticulous", word: "meticulous", ko: "꼼꼼한, 세심한", ipa: "/məˈtɪkjələs/", pos: "adjective", level: "C2",
      examples: [
        { en: "She pays meticulous attention to detail.", ko: "그녀는 세부 사항에 세심한 주의를 기울인다." },
        { en: "The restoration was carried out with meticulous care.", ko: "복원은 매우 세심하게 이루어졌다." },
      ],
      synonyms: ["thorough", "painstaking", "careful"], antonyms: ["careless", "sloppy"], collocations: ["meticulous attention to detail", "meticulous care", "meticulous about"],
      mistake: "meticulous about/in.",
      usage: "아주 작은 부분까지 세심하게 신경 쓰는.",
    },
    {
      id: "pervasive", word: "pervasive", ko: "만연한, 널리 퍼진", ipa: "/pəˈveɪsɪv/", pos: "adjective", level: "C2",
      examples: [
        { en: "The influence of advertising is pervasive in modern life.", ko: "광고의 영향은 현대 생활에 만연해 있다." },
        { en: "There is a pervasive sense of uncertainty.", ko: "불확실성이 널리 퍼져 있다." },
      ],
      synonyms: ["widespread", "prevalent"], antonyms: ["limited", "rare"], collocations: ["pervasive influence", "a pervasive problem"],
      mistake: "주로 영향·분위기·문제에 씀.",
      usage: "어떤 영향이나 느낌이 모든 곳에 퍼져 있는.",
    },
    {
      id: "scrutinise", word: "scrutinise", ko: "면밀히 조사하다", ipa: "/ˈskruːtɪnaɪz/", pos: "verb", level: "C2",
      examples: [
        { en: "The committee will scrutinise the proposal carefully.", ko: "위원회는 그 제안을 면밀히 검토할 것이다." },
        { en: "The plan came under close scrutiny.", ko: "그 계획은 면밀한 검토를 받았다." },
      ],
      synonyms: ["examine", "inspect", "analyse"], antonyms: ["overlook", "skim"], collocations: ["scrutinise closely", "come under scrutiny"],
      mistake: "scrutinise on ✗ (타동사).",
      usage: "아주 자세하고 비판적으로 살펴보다.",
    },
    {
      id: "ambivalent", word: "ambivalent", ko: "양가적인, 상반된 감정을 가진", ipa: "/æmˈbɪvələnt/", pos: "adjective", level: "C2",
      examples: [
        { en: "I'm ambivalent about moving abroad.", ko: "해외로 이사하는 것에 대해 마음이 복잡하다." },
        { en: "Many voters feel ambivalent about both candidates.", ko: "많은 유권자가 두 후보 모두에 대해 양가감정을 느낀다." },
      ],
      synonyms: ["torn", "of two minds", "conflicted"], antonyms: ["certain", "decided"], collocations: ["ambivalent about", "ambivalent feelings"],
      mistake: "indifferent(무관심한)와 다름.",
      usage: "긍정과 부정의 감정을 동시에 가진.",
    },
    {
      id: "pragmatic", word: "pragmatic", ko: "실용적인, 현실적인", ipa: "/præɡˈmætɪk/", pos: "adjective", level: "C2",
      examples: [
        { en: "We need a pragmatic solution, not a perfect one.", ko: "완벽한 해결책이 아니라 실용적인 해결책이 필요하다." },
        { en: "She took a pragmatic approach to the problem.", ko: "그녀는 그 문제에 현실적으로 접근했다." },
      ],
      synonyms: ["practical", "realistic", "sensible"], antonyms: ["idealistic", "impractical"], collocations: ["a pragmatic approach", "a pragmatic solution"],
      mistake: "강세 prag-MAT-ic.",
      usage: "이론이나 이상보다 실제 결과를 중시하는.",
    },
    {
      id: "exacerbate", word: "exacerbate", ko: "악화시키다", ipa: "/ɪɡˈzæsəbeɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "Cutting the budget will only exacerbate the problem.", ko: "예산 삭감은 문제를 악화시킬 뿐이다." },
        { en: "Stress can exacerbate the symptoms.", ko: "스트레스는 증상을 악화시킬 수 있다." },
      ],
      synonyms: ["worsen", "aggravate"], antonyms: ["alleviate", "ease"], collocations: ["exacerbate a problem", "exacerbate tensions"],
      mistake: "exaggerate(과장하다)와 혼동 주의.",
      usage: "이미 나쁜 상황을 더 나쁘게 만들다.",
    },
    {
      id: "intractable", word: "intractable", ko: "다루기 힘든, 고질적인", ipa: "/ɪnˈtræktəbl/", pos: "adjective", level: "C2",
      examples: [
        { en: "Decades of negotiations have failed to solve this seemingly intractable conflict.", ko: "수십 년의 협상도 이 고질적인 분쟁을 해결하지 못했다." },
        { en: "The problem proved to be intractable.", ko: "그 문제는 해결하기 어려운 것으로 드러났다." },
      ],
      synonyms: ["stubborn", "insoluble", "deep-rooted"], antonyms: ["manageable", "solvable"], collocations: ["an intractable problem", "an intractable conflict"],
      mistake: "격식 어휘.",
      usage: "해결하거나 다루기가 매우 어려운.",
    },
  ],
};
