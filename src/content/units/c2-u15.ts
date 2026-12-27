import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u15";

const SOURCES =
  "Three sources on a four-day working week (연습용 가상 자료)\nThe following summaries describe three fictional studies, written for practice.\nSource A: A six-month trial at 40 small companies in one country found that employees who worked four days a week reported less stress and slightly higher productivity. However, all of the data on productivity was self-reported, and the companies had volunteered to take part, so they may have been unusually enthusiastic about the idea.\nSource B: A longitudinal study followed 3,000 workers over five years and compared those on a four-day week with a control group on a standard five-day week. It found significant improvements in well-being, but no measurable change in output. The authors suggest that the benefits may depend on the type of work: tasks that require constant customer contact were harder to compress into four days.\nSource C: A survey of 500 managers found that most were sceptical. Many feared that customers would be unhappy and that some employees would simply work longer hours on the remaining days, producing the same stress in a shorter week. The survey did not, however, measure what actually happened in companies that made the change.\nTaken together, the sources broadly agree that a four-day week improves well-being. They diverge, however, on productivity: Source A reports a small gain, Source B finds no change, and Source C reflects expectations rather than evidence. A careful reader would also note the different methods: a short volunteer trial, a long study with a control group, and an opinion survey are not equally strong forms of evidence.";

export const c2u15: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "The language of synthesis", titleKo: "종합의 어휘",
      objective: "여러 자료의 관계를 나타내는 어휘(synthesise, corroborate, converge, discrepancy, concur, in line with)를 익혀 자료들이 일치하거나 어긋나는 지점을 정확히 표현합니다.",
      vocabIds: ["synthesise", "corroborate", "converge", "discrepancy", "concur", "in-line-with"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:corroborate"], prompt: "'Source B corroborates the findings of Source A.' This means Source B…",
          options: [
            { text: "provides further evidence that supports them", why: "정답. 뒷받침하다." },
            { text: "contradicts them", why: "contradict는 '반박하다'로 반대입니다. corroborate는 다른 증거로 뒷받침한다는 뜻입니다." },
            { text: "copies them", why: "복제가 아니라 독립적 확인입니다." },
          ],
          answer: 0,
          feedback: fb("corroborate = 추가 증거로 확증하다.", "Source B corroborates the findings of Source A.", "support보다 격식.", "corroborate", "확증하다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:discrepancy"], sentence: "There is a clear ___ between the two sets of figures: one shows growth, the other a decline.",
          answers: ["discrepancy"], traps: { difference: "가능하지만 자료 간 불일치에는 discrepancy가 정확합니다.", disagreement: "사람 사이 의견 불일치에 주로 씁니다." },
          feedback: fb("discrepancy between A and B.", "a discrepancy between the two sets of figures", "수치·자료의 불일치.", "discrepancy", "불일치"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:converge"], prompt: "'The findings converge on a single conclusion.' The findings…",
          options: [
            { text: "point towards the same conclusion", why: "정답. 한 점으로 모이다." },
            { text: "point in different directions", why: "그것은 diverge입니다." },
            { text: "are all identical", why: "결론이 같을 뿐 자료가 같은 것은 아닙니다." },
          ],
          answer: 0,
          feedback: fb("converge ↔ diverge.", "The findings converge on a single conclusion.", "converge on + 명사.", "converge", "수렴하다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:concur"], sentence: "Most researchers concur to this view.",
          answers: ["Most researchers concur with this view"],
          feedback: fb("concur with + 견해/사람.", "Most researchers concur with this view.", "agree with보다 격식.", "concur with", "동의하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:in-line-with"], sentence: "These results are in ___ with earlier studies.",
          answers: ["line"], traps: { lines: "단수 고정: in line with.", agreement: "in agreement with도 있지만 이 틀은 in line with." },
          feedback: fb("in line with = ~와 일치하는.", "These results are in line with earlier studies.", "consistent with와 유사.", "in line with", "~와 일치하는"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:synthesise"], ko: "이 보고서는 세 가지 연구의 결과를 종합한다.",
          words: ["This", "report", "synthesises", "the", "findings", "of", "three", "studies"], answers: ["This report synthesises the findings of three studies"],
          feedback: fb("synthesise = 종합하다 (미국 synthesize).", "This report synthesises the findings of three studies.", "summarise와 달리 연결·통합.", "synthesise", "종합하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:corroborate", "vocab:discrepancy"], source: "두 번째 연구는 첫 번째 연구를 뒷받침하지만, 수치에 약간의 불일치가 있다.",
          answers: ["The second study corroborates the first, but there is a slight discrepancy in the figures", "The second study corroborates the first one, but there is a small discrepancy in the figures", "The second study supports the first, but there is a slight discrepancy in the figures", "The second study corroborates the first, although there is a slight discrepancy in the figures", "Although the second study corroborates the first, there is a slight discrepancy in the figures"],
          feedback: fb("일치 + 불일치 동시 제시.", "The second study corroborates the first, but there is a slight discrepancy in the figures.", "종합의 기본 문형.", "a slight discrepancy", "약간의 불일치"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Combining sources in a sentence", titleKo: "한 문장에서 자료 결합하기",
      objective: "여러 자료를 한 문장에 결합하는 구조(Both A and B …, Whereas A …, B …, A, like B, …, Unlike A, B …, as do/does)를 사용해 단순 나열이 아닌 종합을 합니다.",
      grammarTopicId: "combining-sources",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:combining-sources"], prompt: "Which sentence synthesises rather than lists?",
          options: [
            { text: "Whereas Smith finds a clear benefit, Lee reports no effect.", why: "정답. 두 자료의 관계를 한 문장에 표현." },
            { text: "Smith finds a benefit. Lee reports no effect.", why: "나열일 뿐 관계가 드러나지 않습니다." },
            { text: "Smith and Lee wrote papers.", why: "내용 관계가 없습니다." },
          ],
          answer: 0,
          feedback: fb("whereas = 대조 종합.", "Whereas Smith finds a clear benefit, Lee reports no effect.", "나열 → 관계.", "whereas", "~인 반면"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:combining-sources"], sentence: "Source A, ___ Source B, finds that well-being improves.",
          answers: ["like"], traps: { as: "명사 앞에서는 like (as는 절 앞).", alike: "alike는 서술 형용사·부사입니다." },
          feedback: fb("A, like B, + 동사(A에 일치).", "Source A, like Source B, finds that well-being improves.", "동사는 A에 맞춤: finds.", "like", "~처럼"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:combining-sources"], sentence: "Both Source A and Source B finds an improvement in well-being.",
          answers: ["Both Source A and Source B find an improvement in well-being"],
          feedback: fb("Both A and B = 복수 동사.", "Both Source A and Source B find an improvement.", "find (finds ✗).", "both … and", "A와 B 모두"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:combining-sources"], instruction: "Combine into one sentence using 'as does'.", source: "Source A reports less stress. Source B also reports less stress.",
          answers: ["Source A reports less stress, as does Source B", "Source A reports less stress, as does B"],
          feedback: fb("as + 조동사 + 주어 (도치).", "Source A reports less stress, as does Source B.", "격식 있는 '~도 마찬가지'.", "as does", "~도 그렇듯이"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:combining-sources"], prompt: "Choose the correct sentence.",
          options: [
            { text: "Unlike Source A, Source C relies on opinions rather than data.", why: "정답. Unlike + 비교 대상이 같은 종류." },
            { text: "Unlike Source A, the opinions are used by Source C.", why: "비교 대상이 어긋났습니다 (Source A vs the opinions)." },
            { text: "Unlike to Source A, Source C relies on opinions.", why: "unlike 뒤에 to를 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("Unlike A, B …: A와 B가 같은 종류여야.", "Unlike Source A, Source C relies on opinions.", "비교 대상 일치.", "unlike", "~와 달리"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:combining-sources"], ko: "세 자료 모두 이 결론을 지지하지만, 그 정도는 다르다.",
          words: ["All", "three", "sources", "support", "this", "conclusion,", "albeit", "to", "different", "degrees"], answers: ["All three sources support this conclusion, albeit to different degrees"],
          feedback: fb("albeit = 비록 ~이지만 (격식).", "All three sources support this conclusion, albeit to different degrees.", "albeit + 구.", "albeit", "비록 ~이지만"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:combining-sources"], source: "A는 생산성이 향상된다고 보고하는 반면, B는 아무 변화도 발견하지 못한다.",
          answers: ["Whereas A reports an increase in productivity, B finds no change", "A reports an increase in productivity, whereas B finds no change", "While A reports that productivity improves, B finds no change", "A reports that productivity improves, whereas B finds no change", "Whereas A reports improved productivity, B finds no change"],
          feedback: fb("whereas/while 대조.", "Whereas A reports an increase in productivity, B finds no change.", "현재형으로 자료 보고.", "find no change", "변화를 발견하지 못하다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: presenting research", titleKo: "발음: 연구 발표하기",
      objective: "연구 발표에서 수치와 핵심 결과에 강세를 주고, 학술 어휘의 강세 이동(ANalyse → aNALysis, SYNthesise → synTHEtic)을 정확히 발음하며, 대조되는 결과를 억양으로 구별합니다.",
      pronunciationId: "presenting-research-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:presenting-research-stress"], prompt: "Where is the main stress in 'analysis'?",
          options: [
            { text: "a-NAL-y-sis", why: "정답. 둘째 음절." },
            { text: "AN-a-ly-sis", why: "그것은 analyse의 강세 위치입니다." },
            { text: "an-a-LY-sis", why: "셋째 음절은 약합니다." },
          ],
          answer: 0,
          feedback: fb("ANalyse → aNALysis (강세 이동).", "/əˈnæləsɪs/", "파생어 강세 주의.", "analysis", "분석"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:presenting-research-stress", "speaking"],
          target: "Source A reports a small gain, whereas Source B finds no change at all.",
          feedback: fb("대조어에 강세.", "source A reports a SMALL GAIN ↗ | whereas source B finds NO CHANGE at ALL ↘", "A/B 대조 리듬.", "whereas", "~인 반면"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:presenting-research-stress", "listening"],
          audio: "Productivity rose by fifteen percent, not fifty.",
          options: ["15%", "50%", "51%"], answers: ["15%"],
          feedback: fb("fifTEEN vs FIFty: 강세로 구별.", "fifTEEN percent, not FIFty", "대조 시 강세가 더 분명해짐.", "fifteen", "15"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:presenting-research-stress"], prompt: "Which word pair shows a stress shift?",
          options: [
            { text: "methodology / methodological", why: "정답. methoDOLogy → methodoLOGical." },
            { text: "data / data", why: "같은 단어라 바뀔 것이 없습니다. -ical이 붙으면 강세가 옮겨 갑니다: methoDOLogy, methodoLOGical." },
            { text: "result / results", why: "강세가 바뀌지 않습니다." },
          ],
          answer: 0,
          feedback: fb("-ical 앞 음절 강세.", "methoDOLogy → methodoLOGical", "-ic/-ical 규칙.", "methodological", "방법론적인"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:presenting-research-stress", "speaking"],
          target: "Taken together, these findings suggest that the benefits depend on the type of work.",
          feedback: fb("결론 신호어 + 핵심어 강세.", "TAKen toGETHer | these FINDings sugGEST | that the BENefits dePEND on the TYPE of WORK", "결론 앞에서 짧게 멈춤.", "taken together", "종합하면"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:presenting-research-stress", "listening"],
          audio: "The study followed three thousand workers over five years.",
          answers: ["The study followed three thousand workers over five years.", "The study followed 3,000 workers over five years.", "The study followed three thousand workers over five years", "The study followed 3000 workers over 5 years."],
          feedback: fb("수치에 강세.", "the STUDy FOLlowed THREE THOUsand WORKers over FIVE YEARS", "숫자는 또렷하게.", "follow", "추적하다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Presenting a synthesis", titleKo: "말하기: 종합 발표하기",
      objective: "여러 자료의 공통점과 차이점을 구두로 종합하고(Taken together …, The sources broadly agree that …), 증거의 강도를 평가하며, 청중의 질문에 신중하게 답합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:converge"],
          target: "Taken together, the sources broadly agree that a four-day week improves well-being.",
          feedback: fb("종합 도입 + broadly.", "TAKen toGETHer | the SOURces BROADly aGREE", "broadly = 대체로.", "broadly agree", "대체로 동의하다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:discrepancy"],
          target: "Audience member: Do all the studies agree about productivity?", promptKo: "자료 간 차이를 설명하세요.",
          requirements: [
            { pattern: "\\b(no|not|they don't|they diverge|differ|discrepancy|whereas|while|but)\\b", label: "차이 제시" },
          ],
          feedback: fb("불일치 설명.", "Not entirely. Source A reports a small gain, whereas Source B finds no change.", "Not entirely = 완전히는 아니다.", "not entirely", "완전히는 아니다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Audience member: Which source do you find most convincing?", promptKo: "가장 설득력 있는 자료와 그 이유(방법론)를 말하세요.",
          requirements: [
            { pattern: "\\b(because|since|as it|given that)\\b", label: "이유" },
            { pattern: "\\b(control group|longitudinal|sample|method|data|evidence)\\b", label: "방법론 근거" },
          ],
          feedback: fb("평가 + 방법론 근거.", "Source B, because it's longitudinal and uses a control group.", "증거의 질로 판단.", "convincing", "설득력 있는"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Audience member: So should every company switch to a four-day week?", promptKo: "신중하게(헤지 표현) 답하세요.",
          requirements: [
            { pattern: "\\b(not necessarily|it depends|may|might|could|it seems|the evidence suggests)\\b", label: "신중한 답변" },
          ],
          feedback: fb("과잉 일반화 피하기.", "Not necessarily. The evidence suggests it may depend on the type of work.", "not necessarily.", "not necessarily", "반드시 그렇지는 않다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which closing line is most appropriate for a research presentation?",
          options: [
            { text: "In short, the evidence is promising but not yet conclusive.", why: "정답. 균형 잡힌 결론." },
            { text: "So it's proven: the four-day week is perfect.", why: "proven과 perfect는 증거보다 큰 말입니다. promising but not yet conclusive처럼 한계를 밝히세요." },
            { text: "That's all. Bye.", why: "핵심을 정리하지 않고 끝냈습니다. In short로 결론을 한 문장으로 말하세요." },
          ],
          answer: 0,
          feedback: fb("promising but not conclusive.", "The evidence is promising but not yet conclusive.", "학술적 신중함.", "conclusive", "결정적인"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Methodology", titleKo: "연구 방법 어휘",
      objective: "연구 방법을 설명하고 평가하는 어휘(sample size, replicate, longitudinal, control group, self-reported, limitation)를 익혀 증거의 강도를 판단합니다.",
      vocabIds: ["sample-size", "replicate", "longitudinal", "control-group", "self-reported", "limitation"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:longitudinal"], prompt: "A longitudinal study…",
          options: [
            { text: "follows the same people over a long period", why: "정답. 종단 연구." },
            { text: "compares different people at one point in time", why: "그것은 횡단(cross-sectional) 연구입니다." },
            { text: "measures people's height", why: "long과 무관합니다." },
          ],
          answer: 0,
          feedback: fb("longitudinal ↔ cross-sectional.", "A longitudinal study followed 3,000 workers over five years.", "시간에 따른 변화 관찰.", "longitudinal", "종단적인"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:control-group"], sentence: "To measure the effect, the researchers compared the participants with a ___ group who did not receive the treatment.",
          answers: ["control"], traps: { controlled: "정형 표현은 control group.", comparison: "comparison group도 있지만 정형은 control group." },
          feedback: fb("control group = 대조군.", "a control group", "실험군 = experimental group.", "control group", "대조군"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:self-reported"], prompt: "Why can self-reported data be a weakness?",
          options: [
            { text: "People may not report their own behaviour accurately", why: "정답. 기억·사회적 바람직성 편향." },
            { text: "It is always false", why: "항상 거짓은 아닙니다." },
            { text: "It is too expensive", why: "오히려 저렴한 편입니다." },
          ],
          answer: 0,
          feedback: fb("self-reported = 자기 보고식.", "All of the data was self-reported.", "객관적 측정과 대조.", "self-reported", "자기 보고식의"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:sample-size"], sentence: "The sample size was too little to draw firm conclusions.",
          answers: ["The sample size was too small to draw firm conclusions"],
          feedback: fb("size는 small/large.", "The sample size was too small.", "little ✗.", "sample size", "표본 크기"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:replicate"], sentence: "Other researchers have been unable to ___ these results, which raises doubts.",
          answers: ["replicate"], traps: { repeat: "연구 맥락에서는 replicate (결과를 재현하다).", copy: "copy는 베끼다." },
          feedback: fb("replicate = 재현하다.", "unable to replicate the results", "replication crisis = 재현성 위기.", "replicate", "재현하다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:limitation"], ko: "이 연구의 주요 한계는 참가자들이 자원했다는 점이다.",
          words: ["A", "key", "limitation", "of", "this", "study", "is", "that", "participants", "volunteered"], answers: ["A key limitation of this study is that participants volunteered"],
          feedback: fb("limitation of + 연구.", "A key limitation of this study is that participants volunteered.", "자기 선택 편향.", "limitation", "한계"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:sample-size", "vocab:control-group"], source: "그 연구는 표본이 작고 대조군이 없었다.",
          answers: ["The study had a small sample and no control group", "The study had a small sample size and no control group", "The study's sample was small and it had no control group", "The study had a small sample and lacked a control group", "The sample was small and there was no control group"],
          feedback: fb("방법론 비판 두 가지.", "The study had a small sample and no control group.", "lack = ~이 없다.", "lack", "결여하다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Evaluative reporting verbs", titleKo: "평가가 담긴 전달 동사",
      objective: "중립적 전달 동사(states, reports)와 평가가 담긴 동사(demonstrates, claims, overlooks, acknowledges, concedes)를 구별해 자료에 대한 자신의 태도를 문법적으로 정확히 드러냅니다.",
      grammarTopicId: "evaluative-reporting-verbs",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:evaluative-reporting-verbs"], prompt: "Which verb shows that the writer DOUBTS the source?",
          options: [
            { text: "Smith claims that the effect is permanent.", why: "정답. claim은 근거가 부족할 수 있음을 암시." },
            { text: "Smith demonstrates that the effect is permanent.", why: "demonstrate는 작성자가 받아들인다는 뜻입니다." },
            { text: "Smith shows that the effect is permanent.", why: "show도 받아들이는 동사입니다." },
          ],
          answer: 0,
          feedback: fb("claim = 거리 두기.", "Smith claims that …", "demonstrate = 수용.", "claim", "주장하다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:evaluative-reporting-verbs"], sentence: "The authors ___ that their sample was small, but argue that the trend is clear.",
          answers: ["acknowledge"], traps: { claim: "약점을 스스로 인정할 때는 acknowledge.", deny: "의미가 반대입니다." },
          feedback: fb("acknowledge = (약점을) 인정하다.", "The authors acknowledge that their sample was small.", "concede와 유사.", "acknowledge", "인정하다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:evaluative-reporting-verbs"], sentence: "The report overlooks to mention the cost.",
          answers: ["The report fails to mention the cost", "The report overlooks the cost", "The report neglects to mention the cost"],
          feedback: fb("overlook + 명사 / fail to + 동사.", "The report overlooks the cost.", "overlook to ✗.", "overlook", "간과하다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:evaluative-reporting-verbs"], instruction: "Replace 'says' with a verb showing the writer accepts the finding as proven.", source: "Lee says that sleep improves memory.",
          answers: ["Lee demonstrates that sleep improves memory", "Lee shows that sleep improves memory", "Lee establishes that sleep improves memory", "Lee proves that sleep improves memory"],
          feedback: fb("수용 동사: demonstrate, show, establish.", "Lee demonstrates that sleep improves memory.", "prove는 학술문에서 강한 표현.", "demonstrate", "입증하다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:evaluative-reporting-verbs"], prompt: "Which sentence is grammatically correct?",
          options: [
            { text: "Patel questions whether the results can be generalised.", why: "정답. question whether." },
            { text: "Patel questions that the results can be generalised.", why: "question 뒤에는 whether/명사가 옵니다." },
            { text: "Patel doubts about the results.", why: "doubt는 타동사라 about이 필요 없습니다." },
          ],
          answer: 0,
          feedback: fb("동사별 패턴: question whether, doubt that/whether + 명사.", "Patel questions whether the results can be generalised.", "동사 + 구조를 함께 암기.", "question whether", "~인지 의문을 제기하다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:evaluative-reporting-verbs"], ko: "저자들은 결과가 확정적이지 않다는 점을 인정한다.",
          words: ["The", "authors", "concede", "that", "the", "results", "are", "not", "conclusive"], answers: ["The authors concede that the results are not conclusive"],
          feedback: fb("concede that = (마지못해) 인정하다.", "The authors concede that the results are not conclusive.", "반대 측 논점 인정.", "concede", "인정하다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:evaluative-reporting-verbs"], source: "그 보고서는 비용 문제를 간과하고 있다.",
          answers: ["The report overlooks the issue of cost", "The report overlooks the question of cost", "The report overlooks the cost issue", "The report overlooks the problem of cost", "The report fails to consider the issue of cost"],
          feedback: fb("부정적 평가 동사.", "The report overlooks the issue of cost.", "fail to consider도 가능.", "overlook", "간과하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: three sources on one question", titleKo: "읽기: 하나의 질문, 세 개의 자료",
      objective: "주 4일 근무에 관한 연습용 가상 자료 세 개를 읽고, 자료 간 일치점과 차이점, 연구 방법의 강점과 약점을 비교해 종합합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:converge"], passage: SOURCES, question: "On what do all three sources broadly agree?",
          options: [
            { text: "That a four-day week improves well-being", why: "정답. 본문의 종합 문장." },
            { text: "That productivity rises sharply", why: "생산성에 대해서는 의견이 갈립니다." },
            { text: "That customers are unhappy", why: "C의 우려일 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("종합 문장 찾기.", "the sources broadly agree that a four-day week improves well-being", "broadly = 대체로.", "broadly", "대체로"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:self-reported"], passage: SOURCES, question: "What is a weakness of Source A?",
          options: [
            { text: "Its productivity data was self-reported and the companies volunteered", why: "정답." },
            { text: "It lasted five years", why: "5년 동안 한 연구는 B입니다. A의 약점은 However 뒤의 self-reported와 volunteered입니다." },
            { text: "It only surveyed managers", why: "관리자만 조사한 것은 C입니다. A의 약점은 However 뒤의 self-reported와 volunteered입니다." },
          ],
          answer: 0,
          feedback: fb("방법론 약점.", "all of the data on productivity was self-reported", "자기 선택 편향.", "volunteer", "자원하다"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:control-group"], passage: SOURCES, question: "Why is Source B likely to be the strongest evidence?",
          options: [
            { text: "It is longitudinal, large and uses a control group", why: "정답." },
            { text: "It found the biggest improvement", why: "결과의 크기가 아니라 방법이 기준입니다." },
            { text: "It agrees with the managers", why: "관리자의 의견은 C에 나옵니다. B의 강점은 3,000명, 5년, control group입니다." },
          ],
          answer: 0,
          feedback: fb("증거의 질 평가.", "a long study with a control group", "방법론 기준 평가.", "strong evidence", "강력한 증거"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: SOURCES, question: "Why does Source C reflect 'expectations rather than evidence'?",
          options: [
            { text: "It measured managers' opinions, not what actually happened", why: "정답." },
            { text: "It was a longitudinal study", why: "장기 연구는 B입니다. C는 관리자의 생각을 물은 설문이라 실제 결과를 재지 않았습니다." },
            { text: "It used a control group", why: "대조군을 쓴 것은 B입니다. C는 관리자의 생각을 물은 설문이라 실제 결과를 재지 않았습니다." },
          ],
          answer: 0,
          feedback: fb("의견 vs 증거.", "The survey did not … measure what actually happened", "however 삽입.", "rather than", "~라기보다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:discrepancy"], passage: SOURCES, question: "Where do the sources diverge?",
          options: [
            { text: "On productivity", why: "정답." },
            { text: "On well-being", why: "well-being은 세 자료가 대체로 일치한다(broadly agree)고 했습니다. diverge 뒤의 on productivity가 답입니다." },
            { text: "On the number of working days", why: "모두 4일 근무를 다룹니다." },
          ],
          answer: 0,
          feedback: fb("불일치 지점.", "They diverge, however, on productivity", "diverge on.", "diverge", "갈라지다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: SOURCES, question: "According to Source B, why might the benefits vary?",
          options: [
            { text: "They may depend on the type of work", why: "정답." },
            { text: "Managers do not like the idea", why: "관리자의 의심은 C의 내용입니다. B의 저자는 may depend on the type of work라고 했습니다." },
            { text: "The data was self-reported", why: "스스로 보고한 자료는 A의 약점입니다. B의 저자는 may depend on the type of work라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "the benefits may depend on the type of work", "may = 신중한 추론.", "depend on", "~에 달려 있다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a research symposium", titleKo: "듣기: 연구 심포지엄",
      objective: "연습용 가상 학술 발표와 질의응답을 듣고, 발표자의 주장, 증거 평가, 한계 인정, 청중의 비판을 구별합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:evaluative-reporting-verbs"],
          audio: "(practice talk) Earlier studies claimed that the effect was universal. Our data, however, demonstrates that it varies considerably between age groups.",
          options: ["The speaker doubts earlier studies and accepts her own data.", "The speaker agrees completely with earlier studies.", "The speaker has no data."], answers: ["The speaker doubts earlier studies and accepts her own data."],
          feedback: fb("claimed(거리) vs demonstrates(수용).", "earlier studies CLAIMED | our data deMONstrates", "동사로 태도 파악.", "varies considerably", "상당히 다르다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:limitations-future-research"],
          audio: "We acknowledge that our sample was relatively small.",
          answers: ["We acknowledge that our sample was relatively small.", "We acknowledge that our sample was relatively small"],
          feedback: fb("한계 인정.", "we ACKnowledge that our SAMple was RELatively SMALL", "relatively = 비교적.", "acknowledge", "인정하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:replicate"],
          audio: "(practice Q&A) Audience member: Thank you for the talk. Has anyone managed to replicate your findings in other countries? Speaker: Not yet, and that's an important question for future research.",
          options: ["The findings have not yet been reproduced elsewhere.", "The findings have been confirmed in many countries.", "The speaker refuses to answer."], answers: ["The findings have not yet been reproduced elsewhere."],
          feedback: fb("replicate 질문 + 정직한 답.", "NOT YET | and that's an imPORtant QUEStion", "future research로 연결.", "future research", "향후 연구"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:corroborate"],
          audio: "These results corroborate the findings of the earlier trial.",
          answers: ["These results corroborate the findings of the earlier trial.", "These results corroborate the findings of the earlier trial"],
          feedback: fb("corroborate /kəˈrɒbəreɪt/.", "these reSULTS coRRObORate the FINDings", "둘째 음절 강세.", "corroborate", "확증하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:limitation"],
          audio: "(practice Q&A) Audience member: With respect, isn't the main limitation that all your participants were university students? Speaker: That's a fair point. It may limit how far we can generalise.",
          options: ["The speaker accepts that the sample may not represent everyone.", "The speaker rejects the criticism.", "The audience member praises the study."], answers: ["The speaker accepts that the sample may not represent everyone."],
          feedback: fb("공손한 비판 + 수용.", "WITH reSPECT | THAT'S a FAIR POINT", "with respect = 공손한 반대 도입.", "that's a fair point", "일리 있는 지적입니다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:evaluative-reporting-verbs"],
          target: "Chair: We have time for one more question. Yes, you at the back?", promptKo: "발표자에게 공손하게 방법론에 관한 질문을 하세요.",
          requirements: [
            { pattern: "\\b(thank you|thanks|i was wondering|could you|i'd like to ask|with respect)\\b", label: "공손한 도입" },
            { pattern: "\\b(sample|method|data|control group|participants|generalis|generaliz)", label: "방법론 질문" },
          ],
          feedback: fb("감사 + 공손한 질문.", "Thank you for a fascinating talk. I was wondering how you selected your participants.", "학술 질의 예절.", "I was wondering", "궁금했는데요"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a synthesis essay", titleKo: "쓰기: 종합 에세이",
      objective: "세 자료를 나열하지 않고 공통점·차이점·증거의 질을 중심으로 엮어, 균형 잡힌 결론에 이르는 종합 에세이를 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which paragraph structure is best for a synthesis essay?",
          options: [
            { text: "Organised by theme (well-being, productivity, evidence quality)", why: "정답. 주제별 구성." },
            { text: "One paragraph per source (A, then B, then C)", why: "요약 나열이 되기 쉽습니다." },
            { text: "One long paragraph", why: "한 단락에 몰아넣으면 자료들의 관계가 보이지 않습니다. 주제별로 단락을 나누세요." },
          ],
          answer: 0,
          feedback: fb("주제별 구성 = 종합.", "Paragraph 1: well-being / Paragraph 2: productivity", "자료별 구성 = 요약.", "theme", "주제"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:combining-sources"], instruction: "Combine into one synthesising sentence using 'whereas'.", source: "Source A finds a small gain in productivity. Source B finds no change.",
          answers: ["Whereas Source A finds a small gain in productivity, Source B finds no change", "Source A finds a small gain in productivity, whereas Source B finds no change"],
          feedback: fb("대조 종합.", "Whereas Source A finds a small gain, Source B finds no change.", "한 문장에 관계 표현.", "whereas", "~인 반면"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:combining-sources", "grammar:evaluative-reporting-verbs"],
          prompt: "Write a synthesis essay (150–200 words) on the three sources about the four-day week. Organise by theme, compare the sources, and evaluate the strength of the evidence.",
          promptKo: "주 4일 근무에 관한 세 자료를 종합하는 에세이를 150~200단어로 쓰세요. 대조 결합(whereas / while / unlike) 1회 이상, 평가 동사(claim / demonstrate / acknowledge / overlook / suggest) 1회 이상, 종합 표현(taken together / overall / broadly) 1회 이상을 포함하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(whereas|while|unlike)\\b", label: "대조 결합" },
            { pattern: "\\b(claims?|demonstrates?|acknowledges?|overlooks?|suggests?|concedes?)\\b", label: "평가 동사" },
            { pattern: "\\b(taken together|overall|broadly)\\b", label: "종합 표현" },
          ],
          sample: "The four-day week: what does the evidence show?\nThe three sources examine whether a four-day working week benefits employees and employers. Taken together, they suggest that the answer depends on what is being measured.\nOn well-being, the evidence broadly converges. Source A reports lower stress, and Source B, which followed 3,000 workers for five years, corroborates this with a control group. Even Source C does not dispute the point; its managers simply fear that stress might return in a compressed week.\nOn productivity, however, the sources diverge. Whereas Source A finds a small gain, Source B detects no measurable change, and Source C offers only predictions. This discrepancy may be explained by method. Source A relies on self-reported data from volunteer companies, so its findings may be optimistic. Source B, by contrast, demonstrates the value of a longer study with a comparison group, and its authors acknowledge that results may vary by type of work.\nOverall, the strongest evidence suggests that a four-day week improves well-being without reducing output. Further independent research is needed, particularly in customer-facing jobs, before firm conclusions about productivity can be drawn.",
          feedback: fb("도입 → 주제 1(일치) → 주제 2(불일치 + 방법론 설명) → 결론 + 향후 연구.", "Overall, the strongest evidence suggests …", "주제별 구성.", "further research is needed", "추가 연구가 필요하다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Limitations and future research", titleKo: "연구의 한계와 향후 연구",
      objective: "연구의 한계를 인정하는 표현(One limitation of … is that …, … may have influenced …)과 향후 연구를 제안하는 구조(Future research should/could …, It would be worth -ing, Further work is needed to …)를 정확히 사용합니다.",
      grammarTopicId: "limitations-future-research",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:limitations-future-research"], prompt: "Which sentence acknowledges a limitation appropriately?",
          options: [
            { text: "One limitation of this study is that all participants were volunteers.", why: "정답. 구체적이고 객관적." },
            { text: "This study is useless because of the participants.", why: "지나치게 부정적입니다." },
            { text: "This study has no limitations.", why: "모든 연구에는 한계가 있습니다." },
          ],
          answer: 0,
          feedback: fb("One limitation of X is that …", "One limitation of this study is that …", "구체적 한계 제시.", "one limitation", "한 가지 한계"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:limitations-future-research"], sentence: "The fact that companies volunteered may have ___ the results.",
          answers: ["influenced", "affected", "skewed", "biased"], traps: { influence: "may have + 과거분사.", influencing: "may have + p.p." },
          feedback: fb("may have + p.p. = 과거에 대한 신중한 추측.", "may have influenced the results", "skewed = 왜곡하다.", "may have influenced", "영향을 미쳤을 수 있다"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:limitations-future-research"], sentence: "Future research should to examine customer-facing jobs.",
          answers: ["Future research should examine customer-facing jobs"],
          feedback: fb("should + 동사원형.", "Future research should examine customer-facing jobs.", "to 불필요.", "should examine", "살펴봐야 한다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:limitations-future-research"], instruction: "Rewrite using 'It would be worth + -ing'.", source: "Future studies should compare different countries.",
          answers: ["It would be worth comparing different countries", "It would be worth comparing different countries in future studies", "In future studies, it would be worth comparing different countries"],
          feedback: fb("worth + -ing.", "It would be worth comparing different countries.", "부드러운 제안.", "it would be worth", "~해 볼 가치가 있다"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:limitations-future-research"], prompt: "Choose the correct sentence.",
          options: [
            { text: "Further work is needed to determine whether the effect lasts.", why: "정답. needed to + 동사원형, whether." },
            { text: "Further work is needed for determine if the effect lasts.", why: "for + 동사원형은 비문입니다." },
            { text: "Further works are needed to determine whether the effect lasts.", why: "work(연구)는 불가산." },
          ],
          answer: 0,
          feedback: fb("Further work (불가산) is needed to …", "Further work is needed to determine whether …", "research도 불가산.", "further work", "추가 연구"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:limitations-future-research"], ko: "이 결과는 다른 인구 집단에는 일반화되지 않을 수도 있다.",
          words: ["These", "findings", "may", "not", "generalise", "to", "other", "populations"], answers: ["These findings may not generalise to other populations"],
          feedback: fb("generalise to + 집단.", "These findings may not generalise to other populations.", "may not = 신중.", "generalise", "일반화하다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:limitations-future-research"], source: "향후 연구는 더 큰 표본을 사용해야 한다.",
          answers: ["Future research should use a larger sample", "Future studies should use a larger sample", "Future research should use larger samples", "Future research ought to use a larger sample", "Future studies should use larger samples"],
          feedback: fb("Future research should …", "Future research should use a larger sample.", "research = 불가산.", "a larger sample", "더 큰 표본"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 15 exam", titleKo: "15단원 시험",
      objective: "C2 15단원의 종합 어휘, 자료 결합, 평가 동사, 연구 방법 어휘, 한계와 향후 연구, 발표 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:synthesise"], prompt: "What is the main difference between summarising and synthesising?",
          options: [
            { text: "Synthesising connects sources to show how they relate", why: "정답." },
            { text: "Synthesising means copying sources", why: "베끼는 것은 표절입니다. synthesising은 여러 자료를 연결해 관계를 보여 줍니다." },
            { text: "There is no difference", why: "종합은 관계를 만듭니다." },
          ],
          answer: 0,
          feedback: fb("요약 = 각각, 종합 = 연결.", "Synthesising connects sources.", "관계 중심.", "synthesise", "종합하다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:longitudinal"], sentence: "A ___ study followed the same children from birth to the age of twenty.",
          answers: ["longitudinal"], traps: { long: "학술 용어는 longitudinal.", lengthy: "lengthy는 '장황한, 긴'입니다." },
          feedback: fb("longitudinal.", "A longitudinal study followed the same children.", "종단 연구.", "longitudinal", "종단적인"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:combining-sources"], sentence: "Both studies finds a positive effect.",
          answers: ["Both studies find a positive effect"],
          feedback: fb("복수 주어 → find.", "Both studies find a positive effect.", "수 일치.", "both", "둘 다"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:evaluative-reporting-verbs"], instruction: "Replace 'says' with a verb showing the writer is sceptical.", source: "The company says that the product is safe.",
          answers: ["The company claims that the product is safe", "The company alleges that the product is safe", "The company maintains that the product is safe", "The company asserts that the product is safe"],
          feedback: fb("claim/allege = 거리 두기.", "The company claims that the product is safe.", "작성자의 회의.", "claim", "주장하다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:limitations-future-research"], prompt: "Which is the most appropriate academic sentence?",
          options: [
            { text: "The small sample may have limited the reliability of the results.", why: "정답. 신중한 한계 인정." },
            { text: "The small sample destroyed the results.", why: "destroyed는 지나친 말입니다. may have limited the reliability처럼 정도를 조절하세요." },
            { text: "The small sample may has limited the results.", why: "may + have (has ✗)." },
          ],
          answer: 0,
          feedback: fb("may have + p.p.", "The small sample may have limited the reliability of the results.", "신중한 어조.", "reliability", "신뢰도"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:presenting-research-stress"],
          audio: "The response rate was sixty percent, not sixteen.",
          options: ["60%", "16%", "6%"], answers: ["60%"],
          feedback: fb("SIXty vs sixTEEN.", "SIXty percent, not sixTEEN", "대조 강세.", "response rate", "응답률"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:replicate"], ko: "그 결과는 아직 재현되지 않았다.",
          words: ["The", "results", "have", "not", "yet", "been", "replicated"], answers: ["The results have not yet been replicated"],
          feedback: fb("현재완료 수동 + yet.", "The results have not yet been replicated.", "not yet 위치.", "replicate", "재현하다"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: SOURCES, question: "Which source is based on opinions rather than outcomes?",
          options: [
            { text: "Source C", why: "정답. 관리자 설문." },
            { text: "Source A", why: "시범 운영 결과입니다." },
            { text: "Source B", why: "장기 추적 연구입니다." },
          ],
          answer: 0,
          feedback: fb("증거 유형 구별.", "Source C reflects expectations rather than evidence.", "opinion vs outcome.", "outcome", "결과"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:discrepancy", "grammar:limitations-future-research"], source: "이 불일치를 설명하려면 추가 연구가 필요하다.",
          answers: ["Further research is needed to explain this discrepancy", "More research is needed to explain this discrepancy", "Further research is required to explain this discrepancy", "Further work is needed to explain this discrepancy", "Further research is needed to account for this discrepancy"],
          feedback: fb("further research is needed to …", "Further research is needed to explain this discrepancy.", "account for = 설명하다.", "account for", "설명하다"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking", "vocab:limitation"],
          target: "Examiner: What is the main limitation of the research you have read about?", promptKo: "한계를 말하고 향후 연구를 제안하세요.",
          requirements: [
            { pattern: "\\b(limitation|weakness|problem|drawback)\\b", label: "한계" },
            { pattern: "\\b(future research|further research|future studies|should|would be worth)\\b", label: "향후 연구" },
          ],
          feedback: fb("한계 + 제안.", "The main limitation is the self-reported data. Future research should use objective measures.", "구체적 제안.", "objective measures", "객관적 측정"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "combining-sources",
      level: "C2",
      title: "Combining sources in a sentence",
      titleKo: "한 문장에서 자료 결합하기",
      concept:
        "종합(synthesis)은 자료를 하나씩 요약하는 것이 아니라 자료들 사이의 관계(일치, 보완, 대조)를 한 문장 안에서 드러내는 것입니다. 이를 위해 'Both A and B + 복수 동사', 'A, like B, + A에 맞춘 동사', 'Whereas/While A …, B …', 'Unlike A, B …', 'A …, as does B', '…, albeit …' 같은 결합 구조를 씁니다. 이 구조들은 수 일치, 비교 대상의 일치, 전치사 사용에서 실수가 잦으므로 정확한 형태를 익혀야 합니다.",
      structure: {
        formulas: [
          "Both A and B + 복수 동사: Both A and B find …",
          "A, like B, + A에 맞춘 동사: Source A, like Source B, finds …",
          "Whereas/While A + 동사, B + 동사 (대조)",
          "Unlike A, B + 동사 (A와 B는 같은 종류)",
          "A + 동사, as does/do B (격식 있는 '~도 마찬가지')",
        ],
        parts: [
          { label: "agreement", ko: "일치: both, like, as does" },
          { label: "contrast", ko: "대조: whereas, while, unlike" },
          { label: "concession", ko: "양보: albeit, although" },
        ],
        wordOrder: "'as does B'는 조동사와 주어가 도치됩니다: 'A reports less stress, as does B' (as B does도 가능하지만 도치형이 더 격식 있음). 'like B'는 삽입구이므로 동사는 앞의 주어 A에 맞춥니다.",
      },
      explanation: [
        {
          heading: "요약과 종합의 차이",
          body:
            "학술 글쓰기에서 가장 흔한 약점은 자료를 하나씩 요약해 나열하는 것입니다. 'Smith finds a benefit. Lee reports no effect. Park agrees with Smith.'처럼 쓰면 독자는 자료 사이의 관계를 스스로 추론해야 합니다. 종합은 작성자가 그 관계를 직접 보여 주는 것입니다: 'Whereas Smith and Park find a benefit, Lee reports no effect.' 한 문장 안에 여러 자료를 결합하면 글이 간결해질 뿐 아니라, 작성자가 자료들을 이해하고 비교했다는 것을 보여 줍니다. 대학 과제나 연구 보고서에서 종합 능력은 높은 평가를 받는 핵심 기준입니다.",
        },
        {
          heading: "일치를 나타내는 구조",
          body:
            "두 자료가 같은 결론에 이를 때는 'Both A and B find …'를 쓰고, 주어가 복수이므로 동사도 복수형(find)이어야 합니다. 'Source A, like Source B, finds …'에서 like B는 삽입 구절이므로 동사는 주어 Source A에 맞춰 단수(finds)를 씁니다. 더 격식 있는 표현으로 'Source A reports less stress, as does Source B'가 있는데, as 뒤에서 조동사(does)와 주어(Source B)가 도치됩니다. 이 구조는 앞 동사의 시제와 수에 맞춰 as did, as do 등으로 바뀝니다.",
        },
        {
          heading: "대조와 양보를 나타내는 구조",
          body:
            "자료가 서로 다른 결과를 보일 때는 'Whereas A finds X, B finds Y' 또는 'While A …, B …'를 씁니다. 'Unlike A, B …'를 쓸 때는 비교 대상이 같은 종류여야 합니다. 'Unlike Source A, Source C relies on opinions'는 자료와 자료를 비교하므로 맞지만, 'Unlike Source A, the opinions are used by C'는 자료와 의견을 비교하는 오류입니다. 일부만 일치할 때는 'All three sources support this conclusion, albeit to different degrees'처럼 albeit(비록 ~이지만)를 써서 양보를 간결하게 덧붙일 수 있습니다.",
        },
        {
          heading: "자료를 인용할 때의 시제",
          body:
            "자료의 내용을 전달할 때 학술 영어에서는 보통 현재형을 씁니다(Smith finds, Lee argues). 자료가 오래전에 발표되었더라도 그 주장이 지금도 논의되고 있다는 느낌을 주기 때문입니다. 다만 연구 과정에서 일어난 일(참가자 모집, 측정 시기)을 설명할 때는 과거형을 씁니다: 'The study followed 3,000 workers over five years.' 이처럼 주장에는 현재형, 연구 절차에는 과거형을 구별해서 쓰면 자연스럽고 정확한 학술 문장이 됩니다.",
        },
      ],
      examples: [
        { en: "Both Source A and Source B find an improvement in well-being.", ko: "A와 B 모두 행복감이 개선되었다고 본다.", note: "both" },
        { en: "Source A, like Source B, finds that stress decreases.", ko: "A는 B와 마찬가지로 스트레스가 줄어든다고 본다.", note: "like" },
        { en: "Whereas Smith finds a clear benefit, Lee reports no effect.", ko: "Smith는 분명한 이점을 발견한 반면, Lee는 효과가 없다고 보고한다.", note: "whereas" },
        { en: "Unlike Source A, Source C relies on opinions rather than data.", ko: "A와 달리 C는 자료가 아닌 의견에 의존한다.", note: "unlike" },
        { en: "Source A reports less stress, as does Source B.", ko: "A는 스트레스 감소를 보고하며, B도 마찬가지다.", note: "as does" },
        { en: "All three sources support this conclusion, albeit to different degrees.", ko: "세 자료 모두 이 결론을 지지하지만, 정도는 다르다.", note: "albeit" },
      ],
      mistakes: [
        { wrong: "Both Source A and Source B finds an improvement.", right: "Both Source A and Source B find an improvement.", why: "복수 주어." },
        { wrong: "Source A, like Source B, find that stress decreases.", right: "Source A, like Source B, finds that stress decreases.", why: "동사는 A에 일치." },
        { wrong: "Unlike to Source A, Source C relies on opinions.", right: "Unlike Source A, Source C relies on opinions.", why: "unlike + 명사." },
      ],
      comparison: {
        title: "요약 나열 vs 종합 문장",
        headers: ["나열", "종합"],
        rows: [
          { a: "A finds X. B finds X.", b: "Both A and B find X." },
          { a: "A finds X. B finds Y.", b: "Whereas A finds X, B finds Y." },
          { a: "A uses data. C uses opinions.", b: "Unlike A, C relies on opinions." },
          { a: "A reports X. B also reports X.", b: "A reports X, as does B." },
        ],
        summary: "자료 사이의 관계를 문장 구조로 보여 주는 것이 종합입니다.",
      },
    },
    {
      id: "evaluative-reporting-verbs",
      level: "C2",
      title: "Evaluative reporting verbs",
      titleKo: "평가가 담긴 전달 동사",
      concept:
        "전달 동사는 자료의 내용을 전할 뿐 아니라 작성자의 태도도 드러냅니다. 중립 동사(states, reports, notes, describes)는 태도를 드러내지 않고, 수용 동사(demonstrates, shows, establishes)는 작성자가 그 결론을 받아들임을 나타내며, 거리 두기 동사(claims, alleges, asserts, maintains)는 작성자가 의심하거나 판단을 보류함을 나타냅니다. 또 자료의 약점을 지적하는 동사(overlooks, fails to consider, neglects)와 저자가 스스로 약점을 인정하는 동사(acknowledges, concedes, admits)도 있습니다. 각 동사는 뒤따르는 구조(that절, whether절, 명사, to부정사)가 다르므로 함께 익혀야 합니다.",
      structure: {
        formulas: [
          "중립: states / reports / notes + that …",
          "수용: demonstrates / shows / establishes + that …",
          "거리 두기: claims / alleges / maintains / asserts + that …",
          "약점 지적: overlooks + 명사 / fails to + 동사 / neglects to + 동사",
          "인정: acknowledges / concedes + that … ; questions whether …",
        ],
        parts: [
          { label: "neutral", ko: "태도 없음" },
          { label: "accepting", ko: "작성자가 받아들임" },
          { label: "distancing", ko: "작성자가 의심·보류" },
        ],
        wordOrder: "동사마다 뒤 구조가 다릅니다: 'overlook the cost'(명사), 'fail to mention'(to부정사), 'question whether …'(whether절), 'doubt that/whether …' 또는 'doubt + 명사' (doubt about ✗).",
      },
      explanation: [
        {
          heading: "동사가 태도를 드러낸다",
          body:
            "'Smith says that the effect is permanent'는 중립적입니다. 그러나 'Smith demonstrates that …'라고 쓰면 작성자가 그 결론을 증명된 것으로 받아들인다는 뜻이 되고, 'Smith claims that …'라고 쓰면 작성자가 거리를 두거나 의심한다는 뜻이 됩니다. 이처럼 전달 동사 하나로 작성자의 평가가 전달되기 때문에, 학술 글에서 동사 선택은 매우 중요합니다. 모든 자료에 'says'만 쓰면 비판적 사고를 보여 주지 못하고, 근거가 약한 주장에 'proves'를 쓰면 작성자의 판단력이 의심받습니다.",
        },
        {
          heading: "약점을 지적하는 동사",
          body:
            "자료가 중요한 점을 다루지 않았을 때는 'overlooks', 'fails to consider', 'neglects to mention' 같은 동사를 씁니다. 이때 구조가 서로 다르다는 점에 주의하세요. overlook은 명사를 목적어로 취하므로 'The report overlooks the cost'가 맞고, 'overlooks to mention'은 비문입니다. fail과 neglect는 to부정사를 취합니다: 'The report fails to mention the cost.' 'question'은 whether절을 취하고('Patel questions whether the results can be generalised'), 'doubt'는 타동사라 about 없이 명사나 that/whether절을 바로 씁니다.",
        },
        {
          heading: "인정을 나타내는 동사",
          body:
            "저자가 자신의 연구에 한계가 있음을 스스로 밝힐 때는 'acknowledge', 'concede', 'admit'을 씁니다. 'The authors acknowledge that their sample was small'은 저자들이 정직하게 약점을 밝혔다는 뜻이며, 오히려 연구의 신뢰도를 높이는 표현입니다. concede는 반대 의견의 일리를 '마지못해' 인정하는 느낌이 있어 논쟁적인 맥락에 잘 어울립니다. 자신의 에세이에서도 'It must be acknowledged that …'이나 'Admittedly, …'로 반론을 인정한 뒤 자신의 주장을 이어 가면 균형 잡힌 글이 됩니다.",
        },
        {
          heading: "한국어 '말하다'의 함정",
          body:
            "한국어로 자료를 인용할 때는 '~라고 한다', '~라고 주장한다', '~를 보여 준다' 정도로 표현하지만, 영어 학술문에서는 훨씬 다양한 전달 동사로 미묘한 평가를 표현합니다. 한국인 학습자는 say, think, tell 같은 일상 동사에 의존하는 경향이 있는데, 이 동사들은 학술문에서는 지나치게 구어적이고 평가를 담지 못합니다. 자료를 읽을 때마다 '나는 이 주장을 받아들이는가, 의심하는가, 판단을 보류하는가?'를 먼저 결정하고, 그에 맞는 동사를 고르는 습관을 들이세요.",
        },
      ],
      examples: [
        { en: "Lee demonstrates that sleep improves memory.", ko: "Lee는 수면이 기억력을 향상시킨다는 것을 입증한다.", note: "수용" },
        { en: "Smith claims that the effect is permanent.", ko: "Smith는 그 효과가 영구적이라고 주장한다.", note: "거리 두기" },
        { en: "The report overlooks the issue of cost.", ko: "그 보고서는 비용 문제를 간과한다.", note: "약점 지적" },
        { en: "The report fails to mention the cost.", ko: "그 보고서는 비용을 언급하지 않는다.", note: "fail to" },
        { en: "The authors acknowledge that their sample was small.", ko: "저자들은 표본이 작았음을 인정한다.", note: "인정" },
        { en: "Patel questions whether the results can be generalised.", ko: "Patel은 결과를 일반화할 수 있는지 의문을 제기한다.", note: "question whether" },
      ],
      mistakes: [
        { wrong: "The report overlooks to mention the cost.", right: "The report fails to mention the cost.", why: "overlook + 명사." },
        { wrong: "Patel doubts about the results.", right: "Patel doubts the results.", why: "doubt는 타동사." },
        { wrong: "This small survey proves that the policy works.", right: "This small survey suggests that the policy may work.", why: "증거 강도에 맞는 동사." },
      ],
      comparison: {
        title: "전달 동사와 작성자의 태도",
        headers: ["동사", "작성자의 태도"],
        rows: [
          { a: "states, reports, notes", b: "중립" },
          { a: "demonstrates, shows, establishes", b: "받아들임" },
          { a: "claims, alleges, maintains", b: "의심·거리 두기" },
          { a: "acknowledges, concedes", b: "저자가 약점을 인정" },
        ],
        summary: "전달 동사는 내용뿐 아니라 여러분의 평가까지 전달합니다.",
      },
    },
    {
      id: "limitations-future-research",
      level: "C2",
      title: "Limitations and future research",
      titleKo: "연구의 한계와 향후 연구",
      concept:
        "학술 글의 결론부에서는 연구의 한계를 인정하고 향후 연구 방향을 제안하는 것이 관례입니다. 한계는 'One limitation of this study is that …', 'The small sample may have influenced the results'처럼 구체적이고 신중하게 표현하며, 과거의 영향에 대한 추측에는 'may/might/could have + 과거분사'를 씁니다. 향후 연구는 'Future research should/could + 동사원형', 'It would be worth + -ing', 'Further work is needed to + 동사원형'으로 제안합니다. research와 work(연구)는 불가산명사라는 점에도 주의해야 합니다.",
      structure: {
        formulas: [
          "One limitation of + 연구 + is that + 절",
          "X may/might/could have + p.p. (influenced / skewed / limited) the results",
          "These findings may not generalise to + 집단",
          "Future research should/could + 동사원형",
          "It would be worth + -ing / Further work is needed to + 동사원형",
        ],
        parts: [
          { label: "limitation", ko: "한계: 구체적, 객관적으로" },
          { label: "speculation", ko: "과거 영향 추측: may have + p.p." },
          { label: "recommendation", ko: "제안: should, could, would be worth" },
        ],
        wordOrder: "'should' 뒤에는 동사원형만 옵니다(should to examine ✗). 'worth' 뒤에는 -ing가 옵니다(worth to compare ✗). 'Further research is needed'에서 research는 단수 취급(researches ✗).",
      },
      explanation: [
        {
          heading: "한계를 인정하는 이유",
          body:
            "모든 연구에는 한계가 있으며, 이를 스스로 밝히는 것은 약점이 아니라 학문적 정직성과 비판적 사고를 보여 주는 표시입니다. 독자와 심사자는 한계를 숨기는 글보다 한계를 정확히 인식하고 그 영향을 평가하는 글을 더 신뢰합니다. 한계를 쓸 때는 'This study is useless'처럼 지나치게 부정적이거나 'This study has no limitations'처럼 비현실적인 표현을 피하고, 'One limitation of this study is that all participants were volunteers'처럼 구체적인 사실을 제시한 뒤 그것이 결과에 어떤 영향을 미쳤을 수 있는지 설명합니다.",
        },
        {
          heading: "may have + 과거분사로 신중하게",
          body:
            "한계가 결과에 미친 영향은 대개 확실하지 않으므로, 과거에 대한 추측을 나타내는 'may/might/could have + 과거분사'를 씁니다. 'The fact that companies volunteered may have influenced the results'는 영향을 단정하지 않으면서 가능성을 제시합니다. 'skewed'(왜곡했다), 'limited'(제한했다), 'inflated'(부풀렸다) 같은 동사로 영향의 방향을 구체화할 수도 있습니다. 일반화 가능성에 대한 한계는 'These findings may not generalise to other populations'처럼 현재형 may not으로 표현합니다.",
        },
        {
          heading: "향후 연구 제안하기",
          body:
            "한계를 밝힌 뒤에는 그것을 해결할 향후 연구를 제안하면 결론이 건설적으로 마무리됩니다. 'Future research should use a larger sample'은 분명한 권고이고, 'Future research could explore …'는 가능성 제시, 'It would be worth comparing different countries'는 부드러운 제안입니다. 'Further work is needed to determine whether the effect lasts'는 아직 답이 없는 질문을 명확히 합니다. 한계와 제안을 짝지어(작은 표본 → 더 큰 표본, 자기 보고 → 객관적 측정) 쓰면 논리적으로 연결된 결론이 됩니다.",
        },
        {
          heading: "자주 하는 문법 실수",
          body:
            "한국인 학습자가 이 부분에서 자주 하는 실수는 세 가지입니다. 첫째, 'should to examine'처럼 조동사 뒤에 to를 넣는 것입니다. 조동사 뒤에는 항상 동사원형이 옵니다. 둘째, 'worth to compare'처럼 worth 뒤에 to부정사를 쓰는 것인데, worth 뒤에는 -ing가 옵니다. 셋째, 'further researches'나 'further works'처럼 불가산명사를 복수로 만드는 것입니다. 연구를 세고 싶다면 'further studies'나 'more research projects'를 쓰세요. 이 세 가지만 주의해도 결론부의 정확성이 크게 높아집니다.",
        },
      ],
      examples: [
        { en: "One limitation of this study is that all participants were volunteers.", ko: "이 연구의 한 가지 한계는 모든 참가자가 자원자였다는 점이다.", note: "한계" },
        { en: "The fact that companies volunteered may have influenced the results.", ko: "기업들이 자원했다는 사실이 결과에 영향을 미쳤을 수 있다.", note: "may have + p.p." },
        { en: "These findings may not generalise to other populations.", ko: "이 결과는 다른 집단에 일반화되지 않을 수도 있다.", note: "일반화" },
        { en: "Future research should use a larger sample.", ko: "향후 연구는 더 큰 표본을 사용해야 한다.", note: "should" },
        { en: "It would be worth comparing different countries.", ko: "여러 나라를 비교해 볼 가치가 있을 것이다.", note: "worth + -ing" },
        { en: "Further work is needed to determine whether the effect lasts.", ko: "그 효과가 지속되는지 판단하려면 추가 연구가 필요하다.", note: "is needed to" },
      ],
      mistakes: [
        { wrong: "Future research should to examine customer-facing jobs.", right: "Future research should examine customer-facing jobs.", why: "조동사 + 동사원형." },
        { wrong: "It would be worth to compare different countries.", right: "It would be worth comparing different countries.", why: "worth + -ing." },
        { wrong: "Further researches are needed.", right: "Further research is needed.", why: "research는 불가산." },
      ],
      comparison: {
        title: "한계와 짝을 이루는 제안",
        headers: ["한계", "향후 연구 제안"],
        rows: [
          { a: "The sample was small.", b: "Future research should use a larger sample." },
          { a: "The data was self-reported.", b: "It would be worth using objective measures." },
          { a: "All participants were students.", b: "Further work is needed with other age groups." },
          { a: "The trial lasted six months.", b: "A longitudinal study could test whether the effect lasts." },
        ],
        summary: "한계를 구체적으로 밝히고, 그것을 해결할 연구를 짝지어 제안하세요.",
      },
    },
  ],
  pron: [
    {
      id: "presenting-research-stress",
      level: "C2",
      title: "Presenting research: stress on numbers, contrasts and academic words",
      titleKo: "연구 발표: 수치, 대조, 학술 어휘의 강세",
      sounds: [
        { symbol: "ˈ", label: "파생어 강세 이동: ANalyse → aNALysis" },
        { symbol: "-teen / -ty", label: "fifTEEN vs FIFty 구별" },
        { symbol: "↗ | ↘", label: "대조 결과: A ↗ | whereas B ↘" },
        { symbol: "‖", label: "결론 신호어 뒤 멈춤: Taken together ‖" },
      ],
      mouth:
        "수치는 발표에서 가장 중요한 정보이므로 입을 충분히 벌리고 또렷하게 발음합니다. -teen은 길고 강하게 /tiːn/, -ty는 짧고 약하게 /ti/ (미국식 /di/에 가까움)로 발음해 15와 50을 구별합니다.",
      voicing:
        "발표에서는 평소보다 약간 느리게 말하고, 핵심 결과 앞에서 짧게 멈춰 청중의 주의를 모읍니다. 대조되는 두 결과를 말할 때는 첫 번째를 올리고 두 번째를 내려 비교 구조를 소리로 보여 줍니다.",
      koreanDifficulty:
        "한국인 발표자는 모든 단어를 같은 세기로 읽어 핵심 수치와 결론이 묻히는 경우가 많습니다. 또 analyse/analysis, method/methodological처럼 품사가 바뀌면 강세가 이동하는 학술 어휘를 같은 위치에 강세를 두어 발음하기 쉽습니다. 발표 원고에 강세와 멈춤을 미리 표시해 연습하세요.",
      stress:
        "강세 이동: ANalyse → aNALysis → anaLYTical, SYNthesise → SYNthesis → synTHETic, METHod → methoDOLogy → methodoLOGical, sigNIFicant, hyPOTHesis, corROBorate. 수치와 대조어에 문장 강세를 둡니다: 'fifTEEN percent, not FIFty.'",
      linking:
        "학술 문장에서도 기능어는 약하게 연결합니다: 'the_results_of_the study' /ðə rɪˈzʌlts əv ðə ˈstʌdi/. 다만 수치 앞뒤에서는 연결을 줄이고 또렷하게 끊습니다: 'by | FIFteen | PERcent'.",
      intonation:
        "대조: 'Source A reports a small GAIN ↗ | whereas Source B finds no CHANGE ↘.' 결론: 'Taken toGETHer ‖ these findings sugGEST …' (신호어 뒤에 멈춤). 질문 수용: 'That's a FAIR point ↘.'",
      examples: [
        { word: "analysis", ipa: "/əˈnæləsɪs/", ko: "분석" },
        { word: "analytical", ipa: "/ˌænəˈlɪtɪkl/", ko: "분석적인" },
        { word: "synthesis", ipa: "/ˈsɪnθəsɪs/", ko: "종합" },
        { word: "synthetic", ipa: "/sɪnˈθetɪk/", ko: "종합적인, 합성의" },
        { word: "methodological", ipa: "/ˌmeθədəˈlɒdʒɪkl/", ko: "방법론적인" },
        { word: "hypothesis", ipa: "/haɪˈpɒθəsɪs/", ko: "가설" },
        { word: "significant", ipa: "/sɪɡˈnɪfɪkənt/", ko: "유의미한" },
        { word: "corroborate", ipa: "/kəˈrɒbəreɪt/", ko: "확증하다" },
        { word: "longitudinal", ipa: "/ˌlɒŋɡɪˈtjuːdɪnl/", ko: "종단적인" },
        { word: "fifteen", ipa: "/ˌfɪfˈtiːn/", ko: "15" },
        { word: "fifty", ipa: "/ˈfɪfti/", ko: "50" },
      ],
    },
  ],
  vocab: [
    {
      id: "synthesise", word: "synthesise", ko: "종합하다", ipa: "/ˈsɪnθəsaɪz/", pos: "verb", level: "C2",
      examples: [
        { en: "This report synthesises the findings of three studies.", ko: "이 보고서는 세 연구의 결과를 종합한다." },
        { en: "A good literature review synthesises sources rather than listing them.", ko: "좋은 문헌 검토는 자료를 나열하지 않고 종합한다." },
      ],
      synonyms: ["integrate", "combine"], antonyms: ["list", "separate"], collocations: ["synthesise findings", "synthesise sources"],
      mistake: "미국식 synthesize.",
      usage: "여러 자료를 연결해 하나의 이해로 통합하다.",
    },
    {
      id: "corroborate", word: "corroborate", ko: "확증하다, 뒷받침하다", ipa: "/kəˈrɒbəreɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "Source B corroborates the findings of Source A.", ko: "B는 A의 결과를 뒷받침한다." },
        { en: "There is no evidence to corroborate his claim.", ko: "그의 주장을 뒷받침할 증거가 없다." },
      ],
      synonyms: ["confirm", "support"], antonyms: ["contradict", "refute"], collocations: ["corroborating evidence", "corroborate a claim"],
      mistake: "철자 r 두 번: corroborate.",
      usage: "다른 증거로 주장이나 결과가 옳음을 확인하다.",
    },
    {
      id: "converge", word: "converge", ko: "수렴하다, 한 점으로 모이다", ipa: "/kənˈvɜːdʒ/", pos: "verb", level: "C2",
      examples: [
        { en: "The findings converge on a single conclusion.", ko: "결과들은 하나의 결론으로 수렴한다." },
        { en: "On well-being, the evidence broadly converges.", ko: "행복감에 관해서는 증거가 대체로 일치한다." },
      ],
      synonyms: ["come together", "coincide"], antonyms: ["diverge"], collocations: ["converge on", "converging evidence"],
      mistake: "converge on + 명사.",
      usage: "서로 다른 자료나 의견이 같은 방향으로 모이다.",
    },
    {
      id: "discrepancy", word: "discrepancy", ko: "불일치, 차이", ipa: "/dɪˈskrepənsi/", pos: "noun", level: "C2",
      examples: [
        { en: "There is a clear discrepancy between the two sets of figures.", ko: "두 수치 사이에 분명한 불일치가 있다." },
        { en: "This discrepancy may be explained by method.", ko: "이 불일치는 연구 방법으로 설명될 수 있다." },
      ],
      synonyms: ["inconsistency", "mismatch"], antonyms: ["agreement", "consistency"], collocations: ["a discrepancy between A and B", "explain a discrepancy"],
      mistake: "전치사 between / in.",
      usage: "있어야 할 일치가 없는 상태, 특히 수치나 자료 사이.",
    },
    {
      id: "concur", word: "concur", ko: "동의하다, 의견이 일치하다", ipa: "/kənˈkɜː/", pos: "verb", level: "C2",
      examples: [
        { en: "Most researchers concur with this view.", ko: "대부분의 연구자들이 이 견해에 동의한다." },
        { en: "The two reports concur that the risk is low.", ko: "두 보고서는 위험이 낮다는 데 의견이 일치한다." },
      ],
      synonyms: ["agree"], antonyms: ["disagree", "dissent"], collocations: ["concur with", "concur that"],
      mistake: "concur to ✗ → concur with.",
      usage: "격식체에서 의견이 일치하다.",
    },
    {
      id: "in-line-with", word: "in line with", ko: "~와 일치하는, ~에 따라", ipa: "/ɪn ˈlaɪn wɪð/", pos: "phrase", level: "C2",
      examples: [
        { en: "These results are in line with earlier studies.", ko: "이 결과는 이전 연구와 일치한다." },
        { en: "Prices rose in line with inflation.", ko: "물가는 인플레이션에 맞춰 올랐다." },
      ],
      synonyms: ["consistent with", "in keeping with"], antonyms: ["at odds with"], collocations: ["in line with expectations", "broadly in line with"],
      mistake: "in lines with ✗.",
      usage: "예상이나 다른 자료와 일치하는.",
    },
    {
      id: "sample-size", word: "sample size", ko: "표본 크기", ipa: "/ˈsɑːmpl saɪz/", pos: "noun", level: "C2",
      examples: [
        { en: "The sample size was too small to draw firm conclusions.", ko: "표본이 너무 작아서 확실한 결론을 내릴 수 없었다." },
        { en: "A larger sample size would increase reliability.", ko: "표본이 더 크면 신뢰도가 높아질 것이다." },
      ],
      synonyms: ["number of participants"], antonyms: [], collocations: ["a small/large sample size", "increase the sample size"],
      mistake: "small/large (little/big ✗).",
      usage: "연구에 포함된 참가자나 사례의 수.",
    },
    {
      id: "replicate", word: "replicate", ko: "재현하다", ipa: "/ˈreplɪkeɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "Other researchers have been unable to replicate these results.", ko: "다른 연구자들은 이 결과를 재현하지 못했다." },
        { en: "The study has not yet been replicated.", ko: "그 연구는 아직 재현되지 않았다." },
      ],
      synonyms: ["reproduce", "repeat"], antonyms: [], collocations: ["replicate findings", "a replication study"],
      mistake: "명사 replication.",
      usage: "같은 방법으로 연구를 반복해 같은 결과를 얻다.",
    },
    {
      id: "longitudinal", word: "longitudinal", ko: "종단적인 (장기 추적의)", ipa: "/ˌlɒŋɡɪˈtjuːdɪnl/", pos: "adjective", level: "C2",
      examples: [
        { en: "A longitudinal study followed 3,000 workers over five years.", ko: "한 종단 연구가 5년간 3,000명의 근로자를 추적했다." },
        { en: "Longitudinal data shows how attitudes change over time.", ko: "종단 자료는 태도가 시간에 따라 어떻게 변하는지 보여 준다." },
      ],
      synonyms: ["long-term"], antonyms: ["cross-sectional"], collocations: ["a longitudinal study", "longitudinal data"],
      mistake: "강세 lonGiTUdinal.",
      usage: "같은 대상을 오랜 기간 반복 관찰하는.",
    },
    {
      id: "control-group", word: "control group", ko: "대조군", ipa: "/kənˈtrəʊl ɡruːp/", pos: "noun", level: "C2",
      examples: [
        { en: "The researchers compared the participants with a control group.", ko: "연구자들은 참가자들을 대조군과 비교했다." },
        { en: "Without a control group, it is hard to measure the effect.", ko: "대조군이 없으면 효과를 측정하기 어렵다." },
      ],
      synonyms: ["comparison group"], antonyms: ["experimental group"], collocations: ["a control group", "compare with a control group"],
      mistake: "controlled group ✗.",
      usage: "처치를 받지 않고 비교 기준이 되는 집단.",
    },
    {
      id: "self-reported", word: "self-reported", ko: "자기 보고식의", ipa: "/ˌself rɪˈpɔːtɪd/", pos: "adjective", level: "C2",
      examples: [
        { en: "All of the data on productivity was self-reported.", ko: "생산성 자료는 모두 자기 보고식이었다." },
        { en: "Self-reported data may be affected by memory or bias.", ko: "자기 보고식 자료는 기억이나 편향의 영향을 받을 수 있다." },
      ],
      synonyms: ["subjective"], antonyms: ["objective", "measured"], collocations: ["self-reported data", "self-reported stress"],
      mistake: "하이픈 연결.",
      usage: "참가자가 스스로 응답해 얻은 (객관적 측정이 아닌).",
    },
    {
      id: "limitation", word: "limitation", ko: "한계", ipa: "/ˌlɪmɪˈteɪʃn/", pos: "noun", level: "C2",
      examples: [
        { en: "A key limitation of this study is that participants volunteered.", ko: "이 연구의 주요 한계는 참가자들이 자원했다는 점이다." },
        { en: "The authors acknowledge several limitations.", ko: "저자들은 몇 가지 한계를 인정한다." },
      ],
      synonyms: ["weakness", "drawback", "constraint"], antonyms: ["strength"], collocations: ["a limitation of", "acknowledge limitations"],
      mistake: "limitation of + 연구.",
      usage: "연구나 방법이 가진 제약이나 약점.",
    },
  ],
};
