import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u3";

const ABSTRACT =
  "Revisiting the marshmallow test: a summary\nIn the late 1960s and early 1970s, the psychologist Walter Mischel and his colleagues at Stanford University offered young children a choice: they could eat one treat immediately, or wait alone for several minutes and receive two. Follow-up studies of some of these children appeared to show that those who had waited longer tended to do better years later, for example on school entrance tests. The 'marshmallow test' became famous, and it was widely taken to suggest that self-control in early childhood is a strong predictor of later success.\nThe original samples, however, were relatively small and were drawn mainly from children at a nursery school on the Stanford campus. In 2018, Tyler Watts, Greg Duncan and Haonan Quan published a conceptual replication in the journal Psychological Science using data on more than 900 children from a large, more diverse American study.\nThey did find an association between how long children waited at the age of four and a half and their achievement at fifteen. However, the association was only about half the size of those reported in the original studies. Moreover, once the researchers controlled for factors such as family background, early cognitive ability and the home environment, it was reduced by around two thirds.\nThe authors therefore argue that the ability to delay gratification may be less important in itself than was previously thought, and that it is likely to reflect wider differences in children's circumstances. It would be wrong, though, to conclude that self-control does not matter; the findings simply indicate that a single, brief test seems to be a weaker guide to a child's future than the original studies implied.";

export const c1u3: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Hedging language", titleKo: "완곡어",
      objective: "주장의 강도를 조절하는 완곡어(arguably, tend to, seemingly, to some extent, likely, suggest)를 익히고 학술적 글과 토론에서 신중하게 의견을 말합니다.",
      vocabIds: ["arguably", "tend-to", "seemingly", "to-some-extent", "likely", "suggest"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:arguably"], prompt: "'Seoul is ___ one of the most connected cities in the world.' The writer is ___.",
          options: [
            { text: "arguably / making a claim that can be supported, while admitting others may disagree", why: "정답." },
            { text: "arguably / saying that people argue about it angrily", why: "arguably는 '논쟁적으로'가 아니라 '~라고 주장할 수 있는'입니다." },
            { text: "absolutely / hedging the claim", why: "absolutely는 강조어입니다." },
          ],
          answer: 0,
          feedback: fb("arguably = 아마도 ~라고 할 수 있는.", "Seoul is arguably one of the most connected cities.", "주장 + 겸손.", "It is arguably the best.", "아마 최고라고 할 수 있다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:tend-to"], sentence: "People who sleep less ___ to make more mistakes at work.",
          answers: ["tend"], traps: { tends: "주어 People은 복수 → tend.", trend: "trend는 명사 '추세'입니다." },
          feedback: fb("tend to + 원형 = ~하는 경향이 있다.", "People who sleep less tend to make more mistakes.", "일반화를 부드럽게.", "Prices tend to rise.", "가격은 오르는 경향이 있다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:to-some-extent"], prompt: "'I agree with you ___. The idea is good, but the cost is a problem.'",
          options: [
            { text: "to some extent", why: "정답. 어느 정도는." },
            { text: "to the extreme", why: "극단적으로라는 뜻입니다." },
            { text: "in some extend", why: "철자와 전치사가 틀렸습니다." },
          ],
          answer: 0,
          feedback: fb("to some extent = 부분적으로.", "I agree with you to some extent.", "to a large/certain extent.", "to a certain extent", "어느 정도까지는"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:likely"], sentence: "The project is likely be delayed.",
          answers: ["The project is likely to be delayed", "The project will likely be delayed", "The project is likely to be delayed."],
          feedback: fb("be likely to + 원형.", "The project is likely to be delayed.", "It is likely that … 도 가능.", "It's likely to rain.", "비가 올 것 같다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:suggest"], sentence: "The results ___ that the new drug may reduce symptoms, but more research is needed.",
          answers: ["suggest", "indicate"], traps: { prove: "prove는 너무 강한 주장입니다. 완곡하게 suggest.", suggests: "주어 results는 복수 → suggest." },
          feedback: fb("suggest = 시사하다 (완곡).", "The results suggest that the new drug may reduce symptoms.", "prove보다 신중.", "Evidence suggests that…", "증거에 따르면 ~인 것 같다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:seemingly"], ko: "겉보기에 간단한 그 문제는 해결하는 데 몇 년이 걸렸다.",
          words: ["The", "seemingly", "simple", "problem", "took", "years", "to", "solve"], answers: ["The seemingly simple problem took years to solve"],
          feedback: fb("seemingly + 형용사.", "The seemingly simple problem took years to solve.", "겉보기와 실제의 대조.", "a seemingly endless queue", "끝이 없어 보이는 줄"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:tend-to", "vocab:likely"], source: "젊은 사람들은 온라인으로 뉴스를 읽는 경향이 있으며, 이 추세는 계속될 가능성이 높다.",
          answers: ["Young people tend to read the news online, and this trend is likely to continue", "Young people tend to read news online, and this trend is likely to continue", "Younger people tend to read the news online, and this trend is likely to continue", "Young people tend to read the news online and this trend is likely to continue", "Young people tend to read the news online, and the trend is likely to continue"],
          feedback: fb("tend to / be likely to.", "Young people tend to read the news online, and this trend is likely to continue.", "두 가지 완곡 장치.", "This is likely to change.", "이것은 바뀔 가능성이 높다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Modal hedges", titleKo: "조동사 완곡 표현",
      objective: "may, might, could, would와 may well, could possibly 등으로 주장의 확신 정도를 조절하고, 학술적 글에서 과도한 단정을 피합니다.",
      grammarTopicId: "modal-hedges",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:modal-hedges"], prompt: "Which is the most appropriate claim in an academic essay based on one small study?",
          options: [
            { text: "Social media use may contribute to sleep problems in teenagers.", why: "정답. may로 신중하게." },
            { text: "Social media use causes sleep problems in all teenagers.", why: "한 연구로는 지나친 일반화입니다." },
            { text: "Social media definitely destroys sleep.", why: "근거 없이 단정적입니다." },
          ],
          answer: 0,
          feedback: fb("may + contribute to.", "Social media use may contribute to sleep problems.", "원인을 단정하지 않기.", "This may explain…", "이것이 ~을 설명할 수도 있다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:modal-hedges"], sentence: "Prices may ___ rise further next year; several experts expect it.",
          answers: ["well"], traps: { good: "may well이 고정 표현.", very: "may very well도 가능하지만 빈칸 하나면 well." },
          feedback: fb("may well = 충분히 ~할 수 있다 (가능성 높음).", "Prices may well rise further.", "may보다 확신이 큼.", "You may well be right.", "네 말이 맞을지도 몰라."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:modal-hedges"], sentence: "This could possibly explains the difference.",
          answers: ["This could possibly explain the difference", "This could possibly explain the difference."],
          feedback: fb("조동사 뒤 원형.", "This could possibly explain the difference.", "could possibly = 낮은 가능성.", "It could be true.", "사실일 수도 있다."),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:modal-hedges"], instruction: "Make the claim more cautious using 'may'.", source: "The new policy will reduce traffic.",
          answers: ["The new policy may reduce traffic", "The new policy may help to reduce traffic", "The new policy may help reduce traffic"],
          feedback: fb("will → may.", "The new policy may reduce traffic.", "예측을 신중하게.", "It may help.", "도움이 될 수도 있다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:modal-hedges"], prompt: "'It would seem that the results are reliable.' What does 'would' add?",
          options: [
            { text: "Distance and caution", why: "정답. would seem = 아마 ~인 것 같다." },
            { text: "A future meaning", why: "미래가 아니라 완곡함입니다." },
            { text: "A past habit", why: "과거 습관이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("would + seem/appear/suggest = 완곡.", "It would seem that the results are reliable.", "학술·공문서 문체.", "I would argue that…", "저는 ~라고 주장하고 싶습니다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:modal-hedges"], ko: "이 차이는 표본 크기 때문일 수도 있다.",
          words: ["This", "difference", "might", "be", "due", "to", "the", "sample", "size"], answers: ["This difference might be due to the sample size"],
          feedback: fb("might be due to.", "This difference might be due to the sample size.", "원인을 조심스럽게 제시.", "It might be due to chance.", "우연 때문일 수도 있다."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:modal-hedges"], source: "이 결과는 다른 나라에는 적용되지 않을 수도 있다.",
          answers: ["These results may not apply to other countries", "These results might not apply to other countries", "This result may not apply to other countries", "These findings may not apply to other countries", "These results may not be applicable to other countries", "The results may not apply to other countries"],
          feedback: fb("may not + 원형.", "These results may not apply to other countries.", "일반화의 한계 인정.", "This may not be true.", "이것은 사실이 아닐 수도 있다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: tentative tone", titleKo: "발음: 신중한 어조",
      objective: "연구 결과나 의견을 신중하게 전달할 때 완곡어(may, perhaps, to some extent)를 약하게 처리하거나 의도적으로 강조하는 방법, 망설임 없는 차분한 속도를 익힙니다.",
      pronunciationId: "academic-tentative-tone",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:academic-tentative-tone"], prompt: "When a speaker stresses 'MAY' in 'This MAY be the reason', the effect is ___.",
          options: [
            { text: "to highlight uncertainty: it is possible, not certain", why: "정답." },
            { text: "to sound more certain", why: "강조된 may는 불확실성을 부각합니다." },
            { text: "to ask a question", why: "평서문이므로 질문이 아닙니다. MAY를 강하게 읽으면 확실하지 않다는 점이 드러납니다." },
          ],
          answer: 0,
          feedback: fb("강조된 may = '확실하진 않다'.", "this MAY be the reason (but we're not sure)", "보통 may는 약하게 /meɪ/.", "It MIGHT work.", "될 수도 있어(장담은 못 해)."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:academic-tentative-tone", "speaking"],
          target: "The results suggest that there may be a link, but further research is needed.",
          feedback: fb("sugGEST, LINK, FURther, NEEDed에 강세, but 앞 쉼.", "the reSULTS sugGEST | that there may be a LINK | but FURther reSEARCH is NEEDed", "차분하게.", "More research is needed.", "추가 연구가 필요하다."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:academic-tentative-tone", "listening"],
          audio: "To some extent, the data support this view.",
          options: ["The data partly support the view.", "The data completely support the view.", "The data do not support the view."], answers: ["The data partly support the view."],
          feedback: fb("to some extent = 부분적으로.", "to SOME exTENT | the DAta supPORT this VIEW", "data는 복수 취급(support).", "The data show…", "데이터는 ~을 보여 준다."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:academic-tentative-tone"], prompt: "Which delivery sounds cautious but confident in a presentation?",
          options: [
            { text: "Steady pace, clear key words, a falling tone at the end", why: "정답. 내용은 신중하게, 전달은 분명하게." },
            { text: "Very quiet voice with long 'um' pauses", why: "자신감이 없어 보입니다." },
            { text: "Rising tone on every sentence", why: "문장마다 끝을 올리면 자신 없는 질문처럼 들립니다. 끝을 내려야 확신이 느껴집니다." },
          ],
          answer: 0,
          feedback: fb("완곡한 말 ≠ 약한 목소리.", "This may suggest a link ↘.", "끝은 내림.", "We believe this is likely ↘.", "이럴 가능성이 높다고 봅니다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:academic-tentative-tone", "speaking"],
          target: "It would appear that the effect is smaller than previously thought.",
          feedback: fb("apPEAR, SMALLer, PREviously THOUGHT.", "it would apPEAR | that the efFECT is SMALLer | than PREviously THOUGHT", "would는 약형 /wəd/.", "It would seem so.", "그런 것 같습니다."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:academic-tentative-tone", "listening"],
          audio: "These findings should be interpreted with caution.",
          answers: ["These findings should be interpreted with caution.", "These findings should be interpreted with caution"],
          feedback: fb("interpreted with caution = 신중하게 해석해야.", "these FINDings should be inTERpreted with CAUtion", "inTERpret 강세.", "Handle with caution.", "조심해서 다루세요."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Present cautious findings", titleKo: "말하기: 신중한 결과 발표",
      objective: "연습용 가상 설문 결과를 발표하면서 결과를 과장하지 않고 완곡어, 근사어, 한계 인정 표현으로 신중하게 전달합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:approximators-boosters"],
          target: "Roughly two thirds of the students said they studied late at night.",
          feedback: fb("근사어 roughly.", "ROUGHly two THIRDS of the STUdents …", "정확한 숫자처럼 보이지 않게.", "about half", "약 절반"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-hedges"],
          target: "Chair: So does studying late cause lower grades?", promptKo: "인과 관계를 단정하지 말고 may / might / could / suggest 등으로 신중하게 답하세요.",
          requirements: [
            { pattern: "\\b(may|might|could|suggest|suggests|appear|appears|seem|seems|possibly|perhaps)\\b", label: "완곡 표현" },
          ],
          feedback: fb("상관관계 ≠ 인과관계.", "Not necessarily. The data suggest there may be a link, but we can't say that one causes the other.", "Not necessarily = 꼭 그렇지는 않다.", "Correlation isn't causation.", "상관은 인과가 아니다."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:distancing-language"],
          target: "Chair: What is your main conclusion?", promptKo: "It appears that … / It seems that … / There is some evidence that … 같은 거리 두기 표현으로 결론을 말하세요.",
          requirements: [
            { pattern: "\\b(it (appears|seems|would appear|would seem)|there (is|appears to be|seems to be) (some )?evidence|it is (possible|likely))\\b", label: "거리 두기 표현" },
          ],
          feedback: fb("It appears that …", "It appears that students who sleep less tend to report more stress.", "주어를 비인칭으로.", "It seems that…", "~인 것 같다."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:sample"],
          target: "Chair: Are there any limitations to your study?", promptKo: "표본(sample)이나 방법의 한계를 하나 이상 말하세요.",
          requirements: [
            { pattern: "\\b(sample|small|limited|limitation|only|self-reported|bias|one school|one university)\\b", label: "한계 언급" },
          ],
          feedback: fb("한계 인정 = 신뢰성.", "Yes. Our sample was quite small, and all the students came from one university.", "솔직한 한계 제시.", "The sample was small.", "표본이 작았다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:approximators-boosters"],
          target: "Chair: How confident are you about the link with stress?", promptKo: "부스터(clearly, strongly)나 완곡어(somewhat, fairly)로 확신의 정도를 정확하게 표현하세요.",
          requirements: [
            { pattern: "\\b(fairly|quite|reasonably|somewhat|relatively|strongly|clearly|highly|moderately)\\b", label: "확신 정도 표현" },
          ],
          feedback: fb("정도를 정확하게.", "We're fairly confident about the link, but less sure about the reasons behind it.", "확신과 불확실을 함께.", "We're reasonably sure.", "꽤 확신합니다."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Research vocabulary", titleKo: "연구 어휘",
      objective: "연구를 설명하는 핵심 어휘(hypothesis, sample, correlation, variable, methodology, peer review)를 익힙니다.",
      vocabIds: ["hypothesis", "sample", "correlation", "variable", "methodology", "peer-review"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:correlation"], prompt: "Ice cream sales and drowning both rise in summer. This is a ___, not proof that ice cream causes drowning.",
          options: [
            { text: "correlation", why: "정답. 함께 변하는 관계." },
            { text: "conclusion", why: "conclusion은 '결론'입니다. 두 수치가 함께 움직이는 관계는 correlation입니다." },
            { text: "collection", why: "collection은 '수집'입니다. 두 수치가 함께 움직이는 관계는 correlation입니다." },
          ],
          answer: 0,
          feedback: fb("correlation ≠ causation.", "This is a correlation, not proof of cause.", "제3 변수(더운 날씨).", "a strong correlation", "강한 상관관계"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:hypothesis"], sentence: "The researchers tested the ___ that music improves memory.",
          answers: ["hypothesis", "idea", "theory"], traps: { hypotheses: "the … that 단수 → hypothesis.", hypothetical: "형용사가 아니라 명사." },
          feedback: fb("test a hypothesis.", "They tested the hypothesis that music improves memory.", "복수 hypotheses.", "a working hypothesis", "작업 가설"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:sample"], prompt: "A study of 20 people from one office is criticised because the ___ is too small.",
          options: [
            { text: "sample", why: "정답. 표본." },
            { text: "example", why: "example은 '예시'입니다. 연구에 참여한 표본은 sample입니다." },
            { text: "simple", why: "형용사 '간단한'입니다." },
          ],
          answer: 0,
          feedback: fb("sample size = 표본 크기.", "The sample is too small.", "a representative sample.", "a large sample", "큰 표본"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:peer-review"], sentence: "The article was peer-reviewing before publication.",
          answers: ["The article was peer-reviewed before publication", "The article was peer reviewed before publication"],
          feedback: fb("수동 → peer-reviewed.", "The article was peer-reviewed before publication.", "명사 peer review.", "a peer-reviewed journal", "동료 심사 학술지"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:variable"], sentence: "Age, income and education were the main ___ in the study.",
          answers: ["variables", "factors"], traps: { variable: "여러 개 → variables.", variety: "variety는 다양성입니다." },
          feedback: fb("variable = 변수.", "Age, income and education were the main variables.", "control for a variable.", "control for age", "나이를 통제하다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:methodology"], ko: "그 연구의 방법론은 다른 학자들에게 비판받았다.",
          words: ["The", "study's", "methodology", "was", "criticised", "by", "other", "researchers"], answers: ["The study's methodology was criticised by other researchers"],
          feedback: fb("methodology = 연구 방법론.", "The study's methodology was criticised.", "method보다 체계 전체.", "a sound methodology", "타당한 방법론"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:correlation", "vocab:sample"], source: "이 연구는 큰 표본에서 약한 상관관계를 발견했다.",
          answers: ["The study found a weak correlation in a large sample", "This study found a weak correlation in a large sample", "The study found a weak correlation across a large sample", "This study found a weak correlation in a large sample.", "The research found a weak correlation in a large sample"],
          feedback: fb("find a weak correlation.", "The study found a weak correlation in a large sample.", "강도 형용사 weak/strong.", "a positive correlation", "양의 상관관계"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Approximators and boosters", titleKo: "근사어와 강조어",
      objective: "approximately, roughly, around, somewhat 같은 근사어로 수치와 정도를 완곡하게, clearly, undoubtedly, strongly 같은 부스터로 확신을 강조하며 둘의 균형을 맞춥니다.",
      grammarTopicId: "approximators-boosters",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:approximators-boosters"], prompt: "Which word is an approximator?",
          options: [
            { text: "approximately", why: "정답. 약, 대략." },
            { text: "clearly", why: "clearly는 주장을 강하게 하는 말입니다. 대략의 값을 나타내는 것은 approximately입니다." },
            { text: "undoubtedly", why: "undoubtedly는 확신을 강조합니다. 대략의 값을 나타내는 것은 approximately입니다." },
          ],
          answer: 0,
          feedback: fb("approximately = 대략.", "approximately 40% of respondents", "숫자 앞.", "around 300", "약 300"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:approximators-boosters"], sentence: "The results were ___ surprising: we had expected a much bigger effect. (조금, 다소)",
          answers: ["somewhat", "rather", "slightly", "a little", "fairly"], traps: { very: "'다소'라는 완곡 표현이 필요합니다.", somehow: "somehow는 '어떻게든'입니다." },
          feedback: fb("somewhat = 다소 (격식).", "The results were somewhat surprising.", "정도를 낮춤.", "somewhat different", "다소 다른"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:approximators-boosters"], sentence: "Approximately about 200 people attended.",
          answers: ["Approximately 200 people attended", "About 200 people attended", "Around 200 people attended", "Roughly 200 people attended"],
          feedback: fb("근사어 하나만.", "Approximately 200 people attended.", "approximately + about 중복 ✗.", "roughly 200", "대략 200"),
        },
        {
          id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:approximators-boosters"], prompt: "Which claim uses a booster appropriately?",
          options: [
            { text: "The evidence clearly shows that smoking damages the lungs.", why: "정답. 매우 강한 근거가 있는 주장." },
            { text: "Our survey of ten people undoubtedly proves the trend.", why: "근거가 약한데 부스터를 씀." },
            { text: "It is certainly possibly true.", why: "부스터와 완곡어가 충돌합니다." },
          ],
          answer: 0,
          feedback: fb("부스터는 강한 근거에만.", "The evidence clearly shows that smoking damages the lungs.", "근거 강도에 맞추기.", "It is clearly important.", "그것은 분명히 중요하다."),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:approximators-boosters"], instruction: "Replace the exact number with an approximator.", source: "49.3% of the participants were women.",
          answers: ["Roughly half of the participants were women", "Around half of the participants were women", "About half of the participants were women", "Approximately half of the participants were women", "Nearly half of the participants were women", "Almost half of the participants were women"],
          feedback: fb("정확한 수 → 근사 표현.", "Roughly half of the participants were women.", "말하기에서 자연스러움.", "just under half", "절반이 약간 안 되는"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:approximators-boosters"], ko: "그 효과는 비교적 작았지만 통계적으로 유의미했다.",
          words: ["The", "effect", "was", "relatively", "small", "but", "statistically", "significant"], answers: ["The effect was relatively small but statistically significant"],
          feedback: fb("relatively = 비교적.", "The effect was relatively small but statistically significant.", "학술 연어.", "relatively cheap", "비교적 저렴한"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:approximators-boosters"], source: "응답자의 약 3분의 1이 매일 운동한다고 답했다.",
          answers: ["Roughly a third of respondents said they exercised every day", "About a third of respondents said they exercise every day", "Approximately one third of respondents said they exercised every day", "Around a third of the respondents said they exercised every day", "About one third of respondents said they exercised every day", "Roughly a third of the respondents said they exercise every day", "About a third of respondents said they exercised every day"],
          feedback: fb("roughly / about + a third.", "Roughly a third of respondents said they exercised every day.", "분수 표현.", "two thirds", "3분의 2"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a research abstract", titleKo: "읽기: 연구 초록",
      objective: "'마시멜로 실험'과 2018년 재현 연구의 결과를 요약한 글을 읽고, 연구자들이 주장의 강도를 어떻게 조절하는지 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ABSTRACT, question: "What choice were children given in the original studies?",
          options: [
            { text: "Eat one treat now, or wait and get two", why: "정답." },
            { text: "Choose between a toy and a treat", why: "장난감은 나오지 않습니다. 콜론 뒤의 '지금 하나, 기다리면 둘'이 선택지입니다." },
            { text: "Take a test or go home", why: "시험(test)은 실험의 이름과 나중의 입학시험에서 나옵니다. 콜론 뒤의 두 가지가 선택지입니다." },
          ],
          answer: 0,
          feedback: fb("실험 설계 파악.", "they could eat one treat immediately, or wait alone for several minutes and receive two", "delay gratification = 만족을 미루다.", "Wait and get more.", "기다리면 더 받는다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:modal-hedges"], passage: ABSTRACT, question: "Which phrase shows the original findings were reported cautiously?",
          options: [
            { text: "appeared to show", why: "정답. 거리 두기 표현." },
            { text: "became famous", why: "became famous는 유명해졌다는 사실입니다. 조심스러움은 appeared to처럼 단정을 피하는 말에서 드러납니다." },
            { text: "offered young children", why: "offered는 실험에서 한 일을 말할 뿐입니다. 결과를 조심스럽게 전한 말은 appeared to show입니다." },
          ],
          answer: 0,
          feedback: fb("appear to = ~인 것처럼 보이다.", "Follow-up studies … appeared to show that …", "완곡한 보고 동사.", "The data appear to show…", "데이터는 ~을 보여 주는 듯하다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:sample"], passage: ABSTRACT, question: "What was a weakness of the original samples?",
          options: [
            { text: "They were small and mostly from one nursery school.", why: "정답." },
            { text: "They included too many countries.", why: "여러 나라가 아니라 거의 한 유치원의 아이들이었습니다. 다양성이 부족한 것이 약점입니다." },
            { text: "They were too old.", why: "나이가 많다는 말은 없습니다. however 뒤의 relatively small이 약점입니다." },
          ],
          answer: 0,
          feedback: fb("however 뒤의 한계.", "The original samples, however, were relatively small and were drawn mainly from children at a nursery school", "be drawn from = ~에서 뽑다.", "drawn from one city", "한 도시에서 뽑은"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:approximators-boosters"], passage: ABSTRACT, question: "What happened to the association after controlling for family background and other factors?",
          options: [
            { text: "It was reduced by around two thirds.", why: "정답." },
            { text: "It became twice as strong.", why: "reduced는 '줄었다'입니다. 두 배가 되었다는 말과 반대입니다." },
            { text: "It stayed exactly the same.", why: "그대로가 아니라 약 3분의 2가 줄었습니다(reduced by around two thirds)." },
          ],
          answer: 0,
          feedback: fb("근사어 around.", "it was reduced by around two thirds", "control for = ~을 통제하다.", "after controlling for age", "나이를 통제한 후"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:modal-hedges"], passage: ABSTRACT, question: "What do the authors conclude?",
          options: [
            { text: "Delaying gratification may matter less in itself than previously thought.", why: "정답. may로 신중하게." },
            { text: "Self-control does not matter at all.", why: "필자는 이렇게 결론 내리는 것이 잘못이라고 말합니다." },
            { text: "The original studies were fake.", why: "가짜라고 하지 않았습니다. 생각보다 덜 중요할 수 있다(may be less important)는 조심스러운 결론입니다." },
          ],
          answer: 0,
          feedback: fb("결론의 강도 파악.", "the ability to delay gratification may be less important in itself than was previously thought", "previously thought = 이전에 생각된.", "than expected", "예상보다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:suggest"], passage: ABSTRACT, question: "Why does the final sentence say 'It would be wrong, though, to conclude…'?",
          options: [
            { text: "To prevent readers from overstating the new findings", why: "정답." },
            { text: "To reject the 2018 study completely", why: "2018 연구를 부정하는 것이 아닙니다." },
            { text: "To praise the marshmallow test", why: "본문의 의도가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("과잉 해석 방지 = 학술적 신중함.", "It would be wrong, though, to conclude that self-control does not matter", "would로 완곡.", "It would be a mistake to…", "~하는 것은 실수일 것이다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a panel discussion", titleKo: "듣기: 패널 토론",
      objective: "연습용 가상 패널 토론에서 전문가들이 재택근무의 생산성에 대해 의견을 나누는 것을 듣고, 각 화자의 확신 정도를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:modal-hedges"],
          audio: "Panellist A: Remote work may well improve productivity for some kinds of tasks, particularly those that need concentration.",
          options: ["Remote work probably helps with some tasks.", "Remote work always improves productivity.", "Remote work never helps."], answers: ["Remote work probably helps with some tasks."],
          feedback: fb("may well + for some kinds = 부분적 긍정.", "Remote work may well improve productivity for some kinds of tasks", "범위 제한 particularly.", "for some people", "일부 사람들에게"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:distancing-language"],
          audio: "There is some evidence that it reduces staff turnover.",
          answers: ["There is some evidence that it reduces staff turnover.", "There is some evidence that it reduces staff turnover"],
          feedback: fb("There is some evidence that … = 완곡.", "There is some evidence that it reduces staff turnover.", "turnover = 이직률.", "high staff turnover", "높은 이직률"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:approximators-boosters"],
          audio: "Panellist B: I'd be somewhat more cautious. Most of the studies are fairly short, and they tend to rely on what employees say about themselves.",
          options: ["Panellist B doubts the quality of the evidence.", "Panellist B strongly agrees with A.", "Panellist B has no opinion."], answers: ["Panellist B doubts the quality of the evidence."],
          feedback: fb("somewhat more cautious = 신중한 반대.", "Most of the studies are fairly short, and they tend to rely on what employees say", "self-reported data 비판.", "I'd be more cautious.", "저는 좀 더 신중하겠습니다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:approximators-boosters"],
          audio: "What is clearly true is that people value flexibility.",
          answers: ["What is clearly true is that people value flexibility.", "What is clearly true is that people value flexibility"],
          feedback: fb("부스터 clearly = 확신 있는 부분.", "What is clearly true is that people value flexibility.", "완곡과 강조의 구별.", "It is clearly true.", "그것은 분명히 사실이다."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:to-some-extent"],
          audio: "Chair: So, to some extent, you both agree that the answer depends on the type of work.",
          options: ["The panellists partly agree.", "The panellists completely disagree.", "The panellists agree on everything."], answers: ["The panellists partly agree."],
          feedback: fb("to some extent = 어느 정도.", "to some extent, you both agree", "사회자의 요약.", "It depends on the job.", "직무에 따라 다르다."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-hedges"],
          target: "Chair: What's your view on remote work?", promptKo: "완곡어(may, tend to, to some extent 등)와 부스터(clearly 등)를 각각 하나 이상 써서 의견을 말하세요.",
          requirements: [
            { pattern: "\\b(may|might|could|tend to|tends to|to some extent|arguably|seems|appears|perhaps|possibly)\\b", label: "완곡어" },
            { pattern: "\\b(clearly|certainly|undoubtedly|definitely|strongly|obviously|evidently)\\b", label: "부스터" },
          ],
          feedback: fb("완곡 + 강조의 균형.", "Remote work clearly suits some people, but it may not work as well for new employees who need guidance.", "확실한 부분과 불확실한 부분 구별.", "It clearly helps, but…", "분명히 도움은 되지만…"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a cautious argument", titleKo: "쓰기: 신중한 주장",
      objective: "논쟁적인 주제에 대해 근거의 강도에 맞게 주장을 조절하는 단락을 씁니다. 조동사 완곡 표현, 근사어, 거리 두기 표현, 한계 인정을 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:distancing-language"], prompt: "Which sentence is best for an academic essay?",
          options: [
            { text: "It has been suggested that homework may have limited benefits for young children.", why: "정답. 비인칭 + 완곡." },
            { text: "Homework is totally useless.", why: "totally useless는 근거 없이 단정하는 말입니다. 학술 글에서는 may와 limited로 범위를 좁힙니다." },
            { text: "I think homework is bad, obviously.", why: "I think와 obviously는 개인적인 말투입니다. 학술 글에서는 It has been suggested that을 씁니다." },
          ],
          answer: 0,
          feedback: fb("It has been suggested that + may.", "It has been suggested that homework may have limited benefits.", "출처 거리 두기.", "It is widely believed that…", "~라고 널리 여겨진다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:modal-hedges"], instruction: "Make this more cautious using 'tend to' and 'may'.", source: "Older people use social media less, so they get less misinformation.",
          answers: ["Older people tend to use social media less, so they may get less misinformation", "Older people tend to use social media less, so they may be exposed to less misinformation", "Older people tend to use social media less, so they may encounter less misinformation"],
          feedback: fb("일반화 → tend to, 결론 → may.", "Older people tend to use social media less, so they may get less misinformation.", "두 단계 완곡.", "They may be less exposed.", "덜 노출될 수 있다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:modal-hedges", "grammar:approximators-boosters", "grammar:distancing-language"],
          prompt: "Write a cautious argument (110–150 words): Should schools ban mobile phones?",
          promptKo: "'학교에서 휴대폰을 금지해야 하는가'에 대해 신중한 주장을 110~150단어로 쓰세요. 조동사 완곡(may / might / could), tend to 또는 to some extent, 근사어 또는 부스터(roughly, clearly 등), 거리 두기(It appears / It seems / There is some evidence), 한계 인정(however / although)을 각각 넣으세요.",
          minWords: 110,
          requirements: [
            { pattern: "\\b(may|might|could)\\b", label: "조동사 완곡" },
            { pattern: "\\b(tend to|tends to|to some extent|to a certain extent|arguably)\\b", label: "tend to / to some extent" },
            { pattern: "\\b(roughly|approximately|around|about|somewhat|relatively|fairly|clearly|certainly|strongly)\\b", label: "근사어 / 부스터" },
            { pattern: "\\b(it (appears|seems|would appear|would seem)|there is (some|little|limited|growing) evidence|it has been suggested)\\b", label: "거리 두기" },
            { pattern: "\\b(however|although|though|nevertheless)\\b", label: "한계 인정" },
          ],
          sample: "Many schools are now considering a ban on mobile phones during the school day. There is some evidence that such bans may improve concentration, and teachers tend to report fewer distractions in class when phones are put away. It also seems likely that limiting phone use could reduce some forms of online bullying during school hours, although it would clearly not stop bullying altogether.\nHowever, the research is somewhat mixed. Many studies are relatively small, and it is difficult to separate the effect of a ban from other changes a school may make at the same time. In addition, phones can be useful learning tools, and some parents feel safer if their children can contact them.\nOn balance, it appears that restricting phones in lessons is reasonable, but a complete ban might not be necessary in every school.",
          feedback: fb("주장 → 근거(완곡) → 한계 → 신중한 결론.", "There is some evidence that such bans may improve concentration.", "On balance = 종합적으로 보면.", "On balance, it seems reasonable.", "종합하면 타당해 보인다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Distancing: it appears that", titleKo: "거리 두기 표현",
      objective: "It appears/seems that …, It is thought/believed that …, There is some evidence that …, appear to / seem to + 동사 등 비인칭·거리 두기 구조로 주장의 책임을 조절합니다.",
      grammarTopicId: "distancing-language",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:distancing-language"], prompt: "Which sentence creates the most distance between the writer and the claim?",
          options: [
            { text: "It appears that the policy has had little effect.", why: "정답. 비인칭 + appear." },
            { text: "The policy has had little effect.", why: "완충 표현 없이 사실로 단정했습니다. It appears that을 붙이면 주장과 거리가 생깁니다." },
            { text: "I know the policy failed.", why: "주관적이고 단정적입니다." },
          ],
          answer: 0,
          feedback: fb("It appears that …", "It appears that the policy has had little effect.", "근거는 있지만 확신은 유보.", "It seems that…", "~인 것 같다."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:distancing-language"], sentence: "The painting is believed ___ have been stolen in the 1970s.",
          answers: ["to"], traps: { that: "be believed to + have p.p.", "to be": "완료 부정사 to have been." },
          feedback: fb("be believed to have p.p. = 과거 일에 대한 거리 두기.", "The painting is believed to have been stolen in the 1970s.", "주어를 문두로.", "He is thought to be abroad.", "그는 해외에 있는 것으로 여겨진다."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:distancing-language"], sentence: "The drug appears to reducing pain.",
          answers: ["The drug appears to reduce pain", "The drug appears to reduce pain."],
          feedback: fb("appear to + 원형.", "The drug appears to reduce pain.", "seem to도 동일.", "She seems to know.", "그녀는 아는 것 같다."),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:distancing-language"], instruction: "Rewrite using 'It is thought that …'.", source: "People think the castle was built in the 12th century.",
          answers: ["It is thought that the castle was built in the 12th century", "It is thought that the castle was built in the twelfth century"],
          feedback: fb("People think → It is thought that.", "It is thought that the castle was built in the 12th century.", "비인칭 수동.", "It is said that…", "~라고 한다."),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:distancing-language"], prompt: "'The data would seem to indicate a decline.' How many distancing devices are used?",
          options: [
            { text: "Three: would, seem to, indicate", why: "정답. 겹겹의 완곡 장치." },
            { text: "One: data", why: "data는 거리 두기 장치가 아닙니다." },
            { text: "None", why: "여러 장치가 있습니다." },
          ],
          answer: 0,
          feedback: fb("would + seem to + indicate.", "The data would seem to indicate a decline.", "과도하게 쌓으면 모호해짐.", "The data indicate a decline.", "데이터는 감소를 나타낸다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:distancing-language"], ko: "그 지역의 인구가 감소하고 있다는 증거가 일부 있다.",
          words: ["There", "is", "some", "evidence", "that", "the", "region's", "population", "is", "falling"], answers: ["There is some evidence that the region's population is falling"],
          feedback: fb("There is some evidence that …", "There is some evidence that the region's population is falling.", "some으로 강도 조절.", "There is little evidence.", "증거가 거의 없다."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:distancing-language"], source: "그 화재는 전기 결함으로 인해 발생한 것으로 보인다.",
          answers: ["The fire appears to have been caused by an electrical fault", "It appears that the fire was caused by an electrical fault", "The fire seems to have been caused by an electrical fault", "It seems that the fire was caused by an electrical fault", "The fire is thought to have been caused by an electrical fault", "The fire is believed to have been caused by an electrical fault"],
          feedback: fb("appear to have been p.p.", "The fire appears to have been caused by an electrical fault.", "과거 원인 추정.", "It appears to have worked.", "효과가 있었던 것 같다."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 3 exam", titleKo: "3단원 시험",
      objective: "C1 3단원의 완곡어, 연구 어휘, 조동사 완곡, 근사어·부스터, 거리 두기 표현, 신중한 어조, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:modal-hedges"], prompt: "Choose the most suitable sentence for a research report.",
          options: [
            { text: "These findings could have important implications for teachers.", why: "정답." },
            { text: "These findings will change teaching forever.", why: "will과 forever가 근거보다 큰 약속을 합니다. 연구 보고서에는 could have implications가 알맞습니다." },
            { text: "These findings are 100% correct.", why: "어떤 연구도 100% 옳다고 말하지 않습니다. could로 가능성을 열어 두세요." },
          ],
          answer: 0,
          feedback: fb("could + implications.", "These findings could have important implications.", "학술 연어.", "implications for policy", "정책에 대한 시사점"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:distancing-language"], sentence: "The suspect is thought ___ have left the country last week.",
          answers: ["to"], traps: { that: "be thought to + have p.p.", "to be": "과거 → to have p.p." },
          feedback: fb("be thought to have p.p.", "The suspect is thought to have left the country.", "뉴스 문체.", "He is said to be rich.", "그는 부자라고 한다."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:likely"], sentence: "It is likely to that prices will rise.",
          answers: ["It is likely that prices will rise", "Prices are likely to rise"],
          feedback: fb("It is likely that / S is likely to.", "It is likely that prices will rise.", "두 구조 혼합 ✗.", "Prices are likely to rise.", "가격이 오를 가능성이 높다."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:correlation", "vocab:hypothesis"], prompt: "'The data did not support the ___; there was no ___ between the two variables.'",
          options: [
            { text: "hypothesis / correlation", why: "정답." },
            { text: "methodology / sample", why: "문맥에 맞지 않습니다." },
            { text: "correlation / hypothesis", why: "자료가 뒷받침하는 것은 hypothesis(가설), 두 변수 사이에 있는 것은 correlation(상관관계)입니다. 순서가 바뀌었습니다." },
          ],
          answer: 0,
          feedback: fb("support a hypothesis / correlation between.", "The data did not support the hypothesis; there was no correlation.", "연구 어휘 연어.", "reject the hypothesis", "가설을 기각하다"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:approximators-boosters"], sentence: "___ 60% of the city's water comes from the river. (대략)",
          answers: ["Approximately", "Roughly", "About", "Around", "Nearly", "Almost"], traps: { Exactly: "근사어가 필요합니다.", Clearly: "부스터입니다." },
          feedback: fb("근사어 + 수치.", "Approximately 60% of the city's water comes from the river.", "approximately가 가장 격식.", "roughly 60%", "대략 60%"),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:distancing-language"], instruction: "Rewrite with 'appear to'.", source: "It appears that the new system works well.",
          answers: ["The new system appears to work well", "The new system appears to work well."],
          feedback: fb("It appears that S V → S appears to V.", "The new system appears to work well.", "주어를 문두로.", "She appears to be happy.", "그녀는 행복해 보인다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:academic-tentative-tone"],
          audio: "This might, to some extent, explain the gap.",
          options: ["It may partly explain the gap.", "It fully explains the gap.", "It does not explain the gap."], answers: ["It may partly explain the gap."],
          feedback: fb("might + to some extent = 부분적 가능성.", "this MIGHT | to some exTENT | exPLAIN the GAP", "삽입구는 낮게.", "It might help a little.", "조금 도움이 될 수도 있다."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: ABSTRACT, question: "How many children were included in the 2018 study's data?",
          options: [
            { text: "More than 900", why: "정답." },
            { text: "About 90", why: "90이 아니라 900입니다. data on more than 900 children을 확인하세요." },
            { text: "Exactly 2,018", why: "2018은 발표 연도입니다." },
          ],
          answer: 0,
          feedback: fb("숫자와 연도 구별.", "using data on more than 900 children", "more than = ~ 이상.", "more than half", "절반 이상"),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:academic-tentative-tone", "speaking"],
          target: "There is some evidence that the effect may be smaller than expected.",
          feedback: fb("EVidence, efFECT, SMALLer, exPECTed.", "there is SOME EVidence | that the efFECT may be SMALLer than exPECTed", "차분한 속도.", "Smaller than expected.", "예상보다 작은."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:modal-hedges", "vocab:suggest"], source: "이 결과는 수면이 기억에 영향을 줄 수 있음을 시사한다.",
          answers: ["These results suggest that sleep may affect memory", "The results suggest that sleep may affect memory", "These results suggest that sleep might affect memory", "These findings suggest that sleep may affect memory", "These results suggest that sleep can affect memory", "These results suggest sleep may affect memory", "This result suggests that sleep may affect memory"],
          feedback: fb("suggest that + may.", "These results suggest that sleep may affect memory.", "이중 완곡.", "affect (동사) / effect (명사)", "영향을 주다 / 영향"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "modal-hedges",
      level: "C1",
      title: "Modal hedges",
      titleKo: "조동사 완곡 표현 (may, might, could, would, may well)",
      concept:
        "학술적 글과 전문적인 토론에서는 근거의 강도에 맞게 주장의 확신 정도를 조절해야 합니다. may, might, could는 가능성을, would는 거리감과 공손함을, may well은 '충분히 그럴 수 있다'는 높은 가능성을 나타냅니다. 이런 조동사를 쓰면 과장 없이 정확하게 주장할 수 있고, 반론에 대해서도 열려 있는 태도를 보여 줍니다.",
      structure: {
        formulas: [
          "주어 + may / might / could + 동사원형 → 가능성",
          "주어 + may well / could well + 동사원형 → 높은 가능성",
          "주어 + could possibly / might conceivably + 동사원형 → 낮은 가능성",
          "It would seem / appear that … / I would argue that … → 거리감",
          "주어 + may / might + have + p.p. → 과거에 대한 추측",
        ],
        parts: [
          { label: "may / might", ko: "~일 수도 있다 (might가 약간 더 약함)" },
          { label: "could", ko: "가능성이 있다 (이론적)" },
          { label: "may well", ko: "충분히 ~일 수 있다 (가능성 높음)" },
          { label: "would", ko: "의견을 부드럽게 (I would suggest …)" },
        ],
        wordOrder: "조동사 뒤에는 항상 동사원형이 옵니다. 부사와 함께 쓸 때는 조동사와 동사 사이에 둡니다: 'This could possibly explain …', 'It may well be true.' 부정은 may not / might not이며, can't는 '~일 리 없다'는 강한 부정이므로 완곡 표현이 아닙니다.",
      },
      explanation: [
        {
          heading: "왜 완곡하게 쓰는가",
          body:
            "학문적 글쓰기에서 '증명했다(prove)', '항상(always)', '모든(all)' 같은 단정적인 표현은 한 번의 반례로도 쉽게 무너집니다. 그래서 연구자들은 자신이 가진 근거만큼만 주장합니다. 예를 들어 30명을 대상으로 한 연구에서 수면 부족과 집중력 저하의 관계를 발견했다면 'Lack of sleep causes poor concentration.'이 아니라 'Lack of sleep may contribute to poor concentration.'이라고 씁니다. 이것은 약하거나 소심한 태도가 아니라, 근거에 대해 정직하고 정확한 태도입니다. 동시에 독자에게 '다른 해석도 가능하다'는 여지를 주어, 학문적 대화에 참여하는 사람으로서의 신뢰를 높입니다. 한국어의 '~일 수 있다', '~로 보인다'와 비슷한 기능을 합니다.",
        },
        {
          heading: "확신의 단계",
          body:
            "조동사와 부사를 조합하면 확신의 정도를 섬세하게 조절할 수 있습니다. 가장 강한 것부터 보면, 'will'(확실), 'is likely to / may well'(가능성 높음), 'may'(가능), 'might / could'(약한 가능성), 'could possibly / might conceivably'(매우 낮은 가능성) 순입니다. 'Prices may well rise.'는 여러 전문가가 예상할 만큼 가능성이 높다는 뜻이고, 'Prices could possibly rise.'는 배제할 수는 없지만 가능성이 낮다는 뜻입니다. would는 확률보다는 말하는 사람의 거리감을 나타냅니다: 'I would argue that …'은 'I argue that …'보다 공손하고 신중하게 들립니다. 과거 일에 대한 추측은 'may have caused', 'might have been'처럼 완료형을 씁니다.",
        },
        {
          heading: "과용과 흔한 실수",
          body:
            "완곡 표현을 지나치게 많이 쓰면 오히려 무엇을 주장하는지 알 수 없게 됩니다. 'It might possibly perhaps be the case that this could suggest …'처럼 완곡 장치를 겹겹이 쌓는 것은 피해야 합니다. 한 문장에 한두 개면 충분합니다. 또 근거가 강한 부분은 'clearly', 'the evidence shows' 같은 부스터로 분명히 말해야 균형이 맞습니다. 형태상의 실수로는 조동사 뒤에 -s나 to를 붙이는 것('may reduces', 'could to explain')이 가장 흔합니다. 또 can은 일반적인 능력이나 가능성을 나타내지만 특정 상황의 추측에는 may/might/could가 더 적절합니다: 'This can be the reason.'보다 'This may be the reason.'이 자연스럽습니다.",
        },
      ],
      examples: [
        { en: "Social media use may contribute to poor sleep.", ko: "소셜 미디어 사용은 수면 부족의 원인이 될 수 있다.", note: "may = 가능성" },
        { en: "Prices may well rise further next year.", ko: "내년에 물가가 더 오를 가능성이 충분하다.", note: "may well = 높은 가능성" },
        { en: "This could possibly explain the difference.", ko: "이것이 그 차이를 설명할 가능성도 있다.", note: "낮은 가능성" },
        { en: "I would argue that the policy needs revising.", ko: "저는 그 정책을 수정할 필요가 있다고 주장하고 싶습니다.", note: "would = 거리감" },
        { en: "The error might have been caused by a software bug.", ko: "그 오류는 소프트웨어 결함 때문이었을 수도 있다.", note: "과거 추측" },
        { en: "These results may not apply to older adults.", ko: "이 결과는 노년층에는 적용되지 않을 수도 있다.", note: "부정" },
      ],
      mistakes: [
        { wrong: "This may explains the result.", right: "This may explain the result.", why: "조동사 뒤 원형." },
        { wrong: "The study proves that coffee causes cancer.", right: "The study suggests that coffee may be linked to cancer.", why: "근거 이상으로 단정하지 않기." },
        { wrong: "It might possibly perhaps be true.", right: "It might be true.", why: "완곡 장치를 과하게 겹치지 않기." },
      ],
      comparison: {
        title: "확신의 정도",
        headers: ["표현", "확신"],
        rows: [
          { a: "will / The evidence shows", b: "매우 높음" },
          { a: "is likely to / may well", b: "높음" },
          { a: "may", b: "중간" },
          { a: "might / could", b: "낮음" },
          { a: "could possibly / might conceivably", b: "매우 낮음" },
        ],
        summary: "근거의 강도에 맞게 조동사를 고르고, 한 문장에 완곡 장치는 한두 개로.",
      },
    },
    {
      id: "approximators-boosters",
      level: "C1",
      title: "Approximators and boosters",
      titleKo: "근사어와 강조어 (roughly, somewhat / clearly, undoubtedly)",
      concept:
        "근사어(approximator)는 수치나 정도를 대략적으로 표현해 지나친 정밀함이나 단정을 피하게 해 주고(approximately 40%, somewhat surprising), 부스터(booster)는 확신을 강조합니다(clearly, undoubtedly, strongly). 학술적 글에서는 근거가 약한 부분에는 근사어와 완곡어를, 근거가 강한 부분에는 부스터를 써서 균형을 맞춥니다.",
      structure: {
        formulas: [
          "approximately / roughly / around / about / nearly / just over + 수치",
          "somewhat / relatively / fairly / slightly / to some extent + 형용사",
          "clearly / undoubtedly / certainly / evidently + 절·동사",
          "strongly / highly / substantially + 형용사·동사 (strongly suggests)",
        ],
        parts: [
          { label: "수치 근사어", ko: "approximately(격식), roughly, around, about" },
          { label: "정도 완화어", ko: "somewhat, relatively, fairly, slightly" },
          { label: "부스터", ko: "clearly, undoubtedly, certainly, evidently" },
          { label: "강도 부사", ko: "strongly, highly, substantially" },
        ],
        wordOrder: "수치 근사어는 숫자 바로 앞(roughly 200 people), 정도 완화어는 형용사 앞(somewhat surprising), 문장 부사로 쓰이는 부스터는 문두나 동사 앞(Clearly, … / This clearly shows …)에 둡니다. 근사어는 하나만 씁니다: approximately about ✗.",
      },
      explanation: [
        {
          heading: "근사어: 정확함과 정직함 사이",
          body:
            "정확한 수치(49.3%)를 그대로 쓰는 것이 늘 좋은 것은 아닙니다. 발표나 요약에서는 'roughly half', 'just under half'처럼 근사 표현을 쓰면 듣는 사람이 핵심을 더 빨리 이해합니다. 또 측정 자체에 오차가 있을 때는 'approximately 200 species'처럼 써서 숫자가 정확하지 않을 수 있음을 정직하게 알립니다. 격식의 정도도 다릅니다. approximately가 가장 격식 있고, roughly와 around는 중립적이며, about은 대화에서 가장 흔합니다. 'just over', 'just under', 'nearly', 'almost'는 방향까지 알려 주는 근사어입니다: 'just over a third'(3분의 1을 약간 넘는). 정도를 완화할 때는 somewhat(다소, 격식), relatively(비교적), fairly(꽤), slightly(약간)를 씁니다.",
        },
        {
          heading: "부스터: 확신이 있을 때만",
          body:
            "부스터는 '이 부분은 확실하다'는 신호입니다. 'The evidence clearly shows that smoking damages the lungs.'처럼 수많은 연구로 확립된 사실에는 부스터가 적절합니다. 그러나 작은 설문 하나로 'This undoubtedly proves …'라고 쓰면 독자는 필자의 판단력을 의심하게 됩니다. 좋은 학술적 글은 완곡어와 부스터를 함께 사용합니다: 'While the overall trend is clearly upward, the reasons for it are less certain.' 이렇게 하면 확실한 것과 불확실한 것을 명확히 구분하여 독자의 신뢰를 얻을 수 있습니다. 말하기에서도 마찬가지입니다. 회의에서 모든 말을 완곡하게 하면 자신감이 없어 보이고, 모든 말에 부스터를 붙이면 독단적으로 보입니다.",
        },
        {
          heading: "실수와 조합",
          body:
            "흔한 실수는 근사어를 중복하는 것('approximately about 200', 'around roughly 50%')과 부스터와 완곡어를 한 덩어리에 섞는 것('It is certainly possibly true')입니다. 또 very와 so 같은 일상적인 강조어는 학술적 글에서 약하게 들리므로 'highly significant', 'substantially higher', 'considerably larger'처럼 학술 연어를 쓰는 것이 좋습니다. 'quite'는 영국 영어에서 '꽤(약간 낮춤)'의 뜻이 강해 오해를 살 수 있으니 주의하세요: 'The results were quite good.'은 영국인에게는 '그럭저럭 괜찮았다'로 들릴 수 있습니다. 숫자를 근사할 때는 fractions(a third, two thirds)와 percentages를 적절히 바꿔 쓰면 글이 더 자연스럽습니다.",
        },
      ],
      examples: [
        { en: "Approximately 40% of respondents disagreed.", ko: "응답자의 약 40%가 반대했다.", note: "격식 근사어" },
        { en: "Just under half of the participants were women.", ko: "참가자의 절반이 약간 안 되는 수가 여성이었다.", note: "방향 있는 근사" },
        { en: "The results were somewhat surprising.", ko: "결과는 다소 놀라웠다.", note: "정도 완화" },
        { en: "The effect was relatively small but statistically significant.", ko: "효과는 비교적 작았지만 통계적으로 유의미했다.", note: "relatively" },
        { en: "The evidence clearly shows a link between smoking and cancer.", ko: "증거는 흡연과 암의 연관성을 분명히 보여 준다.", note: "부스터" },
        { en: "The data strongly suggest that the trend will continue.", ko: "데이터는 이 추세가 계속될 것임을 강하게 시사한다.", note: "strongly + suggest" },
      ],
      mistakes: [
        { wrong: "Approximately about 200 people came.", right: "Approximately 200 people came.", why: "근사어는 하나만." },
        { wrong: "Our survey of 12 people undoubtedly proves it.", right: "Our small survey suggests it may be true.", why: "약한 근거에 부스터를 쓰지 않음." },
        { wrong: "The difference was very significant.", right: "The difference was highly significant.", why: "학술 연어 highly significant." },
      ],
      comparison: {
        title: "근사어·완화어 vs 부스터",
        headers: ["근사어 / 완화어", "부스터"],
        rows: [
          { a: "approximately, roughly, around", b: "clearly, evidently" },
          { a: "somewhat, relatively, fairly", b: "undoubtedly, certainly" },
          { a: "약한 근거, 추정치", b: "강한 근거, 확립된 사실" },
        ],
        summary: "근거가 약하면 근사어·완화어, 강하면 부스터. 둘을 섞어 확실한 것과 불확실한 것을 구분.",
      },
    },
    {
      id: "distancing-language",
      level: "C1",
      title: "Distancing: it appears that",
      titleKo: "거리 두기 표현 (It appears that …, be thought to …)",
      concept:
        "거리 두기 표현은 필자가 주장과 자신 사이에 약간의 거리를 두어, 그것이 개인적 확신이 아니라 근거나 일반적인 견해에 기반한 것임을 나타냅니다. It appears/seems that …, It is thought/believed/said that …, 주어 + appear/seem to …, There is some evidence that … 같은 구조가 대표적이며, 뉴스와 학술적 글에서 매우 자주 쓰입니다.",
      structure: {
        formulas: [
          "It appears / seems (that) + 절",
          "It is thought / believed / said / reported (that) + 절",
          "주어 + appears / seems + to 원형 / to have p.p.",
          "주어 + is thought / believed / said + to 원형 / to have p.p.",
          "There is (some / little / growing) evidence that + 절",
        ],
        parts: [
          { label: "It appears that", ko: "~인 것으로 보인다 (근거 기반)" },
          { label: "It is thought that", ko: "~라고 여겨진다 (일반적 견해)" },
          { label: "be said to have p.p.", ko: "과거 일에 대한 전해지는 말" },
          { label: "There is some evidence", ko: "증거의 양으로 강도 조절" },
        ],
        wordOrder: "It is thought that S + V 구조는 주어를 문두로 옮겨 'S is thought to V'로 바꿀 수 있습니다. 동사의 시점이 주절보다 앞서면 완료 부정사를 씁니다: 'It is believed that the ship sank in 1912.' → 'The ship is believed to have sunk in 1912.' appear와 seem도 같은 방식입니다.",
      },
      explanation: [
        {
          heading: "비인칭 구조의 효과",
          body:
            "'I think the policy failed.'는 개인 의견으로 들리지만, 'It appears that the policy has had little effect.'는 관찰과 근거에 기반한 판단처럼 들립니다. 'People say the castle is haunted.'보다 'The castle is said to be haunted.'가 더 객관적이고 격식 있게 들립니다. 이처럼 거리 두기 표현은 필자 자신을 문장 밖으로 빼내어 글을 객관적으로 보이게 하고, 동시에 '확실하다고 단정하지는 않는다'는 신중함을 전달합니다. 뉴스에서는 확인되지 않은 정보를 보도할 때 법적·윤리적 이유로 반드시 이런 표현을 씁니다: 'The suspect is believed to have left the country.' 학술적 글에서는 다른 연구자의 견해를 소개할 때 'It has been suggested that …', 'It is widely accepted that …'을 씁니다.",
        },
        {
          heading: "주어를 앞으로: be thought to / appear to",
          body:
            "It 구조와 주어 구조는 의미가 같지만 정보의 초점이 다릅니다. 'It is believed that the painting was stolen.'은 '믿어진다'는 사실이 먼저 오고, 'The painting is believed to have been stolen.'은 그림이 주제로 먼저 와서 글의 흐름이 더 자연스러울 때가 많습니다. 시점에 주의하세요. 지금 상태에 대한 추정은 to + 원형('He is thought to live abroad'), 과거 사건에 대한 추정은 to have + p.p.('He is thought to have left in 2010'), 진행 중인 일은 to be -ing('She is said to be writing a new book')를 씁니다. appear to와 seem to도 같습니다: 'The fire appears to have started in the kitchen.'",
        },
        {
          heading: "증거의 양으로 조절하기",
          body:
            "There is evidence that …는 앞에 들어가는 수량어에 따라 강도가 달라집니다. 'There is strong evidence that …'(강함), 'There is growing evidence that …'(늘어나는 중), 'There is some evidence that …'(어느 정도), 'There is little evidence that …'(거의 없음 = 사실상 부정), 'There is no evidence that …'(없음). little과 a little의 차이에도 주의하세요. 'There is little evidence'는 '증거가 거의 없다'는 부정이고, 'There is a little evidence'는 '조금은 있다'는 긍정입니다. 거리 두기 표현도 과하면 필자의 입장을 알 수 없게 되므로, 결론 부분에서는 'We therefore conclude that …', 'This study shows that …'처럼 분명히 말하는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "It appears that the policy has had little effect.", ko: "그 정책은 효과가 거의 없었던 것으로 보인다.", note: "It appears that" },
        { en: "The castle is said to be haunted.", ko: "그 성에는 유령이 나온다고 한다.", note: "be said to" },
        { en: "The ship is believed to have sunk in a storm.", ko: "그 배는 폭풍 속에서 침몰한 것으로 여겨진다.", note: "완료 부정사" },
        { en: "The drug appears to reduce pain in most patients.", ko: "그 약은 대부분의 환자에게서 통증을 줄이는 것으로 보인다.", note: "appear to" },
        { en: "There is growing evidence that exercise improves mood.", ko: "운동이 기분을 개선한다는 증거가 늘어나고 있다.", note: "growing evidence" },
        { en: "There is little evidence that the supplement works.", ko: "그 보충제가 효과가 있다는 증거는 거의 없다.", note: "little = 부정" },
      ],
      mistakes: [
        { wrong: "The painting is believed that it was stolen.", right: "The painting is believed to have been stolen.", why: "주어 구조는 to부정사." },
        { wrong: "He is thought to leave the country last year.", right: "He is thought to have left the country last year.", why: "과거 사건 → to have p.p." },
        { wrong: "There is a little evidence, so it is false.", right: "There is little evidence, so it is probably false.", why: "a little = 조금 있음, little = 거의 없음." },
      ],
      comparison: {
        title: "It 구조 vs 주어 구조",
        headers: ["It 구조", "주어 구조"],
        rows: [
          { a: "It is thought that he lives abroad.", b: "He is thought to live abroad." },
          { a: "It is believed that the ship sank.", b: "The ship is believed to have sunk." },
          { a: "It appears that the plan works.", b: "The plan appears to work." },
        ],
        summary: "비인칭 구조로 거리를 두고, 주어 구조에서는 시점에 맞게 to 원형 / to have p.p.",
      },
    },
  ],
  pron: [
    {
      id: "academic-tentative-tone",
      level: "C1",
      title: "Tentative tone in presentations",
      titleKo: "신중한 어조 (발표와 토론)",
      sounds: [
        { symbol: "/meɪ/ · /maɪt/", label: "may, might: 보통 약하게, 불확실성 강조 시 강하게" },
        { symbol: "/wəd/", label: "would의 약형" },
        { symbol: "|", label: "삽입구(to some extent) 앞뒤의 쉼" },
        { symbol: "↘", label: "신중한 내용도 끝은 내림 (자신감)" },
      ],
      mouth:
        "완곡어는 대부분 약하게 발음하지만 입을 대충 움직이면 안 됩니다. may /meɪ/는 '메이'에서 입을 옆으로 벌리고, might /maɪt/는 끝의 /t/를 짧게 막습니다. evidence /ˈevɪdəns/, suggest /səˈdʒest/, appear /əˈpɪə/처럼 학술 어휘는 강세 음절에서 입을 분명하게 벌려야 잘 전달됩니다.",
      voicing:
        "신중한 내용을 말할 때도 목소리는 안정적이어야 합니다. 속도를 조금 늦추고, 핵심 결과와 한계를 말할 때는 또박또박 말합니다. 'um', 'uh' 같은 망설임 소리 대신 짧은 무음의 쉼을 쓰면 신중하면서도 전문적으로 들립니다.",
      koreanDifficulty:
        "한국어 화자는 완곡하게 말하려다 목소리를 작게 하거나 문장 끝을 흐리는 경향이 있는데, 영어에서는 이것이 자신감 부족이나 준비 부족으로 들립니다. 영어의 신중함은 단어 선택(may, suggest)에서 오고, 목소리는 분명해야 합니다. 또 모든 문장 끝을 올리면 질문처럼 들리므로 평서문은 내려서 끝냅니다.",
      stress:
        "평소에는 핵심 내용어(EVidence, LINK, SMALLer)에 강세를 두고 may, might는 약하게 말합니다. 불확실성 자체가 중요할 때만 조동사에 강세를 둡니다: 'It MAY be true, but we don't know yet.' 근사어 ROUGHly, apPROXimately와 부스터 CLEARly는 강세를 받습니다.",
      linking:
        "may_be → [메이비], it_appears → [이터피어즈], to_some_extent → [투섬익스텐트], there_is_some → [데어리즈섬], would_appear → [우더피어]처럼 연결합니다.",
      intonation:
        "결과를 말할 때는 끝을 내려 신뢰감을 줍니다(The results suggest a link ↘). 한계를 덧붙이는 but절 앞에서 살짝 올리거나 쉬고(… a link ↗ | but more research is needed ↘), 삽입구 to some extent, in some cases는 낮고 평평하게 말합니다.",
      examples: [
        { word: "The results suggest …", ipa: "/ðə rɪˈzʌlts səˈdʒest/", ko: "결과는 ~을 시사한다" },
        { word: "It appears that …", ipa: "/ɪt əˈpɪəz ðət/", ko: "~인 것으로 보인다" },
        { word: "to some extent", ipa: "/tə ˌsʌm ɪkˈstent/", ko: "어느 정도" },
        { word: "There is some evidence …", ipa: "/ðər ɪz ˌsʌm ˈevɪdəns/", ko: "~라는 증거가 일부 있다" },
        { word: "may well", ipa: "/meɪ ˈwel/", ko: "충분히 ~일 수 있다" },
        { word: "approximately", ipa: "/əˈprɒksɪmətli/", ko: "대략" },
        { word: "roughly", ipa: "/ˈrʌfli/", ko: "대략" },
        { word: "hypothesis", ipa: "/haɪˈpɒθəsɪs/", ko: "가설" },
        { word: "correlation", ipa: "/ˌkɒrəˈleɪʃn/", ko: "상관관계" },
        { word: "methodology", ipa: "/ˌmeθəˈdɒlədʒi/", ko: "방법론" },
        { word: "interpreted with caution", ipa: "/ɪnˈtɜːprɪtɪd wɪð ˈkɔːʃn/", ko: "신중하게 해석된" },
      ],
    },
  ],
  vocab: [
    {
      id: "arguably", word: "arguably", ko: "아마 틀림없이, ~라고 할 수 있는", ipa: "/ˈɑːɡjuəbli/", pos: "adverb", level: "C1",
      examples: [
        { en: "She is arguably the best player of her generation.", ko: "그녀는 아마 그 세대 최고의 선수라고 할 수 있다." },
        { en: "The internet is arguably the most important invention of the 20th century.", ko: "인터넷은 20세기의 가장 중요한 발명품이라고 할 수 있다." },
      ],
      synonyms: ["possibly", "it could be argued that"], antonyms: ["unarguably", "indisputably"], collocations: ["arguably the best", "arguably the most important"],
      mistake: "'논쟁적으로'가 아니라 '근거를 들어 주장할 수 있는'.",
      usage: "강한 주장을 하면서도 반론의 여지를 인정할 때.",
    },
    {
      id: "tend-to", word: "tend to", ko: "~하는 경향이 있다", ipa: "/ˈtend tə/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "Prices tend to rise before holidays.", ko: "명절 전에는 물가가 오르는 경향이 있다." },
        { en: "I tend to agree with you.", ko: "나는 대체로 네 말에 동의하는 편이야." },
      ],
      synonyms: ["be inclined to", "be likely to"], antonyms: [], collocations: ["tend to agree", "tend to be", "there is a tendency to"],
      mistake: "명사 tendency. 'I tend to agree'는 완곡한 동의.",
      usage: "일반화를 부드럽게 하거나 의견을 완곡하게 말할 때.",
    },
    {
      id: "seemingly", word: "seemingly", ko: "겉보기에는, 언뜻 보기에", ipa: "/ˈsiːmɪŋli/", pos: "adverb", level: "C1",
      examples: [
        { en: "The seemingly simple task took hours.", ko: "겉보기에 간단한 그 일은 몇 시간이 걸렸다." },
        { en: "He was seemingly unaware of the problem.", ko: "그는 그 문제를 모르고 있는 것 같았다." },
      ],
      synonyms: ["apparently", "on the surface"], antonyms: ["actually", "in reality"], collocations: ["seemingly endless", "seemingly simple", "seemingly impossible"],
      mistake: "겉모습과 실제가 다를 수 있음을 암시.",
      usage: "외견상 그래 보이지만 확실하지 않을 때.",
    },
    {
      id: "to-some-extent", word: "to some extent", ko: "어느 정도는", ipa: "/tə ˌsʌm ɪkˈstent/", pos: "phrase", level: "C1",
      examples: [
        { en: "To some extent, the problem was our own fault.", ko: "어느 정도는 그 문제가 우리 잘못이었다." },
        { en: "I agree with you to some extent.", ko: "어느 정도는 네 말에 동의해." },
      ],
      synonyms: ["to a certain extent", "partly", "up to a point"], antonyms: ["completely", "entirely"], collocations: ["to a large extent", "to a lesser extent", "to what extent"],
      mistake: "extent(정도)와 extend(늘리다) 철자 구별.",
      usage: "부분적인 동의나 영향을 나타낼 때.",
    },
    {
      id: "likely", word: "likely", ko: "~할 것 같은, 가능성 있는", ipa: "/ˈlaɪkli/", pos: "adjective", level: "C1",
      examples: [
        { en: "The meeting is likely to be postponed.", ko: "회의는 연기될 가능성이 높다." },
        { en: "It is likely that interest rates will fall.", ko: "금리가 내려갈 가능성이 높다." },
      ],
      synonyms: ["probable", "expected"], antonyms: ["unlikely", "improbable"], collocations: ["highly likely", "more likely", "is likely to", "the most likely explanation"],
      mistake: "be likely to + 원형 / It is likely that + 절 (섞지 않기).",
      usage: "가능성이 높음을 완곡하게 표현.",
    },
    {
      id: "suggest", word: "suggest", ko: "시사하다; 제안하다", ipa: "/səˈdʒest/", pos: "verb", level: "C1",
      examples: [
        { en: "The evidence suggests that the fire was started deliberately.", ko: "증거는 그 화재가 고의로 일어났음을 시사한다." },
        { en: "Recent studies suggest a link between diet and mood.", ko: "최근 연구들은 식단과 기분 사이의 연관성을 시사한다." },
      ],
      synonyms: ["indicate", "imply", "point to"], antonyms: ["prove", "demonstrate"], collocations: ["evidence suggests", "research suggests", "strongly suggest"],
      mistake: "'시사하다'의 suggest는 prove보다 약함. 미국 발음 /səɡˈdʒest/도 흔함.",
      usage: "근거가 어떤 결론을 가리키지만 확정하지는 않을 때.",
    },
    {
      id: "hypothesis", word: "hypothesis", ko: "가설", ipa: "/haɪˈpɒθəsɪs/", pos: "noun", level: "C1",
      examples: [
        { en: "The experiment was designed to test this hypothesis.", ko: "그 실험은 이 가설을 검증하기 위해 설계되었다." },
        { en: "The results did not support our hypothesis.", ko: "결과는 우리의 가설을 뒷받침하지 않았다." },
      ],
      synonyms: ["theory", "proposition"], antonyms: ["fact", "proof"], collocations: ["test a hypothesis", "support a hypothesis", "reject a hypothesis", "a working hypothesis"],
      mistake: "복수 hypotheses /haɪˈpɒθəsiːz/. 형용사 hypothetical.",
      usage: "연구에서 검증할 잠정적인 설명.",
    },
    {
      id: "sample", word: "sample", ko: "표본; 샘플", ipa: "/ˈsɑːmpl/", pos: "noun", level: "C1",
      examples: [
        { en: "The survey used a sample of 2,000 adults.", ko: "그 조사는 성인 2,000명의 표본을 사용했다." },
        { en: "A small sample may not represent the whole population.", ko: "작은 표본은 전체 모집단을 대표하지 못할 수 있다." },
      ],
      synonyms: ["cross-section", "selection"], antonyms: ["population (모집단)"], collocations: ["a representative sample", "sample size", "a random sample", "a small sample"],
      mistake: "example(예시)와 구별.",
      usage: "전체를 대표하도록 선택된 일부.",
    },
    {
      id: "correlation", word: "correlation", ko: "상관관계", ipa: "/ˌkɒrəˈleɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "There is a strong correlation between income and health.", ko: "소득과 건강 사이에는 강한 상관관계가 있다." },
        { en: "Correlation does not imply causation.", ko: "상관관계가 인과관계를 의미하지는 않는다." },
      ],
      synonyms: ["association", "relationship", "link"], antonyms: ["causation (인과)"], collocations: ["a strong / weak correlation", "a positive / negative correlation", "correlation between A and B"],
      mistake: "correlation between A and B (with도 가능).",
      usage: "두 변수가 함께 변하는 관계.",
    },
    {
      id: "variable", word: "variable", ko: "변수; 변하기 쉬운", ipa: "/ˈveəriəbl/", pos: "noun / adjective", level: "C1",
      examples: [
        { en: "The researchers controlled for several variables, including age.", ko: "연구자들은 나이를 포함한 여러 변수를 통제했다." },
        { en: "The weather here is very variable.", ko: "이곳 날씨는 매우 변덕스럽다." },
      ],
      synonyms: ["factor"], antonyms: ["constant"], collocations: ["control for a variable", "dependent / independent variable", "key variables"],
      mistake: "variety(다양성), various(다양한)와 구별.",
      usage: "연구에서 측정하거나 통제하는 요소.",
    },
    {
      id: "methodology", word: "methodology", ko: "방법론", ipa: "/ˌmeθəˈdɒlədʒi/", pos: "noun", level: "C1",
      examples: [
        { en: "The methodology of the study has been widely criticised.", ko: "그 연구의 방법론은 널리 비판받아 왔다." },
        { en: "Please describe your research methodology in detail.", ko: "연구 방법론을 자세히 설명해 주세요." },
      ],
      synonyms: ["approach", "methods"], antonyms: [], collocations: ["research methodology", "a sound methodology", "flaws in the methodology"],
      mistake: "단순한 방법(method)이 아니라 방법들의 체계와 근거.",
      usage: "연구를 수행하는 체계적인 방법과 그 원리.",
    },
    {
      id: "peer-review", word: "peer review", ko: "동료 심사", ipa: "/ˈpɪə rɪˌvjuː/", pos: "noun / verb", level: "C1",
      examples: [
        { en: "All articles in the journal go through peer review.", ko: "그 학술지의 모든 논문은 동료 심사를 거친다." },
        { en: "The study has not yet been peer-reviewed.", ko: "그 연구는 아직 동료 심사를 받지 않았다." },
      ],
      synonyms: ["expert review", "refereeing"], antonyms: [], collocations: ["peer-reviewed journal", "undergo peer review", "the peer review process"],
      mistake: "형용사·동사로 쓸 때 하이픈: peer-reviewed.",
      usage: "같은 분야 전문가들이 논문의 질을 평가하는 절차.",
    },
  ],
};
