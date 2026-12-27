import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u2";

const RISK =
  "(연습용 가상 문서) Riverside Summer Festival: Risk Assessment Summary\nOverall assessment\nThe festival is expected to attract around 15,000 visitors over two days. While the event is, in all likelihood, going to pass without serious incident, a number of hazards have been identified, and the following measures are proposed to mitigate them.\n1. Weather. Forecasters currently put the odds of heavy rain at roughly one in five. Although this is not a foregone conclusion, the ground near the river is liable to flood after prolonged rain. Should this occur, the main stage could conceivably need to be relocated. A contingency plan is in place to move performances to the sports hall.\n2. Crowding. Past events suggest that the area around the food stalls is bound to become congested between 12 and 2 p.m. Additional stewards will be deployed during these hours.\n3. Heat. If temperatures exceed 30°C, visitors are apt to underestimate how much water they need. Free water points will be provided at four locations.\n4. Lost children. Although such incidents are rare, a child may well become separated from their family at some point during the weekend. A clearly signed meeting point will be staffed throughout.\nWorst-case scenario\nIn the worst-case scenario of a severe storm, the event would be cancelled. The probability of this is considered remote, and the claim made on social media that the festival is 'certain to be washed out' appears far-fetched. Nevertheless, organisers will review the forecast daily and should be in a position to make a final decision 48 hours before the gates open.";

export const c2u2: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Certainty vocabulary", titleKo: "확신 어휘",
      objective: "확신과 가능성의 미묘한 정도를 나타내는 어휘(undoubtedly, in all likelihood, conceivably, a remote possibility, far-fetched, a foregone conclusion)를 익힙니다.",
      vocabIds: ["undoubtedly", "in-all-likelihood", "conceivably", "remote-possibility", "far-fetched", "foregone-conclusion"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:foregone-conclusion"], prompt: "Everyone expected him to win. The result was a ___.",
          options: [
            { text: "foregone conclusion", why: "정답. 처음부터 뻔한 결과." },
            { text: "forgotten conclusion", why: "잊힌 결론이라는 뜻이 되어 맞지 않습니다." },
            { text: "foreign conclusion", why: "외국의 결론이라는 뜻이 됩니다." },
          ],
          answer: 0,
          feedback: fb("a foregone conclusion = 이미 결정된 것과 같은 결과.", "The result was a foregone conclusion.", "부정문으로도 흔함: not a foregone conclusion.", "far from a foregone conclusion", "결코 뻔한 결과가 아닌"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:in-all-likelihood"], sentence: "In all ___, the meeting will be postponed.",
          answers: ["likelihood", "probability"], traps: { likely: "in all likelihood (명사).", likeliness: "정형 표현은 in all likelihood입니다." },
          feedback: fb("in all likelihood = 십중팔구.", "In all likelihood, the meeting will be postponed.", "probably보다 격식.", "in all likelihood", "십중팔구"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:far-fetched"], prompt: "The idea that aliens built the pyramids is widely regarded as ___.",
          options: [
            { text: "far-fetched", why: "정답. 믿기 어려운, 억지스러운." },
            { text: "far-reaching", why: "far-reaching은 광범위한 영향을 미치는입니다." },
            { text: "well-founded", why: "근거가 탄탄한이라는 반대 의미입니다." },
          ],
          answer: 0,
          feedback: fb("far-fetched = 터무니없는.", "The idea is widely regarded as far-fetched.", "반대 plausible.", "a far-fetched theory", "억지스러운 이론"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:remote-possibility"], sentence: "There is a far possibility that the flight will be cancelled.",
          answers: ["There is a remote possibility that the flight will be cancelled", "There is a slight possibility that the flight will be cancelled", "There is a slim possibility that the flight will be cancelled"],
          feedback: fb("a remote/slight/slim possibility.", "There is a remote possibility that the flight will be cancelled.", "far possibility ✗.", "a remote chance", "희박한 가능성"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:conceivably"], sentence: "The project could ___ be finished by June, but it's unlikely.",
          answers: ["conceivably", "possibly", "just"], traps: { conceivable: "동사 앞에는 부사 conceivably.", conceited: "conceited는 자만하는입니다." },
          feedback: fb("could conceivably = 생각할 수 있는 범위에서는 가능.", "The project could conceivably be finished by June.", "가능성이 낮음을 함축.", "could conceivably", "어쩌면 ~할 수도"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:undoubtedly"], ko: "그녀는 의심할 여지 없이 그 세대 최고의 작가다.",
          words: ["She", "is", "undoubtedly", "the", "finest", "writer", "of", "her", "generation"], answers: ["She is undoubtedly the finest writer of her generation"],
          feedback: fb("undoubtedly = 의심할 여지 없이.", "She is undoubtedly the finest writer of her generation.", "be동사 뒤.", "undoubtedly true", "의심할 여지 없이 사실인"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:foregone-conclusion"], source: "선거 결과는 결코 뻔하지 않다.",
          answers: ["The outcome of the election is by no means a foregone conclusion", "The election result is by no means a foregone conclusion", "The outcome of the election is far from a foregone conclusion", "The result of the election is not a foregone conclusion", "The election result is far from a foregone conclusion"],
          feedback: fb("by no means / far from.", "The outcome of the election is by no means a foregone conclusion.", "강한 부정.", "by no means", "결코 ~않다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Modal nuance: could conceivably, might as well", titleKo: "미묘한 조동사 조합",
      objective: "조동사 + 부사 조합으로 가능성의 미세한 정도를 조절하고(could conceivably, might just, could well, can't possibly), might as well / may as well(달리 더 나은 선택이 없으니 ~하는 게 낫다)의 의미를 익힙니다.",
      grammarTopicId: "modal-nuance",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:modal-nuance"], prompt: "The last bus has gone. We ___ walk home.",
          options: [
            { text: "might as well", why: "정답. 다른 방법이 없으니 ~하는 게 낫다." },
            { text: "might well", why: "might well은 '~할 가능성이 꽤 있다'로 의미가 다릅니다." },
            { text: "may possibly", why: "가능성을 말할 뿐, 차선의 선택을 나타내지 않습니다." },
          ],
          answer: 0,
          feedback: fb("might as well = 차선책.", "The last bus has gone. We might as well walk home.", "might well(가능성)과 구별.", "may as well", "~하는 편이 낫다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:modal-nuance"], sentence: "Don't give up yet; we might ___ make it if we hurry.",
          answers: ["just", "still"], traps: { only: "might only는 '~만 할 수도'로 의미가 다릅니다.", well: "might well은 '가능성이 높다'라서 '아슬아슬하게'의 뉘앙스가 없습니다." },
          feedback: fb("might just = 아슬아슬하게 가능할지도.", "We might just make it if we hurry.", "작은 희망.", "might just", "어쩌면 될지도"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:modal-nuance"], sentence: "He can't possible have read the whole report in ten minutes.",
          answers: ["He can't possibly have read the whole report in ten minutes", "He cannot possibly have read the whole report in ten minutes"],
          feedback: fb("can't possibly = 도저히 ~일 리 없다.", "He can't possibly have read the whole report.", "부사 possibly.", "can't possibly", "도저히 ~일 리 없다"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:modal-nuance"], instruction: "Rewrite with 'could well' to show a fairly strong possibility.", source: "It's quite likely that prices will rise again.",
          answers: ["Prices could well rise again"],
          feedback: fb("could well = 충분히 ~할 수 있다.", "Prices could well rise again.", "may well과 유사.", "could well", "충분히 ~할 수 있다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:modal-nuance"], prompt: "Which sentence expresses the LOWEST probability?",
          options: [
            { text: "It could conceivably snow in May.", why: "정답. conceivably = 상상은 가능하지만 가능성 낮음." },
            { text: "It may well snow in May.", why: "may well은 꽤 높은 가능성입니다." },
            { text: "It's bound to snow in May.", why: "bound to는 거의 확실함입니다." },
          ],
          answer: 0,
          feedback: fb("conceivably < might < may well < bound to.", "It could conceivably snow in May.", "부사가 정도를 조절.", "conceivably", "상상컨대"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:modal-nuance"], ko: "이미 돈을 냈으니, 가서 즐기는 게 낫겠다.",
          words: ["We've", "already", "paid,", "so", "we", "may", "as", "well", "go", "and", "enjoy", "it"], answers: ["We've already paid, so we may as well go and enjoy it"],
          feedback: fb("may as well = 차선의 합리적 선택.", "We've already paid, so we may as well go and enjoy it.", "might as well과 같음.", "may as well", "~하는 게 낫겠다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:modal-nuance"], source: "그가 그 사실을 몰랐을 리가 도저히 없다.",
          answers: ["He can't possibly have been unaware of it", "He can't possibly not have known about it", "He cannot possibly have been unaware of it", "He must surely have known about it", "He can't possibly have been unaware of the fact"],
          feedback: fb("can't possibly + have been unaware.", "He can't possibly have been unaware of it.", "이중 부정 대신 unaware.", "be unaware of", "~을 모르다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: modal stress and attitude", titleKo: "발음: 조동사 강세와 태도",
      objective: "평소 약하게 발음하는 조동사에 강세를 두면 의심(It MIGHT work), 질책(You COULD have told me), 양보(I MAY be wrong, but …) 같은 태도가 생긴다는 것을 이해하고 연습합니다.",
      pronunciationId: "modal-stress-attitude",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:modal-stress-attitude"], prompt: "'You COULD have told me!' (stress on 'could'). What is the speaker doing?",
          options: [
            { text: "Complaining that the listener didn't tell them", why: "정답. could에 강세 = 질책." },
            { text: "Guessing that the listener told them", why: "추측이라면 강세가 동사에 옵니다." },
            { text: "Thanking the listener", why: "감사의 표현이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("COULD have = 질책.", "you COULD have TOLD me ↘", "하강조와 함께.", "you could have told me", "말해 줄 수도 있었잖아"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:modal-stress-attitude", "speaking"],
          target: "I may be wrong, but I think the figures are out of date.",
          feedback: fb("MAY 강세 = 양보.", "i MAY be WRONG ↗ | but i THINK the FIgures are OUT of DATE ↘", "겸손한 반대.", "I may be wrong, but", "제가 틀릴 수도 있지만"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:modal-stress-attitude", "listening"],
          audio: "Well, it MIGHT work.",
          options: ["The speaker has doubts.", "The speaker is very confident.", "The speaker refuses to try."], answers: ["The speaker has doubts."],
          feedback: fb("MIGHT 강세 + 하강-상승 = 의심.", "WELL | it MIGHT work ↘↗", "but … 이 생략된 느낌.", "it might work", "될 수도 있겠지"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:modal-stress-attitude"], prompt: "In normal speech, how is 'could' in 'I could help you' usually pronounced?",
          options: [
            { text: "Weak, /kəd/", why: "정답. 강조하지 않을 때는 약형." },
            { text: "Strong, /kʊd/, with heavy stress", why: "강형은 강조나 대조할 때만 씁니다." },
            { text: "It is not pronounced", why: "약하게라도 발음합니다." },
          ],
          answer: 0,
          feedback: fb("평소 = 약형, 태도 표현 = 강형.", "i c'd HELP you (/kəd/)", "강세가 의미를 바꿈.", "weak form", "약형"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:modal-stress-attitude", "speaking"],
          target: "You SHOULD have checked before you sent it.",
          feedback: fb("SHOULD 강세 = 강한 질책.", "you SHOULD have CHECKED | before you SENT it", "have는 약형 /əv/.", "should have checked", "확인했어야지"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:modal-stress-attitude", "listening"],
          audio: "It could well be the best decision we ever made.",
          answers: ["It could well be the best decision we ever made.", "It could well be the best decision we ever made", "It could well be the best decision we've ever made"],
          feedback: fb("could well: WELL에 강세.", "it could WELL be the BEST deCIsion we EVer MADE", "가능성 강조.", "could well be", "충분히 ~일 수 있다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Weigh possibilities", titleKo: "말하기: 가능성 따지기",
      objective: "불확실한 상황(새 사업 시작, 이직 결정)에서 여러 가능성을 정밀한 조동사와 확신 어휘로 비교하며 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:modal-nuance"],
          target: "It could well succeed, but there's a remote possibility it might fail completely.",
          feedback: fb("가능성의 정도 대조.", "it could WELL sucCEED | but there's a reMOTE possiBILity | it might FAIL comPLETEly", "두 가능성 비교.", "fail completely", "완전히 실패하다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-nuance"],
          target: "Friend: Do you think I should open a café near the university?", promptKo: "가능성을 정밀하게 따지세요 (could well / might just / is bound to / conceivably).",
          requirements: [
            { pattern: "\\b(could well|may well|might well|might just|bound to|conceivably|in all likelihood|liable to|apt to)\\b", label: "정밀한 가능성 표현" },
          ],
          feedback: fb("장단점 + 가능성 정도.", "It could well do well, because students are bound to want coffee, but rent might just be too high.", "근거 제시.", "be bound to", "~하기 마련이다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:worst-case-scenario"],
          target: "Friend: What's the worst that could happen?", promptKo: "최악의 경우와 그 가능성을 말하세요 (In the worst-case scenario … / The odds of … are …).",
          requirements: [
            { pattern: "\\b(worst-case|worst case|the odds|unlikely|remote|slim chance|probability)\\b", label: "위험·확률 표현" },
          ],
          feedback: fb("최악 시나리오 + 확률.", "In the worst-case scenario, you'd lose your savings, but the odds of that are fairly low.", "균형 잡힌 판단.", "the odds are", "가능성은"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-nuance"],
          target: "Friend: I've already signed the lease, so it's too late to change my mind.", promptKo: "might as well / may as well로 반응하세요.",
          requirements: [
            { pattern: "\\b(might as well|may as well)\\b", label: "might as well" },
          ],
          feedback: fb("차선의 선택.", "Well, in that case you might as well give it your best shot.", "give it your best shot.", "give it a go", "한번 해 보다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which response sounds balanced rather than overconfident?",
          options: [
            { text: "It may well work, although I wouldn't rule out some early problems.", why: "정답. 가능성 + 단서." },
            { text: "It will definitely work. Trust me.", why: "근거 없이 지나치게 확신합니다." },
            { text: "It's doomed. Don't bother.", why: "근거 없이 지나치게 비관적입니다." },
          ],
          answer: 0,
          feedback: fb("may well + although.", "It may well work, although I wouldn't rule out some early problems.", "rule out = 배제하다.", "rule out", "배제하다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Risk and probability", titleKo: "위험과 확률 어휘",
      objective: "위험 분석과 예측에 쓰는 어휘(odds, hazard, contingency, mitigate, probability, worst-case scenario)를 익힙니다.",
      vocabIds: ["odds", "hazard", "contingency", "mitigate", "probability", "worst-case-scenario"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:odds"], prompt: "The ___ of winning the lottery are extremely low.",
          options: [
            { text: "odds", why: "정답. 확률, 승산 (복수 취급)." },
            { text: "ends", why: "ends는 '끝'입니다. 어떤 일이 일어날 '확률'은 odds입니다." },
            { text: "oddities", why: "oddities는 '이상한 것들'입니다. 어떤 일이 일어날 '확률'은 odds입니다." },
          ],
          answer: 0,
          feedback: fb("the odds of + -ing / 명사 (복수 동사).", "The odds of winning the lottery are extremely low.", "against all odds = 모든 역경을 딛고.", "against all odds", "온갖 역경에도"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:mitigate"], sentence: "New flood barriers will help to ___ the risk to homes near the river.",
          answers: ["mitigate", "reduce", "lessen", "minimise", "minimize"], traps: { militate: "militate against는 '~에 불리하게 작용하다'로 다른 단어입니다.", migrate: "migrate는 이주하다입니다." },
          feedback: fb("mitigate = 완화하다.", "Flood barriers will help to mitigate the risk.", "militate와 혼동 주의.", "mitigate the effects", "영향을 완화하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:contingency"], prompt: "If the main speaker cancels, we have a ___ plan: her deputy will give the talk.",
          options: [
            { text: "contingency", why: "정답. 비상 대비." },
            { text: "contiguity", why: "contiguity는 '맞닿아 있음'입니다. 만약을 위한 '비상 계획'은 contingency plan입니다." },
            { text: "continuity", why: "continuity는 '연속성'입니다. 만약을 위한 '비상 계획'은 contingency plan입니다." },
          ],
          answer: 0,
          feedback: fb("contingency plan = 비상 계획.", "We have a contingency plan.", "Plan B.", "contingency fund", "비상 자금"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:hazard"], sentence: "Wet floors are a major hazard to cause accidents in the workplace.",
          answers: ["Wet floors are a major cause of accidents in the workplace", "Wet floors are a major hazard in the workplace"],
          feedback: fb("hazard = 위험 요소 (to cause ✗).", "Wet floors are a major hazard in the workplace.", "a hazard to + 대상 (a hazard to health).", "a health hazard", "건강 위해 요소"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:probability"], sentence: "There is a high ___ that interest rates will rise this year.",
          answers: ["probability", "likelihood", "chance"], traps: { probably: "probably는 부사입니다.", probable: "probable은 형용사입니다." },
          feedback: fb("a high probability that + 절.", "There is a high probability that interest rates will rise.", "in all probability.", "in all probability", "십중팔구"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:worst-case-scenario"], ko: "최악의 경우, 우리는 프로젝트를 취소해야 할 것이다.",
          words: ["In", "the", "worst-case", "scenario,", "we", "would", "have", "to", "cancel", "the", "project"], answers: ["In the worst-case scenario, we would have to cancel the project"],
          feedback: fb("in the worst-case scenario.", "In the worst-case scenario, we would have to cancel the project.", "가정 = would.", "best-case scenario", "최선의 경우"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:odds", "vocab:mitigate"], source: "성공 확률은 낮지만, 위험을 완화할 방법이 있다.",
          answers: ["The odds of success are low, but there are ways to mitigate the risk", "The odds of success are low, but there are ways of mitigating the risk", "The odds of success are slim, but there are ways to mitigate the risk", "The chances of success are low, but there are ways to mitigate the risk", "The odds of success are low, but there are ways to mitigate the risks"],
          feedback: fb("odds = 복수.", "The odds of success are low, but there are ways to mitigate the risk.", "ways to/of.", "mitigate the risk", "위험을 완화하다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "bound to, liable to, apt to", titleKo: "bound to, liable to, apt to",
      objective: "미래나 경향을 나타내는 be + 형용사 + to 구조(bound to = 확실히 ~할 것, liable to = (나쁜 일이) 일어나기 쉬운, apt to = ~하는 경향이 있는, set to = ~할 예정인)의 의미 차이를 구별합니다.",
      grammarTopicId: "bound-liable-apt",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:bound-liable-apt"], prompt: "Don't worry about the exam. With all that revision, you're ___ pass.",
          options: [
            { text: "bound to", why: "정답. 확실히 ~할 것이다." },
            { text: "liable to", why: "liable to는 주로 나쁜 일의 가능성에 씁니다." },
            { text: "apt to", why: "apt to는 일반적 경향을 말하며 특정 미래 예측에는 어색합니다." },
          ],
          answer: 0,
          feedback: fb("bound to = 확신 있는 예측.", "You're bound to pass.", "sure to와 비슷.", "be bound to", "틀림없이 ~하다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:bound-liable-apt"], sentence: "This road is ___ to flood after heavy rain, so take the other route.",
          answers: ["liable", "likely", "prone"], traps: { bound: "bound to는 확실성이고, '(나쁜 일이) 생기기 쉬운'은 liable to.", apt: "apt to는 주로 사람의 경향에 씁니다." },
          feedback: fb("liable to = (나쁜 일이) 일어나기 쉬운.", "This road is liable to flood after heavy rain.", "prone to + 명사/동사.", "liable to flood", "침수되기 쉬운"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:bound-liable-apt"], sentence: "Young drivers are apt underestimating risks.",
          answers: ["Young drivers are apt to underestimate risks", "Young drivers are apt to underestimate the risks"],
          feedback: fb("apt to + 동사원형 = ~하는 경향.", "Young drivers are apt to underestimate risks.", "tend to와 비슷.", "be apt to", "~하기 쉽다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:bound-liable-apt"], instruction: "Rewrite using 'set to'.", source: "The company is expected to announce record profits.",
          answers: ["The company is set to announce record profits"],
          feedback: fb("set to = ~할 예정인 (뉴스 문체).", "The company is set to announce record profits.", "be due to와 비슷.", "be set to", "~할 예정이다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:bound-liable-apt"], prompt: "Which sentence describes a general tendency of a person?",
          options: [
            { text: "He is apt to lose his temper when he's tired.", why: "정답. apt to = 습관적 경향." },
            { text: "He is set to lose his temper.", why: "set to는 예정된 일이라 성격 묘사에 맞지 않습니다." },
            { text: "He is due to lose his temper.", why: "due to는 예정·일정에 씁니다." },
          ],
          answer: 0,
          feedback: fb("apt to / tend to = 경향.", "He is apt to lose his temper when he's tired.", "약간 격식.", "lose one's temper", "화를 내다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:bound-liable-apt"], ko: "그렇게 많은 사람이 오면 문제가 생기기 마련이다.",
          words: ["With", "so", "many", "people", "coming,", "there", "are", "bound", "to", "be", "problems"], answers: ["With so many people coming, there are bound to be problems"],
          feedback: fb("there are bound to be = 반드시 있을 것.", "With so many people coming, there are bound to be problems.", "there + be bound to.", "there are bound to be", "~이 있기 마련이다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:bound-liable-apt"], source: "그 장비는 제대로 관리하지 않으면 고장 나기 쉽다.",
          answers: ["The equipment is liable to break down if it is not properly maintained", "The equipment is liable to break down if it isn't properly maintained", "The equipment is liable to break down unless it is properly maintained", "The equipment is prone to breaking down if it is not properly maintained", "The equipment is liable to fail if it is not properly maintained"],
          feedback: fb("liable to + 동사원형.", "The equipment is liable to break down if it is not properly maintained.", "prone to + -ing.", "break down", "고장 나다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a risk assessment", titleKo: "읽기: 위험 평가서",
      objective: "연습용 가상 축제 위험 평가서를 읽고, 각 위험의 가능성 정도를 나타내는 조동사와 확신 어휘를 정밀하게 해석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:in-all-likelihood"], passage: RISK, question: "What is the overall expectation for the festival?",
          options: [
            { text: "It will very probably pass without serious incident", why: "정답. in all likelihood." },
            { text: "Serious incidents are certain", why: "in all likelihood … without serious incident, 큰 사고 없이 끝날 가능성이 크다고 했습니다." },
            { text: "It will probably be cancelled", why: "취소 가능성은 remote라고 합니다." },
          ],
          answer: 0,
          feedback: fb("in all likelihood = 십중팔구.", "the event is, in all likelihood, going to pass without serious incident", "삽입된 확신 표현.", "without incident", "무사히"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:odds"], passage: RISK, question: "What are the odds of heavy rain, according to forecasters?",
          options: [
            { text: "About one in five", why: "정답." },
            { text: "About four in five", why: "숫자를 뒤집었습니다. one in five는 다섯 번 중 한 번 비가 온다는 뜻입니다." },
            { text: "Certain", why: "not a foregone conclusion이라고 합니다." },
          ],
          answer: 0,
          feedback: fb("one in five = 20%.", "Forecasters currently put the odds of heavy rain at roughly one in five.", "put the odds at.", "put the odds at", "확률을 ~로 보다"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:modal-nuance"], passage: RISK, question: "'The main stage could conceivably need to be relocated.' How likely is this?",
          options: [
            { text: "Possible but not likely", why: "정답. could conceivably = 낮은 가능성." },
            { text: "Almost certain", why: "conceivably는 확실성을 나타내지 않습니다." },
            { text: "Impossible", why: "가능성은 인정하고 있습니다." },
          ],
          answer: 0,
          feedback: fb("could conceivably = 상상할 수 있는 범위.", "the main stage could conceivably need to be relocated", "contingency plan으로 대비.", "relocate", "이전하다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:bound-liable-apt"], passage: RISK, question: "What does the document say about the food stall area?",
          options: [
            { text: "It is almost certain to become crowded at lunchtime", why: "정답. bound to." },
            { text: "It might possibly flood", why: "범람은 강가 지역에 관한 내용입니다." },
            { text: "It will be closed at lunchtime", why: "닫지 않습니다. bound to become congested, 붐빌 것이 거의 확실해서 안내원을 늘린다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("bound to = 거의 확실.", "the area around the food stalls is bound to become congested between 12 and 2 p.m.", "congested = 혼잡한.", "congested", "혼잡한"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:bound-liable-apt"], passage: RISK, question: "Why are free water points being provided?",
          options: [
            { text: "Visitors tend to underestimate how much water they need in hot weather", why: "정답. apt to underestimate." },
            { text: "The river water is unsafe", why: "강물은 비가 온 뒤 넘칠 위험으로만 나옵니다. apt to underestimate 뒤가 이유입니다." },
            { text: "It is required by law", why: "법 때문이라는 말은 없습니다. 더위에 물이 얼마나 필요한지 얕보기 쉬워서입니다." },
          ],
          answer: 0,
          feedback: fb("apt to = 경향.", "visitors are apt to underestimate how much water they need", "열사병 예방.", "underestimate", "과소평가하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:far-fetched"], passage: RISK, question: "How do the organisers view the social media claim that the festival is 'certain to be washed out'?",
          options: [
            { text: "As unrealistic", why: "정답. appears far-fetched." },
            { text: "As accurate", why: "far-fetched는 '터무니없는'입니다. 맞는 말로 본 것이 아닙니다." },
            { text: "As a foregone conclusion", why: "본문은 취소 가능성을 remote로 봅니다." },
          ],
          answer: 0,
          feedback: fb("far-fetched = 터무니없는.", "the claim … appears far-fetched", "appears = 완곡한 판단.", "washed out", "비로 취소된"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: expert predictions", titleKo: "듣기: 전문가 예측",
      objective: "연습용 가상 경제·기술 전문가 인터뷰를 듣고, 전문가들이 확신의 정도를 어떻게 조절하는지 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:modal-nuance"],
          audio: "(practice interview) House prices may well fall next year, though I wouldn't expect a crash.",
          options: ["A fall is fairly likely, but not a dramatic one.", "A crash is certain.", "Prices will definitely rise."], answers: ["A fall is fairly likely, but not a dramatic one."],
          feedback: fb("may well + though.", "HOUSE PRICes may WELL FALL next YEAR", "단서로 정도 조절.", "a crash", "폭락"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:bound-liable-apt"],
          audio: "Electric cars are set to become cheaper than petrol cars within a decade.",
          answers: ["Electric cars are set to become cheaper than petrol cars within a decade.", "Electric cars are set to become cheaper than petrol cars within a decade"],
          feedback: fb("set to = ~할 예정·추세.", "eLECtric CARS are SET to become CHEAPer than PETrol CARS", "뉴스 예측 문체.", "within a decade", "10년 안에"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:remote-possibility"],
          audio: "A complete ban on cars in city centres is a remote possibility at this stage.",
          options: ["A ban is very unlikely for now.", "A ban will happen soon.", "A ban has already happened."], answers: ["A ban is very unlikely for now."],
          feedback: fb("remote possibility = 희박한 가능성.", "a comPLETE BAN … is a reMOTE possiBILity", "at this stage = 현재로서는.", "at this stage", "현 단계에서"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:odds"],
          audio: "I'd put the odds at about fifty-fifty.",
          answers: ["I'd put the odds at about fifty-fifty.", "I'd put the odds at about fifty-fifty", "I would put the odds at about fifty-fifty", "I'd put the odds at about 50-50"],
          feedback: fb("fifty-fifty = 반반.", "i'd PUT the ODDS at aBOUT FIFty-FIFty", "put the odds at.", "fifty-fifty", "반반"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:modal-stress-attitude"],
          audio: "Well, it COULD happen. But I wouldn't bet on it.",
          options: ["The expert doubts it will happen.", "The expert is sure it will happen.", "The expert is going to bet money."], answers: ["The expert doubts it will happen."],
          feedback: fb("COULD 강세 + I wouldn't bet on it = 회의적.", "it COULD HAPpen | but i WOULDn't BET on it", "관용 표현.", "I wouldn't bet on it", "그럴 것 같지 않아"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:modal-nuance"],
          target: "Interviewer: Will AI replace most office jobs in the next ten years?", promptKo: "확신의 정도를 조절해 답하세요 (may well / could conceivably / I'd put the odds at …).",
          requirements: [
            { pattern: "\\b(may well|might well|could well|conceivably|in all likelihood|odds|bound to|set to|unlikely|remote)\\b", label: "정밀한 가능성 표현" },
          ],
          feedback: fb("주장 + 정도 + 단서.", "It may well change many jobs, but replacing most of them within ten years is, in my view, unlikely.", "in my view = 의견 표시.", "in my view", "제 생각에는"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a nuanced forecast", titleKo: "쓰기: 섬세한 전망",
      objective: "관심 분야(기술, 교육, 환경 등)의 향후 10년을 전망하는 글을 씁니다. 예측마다 확신의 정도를 다르게 표현하고, 최악·최선의 시나리오를 제시합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:modal-nuance"], prompt: "Which sentence is the most appropriately nuanced for a forecast?",
          options: [
            { text: "Online learning is likely to grow, although it could conceivably slow if students return to campus.", why: "정답. 주 예측 + 낮은 가능성의 대안." },
            { text: "Online learning will take over everything forever.", why: "근거 없는 과장입니다." },
            { text: "Nobody knows anything about the future.", why: "전망을 포기한 문장입니다." },
          ],
          answer: 0,
          feedback: fb("주 예측 + 단서.", "Online learning is likely to grow, although it could conceivably slow.", "although로 균형.", "be likely to", "~할 가능성이 높다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:bound-liable-apt"], instruction: "Rewrite using 'bound to'.", source: "It is almost certain that there will be resistance to the changes.",
          answers: ["There is bound to be resistance to the changes", "There are bound to be some objections to the changes"],
          feedback: fb("there is bound to be.", "There is bound to be resistance to the changes.", "확실성 강조.", "resistance to change", "변화에 대한 저항"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:modal-nuance", "grammar:bound-liable-apt", "vocab:worst-case-scenario"],
          prompt: "Write a nuanced forecast (150–190 words): 'How will [a field you know] change in the next ten years?'",
          promptKo: "관심 분야가 향후 10년간 어떻게 변할지 150~190단어로 전망하세요. 확신의 정도가 서로 다른 조동사 조합(may well / could conceivably / might just) 2가지 이상, bound to / liable to / set to 중 1개 이상, 최악 또는 최선의 시나리오(worst-case / best-case scenario), 확률 어휘(odds / probability / remote / in all likelihood)를 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(may well|might well|could well|could conceivably|might just|can't possibly|cannot possibly)\\b[\\s\\S]*\\b(may well|might well|could well|could conceivably|might just|can't possibly|cannot possibly)\\b", label: "조동사 조합 2개" },
            { pattern: "\\b(bound to|liable to|set to|apt to)\\b", label: "bound/liable/set to" },
            { pattern: "\\b(worst-case|best-case|worst case|best case) scenario\\b", label: "시나리오" },
            { pattern: "\\b(odds|probability|remote|in all likelihood|foregone conclusion)\\b", label: "확률 어휘" },
          ],
          sample: "How will language learning change in the next ten years?\nIn all likelihood, artificial intelligence will transform the way we learn languages. AI tutors are already able to hold conversations and correct mistakes, and they are set to become far more accurate and affordable. Within a decade, many learners may well practise speaking with an AI partner every day, rather than once a week with a human teacher.\nHowever, it would be a mistake to assume that teachers will disappear. Human motivation is liable to fade without real relationships, and learners are bound to value feedback from someone who understands their culture. Schools could conceivably reduce class hours, but the odds of human teachers being replaced entirely seem remote.\nIn the best-case scenario, technology will free teachers from repetitive marking, allowing them to focus on discussion, creativity and confidence. In the worst-case scenario, students might just rely on instant translation and stop learning languages altogether.\nThe outcome is far from a foregone conclusion. What seems certain is that learners who combine technology with real human contact will have the greatest advantage.",
          feedback: fb("주 예측 → 반론 → 시나리오 → 결론.", "Schools could conceivably reduce class hours, but the odds … seem remote.", "정도를 다양하게.", "far from a foregone conclusion", "결코 뻔한 결과가 아닌"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Modal perfects for speculation", titleKo: "조동사 완료형으로 과거 추측하기",
      objective: "must have / can't have를 넘어, would have(그랬을 것이다: 추정), should have(이미 ~했어야 정상), may well have(충분히 ~했을 수도), needn't have(할 필요가 없었는데 했다), could have(실현되지 않은 가능성)를 구별해 과거를 정밀하게 추측합니다.",
      grammarTopicId: "modal-perfect-speculation",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:modal-perfect-speculation"], prompt: "It's 6 p.m. and the parcel was sent by express. It ___ by now.",
          options: [
            { text: "should have arrived", why: "정답. 예상대로라면 이미 도착했어야." },
            { text: "must arrive", why: "현재 의무로, 과거 완료된 기대를 나타내지 못합니다." },
            { text: "needn't have arrived", why: "필요 없었는데 도착했다는 뜻이 되어 어색합니다." },
          ],
          answer: 0,
          feedback: fb("should have + p.p. = (예상상) 이미 ~했을 것.", "The parcel should have arrived by now.", "기대 vs 현실.", "by now", "지금쯤"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:modal-perfect-speculation"], sentence: "This photo was taken in 1985, so my mother ___ have been about twenty then.",
          answers: ["would", "must"], traps: { should: "should have는 기대나 후회에 쓰며, 나이 추정에는 would/must.", can: "can have는 이 의미로 쓰지 않습니다." },
          feedback: fb("would have been = 추정 (계산상 그랬을 것).", "My mother would have been about twenty then.", "논리적 추정.", "would have been", "~였을 것이다"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:modal-perfect-speculation"], sentence: "We needn't to have booked; the restaurant was half empty.",
          answers: ["We needn't have booked; the restaurant was half empty", "We need not have booked; the restaurant was half empty"],
          feedback: fb("needn't have + p.p. = 했지만 필요 없었다.", "We needn't have booked; the restaurant was half empty.", "didn't need to(하지 않았음)와 구별.", "needn't have", "~할 필요가 없었는데"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:modal-perfect-speculation"], instruction: "Rewrite using 'may well have'.", source: "It's quite possible that she missed the email.",
          answers: ["She may well have missed the email"],
          feedback: fb("may well have + p.p. = 충분히 ~했을 수도.", "She may well have missed the email.", "가능성 높은 과거 추측.", "may well have", "충분히 ~했을 수도"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:modal-perfect-speculation"], prompt: "'The fall could have killed him.' What happened?",
          options: [
            { text: "He survived the fall", why: "정답. could have = 실현되지 않은 가능성." },
            { text: "He died in the fall", why: "실제로 죽었다면 could have가 아닌 직설법을 씁니다." },
            { text: "He didn't fall", why: "추락은 실제로 있었습니다." },
          ],
          answer: 0,
          feedback: fb("could have + p.p. = 일어날 수 있었지만 안 일어남.", "The fall could have killed him.", "위기 모면.", "a narrow escape", "구사일생"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:modal-perfect-speculation"], ko: "그 편지는 잘못된 주소로 보내졌을 수도 있다.",
          words: ["The", "letter", "might", "have", "been", "sent", "to", "the", "wrong", "address"], answers: ["The letter might have been sent to the wrong address"],
          feedback: fb("might have been + p.p. (수동).", "The letter might have been sent to the wrong address.", "수동 완료 추측.", "the wrong address", "잘못된 주소"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:modal-perfect-speculation"], source: "우산을 가져올 필요가 없었는데 (가져왔네). 비가 한 방울도 안 왔어.",
          answers: ["I needn't have brought an umbrella. It didn't rain at all", "I needn't have brought my umbrella. It didn't rain at all", "I need not have brought an umbrella. It didn't rain at all", "I needn't have brought an umbrella. It didn't rain a drop", "I needn't have brought an umbrella; it didn't rain at all"],
          feedback: fb("needn't have = 불필요했던 행동.", "I needn't have brought an umbrella. It didn't rain at all.", "didn't need to bring은 '안 가져옴'일 수 있음.", "not at all", "전혀"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 2 exam", titleKo: "2단원 시험",
      objective: "C2 2단원의 확신·위험 어휘, 미묘한 조동사 조합, bound/liable/apt/set to, 조동사 완료형 추측, 조동사 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:bound-liable-apt"], prompt: "This old printer is ___ jam if you use thick paper.",
          options: [
            { text: "liable to", why: "정답. (나쁜 일이) 일어나기 쉬운." },
            { text: "set to", why: "set to는 예정된 일입니다." },
            { text: "due to", why: "due to는 일정이나 원인에 씁니다." },
          ],
          answer: 0,
          feedback: fb("liable to.", "This old printer is liable to jam.", "jam = 걸리다.", "liable to", "~하기 쉬운"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:modal-nuance"], sentence: "There's nothing on TV, so we ___ as well go to bed.",
          answers: ["might", "may"], traps: { must: "must as well은 쓰지 않습니다.", could: "정형 표현은 might/may as well." },
          feedback: fb("might as well.", "We might as well go to bed.", "차선책.", "might as well", "~하는 게 낫겠다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:modal-perfect-speculation"], sentence: "You needn't have came so early.",
          answers: ["You needn't have come so early", "You need not have come so early"],
          feedback: fb("have + 과거분사 come.", "You needn't have come so early.", "came ✗.", "needn't have come", "올 필요가 없었는데"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:modal-nuance"], instruction: "Rewrite with 'can't possibly'.", source: "It is impossible that she finished the marathon in two hours.",
          answers: ["She can't possibly have finished the marathon in two hours", "She cannot possibly have finished the marathon in two hours"],
          feedback: fb("can't possibly have + p.p.", "She can't possibly have finished the marathon in two hours.", "강한 불가능 추측.", "can't possibly", "도저히 ~일 리 없다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:contingency"], prompt: "Every serious project needs a ___ budget for unexpected costs.",
          options: [
            { text: "contingency", why: "정답." },
            { text: "consistency", why: "consistency는 '일관성'입니다. 예상 못한 비용을 위한 '예비비'는 contingency budget입니다." },
            { text: "constituency", why: "constituency는 '선거구'입니다. 예상 못한 비용을 위한 '예비비'는 contingency budget입니다." },
          ],
          answer: 0,
          feedback: fb("contingency budget = 예비비.", "Every project needs a contingency budget.", "비상 대비.", "contingency", "비상 대비"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: RISK, question: "When will organisers make a final decision about going ahead?",
          options: [
            { text: "48 hours before the gates open", why: "정답." },
            { text: "On the morning of the festival", why: "당일 아침이 아니라 48 hours before the gates open, 이틀 전입니다. 매일 확인하는 것은 날씨 예보입니다." },
            { text: "A week before", why: "일주일 전이 아니라 48 hours before the gates open, 이틀 전입니다." },
          ],
          answer: 0,
          feedback: fb("should be in a position to = ~할 수 있을 것이다.", "should be in a position to make a final decision 48 hours before the gates open", "should = 예상.", "be in a position to", "~할 수 있는 상황이다"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:modal-stress-attitude"],
          audio: "You MIGHT have mentioned that earlier!",
          options: ["The speaker is annoyed that it wasn't mentioned earlier.", "The speaker is guessing it was mentioned.", "The speaker is pleased."], answers: ["The speaker is annoyed that it wasn't mentioned earlier."],
          feedback: fb("MIGHT have 강세 = 질책.", "you MIGHT have MENtioned that EARlier", "could have와 같은 질책.", "might have mentioned", "말해 줄 수도 있었잖아"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:odds"], ko: "모든 역경을 딛고, 그 팀은 결승에 진출했다.",
          words: ["Against", "all", "the", "odds,", "the", "team", "reached", "the", "final"], answers: ["Against all the odds, the team reached the final"],
          feedback: fb("against all (the) odds.", "Against all the odds, the team reached the final.", "역경 극복.", "against all odds", "모든 역경을 딛고"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:modal-perfect-speculation"], prompt: "'I didn't need to buy a ticket' vs 'I needn't have bought a ticket'. In the second sentence, the speaker ___.",
          options: [
            { text: "bought a ticket, which turned out to be unnecessary", why: "정답." },
            { text: "did not buy a ticket", why: "그것은 첫 문장의 일반적 해석입니다." },
            { text: "forgot to buy a ticket", why: "잊은 것이 아니라 이미 샀습니다. needn't have + p.p.는 했지만 필요 없었던 일입니다." },
          ],
          answer: 0,
          feedback: fb("needn't have = 했지만 불필요.", "I needn't have bought a ticket (but I did).", "미묘한 차이.", "turn out", "~로 판명되다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:bound-liable-apt", "vocab:probability"], source: "새 규정은 십중팔구 반발에 부딪힐 것이다.",
          answers: ["The new regulations are bound to meet with opposition", "In all likelihood, the new regulations will meet with resistance", "In all probability, the new regulations will face opposition", "The new rules are bound to face opposition", "In all likelihood, the new regulations will face opposition"],
          feedback: fb("bound to / in all likelihood.", "In all likelihood, the new regulations will meet with resistance.", "meet with = (반응에) 부딪히다.", "meet with opposition", "반대에 부딪히다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "modal-nuance",
      level: "C2",
      title: "Modal nuance: could conceivably, might as well",
      titleKo: "미묘한 조동사 조합 (could conceivably, might just, could well, can't possibly, might as well)",
      concept:
        "C2 수준에서는 조동사 하나로 가능성을 말하는 데 그치지 않고, 부사를 결합해 확신의 정도를 세밀하게 조절합니다. could conceivably(상상할 수는 있지만 가능성 낮음), might just(아슬아슬하게 가능할지도), could well / may well(충분히 가능), can't possibly(도저히 불가능)가 대표적입니다. 또 might as well / may as well은 가능성이 아니라 '더 나은 대안이 없으니 ~하는 편이 낫다'는 차선의 선택을 나타냅니다.",
      structure: {
        formulas: [
          "could conceivably + 동사원형 (낮은 가능성)",
          "might just + 동사원형 (작은 희망)",
          "could well / may well + 동사원형 (꽤 높은 가능성)",
          "can't possibly + 동사원형 / have + p.p. (강한 불가능)",
          "might/may as well + 동사원형 (차선의 선택)",
        ],
        parts: [
          { label: "conceivably", ko: "이론상 가능 → 가능성 낮음" },
          { label: "well", ko: "조동사 뒤 well = 가능성 강화" },
          { label: "as well", ko: "might as well = 대안이 없으니" },
        ],
        wordOrder: "부사는 조동사와 본동사 사이에 둡니다: could conceivably happen, might just make it, can't possibly know. 완료형에서는 조동사 + 부사 + have + p.p.: 'He can't possibly have read it.' might well(가능성)과 might as well(차선책)은 as 하나로 의미가 완전히 달라집니다.",
      },
      explanation: [
        {
          heading: "가능성의 사다리",
          body:
            "가능성을 낮은 것부터 높은 것까지 배열하면 대략 다음과 같습니다: can't possibly(0%) < could conceivably < might just < might / may < could well / may well < is bound to(거의 100%). 'It could conceivably snow in May'는 5월에 눈이 오는 것을 상상할 수는 있지만 거의 기대하지 않는다는 뜻이고, 'Prices could well rise again'은 가격 상승을 충분히 예상한다는 뜻입니다. 이런 미세한 차이는 위험 평가, 학술 토론, 협상처럼 정확한 판단이 중요한 상황에서 신뢰를 줍니다. 반대로 모든 것을 will이나 might로만 말하면 지나치게 단정적이거나 모호하게 들립니다.",
        },
        {
          heading: "might just와 can't possibly",
          body:
            "might just는 '어쩌면, 아슬아슬하게 될지도 모른다'는 작은 희망을 나타냅니다. 'Don't give up yet; we might just make it if we hurry'는 늦을 가능성이 높지만 서두르면 시간 안에 도착할 수도 있다는 뜻입니다. 또 제안에서 'This might just be the answer'라고 하면 조심스럽지만 기대를 담은 표현이 됩니다. can't possibly는 강한 불가능을 나타내며, 과거 추측에서는 'He can't possibly have read the whole report in ten minutes'처럼 씁니다. 형용사 possible이 아니라 부사 possibly를 써야 한다는 점에 주의하세요. 'I can't possibly accept this gift'처럼 정중한 거절에도 씁니다.",
        },
        {
          heading: "might as well: 가능성이 아닌 선택",
          body:
            "might as well / may as well은 형태가 might well과 비슷하지만 의미는 전혀 다릅니다. 'The last bus has gone. We might as well walk home'은 '걸어갈 가능성이 있다'가 아니라 '다른 방법이 없으니 걸어가는 게 낫겠다'는 뜻입니다. 이 표현은 열정 없이 차선을 택하는 뉘앙스를 가지며, 'We've already paid, so we may as well go and enjoy it'처럼 이미 정해진 상황에서 합리적인 결론을 낼 때 자주 씁니다. 'You might as well talk to a wall'처럼 '~하는 것과 다를 바 없다'는 비유적 불평에도 쓰입니다. might well과 might as well을 혼동하면 문장의 의미가 완전히 바뀌므로 as의 유무를 꼭 확인하세요.",
        },
      ],
      examples: [
        { en: "It could conceivably snow in May.", ko: "5월에 눈이 올 수도 있긴 하다 (가능성 낮음).", note: "could conceivably" },
        { en: "We might just make it if we hurry.", ko: "서두르면 어쩌면 시간 안에 도착할지도 몰라.", note: "might just" },
        { en: "Prices could well rise again.", ko: "가격이 충분히 다시 오를 수 있다.", note: "could well" },
        { en: "He can't possibly have read the whole report in ten minutes.", ko: "그가 10분 만에 보고서 전체를 읽었을 리가 없다.", note: "can't possibly have" },
        { en: "The last bus has gone. We might as well walk home.", ko: "막차가 떠났어. 그냥 걸어가는 게 낫겠다.", note: "might as well" },
        { en: "We've already paid, so we may as well go and enjoy it.", ko: "이미 돈을 냈으니 가서 즐기는 게 낫겠다.", note: "may as well" },
      ],
      mistakes: [
        { wrong: "He can't possible have read it.", right: "He can't possibly have read it.", why: "부사 possibly." },
        { wrong: "The bus has gone, so we might well walk.", right: "The bus has gone, so we might as well walk.", why: "차선책은 as well." },
        { wrong: "It could conceivable snow.", right: "It could conceivably snow.", why: "부사 conceivably." },
      ],
      comparison: {
        title: "가능성 vs 차선의 선택",
        headers: ["might well (가능성)", "might as well (차선책)"],
        rows: [
          { a: "It might well rain later.", b: "It's raining, so we might as well stay in." },
          { a: "She may well be right.", b: "She's right, so we may as well agree." },
          { a: "He could well win.", b: "He's going to win, so we might as well leave." },
        ],
        summary: "부사로 가능성의 정도를 조절하고, as well 하나로 의미가 바뀌는 점에 주의하세요.",
      },
    },
    {
      id: "bound-liable-apt",
      level: "C2",
      title: "bound to, liable to, apt to",
      titleKo: "be bound/liable/apt/set to",
      concept:
        "be + 형용사 + to부정사 구조는 미래의 일이나 일반적 경향을 정밀하게 표현합니다. be bound to는 '틀림없이 ~할 것이다'(강한 확신), be liable to는 '(주로 나쁜 일이) 일어나기 쉽다', be apt to는 '(사람·사물이) ~하는 경향이 있다', be set to는 '~할 예정이다, ~할 추세다'(뉴스 문체)를 뜻합니다. 비슷한 표현으로 be sure to, be due to, be prone to가 있습니다.",
      structure: {
        formulas: [
          "be bound to + 동사원형 (확실한 예측)",
          "be liable to + 동사원형 (나쁜 일의 가능성·위험)",
          "be apt to + 동사원형 (일반적 경향, 약간 격식)",
          "be set to + 동사원형 (예정·추세, 뉴스)",
          "There is/are bound to be + 명사",
        ],
        parts: [
          { label: "bound to", ko: "거의 확실한 미래" },
          { label: "liable to", ko: "위험·부정적 가능성" },
          { label: "apt to", ko: "습관·경향 (tend to)" },
        ],
        wordOrder: "모두 to 뒤에 동사원형이 옵니다. apt to와 liable to를 '-ing'로 쓰는 것은 오류입니다('apt underestimating' ✗). prone to는 명사나 -ing도 가능합니다(prone to injury, prone to breaking down). 존재를 예측할 때는 'There are bound to be problems'처럼 there 구문을 씁니다.",
      },
      explanation: [
        {
          heading: "bound to: 확신 있는 예측",
          body:
            "'With all that revision, you're bound to pass'처럼 be bound to는 상황으로 보아 어떤 일이 거의 확실히 일어날 것이라는 예측을 나타냅니다. 좋은 일에도 나쁜 일에도 쓸 수 있으며, 'There are bound to be problems with so many people coming'처럼 there 구문과도 자주 결합합니다. 비슷한 표현인 be sure to / be certain to보다 다소 구어적이며, '당연히 그렇게 되기 마련이다'라는 뉘앙스가 강합니다. 위험 평가서에서 'The area around the food stalls is bound to become congested'라고 쓰면 혼잡을 거의 기정사실로 보고 대책을 세운다는 뜻입니다.",
        },
        {
          heading: "liable to와 apt to: 위험과 경향",
          body:
            "be liable to는 주로 바람직하지 않은 일이 일어날 가능성을 말합니다. 'This road is liable to flood after heavy rain', 'The equipment is liable to break down if it is not properly maintained.' 법률 문맥의 liable for(책임이 있는)와는 전치사가 다릅니다. be apt to는 사람이나 사물의 일반적인 경향을 나타내며 tend to와 비슷하지만 더 격식 있습니다. 'He is apt to lose his temper when he's tired', 'Young drivers are apt to underestimate risks.' liable to가 '위험'에 초점을 둔다면, apt to는 '성향'에 초점을 둡니다. 둘 다 to 뒤에 반드시 동사원형이 옵니다.",
        },
        {
          heading: "set to와 뉴스 문체",
          body:
            "be set to는 뉴스와 보도에서 매우 흔한 표현으로, 예정된 일이나 곧 일어날 것으로 보이는 일을 나타냅니다. 'The company is set to announce record profits', 'Electric cars are set to become cheaper than petrol cars within a decade.' be due to(일정상 예정된: The train is due to arrive at 6)보다 '추세상 그렇게 될 것'이라는 의미가 강하고, be expected to보다 간결합니다. 헤드라인에서는 be가 생략되어 'Prices set to rise'처럼 쓰입니다. 이 표현들을 정확히 구별하면 뉴스와 보고서를 읽을 때 기자가 얼마나 확신하고 있는지 파악할 수 있습니다.",
        },
      ],
      examples: [
        { en: "With all that revision, you're bound to pass.", ko: "그렇게 복습했으니 틀림없이 합격할 거야.", note: "bound to" },
        { en: "There are bound to be problems with so many people coming.", ko: "그렇게 많은 사람이 오면 문제가 생기기 마련이다.", note: "there + bound to" },
        { en: "This road is liable to flood after heavy rain.", ko: "이 도로는 폭우 후에 침수되기 쉽다.", note: "liable to" },
        { en: "Young drivers are apt to underestimate risks.", ko: "젊은 운전자들은 위험을 과소평가하는 경향이 있다.", note: "apt to" },
        { en: "The company is set to announce record profits.", ko: "그 회사는 사상 최대 이익을 발표할 예정이다.", note: "set to" },
        { en: "The equipment is liable to break down if it is not properly maintained.", ko: "그 장비는 제대로 관리하지 않으면 고장 나기 쉽다.", note: "liable to + risk" },
      ],
      mistakes: [
        { wrong: "Young drivers are apt underestimating risks.", right: "Young drivers are apt to underestimate risks.", why: "apt to + 동사원형." },
        { wrong: "You're liable to pass the exam easily.", right: "You're bound to pass the exam easily.", why: "liable to는 주로 나쁜 일." },
        { wrong: "There are bound to being problems.", right: "There are bound to be problems.", why: "to + be." },
      ],
      comparison: {
        title: "be + 형용사 + to 비교",
        headers: ["표현", "의미와 쓰임"],
        rows: [
          { a: "be bound to", b: "거의 확실 (좋은 일·나쁜 일 모두)" },
          { a: "be liable to", b: "나쁜 일이 일어나기 쉬움 (위험)" },
          { a: "be apt to", b: "일반적 경향, 성향 (격식)" },
          { a: "be set to", b: "예정·추세 (뉴스 문체)" },
        ],
        summary: "확실성(bound), 위험(liable), 성향(apt), 예정(set)을 구별해 예측의 성격을 정확히 전달하세요.",
      },
    },
    {
      id: "modal-perfect-speculation",
      level: "C2",
      title: "Modal perfects for speculation",
      titleKo: "조동사 완료형으로 과거 추측 (would have, should have, may well have, needn't have, could have)",
      concept:
        "must have / can't have / might have로 과거를 추측하는 기본 구조를 넘어, C2에서는 더 세밀한 조동사 완료형을 사용합니다. would have + p.p.는 계산이나 상식에 근거한 추정(그때 그녀는 스무 살쯤이었을 것), should have + p.p.는 예상대로라면 이미 일어났어야 할 일(지금쯤 도착했어야), may well have + p.p.는 충분히 그랬을 가능성, needn't have + p.p.는 했지만 불필요했던 일, could have + p.p.는 실현되지 않은 가능성을 나타냅니다.",
      structure: {
        formulas: [
          "would have + p.p. (논리적 추정: She would have been about twenty then.)",
          "should have + p.p. (기대: It should have arrived by now.)",
          "may well / could well have + p.p. (높은 가능성)",
          "needn't have + p.p. (했지만 불필요했다)",
          "could have + p.p. (일어날 수 있었지만 일어나지 않음)",
        ],
        parts: [
          { label: "would have", ko: "추정·계산 (must have보다 부드러움)" },
          { label: "should have", ko: "예상·기대, 또는 후회·질책" },
          { label: "needn't have", ko: "불필요했던 실제 행동" },
        ],
        wordOrder: "조동사 + (부사) + have + 과거분사 순서입니다: 'She may well have missed the email.' 수동은 have been + p.p.: 'The letter might have been sent to the wrong address.' needn't 뒤에 to를 넣지 않습니다('needn't to have' ✗). have 뒤에는 반드시 과거분사가 옵니다('needn't have came' ✗).",
      },
      explanation: [
        {
          heading: "would have와 should have",
          body:
            "would have + p.p.는 가정법뿐 아니라 과거에 대한 추정에도 쓰입니다. 'This photo was taken in 1985, so my mother would have been about twenty then'은 계산해 보니 그랬을 것이라는 뜻으로, must have been보다 부드럽고 자연스럽습니다. should have + p.p.는 두 가지 의미가 있습니다. 하나는 잘 알려진 후회·질책(You should have told me)이고, 다른 하나는 예상에 근거한 추측입니다. 'It's 6 p.m. The parcel should have arrived by now'는 '정상적이라면 이미 도착했을 것이다'라는 뜻이며, 아직 확인하지 못한 상태를 나타냅니다. 이 두 의미는 문맥으로 구별합니다.",
        },
        {
          heading: "needn't have와 didn't need to",
          body:
            "needn't have + p.p.는 '그 일을 실제로 했지만, 결과적으로 필요 없었다'는 뜻입니다. 'We needn't have booked; the restaurant was half empty'는 예약을 했지만 그럴 필요가 없었다는 뜻입니다. 반면 'We didn't need to book'은 보통 필요가 없어서 예약하지 않았다는 의미로 해석됩니다(문맥에 따라 했을 수도 있음). 이 미묘한 차이는 C2 시험에 자주 나옵니다. 형태에서는 needn't 뒤에 to를 쓰지 않으며, have 뒤에 반드시 과거분사가 와야 합니다. 'You needn't have came'이나 'We needn't to have booked'는 흔한 오류입니다.",
        },
        {
          heading: "could have와 may well have",
          body:
            "could have + p.p.는 과거에 가능했지만 실제로는 일어나지 않은 일을 말합니다. 'The fall could have killed him'은 그가 살아남았다는 뜻을 함축하며, 위기를 모면했음을 강조합니다. 또 'You could have told me!'처럼 강세를 두면 질책이 됩니다. may well have / could well have + p.p.는 과거에 그랬을 가능성이 꽤 높다는 추측입니다. 'She may well have missed the email'은 '그녀가 메일을 놓쳤을 가능성이 충분하다'는 뜻으로, might have보다 확신이 높고 must have보다는 낮습니다. 이처럼 조동사 완료형을 정확히 구별하면 과거 사건에 대한 판단을 매우 정밀하게 전달할 수 있습니다.",
        },
      ],
      examples: [
        { en: "My mother would have been about twenty then.", ko: "그때 어머니는 스무 살쯤이셨을 것이다.", note: "would have: 추정" },
        { en: "The parcel should have arrived by now.", ko: "소포가 지금쯤 도착했어야 한다.", note: "should have: 기대" },
        { en: "She may well have missed the email.", ko: "그녀가 메일을 놓쳤을 가능성이 충분하다.", note: "may well have" },
        { en: "We needn't have booked; the restaurant was half empty.", ko: "예약할 필요가 없었는데. 식당이 반은 비어 있었어.", note: "needn't have" },
        { en: "The fall could have killed him.", ko: "그 추락으로 그는 죽을 수도 있었다.", note: "could have: 미실현" },
        { en: "The letter might have been sent to the wrong address.", ko: "그 편지는 잘못된 주소로 보내졌을 수도 있다.", note: "passive" },
      ],
      mistakes: [
        { wrong: "We needn't to have booked.", right: "We needn't have booked.", why: "needn't 뒤에 to ✗." },
        { wrong: "You needn't have came so early.", right: "You needn't have come so early.", why: "have + 과거분사." },
        { wrong: "My mother should have been about twenty then.", right: "My mother would have been about twenty then.", why: "추정은 would have." },
      ],
      comparison: {
        title: "needn't have vs didn't need to",
        headers: ["needn't have + p.p.", "didn't need to + 동사원형"],
        rows: [
          { a: "I needn't have bought a ticket. (샀지만 불필요)", b: "I didn't need to buy a ticket. (보통 사지 않음)" },
          { a: "You needn't have come early. (일찍 왔음)", b: "You didn't need to come early. (문맥에 따라)" },
        ],
        summary: "조동사 완료형마다 추정·기대·불필요·미실현의 의미를 구별해 과거를 정밀하게 추측하세요.",
      },
    },
  ],
  pron: [
    {
      id: "modal-stress-attitude",
      level: "C2",
      title: "Modal stress and attitude",
      titleKo: "조동사 강세와 태도 (의심, 질책, 양보)",
      sounds: [
        { symbol: "/kəd/ → /kʊd/", label: "could 약형 → 강형 (질책·대조)" },
        { symbol: "/maɪt/ stressed", label: "MIGHT 강세 = 의심, 단서" },
        { symbol: "/meɪ/ stressed", label: "MAY 강세 = 양보 (I MAY be wrong, but …)" },
        { symbol: "/ʃʊd/ stressed", label: "SHOULD have = 강한 질책" },
      ],
      mouth:
        "조동사 약형은 모음을 /ə/로 줄여 빠르게 지나갑니다(could /kəd/, should /ʃəd/). 강조할 때는 원래 모음(/ʊ/, /aɪ/, /eɪ/)을 분명히 내고 길게 발음합니다. have는 강조된 조동사 뒤에서도 약형 /əv/를 유지합니다: 'you COULD've told me'.",
      voicing:
        "강세를 받은 조동사에서 음높이를 크게 올렸다 내리면 감정(짜증, 의심)이 실립니다. 의심을 나타낼 때는 하강-상승조(fall-rise)를 써서 '하지만…'이라는 여운을 남기고, 질책은 높은 곳에서 뚝 떨어지는 하강조로 말합니다.",
      koreanDifficulty:
        "한국어에는 영어 조동사와 같은 약형-강형 구분이 없어, 한국인 학습자는 조동사를 항상 같은 세기로 발음하는 경향이 있습니다. 그러면 'You could have told me'가 질책인지 단순한 가능성인지 구별되지 않습니다. 또 질책이나 의심의 뉘앙스를 듣고도 알아채지 못하는 경우가 많으니, 듣기에서도 조동사 강세에 주의를 기울이세요.",
      stress:
        "평소에는 본동사에 강세가 옵니다: 'It might WORK.'(가능성) 조동사에 강세를 옮기면 태도가 생깁니다: 'It MIGHT work.'(의심) / 'You COULD have told me.'(질책) / 'I MAY be wrong, but …'(양보). could well에서는 WELL에 강세가 옵니다: 'It could WELL be the answer.'",
      linking:
        "조동사 + have는 축약되어 이어집니다: could've /ˈkʊdəv/, should've /ˈʃʊdəv/, might've /ˈmaɪtəv/. 이 축약형을 'could of'로 잘못 쓰지 않도록 주의하세요.",
      intonation:
        "의심: 'Well, it MIGHT work ↘↗.' 질책: 'You SHOULD have checked ↘.' 양보 후 주장: 'I MAY be wrong ↗, but I think the figures are out of date ↘.'",
      examples: [
        { word: "could (weak)", ipa: "/kəd/", ko: "~할 수 있었다 (약형)" },
        { word: "could (strong)", ipa: "/kʊd/", ko: "~할 수 있었다 (강형)" },
        { word: "should (weak)", ipa: "/ʃəd/", ko: "~해야 한다 (약형)" },
        { word: "should (strong)", ipa: "/ʃʊd/", ko: "~해야 한다 (강형)" },
        { word: "might", ipa: "/maɪt/", ko: "~일지도 모른다" },
        { word: "may", ipa: "/meɪ/", ko: "~일 수도 있다" },
        { word: "could've", ipa: "/ˈkʊdəv/", ko: "~할 수 있었을 텐데" },
        { word: "should've", ipa: "/ˈʃʊdəv/", ko: "~했어야 했는데" },
        { word: "needn't have", ipa: "/ˈniːdnt əv/", ko: "~할 필요가 없었는데" },
        { word: "conceivably", ipa: "/kənˈsiːvəbli/", ko: "상상컨대" },
        { word: "contingency", ipa: "/kənˈtɪndʒənsi/", ko: "비상 대비" },
      ],
    },
  ],
  vocab: [
    {
      id: "undoubtedly", word: "undoubtedly", ko: "의심할 여지 없이", ipa: "/ʌnˈdaʊtɪdli/", pos: "adverb", level: "C2",
      examples: [
        { en: "She is undoubtedly the finest writer of her generation.", ko: "그녀는 의심할 여지 없이 그 세대 최고의 작가다." },
        { en: "The new rules will undoubtedly cause confusion.", ko: "새 규정은 틀림없이 혼란을 일으킬 것이다." },
      ],
      synonyms: ["certainly", "without doubt", "unquestionably"], antonyms: ["doubtfully"], collocations: ["undoubtedly true", "undoubtedly the best"],
      mistake: "철자: undoubtedly (b 묵음).",
      usage: "강한 확신을 나타낼 때.",
    },
    {
      id: "in-all-likelihood", word: "in all likelihood", ko: "십중팔구, 아마도", ipa: "/ɪn ɔːl ˈlaɪklihʊd/", pos: "phrase", level: "C2",
      examples: [
        { en: "In all likelihood, the meeting will be postponed.", ko: "십중팔구 회의는 연기될 것이다." },
        { en: "The event is, in all likelihood, going to pass without incident.", ko: "그 행사는 아마 무사히 지나갈 것이다." },
      ],
      synonyms: ["very probably", "in all probability"], antonyms: [], collocations: ["in all likelihood"],
      mistake: "in all likely ✗.",
      usage: "높은 가능성을 격식 있게 표현.",
      register: "formal",
    },
    {
      id: "conceivably", word: "conceivably", ko: "상상컨대, 어쩌면 (가능성 낮음)", ipa: "/kənˈsiːvəbli/", pos: "adverb", level: "C2",
      examples: [
        { en: "The project could conceivably be finished by June.", ko: "그 프로젝트는 어쩌면 6월까지 끝날 수도 있다." },
        { en: "It could conceivably snow in May.", ko: "5월에 눈이 올 수도 있긴 하다." },
      ],
      synonyms: ["possibly", "feasibly"], antonyms: ["inconceivably"], collocations: ["could conceivably", "might conceivably"],
      mistake: "형용사 conceivable과 구별.",
      usage: "이론상 가능하지만 가능성이 낮음을 나타낼 때.",
    },
    {
      id: "remote-possibility", word: "remote possibility", ko: "희박한 가능성", ipa: "/rɪˌməʊt ˌpɒsəˈbɪləti/", pos: "noun", level: "C2",
      examples: [
        { en: "There is a remote possibility that the flight will be cancelled.", ko: "비행기가 취소될 가능성이 희박하게 있다." },
        { en: "A complete ban is a remote possibility at this stage.", ko: "전면 금지는 현 단계에서 가능성이 희박하다." },
      ],
      synonyms: ["slim chance", "slight possibility"], antonyms: ["strong possibility", "distinct possibility"], collocations: ["a remote possibility", "a remote chance"],
      mistake: "far possibility ✗.",
      usage: "가능성이 매우 낮을 때.",
    },
    {
      id: "far-fetched", word: "far-fetched", ko: "억지스러운, 믿기 어려운", ipa: "/ˌfɑː ˈfetʃt/", pos: "adjective", level: "C2",
      examples: [
        { en: "The idea that aliens built the pyramids is widely regarded as far-fetched.", ko: "외계인이 피라미드를 지었다는 생각은 터무니없다고 여겨진다." },
        { en: "Her excuse sounded rather far-fetched.", ko: "그녀의 변명은 좀 억지스럽게 들렸다." },
      ],
      synonyms: ["implausible", "unlikely", "improbable"], antonyms: ["plausible", "realistic"], collocations: ["a far-fetched idea", "sound far-fetched"],
      mistake: "far-reaching(광범위한)과 구별.",
      usage: "믿기 어렵고 비현실적인.",
    },
    {
      id: "foregone-conclusion", word: "foregone conclusion", ko: "뻔한 결과, 기정사실", ipa: "/ˌfɔːɡɒn kənˈkluːʒn/", pos: "noun", level: "C2",
      examples: [
        { en: "Everyone expected him to win; the result was a foregone conclusion.", ko: "모두 그가 이길 것으로 예상했다. 결과는 뻔했다." },
        { en: "The outcome is by no means a foregone conclusion.", ko: "결과는 결코 정해진 것이 아니다." },
      ],
      synonyms: ["certainty", "inevitability"], antonyms: ["open question"], collocations: ["a foregone conclusion", "far from a foregone conclusion"],
      mistake: "forgone/forgotten과 혼동 주의.",
      usage: "시작하기 전부터 결과가 정해진 것과 같은 일.",
    },
    {
      id: "odds", word: "odds", ko: "확률, 승산", ipa: "/ɒdz/", pos: "noun", level: "C2",
      examples: [
        { en: "The odds of winning the lottery are extremely low.", ko: "복권에 당첨될 확률은 극히 낮다." },
        { en: "Against all the odds, the team reached the final.", ko: "모든 역경을 딛고 그 팀은 결승에 진출했다." },
      ],
      synonyms: ["chances", "probability", "likelihood"], antonyms: [], collocations: ["the odds of", "against all odds", "put the odds at"],
      mistake: "복수 취급 (the odds are).",
      usage: "어떤 일이 일어날 가능성.",
    },
    {
      id: "hazard", word: "hazard", ko: "위험 (요소)", ipa: "/ˈhæzəd/", pos: "noun", level: "C2",
      examples: [
        { en: "Wet floors are a major hazard in the workplace.", ko: "젖은 바닥은 작업장의 주요 위험 요소다." },
        { en: "Smoking is a serious health hazard.", ko: "흡연은 심각한 건강 위해 요소다." },
      ],
      synonyms: ["danger", "risk", "threat"], antonyms: ["safeguard"], collocations: ["a health hazard", "a fire hazard", "pose a hazard"],
      mistake: "형용사 hazardous.",
      usage: "피해를 일으킬 수 있는 것.",
    },
    {
      id: "contingency", word: "contingency", ko: "만일의 사태, 비상 대비", ipa: "/kənˈtɪndʒənsi/", pos: "noun", level: "C2",
      examples: [
        { en: "We have a contingency plan if the speaker cancels.", ko: "연사가 취소하면 대비한 비상 계획이 있다." },
        { en: "Every project needs a contingency budget.", ko: "모든 프로젝트에는 예비비가 필요하다." },
      ],
      synonyms: ["eventuality", "backup"], antonyms: [], collocations: ["a contingency plan", "contingency fund", "for every contingency"],
      mistake: "continuity(연속성)와 구별.",
      usage: "일어날 수 있는 예기치 않은 일과 그에 대한 대비.",
      register: "formal",
    },
    {
      id: "mitigate", word: "mitigate", ko: "완화하다, 경감하다", ipa: "/ˈmɪtɪɡeɪt/", pos: "verb", level: "C2",
      examples: [
        { en: "New flood barriers will help to mitigate the risk.", ko: "새 방벽이 홍수 위험을 완화하는 데 도움이 될 것이다." },
        { en: "Measures were taken to mitigate the effects of the drought.", ko: "가뭄의 영향을 완화하기 위한 조치가 취해졌다." },
      ],
      synonyms: ["reduce", "lessen", "alleviate"], antonyms: ["aggravate", "worsen"], collocations: ["mitigate the risk", "mitigate the effects", "mitigating circumstances"],
      mistake: "militate (against)와 혼동 주의.",
      usage: "나쁜 일의 심각성을 줄이다.",
      register: "formal",
    },
    {
      id: "probability", word: "probability", ko: "확률, 가능성", ipa: "/ˌprɒbəˈbɪləti/", pos: "noun", level: "C2",
      examples: [
        { en: "There is a high probability that interest rates will rise.", ko: "금리가 오를 확률이 높다." },
        { en: "In all probability, he will resign.", ko: "십중팔구 그는 사임할 것이다." },
      ],
      synonyms: ["likelihood", "chance"], antonyms: ["improbability"], collocations: ["a high probability", "in all probability", "the probability of"],
      mistake: "probably(부사), probable(형용사)과 구별.",
      usage: "어떤 일이 일어날 가능성의 정도.",
    },
    {
      id: "worst-case-scenario", word: "worst-case scenario", ko: "최악의 시나리오", ipa: "/ˌwɜːst keɪs səˈnɑːriəʊ/", pos: "noun", level: "C2",
      examples: [
        { en: "In the worst-case scenario, we would have to cancel the project.", ko: "최악의 경우 프로젝트를 취소해야 할 것이다." },
        { en: "Let's plan for the worst-case scenario.", ko: "최악의 시나리오에 대비해 계획하자." },
      ],
      synonyms: ["the worst outcome"], antonyms: ["best-case scenario"], collocations: ["in the worst-case scenario", "plan for the worst-case scenario"],
      mistake: "worst-case에 하이픈.",
      usage: "일어날 수 있는 가장 나쁜 상황.",
    },
  ],
};
