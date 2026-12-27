import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u8";

const ORWELL =
  "A famous style guide: George Orwell's six rules\nIn 1946, George Orwell, the author of Animal Farm and Nineteen Eighty-Four, published an essay called 'Politics and the English Language'. In it, he argued that much political and official writing of his time was vague, lazy and full of ready-made phrases. Such writing, he claimed, did not merely reflect unclear thinking; it also made clear thinking harder. Worse, vague language could be used to hide unpleasant truths.\nAt the end of the essay, Orwell offered six rules for writers:\n(i) Never use a metaphor, simile, or other figure of speech which you are used to seeing in print.\n(ii) Never use a long word where a short one will do.\n(iii) If it is possible to cut a word out, always cut it out.\n(iv) Never use the passive where you can use the active.\n(v) Never use a foreign phrase, a scientific word, or a jargon word if you can think of an everyday English equivalent.\n(vi) Break any of these rules sooner than say anything outright barbarous.\nThe sixth rule is often overlooked, but it is important. Orwell did not want writers to follow rules mechanically. The passive, for example, is sometimes the clearest choice, and a technical word is sometimes the only accurate one. The rules are tools for noticing bad habits, not laws.\nCritics have pointed out that Orwell himself broke several of his rules, even in this essay. Nevertheless, the six rules remain among the most quoted pieces of writing advice in English, and many modern style guides echo their message: write clearly, cut what is unnecessary, and think about what you actually mean.";

export const c2u8: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Style vocabulary", titleKo: "문체 어휘",
      objective: "글의 문체를 평가하고 피드백할 때 쓰는 어휘(concise, verbose, succinct, cliché, eloquent, clarity)를 익힙니다.",
      vocabIds: ["concise", "verbose", "succinct", "cliche", "eloquent", "clarity"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:verbose"], prompt: "A report that uses far more words than necessary is ___.",
          options: [
            { text: "verbose", why: "정답. 장황한." },
            { text: "concise", why: "concise는 간결한, 반대 의미입니다." },
            { text: "eloquent", why: "eloquent는 유창하고 설득력 있는입니다." },
          ],
          answer: 0,
          feedback: fb("verbose = 장황한.", "The report is far too verbose.", "concise ↔ verbose.", "verbose", "장황한"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:concise"], sentence: "Keep your summary short and ___: no more than 100 words.",
          answers: ["concise", "succinct", "to the point"], traps: { precise: "precise는 정확한이고, 짧고 간결한은 concise.", concrete: "concrete는 구체적인입니다." },
          feedback: fb("short and concise.", "Keep your summary short and concise.", "명사 concision / conciseness.", "concise", "간결한"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:cliche"], prompt: "Which phrase is a cliché?",
          options: [
            { text: "at the end of the day", why: "정답. 너무 많이 써서 진부한 표현." },
            { text: "at 6 p.m. on Friday", why: "구체적인 시간이라 정보가 있습니다. 진부한 표현은 뜻 없이 자주 쓰는 at the end of the day입니다." },
            { text: "after the final meeting", why: "언제인지 분명한 구체적인 표현입니다. 진부한 표현은 뜻 없이 자주 쓰는 at the end of the day입니다." },
          ],
          answer: 0,
          feedback: fb("cliché = 진부한 상투어.", "at the end of the day, think outside the box", "오웰의 첫 번째 규칙.", "a tired cliché", "진부한 상투어"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:clarity"], sentence: "The editor praised the clearness of her argument.",
          answers: ["The editor praised the clarity of her argument"],
          feedback: fb("명사는 clarity가 자연스러움.", "The editor praised the clarity of her argument.", "clarity of thought.", "clarity", "명료함"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:eloquent"], sentence: "She gave an ___ speech that moved the whole audience.",
          answers: ["eloquent", "inspiring", "powerful"], traps: { elegant: "elegant는 우아한이고, 말·글이 유창하고 감동적인 것은 eloquent.", eloquence: "eloquence는 명사입니다." },
          feedback: fb("eloquent = 웅변의, 설득력 있는.", "She gave an eloquent speech.", "an + 모음 소리.", "an eloquent speech", "감동적인 연설"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:succinct"], ko: "그의 답변은 간결하고 핵심을 찔렀다.",
          words: ["His", "answer", "was", "succinct", "and", "to", "the", "point"], answers: ["His answer was succinct and to the point"],
          feedback: fb("succinct /səkˈsɪŋkt/.", "His answer was succinct and to the point.", "to the point = 핵심을 찌르는.", "to the point", "핵심을 찌르는"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:verbose", "vocab:concise"], source: "초안은 너무 장황하니 더 간결하게 만들어 주세요.",
          answers: ["The draft is too verbose, so please make it more concise", "The draft is too verbose; please make it more concise", "The draft is far too verbose, so please make it more concise", "Your draft is too verbose, so please make it more concise", "The draft is too wordy, so please make it more concise"],
          feedback: fb("too verbose → more concise.", "The draft is too verbose, so please make it more concise.", "편집 피드백 정형.", "make it more concise", "더 간결하게"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Sentence variety", titleKo: "문장 다양성",
      objective: "단문·중문·복문의 길이와 구조를 섞고, 문장 시작 방식(부사구, 분사구, 종속절)을 바꾸어 글에 리듬과 강조를 만듭니다. 긴 문장 뒤의 짧은 문장이 주는 효과를 활용합니다.",
      grammarTopicId: "sentence-variety",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:sentence-variety"], prompt: "Why might a writer put a very short sentence after several long ones?",
          options: [
            { text: "To create emphasis and impact", why: "정답. 리듬 변화가 강조를 만듦." },
            { text: "Because they ran out of ideas", why: "의도적인 문체 선택입니다." },
            { text: "Short sentences are always grammatically better", why: "길이에 따른 문법 우열은 없습니다." },
          ],
          answer: 0,
          feedback: fb("긴 문장 → 짧은 문장 = 강조.", "… for three years. It failed.", "대비 효과.", "short sentence", "짧은 문장"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:sentence-variety"], sentence: "___ the rain, the match went ahead as planned. (start with a preposition meaning 'although there was')",
          answers: ["Despite", "In spite of"], traps: { Although: "Although 뒤에는 절이 옵니다 (Although it rained).", However: "However는 접속부사입니다." },
          feedback: fb("전치사구로 문장 시작.", "Despite the rain, the match went ahead.", "시작 방식 다양화.", "despite", "~에도 불구하고"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:sentence-variety"], sentence: "Walking into the room, the smell of coffee hit me.",
          answers: ["Walking into the room, I was hit by the smell of coffee", "As I walked into the room, the smell of coffee hit me", "When I walked into the room, the smell of coffee hit me"],
          feedback: fb("분사구 주어 = 주절 주어 (현수 분사 주의).", "As I walked into the room, the smell of coffee hit me.", "다양성도 문법 안에서.", "dangling participle", "현수 분사"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:sentence-variety"], instruction: "Combine into one sentence starting with a participle clause.", source: "She finished the report. She sent it to her manager.",
          answers: ["Having finished the report, she sent it to her manager", "After finishing the report, she sent it to her manager", "Having finished the report, she sent it to her manager."],
          feedback: fb("Having + p.p. = 먼저 일어난 일.", "Having finished the report, she sent it to her manager.", "단조로운 SV 반복 피하기.", "having finished", "끝낸 후"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:sentence-variety"], prompt: "Which paragraph has the most effective sentence variety?",
          options: [
            { text: "The experiment had run for six months, and the results looked promising. Then, on the final day, the machine broke. Everything was lost.", why: "정답. 긴 문장 → 중간 → 짧은 문장." },
            { text: "The experiment ran. The results looked good. The machine broke. Everything was lost.", why: "모두 짧은 단문이라 단조롭습니다." },
            { text: "The experiment, which had run for six months and whose results, which looked promising, were nearly ready, ended when the machine, which was old, broke, and everything was lost.", why: "지나치게 긴 한 문장입니다." },
          ],
          answer: 0,
          feedback: fb("길이와 구조 섞기.", "Then, on the final day, the machine broke. Everything was lost.", "마지막 짧은 문장 = 충격.", "variety", "다양성"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:sentence-variety"], ko: "일주일 동안 쉬지 않고 일한 끝에 그들은 마침내 마감을 지켰다.",
          words: ["After", "a", "week", "of", "non-stop", "work,", "they", "finally", "met", "the", "deadline"], answers: ["After a week of non-stop work, they finally met the deadline"],
          feedback: fb("전치사구 시작.", "After a week of non-stop work, they finally met the deadline.", "meet a deadline.", "meet the deadline", "마감을 지키다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:sentence-variety"], source: "그들은 몇 달 동안 계획하고, 준비하고, 연습했다. 그리고 비가 왔다.",
          answers: ["They had planned, prepared and practised for months. Then it rained", "They planned, prepared and practised for months. Then it rained", "For months, they had planned, prepared and practised. Then it rained", "They had spent months planning, preparing and practising. Then it rained", "They had planned, prepared and practiced for months. Then it rained"],
          feedback: fb("긴 문장 + 짧은 반전.", "They had planned, prepared and practised for months. Then it rained.", "짧은 문장이 punchline.", "then it rained", "그리고 비가 왔다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: reading drafts aloud", titleKo: "발음: 초고 소리 내어 읽기",
      objective: "자기 글을 소리 내어 읽으며 문장 부호에 맞춰 멈추고, 숨이 차는 긴 문장, 반복되는 소리, 어색한 리듬을 찾아내는 편집 기술을 연습합니다.",
      pronunciationId: "reading-drafts-aloud",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:reading-drafts-aloud"], prompt: "You run out of breath while reading one of your sentences aloud. What does this usually suggest?",
          options: [
            { text: "The sentence is probably too long or poorly punctuated", why: "정답. 숨이 차면 독자도 지침." },
            { text: "You should read faster", why: "문제는 문장 구조입니다." },
            { text: "The sentence is perfect", why: "편집이 필요하다는 신호입니다." },
          ],
          answer: 0,
          feedback: fb("숨 = 문장 길이의 테스트.", "If you can't say it in one breath, consider splitting it.", "소리 내어 읽기의 이점.", "read aloud", "소리 내어 읽다"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:reading-drafts-aloud", "speaking"],
          target: "The plan was simple; the execution, however, was not.",
          feedback: fb("세미콜론 = 중간 멈춤, 쉼표 = 짧은 멈춤.", "the PLAN was SIMple || the exeCUtion | HOWever | was NOT", "대조어에 강세.", "however", "그러나"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:reading-drafts-aloud", "listening"],
          audio: "She sells sea shells, and she said she still sees seven ships.",
          options: ["Too many repeated 's' sounds make it hard to read aloud.", "The sentence has no verbs.", "The sentence is in the passive."], answers: ["Too many repeated 's' sounds make it hard to read aloud."],
          feedback: fb("소리 반복 = 의도치 않은 말놀이.", "she SELLS SEA SHELLS | and she SAID…", "편집 시 발견하기 쉬움.", "tongue twister", "발음하기 어려운 말"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:reading-drafts-aloud"], prompt: "What does a dash (—) usually signal when reading aloud?",
          options: [
            { text: "A clear pause before an added or surprising point", why: "정답." },
            { text: "No pause at all", why: "대시는 뚜렷한 멈춤입니다." },
            { text: "A rising question intonation", why: "끝을 올리는 것은 물음표입니다. 줄표는 덧붙이거나 놀라운 말을 하기 전의 뚜렷한 쉼입니다." },
          ],
          answer: 0,
          feedback: fb("dash = 극적 멈춤.", "He had one goal — to win.", "쉼표보다 강한 멈춤.", "dash", "대시"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:reading-drafts-aloud", "speaking"],
          target: "There was only one thing left to do: start again.",
          feedback: fb("콜론 앞 멈춤 + 뒤 강조.", "there was ONly ONE THING LEFT to DO | START aGAIN", "콜론 = 예고.", "start again", "다시 시작하다"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:reading-drafts-aloud", "listening"],
          audio: "Read it aloud, and you will hear the problems.",
          answers: ["Read it aloud, and you will hear the problems.", "Read it aloud, and you will hear the problems", "Read it aloud and you will hear the problems"],
          feedback: fb("명령 + and + 결과.", "READ it aLOUD | and you'll HEAR the PROBlems", "read it_aloud 연결.", "read aloud", "소리 내어 읽다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Giving feedback on writing", titleKo: "말하기: 글에 대한 피드백",
      objective: "동료의 글에 대해 장점-개선점-제안 순서로 구체적이고 건설적인 피드백을 말로 전달합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:clarity"],
          target: "Overall, it's really clear, and the opening grabbed my attention.",
          feedback: fb("장점 먼저, 구체적으로.", "OVerall it's REALly CLEAR | and the OPening GRABBED my atTENtion", "grab attention.", "grab someone's attention", "주의를 끌다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:verbose"],
          target: "Writer: Be honest. Is there anything I should change?", promptKo: "개선점을 부드럽게 말하세요 (might / could / I wonder if / slightly).",
          requirements: [
            { pattern: "\\b(might|could|i wonder if|slightly|a bit|perhaps|maybe)\\b", label: "완곡 표현" },
          ],
          feedback: fb("완곡한 개선점.", "I wonder if the middle section could be slightly shorter.", "I wonder if + could.", "I wonder if", "~하면 어떨까"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:tighten"],
          target: "Writer: How could I make it shorter?", promptKo: "구체적인 편집 제안을 하세요 (you could cut / tighten / combine / try).",
          requirements: [
            { pattern: "\\b(cut|tighten|combine|remove|delete|try|you could|merge)\\b", label: "구체적 제안" },
          ],
          feedback: fb("동사로 구체적 행동 제시.", "You could cut the second example and combine the last two paragraphs.", "막연한 'make it better' 피하기.", "tighten", "다듬다, 줄이다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Writer: Thanks. Anything else?", promptKo: "긍정적으로 마무리하세요.",
          requirements: [
            { pattern: "\\b(really|great|strong|enjoyed|good|well done|promising|nearly there)\\b", label: "긍정 마무리" },
          ],
          feedback: fb("샌드위치 마무리.", "No, that's it. It's a really strong piece — you're nearly there.", "격려로 끝내기.", "nearly there", "거의 다 됐어"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which feedback is most useful to a writer?",
          options: [
            { text: "The second paragraph repeats the first; you could cut it and move straight to the example.", why: "정답. 구체적 문제 + 해결책." },
            { text: "It's not very good.", why: "막연하고 도움이 안 됩니다." },
            { text: "It's perfect. Don't change anything.", why: "구체적 정보가 없습니다." },
          ],
          answer: 0,
          feedback: fb("구체적 위치 + 이유 + 제안.", "The second paragraph repeats the first; you could cut it.", "actionable feedback.", "actionable", "실행 가능한"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Redundancy and editing", titleKo: "중복과 편집 어휘",
      objective: "불필요한 말을 찾아 줄이는 편집 어휘(redundant, wordy, padding, tighten, rephrase, proofread)를 익히고, 흔한 중복 표현(free gift, past history)을 고칩니다.",
      vocabIds: ["redundant", "wordy", "padding", "tighten", "rephrase", "proofread"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:redundant"], prompt: "Which word is redundant in 'a free gift'?",
          options: [
            { text: "free", why: "정답. gift는 원래 무료." },
            { text: "gift", why: "gift가 핵심 명사입니다." },
            { text: "a", why: "a는 셀 수 있는 명사 gift 앞에 꼭 필요합니다. 선물은 원래 공짜이므로 free가 군더더기입니다." },
          ],
          answer: 0,
          feedback: fb("redundant = 불필요한, 중복된.", "a free gift → a gift", "past history, end result도 같음.", "redundant", "불필요한"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:proofread"], sentence: "Always ___ your essay before you submit it; small typos look careless.",
          answers: ["proofread", "check", "proof-read"], traps: { proof: "proof는 증거입니다.", proofreading: "동사 원형 proofread." },
          feedback: fb("proofread = 교정하다.", "Always proofread your essay.", "과거형도 proofread.", "proofread", "교정하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:padding"], prompt: "'In this essay I am going to write about the topic of…' Many editors would call this…",
          options: [
            { text: "padding", why: "정답. 내용 없이 길이만 늘리는 말." },
            { text: "eloquence", why: "eloquence는 '훌륭한 말솜씨'입니다. 내용 없이 분량만 늘리는 말은 padding입니다." },
            { text: "a thesis statement", why: "주제문이라면 의견이 있어야 합니다. 쓰겠다는 예고뿐이라 분량만 늘리는 padding입니다." },
          ],
          answer: 0,
          feedback: fb("padding = 군더더기.", "In this essay I am going to write about… → (삭제)", "바로 주장으로.", "padding", "군더더기"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:wordy"], sentence: "Due to the fact that it was raining, we stayed inside.",
          answers: ["Because it was raining, we stayed inside", "As it was raining, we stayed inside", "Since it was raining, we stayed inside"],
          feedback: fb("wordy: due to the fact that → because.", "Because it was raining, we stayed inside.", "한 단어로 바꾸기.", "wordy", "장황한"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:tighten"], sentence: "The argument is good, but you need to ___ up the conclusion; it's too long.",
          answers: ["tighten"], traps: { tight: "동사는 tighten.", shorten: "shorten up은 쓰지 않습니다; tighten up." },
          feedback: fb("tighten (up) = 군더더기를 줄여 탄탄하게.", "You need to tighten up the conclusion.", "편집 피드백 동사.", "tighten up", "다듬다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:rephrase"], ko: "이 문장을 좀 더 명확하게 바꿔 말해 줄 수 있어요?",
          words: ["Could", "you", "rephrase", "this", "sentence", "more", "clearly?"], answers: ["Could you rephrase this sentence more clearly?"],
          feedback: fb("rephrase = 다르게 표현하다.", "Could you rephrase this sentence more clearly?", "reword도 가능.", "rephrase", "바꿔 말하다"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:redundant", "vocab:tighten"], source: "중복된 단어를 지우면 문장이 더 탄탄해질 거예요.",
          answers: ["If you delete the redundant words, the sentence will be tighter", "Cutting the redundant words will tighten the sentence", "If you cut the redundant words, the sentence will be tighter", "Removing the redundant words will make the sentence tighter", "If you remove the redundant words, the sentence will be tighter"],
          feedback: fb("redundant + tighter.", "Cutting the redundant words will tighten the sentence.", "동명사 주어.", "tighter", "더 탄탄한"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Parallelism", titleKo: "병렬 구조",
      objective: "나열, 비교, 상관접속사(not only … but also, either … or, both … and)에서 같은 문법 형태를 유지하는 병렬 구조를 익히고, 깨진 병렬 구조를 고칩니다.",
      grammarTopicId: "faulty-parallelism",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:faulty-parallelism"], prompt: "Which sentence is correctly parallel?",
          options: [
            { text: "She likes hiking, swimming and cycling.", why: "정답. 모두 -ing." },
            { text: "She likes hiking, swimming and to cycle.", why: "to cycle만 형태가 다릅니다." },
            { text: "She likes to hike, swimming and cycles.", why: "세 형태가 모두 다릅니다." },
          ],
          answer: 0,
          feedback: fb("나열 = 같은 형태.", "hiking, swimming and cycling", "모두 -ing 또는 모두 to.", "parallel", "병렬의"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:faulty-parallelism"], sentence: "The new system is not only faster but also ___ (cheap).",
          answers: ["cheaper"], traps: { cheap: "faster와 맞추어 비교급 cheaper.", "more cheap": "1음절 형용사는 cheaper." },
          feedback: fb("not only A but also B: A와 B 형태 일치.", "not only faster but also cheaper", "비교급 + 비교급.", "not only … but also", "~뿐만 아니라 …도"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:faulty-parallelism"], sentence: "The job involves writing reports, attending meetings and to manage a small team.",
          answers: ["The job involves writing reports, attending meetings and managing a small team"],
          feedback: fb("to manage → managing.", "writing, attending and managing", "involve + -ing.", "involve doing", "~하는 것을 포함하다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:faulty-parallelism"], instruction: "Fix the parallelism after 'either … or'.", source: "You can either pay online or by visiting the office.",
          answers: ["You can either pay online or pay at the office", "You can pay either online or at the office", "You can either pay online or visit the office", "You can pay either online or in person at the office"],
          feedback: fb("either 뒤와 or 뒤의 형태 일치.", "You can pay either online or at the office.", "either 위치 조정.", "either … or", "~이든 …이든"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:faulty-parallelism"], prompt: "Which is the most powerful parallel version?",
          options: [
            { text: "We came to listen, to learn and to act.", why: "정답. to 반복 + 3요소 리듬." },
            { text: "We came to listen, learning and for action.", why: "to listen, learning, for action으로 형태가 모두 다릅니다. to부정사 셋으로 맞추세요." },
            { text: "We came listening, to learn and acted.", why: "listening, to learn, acted로 형태가 모두 다릅니다. to부정사 셋으로 맞추세요." },
          ],
          answer: 0,
          feedback: fb("병렬 = 리듬 + 힘.", "to listen, to learn and to act", "연설에서 특히 효과적.", "to listen, to learn", "듣고 배우기 위해"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:faulty-parallelism"], ko: "좋은 글은 명확하고, 간결하고, 정직하다.",
          words: ["Good", "writing", "is", "clear,", "concise", "and", "honest"], answers: ["Good writing is clear, concise and honest"],
          feedback: fb("형용사 3개 병렬.", "Good writing is clear, concise and honest.", "옥스퍼드 쉼표는 선택.", "clear and concise", "명확하고 간결한"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:faulty-parallelism"], source: "그 강좌는 학생들에게 비판적으로 생각하고, 명확하게 쓰고, 자신 있게 말하는 법을 가르친다.",
          answers: ["The course teaches students to think critically, write clearly and speak confidently", "The course teaches students how to think critically, write clearly and speak confidently", "The course teaches students to think critically, to write clearly and to speak confidently", "The course teaches students to think critically, write clearly, and speak confidently", "This course teaches students to think critically, write clearly and speak confidently"],
          feedback: fb("동사 + 부사 × 3.", "The course teaches students to think critically, write clearly and speak confidently.", "to 반복은 선택.", "think critically", "비판적으로 생각하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a style guide", titleKo: "읽기: 문체 지침",
      objective: "조지 오웰의 에세이 「정치와 영어」(1946)의 여섯 가지 글쓰기 규칙에 관한 글을 읽고, 규칙의 의미와 한계를 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ORWELL, question: "According to Orwell, what was the danger of vague language?",
          options: [
            { text: "It made clear thinking harder and could hide unpleasant truths", why: "정답." },
            { text: "It made books too expensive", why: "책값은 나오지 않습니다. made clear thinking harder와 hide unpleasant truths가 답입니다." },
            { text: "It was too difficult for children", why: "어린이는 나오지 않습니다. made clear thinking harder와 hide unpleasant truths가 답입니다." },
          ],
          answer: 0,
          feedback: fb("not merely … ; also … / Worse, …", "vague language could be used to hide unpleasant truths", "주장의 핵심.", "hide the truth", "진실을 숨기다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:cliche"], passage: ORWELL, question: "Rule (i) warns writers against…",
          options: [
            { text: "clichéd figures of speech", why: "정답. '흔히 보는' 비유 = 상투어." },
            { text: "all metaphors", why: "익숙한 비유만 경고합니다." },
            { text: "short words", why: "그것은 규칙 (ii)와 반대입니다." },
          ],
          answer: 0,
          feedback: fb("which you are used to seeing in print = 진부한.", "Never use a metaphor … which you are used to seeing in print.", "새로운 비유는 허용.", "figure of speech", "비유적 표현"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:redundant"], passage: ORWELL, question: "Which rule is about cutting redundant words?",
          options: [
            { text: "Rule (iii)", why: "정답. If it is possible to cut a word out, always cut it out." },
            { text: "Rule (iv)", why: "능동태에 관한 규칙입니다." },
            { text: "Rule (vi)", why: "규칙을 어겨도 된다는 규칙입니다." },
          ],
          answer: 0,
          feedback: fb("규칙 대조.", "(iii) If it is possible to cut a word out, always cut it out.", "간결성.", "cut a word out", "단어를 빼다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: ORWELL, question: "Why is the sixth rule important, according to the text?",
          options: [
            { text: "It shows the rules are tools, not laws to follow mechanically", why: "정답." },
            { text: "It is the strictest rule", why: "오히려 유연성을 줍니다." },
            { text: "It bans the passive completely", why: "본문은 수동태가 때로 최선이라고 합니다." },
          ],
          answer: 0,
          feedback: fb("tools … not laws.", "The rules are tools for noticing bad habits, not laws.", "not A but B 구조.", "follow mechanically", "기계적으로 따르다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: ORWELL, question: "What have critics pointed out?",
          options: [
            { text: "Orwell broke several of his own rules", why: "정답." },
            { text: "Orwell never wrote any novels", why: "Animal Farm 등을 썼습니다." },
            { text: "The rules were written in 1984", why: "1984는 소설 제목 Nineteen Eighty-Four에서 나옵니다. 규칙은 1946년에 썼습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "Orwell himself broke several of his rules, even in this essay.", "Nevertheless로 반전.", "nevertheless", "그럼에도 불구하고"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:clarity"], passage: ORWELL, question: "What is the common message of modern style guides, according to the last paragraph?",
          options: [
            { text: "Write clearly, cut what is unnecessary and think about what you mean", why: "정답." },
            { text: "Use as many technical words as possible", why: "다섯째 규칙은 전문 용어를 쉬운 말로 바꾸라고 합니다. 반대입니다." },
            { text: "Always write long sentences", why: "cut what is unnecessary, 필요 없는 말을 빼라고 했으니 길게 쓰라는 것과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("병렬 구조로 정리된 메시지.", "write clearly, cut what is unnecessary, and think about what you actually mean", "동사 3개 병렬.", "echo", "반향하다, 되풀이하다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an editor's advice", titleKo: "듣기: 편집자의 조언",
      objective: "연습용 가상 편집자 인터뷰를 듣고, 간결성, 문장 다양성, 병렬 구조, 소리 내어 읽기에 관한 조언을 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:padding"],
          audio: "(practice interview) The first thing I cut is usually the first paragraph. Writers warm up before they get to the point.",
          options: ["Opening paragraphs often contain padding.", "The first paragraph is always the best.", "Writers should write longer introductions."], answers: ["Opening paragraphs often contain padding."],
          feedback: fb("warm up = 몸풀기 (군더더기).", "the FIRST thing i CUT | is the FIRST PARagraph", "get to the point.", "get to the point", "본론으로 들어가다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:tighten"],
          audio: "Every sentence should earn its place.",
          answers: ["Every sentence should earn its place.", "Every sentence should earn its place", "every sentence should earn its place"],
          feedback: fb("earn its place = 존재 이유가 있어야.", "EVery SENtence should EARN its PLACE", "편집자 금언.", "earn its place", "자리를 차지할 만하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:reading-drafts-aloud"],
          audio: "(practice interview) I always tell writers to read their work aloud. Your ear catches what your eye misses.",
          options: ["Reading aloud helps you find problems you didn't see.", "Reading aloud is only for poets.", "You should never read your own work."], answers: ["Reading aloud helps you find problems you didn't see."],
          feedback: fb("ear vs eye 대조.", "your EAR CATCHes | what your EYE MISSes", "대조 강세.", "catch a mistake", "실수를 잡다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:sentence-variety"],
          audio: "Mix long sentences with short ones. It keeps the reader awake.",
          answers: ["Mix long sentences with short ones. It keeps the reader awake.", "Mix long sentences with short ones. It keeps the reader awake", "Mix long sentences with short ones, it keeps the reader awake."],
          feedback: fb("ones = sentences 대용.", "MIX LONG SENtences with SHORT ones | it KEEPS the READer aWAKE", "짧은 두 번째 문장.", "keep someone awake", "깨어 있게 하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:cliche"],
          audio: "(practice interview) If a phrase comes to you too easily, be suspicious. It's probably a cliché.",
          options: ["Phrases that come too easily are often clichés.", "Easy phrases are always the best.", "Writers should avoid all common words."], answers: ["Phrases that come too easily are often clichés."],
          feedback: fb("be suspicious = 의심하라.", "if a PHRASE comes to you TOO EASily | be susPIcious", "오웰 규칙 (i)과 연결.", "be suspicious", "의심하다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:concise"],
          target: "Interviewer: What's your one piece of advice for new writers?", promptKo: "편집자가 되어 간결하게 조언하세요.",
          requirements: [
            { pattern: "\\b(cut|read|write|keep|avoid|rewrite|edit|be)\\b", label: "명령형 조언" },
          ],
          feedback: fb("명령형 + 이유.", "Cut ruthlessly. If a word isn't doing any work, it has to go.", "짧고 강하게.", "cut ruthlessly", "가차 없이 줄이다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: edit an essay", titleKo: "쓰기: 에세이 편집하기",
      objective: "장황하고 단조로운 에세이 단락을 편집해, 군더더기를 줄이고, 문장 다양성과 병렬 구조를 살리고, 상투어를 구체적 표현으로 바꾼 개정본을 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "vocab:wordy"], prompt: "Which is the best edit of 'At this point in time, we are currently in the process of reviewing the policy'?",
          options: [
            { text: "We are reviewing the policy.", why: "정답. 중복(at this point in time, currently, in the process of) 제거." },
            { text: "At this time, we are currently reviewing the policy.", why: "여전히 중복이 있습니다." },
            { text: "The policy is in the process of being reviewed at this point.", why: "in the process of와 at this point가 그대로 남아 여전히 깁니다. We are reviewing이면 충분합니다." },
          ],
          answer: 0,
          feedback: fb("중복 3개 제거.", "We are reviewing the policy.", "현재진행형만으로 충분.", "at this point in time", "현재 (장황)"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:faulty-parallelism"], instruction: "Edit for parallelism and concision.", source: "The benefits are that it saves money, there is less waste, and also it is good for staff morale.",
          answers: ["It saves money, reduces waste and improves staff morale", "The benefits are lower costs, less waste and better staff morale", "It saves money, reduces waste and boosts staff morale", "The benefits are that it saves money, reduces waste and improves staff morale", "The benefits include lower costs, less waste and higher staff morale"],
          feedback: fb("동사 3개 병렬로 압축.", "It saves money, reduces waste and improves staff morale.", "there is / also 제거.", "staff morale", "직원 사기"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:sentence-variety", "grammar:faulty-parallelism", "vocab:concise"],
          prompt: "Write an edited, improved version of an essay paragraph (150–190 words) on the topic 'Should cities ban cars from their centres?' Show good editing: concise wording, sentence variety, parallel structure and no clichés.",
          promptKo: "'도시 중심부에서 자동차를 금지해야 하는가?'에 관한 에세이 단락의 편집된 개정본을 150~190단어로 쓰세요. 짧은 문장으로 강조 1회 이상, 병렬 구조(not only … but also / 같은 형태 3개 나열) 1회 이상, 대조·양보 연결어(however / although / despite / yet) 1회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(not only|both|either|neither)\\b|\\w+ing, \\w+ing,? and \\w+ing|\\w+er, \\w+er,? and \\w+er", label: "병렬 구조" },
            { pattern: "\\b(however|although|despite|yet|nevertheless|while)\\b", label: "대조·양보" },
            { pattern: "(^|[.!?]\\s+)(\\w+\\s+){0,7}\\w+[.!?]", label: "짧은 문장" },
          ],
          sample: "Banning cars from city centres is not only possible but also overdue.\nThe case rests on three benefits. First, cleaner air: traffic is one of the main sources of urban air pollution, and pollution damages lungs, hearts and children's development. Second, safer streets: without cars, pedestrians and cyclists can move freely and without fear. Third, livelier centres: space once given to parking can be turned into parks, markets and cafés.\nCritics argue that shops will suffer if customers cannot drive to them. However, several European cities that have restricted traffic, such as Pontevedra in Spain, report busier streets rather than empty ones. People who walk tend to linger, browse and return.\nThe change will not be painless. Delivery drivers, disabled residents and older people will need exceptions, and public transport will need serious investment. Yet these are problems of design, not reasons for inaction.\nCities were built for people long before they were rebuilt for cars. It is time to give them back.",
          feedback: fb("주장 → 근거 3개(병렬) → 반론과 반박 → 한계 → 짧은 결론.", "It is time to give them back.", "콜론으로 근거 제시.", "problems of design, not reasons for inaction", "실행하지 않을 이유가 아니라 설계의 문제"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Punctuation for effect", titleKo: "효과를 위한 문장 부호",
      objective: "콜론(설명·예고), 세미콜론(밀접한 두 절 연결), 대시(강조·삽입), 괄호(부차 정보)를 의도적으로 사용해 강조와 리듬을 조절합니다.",
      grammarTopicId: "punctuation-for-effect",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:punctuation-for-effect"], prompt: "Which punctuation mark best introduces an explanation or a dramatic reveal?",
          options: [
            { text: "A colon (:)", why: "정답. 앞 내용을 설명·예고." },
            { text: "A comma (,)", why: "쉼표는 약한 연결입니다." },
            { text: "A question mark (?)", why: "물음표는 질문의 끝에 씁니다. 설명이나 극적인 내용을 이끄는 것은 콜론(:)입니다." },
          ],
          answer: 0,
          feedback: fb("colon = '즉, 다음과 같다'.", "There was only one problem: money.", "앞 절은 완전한 문장.", "colon", "콜론"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:punctuation-for-effect"], sentence: "The plan was simple___ the execution was not. (closely linked contrasting clauses)",
          answers: [";", "; "], traps: { ",": "쉼표만으로 두 독립절을 잇는 것은 comma splice입니다." },
          feedback: fb("semicolon = 밀접한 두 독립절.", "The plan was simple; the execution was not.", "comma splice 방지.", "semicolon", "세미콜론"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:punctuation-for-effect"], sentence: "I love London, it is my favourite city.",
          answers: ["I love London; it is my favourite city", "I love London. It is my favourite city", "I love London: it is my favourite city", "I love London - it is my favourite city"],
          feedback: fb("comma splice → ; 또는 .", "I love London; it is my favourite city.", "독립절 + , + 독립절 ✗.", "comma splice", "쉼표 오용"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:punctuation-for-effect"], instruction: "Rewrite using a dash to emphasise the final words.", source: "He had only one goal, which was to win.",
          answers: ["He had only one goal - to win", "He had only one goal — to win", "He had only one goal – to win", "He had one goal - to win", "He had one goal — to win"],
          feedback: fb("dash = 극적 강조.", "He had only one goal — to win.", "관계절 → 대시.", "dash", "대시"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:punctuation-for-effect"], prompt: "What is the effect of brackets in 'The report (all 300 pages of it) arrived on Friday'?",
          options: [
            { text: "They add a side comment, here slightly ironic", why: "정답. 부차 정보·논평." },
            { text: "They mark the most important point", why: "괄호는 오히려 덜 중요한 정보입니다." },
            { text: "They show a quotation", why: "남의 말을 옮길 때는 따옴표를 씁니다. 괄호는 곁들이는 말을 넣습니다." },
          ],
          answer: 0,
          feedback: fb("brackets = 부차 정보, 속삭임.", "(all 300 pages of it)", "대시는 강조, 괄호는 약화.", "brackets", "괄호"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:punctuation-for-effect"], ko: "그녀가 원하는 건 단 하나였다: 평화와 고요.",
          words: ["She", "wanted", "only", "one", "thing:", "peace", "and", "quiet"], answers: ["She wanted only one thing: peace and quiet"],
          feedback: fb("콜론 뒤 예고된 내용.", "She wanted only one thing: peace and quiet.", "peace and quiet = 고정 쌍.", "peace and quiet", "평화와 고요"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:punctuation-for-effect"], source: "회의는 세 시간 동안 계속됐다. 결정된 것은 없었다. (세미콜론으로 연결)",
          answers: ["The meeting lasted three hours; nothing was decided", "The meeting went on for three hours; nothing was decided", "The meeting lasted for three hours; nothing was decided", "The meeting continued for three hours; nothing was decided", "The meeting lasted three hours; nothing had been decided"],
          feedback: fb("세미콜론 = 대조 연결.", "The meeting lasted three hours; nothing was decided.", "but 없이 대조.", "nothing was decided", "아무것도 결정되지 않았다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 8 exam", titleKo: "8단원 시험",
      objective: "C2 8단원의 문체·편집 어휘, 문장 다양성, 병렬 구조, 효과적인 문장 부호, 소리 내어 읽기, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:succinct"], prompt: "A succinct summary is…",
          options: [
            { text: "brief and clear", why: "정답." },
            { text: "long and detailed", why: "succinct는 '간결한'이라 길고 자세하다는 말과 반대입니다." },
            { text: "full of clichés", why: "cliché는 '진부한 표현'입니다. succinct는 짧고 분명하다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("succinct = 간결한.", "a succinct summary", "concise와 유사.", "succinct", "간결한"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:redundant"], sentence: "'Past history' is ___ because history is always in the past.",
          answers: ["redundant", "tautological"], traps: { reductant: "철자는 redundant입니다." },
          feedback: fb("중복 표현.", "'Past history' is redundant.", "end result, free gift.", "redundant", "중복된"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:faulty-parallelism"], sentence: "She is intelligent, hard-working and has a lot of kindness.",
          answers: ["She is intelligent, hard-working and kind"],
          feedback: fb("형용사 3개로 통일.", "She is intelligent, hard-working and kind.", "병렬 = 같은 품사.", "kind", "친절한"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:punctuation-for-effect"], prompt: "Which sentence is a comma splice?",
          options: [
            { text: "It was late, we went home.", why: "정답. 두 독립절을 쉼표로만 연결." },
            { text: "It was late, so we went home.", why: "so로 연결되어 맞습니다." },
            { text: "It was late; we went home.", why: "세미콜론으로 맞습니다." },
          ],
          answer: 0,
          feedback: fb("comma splice.", "It was late; we went home.", ", so / ; / .", "comma splice", "쉼표 오용"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["vocab:wordy"], instruction: "Make it concise.", source: "In spite of the fact that he was tired, he continued working.",
          answers: ["Although he was tired, he kept working", "Although he was tired, he continued working", "Despite being tired, he kept working", "Despite being tired, he continued working", "Though tired, he kept working"],
          feedback: fb("in spite of the fact that → although.", "Although he was tired, he kept working.", "despite + -ing도 가능.", "although", "비록 ~지만"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:sentence-variety"],
          audio: "We had prepared for every possible problem. Except one.",
          options: ["The short second part creates a dramatic surprise.", "The speaker made a grammar mistake.", "The speaker prepared for nothing."], answers: ["The short second part creates a dramatic surprise."],
          feedback: fb("의도적 단편 = 극적 효과.", "we had prePARED for EVery POSSible PROBlem | exCEPT ONE", "fragment for effect.", "except one", "하나만 빼고"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["grammar:faulty-parallelism"], ko: "우리는 더 적게 쓰고, 더 많이 재활용하고, 더 현명하게 사야 한다.",
          words: ["We", "should", "use", "less,", "recycle", "more", "and", "buy", "more", "wisely"], answers: ["We should use less, recycle more and buy more wisely"],
          feedback: fb("동사 + 비교 × 3.", "We should use less, recycle more and buy more wisely.", "리듬 있는 병렬.", "buy wisely", "현명하게 사다"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ORWELL, question: "Which rule concerns active and passive?",
          options: [
            { text: "Rule (iv)", why: "정답." },
            { text: "Rule (ii)", why: "짧은 단어에 관한 규칙입니다." },
            { text: "Rule (v)", why: "외래어·전문어에 관한 규칙입니다." },
          ],
          answer: 0,
          feedback: fb("(iv) Never use the passive where you can use the active.", "능동태 우선.", "단, 규칙 (vi) 참고.", "the active", "능동태"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:proofread", "vocab:rephrase"], source: "제출하기 전에 교정하고, 어색한 문장은 바꿔 써.",
          answers: ["Proofread it before you submit it, and rephrase any awkward sentences", "Before you submit it, proofread it and rephrase any awkward sentences", "Proofread before submitting, and rephrase any awkward sentences", "Proofread it before submitting and rephrase any awkward sentences", "Before submitting, proofread it and rephrase any awkward sentences"],
          feedback: fb("명령문 병렬.", "Proofread it before you submit it, and rephrase any awkward sentences.", "awkward = 어색한.", "awkward sentence", "어색한 문장"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "vocab:tighten"],
          target: "Colleague: Can you look at my introduction? I think it's too long.", promptKo: "구체적이고 건설적인 편집 피드백을 주세요.",
          requirements: [
            { pattern: "\\b(cut|tighten|remove|delete|combine|start with|you could|try)\\b", label: "구체적 제안" },
          ],
          feedback: fb("구체적 행동 제안.", "You could cut the first two sentences and start with your main point.", "start with = 바로 시작하기.", "start with", "~로 시작하다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "sentence-variety",
      level: "C2",
      title: "Sentence variety for rhythm and emphasis",
      titleKo: "리듬과 강조를 위한 문장 다양성",
      concept:
        "같은 길이, 같은 구조(주어 + 동사 + 목적어)의 문장이 계속되면 글이 단조롭고 지루해집니다. 숙련된 작가는 단문·중문·복문을 섞고, 문장 시작 방식(부사구, 전치사구, 분사구, 종속절)을 바꾸며, 긴 문장 뒤에 짧은 문장을 두어 강조를 만듭니다. 문장 다양성은 문법 지식을 문체적 효과로 바꾸는 C2 수준의 핵심 기술입니다.",
      structure: {
        formulas: [
          "길이 대비: 긴 문장 + 짧은 문장 (… for three years. It failed.)",
          "전치사구 시작: Despite the rain, … / After a week of work, …",
          "분사구 시작: Having finished the report, she … (주어 일치 주의)",
          "종속절 시작: Although / When / Because …, 주절",
          "의도적 단편(fragment): Except one. / Not once.",
        ],
        parts: [
          { label: "simple", ko: "단문: 강조, 명료함" },
          { label: "compound / complex", ko: "중문·복문: 관계, 흐름" },
          { label: "opening", ko: "문장 시작 방식의 변화" },
        ],
        wordOrder: "분사구로 문장을 시작할 때는 분사의 주어가 주절의 주어와 같아야 합니다: 'Walking into the room, I smelled coffee.'(○) / 'Walking into the room, the smell of coffee hit me.'(✗, 현수 분사)",
      },
      explanation: [
        {
          heading: "길이의 리듬",
          body:
            "글의 리듬은 문장 길이의 변화에서 나옵니다. 긴 문장은 배경, 과정, 복잡한 관계를 설명하는 데 적합하고, 짧은 문장은 결론, 반전, 감정을 강조하는 데 적합합니다. 'They had planned, prepared and practised for months. Then it rained.'에서 두 번째 문장이 짧기 때문에 반전의 충격이 커집니다. 반대로 짧은 문장만 계속되면 글이 뚝뚝 끊기고 유치하게 느껴지며, 긴 문장만 계속되면 독자가 지칩니다. 소리 내어 읽었을 때 리듬이 단조롭다면 문장 하나를 합치거나 나누어 보세요.",
        },
        {
          heading: "문장 시작 방식 바꾸기",
          body:
            "한국인 학습자의 영어 글은 'I think…', 'The company…', 'It is…'처럼 주어로 시작하는 문장이 연속되는 경우가 많습니다. 전치사구(Despite the rain, After the meeting), 부사(Surprisingly, Eventually), 분사구(Having finished the report), 종속절(Although it was late)로 시작하면 정보의 초점을 조절하고 문장 간 연결을 자연스럽게 만들 수 있습니다. 다만 다양성 자체가 목표가 되어서는 안 되며, 문법적 정확성이 우선입니다. 특히 분사구로 시작할 때 주어가 일치하지 않는 현수 분사(dangling participle)는 흔한 실수이므로 주의해야 합니다.",
        },
        {
          heading: "의도적 단편과 강조",
          body:
            "격식 있는 학술 글에서는 완전한 문장을 쓰는 것이 원칙이지만, 에세이, 칼럼, 연설, 소설에서는 'Except one.'이나 'Not once.' 같은 의도적인 단편(fragment)을 강조 효과로 쓰기도 합니다. 이런 단편은 실수처럼 보이지 않도록 드물게, 분명한 효과를 노릴 때만 사용해야 합니다. 또 같은 구조를 세 번 반복하는 병렬(We came to listen, to learn and to act)이나 질문 후 짧은 답(Was it worth it? Absolutely.)도 리듬을 만드는 장치입니다. 좋은 편집자는 '이 문장이 왜 이 길이인가?'를 늘 묻습니다.",
        },
      ],
      examples: [
        { en: "They had planned, prepared and practised for months. Then it rained.", ko: "그들은 몇 달 동안 계획하고 준비하고 연습했다. 그리고 비가 왔다.", note: "긴 + 짧은" },
        { en: "Despite the rain, the match went ahead as planned.", ko: "비에도 불구하고 경기는 예정대로 진행됐다.", note: "전치사구 시작" },
        { en: "Having finished the report, she sent it to her manager.", ko: "보고서를 끝낸 후 그녀는 그것을 관리자에게 보냈다.", note: "분사구 시작" },
        { en: "We had prepared for every possible problem. Except one.", ko: "우리는 가능한 모든 문제에 대비했다. 하나만 빼고.", note: "의도적 단편" },
        { en: "After a week of non-stop work, they finally met the deadline.", ko: "일주일간 쉬지 않고 일한 끝에 그들은 마침내 마감을 지켰다.", note: "전치사구 시작" },
        { en: "As I walked into the room, the smell of coffee hit me.", ko: "방에 들어서자 커피 냄새가 확 풍겼다.", note: "종속절 시작" },
      ],
      mistakes: [
        { wrong: "Walking into the room, the smell of coffee hit me.", right: "As I walked into the room, the smell of coffee hit me.", why: "현수 분사: 주어 불일치." },
        { wrong: "I went. I saw it. I liked it. I bought it. I went home.", right: "I went in, saw it and liked it so much that I bought it.", why: "단문만 연속하면 단조로움." },
        { wrong: "Although it was late. We continued.", right: "Although it was late, we continued.", why: "종속절만으로는 문장이 아님." },
      ],
      comparison: {
        title: "단조로운 글 vs 다양한 글",
        headers: ["단조로움", "다양성"],
        rows: [
          { a: "The test started. It was hard. I failed.", b: "The test, which I'd prepared for all week, was hard. I failed." },
          { a: "I finished the report. I sent it.", b: "Having finished the report, I sent it." },
          { a: "It rained. The match continued.", b: "Despite the rain, the match continued." },
          { a: "The machine broke on the last day and everything was lost.", b: "On the last day, the machine broke. Everything was lost." },
        ],
        summary: "길이와 시작 방식을 섞되, 문법 정확성과 의도된 효과를 먼저 생각하세요.",
      },
    },
    {
      id: "faulty-parallelism",
      level: "C2",
      title: "Parallelism and faulty parallelism",
      titleKo: "병렬 구조와 깨진 병렬 구조",
      concept:
        "병렬 구조(parallelism)란 나열되거나 비교되는 요소들을 같은 문법 형태로 맞추는 것입니다. 'hiking, swimming and cycling'(모두 -ing), 'to listen, to learn and to act'(모두 to 부정사), 'not only faster but also cheaper'(비교급 + 비교급)처럼 형태가 일치하면 글이 명확하고 리듬감 있게 읽힙니다. 형태가 섞인 깨진 병렬 구조(faulty parallelism)는 문법 오류로 간주되며 글의 신뢰도를 떨어뜨립니다.",
      structure: {
        formulas: [
          "나열: A, B and C (같은 품사·형태)",
          "상관접속사: not only A but also B / either A or B / neither A nor B / both A and B",
          "비교: A rather than B / more A than B (같은 형태)",
          "반복 강조: to A, to B and to C / We will … , we will … , we will …",
        ],
        parts: [
          { label: "list", ko: "나열 요소의 형태 통일" },
          { label: "correlative", ko: "상관접속사 뒤 형태 통일" },
          { label: "rhetoric", ko: "반복을 통한 리듬과 힘" },
        ],
        wordOrder: "상관접속사는 병렬 요소 바로 앞에 둡니다: 'You can pay either online or at the office.'(either 뒤 online, or 뒤 at the office → 모두 장소 부사). 'You can either pay online or at the office'는 either 뒤가 동사, or 뒤가 전치사구라 어긋납니다.",
      },
      explanation: [
        {
          heading: "나열에서의 병렬",
          body:
            "세 가지 이상을 나열할 때 가장 흔한 실수는 마지막 요소의 형태를 바꾸는 것입니다. 'The job involves writing reports, attending meetings and to manage a team'에서 to manage는 앞의 -ing 형태와 맞지 않습니다. 'She is intelligent, hard-working and has a lot of kindness'도 형용사 두 개 뒤에 동사구가 와서 어색합니다: 'intelligent, hard-working and kind'로 고칩니다. 긴 문장을 쓸 때는 나열의 첫 요소를 확인하고, 이후 요소가 모두 같은 형태인지 점검하는 습관을 들이면 좋습니다.",
        },
        {
          heading: "상관접속사와 비교 구문",
          body:
            "not only … but also, either … or, neither … nor, both … and 같은 상관접속사는 짝을 이루는 두 부분이 같은 문법 형태여야 합니다. 'not only faster but also cheaper'(비교급 + 비교급)는 맞지만 'not only faster but also it costs less'는 어긋납니다. 이때 상관접속사의 위치가 중요합니다. 'You can either pay online or by visiting the office'는 either 뒤가 동사(pay), or 뒤가 전치사구(by visiting)라 균형이 맞지 않으므로 'You can pay either online or at the office'처럼 either의 위치를 옮겨 고칩니다.",
        },
        {
          heading: "수사적 효과",
          body:
            "병렬 구조는 단지 문법 규칙이 아니라 강력한 수사 장치입니다. 'We came to listen, to learn and to act'처럼 같은 형태를 반복하면 리듬이 생기고 메시지가 기억에 남습니다. 유명한 연설과 슬로건에 병렬 구조가 많은 이유입니다. 에세이에서도 근거를 'First, cleaner air… Second, safer streets… Third, livelier centres'처럼 같은 형태로 제시하면 구조가 분명해집니다. 다만 너무 기계적인 반복은 오히려 인위적으로 느껴질 수 있으므로, 핵심 주장이나 결론처럼 강조가 필요한 곳에 사용하는 것이 효과적입니다.",
        },
      ],
      examples: [
        { en: "She likes hiking, swimming and cycling.", ko: "그녀는 하이킹, 수영, 자전거 타기를 좋아한다.", note: "-ing 나열" },
        { en: "The new system is not only faster but also cheaper.", ko: "새 시스템은 더 빠를 뿐 아니라 더 저렴하다.", note: "not only … but also" },
        { en: "You can pay either online or at the office.", ko: "온라인이나 사무실에서 지불할 수 있다.", note: "either … or" },
        { en: "We came to listen, to learn and to act.", ko: "우리는 듣고, 배우고, 행동하기 위해 왔다.", note: "수사적 반복" },
        { en: "Good writing is clear, concise and honest.", ko: "좋은 글은 명확하고 간결하고 정직하다.", note: "형용사 나열" },
        { en: "The course teaches students to think critically, write clearly and speak confidently.", ko: "그 강좌는 비판적 사고, 명확한 글쓰기, 자신 있는 말하기를 가르친다.", note: "동사구 나열" },
      ],
      mistakes: [
        { wrong: "The job involves writing reports, attending meetings and to manage a team.", right: "The job involves writing reports, attending meetings and managing a team.", why: "-ing로 통일." },
        { wrong: "You can either pay online or by visiting the office.", right: "You can pay either online or at the office.", why: "either/or 뒤 형태 일치." },
        { wrong: "She is intelligent, hard-working and has a lot of kindness.", right: "She is intelligent, hard-working and kind.", why: "형용사로 통일." },
      ],
      comparison: {
        title: "깨진 병렬 vs 바른 병렬",
        headers: ["깨진 병렬", "바른 병렬"],
        rows: [
          { a: "hiking, swimming and to cycle", b: "hiking, swimming and cycling" },
          { a: "not only fast but also it is cheap", b: "not only fast but also cheap" },
          { a: "either by bus or walking", b: "either by bus or on foot" },
          { a: "to think, writing and speak", b: "to think, write and speak" },
        ],
        summary: "나열과 상관접속사에서 첫 요소의 형태를 끝까지 유지하세요.",
      },
    },
    {
      id: "punctuation-for-effect",
      level: "C2",
      title: "Punctuation for effect",
      titleKo: "효과를 위한 문장 부호 (콜론, 세미콜론, 대시, 괄호)",
      concept:
        "문장 부호는 단순한 규칙이 아니라 리듬과 강조를 조절하는 도구입니다. 콜론(:)은 앞 내용을 설명하거나 예고한 것을 드러내고, 세미콜론(;)은 밀접하게 관련된 두 독립절을 잇습니다. 대시(—)는 강조하거나 극적인 멈춤을 만들고, 괄호( )는 부차적인 정보나 속삭이듯 덧붙이는 논평을 담습니다. 쉼표만으로 두 독립절을 잇는 comma splice는 피해야 합니다.",
      structure: {
        formulas: [
          "colon: 완전한 절 + : + 설명·목록·예고된 내용 (There was one problem: money.)",
          "semicolon: 독립절 + ; + 독립절 (The plan was simple; the execution was not.)",
          "dash: 강조·극적 멈춤 (He had one goal — to win.) / 삽입 (— as expected —)",
          "brackets: 부차 정보·논평 (The report (all 300 pages of it) arrived.)",
          "comma splice ✗: I love London, it is my favourite city.",
        ],
        parts: [
          { label: "colon", ko: "설명·예고: '즉'" },
          { label: "semicolon", ko: "밀접한 두 절: 마침표보다 약하고 쉼표보다 강함" },
          { label: "dash / brackets", ko: "강조 / 약화" },
        ],
        wordOrder: "콜론 앞은 반드시 완전한 문장이어야 합니다: 'The ingredients are: flour, eggs…'보다 'You need three ingredients: flour, eggs and milk.'가 더 정확합니다. 세미콜론 뒤의 however는 'The plan was good; however, it failed.'처럼 쉼표와 함께 씁니다.",
      },
      explanation: [
        {
          heading: "콜론과 세미콜론",
          body:
            "콜론은 '다음과 같다', '즉'이라는 신호입니다. 'There was only one problem: money.'처럼 앞에서 궁금증을 만들고 뒤에서 답을 주면 극적인 효과가 생깁니다. 세미콜론은 두 독립절이 의미상 밀접하게 연결되어 있을 때, 특히 대조나 균형을 보여 줄 때 씁니다: 'The plan was simple; the execution was not.' 마침표로 나누면 두 문장이 분리되고, 쉼표로 이으면 comma splice라는 오류가 됩니다. 세미콜론은 학술 글과 격식 있는 에세이에서 세련된 느낌을 주지만 남용하면 글이 무거워지므로 한 단락에 한두 번 정도가 적당합니다.",
        },
        {
          heading: "대시와 괄호: 강조와 약화",
          body:
            "대시와 괄호는 모두 삽입 정보를 담을 수 있지만 효과가 반대입니다. 대시는 정보를 앞으로 끌어내 강조합니다: 'He had only one goal — to win.' 괄호는 정보를 뒤로 물려 '덧붙이자면'이라는 느낌을 줍니다: 'The report (all 300 pages of it) arrived on Friday.' 이 예에서 괄호 속 논평은 약간 반어적인 유머를 더합니다. 영국 영어에서는 띄어 쓴 en dash(–)를, 미국 영어에서는 붙여 쓴 em dash(—)를 흔히 씁니다. 격식 높은 학술 글에서는 대시를 남용하지 않는 것이 좋습니다.",
        },
        {
          heading: "comma splice 피하기",
          body:
            "한국인 학습자에게 가장 흔한 문장 부호 오류는 comma splice, 즉 두 독립절을 쉼표 하나로 잇는 것입니다. 'I love London, it is my favourite city.'는 영어에서 오류로 간주됩니다. 고치는 방법은 네 가지입니다: 마침표로 나누기(I love London. It is…), 세미콜론 쓰기(I love London; it is…), 접속사 추가하기(I love London because it is…), 콜론이나 대시로 설명 관계 드러내기(I love London: it is…). 어떤 방법을 고르느냐에 따라 두 절의 관계와 리듬이 달라지므로, 원하는 효과에 맞게 선택하는 것이 C2 수준의 문체 감각입니다.",
        },
      ],
      examples: [
        { en: "There was only one problem: money.", ko: "문제는 단 하나였다: 돈.", note: "colon" },
        { en: "The plan was simple; the execution was not.", ko: "계획은 단순했다; 실행은 그렇지 않았다.", note: "semicolon" },
        { en: "He had only one goal — to win.", ko: "그에게는 오직 하나의 목표가 있었다 — 이기는 것.", note: "dash" },
        { en: "The report (all 300 pages of it) arrived on Friday.", ko: "보고서(무려 300쪽짜리)가 금요일에 도착했다.", note: "brackets" },
        { en: "The meeting lasted three hours; nothing was decided.", ko: "회의는 세 시간 계속됐고, 결정된 건 없었다.", note: "semicolon" },
        { en: "She wanted only one thing: peace and quiet.", ko: "그녀가 원한 건 하나였다: 평화와 고요.", note: "colon" },
      ],
      mistakes: [
        { wrong: "I love London, it is my favourite city.", right: "I love London; it is my favourite city.", why: "comma splice." },
        { wrong: "The plan was good; however it failed.", right: "The plan was good; however, it failed.", why: "however 뒤 쉼표." },
        { wrong: "You need: flour, eggs and milk.", right: "You need three things: flour, eggs and milk.", why: "콜론 앞은 완전한 절." },
      ],
      comparison: {
        title: "문장 부호별 효과",
        headers: ["부호", "효과와 예"],
        rows: [
          { a: "colon (:)", b: "설명·예고: There was one problem: money." },
          { a: "semicolon (;)", b: "밀접한 대조: Simple plan; difficult execution." },
          { a: "dash (—)", b: "강조·극적 멈춤: one goal — to win" },
          { a: "brackets ( )", b: "부차·논평: (all 300 pages of it)" },
        ],
        summary: "대시는 크게, 괄호는 작게 말합니다. 쉼표 하나로 두 문장을 잇지 마세요.",
      },
    },
  ],
  pron: [
    {
      id: "reading-drafts-aloud",
      level: "C2",
      title: "Reading drafts aloud",
      titleKo: "초고 소리 내어 읽기 (문장 부호와 멈춤)",
      sounds: [
        { symbol: ", → |", label: "쉼표: 짧은 멈춤" },
        { symbol: "; → ||", label: "세미콜론: 중간 멈춤" },
        { symbol: ": → ||↗", label: "콜론: 멈춤 + 예고" },
        { symbol: "— → ||!", label: "대시: 극적 멈춤" },
        { symbol: "( ) → ↓", label: "괄호: 낮고 빠르게" },
      ],
      mouth:
        "자기 글을 읽을 때도 발표하듯 입을 충분히 움직여 또박또박 읽습니다. 눈으로만 읽으면 뇌가 의도한 문장을 자동으로 보완해 빠진 단어, 반복된 단어, 어색한 소리 반복을 놓칩니다. 소리를 내면 입과 귀가 이런 문제를 잡아냅니다.",
      voicing:
        "문장 부호에 맞추어 멈춤의 길이를 다르게 합니다: 쉼표는 짧게, 세미콜론과 콜론은 조금 길게, 마침표와 대시는 더 길게. 괄호 안 내용은 음높이를 낮추고 약간 빠르게 읽어 부차적 정보임을 표시합니다. 한 문장을 한 호흡에 읽기 어렵다면 문장이 너무 길다는 신호입니다.",
      koreanDifficulty:
        "한국인 학습자는 영어 글을 쓸 때 눈으로만 검토하는 경우가 많아, 관사 누락, 단수·복수 불일치, 같은 단어 반복을 놓치기 쉽습니다. 또 소리 내어 읽을 때 문장 부호를 무시하고 같은 속도로 읽으면 글의 리듬 문제를 발견할 수 없습니다. 녹음 후 다시 듣는 방법도 효과적입니다.",
      stress:
        "편집을 위해 읽을 때는 각 문장의 핵심 정보에 강세를 두어 봅니다. 강세를 어디에 둘지 분명하지 않다면 문장의 초점이 흐릿하다는 신호일 수 있습니다. 대조 구조에서는 대조어에 강세: 'The PLAN was simple; the exeCUtion was NOT.'",
      linking:
        "자연스럽게 연결되지 않고 혀가 꼬이는 구간(She sells sea shells…)은 독자에게도 어색하게 느껴집니다. 같은 자음이나 비슷한 소리가 연속되면 단어를 바꾸는 것을 고려하세요.",
      intonation:
        "콜론 앞은 약간 올리거나 평평하게 유지해 예고 느낌을 주고, 콜론 뒤의 핵심어는 내려서 확정합니다: 'There was only one thing left to do → | start aGAIN ↘.' 대시 뒤의 강조어는 높게 시작해 떨어뜨립니다.",
      examples: [
        { word: "concise", ipa: "/kənˈsaɪs/", ko: "간결한" },
        { word: "verbose", ipa: "/vɜːˈbəʊs/", ko: "장황한" },
        { word: "succinct", ipa: "/səkˈsɪŋkt/", ko: "간결한" },
        { word: "cliché", ipa: "/ˈkliːʃeɪ/", ko: "상투어" },
        { word: "eloquent", ipa: "/ˈeləkwənt/", ko: "유창한" },
        { word: "clarity", ipa: "/ˈklærəti/", ko: "명료함" },
        { word: "redundant", ipa: "/rɪˈdʌndənt/", ko: "중복된" },
        { word: "semicolon", ipa: "/ˌsemiˈkəʊlən/", ko: "세미콜론" },
        { word: "parenthesis", ipa: "/pəˈrenθəsɪs/", ko: "괄호, 삽입구" },
        { word: "proofread", ipa: "/ˈpruːfriːd/", ko: "교정하다" },
        { word: "parallelism", ipa: "/ˈpærəlelɪzəm/", ko: "병렬 구조" },
      ],
    },
  ],
  vocab: [
    {
      id: "concise", word: "concise", ko: "간결한", ipa: "/kənˈsaɪs/", pos: "adjective", level: "C2",
      examples: [
        { en: "Keep your summary short and concise.", ko: "요약을 짧고 간결하게 하세요." },
        { en: "Please make the draft more concise.", ko: "초안을 더 간결하게 해 주세요." },
      ],
      synonyms: ["succinct", "brief", "to the point"], antonyms: ["verbose", "wordy", "long-winded"], collocations: ["clear and concise", "a concise summary"],
      mistake: "precise(정확한)와 혼동 주의.",
      usage: "필요한 내용을 적은 단어로 명확하게 표현한.",
    },
    {
      id: "verbose", word: "verbose", ko: "장황한", ipa: "/vɜːˈbəʊs/", pos: "adjective", level: "C2",
      examples: [
        { en: "The report is far too verbose.", ko: "그 보고서는 너무 장황하다." },
        { en: "His verbose style tires readers.", ko: "그의 장황한 문체는 독자를 지치게 한다." },
      ],
      synonyms: ["wordy", "long-winded", "rambling"], antonyms: ["concise", "succinct"], collocations: ["overly verbose", "a verbose style"],
      mistake: "부정적 평가어.",
      usage: "필요 이상으로 말이나 글이 많은.",
    },
    {
      id: "succinct", word: "succinct", ko: "간결한, 간명한", ipa: "/səkˈsɪŋkt/", pos: "adjective", level: "C2",
      examples: [
        { en: "His answer was succinct and to the point.", ko: "그의 답변은 간결하고 핵심을 찔렀다." },
        { en: "Write a succinct summary of the article.", ko: "기사를 간결하게 요약하세요." },
      ],
      synonyms: ["concise", "brief", "pithy"], antonyms: ["verbose", "rambling"], collocations: ["a succinct summary", "succinctly put"],
      mistake: "발음 /səkˈsɪŋkt/ (cc = /ks/).",
      usage: "짧으면서도 분명한.",
    },
    {
      id: "cliche", word: "cliché", ko: "상투어, 진부한 표현", ipa: "/ˈkliːʃeɪ/", pos: "noun", level: "C2",
      examples: [
        { en: "'At the end of the day' is a tired cliché.", ko: "'결국에는'은 진부한 상투어다." },
        { en: "Avoid clichés in your personal statement.", ko: "자기소개서에서 상투어를 피하세요." },
      ],
      synonyms: ["platitude", "stock phrase", "commonplace"], antonyms: ["original expression"], collocations: ["a tired cliché", "avoid clichés", "clichéd"],
      mistake: "프랑스어 차용, é 생략해 cliche로도 씀.",
      usage: "너무 많이 써서 신선함을 잃은 표현.",
    },
    {
      id: "eloquent", word: "eloquent", ko: "웅변의, 설득력 있는", ipa: "/ˈeləkwənt/", pos: "adjective", level: "C2",
      examples: [
        { en: "She gave an eloquent speech.", ko: "그녀는 감동적인 연설을 했다." },
        { en: "His silence was more eloquent than words.", ko: "그의 침묵은 말보다 더 많은 것을 전했다." },
      ],
      synonyms: ["articulate", "persuasive", "expressive"], antonyms: ["inarticulate"], collocations: ["an eloquent speech", "eloquent testimony"],
      mistake: "elegant(우아한)와 구별.",
      usage: "말이나 글이 유창하고 감동적이며 설득력 있는.",
    },
    {
      id: "clarity", word: "clarity", ko: "명료함, 명확성", ipa: "/ˈklærəti/", pos: "noun", level: "C2",
      examples: [
        { en: "The editor praised the clarity of her argument.", ko: "편집자는 그녀 주장의 명료함을 칭찬했다." },
        { en: "For clarity, I've added headings.", ko: "명확성을 위해 제목을 추가했다." },
      ],
      synonyms: ["clearness", "lucidity", "precision"], antonyms: ["vagueness", "ambiguity"], collocations: ["for clarity", "clarity of thought"],
      mistake: "clearness보다 clarity가 일반적.",
      usage: "이해하기 쉽고 분명한 성질.",
    },
    {
      id: "redundant", word: "redundant", ko: "불필요한, 중복된; 해고된", ipa: "/rɪˈdʌndənt/", pos: "adjective", level: "C2",
      examples: [
        { en: "'Free' is redundant in 'a free gift'.", ko: "'free gift'에서 free는 불필요하다." },
        { en: "Two hundred workers were made redundant.", ko: "200명의 노동자가 정리 해고되었다." },
      ],
      synonyms: ["unnecessary", "superfluous", "tautological"], antonyms: ["essential", "necessary"], collocations: ["redundant words", "be made redundant"],
      mistake: "영국 영어에서 '정리 해고된'의 뜻도 있음.",
      usage: "필요 없거나 이미 표현된 것을 반복하는.",
    },
    {
      id: "wordy", word: "wordy", ko: "말이 많은, 장황한", ipa: "/ˈwɜːdi/", pos: "adjective", level: "C2",
      examples: [
        { en: "'Due to the fact that' is a wordy way of saying 'because'.", ko: "'due to the fact that'은 because를 장황하게 말한 것이다." },
        { en: "The contract is wordy and hard to follow.", ko: "그 계약서는 장황하고 이해하기 어렵다." },
      ],
      synonyms: ["verbose", "long-winded"], antonyms: ["concise", "succinct"], collocations: ["wordy phrases", "a wordy explanation"],
      mistake: "verbose보다 일상적.",
      usage: "필요 이상으로 단어가 많은.",
    },
    {
      id: "padding", word: "padding", ko: "군더더기, 채우기용 말", ipa: "/ˈpædɪŋ/", pos: "noun", level: "C2",
      examples: [
        { en: "The first paragraph is just padding.", ko: "첫 단락은 그냥 군더더기다." },
        { en: "Cut the padding and get to the point.", ko: "군더더기를 빼고 본론으로 들어가라." },
      ],
      synonyms: ["filler", "waffle", "verbiage"], antonyms: ["substance"], collocations: ["cut the padding", "pure padding"],
      mistake: "원래 뜻은 '충전재, 패딩'.",
      usage: "길이만 늘리고 내용은 없는 말이나 글.",
    },
    {
      id: "tighten", word: "tighten (up)", ko: "다듬다, 탄탄하게 줄이다", ipa: "/ˈtaɪtn/", pos: "verb", level: "C2",
      examples: [
        { en: "You need to tighten up the conclusion.", ko: "결론을 좀 더 탄탄하게 다듬어야 해." },
        { en: "Cutting the redundant words will tighten the sentence.", ko: "중복된 단어를 빼면 문장이 탄탄해질 것이다." },
      ],
      synonyms: ["trim", "condense", "streamline"], antonyms: ["pad out", "expand"], collocations: ["tighten up the writing", "tighten the argument"],
      mistake: "형용사 tight → 동사 tighten.",
      usage: "글이나 주장을 군더더기 없이 단단하게 만들다.",
    },
    {
      id: "rephrase", word: "rephrase", ko: "바꿔 말하다", ipa: "/ˌriːˈfreɪz/", pos: "verb", level: "C2",
      examples: [
        { en: "Could you rephrase this sentence more clearly?", ko: "이 문장을 더 명확하게 바꿔 말해 줄래요?" },
        { en: "Let me rephrase the question.", ko: "질문을 바꿔서 해 볼게요." },
      ],
      synonyms: ["reword", "paraphrase", "put differently"], antonyms: [], collocations: ["let me rephrase that", "rephrase a sentence"],
      mistake: "re + phrase.",
      usage: "같은 뜻을 다른 단어나 구조로 표현하다.",
    },
    {
      id: "proofread", word: "proofread", ko: "교정하다", ipa: "/ˈpruːfriːd/", pos: "verb", level: "C2",
      examples: [
        { en: "Always proofread your essay before you submit it.", ko: "제출 전에 항상 에세이를 교정하라." },
        { en: "I proofread it twice and still missed a typo.", ko: "두 번 교정했는데도 오타를 놓쳤다." },
      ],
      synonyms: ["check", "edit", "review"], antonyms: [], collocations: ["proofread carefully", "a proofreader"],
      mistake: "과거·과거분사도 proofread (/-red/).",
      usage: "철자, 문법, 문장 부호 오류를 찾아 고치다.",
    },
  ],
};
