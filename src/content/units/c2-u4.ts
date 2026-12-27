import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u4";

const TROLLEY =
  "The trolley problem\nImagine that a runaway tram is heading towards five people who are tied to the track. You are standing next to a lever. If you pull it, the tram will be diverted onto a side track, where it will kill one person instead of five. Should you pull the lever?\nThis thought experiment was first described by the British philosopher Philippa Foot in 1967, and the American philosopher Judith Jarvis Thomson later gave it the name by which it is now known: the 'trolley problem'. Most people who are asked say that they would pull the lever. At first sight, the reasoning seems straightforward: five lives are worth more than one. This is the utilitarian position, according to which the right action is the one that produces the best overall consequences.\nThomson, however, introduced a variation that complicates matters. This time you are standing on a bridge above the track, next to a very large man. The only way to stop the tram is to push him off the bridge into its path. The arithmetic is identical: one death instead of five. Yet the majority of people say that pushing the man would be wrong.\nIf the outcomes are the same, why do our intuitions differ? One explanation is that there is a moral difference between killing someone and allowing someone to die, or between harming a person as a means to an end and harming them as a side effect. On this view, the man on the bridge would be used merely as a tool, which violates his intrinsic dignity.\nIt does not follow, of course, that our intuitions are always reliable. Some philosophers argue that they are simply emotional reactions which should be corrected by reason. Others maintain that they reveal genuine moral principles that a purely utilitarian calculation overlooks. What the trolley problem shows, if nothing else, is that a principle which seems obviously true in one case may lead to conclusions we find unacceptable in another.";

export const c2u4: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Logic vocabulary", titleKo: "논리 어휘",
      objective: "논증을 분석하고 평가할 때 쓰는 논리 용어(deduction, induction, tautology, non sequitur, axiom, corollary)를 익힙니다.",
      vocabIds: ["deduction", "induction", "tautology", "non-sequitur", "axiom", "corollary"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:non-sequitur"], prompt: "'She's a great singer, so she'd make a great prime minister.' The conclusion doesn't follow from the premise. This is a ___.",
          options: [
            { text: "non sequitur", why: "정답. 전제에서 결론이 따라 나오지 않음." },
            { text: "tautology", why: "tautology는 같은 말을 반복하는 동어반복입니다." },
            { text: "corollary", why: "corollary는 자연스럽게 따라 나오는 결과로 반대 의미입니다." },
          ],
          answer: 0,
          feedback: fb("non sequitur = 'it does not follow' (라틴어).", "That's a non sequitur.", "논리적 비약.", "a complete non sequitur", "완전한 논리적 비약"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:tautology"], sentence: "'A free gift' is a ___: all gifts are free.",
          answers: ["tautology", "pleonasm"], traps: { theology: "theology는 신학입니다.", tautologic: "명사형은 tautology입니다." },
          feedback: fb("tautology = 동어반복.", "'A free gift' is a tautology.", "형용사 tautological.", "tautological", "동어반복의"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:induction"], prompt: "'Every swan I have seen is white, so all swans are white.' This is reasoning by ___.",
          options: [
            { text: "induction", why: "정답. 개별 관찰에서 일반 결론으로 (귀납)." },
            { text: "deduction", why: "연역은 일반 원리에서 개별 결론을 끌어냅니다." },
            { text: "tautology", why: "같은 말을 되풀이한 동어반복이 아닙니다. 본 사례들에서 '모든 백조'로 넓힌 귀납입니다." },
          ],
          answer: 0,
          feedback: fb("induction = 귀납 (결론이 틀릴 수 있음).", "Black swans were later found in Australia.", "귀납의 한계를 보여 주는 고전적 예.", "inductive reasoning", "귀납적 추론"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:deduction"], sentence: "All humans are mortal; Socrates is human; therefore Socrates is mortal. This is an induction.",
          answers: ["All humans are mortal; Socrates is human; therefore Socrates is mortal. This is a deduction", "All humans are mortal; Socrates is human; therefore Socrates is mortal. This is deduction"],
          feedback: fb("일반 → 개별 = 연역.", "This is a deduction.", "고전적 삼단논법.", "deductive reasoning", "연역적 추론"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:axiom"], sentence: "It is an ___ of economics that people respond to incentives.",
          answers: ["axiom", "assumption", "principle"], traps: { axis: "axis는 축입니다.", axe: "axe는 도끼입니다." },
          feedback: fb("axiom = 공리, 자명한 원리.", "It is an axiom of economics that people respond to incentives.", "형용사 axiomatic.", "axiomatic", "자명한"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:corollary"], ko: "자유의 당연한 귀결은 책임이다.",
          words: ["The", "natural", "corollary", "of", "freedom", "is", "responsibility"], answers: ["The natural corollary of freedom is responsibility"],
          feedback: fb("corollary = 필연적 결과.", "The natural corollary of freedom is responsibility.", "corollary of/to.", "a natural corollary", "당연한 귀결"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:non-sequitur", "vocab:deduction"], source: "그 결론은 전제에서 논리적으로 도출되지 않는다.",
          answers: ["The conclusion does not follow logically from the premises", "The conclusion doesn't follow logically from the premises", "The conclusion does not logically follow from the premises", "The conclusion cannot be logically deduced from the premises", "The conclusion does not follow logically from the premise"],
          feedback: fb("follow from = ~에서 도출되다.", "The conclusion does not follow logically from the premises.", "= non sequitur.", "follow from", "~에서 도출되다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Qualifying claims", titleKo: "주장 한정",
      objective: "주장의 범위를 정밀하게 한정하는 표현(most / a significant minority, to some extent, in principle, strictly speaking, by and large, all else being equal)으로 과도한 일반화를 피합니다.",
      grammarTopicId: "precise-qualification",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:precise-qualification"], prompt: "Which claim is the most precisely qualified?",
          options: [
            { text: "By and large, the policy has reduced unemployment, at least in urban areas.", why: "정답. 범위(by and large)와 조건(at least in urban areas) 한정." },
            { text: "The policy has completely solved unemployment everywhere.", why: "completely와 everywhere가 주장을 끝까지 넓힙니다. By and large와 at least로 범위를 좁히세요." },
            { text: "The policy maybe did something, perhaps.", why: "지나치게 모호해 주장이 없습니다." },
          ],
          answer: 0,
          feedback: fb("범위 + 조건 = 정밀한 주장.", "By and large, the policy has reduced unemployment, at least in urban areas.", "과장도 모호함도 피하기.", "by and large", "대체로"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:precise-qualification"], sentence: "___ speaking, a tomato is a fruit, not a vegetable.",
          answers: ["Strictly", "Technically", "Botanically"], traps: { Strict: "문장 부사는 Strictly speaking.", Strongly: "Strongly speaking은 쓰지 않습니다." },
          feedback: fb("strictly speaking = 엄밀히 말하면.", "Strictly speaking, a tomato is a fruit.", "정의를 엄밀하게 적용.", "strictly speaking", "엄밀히 말하면"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:precise-qualification"], sentence: "In principal, I agree, but the details worry me.",
          answers: ["In principle, I agree, but the details worry me", "In principle I agree, but the details worry me"],
          feedback: fb("principle(원칙) / principal(교장, 주요한).", "In principle, I agree, but the details worry me.", "원칙적으로는 동의.", "in principle", "원칙적으로"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:precise-qualification"], instruction: "Qualify the claim using 'to some extent'.", source: "Social media causes loneliness.",
          answers: ["To some extent, social media causes loneliness", "Social media causes loneliness to some extent", "Social media may, to some extent, cause loneliness", "To some extent, social media can cause loneliness", "Social media can, to some extent, cause loneliness"],
          feedback: fb("to some extent = 어느 정도.", "To some extent, social media causes loneliness.", "인과의 정도 한정.", "to a large extent", "상당 부분"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:precise-qualification"], prompt: "'All else being equal, smaller classes lead to better results.' What does 'all else being equal' do?",
          options: [
            { text: "It limits the claim to cases where other factors don't change", why: "정답. 다른 조건이 같다면." },
            { text: "It means the claim is always true", why: "오히려 조건을 붙여 한정합니다." },
            { text: "It means all classes are equal", why: "학급이 모두 같다는 뜻이 아닙니다. '다른 조건이 모두 같다면'이라며 주장의 범위를 제한합니다." },
          ],
          answer: 0,
          feedback: fb("all else being equal = ceteris paribus.", "All else being equal, smaller classes lead to better results.", "변수 통제 전제.", "all things being equal", "다른 조건이 같다면"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:precise-qualification"], ko: "상당수의 소수 응답자가 그 계획에 반대했다.",
          words: ["A", "significant", "minority", "of", "respondents", "opposed", "the", "plan"], answers: ["A significant minority of respondents opposed the plan"],
          feedback: fb("a significant minority = 무시할 수 없는 소수.", "A significant minority of respondents opposed the plan.", "some보다 정밀.", "a significant minority", "상당수의 소수"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:precise-qualification"], source: "대체로 그 연구 결과는 신뢰할 만하지만, 표본이 작다.",
          answers: ["By and large, the findings are reliable, but the sample is small", "On the whole, the findings are reliable, but the sample is small", "By and large, the study's findings are reliable, although the sample is small", "Broadly speaking, the findings are reliable, but the sample is small", "By and large the results are reliable, but the sample is small"],
          feedback: fb("by and large / on the whole.", "By and large, the findings are reliable, but the sample is small.", "평가 + 한계.", "on the whole", "전반적으로"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: stressing qualifiers", titleKo: "발음: 한정어 강세",
      objective: "주장의 범위를 정하는 한정어(SOME, MOST, in PRINCIPLE, NOT ALL)에 강세를 두어 정확한 의미를 전달하고, 잘못 이해된 범위를 바로잡습니다.",
      pronunciationId: "qualifier-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:qualifier-stress"], prompt: "Someone says 'So you think the policy failed.' You reply: 'I said it PARTLY failed.' Why stress 'partly'?",
          options: [
            { text: "To correct the scope of the claim", why: "정답. 범위 정정." },
            { text: "To show you are angry about the policy", why: "감정이 아니라 정확성을 위한 강세입니다." },
            { text: "Because 'partly' always takes stress", why: "항상이 아니라 대조할 때 강세를 받습니다." },
          ],
          answer: 0,
          feedback: fb("한정어 강세 = 범위 정정.", "i SAID it PARTly FAILED", "오해 방지.", "partly", "부분적으로"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:qualifier-stress", "speaking"],
          target: "Not all experts agree, but most of them do.",
          feedback: fb("NOT ALL vs MOST 대조.", "NOT ALL EXperts aGREE | but MOST of them DO", "범위 대조.", "not all", "모두는 아닌"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:qualifier-stress", "listening"],
          audio: "In PRINCIPLE, I support the idea.",
          options: ["The speaker agrees with the idea but has doubts about how it will work.", "The speaker strongly opposes the idea.", "The speaker supports the idea without any doubts."], answers: ["The speaker agrees with the idea but has doubts about how it will work."],
          feedback: fb("PRINCIPLE 강세 = 실제로는 의문.", "in PRINciple | i supPORT the iDEA ↘↗", "하강-상승조로 단서 암시.", "in principle", "원칙적으로는"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:qualifier-stress"], prompt: "'There's SOME evidence for it.' With strong stress on 'some', what is implied?",
          options: [
            { text: "The evidence is limited", why: "정답. SOME 강세 = 많지 않다." },
            { text: "There is a lot of evidence", why: "강세가 오히려 양이 적음을 암시합니다." },
            { text: "There is no evidence", why: "약간은 있다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("강세 SOME /sʌm/ = 제한적.", "there's SOME EVidence ↘↗ (but not much)", "약형 /səm/과 다름.", "some evidence", "어느 정도의 증거"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:qualifier-stress", "speaking"],
          target: "Strictly speaking, that's not a contradiction; it's a paradox.",
          feedback: fb("대조어 강세.", "STRICTly SPEAKing | that's NOT a contraDICtion | it's a PARadox", "용어 구별.", "a contradiction", "모순"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:qualifier-stress", "listening"],
          audio: "The data suggest a link, not a cause.",
          answers: ["The data suggest a link, not a cause.", "The data suggest a link, not a cause", "The data suggests a link, not a cause"],
          feedback: fb("LINK vs CAUSE 대조.", "the DAta sugGEST a LINK | NOT a CAUSE", "상관 ≠ 인과.", "correlation is not causation", "상관관계는 인과관계가 아니다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Cross-examine an argument", titleKo: "말하기: 논증 반대 신문",
      objective: "상대의 논증에 숨은 전제, 범위, 논리적 비약을 정밀한 질문으로 검토합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:refutation-structures"],
          target: "Your argument rests on the assumption that people always act rationally.",
          feedback: fb("숨은 전제 지적.", "your ARgument RESTS on the asSUMPtion | that PEOple ALways act RAtionally", "rests on = ~에 기반한다.", "rest on an assumption", "가정에 기반하다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:precise-qualification"],
          target: "Opponent: Studies show that video games make children violent.", promptKo: "범위를 묻는 질문을 하세요 (Which studies? / All children? / To what extent?).",
          requirements: [
            { pattern: "\\b(which studies|all children|to what extent|how many|in what way|what kind of|every child|how much)\\b", label: "범위 질문" },
          ],
          feedback: fb("과도한 일반화 검토.", "Which studies, exactly? And do they show that all children become violent, or only some, and to what extent?", "정밀한 질문.", "to what extent", "어느 정도로"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:non-sequitur"],
          target: "Opponent: Crime rose after the new mayor took office, so his policies caused it.", promptKo: "논리적 비약을 지적하세요 (It doesn't follow that … / correlation / cause).",
          requirements: [
            { pattern: "\\b(doesn't follow|does not follow|correlation|causation|cause|non sequitur|coincidence)\\b", label: "비약 지적" },
          ],
          feedback: fb("시간적 선후 ≠ 인과.", "It doesn't follow that his policies caused it. Crime may have risen for other reasons; correlation isn't causation.", "post hoc 오류.", "correlation isn't causation", "상관은 인과가 아니다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:conditional-logic"],
          target: "Opponent: If you work hard, you'll succeed.", promptKo: "필요조건과 충분조건을 구별해 반박하세요 (necessary / sufficient / only if / even if).",
          requirements: [
            { pattern: "\\b(necessary|sufficient|only if|even if|not enough|guarantee)\\b", label: "조건 구별" },
          ],
          feedback: fb("필요조건 ≠ 충분조건.", "Hard work may be necessary, but it isn't sufficient; even if you work hard, you might not succeed.", "조건의 논리.", "necessary but not sufficient", "필요하지만 충분하지 않은"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which question is the most precise challenge to 'Everyone knows this policy has failed'?",
          options: [
            { text: "By what measure has it failed, and according to whom?", why: "정답. 기준과 근거를 묻습니다." },
            { text: "You're wrong.", why: "근거 없는 반박입니다." },
            { text: "Everyone knows lots of things.", why: "핵심을 다루지 않습니다." },
          ],
          answer: 0,
          feedback: fb("기준 + 출처 질문.", "By what measure has it failed, and according to whom?", "'everyone knows' = 군중에 호소.", "by what measure", "어떤 기준으로"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Philosophy", titleKo: "철학 어휘",
      objective: "철학적 논의에 쓰는 어휘(ethics, utilitarian, paradox, subjective, determinism, intrinsic)를 익힙니다.",
      vocabIds: ["ethics", "utilitarian", "paradox", "subjective", "determinism", "intrinsic"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:utilitarian"], prompt: "A ___ believes that the right action is the one that produces the greatest happiness for the greatest number.",
          options: [
            { text: "utilitarian", why: "정답. 공리주의자." },
            { text: "utopian", why: "utopian은 이상향을 추구하는 사람입니다." },
            { text: "authoritarian", why: "authoritarian은 권위주의자입니다." },
          ],
          answer: 0,
          feedback: fb("utilitarianism = 공리주의 (벤담, 밀).", "A utilitarian believes in the greatest happiness for the greatest number.", "결과 중심 윤리.", "utilitarianism", "공리주의"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:paradox"], sentence: "It's a ___ that the more choices we have, the less satisfied we sometimes feel.",
          answers: ["paradox"], traps: { parody: "parody는 패러디입니다.", paradigm: "paradigm은 패러다임입니다." },
          feedback: fb("paradox = 역설.", "It's a paradox that the more choices we have, the less satisfied we feel.", "형용사 paradoxical.", "paradoxically", "역설적으로"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:subjective"], prompt: "Whether a painting is beautiful is largely ___; people disagree.",
          options: [
            { text: "subjective", why: "정답. 주관적인." },
            { text: "objective", why: "objective는 객관적인으로 반대입니다." },
            { text: "subject", why: "subject는 '주제'나 '~의 영향을 받는'입니다. 사람마다 다른 '주관적인'은 subjective입니다." },
          ],
          answer: 0,
          feedback: fb("subjective ↔ objective.", "Beauty is largely subjective.", "개인의 판단에 따른.", "a subjective judgement", "주관적 판단"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:ethics"], sentence: "Medical ethic is a growing field.",
          answers: ["Medical ethics is a growing field"],
          feedback: fb("ethics (학문, 단수 취급).", "Medical ethics is a growing field.", "ethic = 개별 윤리관 (a work ethic).", "a strong work ethic", "강한 직업 윤리"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:intrinsic"], sentence: "Many philosophers argue that human life has ___ value, not just usefulness.",
          answers: ["intrinsic", "inherent"], traps: { extrinsic: "extrinsic은 외적인으로 반대 의미입니다.", intricate: "intricate는 복잡한입니다." },
          feedback: fb("intrinsic value = 내재적 가치.", "Human life has intrinsic value.", "↔ instrumental value.", "intrinsic value", "내재적 가치"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:determinism"], ko: "결정론자들은 자유 의지가 환상이라고 주장한다.",
          words: ["Supporters", "of", "determinism", "argue", "that", "free", "will", "is", "an", "illusion"], answers: ["Supporters of determinism argue that free will is an illusion"],
          feedback: fb("determinism = 결정론.", "Supporters of determinism argue that free will is an illusion.", "free will = 자유 의지.", "free will", "자유 의지"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:subjective", "vocab:ethics"], source: "도덕적 판단은 순전히 주관적인가?",
          answers: ["Are moral judgements purely subjective?", "Are moral judgments purely subjective?", "Is moral judgement purely subjective?", "Are moral judgements entirely subjective?", "Are ethical judgements purely subjective?"],
          feedback: fb("purely subjective.", "Are moral judgements purely subjective?", "철학의 핵심 질문.", "moral judgement", "도덕적 판단"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Counter-argument structures", titleKo: "반론 구조",
      objective: "상대 논증을 정밀하게 반박하는 구조(While it is true that X, it does not follow that Y / This argument rests on the assumption that … / Even if we accept that …, … / Far from X, Y)를 사용합니다.",
      grammarTopicId: "refutation-structures",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:refutation-structures"], prompt: "Choose the most precise refutation.",
          options: [
            { text: "While it is true that exports have risen, it does not follow that the economy is healthy.", why: "정답. 사실 인정 + 추론 반박." },
            { text: "Exports have risen, so you're completely wrong.", why: "논리가 연결되지 않습니다." },
            { text: "I don't like your argument.", why: "근거 없는 거부입니다." },
          ],
          answer: 0,
          feedback: fb("While it is true that …, it does not follow that …", "While it is true that exports have risen, it does not follow that the economy is healthy.", "사실은 인정, 추론은 거부.", "it does not follow that", "~라는 결론이 나오지 않는다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:refutation-structures"], sentence: "___ from reducing crime, the policy appears to have increased it.",
          answers: ["Far"], traps: { Apart: "Apart from은 '~을 제외하고'로 의미가 다릅니다.", Away: "Away from은 장소적 의미입니다." },
          feedback: fb("Far from + -ing = ~하기는커녕.", "Far from reducing crime, the policy appears to have increased it.", "기대와 정반대 결과.", "far from", "~하기는커녕"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:refutation-structures"], sentence: "Even we accept that the figures are accurate, they cover only one year.",
          answers: ["Even if we accept that the figures are accurate, they cover only one year"],
          feedback: fb("Even if = 설령 ~라 하더라도.", "Even if we accept that the figures are accurate, they cover only one year.", "양보 후 반박.", "even if we accept", "설령 받아들인다 해도"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:refutation-structures"], instruction: "Rewrite using 'rests on the assumption that'.", source: "The argument assumes that all voters are well informed.",
          answers: ["The argument rests on the assumption that all voters are well informed", "This argument rests on the assumption that all voters are well informed"],
          feedback: fb("rests on the assumption that.", "The argument rests on the assumption that all voters are well informed.", "숨은 전제 드러내기.", "rest on", "~에 기반하다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:refutation-structures"], prompt: "Which phrase concedes a point before rejecting the conclusion?",
          options: [
            { text: "Granted, the scheme is popular; however, popularity is not evidence of effectiveness.", why: "정답. 양보 + 반박." },
            { text: "The scheme is popular and effective.", why: "인정만 하고 반박이 없습니다. Granted로 인정한 뒤 however로 결론을 뒤집어야 합니다." },
            { text: "Popularity, effectiveness, whatever.", why: "whatever는 논의를 포기하는 말입니다. Granted로 인정한 뒤 however로 결론을 뒤집어야 합니다." },
          ],
          answer: 0,
          feedback: fb("Granted, …; however, …", "Granted, the scheme is popular; however, popularity is not evidence of effectiveness.", "공정한 반박.", "granted", "인정하건대"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:refutation-structures"], ko: "이것이 그 이론이 틀렸다는 것을 의미하지는 않는다.",
          words: ["This", "is", "not", "to", "say", "that", "the", "theory", "is", "wrong"], answers: ["This is not to say that the theory is wrong"],
          feedback: fb("This is not to say that = 그렇다고 ~라는 뜻은 아니다.", "This is not to say that the theory is wrong.", "과잉 해석 방지.", "this is not to say", "그렇다고 ~는 아니다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:refutation-structures"], source: "설령 그 연구가 옳다 하더라도, 그 결과를 모든 나라에 적용할 수는 없다.",
          answers: ["Even if the study is correct, its findings cannot be applied to every country", "Even if the study is right, its results cannot be applied to all countries", "Even if we accept the study, its findings cannot be applied to every country", "Even if the study is correct, the results cannot be applied to every country", "Even if the research is correct, its findings cannot be applied to all countries"],
          feedback: fb("Even if + 현재.", "Even if the study is correct, its findings cannot be applied to every country.", "일반화 반박.", "apply to", "~에 적용하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a philosophical essay", titleKo: "읽기: 철학 에세이",
      objective: "'트롤리 문제'를 다룬 철학 에세이를 읽고, 사고 실험의 변형, 공리주의적 논증, 직관에 관한 상반된 입장을 정밀하게 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: TROLLEY, question: "Who first described the thought experiment?",
          options: [
            { text: "Philippa Foot, in 1967", why: "정답." },
            { text: "Judith Jarvis Thomson, in 1967", why: "톰슨은 이름을 붙이고 변형을 만들었습니다." },
            { text: "An anonymous tram driver", why: "전차 기관사는 나오지 않습니다. first described by 뒤의 Philippa Foot이 답입니다." },
          ],
          answer: 0,
          feedback: fb("first described by.", "first described by the British philosopher Philippa Foot in 1967", "이름은 톰슨이 붙임.", "thought experiment", "사고 실험"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:utilitarian"], passage: TROLLEY, question: "What is the utilitarian position, as described in the text?",
          options: [
            { text: "The right action produces the best overall consequences", why: "정답." },
            { text: "One should never harm anyone, whatever the result", why: "그것은 의무론적 입장에 가깝습니다." },
            { text: "Moral decisions should be left to chance", why: "운에 맡긴다는 말은 없습니다. according to which 뒤의 best overall consequences가 설명입니다." },
          ],
          answer: 0,
          feedback: fb("according to which = 그에 따르면.", "the right action is the one that produces the best overall consequences", "결과주의.", "overall consequences", "전체적 결과"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: TROLLEY, question: "What is different about Thomson's 'bridge' version?",
          options: [
            { text: "You must push a man to his death rather than redirect the tram", why: "정답." },
            { text: "More people would die", why: "The arithmetic is identical." },
            { text: "The tram cannot be stopped", why: "그를 밀면 멈출 수 있습니다." },
          ],
          answer: 0,
          feedback: fb("결과는 같고 행위가 다름.", "The only way to stop the tram is to push him off the bridge", "The arithmetic is identical.", "identical", "동일한"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:intrinsic"], passage: TROLLEY, question: "According to one explanation, why might pushing the man be wrong?",
          options: [
            { text: "He would be used merely as a means, violating his intrinsic dignity", why: "정답." },
            { text: "He might survive the fall", why: "떨어진 뒤 살아남는다는 말은 없습니다. used merely as a tool, 사람을 도구로만 쓰는 것이 문제입니다." },
            { text: "The tram would not stop", why: "전차는 멈춥니다. 결과가 같은데도 사람을 도구로만 쓰는 것이 문제라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("수단으로만 사용 = 존엄 침해 (칸트적 사고).", "used merely as a tool, which violates his intrinsic dignity", "means vs side effect.", "a means to an end", "목적을 위한 수단"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:refutation-structures"], passage: TROLLEY, question: "What does 'It does not follow, of course, that our intuitions are always reliable' do in the argument?",
          options: [
            { text: "It warns against concluding that intuitions must be correct", why: "정답." },
            { text: "It proves that intuitions are always wrong", why: "항상 틀렸다는 주장이 아닙니다." },
            { text: "It changes the topic", why: "같은 논의를 이어 갑니다." },
          ],
          answer: 0,
          feedback: fb("It does not follow that = 비약 차단.", "It does not follow … that our intuitions are always reliable.", "정밀한 한정.", "intuition", "직관"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:precise-qualification"], passage: TROLLEY, question: "What is the writer's main conclusion?",
          options: [
            { text: "A principle that seems obviously true may lead to unacceptable conclusions in other cases", why: "정답." },
            { text: "Utilitarianism is completely correct", why: "필자는 한쪽을 지지하지 않습니다." },
            { text: "The trolley problem has been solved", why: "본문은 해결되었다고 하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("if nothing else = 다른 건 몰라도.", "What the trolley problem shows, if nothing else, is that …", "신중한 결론.", "if nothing else", "적어도"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an academic debate", titleKo: "듣기: 학술 토론",
      objective: "자율주행차의 윤리를 다루는 연습용 가상 학술 토론을 듣고, 각 화자의 주장 범위, 전제, 반박 방식을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:precise-qualification"],
          audio: "(practice debate) By and large, self-driving cars will reduce accidents, at least once the technology matures.",
          options: ["Generally yes, but only after the technology improves.", "They will eliminate all accidents immediately.", "They will increase accidents."], answers: ["Generally yes, but only after the technology improves."],
          feedback: fb("by and large + at least once.", "BY and LARGE | … at LEAST once the techNOLogy maTURES", "범위와 조건 한정.", "mature", "성숙하다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:refutation-structures"],
          audio: "That argument rests on the assumption that the software will never fail.",
          answers: ["That argument rests on the assumption that the software will never fail.", "That argument rests on the assumption that the software will never fail"],
          feedback: fb("rests on the assumption.", "that ARgument RESTS on the asSUMPtion | that the SOFTware will NEVer FAIL", "숨은 전제.", "never fail", "결코 실패하지 않다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:utilitarian"],
          audio: "A purely utilitarian car would sacrifice its passenger to save five pedestrians. Would anyone buy it?",
          options: ["Utilitarian rules might make the cars unattractive to buyers.", "Everyone wants a utilitarian car.", "Pedestrians should buy the cars."], answers: ["Utilitarian rules might make the cars unattractive to buyers."],
          feedback: fb("수사 의문 = 반론.", "would ANyone BUY it ↗", "실용적 반박.", "sacrifice", "희생시키다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:conditional-logic"],
          audio: "Safety is necessary but not sufficient for public trust.",
          answers: ["Safety is necessary but not sufficient for public trust.", "Safety is necessary but not sufficient for public trust"],
          feedback: fb("necessary but not sufficient.", "SAFEty is NECessary | but NOT sufFIcient for PUBlic TRUST", "조건 구별.", "public trust", "대중의 신뢰"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:qualifier-stress"],
          audio: "I didn't say ALL drivers are careless. I said MANY are.",
          options: ["The speaker is correcting how broad their claim was.", "The speaker thinks all drivers are careless.", "The speaker is talking about one driver."], answers: ["The speaker is correcting how broad their claim was."],
          feedback: fb("ALL vs MANY 대조 강세.", "i DIDn't say ALL DRIvers | i said MANy ARE", "범위 정정.", "careless", "부주의한"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:refutation-structures"],
          target: "Debater: Self-driving cars are safer, so we should ban human drivers immediately.", promptKo: "사실은 인정하되 결론을 반박하세요 (While it is true that …, it does not follow that …).",
          requirements: [
            { pattern: "\\b(while it is true|while it's true|granted|even if|admittedly)\\b[\\s\\S]*\\b(does not follow|doesn't follow|not necessarily|does not mean|doesn't mean|however|but)\\b", label: "양보 + 반박" },
          ],
          feedback: fb("인정 + 비약 지적.", "While it is true that they may be safer, it does not follow that we should ban human drivers immediately.", "결론의 범위 반박.", "ban immediately", "즉시 금지하다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a refutation essay", titleKo: "쓰기: 반박 에세이",
      objective: "주어진 주장('Technology always makes us happier')을 반박하는 에세이를 씁니다. 상대 주장을 공정하게 요약하고, 숨은 전제와 논리적 비약을 지적하며, 정밀하게 한정된 결론을 제시합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:refutation-structures"], prompt: "Which opening is the fairest way to begin a refutation?",
          options: [
            { text: "Supporters of this view point out, with some justification, that technology has made life easier in many ways.", why: "정답. 상대 주장을 공정하게 요약." },
            { text: "Only fools believe that technology makes us happier.", why: "상대를 바보라고 부르는 인신공격입니다. 공정한 반박은 with some justification처럼 일리를 먼저 인정합니다." },
            { text: "Technology is bad.", why: "근거 없는 단정입니다." },
          ],
          answer: 0,
          feedback: fb("공정한 요약 (steelman).", "Supporters of this view point out, with some justification, that …", "with some justification = 어느 정도 타당하게.", "with some justification", "어느 정도 근거 있게"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:precise-qualification"], instruction: "Make the claim more precise using 'in many cases'.", source: "Technology isolates people.",
          answers: ["In many cases, technology isolates people", "Technology isolates people in many cases", "In many cases, technology can isolate people", "Technology can, in many cases, isolate people"],
          feedback: fb("범위 한정.", "In many cases, technology isolates people.", "always/never 피하기.", "in many cases", "많은 경우에"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:refutation-structures", "grammar:precise-qualification", "vocab:non-sequitur"],
          prompt: "Write a refutation essay (150–190 words) of the claim: 'Technology always makes us happier.'",
          promptKo: "'기술은 언제나 우리를 더 행복하게 한다'는 주장을 반박하는 에세이를 150~190단어로 쓰세요. 상대 주장의 공정한 요약, 반박 구조(While it is true that …, it does not follow that … / rests on the assumption / Even if …) 2개 이상, 주장 한정 표현(by and large / to some extent / in many cases / strictly speaking) 1개 이상, 논리 어휘(non sequitur / premise / assumption / correlation) 1개 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(while it is true|it does not follow|it doesn't follow|rests on the assumption|even if we accept|even if|far from|this is not to say)\\b[\\s\\S]*\\b(while it is true|it does not follow|it doesn't follow|rests on the assumption|even if we accept|even if|far from|this is not to say)\\b", label: "반박 구조 2개" },
            { pattern: "\\b(by and large|to some extent|in many cases|strictly speaking|in principle|all else being equal|on the whole)\\b", label: "주장 한정" },
            { pattern: "\\b(non sequitur|premise|assumption|correlation|causation|fallacy)\\b", label: "논리 어휘" },
          ],
          sample: "Supporters of the claim that technology always makes us happier point out, with some justification, that modern inventions have made life safer, healthier and more convenient. Few people would wish to give up antibiotics or washing machines.\nWhile it is true that technology has improved our material conditions, it does not follow that it has made us happier. The argument rests on the assumption that convenience and happiness are the same thing. They are not. By and large, research on well-being suggests that close relationships and a sense of purpose matter far more than possessions.\nMoreover, the word 'always' is impossible to defend. Even if we accept that smartphones help us stay in touch, there is evidence that heavy social media use is linked to anxiety in some young people. Strictly speaking, such a correlation does not prove causation, but it is enough to show that the benefits are not automatic.\nThis is not to say that technology makes us unhappy. A more defensible conclusion is that technology can, in many cases, support happiness, but only when it is used with care.",
          feedback: fb("공정한 요약 → 전제 공격 → 범위 반박 → 한정된 결론.", "The argument rests on the assumption that convenience and happiness are the same thing.", "always 같은 절대어 공략.", "a more defensible conclusion", "더 옹호 가능한 결론"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Conditional reasoning", titleKo: "조건 추론",
      objective: "if(충분조건), only if(필요조건), if and only if(필요충분조건), even if(조건과 무관), unless의 논리적 의미를 정확히 구별하고, necessary/sufficient condition을 사용해 논증합니다.",
      grammarTopicId: "conditional-logic",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:conditional-logic"], prompt: "'You can vote only if you are over 18.' What does this mean?",
          options: [
            { text: "Being over 18 is necessary, but other conditions may also apply", why: "정답. only if = 필요조건." },
            { text: "Everyone over 18 can definitely vote", why: "그것은 충분조건(if)의 해석입니다." },
            { text: "People under 18 can vote", why: "only if는 꼭 필요한 조건입니다. 18세를 넘지 않으면 투표할 수 없으니 반대입니다." },
          ],
          answer: 0,
          feedback: fb("only if = 필요조건 (등록 등 다른 조건도 필요할 수 있음).", "You can vote only if you are over 18.", "if = 충분조건.", "only if", "~인 경우에만"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:conditional-logic"], sentence: "A number is even if and ___ if it is divisible by two.",
          answers: ["only"], traps: { also: "정형 표현은 if and only if입니다.", just: "if and only if (iff)." },
          feedback: fb("if and only if = 필요충분조건.", "A number is even if and only if it is divisible by two.", "수학·논리에서 iff.", "if and only if", "~일 때 그리고 그때에만"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:conditional-logic"], sentence: "Even you apologise, she won't forgive you.",
          answers: ["Even if you apologise, she won't forgive you", "Even if you apologize, she won't forgive you"],
          feedback: fb("even if = 조건과 관계없이 결과 동일.", "Even if you apologise, she won't forgive you.", "even though는 사실 전제.", "even if", "설령 ~하더라도"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:conditional-logic"], instruction: "Rewrite using 'a necessary but not sufficient condition'.", source: "You need money to be happy, but money alone won't make you happy.",
          answers: ["Money is a necessary but not sufficient condition for happiness", "Money is a necessary but not a sufficient condition for happiness", "Money is a necessary, but not sufficient, condition for happiness", "Money is a necessary but not sufficient condition of happiness"],
          feedback: fb("necessary but not sufficient.", "Money is a necessary but not sufficient condition for happiness.", "철학·논리의 정밀 표현.", "a sufficient condition", "충분조건"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:conditional-logic"], prompt: "'If it rains, the match is cancelled.' The match was cancelled. Can we conclude that it rained?",
          options: [
            { text: "No, it may have been cancelled for another reason", why: "정답. 후건 긍정의 오류." },
            { text: "Yes, definitely", why: "다른 원인이 있을 수 있어 확정할 수 없습니다." },
            { text: "Yes, because 'if' means 'only if'", why: "if는 only if와 다릅니다." },
          ],
          answer: 0,
          feedback: fb("affirming the consequent = 후건 긍정 오류.", "The match could have been cancelled for other reasons.", "if ≠ only if.", "affirming the consequent", "후건 긍정의 오류"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:conditional-logic"], ko: "모든 조건이 충족되지 않는 한 계약은 유효하지 않다.",
          words: ["The", "contract", "is", "not", "valid", "unless", "all", "the", "conditions", "are", "met"], answers: ["The contract is not valid unless all the conditions are met"],
          feedback: fb("not … unless = only if.", "The contract is not valid unless all the conditions are met.", "조건 충족 = meet conditions.", "meet the conditions", "조건을 충족하다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:conditional-logic"], source: "노력은 성공의 필요조건이지 충분조건은 아니다.",
          answers: ["Effort is a necessary but not a sufficient condition for success", "Hard work is a necessary but not a sufficient condition for success", "Effort is a necessary but not sufficient condition for success", "Effort is a necessary condition for success, but not a sufficient one", "Hard work is a necessary but not sufficient condition for success"],
          feedback: fb("necessary vs sufficient.", "Effort is a necessary but not a sufficient condition for success.", "not … one으로 반복 회피 가능.", "a necessary condition", "필요조건"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 4 exam", titleKo: "4단원 시험",
      objective: "C2 4단원의 논리·철학 어휘, 주장 한정, 반론 구조, 조건 추론, 한정어 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:conditional-logic"], prompt: "'You'll pass only if you revise.' Which is true?",
          options: [
            { text: "If you don't revise, you won't pass", why: "정답. 필요조건." },
            { text: "If you revise, you will certainly pass", why: "only if는 충분조건을 보장하지 않습니다." },
            { text: "Revising has nothing to do with passing", why: "only if you revise는 복습이 꼭 필요하다는 뜻입니다. 관계없다는 말과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("only if = 필요조건.", "If you don't revise, you won't pass.", "대우 관계.", "only if", "~해야만"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:refutation-structures"], sentence: "___ from helping the poor, the tax has made them poorer.",
          answers: ["Far"], traps: { Apart: "Apart from은 '~을 제외하고'입니다.", Instead: "Instead of + -ing 구조입니다." },
          feedback: fb("Far from + -ing.", "Far from helping the poor, the tax has made them poorer.", "정반대 결과.", "far from", "~하기는커녕"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:ethics"], sentence: "She has a very strong work ethics.",
          answers: ["She has a very strong work ethic"],
          feedback: fb("a work ethic (단수).", "She has a very strong work ethic.", "ethics = 윤리학.", "work ethic", "직업 윤리"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:refutation-structures"], instruction: "Rewrite using 'it does not follow that'.", source: "He is rich, but that doesn't mean he is happy.",
          answers: ["He is rich, but it does not follow that he is happy", "He is rich, but it doesn't follow that he is happy", "Although he is rich, it does not follow that he is happy", "While he is rich, it does not follow that he is happy"],
          feedback: fb("it does not follow that.", "He is rich, but it does not follow that he is happy.", "논리적 비약 차단.", "it does not follow", "~라는 결론은 나오지 않는다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:tautology"], prompt: "Which phrase is a tautology?",
          options: [
            { text: "past history", why: "정답. history는 이미 과거." },
            { text: "recent history", why: "recent는 범위를 한정하는 정보입니다." },
            { text: "ancient history", why: "ancient는 시대를 구체화합니다." },
          ],
          answer: 0,
          feedback: fb("동어반복: past history, free gift, end result.", "past history → history", "불필요한 중복.", "end result", "최종 결과(동어반복)"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: TROLLEY, question: "What do most people say they would do in the original lever version?",
          options: [
            { text: "Pull the lever", why: "정답." },
            { text: "Do nothing", why: "Most people … say that they would pull the lever라고 했습니다. 망설이는 것은 다리에서 미는 경우입니다." },
            { text: "Push a man off the bridge", why: "그것은 변형된 다리 버전입니다." },
          ],
          answer: 0,
          feedback: fb("Most people … would pull the lever.", "Most people who are asked say that they would pull the lever.", "다리 버전에서는 반대.", "pull the lever", "레버를 당기다"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:qualifier-stress"],
          audio: "The results are SOMEWHAT encouraging.",
          options: ["The results are only moderately positive.", "The results are extremely positive.", "The results are terrible."], answers: ["The results are only moderately positive."],
          feedback: fb("SOMEWHAT 강세 = 제한적 긍정.", "the reSULTS are SOMEwhat enCOURaging", "한정어 강조.", "somewhat", "다소"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:paradox"], ko: "역설적으로, 더 많이 알수록 모르는 것이 더 많다는 것을 깨닫는다.",
          words: ["Paradoxically,", "the", "more", "we", "know,", "the", "more", "we", "realise", "we", "don't", "know"], answers: ["Paradoxically, the more we know, the more we realise we don't know"],
          feedback: fb("the more …, the more ….", "Paradoxically, the more we know, the more we realise we don't know.", "역설의 전형.", "paradoxically", "역설적으로"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:precise-qualification"], prompt: "Which version avoids over-generalisation?",
          options: [
            { text: "In many cases, remote work increases productivity.", why: "정답." },
            { text: "Remote work always increases productivity.", why: "always는 반례 하나로 무너집니다." },
            { text: "Remote work never works.", why: "never도 과도한 일반화입니다." },
          ],
          answer: 0,
          feedback: fb("in many cases.", "In many cases, remote work increases productivity.", "절대어 피하기.", "over-generalisation", "과잉 일반화"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:refutation-structures", "vocab:intrinsic"], source: "그렇다고 해서 경제적 가치가 내재적 가치보다 중요하다는 뜻은 아니다.",
          answers: ["This is not to say that economic value is more important than intrinsic value", "That is not to say that economic value is more important than intrinsic value", "This does not mean that economic value is more important than intrinsic value", "This is not to say that economic value matters more than intrinsic value", "That does not mean that economic value is more important than intrinsic value"],
          feedback: fb("This is not to say that.", "This is not to say that economic value is more important than intrinsic value.", "과잉 해석 방지.", "intrinsic value", "내재적 가치"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "precise-qualification",
      level: "C2",
      title: "Qualifying claims precisely",
      titleKo: "주장의 범위 정밀하게 한정하기",
      concept:
        "C2 수준의 논증은 주장을 무조건 약하게 만드는 것이 아니라, 정확히 어디까지 참인지를 밝힙니다. 수량 한정(most, a significant minority, in many cases), 정도 한정(to some extent, to a large extent, somewhat), 관점 한정(strictly speaking, technically, in principle), 일반화 한정(by and large, on the whole, broadly speaking), 조건 한정(all else being equal, at least in …)을 사용해 과도한 일반화와 지나친 모호함 사이의 정확한 지점을 찾습니다.",
      structure: {
        formulas: [
          "수량: most / many / a significant minority of + 명사",
          "정도: to some/a large/a limited extent",
          "관점: strictly speaking / technically / in principle",
          "일반화: by and large / on the whole / broadly speaking",
          "조건: all else being equal / at least in + 범위",
        ],
        parts: [
          { label: "scope", ko: "누구에게, 어디까지 해당하는가" },
          { label: "degree", ko: "얼마나 강하게 참인가" },
          { label: "conditions", ko: "어떤 조건에서 참인가" },
        ],
        wordOrder: "문장 부사형 한정어(By and large, Strictly speaking, In principle)는 보통 문두에 쉼표와 함께 둡니다. 정도 표현(to some extent)은 문두, 문미, 또는 조동사 뒤에 삽입할 수 있습니다: 'Social media may, to some extent, cause loneliness.' 범위 조건(at least in urban areas)은 주로 문미에 덧붙입니다.",
      },
      explanation: [
        {
          heading: "과장과 모호함 사이",
          body:
            "논증에서 가장 흔한 약점은 과도한 일반화입니다. 'The policy has completely solved unemployment everywhere'는 반례 하나만 있어도 무너집니다. 반대로 'The policy maybe did something, perhaps'처럼 지나치게 흐리면 아무 주장도 하지 않은 것과 같습니다. 정밀한 한정은 이 둘 사이의 정확한 지점을 찾는 것입니다. 'By and large, the policy has reduced unemployment, at least in urban areas'는 일반적 경향(by and large)과 적용 범위(at least in urban areas)를 명시해, 증거가 뒷받침하는 만큼만 주장합니다. 이렇게 쓰면 독자의 신뢰를 얻고 반론에도 강해집니다.",
        },
        {
          heading: "관점과 정의의 한정",
          body:
            "strictly speaking은 '용어를 엄밀하게 정의하면'이라는 뜻으로, 일상적 이해와 전문적 정의가 다를 때 씁니다. 'Strictly speaking, a tomato is a fruit.' technically도 비슷하게 쓰입니다. in principle은 '원칙적으로는'이라는 뜻으로, 이론상 동의하지만 실제 적용에는 의문이 있음을 암시합니다: 'In principle, I agree, but the details worry me.' principle(원칙)과 principal(주요한, 교장)은 철자가 혼동되기 쉬우니 주의하세요. all else being equal(라틴어 ceteris paribus)은 다른 변수가 변하지 않는다는 전제에서만 주장이 성립함을 밝혀, 경제학과 사회과학에서 자주 쓰입니다.",
        },
        {
          heading: "수량 표현의 정밀성",
          body:
            "수량 표현은 주장의 범위를 정하는 가장 직접적인 도구입니다. all, every, always, never 같은 절대어는 반례 하나로 반박되므로 증거가 완벽할 때만 씁니다. most, the majority는 절반 이상, many는 상당수, some은 일부, a few는 소수를 나타냅니다. a significant minority는 '소수이지만 무시할 수 없는 규모'라는 뜻으로, 단순한 some보다 훨씬 정밀합니다. 설문 결과를 보고할 때 '61% of respondents'처럼 수치를 직접 쓰는 것이 가장 정확하지만, 해석 문장에서는 'a clear majority', 'just over half'처럼 수치의 의미를 함께 전달하는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "By and large, the policy has reduced unemployment, at least in urban areas.", ko: "대체로 그 정책은 적어도 도시 지역에서는 실업을 줄였다.", note: "by and large + at least" },
        { en: "Strictly speaking, a tomato is a fruit.", ko: "엄밀히 말하면 토마토는 과일이다.", note: "strictly speaking" },
        { en: "In principle, I agree, but the details worry me.", ko: "원칙적으로는 동의하지만 세부 사항이 걱정된다.", note: "in principle" },
        { en: "To some extent, social media causes loneliness.", ko: "어느 정도는 소셜 미디어가 외로움을 유발한다.", note: "to some extent" },
        { en: "All else being equal, smaller classes lead to better results.", ko: "다른 조건이 같다면 소규모 학급이 더 나은 결과를 낸다.", note: "all else being equal" },
        { en: "A significant minority of respondents opposed the plan.", ko: "상당수의 소수 응답자가 그 계획에 반대했다.", note: "a significant minority" },
      ],
      mistakes: [
        { wrong: "In principal, I agree.", right: "In principle, I agree.", why: "principle(원칙)." },
        { wrong: "Strict speaking, it's a fruit.", right: "Strictly speaking, it's a fruit.", why: "부사 strictly." },
        { wrong: "Remote work always increases productivity.", right: "In many cases, remote work increases productivity.", why: "절대어는 반례에 취약." },
      ],
      comparison: {
        title: "과도한 주장 vs 정밀한 주장",
        headers: ["과도함", "정밀함"],
        rows: [
          { a: "Technology isolates people.", b: "In many cases, technology can isolate people." },
          { a: "Everyone opposed the plan.", b: "A significant minority opposed the plan." },
          { a: "The policy worked.", b: "By and large, the policy worked, at least in cities." },
          { a: "Smaller classes are better.", b: "All else being equal, smaller classes are better." },
        ],
        summary: "증거가 뒷받침하는 만큼만, 그러나 분명하게 주장하세요.",
      },
    },
    {
      id: "refutation-structures",
      level: "C2",
      title: "Counter-argument structures",
      titleKo: "반론 구조 (it does not follow, rests on the assumption, even if, far from)",
      concept:
        "정밀한 반박은 상대의 주장 전체를 부정하는 것이 아니라, 정확히 어느 부분이 약한지를 짚습니다. 사실은 인정하되 추론을 거부하는 'While it is true that X, it does not follow that Y', 숨은 전제를 드러내는 'This argument rests on the assumption that …', 양보한 뒤에도 결론이 성립하지 않음을 보이는 'Even if we accept that …, …', 기대와 정반대 결과를 보여 주는 'Far from X, Y', 과잉 해석을 막는 'This is not to say that …'이 대표적입니다.",
      structure: {
        formulas: [
          "While it is true that + 절, it does not follow that + 절",
          "This argument rests on the assumption that + 절",
          "Even if we accept that + 절, + 반박",
          "Far from + -ing / 명사, 주어 + 동사 (정반대)",
          "This is not to say that + 절 (과잉 해석 방지)",
        ],
        parts: [
          { label: "concede", ko: "사실·일부는 인정 (While it is true / Granted)" },
          { label: "target", ko: "추론·전제·범위를 정확히 공격" },
          { label: "limit", ko: "자기 주장도 과장하지 않기 (This is not to say)" },
        ],
        wordOrder: "Far from 뒤에는 동명사나 명사가 옵니다: 'Far from reducing crime, …'. Even if 뒤에는 현재 시제로 가정합니다: 'Even if we accept that the figures are accurate, …'. it does not follow that은 비인칭 it을 주어로 하며, 'it does not follow from this that …'처럼 근거를 명시할 수도 있습니다.",
      },
      explanation: [
        {
          heading: "사실과 추론을 분리하기",
          body:
            "많은 논증은 사실 자체는 옳지만, 그 사실에서 끌어낸 결론이 비약입니다. 'Exports have risen, so the economy is healthy'라는 주장에 대해 수출이 늘지 않았다고 반박하면 사실 싸움이 되지만, 'While it is true that exports have risen, it does not follow that the economy is healthy'라고 하면 사실은 인정하면서 추론의 약점을 정확히 공격할 수 있습니다. 이 구조는 상대에게 공정하다는 인상을 주어 설득력을 높입니다. 'Granted, …; however, …'나 'Admittedly, … but …'도 같은 역할을 합니다. 논리 용어로 결론이 전제에서 따라 나오지 않는 것을 non sequitur라고 합니다.",
        },
        {
          heading: "숨은 전제 드러내기",
          body:
            "모든 논증에는 명시되지 않은 전제가 있습니다. 'Self-driving cars are safer, so we should ban human drivers'는 '안전이 유일하게 중요한 가치다'와 '즉시 전환이 가능하다'라는 전제에 기대고 있습니다. 'This argument rests on the assumption that …'은 이런 숨은 전제를 드러내 상대가 그것을 방어하도록 만듭니다. 'The argument presupposes that …', 'This assumes, without evidence, that …'도 같은 기능을 합니다. 전제가 드러나면 청중이 스스로 그 타당성을 판단하게 되므로, 직접 공격하는 것보다 효과적인 경우가 많습니다.",
        },
        {
          heading: "양보와 한정으로 반박을 강화하기",
          body:
            "'Even if we accept that the figures are accurate, they cover only one year'는 상대의 가장 유리한 해석을 받아들이고도 결론이 성립하지 않음을 보여 주는 강력한 구조입니다. 'Far from reducing crime, the policy appears to have increased it'은 상대가 기대한 것과 정반대 결과를 제시해 극적인 효과를 냅니다. 마지막으로 'This is not to say that technology makes us unhappy'처럼 자신의 반박이 과도하게 해석되지 않도록 한정하면, 독자는 필자를 균형 잡힌 사람으로 신뢰합니다. 좋은 반박 에세이는 상대 주장 요약 → 전제 또는 추론 공격 → 양보 후 재반박 → 한정된 결론의 흐름을 가집니다.",
        },
      ],
      examples: [
        { en: "While it is true that exports have risen, it does not follow that the economy is healthy.", ko: "수출이 늘어난 것은 사실이지만, 그렇다고 경제가 건전하다는 결론이 나오지는 않는다.", note: "concede + reject inference" },
        { en: "The argument rests on the assumption that all voters are well informed.", ko: "그 논증은 모든 유권자가 정보를 잘 알고 있다는 가정에 기대고 있다.", note: "hidden premise" },
        { en: "Even if we accept that the figures are accurate, they cover only one year.", ko: "설령 수치가 정확하다고 받아들인다 해도, 1년치에 불과하다.", note: "even if" },
        { en: "Far from reducing crime, the policy appears to have increased it.", ko: "그 정책은 범죄를 줄이기는커녕 오히려 늘린 것으로 보인다.", note: "far from" },
        { en: "Granted, the scheme is popular; however, popularity is not evidence of effectiveness.", ko: "그 제도가 인기 있는 것은 인정하지만, 인기가 효과의 증거는 아니다.", note: "granted" },
        { en: "This is not to say that the theory is wrong.", ko: "그렇다고 그 이론이 틀렸다는 것은 아니다.", note: "limiting" },
      ],
      mistakes: [
        { wrong: "Even we accept that the figures are accurate, …", right: "Even if we accept that the figures are accurate, …", why: "even if." },
        { wrong: "Apart from reducing crime, the policy increased it.", right: "Far from reducing crime, the policy increased it.", why: "정반대 = far from." },
        { wrong: "It is not follow that …", right: "It does not follow that …", why: "do 부정." },
      ],
      comparison: {
        title: "약한 반박 vs 정밀한 반박",
        headers: ["약한 반박", "정밀한 반박"],
        rows: [
          { a: "You're wrong.", b: "While it is true that X, it does not follow that Y." },
          { a: "That's a silly idea.", b: "This argument rests on the assumption that …" },
          { a: "Your numbers are fake.", b: "Even if we accept the figures, they cover only one year." },
          { a: "It didn't work.", b: "Far from reducing crime, it increased it." },
        ],
        summary: "상대의 어느 부분이 약한지 정확히 짚고, 자신의 결론도 과장하지 마세요.",
      },
    },
    {
      id: "conditional-logic",
      level: "C2",
      title: "Conditional reasoning",
      titleKo: "조건 추론 (if, only if, if and only if, even if, unless)",
      concept:
        "일상 대화에서는 if와 only if를 느슨하게 쓰지만, 논증에서는 둘의 논리적 의미가 다릅니다. 'If A, B'는 A가 B의 충분조건(A이면 B가 보장됨), 'B only if A'는 A가 B의 필요조건(A 없이는 B 불가), 'B if and only if A'는 필요충분조건입니다. even if는 조건과 관계없이 결과가 같음을, unless는 'if not'을 뜻합니다. 이 구별을 알면 'necessary but not sufficient' 같은 정밀한 반박이 가능하고, '후건 긍정의 오류' 같은 논리적 함정을 피할 수 있습니다.",
      structure: {
        formulas: [
          "If A, (then) B: A는 B의 충분조건",
          "B only if A: A는 B의 필요조건",
          "B if and only if A: 필요충분조건 (iff)",
          "Even if A, B: A와 관계없이 B",
          "not B unless A = B only if A",
        ],
        parts: [
          { label: "sufficient", ko: "충분조건: 그것만으로 결과가 보장됨" },
          { label: "necessary", ko: "필요조건: 그것 없이는 결과가 불가능" },
          { label: "fallacy", ko: "후건 긍정: B이므로 A라고 결론짓는 오류" },
        ],
        wordOrder: "only if 절은 보통 주절 뒤에 옵니다: 'You can vote only if you are over 18.' 문두로 옮기면 주절이 도치됩니다: 'Only if you are over 18 can you vote.' necessary/sufficient는 'a necessary condition for/of + 명사' 형태로 씁니다: 'Money is a necessary but not sufficient condition for happiness.'",
      },
      explanation: [
        {
          heading: "if와 only if의 차이",
          body:
            "'If you are over 18, you can vote'는 18세 이상이면 투표할 수 있다는 것을 보장하는 문장입니다(충분조건). 'You can vote only if you are over 18'은 18세 이상이 아니면 투표할 수 없다는 뜻이며(필요조건), 18세 이상이라고 해서 반드시 투표할 수 있다는 뜻은 아닙니다. 선거인 등록이나 국적 같은 다른 조건이 있을 수 있기 때문입니다. 한국어 '~해야만'이 only if에, '~하면'이 if에 가깝습니다. 'if and only if'는 두 조건이 동시에 성립할 때 쓰며, 수학과 논리학에서 'iff'로 줄여 씁니다: 'A number is even if and only if it is divisible by two.'",
        },
        {
          heading: "필요조건과 충분조건으로 반박하기",
          body:
            "'If you work hard, you'll succeed' 같은 주장은 노력을 성공의 충분조건으로 제시합니다. 이에 대해 'Hard work may be necessary, but it isn't sufficient'라고 반박하면, 노력의 가치를 부정하지 않으면서 주장의 과장을 정확히 지적할 수 있습니다. 'Money is a necessary but not sufficient condition for happiness'처럼 이 구조는 철학, 정치, 경제 논쟁에서 매우 자주 쓰입니다. 반대로 'X is sufficient but not necessary'는 X만으로 충분하지만 다른 방법도 있다는 뜻입니다. 예를 들어 '비가 오는 것은 땅이 젖기에 충분하지만 필요하지는 않다(스프링클러로도 젖을 수 있다)'.",
        },
        {
          heading: "후건 긍정의 오류와 even if",
          body:
            "'If it rains, the match is cancelled. The match was cancelled. Therefore it rained.'는 타당해 보이지만 논리적 오류입니다. 경기는 다른 이유로 취소되었을 수도 있기 때문입니다. 이것을 후건 긍정의 오류(affirming the consequent)라고 하며, if를 only if로 잘못 이해할 때 생깁니다. 정치 토론에서 '범죄가 늘었으니 정책이 실패했다' 같은 주장도 비슷한 구조를 가질 때가 많습니다. even if는 조건이 성립하든 아니든 결과가 같다는 뜻입니다: 'Even if you apologise, she won't forgive you.' even though와 달리 조건이 사실인지 아닌지는 말하지 않습니다.",
        },
      ],
      examples: [
        { en: "You can vote only if you are over 18.", ko: "18세 이상이어야만 투표할 수 있다.", note: "necessary" },
        { en: "A number is even if and only if it is divisible by two.", ko: "수는 2로 나누어떨어질 때 그리고 그때에만 짝수다.", note: "iff" },
        { en: "Money is a necessary but not sufficient condition for happiness.", ko: "돈은 행복의 필요조건이지만 충분조건은 아니다.", note: "necessary vs sufficient" },
        { en: "Even if you apologise, she won't forgive you.", ko: "설령 사과하더라도 그녀는 용서하지 않을 것이다.", note: "even if" },
        { en: "The contract is not valid unless all the conditions are met.", ko: "모든 조건이 충족되지 않는 한 계약은 유효하지 않다.", note: "unless" },
        { en: "Only if you are over 18 can you vote.", ko: "18세 이상이어야만 투표할 수 있다.", note: "fronted only if + inversion" },
      ],
      mistakes: [
        { wrong: "Even you apologise, she won't forgive you.", right: "Even if you apologise, she won't forgive you.", why: "even if." },
        { wrong: "The match was cancelled, so it must have rained.", right: "The match was cancelled, but that doesn't prove it rained.", why: "후건 긍정의 오류." },
        { wrong: "Only if you are over 18 you can vote.", right: "Only if you are over 18 can you vote.", why: "문두 only if 뒤 도치." },
      ],
      comparison: {
        title: "조건의 종류",
        headers: ["표현", "논리적 의미"],
        rows: [
          { a: "If A, B", b: "A는 충분조건" },
          { a: "B only if A", b: "A는 필요조건" },
          { a: "B if and only if A", b: "필요충분조건" },
          { a: "Even if A, B", b: "A와 관계없이 B" },
        ],
        summary: "if와 only if를 구별하고, 필요조건과 충분조건으로 주장의 범위를 정확히 판단하세요.",
      },
    },
  ],
  pron: [
    {
      id: "qualifier-stress",
      level: "C2",
      title: "Stressing qualifiers",
      titleKo: "한정어 강세 (SOME, MOST, NOT ALL, in PRINCIPLE)",
      sounds: [
        { symbol: "SOME /sʌm/", label: "강형: '일부만'을 강조 (약형 /səm/과 구별)" },
        { symbol: "NOT ALL", label: "부분 부정 강조" },
        { symbol: "PARTly / LARGEly", label: "정도 부사 강세로 범위 정정" },
        { symbol: "↘↗", label: "하강-상승조: 단서가 있음을 암시" },
      ],
      mouth:
        "강조하는 한정어는 모음을 충분히 열고 길게 발음합니다. some을 강조할 때는 약형 /səm/이 아니라 강형 /sʌm/으로, all은 /ɔːl/을 길게 늘여 대조를 분명히 합니다. 대조되는 두 단어(ALL vs MANY) 사이에는 짧은 멈춤을 둡니다.",
      voicing:
        "한정어에 강세를 두면 문장의 핵강세가 그 단어로 이동하고, 나머지 부분은 낮고 약하게 말합니다: 'I said it PARTly failed.' 단서가 있다는 것을 암시할 때는 한정어에서 하강했다가 문장 끝에서 살짝 올리는 하강-상승조를 씁니다: 'In PRINciple ↘↗, I agree.'",
      koreanDifficulty:
        "한국어에서는 '일부', '대부분' 같은 한정어를 강조할 때 주로 어휘나 조사(~만, ~는)를 쓰기 때문에, 한국인 학습자는 영어 한정어에 강세를 잘 두지 않습니다. 그 결과 'There's some evidence'가 '증거가 있다'로만 들리고 '조금밖에 없다'는 뉘앙스가 전달되지 않습니다. 토론에서 상대가 내 주장의 범위를 오해했을 때 한정어 강세로 바로잡는 연습을 하세요.",
      stress:
        "평서문에서는 보통 마지막 내용어에 핵강세가 옵니다: 'Most experts agree.'(AGREE). 범위를 대조하거나 정정할 때는 한정어로 강세가 이동합니다: 'MOST experts agree (not all).' 'NOT ALL experts agree, but MOST of them DO.' 부정어 not과 한정어 all이 함께 강세를 받으면 부분 부정이 분명해집니다.",
      linking:
        "강조된 한정어 앞뒤에서는 연음을 줄여 단어가 돋보이게 합니다: 'I said | PARTly | failed'. 한정어가 아닌 부분은 평소처럼 이어 말합니다: 'most_of_them'.",
      intonation:
        "정정: 'I didn't say ALL ↘. I said MANY ↘.' 단서 암시: 'In PRINciple ↘↗ (but …)'. 'There's SOME evidence ↘↗' 역시 '하지만 충분하지는 않다'는 여운을 남깁니다.",
      examples: [
        { word: "some (strong)", ipa: "/sʌm/", ko: "일부 (강형)" },
        { word: "some (weak)", ipa: "/səm/", ko: "약간의 (약형)" },
        { word: "most", ipa: "/məʊst/", ko: "대부분" },
        { word: "partly", ipa: "/ˈpɑːtli/", ko: "부분적으로" },
        { word: "largely", ipa: "/ˈlɑːdʒli/", ko: "주로" },
        { word: "somewhat", ipa: "/ˈsʌmwɒt/", ko: "다소" },
        { word: "principle", ipa: "/ˈprɪnsəpl/", ko: "원칙" },
        { word: "strictly", ipa: "/ˈstrɪktli/", ko: "엄밀히" },
        { word: "paradox", ipa: "/ˈpærədɒks/", ko: "역설" },
        { word: "utilitarian", ipa: "/ˌjuːtɪlɪˈteəriən/", ko: "공리주의의" },
        { word: "sufficient", ipa: "/səˈfɪʃnt/", ko: "충분한" },
      ],
    },
  ],
  vocab: [
    {
      id: "deduction", word: "deduction", ko: "연역, 추론", ipa: "/dɪˈdʌkʃn/", pos: "noun", level: "C2",
      examples: [
        { en: "All humans are mortal; Socrates is human; therefore Socrates is mortal. This is a deduction.", ko: "모든 인간은 죽는다. 소크라테스는 인간이다. 따라서 소크라테스는 죽는다. 이것은 연역이다." },
        { en: "Sherlock Holmes is famous for his powers of deduction.", ko: "셜록 홈스는 추론 능력으로 유명하다." },
      ],
      synonyms: ["inference", "reasoning"], antonyms: ["induction"], collocations: ["deductive reasoning", "powers of deduction", "by deduction"],
      mistake: "공제(세금 공제)의 뜻도 있음. 동사 deduce.",
      usage: "일반 원리에서 개별 결론을 이끌어 내는 추론.",
    },
    {
      id: "induction", word: "induction", ko: "귀납; 입문 교육", ipa: "/ɪnˈdʌkʃn/", pos: "noun", level: "C2",
      examples: [
        { en: "'Every swan I have seen is white, so all swans are white' is reasoning by induction.", ko: "'내가 본 백조는 모두 희니 모든 백조는 희다'는 귀납 추론이다." },
        { en: "New staff attend a two-day induction.", ko: "신입 직원은 이틀간의 입문 교육에 참석한다." },
      ],
      synonyms: ["generalisation", "inference"], antonyms: ["deduction"], collocations: ["inductive reasoning", "an induction course"],
      mistake: "직장 맥락에서는 '신입 교육'의 의미.",
      usage: "개별 관찰에서 일반 결론을 이끌어 내는 추론.",
    },
    {
      id: "tautology", word: "tautology", ko: "동어반복", ipa: "/tɔːˈtɒlədʒi/", pos: "noun", level: "C2",
      examples: [
        { en: "'A free gift' is a tautology.", ko: "'공짜 선물'은 동어반복이다." },
        { en: "Saying 'it is what it is' is close to a tautology.", ko: "'그냥 그런 거야'라는 말은 거의 동어반복이다." },
      ],
      synonyms: ["redundancy", "repetition"], antonyms: [], collocations: ["a mere tautology", "tautological"],
      mistake: "강세 tau-TOL-ogy.",
      usage: "같은 의미를 불필요하게 반복하는 표현.",
    },
    {
      id: "non-sequitur", word: "non sequitur", ko: "논리적 비약, 앞뒤가 맞지 않는 결론", ipa: "/ˌnɒn ˈsekwɪtə/", pos: "noun", level: "C2",
      examples: [
        { en: "'She's a great singer, so she'd make a great prime minister' is a non sequitur.", ko: "'그녀는 훌륭한 가수니까 훌륭한 총리가 될 것이다'는 논리적 비약이다." },
        { en: "His reply was a complete non sequitur.", ko: "그의 대답은 완전히 엉뚱했다." },
      ],
      synonyms: ["illogical conclusion", "irrelevance"], antonyms: [], collocations: ["a complete non sequitur"],
      mistake: "라틴어: 'it does not follow'.",
      usage: "전제에서 결론이 논리적으로 따라 나오지 않는 것.",
      register: "formal",
    },
    {
      id: "axiom", word: "axiom", ko: "공리, 자명한 원리", ipa: "/ˈæksiəm/", pos: "noun", level: "C2",
      examples: [
        { en: "It is an axiom of economics that people respond to incentives.", ko: "사람들이 유인에 반응한다는 것은 경제학의 공리다." },
        { en: "Euclid's geometry is built on a small set of axioms.", ko: "유클리드 기하학은 소수의 공리 위에 세워졌다." },
      ],
      synonyms: ["principle", "truism", "premise"], antonyms: [], collocations: ["a basic axiom", "axiomatic"],
      mistake: "axis(축)와 구별.",
      usage: "증명 없이 참으로 받아들여지는 기본 원리.",
      register: "formal",
    },
    {
      id: "corollary", word: "corollary", ko: "필연적 결과, 당연한 귀결", ipa: "/kəˈrɒləri/", pos: "noun", level: "C2",
      examples: [
        { en: "The natural corollary of freedom is responsibility.", ko: "자유의 당연한 귀결은 책임이다." },
        { en: "Higher prices were a corollary of the shortage.", ko: "가격 상승은 공급 부족의 필연적 결과였다." },
      ],
      synonyms: ["consequence", "result", "upshot"], antonyms: ["cause"], collocations: ["a natural corollary", "the corollary of/to"],
      mistake: "강세 영국식 ko-ROL-lary.",
      usage: "어떤 사실이나 명제에서 자연스럽게 따라 나오는 결과.",
      register: "formal",
    },
    {
      id: "ethics", word: "ethics", ko: "윤리학; 윤리", ipa: "/ˈeθɪks/", pos: "noun", level: "C2",
      examples: [
        { en: "Medical ethics is a growing field.", ko: "의료 윤리는 성장하는 분야다." },
        { en: "The ethics of genetic engineering are hotly debated.", ko: "유전 공학의 윤리 문제는 뜨겁게 논쟁된다." },
      ],
      synonyms: ["morality", "moral philosophy", "principles"], antonyms: [], collocations: ["medical ethics", "business ethics", "a code of ethics"],
      mistake: "학문은 단수 취급, 개별 원칙은 복수 취급. a work ethic(단수)과 구별.",
      usage: "옳고 그름에 관한 학문이나 원칙.",
    },
    {
      id: "utilitarian", word: "utilitarian", ko: "공리주의의; 실용적인", ipa: "/ˌjuːtɪlɪˈteəriən/", pos: "adjective", level: "C2",
      examples: [
        { en: "The utilitarian position holds that the right action produces the best overall consequences.", ko: "공리주의 입장은 옳은 행동이 최선의 전체 결과를 낳는 행동이라고 본다." },
        { en: "The building has a plain, utilitarian design.", ko: "그 건물은 단순하고 실용적인 디자인이다." },
      ],
      synonyms: ["consequentialist", "practical", "functional"], antonyms: ["decorative"], collocations: ["a utilitarian argument", "utilitarianism"],
      mistake: "utopian(이상주의적)과 구별.",
      usage: "최대 다수의 최대 행복을 기준으로 하는; 장식보다 기능을 중시하는.",
    },
    {
      id: "paradox", word: "paradox", ko: "역설", ipa: "/ˈpærədɒks/", pos: "noun", level: "C2",
      examples: [
        { en: "It's a paradox that the more choices we have, the less satisfied we sometimes feel.", ko: "선택지가 많을수록 때때로 덜 만족한다는 것은 역설이다." },
        { en: "Paradoxically, the more we know, the more we realise we don't know.", ko: "역설적으로 더 많이 알수록 모르는 것이 많다는 것을 깨닫는다." },
      ],
      synonyms: ["contradiction", "puzzle", "anomaly"], antonyms: [], collocations: ["a paradox of", "paradoxically"],
      mistake: "contradiction(모순)과 다름: 역설은 겉보기 모순 속 진실.",
      usage: "모순처럼 보이지만 진실을 담고 있는 진술이나 상황.",
    },
    {
      id: "subjective", word: "subjective", ko: "주관적인", ipa: "/səbˈdʒektɪv/", pos: "adjective", level: "C2",
      examples: [
        { en: "Whether a painting is beautiful is largely subjective.", ko: "그림이 아름다운지는 대체로 주관적이다." },
        { en: "Are moral judgements purely subjective?", ko: "도덕적 판단은 순전히 주관적인가?" },
      ],
      synonyms: ["personal", "individual"], antonyms: ["objective"], collocations: ["a subjective judgement", "highly subjective"],
      mistake: "명사 subject와 구별.",
      usage: "개인의 감정이나 의견에 근거한.",
    },
    {
      id: "determinism", word: "determinism", ko: "결정론", ipa: "/dɪˈtɜːmɪnɪzəm/", pos: "noun", level: "C2",
      examples: [
        { en: "Supporters of determinism argue that free will is an illusion.", ko: "결정론 지지자들은 자유 의지가 환상이라고 주장한다." },
        { en: "Technological determinism holds that technology shapes society.", ko: "기술 결정론은 기술이 사회를 형성한다고 본다." },
      ],
      synonyms: ["fatalism"], antonyms: ["free will", "indeterminism"], collocations: ["technological determinism", "biological determinism"],
      mistake: "형용사 deterministic.",
      usage: "모든 사건이 이전 원인에 의해 결정된다는 이론.",
    },
    {
      id: "intrinsic", word: "intrinsic", ko: "본질적인, 내재적인", ipa: "/ɪnˈtrɪnsɪk/", pos: "adjective", level: "C2",
      examples: [
        { en: "Many philosophers argue that human life has intrinsic value.", ko: "많은 철학자들은 인간의 생명이 내재적 가치를 지닌다고 주장한다." },
        { en: "Curiosity is an intrinsic part of learning.", ko: "호기심은 학습의 본질적인 부분이다." },
      ],
      synonyms: ["inherent", "fundamental", "essential"], antonyms: ["extrinsic", "instrumental"], collocations: ["intrinsic value", "intrinsic motivation"],
      mistake: "intricate(복잡한)와 구별.",
      usage: "외부 요인이 아니라 그 자체에 속한.",
    },
  ],
};
