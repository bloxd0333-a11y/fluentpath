import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u6";

const EXAMS =
  "Debate: Should exams be abolished?\nEvery year, millions of students around the world sit exams that can decide which school, university or job they will get. Not surprisingly, exams are one of the most controversial topics in education.\nThose who want to abolish exams argue that they measure only a narrow range of skills. A student who panics in an exam hall may know just as much as a calm classmate, yet receive a much lower mark. Critics also point out that exams encourage students to memorise facts rather than to think creatively. Isn't it time, they ask, that schools judged students on their work over a whole year? In Finland, for example, pupils do not take national exams until the end of upper secondary school, and the country's education system is widely admired.\nSupporters of exams admit that the system is not perfect. Granted, exams are stressful, and they do not show everything a student can do. Even so, they argue, exams are fairer than the alternatives. Coursework can be copied or completed with help from parents or tutors, whereas in an exam everyone answers the same questions under the same conditions. Moreover, learning to perform under pressure is a valuable skill in itself.\nPerhaps the answer lies somewhere in between. Many educators now suggest a mix of exams, projects and continuous assessment, so that no single bad day can decide a young person's future.";

const CONC = "\\b(admittedly|granted|it's true that|it is true that|i accept that|i agree that|i admit|of course|while i|i'll grant|i concede)\\b";
const CONTRA = "\\b(but|however|even so|that said|nevertheless|still)\\b";
const SOFT = "\\b(i see your point|that's a fair point|that is a fair point|fair point|i take your point|i'm not sure|i am not sure|i'm not convinced|i am not convinced|i'm afraid|i don't entirely|i don't quite|i know what you mean|i see what you mean|i'm not so sure)\\b";

export const b2Unit6: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Debate language", titleKo: "토론 어휘",
    objective: "공식 토론에서 쓰는 단어(motion, counterargument, valid, concede, rebut, point of view)를 익힙니다.",
    vocabIds: ["motion", "counterargument", "valid", "concede", "rebut", "point-of-view"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:motion"], prompt: "The ___ for today's debate is 'Homework should be banned.'",
        options: [
          { text: "motion", why: "정답. 토론의 안건." },
          { text: "dilemma", why: "딜레마는 어려운 선택입니다." },
          { text: "consent", why: "consent는 '동의'입니다. 토론에서 다루는 안건은 motion입니다." },
        ],
        answer: 0,
        feedback: fb("motion = 토론 안건.", "The motion for today's debate is …", "vote for / against the motion.", "The motion was carried.", "안건이 통과되었다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:valid"], sentence: "That's a ___ point – I hadn't thought of that.",
        answers: ["valid", "fair", "good"], traps: { invalid: "뜻이 반대입니다.", value: "형용사가 필요합니다." },
        feedback: fb("a valid point = 타당한 지적.", "That's a valid point.", "valid ticket = 유효한 표.", "Your passport is no longer valid.", "여권이 더 이상 유효하지 않다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:concede"], sentence: "After a long argument, he finally ___ that she was right.",
        answers: ["conceded", "admitted", "accepted"], traps: { concede: "과거 시제가 필요합니다.", rebutted: "반박은 인정과 반대입니다." },
        feedback: fb("concede that = 인정하다.", "He finally conceded that she was right.", "명사 concession.", "They conceded defeat.", "그들은 패배를 인정했다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:point-of-view"], sentence: "In my point of view, the rule is unfair.",
        answers: ["From my point of view, the rule is unfair", "In my view, the rule is unfair", "In my opinion, the rule is unfair", "From my point of view the rule is unfair"],
        feedback: fb("from my point of view / in my view.", "From my point of view, the rule is unfair.", "in my point of view ✗.", "From a business point of view, it's risky.", "사업적 관점에서 보면 위험하다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:rebut"], prompt: "To 'rebut' an argument means to ___.",
        options: [
          { text: "agree with it completely", why: "rebut은 '반박하다'이므로 완전히 동의하는 것과 반대입니다." },
          { text: "show that it is wrong", why: "정답." },
          { text: "repeat it", why: "되풀이하는 것이 아니라 근거를 들어 틀렸음을 보이는 것이 rebut입니다." },
        ],
        answer: 1,
        feedback: fb("rebut = 반박하다.", "She rebutted every point.", "명사 rebuttal.", "He rebutted the claims.", "그는 그 주장들을 반박했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:counterargument"], ko: "좋은 에세이는 주요 반론들을 고려한다.",
        words: ["A", "good", "essay", "considers", "the", "main", "counterarguments"], answers: ["A good essay considers the main counterarguments"],
        feedback: fb("consider counterarguments.", "A good essay considers the main counterarguments.", "counter- = 반대.", "What's the main counterargument?", "주요 반론은 무엇인가요?"),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:point-of-view", "vocab:valid"], source: "당신의 관점은 이해하지만, 그게 타당한 주장인지는 잘 모르겠어요.",
        answers: ["I understand your point of view, but I'm not sure it's a valid argument", "I understand your point of view, but I'm not sure that it's a valid argument", "I understand your point of view, but I'm not sure if it's a valid argument", "I understand your point of view, but I'm not sure whether it's a valid argument", "I understand your point of view, but I'm not sure it is a valid argument", "I understand your point of view, but I'm not sure that's a valid argument", "I understand your point of view but I'm not sure it's a valid argument", "I can understand your point of view, but I'm not sure it's a valid argument", "I understand your point of view, but I don't know if it's a valid argument"],
        feedback: fb("point of view + valid argument.", "I understand your point of view, but I'm not sure it's a valid argument.", "부드러운 반대.", "That's not a valid reason.", "그건 타당한 이유가 아니에요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Concession: admittedly, granted", titleKo: "양보: admittedly, granted",
    objective: "Admittedly / Granted / It's true that …로 상대 주장의 옳은 부분을 인정하고, but / however / even so로 자신의 주장으로 돌아옵니다.",
    grammarTopicId: "concession-adverbs",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:concession-adverbs"], prompt: "___, the flat is small. However, the location is perfect.",
        options: [
          { text: "Admittedly", why: "정답. 단점을 인정한 뒤 반전." },
          { text: "Therefore", why: "Therefore는 앞말의 결과를 말합니다. 단점을 먼저 인정하고 However로 뒤집을 때는 Admittedly입니다." },
          { text: "Admitted", why: "부사 admittedly가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("Admittedly + However.", "Admittedly, the flat is small. However, the location is perfect.", "인정 → 반전.", "Admittedly, it's expensive.", "물론 비싸긴 하다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:concession-adverbs"], sentence: "It's true ___ cars are convenient, but they pollute the air.",
        answers: ["that"], traps: { what: "It's true that + 절.", which: "It's true that + 절." },
        feedback: fb("It's true that …, but …", "It's true that cars are convenient, but they pollute the air.", "인정 + 반전.", "It's true that he's young, but he's talented.", "그가 어린 건 사실이지만 재능이 있다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:concession-adverbs"], sentence: "While I agree that exams are stressful, but I don't think we should abolish them.",
        answers: ["While I agree that exams are stressful, I don't think we should abolish them", "I agree that exams are stressful, but I don't think we should abolish them", "While I agree that exams are stressful I don't think we should abolish them"],
        feedback: fb("while 절 + 주절 (but ✗).", "While I agree that exams are stressful, I don't think we should abolish them.", "but은 하나만.", "While I like him, I don't trust him.", "그를 좋아하긴 하지만 믿지는 않는다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:concession-adverbs"], prompt: "'Granted, he's experienced, but he doesn't listen.' What is the speaker's overall view of him?",
        options: [
          { text: "Positive – experience is what matters", why: "but 뒤가 화자의 주장입니다." },
          { text: "Negative – his experience doesn't make up for not listening", why: "정답." },
          { text: "The speaker has no opinion", why: "분명한 의견이 있습니다." },
        ],
        answer: 1,
        feedback: fb("양보 뒤의 but 절 = 진짜 주장.", "Granted, he's experienced, but he doesn't listen.", "주장은 반전 뒤에.", "Granted, it's cheap, but it's ugly.", "싼 건 인정하지만 못생겼다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:concession-adverbs"], instruction: "Rewrite starting with 'While I accept that'.", source: "The plan is risky. I still think it's worth trying.",
        answers: ["While I accept that the plan is risky, I still think it's worth trying", "While I accept that the plan is risky, I still think it is worth trying", "While I accept that the plan is risky I still think it's worth trying"],
        feedback: fb("While I accept that + 절, 주절.", "While I accept that the plan is risky, I still think it's worth trying.", "still로 주장 강조.", "While I accept that it's hard, it's possible.", "어렵다는 건 인정하지만 가능하다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:concession-adverbs"], ko: "영화가 너무 길다. 그렇긴 하지만 연기는 훌륭하다.",
        words: ["The", "film", "is", "too", "long.", "That", "said,", "the", "acting", "is", "brilliant."], answers: ["The film is too long. That said, the acting is brilliant."],
        feedback: fb("That said = 그렇긴 하지만.", "The film is too long. That said, the acting is brilliant.", "= Having said that.", "That said, I enjoyed it.", "그렇긴 하지만 즐거웠다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:concession-adverbs"], source: "물론 시험은 스트레스를 준다. 하지만 학생들이 공부하도록 동기를 준다.",
        answers: ["Admittedly, exams are stressful. However, they motivate students to study", "Admittedly, exams are stressful, but they motivate students to study", "Of course, exams are stressful. However, they motivate students to study", "Of course exams are stressful, but they motivate students to study", "Admittedly, exams are stressful. But they motivate students to study", "Granted, exams are stressful, but they motivate students to study", "It's true that exams are stressful, but they motivate students to study", "Admittedly, exams cause stress. However, they motivate students to study", "Admittedly, exams are stressful. However, they encourage students to study", "Admittedly, exams are stressful. However, they give students motivation to study"],
        feedback: fb("Admittedly + However.", "Admittedly, exams are stressful. However, they motivate students to study.", "motivate + 목적어 + to.", "It motivates me to work harder.", "그것은 나를 더 열심히 일하게 한다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: contrastive stress", titleKo: "발음: 토론 대조 강세",
    objective: "토론에서 대조되는 두 단어(COST / RISK, YOU / I)에 강세를 두고, 강조할 때는 축약을 풀어 DOES, NOT을 강하게 말합니다.",
    pronunciationId: "debate-contrastive-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:debate-contrastive-stress"], prompt: "Which words get the strongest stress? 'It's not the cost that worries me, it's the risk.'",
        options: [
          { text: "it's / me", why: "it's와 me는 문법을 맞추는 단어라 약하게 읽습니다. 대조되는 cost와 risk가 강해집니다." },
          { text: "cost / risk", why: "정답. 대조되는 두 단어." },
          { text: "that / the", why: "that과 the는 문법을 맞추는 단어라 약하게 읽습니다. 대조되는 cost와 risk가 강해집니다." },
        ],
        answer: 1,
        feedback: fb("대조 쌍에 강세.", "it's not the COST that worries me, it's the RISK", "나머지는 빠르게.", "Not TODAY – TOMORROW.", "오늘 말고 내일."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:debate-contrastive-stress"], prompt: "Someone says 'This doesn't matter.' You disagree strongly. What do you say?",
        options: [
          { text: "It does matter. (no stress)", why: "강세가 없으면 반박이 약합니다." },
          { text: "It DOES matter.", why: "정답. 강조 조동사 DOES." },
          { text: "It's matter.", why: "문법적으로 틀렸습니다." },
        ],
        answer: 1,
        feedback: fb("반박 = 조동사 강조.", "It DOES matter.", "I DID listen. / It WILL work.", "I DO understand.", "나도 정말 이해해."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:debate-contrastive-stress", "listening"],
        audio: "You might think so, but I don't.",
        answers: ["You might think so, but I don't.", "You might think so, but I don't", "You might think so but I don't", "You might think so, but I do not"],
        feedback: fb("YOU vs I 대조.", "YOU might think so ↘↗ | but I DON'T ↘", "대명사도 강형으로.", "YOU like it, but I don't.", "너는 좋아하지만 나는 아니야."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:debate-contrastive-stress", "listening"],
        audio: "I didn't say HE took the money.", options: ["Someone else may have taken it.", "He didn't take the money; he borrowed it.", "I didn't say anything."], answers: ["Someone else may have taken it."],
        feedback: fb("강세 위치 = 대조의 초점.", "I didn't say HE took the money. (다른 사람일 수도)", "강세를 옮기면 뜻이 바뀜.", "I didn't say he TOOK it. (빌렸을 수도)", "가져갔다고는 안 했어."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:debate-contrastive-stress", "speaking"],
        target: "It's not the cost that worries me, it's the risk.",
        feedback: fb("COST ↘↗ | RISK ↘.", "it's NOT the COST that worries me ↘↗ | it's the RISK ↘", "대조 항목만 크게.", "It's not the price, it's the quality.", "가격이 아니라 품질이 문제야."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:debate-contrastive-stress", "speaking"],
        target: "That's not what I said. I said we should wait, not stop.",
        feedback: fb("NOT / WAIT / STOP.", "that's NOT what i SAID ↘ | i said we should WAIT ↘↗ | not STOP ↘", "축약 풀어 강조.", "I said Tuesday, not Thursday.", "목요일이 아니라 화요일이라고 했어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
    title: "A mini debate", titleKo: "말하기: 미니 토론",
    objective: "'소셜 미디어는 득보다 실이 많다'라는 안건에 반대하는 입장에서, 부드러운 반대·양보·수사 의문문·결론 표현을 사용해 짧은 토론을 합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:concession-adverbs"],
        target: "I'd like to argue against the motion. Admittedly, social media has some problems, but it does more good than harm.",
        feedback: fb("입장 + 양보 + 주장.", "i'd LIKE to ARgue aGAINST the MOtion ↘ | adMITtedly ↗ | social MEdia has some PROBlems ↘↗ | but it does more GOOD than HARM ↘", "GOOD vs HARM 대조.", "I'd like to argue for the motion.", "저는 안건에 찬성하는 입장에서 말하겠습니다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:softening-disagreement"],
        target: "Opponent: Social media makes young people anxious and lonely.", promptKo: "I see your point, but … / I'm not convinced that … 같은 표현으로 부드럽게 반대하세요.",
        requirements: [
          { pattern: SOFT, label: "부드러운 반대 표현" },
        ],
        feedback: fb("인정 + 반대.", "I see your point, but I'm not convinced that social media is the main cause. Many young people use it to stay in touch with friends.", "You're wrong ✗.", "That's a fair point, but …", "타당한 지적이지만 …"),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:concession-adverbs"],
        target: "Opponent: But surely you agree that fake news spreads fast online?", promptKo: "Granted / Admittedly / It's true that으로 인정한 뒤 but / however로 반박하세요.",
        requirements: [
          { pattern: CONC, label: "양보 표현" },
          { pattern: CONTRA, label: "반전 표현" },
        ],
        feedback: fb("양보 + 반전.", "Granted, fake news spreads quickly. However, social media also helps people check facts and hear different voices.", "양보만 하면 입장이 사라짐.", "It's true that it's risky, but …", "위험한 건 사실이지만 …"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:rhetorical-questions"],
        target: "Host: Can you use a question to make your argument stronger?", promptKo: "Who doesn't …? / Isn't it time …? / Why should …? / Do we really want …? 같은 수사 의문문으로 주장을 강조하세요.",
        requirements: [
          { pattern: "\\b(who doesn't|who does not|who wouldn't|isn't it time|why should|what's the point|what is the point|do we really|don't we|surely)\\b", label: "수사 의문문" },
        ],
        feedback: fb("답이 정해진 질문 = 강한 주장.", "Who doesn't want to stay in touch with family abroad? Social media makes that free and easy.", "끝을 내려 말하기.", "Why should we give it up?", "왜 그걸 포기해야 하죠?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:addition-result-linkers"],
        target: "Host: Please give your closing statement.", promptKo: "In conclusion / To sum up / For these reasons / Therefore로 입장을 정리하세요.",
        requirements: [
          { pattern: "\\b(therefore|in conclusion|to sum up|overall|for these reasons|that's why|that is why|so)\\b", label: "결론 표현" },
        ],
        feedback: fb("결론 = 입장 재확인 + 핵심 근거.", "To sum up, social media has its problems, but it connects people and spreads information. For these reasons, I urge you to vote against the motion.", "새로운 근거는 넣지 않기.", "In conclusion, the benefits are greater.", "결론적으로 이점이 더 크다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Ethics", titleKo: "윤리 어휘",
    objective: "윤리적 문제를 토론할 때 쓰는 단어(ethical, moral, dilemma, justify, consent, controversial)를 익힙니다.",
    vocabIds: ["ethical", "moral", "dilemma", "justify", "consent", "controversial"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:controversial"], prompt: "People strongly disagree about animal testing. It's a ___ issue.",
        options: [
          { text: "controversial", why: "정답. 논란이 많은." },
          { text: "valid", why: "타당한은 맞지 않습니다." },
          { text: "moral", why: "논란의 정도를 말하지 않습니다." },
        ],
        answer: 0,
        feedback: fb("controversial = 논란이 많은.", "It's a controversial issue.", "명사 controversy.", "The decision was highly controversial.", "그 결정은 매우 논란이 되었다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:consent"], sentence: "You can't use someone's photo without their ___.",
        answers: ["consent", "permission"], traps: { consensus: "consensus는 합의입니다.", agree: "명사가 필요합니다." },
        feedback: fb("without consent = 동의 없이.", "You can't use someone's photo without their consent.", "give consent.", "She gave her consent.", "그녀는 동의했다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:justify"], sentence: "How can you ___ spending so much on a phone?",
        answers: ["justify", "defend", "explain"], traps: { justice: "동사가 필요합니다.", judge: "판단하다는 맞지 않습니다." },
        feedback: fb("justify + -ing.", "How can you justify spending so much?", "정당화하다.", "Nothing justifies violence.", "어떤 것도 폭력을 정당화하지 못한다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:ethical"], sentence: "I think it's not ethic to lie to customers.",
        answers: ["I think it's not ethical to lie to customers", "I don't think it's ethical to lie to customers", "I think it's unethical to lie to customers", "I think it is unethical to lie to customers", "I don't think it is ethical to lie to customers"],
        feedback: fb("형용사 = ethical (반대 unethical).", "I don't think it's ethical to lie to customers.", "ethics(명) / ethical(형).", "That's unethical.", "그건 비윤리적이야."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:moral"], prompt: "'The moral of the story' means ___.",
        options: [
          { text: "the lesson the story teaches", why: "정답." },
          { text: "the main character", why: "주인공은 main character입니다. moral은 이야기가 주는 교훈입니다." },
          { text: "the team's spirit", why: "그것은 morale입니다." },
        ],
        answer: 0,
        feedback: fb("the moral of the story = 교훈.", "The moral of the story is: be honest.", "morale = 사기.", "Team morale is low.", "팀의 사기가 낮다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:dilemma"], ko: "의사들은 종종 어려운 도덕적 딜레마에 직면한다.",
        words: ["Doctors", "often", "face", "difficult", "moral", "dilemmas"], answers: ["Doctors often face difficult moral dilemmas"],
        feedback: fb("face a dilemma.", "Doctors often face difficult moral dilemmas.", "moral dilemma.", "I'm in a real dilemma.", "정말 딜레마에 빠졌어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:ethical", "vocab:controversial"], source: "동물 실험은 논란이 많은 윤리적 문제이다.",
        answers: ["Animal testing is a controversial ethical issue", "Testing on animals is a controversial ethical issue", "Animal testing is a controversial ethical question", "Animal testing is a controversial ethical problem", "Animal experiments are a controversial ethical issue", "Animal testing is a controversial moral issue", "Animal testing is a controversial and ethical issue"],
        feedback: fb("a controversial ethical issue.", "Animal testing is a controversial ethical issue.", "형용사 두 개 순서.", "It raises ethical questions.", "그것은 윤리적 질문을 제기한다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Softening disagreement", titleKo: "반대 의견 부드럽게 말하기",
    objective: "I see your point, but … / I'm not convinced … / I don't entirely agree / Wouldn't it be better …? 같은 표현으로 관계를 지키며 반대 의견을 말합니다.",
    grammarTopicId: "softening-disagreement",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:softening-disagreement"], prompt: "Which is the most polite way to disagree with your manager?",
        options: [
          { text: "You're wrong about this.", why: "You're wrong은 상대를 바로 지적하는 말입니다. I'm afraid와 entirely로 부드럽게 만드세요." },
          { text: "I'm afraid I don't entirely agree.", why: "정답." },
          { text: "No. That's a bad idea.", why: "짧은 No와 bad idea가 공격적으로 들립니다. 상사에게는 I'm afraid로 시작하세요." },
        ],
        answer: 1,
        feedback: fb("I'm afraid + not entirely.", "I'm afraid I don't entirely agree.", "부분 동의 = 부드러운 반대.", "I'm not sure I agree.", "동의하는지 잘 모르겠어요."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:softening-disagreement"], sentence: "___ it be better to wait until next month?",
        answers: ["Wouldn't", "Would not"], traps: { "Isn't": "Wouldn't it be better to …?", "Won't": "Wouldn't가 더 부드럽습니다." },
        feedback: fb("Wouldn't it be better to …?", "Wouldn't it be better to wait?", "부정 의문문 제안.", "Wouldn't it be easier to call?", "전화하는 게 더 쉽지 않을까요?"),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:softening-disagreement"], sentence: "I am not agree with this plan.",
        answers: ["I don't agree with this plan", "I do not agree with this plan", "I'm afraid I don't agree with this plan", "I disagree with this plan", "I'm not sure I agree with this plan"],
        feedback: fb("agree는 동사 → don't agree.", "I don't agree with this plan.", "be agree ✗.", "I'm afraid I disagree.", "죄송하지만 반대예요."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:softening-disagreement"], prompt: "'I don't entirely agree with you.' The speaker ___.",
        options: [
          { text: "agrees with part of what you said", why: "정답. entirely = 완전히." },
          { text: "completely disagrees", why: "완전한 반대는 I completely disagree." },
          { text: "completely agrees", why: "not entirely는 '완전히 ~하지는 않다'는 부분 부정입니다. 전부 동의한다는 뜻이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("not entirely / not quite = 부분 동의.", "I don't entirely agree with you.", "반대를 약하게.", "I'm not quite sure about that.", "그건 잘 모르겠어요."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:softening-disagreement"], instruction: "Make it softer, starting with 'I'm not convinced'.", source: "This plan won't work.",
        answers: ["I'm not convinced this plan will work", "I'm not convinced that this plan will work", "I'm not convinced that this plan would work", "I'm not convinced this plan would work", "I am not convinced that this plan will work", "I am not convinced this plan will work"],
        feedback: fb("I'm not convinced (that) + 절.", "I'm not convinced that this plan will work.", "확신 낮추기.", "I'm not convinced it's true.", "그게 사실인지 확신이 안 서요."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:softening-disagreement"], ko: "타당한 지적이에요. 하지만 안전도 고려해야 해요.",
        words: ["That's", "a", "fair", "point.", "However,", "we", "also", "need", "to", "consider", "safety."], answers: ["That's a fair point. However, we also need to consider safety."],
        feedback: fb("That's a fair point + However.", "That's a fair point. However, we also need to consider safety.", "인정 후 반대.", "Fair point, but it's too late.", "맞는 말이지만 너무 늦었어요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:softening-disagreement"], source: "말씀하신 건 이해하지만, 너무 비싸다고 생각해요.",
        answers: ["I see your point, but I think it's too expensive", "I see your point, but I think it is too expensive", "I see what you mean, but I think it's too expensive", "I understand what you're saying, but I think it's too expensive", "I understand your point, but I think it's too expensive", "I take your point, but I think it's too expensive", "I know what you mean, but I think it's too expensive", "I see your point but I think it's too expensive", "I understand what you mean, but I think it's too expensive"],
        feedback: fb("I see your point, but …", "I see your point, but I think it's too expensive.", "인정 + 반대.", "I see what you mean, but …", "무슨 말인지 알지만 …"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: should exams be abolished?", titleKo: "읽기: 시험을 폐지해야 할까?",
    objective: "시험 폐지에 대한 찬반 토론 글을 읽고, 양보(Granted, Even so)와 수사 의문문(Isn't it time …?)이 각 측의 논리를 어떻게 강화하는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:controversial"], passage: EXAMS, question: "Why does the writer call exams 'controversial'?",
        options: [
          { text: "Because everyone agrees they are perfect", why: "모두 동의한다면 논란이 없습니다. controversial은 의견이 갈린다는 뜻입니다." },
          { text: "Because people strongly disagree about them", why: "정답." },
          { text: "Because they are very expensive", why: "비용은 나오지 않습니다. 없애자는 쪽과 지지하는 쪽이 맞서기 때문에 controversial입니다." },
        ],
        answer: 1,
        feedback: fb("controversial = 의견이 크게 갈리는.", "exams are one of the most controversial topics in education", "글 전체가 찬반 구조.", "It's a controversial subject.", "그것은 논란이 많은 주제다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: EXAMS, question: "According to critics, what is one problem with exams?",
        options: [
          { text: "They encourage memorising facts rather than creative thinking.", why: "정답." },
          { text: "They are too easy.", why: "쉽다는 비판은 없습니다. Critics also point out that 뒤의 memorise facts를 보세요." },
          { text: "They take too long to mark.", why: "채점 시간은 나오지 않습니다. 비판의 핵심은 창의적 사고보다 암기를 부추긴다는 점입니다." },
        ],
        answer: 0,
        feedback: fb("rather than = ~보다는.", "exams encourage students to memorise facts rather than to think creatively", "encourage + 목적어 + to.", "It encourages people to think.", "그것은 사람들이 생각하도록 장려한다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:rhetorical-questions"], passage: EXAMS, question: "'Isn't it time that schools judged students on their work over a whole year?' What does this question really mean?",
        options: [
          { text: "The critics are asking for information.", why: "답을 기대하는 질문이 아닙니다." },
          { text: "Schools should start judging students on a whole year's work.", why: "정답. 수사 의문문 = 강한 주장." },
          { text: "Schools already do this.", why: "변화를 촉구하는 질문입니다." },
        ],
        answer: 1,
        feedback: fb("Isn't it time + 과거시제 = 이제 ~해야 한다.", "Isn't it time that schools judged students …?", "수사 의문문.", "Isn't it time we left?", "이제 갈 때 되지 않았어?"),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:concession-adverbs"], passage: EXAMS, question: "In paragraph 3, what do supporters of exams concede?",
        options: [
          { text: "That exams are stressful and don't show everything", why: "정답: 'Granted, exams are stressful …'" },
          { text: "That exams should be abolished", why: "그들은 시험을 지지합니다." },
          { text: "That coursework is fairer", why: "지지자들은 과제가 베끼기 쉬워 덜 공정하다고 주장합니다. 인정한 내용은 Granted 뒤에 있습니다." },
        ],
        answer: 0,
        feedback: fb("Granted = 인정 → Even so = 반전.", "Granted, exams are stressful … Even so, they argue, exams are fairer …", "양보 + 반전.", "Granted, it's hard. Even so, it's worth it.", "어려운 건 인정하지만 그래도 가치가 있다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:purpose-clauses"], passage: EXAMS, question: "What solution does the last paragraph suggest?",
        options: [
          { text: "Abolishing all exams immediately", why: "당장 없애자는 것이 아니라 somewhere in between, 중간 어딘가에 답이 있다고 했습니다." },
          { text: "A mix of exams, projects and continuous assessment", why: "정답." },
          { text: "More exams every week", why: "시험을 늘리자는 말은 없습니다. a mix of exams, projects and continuous assessment가 제안입니다." },
        ],
        answer: 1,
        feedback: fb("so that = ~하도록 (목적).", "a mix of exams, projects and continuous assessment, so that no single bad day can decide …", "중간 입장.", "The answer lies somewhere in between.", "답은 그 중간 어딘가에 있다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:valid"], source: "Supporters of exams admit that the system is not perfect.",
        answers: ["시험을 지지하는 사람들은 그 제도가 완벽하지 않다는 것을 인정한다", "시험 찬성론자들은 그 제도가 완벽하지 않다는 것을 인정한다", "시험을 지지하는 사람들도 그 시스템이 완벽하지 않다는 것을 인정한다", "시험 지지자들은 제도가 완벽하지 않다고 인정한다", "시험을 찬성하는 사람들은 이 제도가 완벽하지 않다는 점을 인정한다", "시험 지지자들은 그 시스템이 완벽하지 않음을 인정한다"],
        feedback: fb("admit that = ~을 인정하다.", "Supporters of exams admit that …", "supporters = 지지자.", "He admitted that he was wrong.", "그는 자신이 틀렸다고 인정했다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a TV debate", titleKo: "듣기: TV 토론",
    objective: "동물원 폐지에 대한 연습용 가상 TV 토론을 듣고, 양보·부드러운 반대·수사 의문문·대조 강세가 실제 토론에서 어떻게 쓰이는지 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:motion"],
        audio: "Good evening and welcome to tonight's debate. The motion is: zoos should be closed.",
        answers: ["Good evening and welcome to tonight's debate. The motion is: zoos should be closed.", "Good evening and welcome to tonight's debate. The motion is zoos should be closed", "Good evening and welcome to tonight's debate. The motion is, zoos should be closed"],
        feedback: fb("The motion is … = 안건 소개.", "The motion is: zoos should be closed.", "토론 시작 표현.", "Tonight's motion is about schools.", "오늘 밤 안건은 학교에 관한 것입니다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:concession-adverbs"],
        audio: "Admittedly, some zoos have helped to save endangered species. But is that a good enough reason to keep wild animals in cages?",
        options: ["The speaker accepts that zoos have helped some species but still opposes them.", "The speaker thinks zoos are perfect.", "The speaker says zoos have never helped any species."], answers: ["The speaker accepts that zoos have helped some species but still opposes them."],
        feedback: fb("Admittedly + But + 수사 의문문.", "Admittedly, some zoos have helped … But is that a good enough reason …?", "endangered species = 멸종 위기종.", "Admittedly, it helped a little.", "물론 조금 도움이 되긴 했다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:softening-disagreement"],
        audio: "I see your point, but I'm not convinced. Without zoos, many children would never see a real elephant.",
        options: ["The second speaker politely disagrees and defends zoos.", "The second speaker completely agrees.", "The second speaker wants to close zoos."], answers: ["The second speaker politely disagrees and defends zoos."],
        feedback: fb("I see your point, but I'm not convinced.", "I see your point, but I'm not convinced.", "부드러운 반대.", "I'm not convinced it's necessary.", "그게 필요한지 확신이 안 서요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:rhetorical-questions"],
        audio: "Isn't it time we found better ways to protect wild animals?",
        answers: ["Isn't it time we found better ways to protect wild animals?", "Isn't it time we found better ways to protect wild animals", "Is it not time we found better ways to protect wild animals"],
        feedback: fb("Isn't it time + 과거시제 found.", "Isn't it time we found better ways …? ↘", "끝을 내림 = 수사 의문문.", "Isn't it time we went home?", "이제 집에 갈 때 되지 않았어?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:debate-contrastive-stress"],
        audio: "It's not the zoos that are the problem, it's the way some of them are run.",
        options: ["The speaker blames how some zoos are managed, not zoos in general.", "The speaker thinks all zoos should close.", "The speaker thinks zoos are run perfectly."], answers: ["The speaker blames how some zoos are managed, not zoos in general."],
        feedback: fb("대조 강세: ZOOS vs WAY.", "it's not the ZOOS that are the problem ↘↗ | it's the WAY some of them are RUN ↘", "be run = 운영되다.", "The hotel is badly run.", "그 호텔은 운영이 엉망이다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:concession-adverbs"],
        target: "Host: You've heard both sides. What's your view? Concede one point, then give your own argument.", promptKo: "Admittedly / Granted / It's true that으로 상대의 한 가지를 인정한 뒤, but / however로 자신의 주장을 말하세요.",
        requirements: [
          { pattern: CONC, label: "양보 표현" },
          { pattern: CONTRA, label: "반전 표현" },
        ],
        feedback: fb("인정 + 반전 + 근거.", "Admittedly, some zoos do important conservation work. However, I think most animals would be better protected in their natural habitats.", "균형 잡힌 의견.", "It's true that zoos educate children, but …", "동물원이 아이들을 교육하는 것은 사실이지만 …"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a rebuttal", titleKo: "쓰기: 반박문",
    objective: "상대의 주장 요약 → 일부 인정(양보) → 반박 근거 → 수사 의문문 → 결론 구조로, 정중하지만 분명한 반박문을 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:softening-disagreement"], prompt: "Which opening is best for a polite written rebuttal?",
        options: [
          { text: "The previous writer is completely stupid.", why: "주장이 아니라 사람을 공격하는 말입니다. 반박할 때는 상대의 좋은 점을 먼저 인정하세요." },
          { text: "While the previous writer makes some valid points, I believe the argument is flawed.", why: "정답. 인정 + 반박." },
          { text: "I agree with everything.", why: "모두 동의하면 반박문이 될 수 없습니다. While로 일부를 인정한 뒤 문제점을 말하세요." },
        ],
        answer: 1,
        feedback: fb("반박문 = 인정 + 반박 근거.", "While the writer makes some valid points, I believe the argument is flawed.", "flawed = 결함이 있는.", "Her argument is flawed.", "그녀의 주장에는 결함이 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:rhetorical-questions"], sentence: "What's the point to give children homework they can't do?",
        answers: ["What's the point of giving children homework they can't do", "What is the point of giving children homework they can't do", "What's the point of giving children homework that they can't do"],
        feedback: fb("What's the point of + -ing?", "What's the point of giving children homework they can't do?", "to ✗.", "What's the point of worrying?", "걱정해서 뭐 해?"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:concession-adverbs", "grammar:softening-disagreement", "grammar:rhetorical-questions"],
        prompt: "Read the claim: 'Homework should be banned in primary schools.' Write a rebuttal that disagrees with it (8–10 sentences).",
        promptKo: "'초등학교에서 숙제를 금지해야 한다'는 주장에 반박하는 글을 8~10문장으로 쓰세요. 양보 표현(Admittedly / Granted / It's true that) 한 번, 부드러운 반대(I'm not convinced / I see the point, but / I don't entirely agree) 한 번, 수사 의문문 한 번, 반전 표현(however / even so / but) 한 번을 넣으세요.",
        minWords: 100,
        requirements: [
          { pattern: CONC, label: "양보 표현" },
          { pattern: "\\b(i'm not convinced|i am not convinced|i see the point|i see your point|i don't entirely agree|i do not entirely agree|i'm not sure|i am not sure|i'm afraid|i would argue|i'd argue)\\b", label: "부드러운 반대" },
          { pattern: "\\?", label: "수사 의문문 (?)" },
          { pattern: CONTRA, label: "반전 표현" },
        ],
        sample: "A Response: Should Homework Be Banned?\nIn last week's article, the writer argued that homework should be banned in primary schools because it causes stress and takes time away from play. While I accept that some children are given far too much homework, I'm not convinced that banning it completely is the answer.\nAdmittedly, young children need plenty of time to rest, play and be with their families. However, a small amount of homework, such as reading for fifteen minutes, helps them build good habits. It also lets parents see what their children are learning at school. Isn't that something most parents want?\nThe real problem is not homework itself, but homework that is too long or too difficult. Instead of a ban, schools should set clear limits so that tasks are short and useful.\nFor these reasons, I would argue that primary schools should improve homework rather than abolish it.",
        feedback: fb("요약 → 인정 → 반박 → 질문 → 결론.", "While I accept that … I'm not convinced … Admittedly, … However, … Isn't that …?", "인신공격 없이.", "For these reasons, I disagree.", "이런 이유로 나는 반대한다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Rhetorical questions", titleKo: "수사 의문문",
    objective: "Who doesn't …?, Why should …?, Isn't it time we …?, What's the point of -ing? 같은 수사 의문문으로 주장을 강조하고, 끝을 내려 말합니다.",
    grammarTopicId: "rhetorical-questions",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:rhetorical-questions"], prompt: "'Who doesn't want to be happy?' What does the speaker mean?",
        options: [
          { text: "Some people don't want to be happy.", why: "답을 바라는 질문이 아니라 수사 의문문입니다. '누가 원하지 않겠는가?'는 모두 원한다는 뜻입니다." },
          { text: "Everyone wants to be happy.", why: "정답." },
          { text: "The speaker wants to know who is unhappy.", why: "답을 기대하는 질문이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("Who doesn't …? = 모두 ~한다.", "Who doesn't want to be happy? = Everyone does.", "부정 질문 → 긍정 주장.", "Who doesn't love pizza?", "피자 싫어하는 사람이 어디 있어?"),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:rhetorical-questions"], sentence: "Isn't it time we ___ (stop) using plastic bags?",
        answers: ["stopped"], traps: { stop: "Isn't it time + 주어 + 과거시제.", stopping: "과거시제가 필요합니다." },
        feedback: fb("Isn't it time + 과거시제.", "Isn't it time we stopped using plastic bags?", "= Isn't it time to stop …", "It's time we went.", "이제 갈 시간이야."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:rhetorical-questions"], sentence: "Who don't want a longer holiday?",
        answers: ["Who doesn't want a longer holiday", "Who does not want a longer holiday", "Who wouldn't want a longer holiday"],
        feedback: fb("who 주어 = 단수 → doesn't.", "Who doesn't want a longer holiday?", "Who wouldn't …? 도 가능.", "Who wouldn't want that?", "누가 그걸 원하지 않겠어?"),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:rhetorical-questions"], prompt: "How is a rhetorical question usually said?",
        options: [
          { text: "With falling intonation at the end ↘", why: "정답. 대답을 기대하지 않음." },
          { text: "With strongly rising intonation ↗", why: "진짜 질문처럼 들립니다." },
          { text: "Very quietly", why: "음량과는 관계없습니다." },
        ],
        answer: 0,
        feedback: fb("수사 의문문 = 끝을 내림.", "Why should we pay more? ↘", "올리면 진짜 질문.", "What's the point? ↘", "무슨 소용이야?"),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:rhetorical-questions"], instruction: "Turn the statement into a rhetorical question with 'What's the point of'.", source: "Buying a car is pointless if you never drive it.",
        answers: ["What's the point of buying a car if you never drive it", "What is the point of buying a car if you never drive it", "What's the point of buying a car if you never drive"],
        feedback: fb("What's the point of + -ing?", "What's the point of buying a car if you never drive it?", "무의미함 강조.", "What's the point of trying?", "해 봐야 무슨 소용이야?"),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:rhetorical-questions"], ko: "우리는 정말로 아이들이 하루 종일 실내에서 지내기를 원하나요?",
        words: ["Do", "we", "really", "want", "our", "children", "to", "spend", "all", "day", "indoors?"], answers: ["Do we really want our children to spend all day indoors?"],
        feedback: fb("Do we really want …? = 원하지 않는다.", "Do we really want our children to spend all day indoors?", "really로 강조.", "Do we really need another meeting?", "정말 회의가 또 필요해요?"),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:rhetorical-questions"], source: "왜 학생들이 무료여야 할 것에 돈을 내야 하나요?",
        answers: ["Why should students pay for something that should be free", "Why should students pay for something which should be free", "Why should students pay for something that ought to be free", "Why should students have to pay for something that should be free", "Why should students pay for what should be free", "Why should students pay for things that should be free", "Why should students pay for something that should be free of charge"],
        feedback: fb("Why should + 주어 + 원형?", "Why should students pay for something that should be free?", "= 그럴 필요 없다.", "Why should I apologise?", "내가 왜 사과해야 해?"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 6 exam", titleKo: "6단원 시험",
    objective: "B2 6단원의 토론·윤리 어휘, 양보 표현, 부드러운 반대, 수사 의문문, 대조 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:concession-adverbs"], sentence: "___, the course is expensive, but it's worth every penny.",
        answers: ["Admittedly", "Granted", "Of course", "Sure"], traps: { Therefore: "결과가 아니라 양보입니다.", Moreover: "추가가 아니라 양보입니다." },
        feedback: fb("양보 + but.", "Admittedly, the course is expensive, but it's worth every penny.", "worth every penny = 돈이 전혀 아깝지 않은.", "Granted, it's hard, but …", "어려운 건 인정하지만 …"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:softening-disagreement"], prompt: "Which sentence disagrees most POLITELY?",
        options: [
          { text: "That's rubbish.", why: "rubbish는 '헛소리'라는 무례한 말입니다. I'm not sure로 부드럽게 시작하세요." },
          { text: "I completely disagree.", why: "completely가 들어가 아주 강한 반대가 됩니다. 가장 공손한 것은 I'm not sure I'd agree입니다." },
          { text: "I'm not sure I'd agree with that.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("확신 낮추기 + would.", "I'm not sure I'd agree with that.", "부드러운 반대.", "I'm not so sure.", "글쎄요, 잘 모르겠어요."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:rhetorical-questions"], sentence: "Isn't it time we change our energy policy?",
        answers: ["Isn't it time we changed our energy policy", "Isn't it time to change our energy policy", "Is it not time we changed our energy policy"],
        feedback: fb("Isn't it time + 과거시제.", "Isn't it time we changed our energy policy?", "또는 to + 원형.", "It's high time we acted.", "이제 정말 행동할 때다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:consent"], sentence: "Doctors must get the patient's ___ before an operation.",
        answers: ["consent", "permission", "agreement"], traps: { content: "content는 내용입니다.", consensus: "consensus는 합의입니다." },
        feedback: fb("patient's consent = 환자의 동의.", "Doctors must get the patient's consent.", "informed consent.", "They signed a consent form.", "그들은 동의서에 서명했다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:dilemma"], prompt: "'You find a wallet with a lot of cash. You need money badly, but it isn't yours.' This is a ___.",
        options: [
          { text: "moral dilemma", why: "정답." },
          { text: "valid motion", why: "motion은 토론의 안건입니다. 두 가치 사이에서 고민하는 상황은 moral dilemma입니다." },
          { text: "rebuttal", why: "rebuttal은 상대 주장을 반박하는 말입니다. 양심과 필요 사이의 고민은 dilemma입니다." },
        ],
        answer: 0,
        feedback: fb("moral dilemma = 도덕적 딜레마.", "It's a moral dilemma.", "어려운 선택.", "She faced a real dilemma.", "그녀는 진짜 딜레마에 빠졌다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:concession-adverbs"], instruction: "Rewrite starting with 'Granted'.", source: "I accept that the hotel was cheap, but the rooms were dirty.",
        answers: ["Granted, the hotel was cheap, but the rooms were dirty", "Granted the hotel was cheap, but the rooms were dirty", "Granted that the hotel was cheap, the rooms were dirty", "Granted, the hotel was cheap but the rooms were dirty"],
        feedback: fb("Granted, … but …", "Granted, the hotel was cheap, but the rooms were dirty.", "인정 + 반전.", "Granted, it's old, but it works.", "낡은 건 인정하지만 잘 작동한다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:debate-contrastive-stress"],
        audio: "I didn't say we should CANCEL the trip. I said we should POSTPONE it.",
        options: ["The speaker wants to delay the trip, not cancel it.", "The speaker wants to cancel the trip.", "The speaker didn't say anything about the trip."], answers: ["The speaker wants to delay the trip, not cancel it."],
        feedback: fb("CANCEL vs POSTPONE 대조.", "I didn't say we should CANCEL ↘↗ | I said we should POSTPONE ↘", "postpone = 미루다.", "Not cancel – postpone.", "취소가 아니라 연기."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: EXAMS, question: "Why do supporters say exams are fairer than coursework?",
        options: [
          { text: "Everyone answers the same questions under the same conditions.", why: "정답." },
          { text: "Exams are shorter.", why: "시험 시간이 짧다는 말은 없습니다. whereas 뒤의 the same questions under the same conditions가 근거입니다." },
          { text: "Teachers like marking exams more.", why: "교사의 취향은 나오지 않습니다. 과제는 베낄 수 있지만 시험은 조건이 같다는 것이 근거입니다." },
        ],
        answer: 0,
        feedback: fb("whereas = 비교 (coursework vs exam).", "Coursework can be copied …, whereas in an exam everyone answers the same questions …", "under the same conditions = 같은 조건에서.", "It's fairer for everyone.", "모두에게 더 공정하다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:debate-contrastive-stress", "speaking"],
        target: "You might think it's too expensive, but I think it's worth it.",
        feedback: fb("YOU vs I, EXPENSIVE vs WORTH.", "YOU might think it's too exPENsive ↘↗ | but I think it's WORTH it ↘", "대조 강세.", "You think it's cheap, but I don't.", "너는 싸다고 생각하지만 나는 아니야."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:softening-disagreement"], source: "먼저 고객들에게 물어보는 게 낫지 않을까요?",
        answers: ["Wouldn't it be better to ask the customers first", "Wouldn't it be better to ask customers first", "Wouldn't it be better to ask the clients first", "Wouldn't it be better if we asked the customers first", "Would it not be better to ask the customers first", "Wouldn't it be better to first ask the customers", "Wouldn't it be better to ask our customers first"],
        feedback: fb("Wouldn't it be better to …?", "Wouldn't it be better to ask the customers first?", "부드러운 제안.", "Wouldn't it be cheaper to walk?", "걷는 게 더 싸지 않을까요?"),
      },
    ],
  },
];
