import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u12";

const COMMA_CASE =
  "The five-million-dollar comma\nIn the US state of Maine, employers must pay workers extra for overtime, but the law lists some activities that are exempt. At the time of a famous court case, the exemption covered: 'The canning, processing, preserving, freezing, drying, marketing, storing, packing for shipment or distribution of' certain foods, including dairy products.\nA group of delivery drivers for Oakhurst Dairy argued that they should receive overtime pay. Their case depended on the end of that list. There is no comma after 'packing for shipment'. Read one way, 'packing for shipment or distribution' is a single activity: packing goods, whether for shipment or for distribution. Since the drivers distributed milk but did not pack it, they would not be exempt. Read the other way, 'distribution' is a separate item on the list, and the drivers' work would be exempt.\nThe company argued for the second reading, pointing out that the state's own drafting guidelines advised against using a serial comma, the optional comma before 'and' or 'or' at the end of a list. The drivers argued for the first reading.\nIn 2017, a federal appeals court sided with the drivers. The judge noted that the law was ambiguous and that, under Maine law, ambiguities in such employment laws should be resolved in favour of workers. In 2018, the dairy agreed to a settlement of five million dollars. Maine's legislature later rewrote the law, replacing the commas with semicolons to make the list clear.\nThe case is now often cited, by lawyers and grammar enthusiasts alike, as proof that punctuation is not a trivial matter. When a sentence can be read in two ways, someone, sooner or later, will read it in the way you did not intend.";

export const c2u12: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Words about ambiguity", titleKo: "모호성 관련 어휘",
      objective: "의미의 모호함과 명확화를 이야기할 때 쓰는 어휘(ambiguous, equivocal, misconstrue, wording, clarify, open-ended)를 익힙니다.",
      vocabIds: ["ambiguous", "equivocal", "misconstrue", "wording", "clarify", "open-ended"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:ambiguous"], prompt: "A sentence that can be understood in two different ways is ___.",
          options: [
            { text: "ambiguous", why: "정답. 두 가지 이상으로 해석 가능한." },
            { text: "ambitious", why: "ambitious는 야심 있는입니다." },
            { text: "anonymous", why: "anonymous는 익명의입니다." },
          ],
          answer: 0,
          feedback: fb("ambiguous = 중의적인.", "The sentence is ambiguous.", "명사 ambiguity.", "ambiguous", "모호한"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:clarify"], sentence: "Could you ___ what you mean by 'soon'? Is it days or weeks?",
          answers: ["clarify", "explain", "specify"], traps: { clear: "clear는 형용사·동사(치우다)이고, 의미를 분명히 하다는 clarify.", clarity: "clarity는 명사입니다." },
          feedback: fb("clarify = 명확히 하다.", "Could you clarify what you mean?", "명사 clarification.", "clarify", "명확히 하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:equivocal"], prompt: "'The minister gave an equivocal answer.' The answer was…",
          options: [
            { text: "deliberately unclear, avoiding a firm position", why: "정답." },
            { text: "very honest and direct", why: "equivocal은 '애매한'이라 솔직하고 분명하다는 말과 반대입니다." },
            { text: "extremely long", why: "길이와는 관계가 없습니다. 일부러 두 가지로 들리게 애매하게 말했다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("equivocal = 애매한 (종종 의도적).", "an equivocal answer", "unequivocal = 명백한.", "equivocal", "애매모호한"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:misconstrue"], sentence: "Her joke was misconstrued like an insult.",
          answers: ["Her joke was misconstrued as an insult"],
          feedback: fb("misconstrue A as B.", "Her joke was misconstrued as an insult.", "as + 명사.", "misconstrue as", "~로 오해하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:wording"], sentence: "The meaning of the contract depends on its exact ___.",
          answers: ["wording", "phrasing"], traps: { words: "정확한 표현 방식은 wording.", word: "the exact wording이 정형." },
          feedback: fb("wording = 표현, 문구.", "the exact wording of the contract", "셀 수 없는 명사.", "wording", "문구"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:open-ended"], ko: "그 계약은 종료일이 정해지지 않았다.",
          words: ["The", "contract", "is", "open-ended,", "with", "no", "fixed", "end", "date"], answers: ["The contract is open-ended, with no fixed end date"],
          feedback: fb("open-ended = 끝이 정해지지 않은.", "The contract is open-ended.", "open-ended question = 열린 질문.", "open-ended", "제한 없는"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ambiguous", "vocab:clarify"], source: "그 문구가 모호하니 의미를 분명히 해 주시겠어요?",
          answers: ["The wording is ambiguous, so could you clarify the meaning?", "The wording is ambiguous; could you clarify what it means?", "That wording is ambiguous, so could you clarify the meaning?", "The phrase is ambiguous, so could you clarify the meaning?", "The wording is ambiguous. Could you clarify the meaning?"],
          feedback: fb("ambiguous + clarify.", "The wording is ambiguous, so could you clarify the meaning?", "정중한 명확화 요청.", "clarify the meaning", "의미를 분명히 하다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Structural ambiguity", titleKo: "구조적 중의성",
      objective: "수식어의 위치(I saw the man with the telescope), 수식 범위(old men and women), 명사 나열(French history teacher)에서 생기는 구조적 중의성을 찾아내고, 어순 변경·하이픈·관계절로 해소합니다.",
      grammarTopicId: "structural-ambiguity",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:structural-ambiguity"], prompt: "'I saw the man with the telescope.' Why is this ambiguous?",
          options: [
            { text: "'with the telescope' could describe how I saw or which man", why: "정답. 전치사구의 수식 대상이 둘." },
            { text: "'saw' could mean cutting wood", why: "가능은 하지만 핵심 중의성은 구조입니다." },
            { text: "It isn't ambiguous", why: "두 해석이 가능합니다." },
          ],
          answer: 0,
          feedback: fb("PP attachment 중의성.", "I used the telescope / The man had the telescope", "수식 대상 명확히.", "structural ambiguity", "구조적 중의성"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:structural-ambiguity"], sentence: "To show that the teacher is French (not that she teaches French history): 'a French ___-teacher' is unclear, so write 'a history teacher ___ is French'.",
          answers: ["who"], traps: { which: "사람에는 who.", whose: "관계대명사 주격 who." },
          feedback: fb("관계절로 해소.", "a history teacher who is French", "French history teacher는 중의적.", "who is French", "프랑스인인"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:structural-ambiguity"], sentence: "We only sell fresh fish and chips. (meaning: only the fish is fresh)",
          answers: ["We sell chips and fresh fish", "We only sell chips and fresh fish", "We sell fresh fish, and chips"],
          feedback: fb("수식 범위 조정: fresh를 fish 바로 앞에.", "We sell chips and fresh fish.", "어순으로 범위 표시.", "scope of modification", "수식 범위"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:structural-ambiguity"], instruction: "Rewrite to show that only the men are old.", source: "The charity helps old men and women.",
          answers: ["The charity helps women and old men", "The charity helps old men and women of all ages", "The charity helps women and elderly men", "The charity helps old men, and women of all ages"],
          feedback: fb("수식어 범위 명확화.", "The charity helps women and old men.", "어순 교체.", "old men and women", "중의적 수식"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:structural-ambiguity"], prompt: "Which headline is ambiguous?",
          options: [
            { text: "Police help dog bite victim", why: "정답. 개를 돕는? 개에 물린 피해자를 돕는?" },
            { text: "Police help a victim who was bitten by a dog", why: "who was bitten by a dog로 누가 물렸는지 분명합니다. 중의적인 것은 help dog bite로 읽힐 수 있는 제목입니다." },
            { text: "Dog bites man; police help", why: "세미콜론이 문장을 나누어 분명합니다. 중의적인 것은 help dog bite로 읽힐 수 있는 제목입니다." },
          ],
          answer: 0,
          feedback: fb("헤드라인 문법의 중의성.", "Police help dog bite victim", "관사·동사 생략이 원인.", "headline ambiguity", "제목 중의성"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:structural-ambiguity"], ko: "망원경을 가지고 나는 그 남자를 보았다. (중의성 없이)",
          words: ["Using", "the", "telescope,", "I", "saw", "the", "man"], answers: ["Using the telescope, I saw the man"],
          feedback: fb("분사구를 앞으로 → 수단 명확.", "Using the telescope, I saw the man.", "어순 이동으로 해소.", "using", "~을 사용해"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:structural-ambiguity"], source: "나는 꽃을 든 여자에게 말을 걸었다. (여자가 꽃을 들고 있음)",
          answers: ["I spoke to the woman who was holding flowers", "I talked to the woman who was holding the flowers", "I spoke to the woman who was carrying flowers", "I approached the woman who was holding flowers and spoke to her", "I spoke to the woman who had flowers in her hand"],
          feedback: fb("관계절로 수식 대상 명확화.", "I spoke to the woman who was holding flowers.", "with flowers는 중의적일 수 있음.", "who was holding", "들고 있던"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: stress that changes meaning", titleKo: "발음: 의미를 바꾸는 강세",
      objective: "같은 문장에서 강세 위치를 바꾸면 함축 의미가 달라지는 것(I didn't say she stole the money)과, 복합어와 구의 강세 차이(a GREENhouse / a green HOUSE)를 연습합니다.",
      pronunciationId: "meaning-changing-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:meaning-changing-stress"], prompt: "'I didn't say SHE stole the money.' What does the stress suggest?",
          options: [
            { text: "Someone else stole it", why: "정답. she에 강세 = 다른 사람." },
            { text: "I wrote it instead of saying it", why: "그것은 SAY에 강세를 둘 때입니다." },
            { text: "She borrowed it", why: "그것은 STOLE에 강세를 둘 때입니다." },
          ],
          answer: 0,
          feedback: fb("강세 = 대조 초점.", "i didn't say SHE stole the money (someone else did)", "7가지 의미 연습의 고전.", "contrastive focus", "대조 초점"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:meaning-changing-stress", "speaking"],
          target: "I didn't say she stole the money. I said she borrowed it.",
          feedback: fb("STOLE vs BORROWED 대조.", "i didn't say she STOLE the money | i said she BORrowed it", "대조어 모두 강세.", "borrow", "빌리다"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:meaning-changing-stress", "listening"],
          audio: "We grow tomatoes in a greenhouse.",
          options: ["A glass building for plants (GREENhouse)", "A house painted green (green HOUSE)", "A garden shed"], answers: ["A glass building for plants (GREENhouse)"],
          feedback: fb("복합어 = 앞 강세.", "we GROW toMAtoes in a GREENhouse", "구(green HOUSE)는 뒤 강세.", "greenhouse", "온실"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:meaning-changing-stress"], prompt: "'a BLACKbird' vs 'a black BIRD'. What is the difference?",
          options: [
            { text: "A specific species vs any bird that is black", why: "정답. 복합어 vs 형용사+명사." },
            { text: "There is no difference", why: "강세로 의미가 달라집니다." },
            { text: "One is plural", why: "둘 다 a가 붙은 단수입니다. 강세가 앞에 오면 새의 종류, 뒤에 오면 '검은 새'입니다." },
          ],
          answer: 0,
          feedback: fb("compound vs phrase.", "a BLACKbird / a black BIRD", "WHITE house vs the White HOUSE.", "blackbird", "검은지빠귀"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:meaning-changing-stress", "speaking"],
          target: "I asked for the red file, not the blue one.",
          feedback: fb("대조 형용사에 강세.", "i asked for the RED file | NOT the BLUE one", "one은 약하게.", "not the blue one", "파란 것 말고"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:meaning-changing-stress", "listening"],
          audio: "I thought the meeting was on Tuesday.",
          answers: ["I thought the meeting was on Tuesday.", "I thought the meeting was on Tuesday", "i thought the meeting was on tuesday"],
          feedback: fb("THOUGHT 강세 = 예상이 틀렸다.", "i THOUGHT the meeting was on TUESday", "강세에 따라 함축 변화.", "I thought", "~인 줄 알았는데"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Clarify meaning", titleKo: "말하기: 의미 명확히 하기",
      objective: "상대의 모호한 말을 확인하고(Do you mean … or …?), 자신의 모호한 말을 바로잡는(What I meant was …) 명확화 표현을 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:clarify"],
          target: "Sorry, do you mean this Friday or next Friday?",
          feedback: fb("선택지 제시형 확인.", "SORry | do you MEAN THIS FRIday | or NEXT FRIday", "대조어 강세.", "do you mean … or …", "~라는 뜻인가요, …인가요"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:clarify"],
          target: "Colleague: Let's meet after the meeting with the client in the café.", promptKo: "모호한 부분을 확인하는 질문을 하세요 (do you mean / just to clarify / are you saying).",
          requirements: [
            { pattern: "\\b(do you mean|just to clarify|are you saying|so you mean|to be clear|which)\\b", label: "확인 질문" },
          ],
          feedback: fb("구조적 중의성 확인.", "Just to clarify, is the client meeting in the café, or are we meeting in the café afterwards?", "or로 두 해석 제시.", "just to clarify", "확실히 하자면"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:misconstrue"],
          target: "Friend: So you think my idea is bad?", promptKo: "오해를 바로잡으세요 (that's not what I meant / what I meant was).",
          requirements: [
            { pattern: "\\b(not what i meant|what i meant was|i didn't mean|let me rephrase|i meant)\\b", label: "의미 정정" },
          ],
          feedback: fb("오해 정정.", "No, that's not what I meant. What I meant was that it needs a bit more detail.", "부정 → 재진술.", "that's not what I meant", "그런 뜻이 아니었어"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Manager: We need it ASAP.", promptKo: "구체적인 기한을 확인하세요.",
          requirements: [
            { pattern: "\\b(by when|what time|which day|today|tomorrow|end of|deadline|exactly)\\b", label: "구체적 확인" },
          ],
          feedback: fb("모호한 기한 구체화.", "When exactly do you need it by? End of today, or tomorrow morning?", "by + 시점.", "by when", "언제까지"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which is the most polite way to ask someone to clarify?",
          options: [
            { text: "Sorry, I'm not sure I follow. Could you say a bit more about that?", why: "정답. 책임을 자신에게 두고 부드럽게." },
            { text: "That makes no sense.", why: "상대의 말이 엉터리라고 공격합니다. I'm not sure I follow처럼 내가 못 따라간다고 말하세요." },
            { text: "What? Say it again.", why: "What?과 명령문은 무례하게 들립니다. Could you say a bit more about that?으로 부탁하세요." },
          ],
          answer: 0,
          feedback: fb("I'm not sure I follow = 잘 이해 못 했어요.", "Sorry, I'm not sure I follow.", "follow = 이해하다.", "I'm not sure I follow", "잘 못 따라갔어요"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Diplomatic vagueness", titleKo: "외교적 모호함",
      objective: "정치·비즈니스에서 확답을 피하는 모호한 표현(noncommittal, evasive, hedge, sidestep, in due course, under review)을 이해하고 해석합니다.",
      vocabIds: ["noncommittal", "evasive", "hedge", "sidestep", "in-due-course", "under-review"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:in-due-course"], prompt: "'We will respond in due course.' When will they respond?",
          options: [
            { text: "At some unspecified time, possibly much later", why: "정답. 기한을 정하지 않는 외교적 표현." },
            { text: "Immediately", why: "즉시라는 뜻이 아닙니다." },
            { text: "Never", why: "명시적으로 거절한 것은 아닙니다." },
          ],
          answer: 0,
          feedback: fb("in due course = 적절한 때에 (모호).", "We will respond in due course.", "관료적 표현.", "in due course", "적절한 때에"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:sidestep"], sentence: "The CEO ___ the question about job cuts by talking about growth.",
          answers: ["sidestepped", "dodged", "avoided", "evaded"], traps: { sidestep: "과거 시제 sidestepped.", "stepped aside": "질문을 피하다는 sidestep a question." },
          feedback: fb("sidestep = 교묘히 피하다.", "The CEO sidestepped the question.", "dodge도 비슷.", "sidestep a question", "질문을 피하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:noncommittal"], prompt: "'Maybe. We'll see.' This answer is…",
          options: [
            { text: "noncommittal", why: "정답. 확답을 피하는." },
            { text: "enthusiastic", why: "열정이 느껴지지 않습니다." },
            { text: "rude", why: "무례하다기보다 모호합니다." },
          ],
          answer: 0,
          feedback: fb("noncommittal = 언질을 주지 않는.", "a noncommittal answer", "commit = 약속하다.", "noncommittal", "확답하지 않는"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:evasive"], sentence: "When I asked about the money, he became very evasion.",
          answers: ["When I asked about the money, he became very evasive"],
          feedback: fb("형용사 evasive.", "he became very evasive", "evade(동사) / evasion(명사).", "evasive", "얼버무리는"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:under-review"], sentence: "'Is the policy changing?' 'The matter is currently under ___.'",
          answers: ["review", "consideration", "discussion"], traps: { revision: "under review가 정형 표현.", control: "under control은 통제되고 있다입니다." },
          feedback: fb("under review = 검토 중 (모호한 답변).", "The matter is currently under review.", "결정 회피 표현.", "under review", "검토 중"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:hedge"], ko: "그 정치인은 질문에 대해 얼버무렸다.",
          words: ["The", "politician", "hedged", "when", "asked", "about", "the", "plan"], answers: ["The politician hedged when asked about the plan"],
          feedback: fb("hedge = 확답을 피하다.", "The politician hedged when asked about the plan.", "when (he was) asked.", "hedge", "얼버무리다"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:noncommittal", "vocab:in-due-course"], source: "그녀는 확답을 피하며 적절한 때에 결정하겠다고만 말했다.",
          answers: ["She was noncommittal and only said she would decide in due course", "She remained noncommittal, saying only that she would decide in due course", "She gave a noncommittal answer, saying only that she would decide in due course", "She was noncommittal, only saying that a decision would be made in due course", "She stayed noncommittal and just said she would decide in due course"],
          feedback: fb("noncommittal + in due course.", "She remained noncommittal, saying only that she would decide in due course.", "분사구로 부연.", "saying only that", "~라고만 말하며"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Scope of negation", titleKo: "부정의 범위",
      objective: "부정어의 범위에 따라 의미가 달라지는 문장(All the students didn't pass / Not all the students passed, I didn't go because it rained)을 해석하고, 의도한 의미가 분명하도록 고쳐 씁니다.",
      grammarTopicId: "negation-scope",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:negation-scope"], prompt: "Which sentence clearly means that SOME students failed?",
          options: [
            { text: "Not all the students passed.", why: "정답. 부분 부정이 명확." },
            { text: "All the students didn't pass.", why: "'아무도 통과 못 함'으로도 읽혀 모호합니다." },
            { text: "None of the students passed.", why: "none은 한 명도 합격하지 못했다는 전체 부정입니다. 일부만 떨어졌으면 Not all을 씁니다." },
          ],
          answer: 0,
          feedback: fb("부분 부정 = not all.", "Not all the students passed.", "all … not은 모호.", "not all", "모두 ~인 것은 아닌"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:negation-scope"], sentence: "I didn't leave because I was bored; I left ___ I had a train to catch.",
          answers: ["because"], traps: { so: "이유를 바로잡는 구조: not because A; because B.", although: "이유 대조입니다." },
          feedback: fb("부정 범위 = because절.", "I didn't leave because I was bored; I left because I had a train to catch.", "떠났지만 이유가 다름.", "not because …", "~때문이 아니라"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:negation-scope"], sentence: "Everybody didn't come to the party. (meaning: only some people came)",
          answers: ["Not everybody came to the party", "Not everyone came to the party"],
          feedback: fb("부분 부정은 Not everybody.", "Not everybody came to the party.", "everybody … didn't는 모호.", "not everybody", "모두가 ~한 건 아닌"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:negation-scope"], instruction: "Rewrite so it clearly means 'she married him, but not for his money'.", source: "She didn't marry him for his money.",
          answers: ["She married him, but not for his money", "She married him, though not for his money", "She did marry him, but not for his money", "It wasn't for his money that she married him"],
          feedback: fb("부정 범위를 이유에 한정.", "She married him, but not for his money.", "결혼은 함 + 이유만 부정.", "not for his money", "돈 때문이 아니라"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:negation-scope"], prompt: "'I don't think he's right.' What is actually negated?",
          options: [
            { text: "'he's right': the speaker believes he is wrong", why: "정답. 부정 전이(negative raising)." },
            { text: "the act of thinking: the speaker has no thoughts", why: "관용적으로 그런 뜻이 아닙니다." },
            { text: "nothing; it's positive", why: "don't가 있으니 부정문입니다. think에 붙었지만 실제로 부정하는 것은 he's right입니다." },
          ],
          answer: 0,
          feedback: fb("negative raising: think, believe, expect.", "I don't think he's right = I think he's not right", "영어는 주절을 부정하는 게 자연스러움.", "I don't think", "~라고 생각하지 않는다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:negation-scope"], ko: "모든 반짝이는 것이 금은 아니다.",
          words: ["Not", "all", "that", "glitters", "is", "gold"], answers: ["Not all that glitters is gold"],
          feedback: fb("부분 부정 속담.", "Not all that glitters is gold.", "All that glitters is not gold (셰익스피어 원형 변형)도 부분 부정 의미.", "not all", "모두 ~는 아니다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:negation-scope"], source: "모든 전문가가 그 계획에 동의한 것은 아니다.",
          answers: ["Not all experts agreed with the plan", "Not every expert agreed with the plan", "Not all the experts agreed with the plan", "Not all experts agree with the plan", "Not every expert agrees with the plan"],
          feedback: fb("부분 부정 = Not all / Not every.", "Not all experts agreed with the plan.", "All experts didn't agree는 모호.", "not every", "모든 ~가 …한 것은 아닌"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a costly ambiguity", titleKo: "읽기: 값비싼 모호함",
      objective: "미국 메인주의 '옥스퍼드 쉼표' 소송(O'Connor v. Oakhurst Dairy, 2017)에 관한 글을 읽고, 법률 문구의 구조적 중의성이 어떻게 해석되고 해결되었는지 이해합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: COMMA_CASE, question: "What did the delivery drivers want?",
          options: [
            { text: "Overtime pay", why: "정답." },
            { text: "A new delivery route", why: "배달 노선은 나오지 않습니다. argued that they should receive 뒤의 overtime pay가 답입니다." },
            { text: "A change to the dairy's prices", why: "유제품 가격은 나오지 않습니다. argued that they should receive 뒤의 overtime pay가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "argued that they should receive overtime pay", "overtime = 초과 근무.", "overtime pay", "초과 근무 수당"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:structural-ambiguity"], passage: COMMA_CASE, question: "Why was the law ambiguous?",
          options: [
            { text: "Without a comma, 'distribution' could be read as part of 'packing' or as a separate activity", why: "정답." },
            { text: "The law was written in French", why: "프랑스어라는 말은 없습니다. There is no comma after 'packing for shipment'가 원인입니다." },
            { text: "The word 'milk' was misspelled", why: "철자 문제는 나오지 않습니다. There is no comma after 'packing for shipment'가 원인입니다." },
          ],
          answer: 0,
          feedback: fb("구조적 중의성.", "packing for shipment or distribution", "쉼표 하나의 차이.", "read one way … the other way", "한 방식으로 읽으면 … 다른 방식으로"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: COMMA_CASE, question: "What is a serial comma?",
          options: [
            { text: "An optional comma before 'and' or 'or' at the end of a list", why: "정답." },
            { text: "A comma used in numbers", why: "본문의 정의와 다릅니다." },
            { text: "A comma that is always required", why: "optional이라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("정의 파악.", "the optional comma before 'and' or 'or' at the end of a list", "Oxford comma라고도 함.", "serial comma", "연속 쉼표"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: COMMA_CASE, question: "Why did the court side with the drivers?",
          options: [
            { text: "The law was ambiguous, and such ambiguities were to be resolved in workers' favour", why: "정답." },
            { text: "The drivers had better lawyers", why: "변호사의 실력은 나오지 않습니다. ambiguities … resolved in favour of workers가 이유입니다." },
            { text: "The dairy admitted it was wrong", why: "회사는 잘못을 인정하지 않고 두 번째 해석을 주장했습니다. 모호한 법은 노동자에게 유리하게 푼다는 원칙이 이유입니다." },
          ],
          answer: 0,
          feedback: fb("판결 이유.", "ambiguities … should be resolved in favour of workers", "in favour of = ~에게 유리하게.", "resolve in favour of", "~에게 유리하게 해결하다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: COMMA_CASE, question: "How did Maine fix the problem?",
          options: [
            { text: "It rewrote the law using semicolons", why: "정답." },
            { text: "It banned all commas in laws", why: "쉼표를 금지한 것이 아니라 그 목록의 쉼표를 세미콜론으로 바꾸었습니다." },
            { text: "It did nothing", why: "가만히 있지 않고 법을 다시 썼습니다(rewrote the law)." },
          ],
          answer: 0,
          feedback: fb("해결책.", "replacing the commas with semicolons", "목록 구분 명확화.", "rewrite a law", "법을 개정하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:ambiguous"], passage: COMMA_CASE, question: "What is the main lesson of the case, according to the final paragraph?",
          options: [
            { text: "If a sentence can be read in two ways, someone will eventually read it the way you didn't intend", why: "정답." },
            { text: "Dairy companies always lose in court", why: "일반화할 수 없습니다." },
            { text: "Commas should never be used", why: "본문의 교훈이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("결론의 교훈.", "someone, sooner or later, will read it in the way you did not intend", "sooner or later = 언젠가는.", "sooner or later", "조만간"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: misunderstandings", titleKo: "듣기: 오해",
      objective: "연습용 가상 대화를 듣고, 모호한 표현 때문에 생긴 오해의 원인을 찾아내고 해결 방법을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:structural-ambiguity"],
          audio: "(practice dialogue) A: I said I'd meet you at the station at six. B: Oh! I thought you meant six in the morning.",
          options: ["They misunderstood the time of day.", "They misunderstood the place.", "Both arrived at the same time."], answers: ["They misunderstood the time of day."],
          feedback: fb("시간 모호성.", "i THOUGHT you MEANT SIX in the MORNing", "a.m./p.m. 명시.", "I thought you meant", "~라는 뜻인 줄 알았어"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:clarify"],
          audio: "Just to be clear, are we talking about this week or next week?",
          answers: ["Just to be clear, are we talking about this week or next week?", "Just to be clear, are we talking about this week or next week", "Just to be clear are we talking about this week or next week?"],
          feedback: fb("명확화 질문.", "JUST to be CLEAR | are we TALKing about THIS week or NEXT week", "대조어 강세.", "just to be clear", "확실히 하자면"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:negation-scope"],
          audio: "(practice dialogue) A: Did everyone finish the report? B: Well, not everyone. Two people are still working on it.",
          options: ["Some people haven't finished.", "Nobody has finished.", "Everyone has finished."], answers: ["Some people haven't finished."],
          feedback: fb("not everyone = 부분 부정.", "WELL | NOT EVeryone", "Two people … still.", "not everyone", "모두는 아닌"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:meaning-changing-stress"],
          audio: "I didn't say it was bad. I said it was different.",
          answers: ["I didn't say it was bad. I said it was different.", "I didn't say it was bad. I said it was different", "I didn't say it was bad, I said it was different."],
          feedback: fb("BAD vs DIFFERENT 대조.", "i DIDn't say it was BAD | i said it was DIFFerent", "오해 정정.", "different", "다른"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:pronoun-reference-clarity"],
          audio: "(practice dialogue) A: When Sam met Alex, he was really nervous. B: Wait, who was nervous, Sam or Alex?",
          options: ["The pronoun 'he' was unclear.", "B didn't hear the names.", "B doesn't know Sam."], answers: ["The pronoun 'he' was unclear."],
          feedback: fb("대명사 지시 모호성.", "WHO was NERvous | SAM or ALex", "이름 반복으로 해소.", "pronoun reference", "대명사 지시"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:clarify"],
          target: "Colleague: Can you send it to them later?", promptKo: "모호한 it, them, later를 확인하세요.",
          requirements: [
            { pattern: "\\b(which|who|what|when|do you mean|just to clarify|exactly)\\b", label: "확인 질문" },
          ],
          feedback: fb("모호한 대명사·시간 확인.", "Sure. Just to clarify, do you mean the budget file, to the finance team, by the end of today?", "세 요소 모두 구체화.", "just to clarify", "확실히 하자면"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: rewrite for clarity", titleKo: "쓰기: 명확하게 다시 쓰기",
      objective: "모호한 공지문이나 이메일을 명확하게 다시 씁니다. 대명사를 명사로 바꾸고, 날짜·시간을 구체화하고, 수식 범위와 부정 범위를 분명히 합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which version of a meeting notice is clearest?",
          options: [
            { text: "The meeting will be held on Thursday 14 March at 3 p.m. in Room 204.", why: "정답. 날짜·요일·시간·장소 구체적." },
            { text: "The meeting is next Thursday at three.", why: "next Thursday와 3시(오전/오후)가 모호합니다." },
            { text: "We'll meet soon in the usual place.", why: "모든 정보가 모호합니다." },
          ],
          answer: 0,
          feedback: fb("구체적 정보 = 명확성.", "Thursday 14 March at 3 p.m. in Room 204", "next / this 대신 날짜.", "be held", "개최되다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:pronoun-reference-clarity"], instruction: "Rewrite to make it clear who was late.", source: "When the manager called the assistant, she said she was late.",
          answers: ["When the manager called the assistant, the assistant said she was late", "When the manager called the assistant, the manager said she was late", "The assistant said she was late when the manager called her", "When the manager called, the assistant said that she was running late"],
          feedback: fb("대명사 → 명사.", "When the manager called the assistant, the assistant said she was late.", "같은 성별 두 명이면 특히 주의.", "pronoun reference", "대명사 지시"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:structural-ambiguity", "grammar:negation-scope", "grammar:pronoun-reference-clarity"],
          prompt: "Rewrite this unclear office email so that it is completely clear (150–190 words): 'Hi all, the training is next Friday. Everyone didn't complete the form last time so make sure you do it. Bring your laptop and charger if it's not working. We'll provide lunch for staff with dietary needs and visitors. Let them know soon.'",
          promptKo: "위의 모호한 사내 이메일을 완전히 명확하게 150~190단어로 다시 쓰세요. 구체적 날짜와 시간, 부분 부정(not everyone / not all), 대명사 대신 구체적 명사, 구체적 마감(by + 날짜)을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b.*\\b\\d", label: "구체적 날짜" },
            { pattern: "\\b(not everyone|not all|not everybody|some of you)\\b", label: "부분 부정" },
            { pattern: "\\bby\\b[^.]*\\b(monday|tuesday|wednesday|thursday|friday|\\d)", label: "구체적 마감" },
            { pattern: "\\b(the hr team|the hr office|the training team|the organisers|reception|the it team|the it desk)\\b", label: "구체적 명사" },
          ],
          sample: "Subject: Data protection training, Friday 21 March\nHi all,\nThis is a reminder that the data protection training will take place on Friday 21 March, from 10 a.m. to 3 p.m., in the main conference room on the second floor.\nRegistration form: last time, not everyone completed the registration form before the session, which caused delays. Please complete the online form by Wednesday 19 March. The link is at the bottom of this email.\nLaptops: please bring your work laptop and its charger. If your laptop is not working, contact the IT desk by Tuesday 18 March, and they will lend you a replacement for the day.\nLunch: we will provide lunch for everyone attending, including visitors. If you have any dietary requirements, such as vegetarian, vegan or gluten-free meals, or any allergies, please tell the HR team by Monday 17 March so that they can inform the caterers.\nIf anything in this email is unclear, please reply to me directly and I will be happy to help.\nThank you, and see you on the 21st.\nBest wishes,\nJordan",
          feedback: fb("주제별 단락 + 구체적 날짜·담당자.", "please tell the HR team by Monday 17 March", "it/them → 구체적 명사.", "by + 날짜", "~까지"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Pronoun reference", titleKo: "대명사 지시의 명확성",
      objective: "대명사(he, she, it, they, this, which)가 가리키는 대상이 둘 이상일 때 생기는 모호함을 찾아내고, 명사 반복, 문장 재구성, this + 명사 구조로 해소합니다.",
      grammarTopicId: "pronoun-reference-clarity",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:pronoun-reference-clarity"], prompt: "'Mark told Tom that he had won the prize.' Why is this unclear?",
          options: [
            { text: "'he' could refer to Mark or Tom", why: "정답." },
            { text: "'told' should be 'said'", why: "told + 사람은 맞습니다." },
            { text: "It is perfectly clear", why: "누가 상을 탔는지 모호합니다." },
          ],
          answer: 0,
          feedback: fb("같은 성별 두 명 + he.", "Mark told Tom, 'You've won the prize.'", "직접 화법으로도 해소.", "ambiguous reference", "모호한 지시"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:pronoun-reference-clarity"], sentence: "Prices rose and wages fell. This ___ made many families poorer. (add a noun after 'this')",
          answers: ["combination", "situation", "change", "trend"], traps: { it: "This 뒤에 명사를 넣어 무엇을 가리키는지 분명히 합니다." },
          feedback: fb("this + 요약 명사.", "This combination made many families poorer.", "막연한 this 피하기.", "this + noun", "이 + 명사"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:pronoun-reference-clarity"], sentence: "Take the cake out of the oven and let it cool. (it = the cake)",
          answers: ["Take the cake out of the oven and let the cake cool", "Take the cake out of the oven and let it cool", "Take the cake out of the oven and leave the cake to cool"],
          feedback: fb("상식으로 해결되면 it 유지 가능.", "Take the cake out of the oven and let it cool.", "의심되면 명사 반복.", "let it cool", "식히다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:pronoun-reference-clarity"], instruction: "Rewrite so that 'which' clearly refers to the whole situation.", source: "He missed the train, which was annoying.",
          answers: ["He missed the train, and that was annoying", "He missed the train, which was an annoying situation", "Missing the train was annoying", "It was annoying that he missed the train", "He missed the train, a fact which was annoying"],
          feedback: fb("which의 선행사 명확화.", "It was annoying that he missed the train.", "기차가 짜증 났다? 놓친 것이 짜증 났다?", "it was annoying that", "~해서 짜증 났다"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:pronoun-reference-clarity"], prompt: "'The council refused the protesters a permit because they feared violence.' Who feared violence?",
          options: [
            { text: "Most readers assume the council, but the sentence could be clearer", why: "정답. 상식에 의존한 해석." },
            { text: "Definitely the protesters", why: "문법만으로는 확정할 수 없습니다." },
            { text: "Nobody", why: "they가 누군가를 가리킵니다." },
          ],
          answer: 0,
          feedback: fb("they의 지시 대상 = 상식 의존.", "The council, fearing violence, refused the protesters a permit.", "언어학의 고전적 예와 유사.", "fearing violence", "폭력을 우려해"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:pronoun-reference-clarity"], ko: "사라가 엠마에게 전화했을 때, 엠마는 집에 없었다.",
          words: ["When", "Sarah", "phoned", "Emma,", "Emma", "wasn't", "at", "home"], answers: ["When Sarah phoned Emma, Emma wasn't at home"],
          feedback: fb("이름 반복으로 해소.", "When Sarah phoned Emma, Emma wasn't at home.", "she는 모호.", "repeat the name", "이름 반복"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:pronoun-reference-clarity"], source: "비용이 늘고 마감이 당겨졌다. 이 두 가지 변화가 팀에 큰 압박을 주었다.",
          answers: ["Costs rose and the deadline was brought forward. These two changes put the team under great pressure", "Costs increased and the deadline was moved forward. These two changes put a lot of pressure on the team", "Costs went up and the deadline was brought forward. These two changes put the team under a lot of pressure", "Costs rose and the deadline was brought forward. These two changes put huge pressure on the team", "Costs increased and the deadline was brought forward. These two changes put great pressure on the team"],
          feedback: fb("these + 숫자 + 명사.", "These two changes put the team under great pressure.", "명확한 요약 지시.", "bring forward", "앞당기다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 12 exam", titleKo: "12단원 시험",
      objective: "C2 12단원의 모호성 어휘, 구조적 중의성, 부정의 범위, 대명사 지시, 의미를 바꾸는 강세, 외교적 모호함, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:equivocal"], prompt: "The opposite of 'equivocal' is…",
          options: [
            { text: "unequivocal", why: "정답. 명백한." },
            { text: "equal", why: "equal은 '같은'이라 관계가 없습니다. '애매한'의 반대말은 un-을 붙인 unequivocal(분명한)입니다." },
            { text: "evasive", why: "evasive는 '얼버무리는'이라 오히려 비슷한 말입니다. 반대말은 un-을 붙인 unequivocal입니다." },
          ],
          answer: 0,
          feedback: fb("un- + equivocal.", "an unequivocal answer", "명백한 대답.", "unequivocal", "명백한"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:misconstrue"], sentence: "His silence was ___ as agreement.",
          answers: ["misconstrued", "misinterpreted", "misread"], traps: { misconstrue: "수동태 과거분사." },
          feedback: fb("be misconstrued as.", "His silence was misconstrued as agreement.", "수동태.", "misconstrue", "오해하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:negation-scope"], sentence: "All my friends don't like coffee. (meaning: some do, some don't)",
          answers: ["Not all my friends like coffee", "Not all of my friends like coffee"],
          feedback: fb("부분 부정.", "Not all my friends like coffee.", "All … don't는 모호.", "not all", "모두 ~는 아닌"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:structural-ambiguity"], prompt: "Which phrase is structurally ambiguous?",
          options: [
            { text: "a small dog kennel", why: "정답. 작은 개의 집? 작은 개집?" },
            { text: "a kennel for small dogs", why: "for small dogs로 작은 것이 개라고 분명히 했습니다. a small dog kennel은 개집이 작다는 뜻도 됩니다." },
            { text: "a small kennel for dogs", why: "small이 kennel 바로 앞에 있어 분명합니다. a small dog kennel은 개가 작다는 뜻도 됩니다." },
          ],
          answer: 0,
          feedback: fb("수식 범위 중의성.", "a small dog kennel", "for로 해소.", "kennel", "개집"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:pronoun-reference-clarity"], instruction: "Make it clear that Anna was tired.", source: "Anna met Lucy after work, and she was very tired.",
          answers: ["Anna met Lucy after work, and Anna was very tired", "Anna, who was very tired, met Lucy after work", "Anna was very tired when she met Lucy after work", "Anna met Lucy after work; Anna was very tired"],
          feedback: fb("이름 반복 또는 재구성.", "Anna was very tired when she met Lucy after work.", "주어 위치의 she는 주어를 가리키는 경향.", "very tired", "매우 피곤한"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:meaning-changing-stress"],
          audio: "I didn't say she stole the money.",
          options: ["Without context, the meaning depends on which word is stressed.", "The sentence has only one possible meaning.", "The speaker is asking a question."], answers: ["Without context, the meaning depends on which word is stressed."],
          feedback: fb("강세 = 의미 초점.", "I / SAY / SHE / STOLE / MONey", "7가지 해석 가능.", "stress shift", "강세 이동"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:under-review"], ko: "그 결정은 아직 검토 중입니다.",
          words: ["The", "decision", "is", "still", "under", "review"], answers: ["The decision is still under review"],
          feedback: fb("under review.", "The decision is still under review.", "외교적 답변.", "under review", "검토 중"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: COMMA_CASE, question: "How much was the settlement in the dairy case?",
          options: [
            { text: "Five million dollars", why: "정답." },
            { text: "Five thousand dollars", why: "thousand가 아니라 million입니다. a settlement of five million dollars를 확인하세요." },
            { text: "There was no settlement", why: "2018년에 합의했습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "a settlement of five million dollars", "settlement = 합의.", "settlement", "합의금"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:sidestep", "vocab:evasive"], source: "그는 질문을 교묘히 피했고, 그의 대답은 얼버무리는 것이었다.",
          answers: ["He sidestepped the question, and his answer was evasive", "He sidestepped the question and gave an evasive answer", "He dodged the question, and his answer was evasive", "He sidestepped the question; his answer was evasive", "He sidestepped the question and his reply was evasive"],
          feedback: fb("sidestep + evasive.", "He sidestepped the question and gave an evasive answer.", "외교적 모호함 묘사.", "evasive answer", "얼버무리는 답"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "vocab:clarify"],
          target: "Client: We'll need the changes made soon.", promptKo: "'soon'의 의미를 정중히 확인하세요.",
          requirements: [
            { pattern: "\\b(by when|when exactly|just to clarify|do you mean|what date|which day|exactly)\\b", label: "명확화" },
          ],
          feedback: fb("모호한 시간 구체화.", "Of course. Just to clarify, when exactly do you need them by? This week or next?", "선택지 제시.", "by when", "언제까지"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "structural-ambiguity",
      level: "C2",
      title: "Structural ambiguity",
      titleKo: "구조적 중의성",
      concept:
        "구조적 중의성(structural ambiguity)은 단어 하나하나의 뜻은 분명하지만 문장 구조를 두 가지 이상으로 분석할 수 있어 의미가 갈리는 현상입니다. 대표적인 원인은 전치사구의 수식 대상(I saw the man with the telescope), 형용사의 수식 범위(old men and women), 명사 나열(a French history teacher), 관사와 동사를 생략한 헤드라인 문법(Police help dog bite victim)입니다. 어순 변경, 관계절, 하이픈, 단어 추가로 해소할 수 있습니다.",
      structure: {
        formulas: [
          "전치사구 수식: V + N + PP → PP가 V를? N을? (I saw the man with the telescope.)",
          "형용사 범위: Adj + N1 and N2 → Adj가 N1만? 둘 다? (old men and women)",
          "명사 나열: Adj + N1 + N2 → Adj가 N1을? N2를? (a French history teacher)",
          "해소 1: 어순 변경 (Using the telescope, I saw the man.)",
          "해소 2: 관계절·전치사 (a history teacher who is French / women and old men)",
        ],
        parts: [
          { label: "attachment", ko: "수식어가 어디에 붙는가" },
          { label: "scope", ko: "수식어가 어디까지 미치는가" },
          { label: "repair", ko: "어순, 관계절, 하이픈, 단어 추가" },
        ],
        wordOrder: "하이픈은 명사 나열의 결합 관계를 보여 줍니다: 'a French-history teacher'(프랑스사 교사) vs 'a French history-teacher'는 드물므로, 사람의 국적은 관계절로 분명히 하는 것이 좋습니다: 'a history teacher who is French'.",
      },
      explanation: [
        {
          heading: "수식 대상의 중의성",
          body:
            "'I saw the man with the telescope'는 '망원경으로 그 남자를 보았다'와 '망원경을 가진 남자를 보았다'로 읽힙니다. 전치사구 with the telescope가 동사 saw를 꾸미는지, 명사 the man을 꾸미는지 문장 구조만으로는 알 수 없기 때문입니다. 말할 때는 억양과 멈춤으로 어느 정도 구별되지만, 글에서는 문맥이 없으면 독자가 잘못 이해할 수 있습니다. 해결책은 수식어를 원하는 대상 가까이 옮기거나('Using the telescope, I saw the man'), 관계절로 바꾸는 것입니다('I saw the man who had the telescope').",
        },
        {
          heading: "수식 범위의 중의성",
          body:
            "'old men and women'은 '노인 남성과 (모든) 여성'인지 '노인 남성과 노인 여성'인지 모호합니다. 'fresh fish and chips'도 신선한 것이 생선만인지 둘 다인지 알 수 없습니다. 명사 나열 'a French history teacher'는 '프랑스 역사 교사'와 '프랑스인 역사 교사'로 갈립니다. 헤드라인은 관사와 동사를 생략하기 때문에 이런 문제가 특히 많습니다: 'Police help dog bite victim'은 개를 도운 것인지, 개에 물린 피해자를 도운 것인지 독자를 잠깐 멈칫하게 만듭니다. 이런 문장은 웃음거리가 되기도 하지만, 계약서나 법률에서는 큰 비용을 초래할 수 있습니다.",
        },
        {
          heading: "글쓴이의 책임",
          body:
            "말하는 사람은 자신의 의도를 알기 때문에 자기 문장의 중의성을 알아차리기 어렵습니다. 그래서 중요한 글(계약서, 공지, 지시문, 보고서)은 '다른 사람이 이 문장을 다르게 읽을 수 있을까?'라는 질문으로 검토해야 합니다. 동료에게 읽게 하거나, 일부러 다른 해석을 찾아보는 연습이 도움이 됩니다. 한국어는 수식어가 피수식어 앞에 오는 경향이 강해 영어의 후치 수식(전치사구, 관계절)에서 생기는 중의성에 익숙하지 않을 수 있으므로, 특히 '명사 + 전치사구'가 연속되는 문장을 주의 깊게 점검하세요.",
        },
      ],
      examples: [
        { en: "I saw the man with the telescope.", ko: "나는 망원경으로 남자를 봤다 / 망원경을 가진 남자를 봤다.", note: "중의적" },
        { en: "Using the telescope, I saw the man.", ko: "망원경을 사용해 나는 그 남자를 봤다.", note: "해소: 어순" },
        { en: "The charity helps women and old men.", ko: "그 자선 단체는 여성과 노인 남성을 돕는다.", note: "해소: 범위" },
        { en: "She's a history teacher who is French.", ko: "그녀는 프랑스인 역사 교사다.", note: "해소: 관계절" },
        { en: "Police help dog bite victim.", ko: "경찰, 개에 물린 피해자 도와 (헤드라인).", note: "헤드라인 중의성" },
        { en: "I spoke to the woman who was holding flowers.", ko: "나는 꽃을 들고 있던 여자에게 말을 걸었다.", note: "해소: 관계절" },
      ],
      mistakes: [
        { wrong: "We sell fresh fish and chips. (only the fish is fresh)", right: "We sell chips and fresh fish.", why: "수식 범위 명확화." },
        { wrong: "I saw the man with the telescope. (I used the telescope)", right: "Using the telescope, I saw the man.", why: "수식 대상 명확화." },
        { wrong: "a French history teacher (meaning she is French)", right: "a history teacher who is French", why: "관계절로 해소." },
      ],
      comparison: {
        title: "중의적 문장과 해소",
        headers: ["중의적", "명확"],
        rows: [
          { a: "I saw the man with the telescope.", b: "I saw the man who had a telescope." },
          { a: "old men and women", b: "elderly men and elderly women" },
          { a: "a small dog kennel", b: "a kennel for small dogs" },
          { a: "Police help dog bite victim", b: "Police help victim of dog bite" },
        ],
        summary: "수식어는 꾸미는 대상 가까이 두고, 필요하면 관계절이나 전치사로 관계를 드러내세요.",
      },
    },
    {
      id: "negation-scope",
      level: "C2",
      title: "Scope of negation",
      titleKo: "부정의 범위",
      concept:
        "부정어(not, never, no)가 문장의 어느 부분까지 영향을 미치는지를 부정의 범위(scope of negation)라고 합니다. 'All the students didn't pass'는 '아무도 통과하지 못했다'(전체 부정)와 '모두가 통과한 것은 아니다'(부분 부정)로 읽힐 수 있어 모호합니다. 'I didn't leave because I was bored'도 '지루해서 떠나지 않았다'와 '떠난 이유가 지루해서는 아니었다'로 갈립니다. 부분 부정은 'Not all / Not every'로, 이유의 부정은 'not because … but because …'로 분명히 표현합니다.",
      structure: {
        formulas: [
          "부분 부정: Not all / Not every / Not everyone + 긍정 동사",
          "전체 부정: None of / No one / Nobody + 동사",
          "모호: All … not / Everybody … didn't",
          "이유 부정: I didn't do X because Y → I did X, but not because Y",
          "부정 전이: I don't think (that) … = I think … not",
        ],
        parts: [
          { label: "total negation", ko: "전체 부정: 하나도 ~않다" },
          { label: "partial negation", ko: "부분 부정: 모두 ~인 것은 아니다" },
          { label: "negative raising", ko: "think, believe, expect의 주절 부정" },
        ],
        wordOrder: "부분 부정을 분명히 하려면 not을 all/every 바로 앞에 둡니다: 'Not all experts agreed.' 전체 부정을 분명히 하려면 none/no를 씁니다: 'None of the experts agreed.' 'All experts didn't agree'는 구어에서 쓰이지만 글에서는 피합니다.",
      },
      explanation: [
        {
          heading: "전체 부정과 부분 부정",
          body:
            "'All the students didn't pass'는 구어에서는 억양으로 의미가 구별됩니다. 'ALL the students didn't pass ↘'는 흔히 '아무도 통과 못 했다'로, 'ALL ↗ the students didn't pass'는 '모두가 통과한 건 아니다'로 들립니다. 그러나 글에서는 억양이 없으므로 의미가 모호해집니다. 부분 부정을 뜻한다면 'Not all the students passed', 전체 부정을 뜻한다면 'None of the students passed'로 쓰면 오해의 여지가 없습니다. 한국어의 '모든 학생이 통과하지 않았다'도 같은 중의성을 가지므로, 번역할 때 특히 주의해야 합니다.",
        },
        {
          heading: "because와 부정",
          body:
            "'I didn't leave because I was bored'는 두 가지로 읽힙니다. 부정이 동사 leave에만 걸리면 '지루해서 (오히려) 떠나지 않았다'가 되고, 부정이 because절 전체에 걸리면 '떠나긴 했지만 지루해서가 아니었다'가 됩니다. 두 번째 의미를 분명히 하려면 'I left, but not because I was bored'나 'I didn't leave because I was bored; I left because I had a train to catch'처럼 진짜 이유를 덧붙입니다. 'She didn't marry him for his money'도 같은 구조이므로, 의도에 따라 'She married him, but not for his money'로 고쳐 씁니다.",
        },
        {
          heading: "부정 전이",
          body:
            "영어에서는 'I think he isn't right'보다 'I don't think he's right'가 훨씬 자연스럽습니다. think, believe, suppose, expect, imagine 같은 동사는 의미상 종속절을 부정하더라도 주절의 동사를 부정하는 경향이 있으며, 이를 부정 전이(negative raising)라고 합니다. 'I don't think he's right'는 '생각을 안 한다'가 아니라 '그가 틀렸다고 생각한다'는 뜻입니다. 반면 hope는 이 규칙을 따르지 않아 'I hope it doesn't rain'(○), 'I don't hope it rains'(✗)가 됩니다. 이런 관습을 알면 원어민의 부정문을 정확히 해석하고 자연스럽게 말할 수 있습니다.",
        },
      ],
      examples: [
        { en: "Not all the students passed.", ko: "모든 학생이 통과한 것은 아니다.", note: "부분 부정" },
        { en: "None of the students passed.", ko: "학생 중 아무도 통과하지 못했다.", note: "전체 부정" },
        { en: "Not everybody came to the party.", ko: "모두가 파티에 온 것은 아니다.", note: "부분 부정" },
        { en: "I didn't leave because I was bored; I left because I had a train to catch.", ko: "지루해서 떠난 게 아니라 기차를 타야 해서 떠났다.", note: "이유 부정" },
        { en: "She married him, but not for his money.", ko: "그녀는 그와 결혼했지만 돈 때문은 아니었다.", note: "이유 부정" },
        { en: "I don't think he's right.", ko: "그가 옳다고 생각하지 않는다.", note: "부정 전이" },
      ],
      mistakes: [
        { wrong: "Everybody didn't come. (meaning: some came)", right: "Not everybody came.", why: "부분 부정은 Not everybody." },
        { wrong: "I think he isn't right. (자연스러움 낮음)", right: "I don't think he's right.", why: "부정 전이." },
        { wrong: "I don't hope it rains.", right: "I hope it doesn't rain.", why: "hope는 부정 전이 안 함." },
      ],
      comparison: {
        title: "부정 범위에 따른 의미",
        headers: ["문장", "의미"],
        rows: [
          { a: "Not all experts agreed.", b: "일부만 동의 (부분 부정)" },
          { a: "No experts agreed.", b: "아무도 동의 안 함 (전체 부정)" },
          { a: "All experts didn't agree.", b: "모호 (글에서는 피함)" },
          { a: "She didn't marry him for his money.", b: "모호 → She married him, but not for his money." },
        ],
        summary: "부분 부정은 Not all, 전체 부정은 None/No로 분명히 쓰세요.",
      },
    },
    {
      id: "pronoun-reference-clarity",
      level: "C2",
      title: "Clear pronoun reference",
      titleKo: "대명사 지시의 명확성",
      concept:
        "대명사(he, she, it, they, this, that, which)는 앞서 나온 명사를 가리키지만, 가리킬 수 있는 후보가 둘 이상이면 의미가 모호해집니다. 'Mark told Tom that he had won'에서 he는 Mark일 수도 Tom일 수도 있습니다. 'He missed the train, which was annoying'에서 which는 기차인지 상황 전체인지 불분명합니다. 명사를 반복하거나, 문장을 재구성하거나, 'this + 요약 명사'(this change, this situation)를 사용해 지시 대상을 분명히 합니다.",
      structure: {
        formulas: [
          "모호: 같은 성·수의 후보 둘 + 대명사 (Mark told Tom that he …)",
          "해소 1: 명사 반복 (When Sarah phoned Emma, Emma wasn't at home.)",
          "해소 2: 직접 화법 (Mark told Tom, 'You've won.')",
          "해소 3: this/these + 요약 명사 (This combination …, These two changes …)",
          "해소 4: which 대신 명확한 절 (It was annoying that he missed the train.)",
        ],
        parts: [
          { label: "antecedent", ko: "대명사가 가리키는 선행사" },
          { label: "competing antecedents", ko: "경쟁하는 후보가 있으면 모호" },
          { label: "summary noun", ko: "this + 명사로 앞 내용 요약" },
        ],
        wordOrder: "영어 독자는 대개 대명사가 가장 가까운 명사나 앞 문장의 주어를 가리킨다고 가정합니다. 의도가 다르면 명사를 반복합니다. 문장 전체를 가리키는 which는 쉼표 뒤에 오며, 바로 앞 명사와 혼동될 수 있으면 다른 구조로 바꿉니다.",
      },
      explanation: [
        {
          heading: "같은 성별의 두 인물",
          body:
            "영어 대명사는 성(he/she)과 수(it/they)로만 대상을 구별하기 때문에, 같은 성별의 두 사람이 등장하면 모호해지기 쉽습니다. 'When Sarah phoned Emma, she wasn't at home'에서 집에 없던 사람이 누구인지 확실하지 않습니다. 이럴 때 영어 글쓰기에서는 이름 반복이 전혀 어색하지 않습니다: 'When Sarah phoned Emma, Emma wasn't at home.' 한국어는 주어를 자주 생략하고 문맥으로 이해하는 반면, 영어는 주어를 반드시 써야 하므로 대명사 선택이 의미에 큰 영향을 줍니다. 보고서, 이메일, 사건 기록처럼 정확성이 중요한 글에서는 특히 주의하세요.",
        },
        {
          heading: "this, that, which의 막연한 지시",
          body:
            "학술 글과 보고서에서 흔한 문제는 앞 문장 전체를 막연히 가리키는 this입니다. 'Prices rose and wages fell. This made many families poorer'에서 this는 물가 상승인지, 임금 하락인지, 둘 다인지 분명하지 않습니다. 'This combination', 'These two changes'처럼 this 뒤에 요약 명사를 넣으면 독자가 정확히 무엇을 가리키는지 알 수 있고, 글이 더 정교해집니다. 마찬가지로 'He missed the train, which was annoying'의 which는 '기차가 짜증 났다'로도 읽힐 수 있으므로 'It was annoying that he missed the train'으로 바꾸는 것이 더 명확합니다.",
        },
        {
          heading: "상식과 명확성 사이",
          body:
            "모든 대명사를 명사로 바꿀 필요는 없습니다. 'Take the cake out of the oven and let it cool'에서 it이 오븐을 가리킨다고 생각하는 사람은 거의 없으므로 그대로 써도 됩니다. 문제는 상식으로도 해결되지 않거나, 독자에 따라 다르게 해석될 수 있는 경우입니다. 'The council refused the protesters a permit because they feared violence'에서 대부분의 독자는 they를 의회로 읽지만, 확실하게 하려면 'The council, fearing violence, refused the protesters a permit'처럼 재구성합니다. 명확성과 간결성 사이에서 균형을 잡는 것이 C2 수준의 판단력입니다.",
        },
      ],
      examples: [
        { en: "When Sarah phoned Emma, Emma wasn't at home.", ko: "사라가 엠마에게 전화했을 때 엠마는 집에 없었다.", note: "명사 반복" },
        { en: "Mark told Tom, 'You've won the prize.'", ko: "마크가 톰에게 '네가 상을 탔어'라고 말했다.", note: "직접 화법" },
        { en: "Prices rose and wages fell. This combination made many families poorer.", ko: "물가는 오르고 임금은 떨어졌다. 이 두 가지가 겹쳐 많은 가정이 가난해졌다.", note: "this + 명사" },
        { en: "It was annoying that he missed the train.", ko: "그가 기차를 놓친 것이 짜증 났다.", note: "which 대신" },
        { en: "The council, fearing violence, refused the protesters a permit.", ko: "의회는 폭력을 우려해 시위대에 허가를 내주지 않았다.", note: "재구성" },
        { en: "These two changes put the team under great pressure.", ko: "이 두 가지 변화가 팀에 큰 압박을 주었다.", note: "these + 명사" },
      ],
      mistakes: [
        { wrong: "Mark told Tom that he had won. (who won?)", right: "Mark told Tom that Tom had won.", why: "후보가 둘이면 명사 반복." },
        { wrong: "Prices rose and wages fell. This made families poorer.", right: "This combination made families poorer.", why: "this + 요약 명사." },
        { wrong: "He missed the train, which was annoying. (the train was annoying?)", right: "It was annoying that he missed the train.", why: "which의 선행사 명확화." },
      ],
      comparison: {
        title: "모호한 지시 vs 명확한 지시",
        headers: ["모호", "명확"],
        rows: [
          { a: "She told her sister she was wrong.", b: "She told her sister, 'You're wrong.'" },
          { a: "This shows that …", b: "This increase shows that …" },
          { a: "They said it would be ready.", b: "The builders said the kitchen would be ready." },
          { a: "…, which surprised everyone.", b: "The decision surprised everyone." },
        ],
        summary: "가리킬 후보가 둘 이상이면 명사를 반복하거나 this + 명사를 쓰세요.",
      },
    },
  ],
  pron: [
    {
      id: "meaning-changing-stress",
      level: "C2",
      title: "Stress that changes meaning",
      titleKo: "의미를 바꾸는 강세",
      sounds: [
        { symbol: "FOCUS", label: "대조 초점: 강세 단어가 새 정보·대조" },
        { symbol: "ˈN + N", label: "복합어: GREENhouse, BLACKbird" },
        { symbol: "Adj + ˈN", label: "구: green HOUSE, black BIRD" },
        { symbol: "the White HOUSE", label: "고유명사 구는 뒤 강세" },
      ],
      mouth:
        "강세를 받는 단어는 모음을 길게, 입을 크게, 자음을 분명히 발음합니다. 대조 초점 단어는 평소보다 한층 더 길고 높게 말해 '이 단어가 핵심'임을 표시합니다. 나머지 단어는 상대적으로 작고 빠르게 처리해야 대조가 들립니다.",
      voicing:
        "같은 문장도 강세 위치에 따라 함축이 달라집니다. 'I didn't say she stole the money'에서 I(다른 사람이 말했다), SAY(말이 아니라 암시했다), SHE(다른 사람이 훔쳤다), STOLE(빌렸다), MONEY(다른 것을 훔쳤다)처럼 각각 다른 의미가 됩니다. 강세 단어에서 음높이를 크게 올렸다가 떨어뜨리고, 나머지는 낮고 평평하게 유지합니다.",
      koreanDifficulty:
        "한국어는 강세보다 조사와 어순('그녀가', '그녀는')으로 초점을 표시하는 경우가 많아, 한국인 학습자는 영어에서 대조 강세를 충분히 강하게 넣지 않는 경향이 있습니다. 그러면 오해를 바로잡으려는 말('I said RED, not BLUE')이 상대에게 전달되지 않습니다. 또 GREENhouse와 green HOUSE처럼 강세로 구별되는 쌍을 같은 방식으로 발음하기 쉽습니다.",
      stress:
        "명사 복합어는 앞 강세: GREENhouse, BLACKbird, HOTdog(음식). 형용사 + 명사 구는 뒤 강세: green HOUSE, black BIRD, hot DOG(더운 개). 대조 초점은 문법 규칙보다 우선합니다: 'I asked for the RED file, not the BLUE one.' 'I THOUGHT it was Tuesday'(THOUGHT 강세 = 그런데 틀렸다).",
      linking:
        "초점 단어 앞에서 아주 짧게 멈추면 초점이 더 분명해집니다: 'I didn't say | SHE | stole the money.' 다만 너무 길게 멈추면 부자연스러우므로 반 박자 정도가 적당합니다.",
      intonation:
        "대조 초점에는 하강-상승(fall-rise) 억양이 자주 쓰여 '다른 대안이 있다'는 함축을 줍니다: 'I didn't say SHE ↘↗ stole it' (= 다른 사람이 훔쳤다). 'I THOUGHT ↘↗ it was Tuesday' (= 그런데 아니었나 봐).",
      examples: [
        { word: "greenhouse", ipa: "/ˈɡriːnhaʊs/", ko: "온실 (vs green house)" },
        { word: "blackbird", ipa: "/ˈblækbɜːd/", ko: "검은지빠귀 (vs black bird)" },
        { word: "White House", ipa: "/ˌwaɪt ˈhaʊs/", ko: "백악관" },
        { word: "hot dog", ipa: "/ˈhɒt dɒɡ/", ko: "핫도그 (음식)" },
        { word: "ambiguous", ipa: "/æmˈbɪɡjuəs/", ko: "모호한" },
        { word: "ambiguity", ipa: "/ˌæmbɪˈɡjuːəti/", ko: "모호성" },
        { word: "equivocal", ipa: "/ɪˈkwɪvəkl/", ko: "애매한" },
        { word: "misconstrue", ipa: "/ˌmɪskənˈstruː/", ko: "오해하다" },
        { word: "clarify", ipa: "/ˈklærəfaɪ/", ko: "명확히 하다" },
        { word: "clarification", ipa: "/ˌklærəfɪˈkeɪʃn/", ko: "명확화" },
        { word: "noncommittal", ipa: "/ˌnɒnkəˈmɪtl/", ko: "확답하지 않는" },
      ],
    },
  ],
  vocab: [
    {
      id: "ambiguous", word: "ambiguous", ko: "모호한, 중의적인", ipa: "/æmˈbɪɡjuəs/", pos: "adjective", level: "C2",
      examples: [
        { en: "The sentence is ambiguous.", ko: "그 문장은 중의적이다." },
        { en: "The law was ambiguous, so the court had to decide.", ko: "법이 모호해서 법원이 판단해야 했다." },
      ],
      synonyms: ["unclear", "equivocal", "vague"], antonyms: ["clear", "unambiguous", "explicit"], collocations: ["highly ambiguous", "an ambiguous statement", "ambiguity"],
      mistake: "ambitious(야심 있는)와 혼동 주의.",
      usage: "두 가지 이상으로 해석될 수 있는.",
    },
    {
      id: "equivocal", word: "equivocal", ko: "애매모호한", ipa: "/ɪˈkwɪvəkl/", pos: "adjective", level: "C2",
      examples: [
        { en: "The minister gave an equivocal answer.", ko: "장관은 애매한 대답을 했다." },
        { en: "The results of the study were equivocal.", ko: "연구 결과는 결론이 분명하지 않았다." },
      ],
      synonyms: ["ambiguous", "evasive", "inconclusive"], antonyms: ["unequivocal", "clear-cut"], collocations: ["an equivocal answer", "equivocal evidence"],
      mistake: "unequivocal = 명백한, 단호한.",
      usage: "여러 의미로 해석되거나 결론이 불분명한 (종종 의도적).",
    },
    {
      id: "misconstrue", word: "misconstrue", ko: "오해하다, 잘못 해석하다", ipa: "/ˌmɪskənˈstruː/", pos: "verb", level: "C2",
      examples: [
        { en: "Her joke was misconstrued as an insult.", ko: "그녀의 농담은 모욕으로 오해받았다." },
        { en: "Don't misconstrue my words.", ko: "내 말을 오해하지 마." },
      ],
      synonyms: ["misinterpret", "misunderstand", "misread"], antonyms: ["understand"], collocations: ["misconstrue as", "easily misconstrued"],
      mistake: "misconstrue A as B (like ✗).",
      usage: "말이나 행동의 의미를 잘못 이해하다.",
    },
    {
      id: "wording", word: "wording", ko: "문구, 표현 방식", ipa: "/ˈwɜːdɪŋ/", pos: "noun", level: "C2",
      examples: [
        { en: "The meaning depends on the exact wording.", ko: "의미는 정확한 문구에 달려 있다." },
        { en: "We need to change the wording of the email.", ko: "이메일 문구를 바꿔야 한다." },
      ],
      synonyms: ["phrasing", "language", "choice of words"], antonyms: [], collocations: ["the exact wording", "careful wording", "change the wording"],
      mistake: "셀 수 없는 명사.",
      usage: "무언가를 표현하기 위해 고른 단어들과 그 배열.",
    },
    {
      id: "clarify", word: "clarify", ko: "명확히 하다", ipa: "/ˈklærəfaɪ/", pos: "verb", level: "C2",
      examples: [
        { en: "Could you clarify what you mean by 'soon'?", ko: "'곧'이 무슨 뜻인지 명확히 해 주시겠어요?" },
        { en: "Just to clarify, the meeting is at 3 p.m.", ko: "확실히 말씀드리면, 회의는 오후 3시입니다." },
      ],
      synonyms: ["explain", "make clear", "spell out"], antonyms: ["confuse", "obscure"], collocations: ["just to clarify", "clarify the situation", "clarification"],
      mistake: "명사 clarification, clarity.",
      usage: "더 이해하기 쉽고 분명하게 만들다.",
    },
    {
      id: "open-ended", word: "open-ended", ko: "제한이 없는, 열린", ipa: "/ˌəʊpən ˈendɪd/", pos: "adjective", level: "C2",
      examples: [
        { en: "The contract is open-ended, with no fixed end date.", ko: "그 계약은 종료일이 정해지지 않았다." },
        { en: "Ask open-ended questions to get more detail.", ko: "더 자세한 답을 얻으려면 열린 질문을 하세요." },
      ],
      synonyms: ["unlimited", "flexible", "indefinite"], antonyms: ["closed", "fixed"], collocations: ["an open-ended question", "an open-ended contract"],
      mistake: "하이픈 필요.",
      usage: "끝이나 답이 정해져 있지 않은.",
    },
    {
      id: "noncommittal", word: "noncommittal", ko: "확답하지 않는, 언질을 주지 않는", ipa: "/ˌnɒnkəˈmɪtl/", pos: "adjective", level: "C2",
      examples: [
        { en: "'Maybe. We'll see.' was his noncommittal reply.", ko: "'글쎄, 두고 보자'가 그의 애매한 대답이었다." },
        { en: "She remained noncommittal about the plan.", ko: "그녀는 그 계획에 대해 확답하지 않았다." },
      ],
      synonyms: ["evasive", "guarded", "vague"], antonyms: ["committed", "definite"], collocations: ["a noncommittal answer", "remain noncommittal"],
      mistake: "철자 mm, tt.",
      usage: "자기 의견이나 결정을 분명히 밝히지 않는.",
    },
    {
      id: "evasive", word: "evasive", ko: "얼버무리는, 회피하는", ipa: "/ɪˈveɪsɪv/", pos: "adjective", level: "C2",
      examples: [
        { en: "When I asked about the money, he became evasive.", ko: "돈에 대해 묻자 그는 얼버무렸다." },
        { en: "Her answers were vague and evasive.", ko: "그녀의 대답은 모호하고 회피적이었다." },
      ],
      synonyms: ["equivocal", "elusive", "indirect"], antonyms: ["direct", "frank"], collocations: ["evasive answers", "take evasive action"],
      mistake: "동사 evade, 명사 evasion.",
      usage: "질문이나 책임을 피하려는.",
    },
    {
      id: "hedge", word: "hedge", ko: "얼버무리다, 확답을 피하다", ipa: "/hedʒ/", pos: "verb", level: "C2",
      examples: [
        { en: "The politician hedged when asked about the plan.", ko: "그 정치인은 계획에 대해 묻자 얼버무렸다." },
        { en: "Investors hedge against risk.", ko: "투자자들은 위험에 대비해 분산한다." },
      ],
      synonyms: ["equivocate", "dodge", "stall"], antonyms: ["commit"], collocations: ["hedge your bets", "hedge against"],
      mistake: "명사 hedge = 산울타리.",
      usage: "분명한 대답이나 약속을 피하다; 위험에 대비하다.",
    },
    {
      id: "sidestep", word: "sidestep", ko: "(질문·문제를) 피하다", ipa: "/ˈsaɪdstep/", pos: "verb", level: "C2",
      examples: [
        { en: "The CEO sidestepped the question about job cuts.", ko: "CEO는 감원에 관한 질문을 피했다." },
        { en: "You can't sidestep the issue forever.", ko: "그 문제를 영원히 피할 수는 없다." },
      ],
      synonyms: ["dodge", "evade", "avoid"], antonyms: ["confront", "address"], collocations: ["sidestep a question", "sidestep the issue"],
      mistake: "과거형 sidestepped.",
      usage: "직접 다루지 않고 교묘하게 피해 가다.",
    },
    {
      id: "in-due-course", word: "in due course", ko: "적절한 때에, 머지않아", ipa: "/ɪn ˌdjuː ˈkɔːs/", pos: "phrase", level: "C2",
      examples: [
        { en: "We will respond in due course.", ko: "적절한 때에 답변드리겠습니다." },
        { en: "Details will be announced in due course.", ko: "세부 사항은 추후 발표될 것입니다." },
      ],
      synonyms: ["eventually", "at the appropriate time", "later"], antonyms: ["immediately"], collocations: ["will be announced in due course"],
      mistake: "구체적 시점을 약속하지 않는 격식 표현.",
      usage: "정확한 시점을 밝히지 않고 '때가 되면'.",
    },
    {
      id: "under-review", word: "under review", ko: "검토 중인", ipa: "/ˌʌndə rɪˈvjuː/", pos: "phrase", level: "C2",
      examples: [
        { en: "The matter is currently under review.", ko: "그 사안은 현재 검토 중입니다." },
        { en: "The policy is under review.", ko: "그 정책은 재검토 중이다." },
      ],
      synonyms: ["being considered", "under consideration"], antonyms: ["decided", "settled"], collocations: ["currently under review", "keep under review"],
      mistake: "결정을 미루는 외교적 답변으로 자주 쓰임.",
      usage: "아직 결정되지 않고 검토되고 있는.",
    },
  ],
};
