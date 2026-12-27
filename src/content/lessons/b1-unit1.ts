import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u1";

const LETTERS =
  "Letters to the editor: Should cars be banned from the city center?\nLetter 1 — Mina Park, office worker\nI strongly believe that cars should be banned from the city center. The air is terrible because of traffic, and my son has asthma. Although some shop owners worry about losing customers, cities like Oslo have shown that people still come by bus, bike and on foot. In fact, many shops there now earn more because the streets are pleasant to walk in.\nLetter 2 — Tom Lee, taxi driver\nI understand why people want cleaner air. However, a complete ban is not the solution. Many elderly and disabled people can't walk long distances or stand on crowded buses. Also, deliveries to shops and restaurants would become much more expensive, so prices would go up. In my opinion, the city should make public transport cheaper and charge cars a small fee to enter the center instead.\nLetter 3 — Grace Kim, student\nBoth letters make good points. As young people will live with the results for the longest, I think we should be asked too. Why not try a car-free Sunday first and see what happens?";

export const b1Unit1: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Opinion language", titleKo: "의견 표현 어휘",
    objective: "의견을 말하고 동의·반대할 때 쓰는 핵심 단어(opinion, agree, disagree, point, argue, believe)를 정확한 전치사·구조와 함께 익힙니다.",
    vocabIds: ["opinion", "agree", "disagree", "point", "argue", "believe"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:agree"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I am agree with you.", why: "agree는 동사이므로 am을 쓰지 않습니다." },
          { text: "I agree with you.", why: "정답." },
          { text: "I agree to you.", why: "사람에게 동의할 때는 agree with입니다." },
        ],
        answer: 1,
        feedback: fb("agree는 동사입니다. 사람·의견에는 with.", "I agree with you.", "한국어 '동의해'에 끌려 be동사를 넣지 마세요.", "I totally agree with Mina.", "나는 미나 말에 전적으로 동의해."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:opinion"], sentence: "In my ___, schools should teach cooking.",
        answers: ["opinion", "view"], traps: { think: "In my 뒤에는 명사가 와야 합니다.", mind: "'In my mind'는 '내 머릿속에서'라는 다른 뜻입니다." },
        feedback: fb("In my opinion, … = 내 생각에는 …", "In my opinion, …", "In my opinion, I think ✗ (중복).", "In my view, it's too expensive.", "내가 보기엔 너무 비싸."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:point"], sentence: "I see your ___, but I still think it's a bad idea.",
        answers: ["point"], traps: { opinion: "I see your point가 정해진 표현입니다.", idea: "'see your idea'는 어색합니다." },
        feedback: fb("I see your point, but … = 무슨 말인지 알지만 …", "I see your point, but …", "정중하게 반대할 때 쓰는 표현입니다.", "That's a fair point.", "일리 있는 말이야."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:argue"], sentence: "We had a big arguement about money.",
        answers: ["We had a big argument about money"],
        feedback: fb("argue의 명사는 argument (e가 빠짐).", "an argument", "철자 실수가 매우 흔한 단어입니다.", "They had an argument last night.", "그들은 어젯밤 말다툼을 했다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:disagree"], prompt: "Which is the most POLITE way to disagree?",
        options: [
          { text: "You're wrong.", why: "너무 직접적이고 무례하게 들릴 수 있습니다." },
          { text: "I'm afraid I don't quite agree.", why: "정답. I'm afraid와 not quite로 부드럽게 말합니다." },
          { text: "That's stupid.", why: "상대를 비난하는 말입니다." },
        ],
        answer: 1,
        feedback: fb("I'm afraid …, not quite, I see your point, but …로 반대를 부드럽게 합니다.", "I'm afraid I don't quite agree.", "영어 토론에서는 완충 표현이 중요합니다.", "I see what you mean, but I disagree.", "무슨 뜻인지 알지만 동의하지 않아."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:believe"], ko: "나는 교육이 무료여야 한다고 강하게 믿는다.",
        words: ["I", "strongly", "believe", "that", "education", "should", "be", "free"], answers: ["I strongly believe that education should be free", "I strongly believe education should be free"],
        feedback: fb("I strongly believe that + 절 = 강한 의견 표현.", "I strongly believe (that) …", "that은 생략할 수 있습니다.", "I believe that everyone deserves a chance.", "누구나 기회를 받을 자격이 있다고 믿는다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:agree", "vocab:point"], source: "좋은 지적이야. 네 말에 동의해.",
        answers: ["That's a good point. I agree with you", "That is a good point. I agree with you", "Good point. I agree with you", "That's a good point. I agree", "That's a fair point. I agree with you", "You make a good point. I agree with you"],
        feedback: fb("That's a good point. + I agree with you.", "That's a good point.", "point = 주장, 요점.", "Fair point. I hadn't thought of that.", "일리 있네. 그건 생각 못 했어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Giving reasons", titleKo: "이유와 결과 접속사",
    objective: "because, as, since로 이유를, so로 결과를 연결하고, because와 so를 한 문장에 함께 쓰지 않습니다.",
    grammarTopicId: "giving-reasons",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:giving-reasons"], sentence: "The tickets were sold out, ___ we watched it online.",
        answers: ["so"], traps: { because: "온라인으로 본 것은 결과이므로 so입니다.", but: "but은 대조입니다. 여기는 결과." },
        feedback: fb("이유 → , so + 결과.", "…, so we watched it online.", "so 앞에 쉼표.", "It was late, so we took a taxi.", "늦어서 택시를 탔다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:giving-reasons"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Because it was raining, so we stayed in.", why: "because와 so를 함께 쓸 수 없습니다." },
          { text: "Because it was raining, we stayed in.", why: "정답." },
          { text: "It was raining, because we stayed in.", why: "안에 있었던 것은 비가 온 이유가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("한 문장에 접속사 하나.", "Because it was raining, we stayed in.", "또는 It was raining, so we stayed in.", "Because I was tired, I went to bed early.", "피곤해서 일찍 잤다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:giving-reasons"], sentence: "I was hungry, because I made a sandwich.",
        answers: ["I was hungry, so I made a sandwich", "I was hungry so I made a sandwich", "I made a sandwich because I was hungry"],
        feedback: fb("샌드위치를 만든 것은 결과 → so.", "I was hungry, so I made a sandwich.", "방향을 확인하세요: 원인 → 결과.", "I made a sandwich because I was hungry.", "배가 고파서 샌드위치를 만들었다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:giving-reasons"], prompt: "'___ you're here, can you help me move this table?' (The reason is obvious to both people.)",
        options: [
          { text: "Since", why: "정답. 둘 다 아는 이유를 문장 앞에서 말할 때 since / as." },
          { text: "So", why: "so는 문장 앞에서 이유를 이끌지 않습니다." },
          { text: "Although", why: "although는 대조입니다." },
        ],
        answer: 0,
        feedback: fb("as / since + 알려진 이유, 결과.", "Since you're here, …", "since = ~이니까 (이 뜻일 때).", "As it's late, let's finish here.", "늦었으니까 여기서 끝내자."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:giving-reasons"], instruction: "Rewrite using 'so'.", source: "We cancelled the picnic because it was too cold.",
        answers: ["It was too cold, so we cancelled the picnic", "It was too cold so we cancelled the picnic"],
        feedback: fb("because 문장 ↔ so 문장: 순서가 뒤바뀝니다.", "It was too cold, so we cancelled the picnic.", "원인을 앞으로 가져옵니다.", "I missed the bus, so I was late.", "버스를 놓쳐서 늦었다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:giving-reasons"], ko: "십대에게는 잠이 더 필요하다. 그래서 학교가 늦게 시작해야 한다.",
        words: ["Teenagers", "need", "more", "sleep.", "That's", "why", "schools", "should", "start", "later"], answers: ["Teenagers need more sleep. That's why schools should start later"],
        feedback: fb("That's why + 결과 = 그래서 ~인 거야.", "That's why …", "의견 말하기에서 결과를 강조합니다.", "It's cheap. That's why it's popular.", "싸다. 그래서 인기가 있다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:giving-reasons"], source: "나는 공기가 깨끗해서 이 동네가 좋아.",
        answers: ["I like this neighborhood because the air is clean", "I like this area because the air is clean", "I like this neighbourhood because the air is clean", "The air is clean, so I like this neighborhood", "I like this neighborhood because the air is clean here", "I like this town because the air is clean"],
        feedback: fb("의견 + because + 이유.", "I like … because …", "한국어 '~해서'의 방향을 확인하세요.", "I like my job because my colleagues are kind.", "동료들이 친절해서 내 일이 좋아."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: stress for emphasis", titleKo: "발음: 강조 강세",
    objective: "강조하거나 대조하고 싶은 단어에 강세를 옮겨 의견의 강도와 의미를 분명하게 전달합니다.",
    pronunciationId: "emphasis-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:emphasis-stress"], prompt: "A: 'You don't care about the environment.' B: 'I ___ care!' Which word is stressed?",
        options: [
          { text: "I", why: "반박하는 핵심은 '정말 신경 쓴다'는 사실입니다." },
          { text: "DO", why: "정답. 상대의 부정을 반박할 때 do에 강세를 둡니다." },
          { text: "care", why: "care도 들리지만 반박의 핵심은 DO입니다." },
        ],
        answer: 1,
        feedback: fb("부정에 반박할 때는 조동사 do/does/did를 강하게.", "I DO care!", "평소 약한 do가 강형 /duː/가 됩니다.", "I DID call you!", "나 진짜 전화했어!"),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:emphasis-stress"], prompt: "'I didn't say SHE took it.' What does the speaker mean?",
        options: [
          { text: "Someone else took it.", why: "정답. SHE를 강조하면 '그녀가 아니라 다른 사람'이라는 뜻이 됩니다." },
          { text: "She took something else.", why: "그 뜻이라면 IT에 강세가 옵니다." },
          { text: "The speaker didn't say anything.", why: "그 뜻이라면 SAY에 강세가 옵니다." },
        ],
        answer: 0,
        feedback: fb("강세를 받은 단어가 대조의 대상입니다.", "I didn't say SHE took it. (= someone else did)", "같은 문장도 강세 위치로 뜻이 바뀝니다.", "I didn't say she TOOK it. (= she borrowed it)", "가져갔다고는 안 했어 (빌렸다는 뜻)."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:emphasis-stress", "listening"],
        audio: "I completely disagree with that idea.",
        answers: ["I completely disagree with that idea.", "I completely disagree with that idea"],
        feedback: fb("comPLETEly에 강한 강세로 반대의 강도를 보여 줍니다.", "I comPLETEly disaGREE …", "강도 부사가 의견의 세기를 정합니다.", "I totally agree.", "전적으로 동의해."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:emphasis-stress", "listening"],
        audio: "I like TEA, not coffee.", options: ["The speaker prefers tea.", "The speaker prefers coffee."], answers: ["The speaker prefers tea."],
        feedback: fb("대조되는 TEA와 COFFEE에 강세가 옵니다.", "I like TEA, not COFfee.", "not 뒤의 단어도 강하게.", "I said Monday, not Sunday.", "일요일 말고 월요일이라고 했어."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:emphasis-stress", "speaking"],
        target: "I really think it's a great idea.",
        feedback: fb("REALly와 GREAT를 크고 길게, 나머지는 가볍게.", "I REALly think it's a GREAT idea.", "모음을 길게 끄는 것이 핵심입니다.", "It's a really good point.", "정말 좋은 지적이야."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:emphasis-stress", "speaking"],
        target: "That's not always true.",
        feedback: fb("NOT과 ALways를 강조해 부분 반대를 표현합니다.", "That's NOT ALways TRUE.", "always 앞에서 살짝 멈추면 효과적입니다.", "It's not always easy.", "항상 쉬운 건 아니야."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Agree and disagree", titleKo: "말하기: 동의와 반대",
    objective: "사회 문제에 대한 질문에 의견을 말하고, 이유를 대며, 상대 의견에 정중하게 동의하거나 반대합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:point"],
        target: "I see your point, but I'm afraid I don't agree.",
        feedback: fb("인정 → 반대의 순서로 부드럽게 말합니다.", "I see your point, but …", "I'm afraid = 유감이지만.", "That's true, but on the other hand …", "그건 맞지만 다른 한편으로는 …"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:opinion"],
        target: "Should smartphones be banned in schools?", promptKo: "의견 표현(I think / In my opinion / I believe)으로 입장을 밝히고 because로 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(i think|in my opinion|i believe|i feel|personally)\\b", label: "의견 표현" },
          { pattern: "\\b(because|as|since|so)\\b", label: "이유 (because / so)" },
        ],
        feedback: fb("의견 + because + 이유가 기본 구조입니다.", "In my opinion, … because …", "In my opinion, I think ✗ (중복).", "I think phones should be banned in class because students can't focus.", "학생들이 집중을 못 하니까 수업 중에는 폰을 금지해야 한다고 생각해."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:agree"],
        target: "I think public transport should be free. Do you agree?", promptKo: "동의하거나 반대하는 표현으로 시작하고 이유를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(agree|disagree|you're right|i see your point|good point|not sure)\\b", label: "동의 / 반대 표현" },
          { pattern: "\\b(because|as|since|so|but|however)\\b", label: "이유 또는 대조" },
        ],
        feedback: fb("동의·반대 표현 + 이유.", "I agree because … / I see your point, but …", "Me too만으로 끝내지 말고 이유를 말하세요.", "I agree, because it would reduce traffic.", "교통량이 줄 테니까 동의해."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:although-however"],
        target: "Some people say tourism is bad for cities. What do you think?", promptKo: "반대 의견을 인정(Although … / … However, …)한 뒤 자신의 의견을 말하세요.",
        requirements: [
          { pattern: "\\b(although|though|however|but|while)\\b", label: "양보·대조 표현" },
        ],
        feedback: fb("양보 + 주장 구조로 공정하게 말합니다.", "Although tourism causes problems, it brings money.", "although와 but을 함께 쓰지 마세요.", "Although it can be noisy, tourism creates jobs.", "시끄러울 수 있지만 관광은 일자리를 만든다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:solution"],
        target: "What's one solution to traffic in big cities?", promptKo: "해결책 하나를 제안하고(One solution is … / We should …) 그 결과를 말하세요.",
        requirements: [
          { pattern: "\\b(solution|should|could|need to|idea)\\b", label: "제안 표현" },
          { pattern: "\\b(because|so|that way|then)\\b", label: "결과 / 이유" },
        ],
        feedback: fb("해결책 + 기대 결과로 설득합니다.", "One solution is …, so …", "a solution to + 문제.", "One solution is more bike lanes, so people can cycle safely.", "한 가지 해결책은 자전거 도로를 늘려 안전하게 자전거를 타게 하는 거야."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:giving-reasons"],
        audio: "That's a fair point, but I still think it's too expensive.",
        answers: ["That's a fair point, but I still think it's too expensive", "That's a fair point but I still think it's too expensive", "That is a fair point, but I still think it is too expensive"],
        feedback: fb("fair point = 일리 있는 지적.", "That's a fair point, but …", "still = 그래도 여전히.", "Fair enough, but I'm not sure.", "그럴 수도 있지만 잘 모르겠어."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Social issues", titleKo: "사회 문제 어휘",
    objective: "사회 문제를 토론할 때 쓰는 단어(crime, unemployment, homeless, equality, solution, issue)를 연어와 함께 익힙니다.",
    vocabIds: ["crime", "unemployment", "homeless", "equality", "solution", "issue"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:crime"], prompt: "Which verb goes with 'a crime'?",
        options: [
          { text: "do a crime", why: "crime과는 do를 쓰지 않습니다." },
          { text: "make a crime", why: "crime과는 make를 쓰지 않습니다." },
          { text: "commit a crime", why: "정답." },
        ],
        answer: 2,
        feedback: fb("범죄를 저지르다 = commit a crime.", "commit a crime", "연어(collocation)로 외우세요.", "He committed a serious crime.", "그는 중대한 범죄를 저질렀다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:unemployment"], sentence: "Youth ___ is high, so many graduates can't find work.",
        answers: ["unemployment"], traps: { unemployed: "주어 자리에는 명사 unemployment가 필요합니다.", employment: "일을 못 구하는 상황이므로 반대 뜻입니다." },
        feedback: fb("실업 = unemployment (명사), 실업 상태의 = unemployed (형용사).", "youth unemployment", "셀 수 없는 명사.", "He's been unemployed for a year.", "그는 1년째 실직 상태다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:homeless"], sentence: "I gave some food to a homeless.",
        answers: ["I gave some food to a homeless person", "I gave some food to a homeless man", "I gave some food to a homeless woman"],
        feedback: fb("homeless는 형용사이므로 뒤에 명사가 필요합니다.", "a homeless person", "the homeless = 노숙인들 (집단).", "The shelter helps homeless people.", "그 쉼터는 노숙인을 돕는다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:solution"], sentence: "We need to find a ___ to the housing problem.",
        answers: ["solution"], traps: { solve: "a 뒤에는 명사 solution이 필요합니다.", answer: "문제에 대한 '해결책'은 a solution to입니다." },
        feedback: fb("a solution to + 문제.", "find a solution to …", "동사는 solve.", "There's no easy solution.", "쉬운 해결책은 없다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:equality"], prompt: "Where is the stress in 'equality'?",
        options: [
          { text: "E-qual-i-ty", why: "형용사 EQUal과 달리 명사는 강세가 이동합니다." },
          { text: "e-QUAL-i-ty", why: "정답." },
          { text: "e-qual-I-ty", why: "셋째 음절이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("-ity로 끝나는 명사는 -ity 바로 앞 음절에 강세가 옵니다.", "eQUALity, aBIlity, uniVERsity", "EQUal → eQUALity: 강세 이동 주의.", "We believe in equality.", "우리는 평등을 믿는다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:issue"], ko: "기후 변화는 우리 시대의 가장 중요한 쟁점이다.",
        words: ["Climate", "change", "is", "the", "most", "important", "issue", "of", "our", "time"], answers: ["Climate change is the most important issue of our time"],
        feedback: fb("issue = 사회적 쟁점, 토론 주제.", "the most important issue", "of our time = 우리 시대의.", "Housing is a big issue in Seoul.", "서울에서는 주거가 큰 문제다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:crime", "vocab:unemployment"], source: "어떤 사람들은 실업이 범죄를 증가시킨다고 주장한다.",
        answers: ["Some people argue that unemployment increases crime", "Some people say that unemployment increases crime", "Some people argue unemployment increases crime", "Some people claim that unemployment increases crime", "Some people argue that unemployment causes more crime", "Some people say unemployment increases crime"],
        feedback: fb("argue that + 절 = ~라고 주장하다.", "Some people argue that …", "crime은 셀 수 없는 명사로 쓰였습니다.", "Experts argue that the rule is unfair.", "전문가들은 그 규칙이 불공평하다고 주장한다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "because vs because of", titleKo: "because와 because of",
    objective: "뒤에 절이 오면 because, 명사(구)가 오면 because of / due to를 쓰고, 두 형태를 서로 바꿔 씁니다.",
    grammarTopicId: "because-vs-because-of",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:because-vs-because-of"], sentence: "The flight was delayed because ___ the fog.",
        answers: ["of"], traps: { for: "원인을 나타낼 때는 because of입니다.", to: "because to라는 표현은 없습니다." },
        feedback: fb("명사 앞에는 because of.", "because of the fog", "뒤에 동사가 없습니다.", "We were late because of the traffic.", "교통 때문에 늦었다."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:because-vs-because-of"], prompt: "I couldn't concentrate ___ my neighbors were so loud.",
        options: [
          { text: "because of", why: "뒤에 주어(my neighbors) + 동사(were)가 있으므로 because." },
          { text: "because", why: "정답." },
          { text: "due to", why: "due to 뒤에는 명사가 옵니다." },
        ],
        answer: 1,
        feedback: fb("절 앞에는 because.", "because my neighbors were so loud", "= because of the noise.", "I left because I was bored.", "지루해서 나왔어."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:because-vs-because-of"], sentence: "The road is closed because the accident.",
        answers: ["The road is closed because of the accident", "The road is closed due to the accident"],
        feedback: fb("명사(the accident) 앞에는 because of.", "because of the accident", "격식체: due to the accident.", "The school closed because of the snow.", "눈 때문에 학교가 문을 닫았다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:because-vs-because-of"], prompt: "Which sentence is correct?",
        options: [
          { text: "Thanks to the storm, the game was cancelled.", why: "나쁜 결과에 thanks to를 쓰면 비꼬는 뜻이 됩니다." },
          { text: "Due to the storm, the game was cancelled.", why: "정답. 격식 있는 원인 표현입니다." },
          { text: "Because the storm, the game was cancelled.", why: "명사 앞에는 because of / due to." },
        ],
        answer: 1,
        feedback: fb("due to + 명사 = because of의 격식체.", "Due to the storm, …", "thanks to는 좋은 결과에.", "Thanks to you, I passed!", "네 덕분에 합격했어!"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:because-vs-because-of"], instruction: "Rewrite using 'because of'.", source: "I couldn't sleep because it was noisy.",
        answers: ["I couldn't sleep because of the noise", "I could not sleep because of the noise"],
        feedback: fb("형용사 절 → 명사구: noisy → the noise.", "because of the noise", "명사형을 알아야 바꿀 수 있습니다.", "because he was ill → because of his illness", "그가 아파서 → 그의 병 때문에"),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:because-vs-because-of"], instruction: "Rewrite using 'because'.", source: "We stayed inside because of the heavy rain.",
        answers: ["We stayed inside because it was raining heavily", "We stayed inside because it rained heavily", "We stayed inside because the rain was heavy", "We stayed inside because it was raining hard"],
        feedback: fb("명사구 → 절: the heavy rain → it was raining heavily.", "because it was raining heavily", "절에는 주어와 동사가 필요합니다.", "because of the cold → because it was cold", "추위 때문에 → 추워서"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:because-vs-because-of"], source: "높은 월세 때문에 많은 젊은이들이 부모님과 산다.",
        answers: ["Many young people live with their parents because of high rent", "Because of high rent, many young people live with their parents", "Many young people live with their parents because of the high rent", "Because of the high rent, many young people live with their parents", "Many young people live with their parents because of high rents", "Many young people live with their parents due to high rent"],
        feedback: fb("명사구(high rent) 앞에는 because of.", "because of high rent", "= because rent is high.", "Because of high prices, people buy less.", "높은 물가 때문에 사람들이 덜 산다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: letters to the editor", titleKo: "읽기: 독자 투고",
    objective: "같은 주제에 대한 세 편의 독자 투고를 읽고 각 글쓴이의 입장, 이유, 양보 표현을 비교합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:believe"], passage: LETTERS, question: "What is Mina's opinion?",
        options: [
          { text: "Cars should be banned from the city center.", why: "정답: 'I strongly believe that cars should be banned …'" },
          { text: "Cars should pay a small fee.", why: "그것은 Tom의 제안입니다." },
          { text: "Young people should decide.", why: "그것은 Grace의 의견에 가깝습니다." },
        ],
        answer: 0,
        feedback: fb("의견 글의 첫 문장이 보통 주제문입니다.", "I strongly believe that …", "strongly = 강한 입장.", "I strongly believe that we need change.", "우리에게 변화가 필요하다고 강하게 믿는다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:because-vs-because-of"], passage: LETTERS, question: "Why is Mina personally worried about air quality?",
        options: [
          { text: "She owns a shop.", why: "가게를 걱정하는 것은 shop owners입니다." },
          { text: "Her son has asthma.", why: "정답: 'my son has asthma.'" },
          { text: "She drives a taxi.", why: "택시 기사는 Tom입니다." },
        ],
        answer: 1,
        feedback: fb("because of traffic(명사구)과 개인적 이유가 이어집니다.", "The air is terrible because of traffic.", "asthma = 천식.", "He can't run because of his asthma.", "그는 천식 때문에 뛸 수 없다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:although-however"], passage: LETTERS, question: "How does Tom begin his letter?",
        options: [
          { text: "He agrees completely with Mina.", why: "완전히 동의하지는 않습니다." },
          { text: "He accepts that people want cleaner air, then disagrees with a ban.", why: "정답: 'I understand why … However, a complete ban is not the solution.'" },
          { text: "He attacks Mina personally.", why: "Tom은 I understand로 상대의 마음을 인정한 다음 However로 반대합니다. 개인을 공격하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("인정 → However → 반대: 양보 구조입니다.", "I understand … However, …", "공정하게 들리는 반대 방법입니다.", "I understand your worry. However, …", "걱정은 이해해요. 하지만 …"),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:giving-reasons"], passage: LETTERS, question: "According to Tom, why would prices go up?",
        options: [
          { text: "Because deliveries would become more expensive", why: "정답: 'deliveries … would become much more expensive, so prices would go up.'" },
          { text: "Because shops would close", why: "가게가 닫는다는 말은 없습니다. 배송비가 비싸져서 so prices would go up이라고 했습니다." },
          { text: "Because of new taxes on food", why: "식품세는 나오지 않습니다. 가격이 오르는 원인은 so 앞의 deliveries … more expensive입니다." },
        ],
        answer: 0,
        feedback: fb("원인 → , so + 결과.", "…more expensive, so prices would go up.", "so 뒤가 결과입니다.", "Costs went up, so prices went up.", "비용이 올라서 가격이 올랐다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: LETTERS, question: "What does Grace suggest?",
        options: [
          { text: "A complete ban starting tomorrow", why: "점진적인 시도를 제안합니다." },
          { text: "Trying a car-free Sunday first", why: "정답: 'Why not try a car-free Sunday first …?'" },
          { text: "Free taxis for students", why: "무료 택시는 나오지 않습니다. Why not try 뒤의 a car-free Sunday가 제안입니다." },
        ],
        answer: 1,
        feedback: fb("Why not + 동사원형? = ~해 보는 게 어때?", "Why not try …?", "부드러운 제안 표현입니다.", "Why not ask your teacher?", "선생님께 여쭤보는 게 어때?"),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:although-however"], source: "Although some shop owners worry about losing customers, people still come by bus, bike and on foot.",
        answers: ["일부 가게 주인들은 손님을 잃을까 걱정하지만 사람들은 여전히 버스, 자전거, 도보로 온다", "몇몇 가게 주인들이 손님을 잃을까 봐 걱정하지만, 사람들은 여전히 버스나 자전거를 타거나 걸어서 온다", "일부 상점 주인들은 고객을 잃는 것을 걱정하지만 사람들은 여전히 버스, 자전거, 도보로 온다", "어떤 가게 주인들은 손님이 줄까 봐 걱정하지만 사람들은 여전히 버스와 자전거, 걸어서 온다", "일부 가게 주인들이 손님을 잃을 것을 걱정하지만 사람들은 여전히 버스, 자전거 그리고 걸어서 온다"],
        feedback: fb("Although + 절 = ~이지만. 반대 의견을 인정하는 양보 구조입니다.", "Although …, people still …", "still = 여전히, 그래도.", "Although it's far, many people visit.", "멀지만 많은 사람이 방문한다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: a radio debate", titleKo: "듣기: 라디오 토론",
    objective: "주 4일 근무제에 관한 라디오 토론을 듣고 각 화자의 입장, 이유, 동의·반대 표현을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:issue"],
        audio: "Today's issue is the four-day work week. Is it a good idea?",
        answers: ["Today's issue is the four-day work week. Is it a good idea?", "Today's issue is the four-day work week. Is it a good idea", "Today's issue is the four day work week. Is it a good idea?", "Today's issue is the 4-day work week. Is it a good idea?"],
        feedback: fb("four-day work week = 주 4일 근무제.", "Today's issue is …", "토론 프로그램의 주제 소개 방식입니다.", "Our topic today is housing.", "오늘의 주제는 주거입니다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:giving-reasons"],
        audio: "I'm all for it, because rested workers make fewer mistakes.", options: ["The speaker supports the idea.", "The speaker is against the idea.", "The speaker has no opinion."], answers: ["The speaker supports the idea."],
        feedback: fb("I'm all for it = 전적으로 찬성한다.", "I'm all for it, because …", "반대는 I'm against it.", "I'm all for more holidays!", "휴가 늘리는 거 대찬성이야!"),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:although-however"],
        audio: "I see your point. However, small companies can't afford it.", options: ["The second speaker agrees completely.", "The second speaker disagrees politely.", "The second speaker changes the topic."], answers: ["The second speaker disagrees politely."],
        feedback: fb("I see your point. However, … = 인정 후 반대.", "I see your point. However, …", "can't afford = 감당할 여유가 없다.", "I can't afford a new car.", "새 차를 살 여유가 없어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:because-vs-because-of"],
        audio: "Productivity went up because of the shorter week.",
        answers: ["Productivity went up because of the shorter week", "Productivity went up because of the shorter week."],
        feedback: fb("because of + 명사구.", "because of the shorter week", "productivity = 생산성.", "Sales went up because of the ads.", "광고 덕분에 매출이 올랐다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:point"],
        audio: "That's exactly my point! Happier staff stay longer.", options: ["The speaker strongly agrees.", "The speaker is confused.", "The speaker disagrees."], answers: ["The speaker strongly agrees."],
        feedback: fb("That's exactly my point! = 바로 그게 내 말이야!", "That's exactly my point!", "exACTly에 강조 강세.", "Exactly! That's what I mean.", "맞아! 그게 내 말이야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:giving-reasons"],
        target: "Would you like a four-day work week? Why or why not?", promptKo: "찬성 또는 반대 입장을 밝히고 이유 두 가지를 because, also, so 등으로 연결하세요.",
        requirements: [
          { pattern: "\\b(yes|no|i'd|i would|i think|i believe|definitely|for it|against)\\b", label: "입장" },
          { pattern: "\\b(because|so|also|as|since)\\b", label: "이유 연결" },
        ],
        feedback: fb("입장 → 이유 1 → Also, 이유 2.", "Yes, because … Also, …", "because와 so를 한 문장에 함께 쓰지 마세요.", "Yes, because I could rest more. Also, I'd have time for hobbies.", "응, 더 쉴 수 있으니까. 그리고 취미 시간도 생길 거야."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: an opinion paragraph", titleKo: "쓰기: 의견 문단",
    objective: "사회 문제에 대한 의견 문단을 주제문, 이유 두 가지, 반대 의견 인정, 결론의 구조로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best TOPIC SENTENCE for an opinion paragraph?",
        options: [
          { text: "Many people use cars.", why: "사실일 뿐 의견이 드러나지 않습니다." },
          { text: "In my opinion, cities should spend more money on bike lanes.", why: "정답. 주제와 입장이 분명합니다." },
          { text: "I like bikes and also cars and buses.", why: "입장이 분명하지 않습니다." },
        ],
        answer: 1,
        feedback: fb("주제문 = 주제 + 분명한 입장.", "In my opinion, … should …", "첫 문장에서 입장을 밝힙니다.", "I believe that homework should be optional.", "숙제는 선택이어야 한다고 생각한다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:although-however"], sentence: "Although bikes are cheap, but they can be dangerous.",
        answers: ["Although bikes are cheap, they can be dangerous", "Bikes are cheap, but they can be dangerous"],
        feedback: fb("although와 but을 함께 쓰지 않습니다.", "Although bikes are cheap, they can be dangerous.", "둘 중 하나만.", "Although it's hard, it's worth it.", "어렵지만 그럴 가치가 있다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:giving-reasons", "grammar:although-however"],
        prompt: "Write an opinion paragraph: Should university be free? (7–9 sentences)",
        promptKo: "'대학 교육은 무료여야 하는가?'에 대한 의견 문단을 7~9문장으로 쓰세요. 의견 표현, 이유 두 가지(because / because of / so), 반대 의견 인정(Although / However), 결론(To sum up / Overall)을 넣으세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\b(in my opinion|i believe|i think|i strongly)\\b", label: "의견 표현" },
          { pattern: "\\b(because|because of|due to|so|since|as)\\b", label: "이유·결과 연결" },
          { pattern: "\\b(although|though|however|on the other hand)\\b", label: "반대 의견 인정" },
          { pattern: "\\b(to sum up|overall|in conclusion|for these reasons|that's why)\\b", label: "결론 표현" },
        ],
        sample: "In my opinion, university should be free for everyone. Firstly, education should not depend on how rich your family is. Many talented students don't go to university because of the high fees, so the country loses their skills. Secondly, free education helps the economy, as graduates usually find better jobs and pay more taxes. Although some people argue that free university would cost the government too much money, I believe it is an investment in the future. However, students should still work hard to keep their place. Overall, free university would make society fairer and stronger.",
        feedback: fb("주제문 → 이유 1, 2 → 반대 의견 인정 → 결론의 구조가 B1 의견 문단의 기본입니다.", "In my opinion … Firstly … Secondly … Although … Overall …", "because와 so, although와 but을 한 문장에 같이 쓰지 마세요.", "For these reasons, I think it's a good idea.", "이런 이유로 나는 좋은 생각이라고 본다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "although and however", titleKo: "although와 however",
    objective: "한 문장 안의 대조는 although, 두 문장 사이의 대조는 However, 로 연결하고, although와 but을 함께 쓰지 않습니다.",
    grammarTopicId: "although-however",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:although-however"], sentence: "___ it was expensive, I bought it.",
        answers: ["Although", "although", "Though", "though", "Even though", "even though"], traps: { However: "however는 두 문장을 이을 때 씁니다. 한 문장 안에서는 although.", But: "but은 문장 처음에서 절을 이끌지 않습니다." },
        feedback: fb("한 문장 안의 대조 = although.", "Although it was expensive, I bought it.", "앞에 오면 쉼표.", "Although I was tired, I went out.", "피곤했지만 나갔다."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:although-however"], prompt: "Online classes are flexible. ___, students can feel lonely.",
        options: [
          { text: "Although", why: "although는 같은 문장 안에서 절을 연결합니다." },
          { text: "However", why: "정답. 마침표 뒤 새 문장을 시작합니다." },
          { text: "Because", why: "대조가 아니라 이유입니다." },
        ],
        answer: 1,
        feedback: fb("마침표 뒤 대조 = However, + 문장.", "…flexible. However, …", "However 뒤에 쉼표.", "It's fast. However, it's expensive.", "빠르다. 그러나 비싸다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:although-however"], sentence: "Although the hotel was old, but it was clean.",
        answers: ["Although the hotel was old, it was clean", "The hotel was old, but it was clean"],
        feedback: fb("although + but ✗.", "Although the hotel was old, it was clean.", "접속사는 하나만.", "The room was small, but it was cozy.", "방이 작았지만 아늑했다."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:although-however"], sentence: "The phone is cheap, however the battery is bad.",
        answers: ["The phone is cheap. However, the battery is bad", "The phone is cheap; however, the battery is bad", "The phone is cheap, but the battery is bad"],
        feedback: fb("however는 쉼표 하나로 절을 잇지 못합니다.", "… cheap. However, the battery …", "세미콜론이나 but을 쓸 수도 있습니다.", "It's popular. However, I don't like it.", "인기가 많다. 하지만 나는 별로다."),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:although-however"], prompt: "Which sentence shows a good 'concession' (accepting the other side) in an opinion essay?",
        options: [
          { text: "Although some people say zoos protect animals, I believe they should be closed.", why: "정답. 반대 의견을 인정한 뒤 주장을 펼칩니다." },
          { text: "Zoos are bad because they are bad.", why: "이유가 반복될 뿐입니다." },
          { text: "Some people like zoos, I don't know.", why: "입장이 분명하지 않습니다." },
        ],
        answer: 0,
        feedback: fb("Although + 반대 의견, + 내 주장 = 양보.", "Although some people say …, I believe …", "공정하고 설득력 있게 들립니다.", "Although it's popular, I think it's harmful.", "인기는 있지만 해롭다고 생각한다."),
      },
      {
        id: `${U}-l10-e6`, type: "transform", tags: ["grammar:although-however"], instruction: "Join the two sentences with 'although'.", source: "He studied hard. He failed the test.",
        answers: ["Although he studied hard, he failed the test", "He failed the test although he studied hard", "Although he studied hard he failed the test"],
        feedback: fb("예상과 반대 결과 = although.", "Although he studied hard, he failed the test.", "앞에 오면 쉼표, 뒤에 오면 보통 쉼표 없음.", "Although she was ill, she came to work.", "아팠지만 그녀는 출근했다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:although-however"], source: "자동차는 편리하다. 하지만 공기를 오염시킨다.",
        answers: ["Cars are convenient. However, they pollute the air", "Cars are convenient. However, they cause air pollution", "Although cars are convenient, they pollute the air", "Cars are convenient, but they pollute the air", "Cars are convenient. However, they pollute the environment"],
        feedback: fb("두 문장이면 However, 한 문장이면 although / but.", "… convenient. However, they pollute the air.", "pollute = 오염시키다.", "It's useful. However, it's dangerous.", "유용하다. 하지만 위험하다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 1 exam", titleKo: "1단원 시험",
    objective: "B1 1단원의 의견·사회 문제 어휘, 이유와 결과 접속사, because / because of, although / however, 강조 강세, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:giving-reasons"], sentence: "The museum was closed, ___ we went to a cafe instead.",
        answers: ["so"], traps: { because: "카페에 간 것은 결과입니다.", although: "대조가 아니라 결과입니다." },
        feedback: fb("이유, so + 결과.", "…, so we went to a cafe.", "instead = 대신에.", "It was full, so we left.", "꽉 차서 나왔다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:because-vs-because-of"], prompt: "The match was cancelled ___ heavy snow.",
        options: [
          { text: "because", why: "명사구(heavy snow) 앞에는 because of." },
          { text: "because of", why: "정답." },
          { text: "although", why: "대조가 아니라 원인입니다." },
        ],
        answer: 1,
        feedback: fb("명사 앞에는 because of / due to.", "because of heavy snow", "절이면 because it snowed heavily.", "The trip was cancelled due to the storm.", "폭풍으로 여행이 취소되었다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:although-however"], sentence: "Although I agree with you, but I can't support the plan.",
        answers: ["Although I agree with you, I can't support the plan", "I agree with you, but I can't support the plan", "Although I agree with you, I cannot support the plan"],
        feedback: fb("although + but ✗.", "Although I agree, I can't …", "하나만 쓰세요.", "I like it, but it's too expensive.", "좋긴 한데 너무 비싸."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:crime"], sentence: "The police say the man ___ a serious crime.",
        answers: ["committed"], traps: { did: "crime과는 commit을 씁니다.", made: "crime과는 commit을 씁니다." },
        feedback: fb("commit a crime.", "committed a crime", "과거형: committed (t 두 개).", "Who committed the crime?", "누가 그 범죄를 저질렀나?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:agree"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I'm agree with your idea.", why: "agree는 동사입니다." },
          { text: "I agree with your idea.", why: "정답." },
          { text: "I agree your idea.", why: "with가 필요합니다." },
        ],
        answer: 1,
        feedback: fb("agree with + 사람/의견.", "I agree with your idea.", "be + agree ✗.", "Do you agree with me?", "내 말에 동의해?"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:because-vs-because-of"], instruction: "Rewrite using 'because of'.", source: "We were late because the traffic was heavy.",
        answers: ["We were late because of the heavy traffic", "We were late because of heavy traffic", "We were late because of the traffic"],
        feedback: fb("절 → 명사구.", "because of the heavy traffic", "the traffic was heavy → the heavy traffic.", "because it was cold → because of the cold", "추워서 → 추위 때문에"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:emphasis-stress"],
        audio: "I didn't say SHE was wrong.", options: ["Someone else was wrong.", "She was right about everything."], answers: ["Someone else was wrong."],
        feedback: fb("SHE에 강세 = 그녀가 아니라 다른 사람.", "I didn't say SHE was wrong.", "강세가 대조 대상을 알려 줍니다.", "I didn't say I LIKED it.", "좋아한다고는 안 했어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: LETTERS, question: "What does Tom suggest instead of a ban?",
        options: [
          { text: "Cheaper public transport and a small fee for cars", why: "정답: 'make public transport cheaper and charge cars a small fee …'" },
          { text: "More parking in the center", why: "주차장을 늘리자는 말은 없습니다. the city should 뒤에 싼 대중교통과 소액 요금이 나옵니다." },
          { text: "A car-free Sunday", why: "그것은 Grace의 제안입니다." },
        ],
        answer: 0,
        feedback: fb("instead = 금지 대신의 대안.", "… instead.", "의견 글은 대안을 제시하면 설득력이 높아집니다.", "Let's take the bus instead.", "대신 버스 타자."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:emphasis-stress", "speaking"],
        target: "I do see your point, but I strongly disagree.",
        feedback: fb("DO와 STRONGly에 강조 강세.", "I DO see your POINT, but I STRONGly disaGREE.", "인정과 반대를 모두 분명하게.", "I do understand, but I can't agree.", "이해는 하지만 동의할 수 없어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:although-however", "vocab:solution"], source: "비싸긴 하지만 그것이 유일한 해결책이다.",
        answers: ["Although it's expensive, it's the only solution", "Although it is expensive, it is the only solution", "It's expensive, but it's the only solution", "It's expensive. However, it's the only solution", "Although it's expensive, it is the only solution", "Even though it's expensive, it's the only solution"],
        feedback: fb("양보 + 주장.", "Although it's expensive, it's the only solution.", "although + but ✗.", "Although it's difficult, it's possible.", "어렵지만 가능하다."),
      },
    ],
  },
];
