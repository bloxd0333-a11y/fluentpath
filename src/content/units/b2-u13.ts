import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u13";

const COFFEE =
  "The case of the hot coffee\nIn February 1992, Stella Liebeck, a 79-year-old woman from New Mexico, bought a cup of coffee at a McDonald's drive-through. Sitting in the passenger seat of a parked car, she placed the cup between her knees to add cream and sugar, and the coffee spilled into her lap. She suffered third-degree burns and spent eight days in hospital.\nLiebeck asked McDonald's to pay her medical costs, but the company offered only $800. She then decided to sue. During the trial in 1994, her lawyers argued that McDonald's served its coffee at around 180 to 190 degrees Fahrenheit, much hotter than coffee made at home. They also revealed that the company had received more than 700 complaints about burns over the previous ten years. A McDonald's manager admitted that the company knew about the risk but had not reduced the temperature.\nThe jury found McDonald's mainly responsible, although it also decided that Liebeck was 20% to blame. It awarded her $160,000 to cover her injuries and $2.7 million in punitive damages, a sum said to equal about two days of McDonald's coffee sales. The judge later reduced the punitive damages to $480,000, and the two sides eventually reached a private settlement.\nThe case became famous as an example of a 'ridiculous' lawsuit, and many people still believe that Liebeck simply wanted easy money. However, legal experts have pointed out that the facts of the case were very different from the jokes told about it.";

export const b2u13: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Reporting verbs", titleKo: "전달 동사 어휘",
      objective: "다른 사람의 말을 정확한 뉘앙스로 전하는 동사(allege, acknowledge, insist, reassure, dismiss, persuade)를 익힙니다.",
      vocabIds: ["allege", "acknowledge", "insist", "reassure", "dismiss", "persuade"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:allege"], prompt: "Police ___ that the man stole the car, but it hasn't been proved yet.",
          options: [
            { text: "allege", why: "정답. 증명되지 않은 혐의를 주장하다." },
            { text: "acknowledge", why: "acknowledge는 사실임을 인정하다입니다." },
            { text: "reassure", why: "reassure는 안심시키다입니다." },
          ],
          answer: 0,
          feedback: fb("allege = (증거 없이) 주장하다.", "Police allege that the man stole the car.", "alleged = 혐의를 받는.", "the alleged thief", "도둑으로 추정되는 사람"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:insist"], sentence: "My grandmother ___ on paying for dinner, even though I offered.",
          answers: ["insisted"], traps: { insist: "과거 이야기이므로 insisted.", persisted: "insist on -ing = 고집하다." },
          feedback: fb("insist on -ing.", "She insisted on paying for dinner.", "insist that절도 가능.", "He insisted that he was right.", "그는 자기가 옳다고 우겼다."),
        },
        {
          id: `${U}-l1-e3`, type: "correct", tags: ["vocab:reassure"], sentence: "The doctor reassured that everything was fine.",
          answers: ["The doctor reassured me that everything was fine", "The doctor reassured us that everything was fine", "The doctor reassured her that everything was fine", "The doctor reassured him that everything was fine", "The doctor reassured them that everything was fine"],
          feedback: fb("reassure + 사람 + that.", "The doctor reassured me that everything was fine.", "사람 목적어가 필요합니다.", "She reassured him.", "그녀는 그를 안심시켰다."),
        },
        {
          id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:acknowledge"], prompt: "The company finally ___ that the product had a design fault.",
          options: [
            { text: "acknowledged", why: "정답. 마지못해 사실을 인정하다." },
            { text: "dismissed", why: "dismiss는 일축하다입니다." },
            { text: "alleged", why: "allege는 남을 고발하는 주장입니다." },
          ],
          answer: 0,
          feedback: fb("acknowledge = 인정하다.", "The company acknowledged that the product had a fault.", "admit와 비슷하지만 더 격식.", "She acknowledged the mistake.", "그녀는 실수를 인정했다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:dismiss"], sentence: "The minister ___ the rumours as 'complete nonsense'.",
          answers: ["dismissed"], traps: { denied: "dismiss A as B 구조가 필요합니다.", rejected: "as 'nonsense'와 어울리는 것은 dismiss." },
          feedback: fb("dismiss A as B = A를 B라고 일축하다.", "He dismissed the rumours as nonsense.", "'해고하다'의 뜻도.", "She was dismissed from her job.", "그녀는 해고되었다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:persuade"], ko: "그녀는 나에게 그 일자리에 지원하라고 설득했다.",
          words: ["She", "persuaded", "me", "to", "apply", "for", "the", "job"], answers: ["She persuaded me to apply for the job"],
          feedback: fb("persuade + 사람 + to부정사.", "She persuaded me to apply for the job.", "설득에 성공했다는 뜻.", "He persuaded them to stay.", "그는 그들이 머물도록 설득했다."),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:insist", "vocab:acknowledge"], source: "그는 실수를 인정했지만 자기 잘못은 아니라고 우겼다.",
          answers: ["He acknowledged the mistake but insisted that it wasn't his fault", "He acknowledged the mistake but insisted it wasn't his fault", "He admitted the mistake but insisted that it wasn't his fault", "He admitted the mistake but insisted it wasn't his fault", "He acknowledged his mistake but insisted that it wasn't his fault", "He acknowledged the mistake, but insisted that it was not his fault", "He admitted his mistake but insisted it wasn't his fault"],
          feedback: fb("acknowledge + 명사, insist that.", "He acknowledged the mistake but insisted that it wasn't his fault.", "시제 후퇴.", "She insisted she was innocent.", "그녀는 결백하다고 우겼다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Verb + object + infinitive", titleKo: "동사 + 목적어 + to부정사",
      objective: "advise, warn, remind, encourage, persuade, invite, order 등 '동사 + 사람 + to부정사' 형태의 전달 동사로 명령·조언·부탁을 전합니다.",
      grammarTopicId: "reporting-verb-object-infinitive",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:reporting-verb-object-infinitive"], prompt: "'You should see a doctor,' she said to me. → She ___ a doctor.",
          options: [
            { text: "advised me to see", why: "정답. advise + 사람 + to." },
            { text: "advised me seeing", why: "목적어 뒤에는 to부정사." },
            { text: "advised to me to see", why: "advise 뒤에 to me를 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("advise sb to do.", "She advised me to see a doctor.", "조언 = advise.", "He advised us to wait.", "그는 우리에게 기다리라고 조언했다."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:reporting-verb-object-infinitive"], sentence: "'Don't forget your passport!' → Mum reminded me ___ (not / forget) my passport.",
          answers: ["not to forget"], traps: { "to not forget": "부정은 not to.", "don't forget": "전달문에서는 not to + 원형." },
          feedback: fb("부정 명령 → not to.", "Mum reminded me not to forget my passport.", "remind sb to do.", "He reminded me to call.", "그가 나에게 전화하라고 상기시켰다."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:reporting-verb-object-infinitive"], sentence: "The teacher suggested us to read more.",
          answers: ["The teacher suggested that we read more", "The teacher suggested that we should read more", "The teacher suggested reading more", "The teacher advised us to read more", "The teacher encouraged us to read more", "The teacher suggested we read more"],
          feedback: fb("suggest + 사람 + to ✗.", "The teacher suggested that we read more.", "suggest -ing / that절.", "She suggested going home.", "그녀는 집에 가자고 제안했다."),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:reporting-verb-object-infinitive"], instruction: "Report with 'warned'.", source: "'Don't touch the wire,' the electrician said to us.",
          answers: ["The electrician warned us not to touch the wire"],
          feedback: fb("warn sb not to do.", "The electrician warned us not to touch the wire.", "위험 경고.", "They warned me not to go.", "그들은 나에게 가지 말라고 경고했다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:reporting-verb-object-infinitive"], prompt: "Which verb CANNOT follow the pattern 'verb + person + to-infinitive'?",
          options: [
            { text: "explain", why: "정답. explain sb to ✗. explain (to sb) that …" },
            { text: "encourage", why: "encourage sb to do ○." },
            { text: "invite", why: "invite sb to do ○." },
          ],
          answer: 0,
          feedback: fb("explain / say / suggest는 이 구조 ✗.", "He explained (to me) that he was busy.", "say to sb that.", "She explained the rules to us.", "그녀는 우리에게 규칙을 설명했다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:reporting-verb-object-infinitive"], ko: "그들은 우리에게 결혼식에 와 달라고 초대했다.",
          words: ["They", "invited", "us", "to", "come", "to", "their", "wedding"], answers: ["They invited us to come to their wedding"],
          feedback: fb("invite sb to do.", "They invited us to come to their wedding.", "invite sb to + 명사도 가능.", "They invited us to the party.", "그들은 우리를 파티에 초대했다."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:reporting-verb-object-infinitive"], source: "선생님은 학생들에게 질문을 하라고 격려했다.",
          answers: ["The teacher encouraged the students to ask questions", "The teacher encouraged her students to ask questions", "The teacher encouraged his students to ask questions", "The teacher encouraged students to ask questions", "Our teacher encouraged the students to ask questions"],
          feedback: fb("encourage sb to do.", "The teacher encouraged the students to ask questions.", "격려·장려.", "She encouraged me to try.", "그녀는 나에게 해 보라고 격려했다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: stress on reporting verbs", titleKo: "발음: 전달 동사 강세",
      objective: "deny, admit, insist, persuade, recommend 같은 전달 동사의 강세 위치를 익히고, 명사형(denial, admission)에서 강세가 바뀌는 패턴을 연습합니다.",
      pronunciationId: "reporting-verb-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:reporting-verb-stress"], prompt: "Where is the stress in 'admit'?",
          options: [
            { text: "adMIT", why: "정답. 2음절 동사는 뒤 강세가 많습니다." },
            { text: "ADmit", why: "앞 음절은 /əd/로 약합니다." },
            { text: "Both syllables equally", why: "영어 단어에는 주강세가 하나입니다." },
          ],
          answer: 0,
          feedback: fb("adMIT /ədˈmɪt/.", "adMIT, deNY, inSIST, acCUSE", "약한 첫 음절 /ə/.", "He adMITted it.", "그는 그것을 인정했다."),
        },
        {
          id: `${U}-l3-e2`, type: "mcq", tags: ["pron:reporting-verb-stress"], prompt: "Which word has stress on the FIRST syllable?",
          options: [
            { text: "promise", why: "정답. PROmise." },
            { text: "persuade", why: "persuade는 둘째 음절을 강하게 읽습니다(perSUADE). 첫 음절 강세는 PROmise입니다." },
            { text: "suggest", why: "suggest는 둘째 음절을 강하게 읽습니다(sugGEST). 첫 음절 강세는 PROmise입니다." },
          ],
          answer: 0,
          feedback: fb("PROmise /ˈprɒmɪs/.", "PROmise, but perSUADE, sugGEST", "예외를 따로 외우기.", "I PROmise.", "약속할게."),
        },
        {
          id: `${U}-l3-e3`, type: "mcq", tags: ["pron:reporting-verb-stress"], prompt: "Where is the stress in 'recommend'?",
          options: [
            { text: "recomMEND", why: "정답. 세 번째 음절." },
            { text: "REcommend", why: "첫 음절은 부강세입니다." },
            { text: "reCOMmend", why: "가운데는 약한 /ə/." },
          ],
          answer: 0,
          feedback: fb("ˌrekəˈmend.", "recomMEND", "명사 recommenDAtion.", "I recomMEND it.", "추천해요."),
        },
        {
          id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:reporting-verb-stress", "speaking"],
          target: "He denied taking the money.",
          feedback: fb("deNIED에 강세.", "he deNIED TAKing the MOney", "de- /dɪ/ 약하게.", "She deNIED it.", "그녀는 그것을 부인했다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:reporting-verb-stress", "speaking"],
          target: "She persuaded me to apologise.",
          feedback: fb("perSUADed, aPOLogise.", "she perSUADed me to aPOLogise", "persuade /pəˈsweɪd/.", "I apologised.", "나는 사과했다."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:reporting-verb-stress"],
          audio: "The minister made a full admission.", options: ["The minister made a full admission.", "The minister made a full admit.", "The minister made a full emission."], answers: ["The minister made a full admission."],
          feedback: fb("adMISsion /ədˈmɪʃn/.", "admit → admission", "-ion 앞 음절에 강세.", "a denial / an admission", "부인 / 인정"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Summarise a discussion", titleKo: "말하기: 논의 요약",
      objective: "회의나 토론에서 누가 무엇을 주장·제안·반대했는지 다양한 전달 동사로 요약해 전합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:reporting-verb-gerund-that"],
          target: "Mina suggested moving the meeting to Friday, but Joon objected.",
          feedback: fb("suggest -ing / object.", "MIna sugGESted MOVing the MEETing to FRIday ↗ | but JOON obJECTed ↘", "but 앞에서 쉼.", "He objected to the plan.", "그는 그 계획에 반대했다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reporting-verb-object-infinitive"],
          target: "Manager: I missed the team meeting. What did people suggest about the summer party?", promptKo: "회의 내용을 전하세요. suggest -ing / suggest that 또는 recommend -ing를 쓰세요. (가상의 회의입니다.)",
          requirements: [
            { pattern: "\\b(suggested|recommended|proposed)\\b", label: "제안 동사" },
            { pattern: "\\b(suggested|recommended|proposed) (that|[a-z]+ing)\\b|\\b(suggested|recommended|proposed) [a-z]+ (should|could)\\b", label: "-ing / that절" },
          ],
          feedback: fb("suggest + -ing / that.", "Jisoo suggested having it outside, and Tom recommended booking a restaurant in case it rained.", "suggest sb to ✗.", "She suggested that we leave early.", "그녀는 우리가 일찍 떠나자고 제안했다."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reporting-verb-gerund-that"],
          target: "Manager: Did anyone disagree with the plan?", promptKo: "반대 의견을 전하세요. objected to -ing / complained that / insisted that 중 하나를 쓰세요.",
          requirements: [
            { pattern: "\\b(objected|complained|insisted|argued|disagreed|refused|warned)\\b", label: "반대·불만 동사" },
          ],
          feedback: fb("반대 내용 전달.", "Yes, Joon objected to spending so much money and insisted that we keep it simple.", "object to + -ing.", "He complained that it was too expensive.", "그는 너무 비싸다고 불평했다."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reporting-verb-object-infinitive"],
          target: "Manager: So what did the team finally decide, and did anyone ask me to do anything?", promptKo: "결정 사항(agreed to / decided to)과 당신에게 부탁한 일(asked you to / reminded you to)을 전하세요.",
          requirements: [
            { pattern: "\\b(agreed|decided) to\\b", label: "agreed / decided to" },
            { pattern: "\\b(asked|reminded|wanted|told|invited) you to\\b", label: "asked you to …" },
          ],
          feedback: fb("결정 + 요청.", "We agreed to have it at a park near the office, and Mina asked you to confirm the budget by Monday.", "agree to do.", "They agreed to help.", "그들은 돕기로 동의했다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:reassure"],
          target: "Manager: I'm worried the budget is too small. What do you think?", promptKo: "상사를 안심시키는 말을 하세요. Don't worry / I'm sure / reassure 같은 표현과 이유를 쓰세요.",
          requirements: [
            { pattern: "\\b(don't worry|i'm sure|i am sure|reassure|it'll be fine|it will be fine|no need to worry|i'm confident|i am confident)\\b", label: "안심시키는 표현" },
            { pattern: "\\b(because|since|as|so)\\b", label: "이유" },
          ],
          feedback: fb("안심 + 근거.", "Don't worry. I'm sure it'll be enough because the park is free and people are happy to bring food.", "근거로 신뢰를.", "I can reassure you that it's safe.", "안전하다고 장담할 수 있어요."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Agreements and disputes", titleKo: "합의와 분쟁 어휘",
      objective: "법적·사업적 다툼과 해결에 쓰는 단어(dispute, settlement, breach, mediator, lawsuit, consensus)를 익힙니다.",
      vocabIds: ["dispute", "settlement", "breach", "mediator", "lawsuit", "consensus"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:dispute"], prompt: "The two companies are in a ___ over who owns the design.",
          options: [
            { text: "dispute", why: "정답. 분쟁." },
            { text: "consensus", why: "consensus는 합의입니다." },
            { text: "mediator", why: "mediator는 중재자입니다." },
          ],
          answer: 0,
          feedback: fb("a dispute over/about.", "They are in a dispute over the design.", "동사로도: dispute a claim.", "a pay dispute", "임금 분쟁"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:settlement"], sentence: "After two years, the two sides reached a ___ and the case was closed.",
          answers: ["settlement", "deal", "an agreement"], traps: { settle: "reach a + 명사 settlement.", settling: "명사 settlement가 필요합니다." },
          feedback: fb("reach a settlement = 합의에 이르다.", "They reached a settlement.", "settle a dispute (동사).", "an out-of-court settlement", "법정 밖 합의"),
        },
        {
          id: `${U}-l5-e3`, type: "correct", tags: ["vocab:breach"], sentence: "By selling the data, the company broke a breach of contract.",
          answers: ["By selling the data, the company was in breach of contract", "By selling the data, the company breached the contract", "By selling the data, the company broke the contract", "By selling the data, the company committed a breach of contract"],
          feedback: fb("breach = 위반 (break와 겹치지 않음).", "The company breached the contract.", "in breach of.", "a data breach", "데이터 유출"),
        },
        {
          id: `${U}-l5-e4`, type: "fill", tags: ["vocab:mediator"], sentence: "A neutral ___ helped the workers and managers talk to each other.",
          answers: ["mediator"], traps: { mediation: "사람이므로 mediator.", meditator: "meditate는 명상하다입니다." },
          feedback: fb("mediator = 중재자.", "A neutral mediator helped them.", "mediate (동사).", "act as a mediator", "중재자 역할을 하다"),
        },
        {
          id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:lawsuit"], prompt: "She filed a ___ against her former employer.",
          options: [
            { text: "lawsuit", why: "정답. file a lawsuit = 소송을 제기하다." },
            { text: "law", why: "law는 법 자체입니다." },
            { text: "lawyer", why: "lawyer는 변호사입니다." },
          ],
          answer: 0,
          feedback: fb("file a lawsuit against.", "She filed a lawsuit against her employer.", "sue (동사) = 고소하다.", "He sued the company.", "그는 회사를 고소했다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:consensus"], ko: "위원회는 새 규칙에 대해 합의에 이르지 못했다.",
          words: ["The", "committee", "failed", "to", "reach", "a", "consensus", "on", "the", "new", "rules"], answers: ["The committee failed to reach a consensus on the new rules"],
          feedback: fb("reach a consensus on.", "The committee failed to reach a consensus.", "모두의 동의.", "There is a growing consensus.", "공감대가 커지고 있다."),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:dispute", "vocab:settlement"], source: "그 분쟁은 결국 법정 밖에서 해결되었다.",
          answers: ["The dispute was eventually settled out of court", "In the end, the dispute was settled out of court", "The dispute was finally settled out of court", "Eventually the dispute was settled out of court", "The dispute was eventually resolved out of court", "The dispute was finally resolved out of court"],
          feedback: fb("settle a dispute out of court.", "The dispute was eventually settled out of court.", "eventually = 결국.", "They settled out of court.", "그들은 법정 밖에서 합의했다."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Verb + -ing / that-clause", titleKo: "동사 + -ing·that절",
      objective: "deny, admit, suggest, recommend는 -ing 또는 that절, accuse of / apologise for / insist on은 전치사 + -ing, agree / refuse / offer / threaten은 to부정사가 온다는 패턴을 구별합니다.",
      grammarTopicId: "reporting-verb-gerund-that",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:reporting-verb-gerund-that"], prompt: "'I'm sorry I was late,' he said. → He apologised ___ late.",
          options: [
            { text: "for being", why: "정답. apologise for -ing." },
            { text: "to be", why: "apologise 뒤에 to부정사는 쓰지 않습니다." },
            { text: "that he was being", why: "apologise that 구조는 어색합니다." },
          ],
          answer: 0,
          feedback: fb("apologise for -ing.", "He apologised for being late.", "전치사 + -ing.", "She apologised for the delay.", "그녀는 지연에 대해 사과했다."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:reporting-verb-gerund-that"], sentence: "They accused him ___ (cheat) in the exam.",
          answers: ["of cheating"], traps: { "to cheat": "accuse sb of -ing.", "for cheating": "accuse는 of와 씁니다." },
          feedback: fb("accuse sb of -ing.", "They accused him of cheating.", "blame sb for -ing와 구별.", "She blamed me for losing it.", "그녀는 그걸 잃어버렸다고 나를 탓했다."),
        },
        {
          id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:reporting-verb-gerund-that"], prompt: "'I'll carry your bags,' he said. → He ___ my bags.",
          options: [
            { text: "offered to carry", why: "정답. offer to do." },
            { text: "offered carrying", why: "offer 뒤에는 to부정사." },
            { text: "offered me carrying", why: "offer 뒤에는 사람 + -ing가 아니라 to부정사가 옵니다: offered to carry." },
          ],
          answer: 0,
          feedback: fb("offer to do (사람 목적어 없이).", "He offered to carry my bags.", "agree / refuse / promise도 to.", "She refused to answer.", "그녀는 대답을 거부했다."),
        },
        {
          id: `${U}-l6-e4`, type: "correct", tags: ["grammar:reporting-verb-gerund-that"], sentence: "She insisted to pay for the tickets.",
          answers: ["She insisted on paying for the tickets", "She insisted that she pay for the tickets", "She insisted that she should pay for the tickets", "She insisted that she would pay for the tickets"],
          feedback: fb("insist on -ing / insist that.", "She insisted on paying for the tickets.", "insist to ✗.", "He insisted on coming.", "그는 오겠다고 고집했다."),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:reporting-verb-gerund-that"], instruction: "Report with 'admitted' + -ing.", source: "'Yes, I broke the vase,' said the boy.",
          answers: ["The boy admitted breaking the vase", "The boy admitted having broken the vase", "The boy admitted that he had broken the vase", "The boy admitted that he broke the vase"],
          feedback: fb("admit -ing / that절.", "The boy admitted breaking the vase.", "having broken도 가능.", "She admitted lying.", "그녀는 거짓말을 인정했다."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:reporting-verb-gerund-that"], ko: "의사는 하루에 30분씩 걸으라고 권했다.",
          words: ["The", "doctor", "recommended", "walking", "for", "thirty", "minutes", "a", "day"], answers: ["The doctor recommended walking for thirty minutes a day"],
          feedback: fb("recommend -ing.", "The doctor recommended walking for thirty minutes a day.", "recommend that sb (should) do.", "I recommend that you rest.", "쉬시길 권합니다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:reporting-verb-gerund-that"], source: "그녀는 그 파일을 지운 것을 부인했다.",
          answers: ["She denied deleting the file", "She denied having deleted the file", "She denied that she had deleted the file", "She denied that she deleted the file", "She denied erasing the file"],
          feedback: fb("deny -ing / that절.", "She denied deleting the file.", "deny to ✗.", "He denied stealing it.", "그는 그것을 훔친 것을 부인했다."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a court report", titleKo: "읽기: 법정 기사",
      objective: "1994년 미국의 유명한 '뜨거운 커피 소송' 기사를 읽고, 전달 동사(argued, revealed, admitted)가 전하는 주장과 사실을 구별합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: COFFEE, question: "How was Stella Liebeck injured?",
          options: [
            { text: "Coffee spilled into her lap while she was in a parked car.", why: "정답." },
            { text: "She was driving and crashed her car.", why: "차는 주차되어 있었고 그녀는 조수석에 있었습니다." },
            { text: "A McDonald's worker threw coffee at her.", why: "직원이 던진 것이 아닙니다. 무릎 사이에 둔 컵을 열다가 쏟았습니다." },
          ],
          answer: 0,
          feedback: fb("첫 문단의 사실.", "Sitting in the passenger seat of a parked car, … the coffee spilled into her lap.", "분사구문 = 배경.", "Sitting at my desk, I …", "책상에 앉아 나는 …"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: COFFEE, question: "What did McDonald's first offer her?",
          options: [
            { text: "$800", why: "정답." },
            { text: "$160,000", why: "배심원 판결 금액입니다." },
            { text: "Free coffee", why: "공짜 커피는 나오지 않습니다. the company offered only $800이라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("숫자와 사건 연결.", "the company offered only $800", "only = 겨우.", "They offered only $10.", "그들은 겨우 10달러를 제안했다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:reporting-verb-gerund-that"], passage: COFFEE, question: "'A McDonald's manager admitted that the company knew about the risk.' What does 'admitted' show?",
          options: [
            { text: "He accepted that something negative was true.", why: "정답. admit = 불리한 사실을 인정." },
            { text: "He strongly denied it.", why: "강하게 부인하는 것은 denied입니다. admitted는 불리한 사실을 인정하는 말입니다." },
            { text: "He was guessing.", why: "추측이라면 guessed나 supposed를 씁니다. admitted는 알고 있던 사실을 인정하는 말입니다." },
          ],
          answer: 0,
          feedback: fb("admit = 인정하다.", "A manager admitted that the company knew about the risk.", "deny ↔ admit.", "He admitted his mistake.", "그는 실수를 인정했다."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: COFFEE, question: "What did the jury decide about Liebeck's own responsibility?",
          options: [
            { text: "She was 20% to blame.", why: "정답." },
            { text: "She was not responsible at all.", why: "20% 책임이 있다고 했습니다." },
            { text: "She was mainly responsible.", why: "McDonald's가 주로 책임이 있다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("although 절의 정보.", "it also decided that Liebeck was 20% to blame", "be to blame = 책임이 있다.", "Who is to blame?", "누구 탓이야?"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: COFFEE, question: "What is the writer's main point in the last paragraph?",
          options: [
            { text: "The real facts were more serious than the popular jokes suggest.", why: "정답." },
            { text: "The lawsuit was ridiculous.", why: "작가는 그 시각에 반론합니다." },
            { text: "Liebeck wanted easy money.", why: "많은 사람의 믿음으로 소개될 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("However 뒤 = 작가의 요점.", "the facts of the case were very different from the jokes told about it", "However로 반전.", "However, the truth is different.", "그러나 진실은 다르다."),
        },
        {
          id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:settlement"], source: "The two sides eventually reached a private settlement.",
          answers: ["양측은 결국 비공개 합의에 이르렀다", "양측은 결국 비공개로 합의했다", "두 당사자는 결국 비공개 합의에 도달했다", "양쪽은 결국 비공개 합의에 이르렀다", "양측은 마침내 비공개 합의에 이르렀다", "두 측은 결국 비공개 합의를 했다"],
          feedback: fb("reach a settlement = 합의에 이르다.", "The two sides eventually reached a private settlement.", "private = 비공개.", "They settled privately.", "그들은 비공개로 합의했다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a negotiation recap", titleKo: "듣기: 협상 요약",
      objective: "연습용 가상 대화에서 노조 대표가 회사와의 협상 결과를 동료에게 요약하는 내용을 듣고, 전달 동사로 전해진 각 측의 입장을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:reporting-verb-gerund-that"],
          audio: "Management refused to discuss the pay rise at first.",
          answers: ["Management refused to discuss the pay rise at first.", "Management refused to discuss the pay rise at first", "At first, management refused to discuss the pay rise"],
          feedback: fb("refuse to do.", "Management refused to discuss the pay rise at first.", "at first = 처음에는.", "He refused to sign.", "그는 서명을 거부했다."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:reporting-verb-object-infinitive"],
          audio: "Then the mediator persuaded them to look at our proposal again.",
          options: ["The mediator convinced management to reconsider.", "Management convinced the mediator to leave.", "The union rejected the mediator."], answers: ["The mediator convinced management to reconsider."],
          feedback: fb("persuade sb to do = 설득에 성공.", "The mediator persuaded them to look at our proposal again.", "persuade ≈ convince.", "She persuaded me to stay.", "그녀는 나를 설득해 머물게 했다."),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:reporting-verb-gerund-that"],
          audio: "They accused us of exaggerating the problem, but we showed them the figures.",
          options: ["Management said the union was exaggerating.", "The union said management was exaggerating.", "Nobody mentioned any figures."], answers: ["Management said the union was exaggerating."],
          feedback: fb("accuse sb of -ing.", "They accused us of exaggerating the problem", "누가 누구를 비난했는지.", "They accused her of lying.", "그들은 그녀가 거짓말했다고 비난했다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:consensus"],
          audio: "In the end, both sides agreed to a three percent increase.",
          answers: ["In the end, both sides agreed to a three percent increase.", "In the end, both sides agreed to a three percent increase", "In the end both sides agreed to a 3% increase", "In the end, both sides agreed to a 3 percent increase"],
          feedback: fb("agree to + 명사.", "In the end, both sides agreed to a three percent increase.", "agree to do / agree to sth.", "They agreed to the terms.", "그들은 조건에 동의했다."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:reporting-verb-gerund-that"],
          audio: "They also promised to review working hours next year, so it's a good start.",
          options: ["Working hours will be reviewed next year.", "Working hours were reduced immediately.", "The union promised to work longer."], answers: ["Working hours will be reviewed next year."],
          feedback: fb("promise to do.", "They also promised to review working hours next year", "약속 = 미래.", "He promised to call.", "그는 전화하겠다고 약속했다."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:reporting-verb-gerund-that"],
          target: "Colleague: I couldn't hear everything. Can you summarise what management said?", promptKo: "회사 측이 한 말을 전달 동사 두 개 이상(refused, agreed, promised, accused … of, insisted …)으로 요약하세요.",
          requirements: [
            { pattern: "\\b(refused|agreed|promised|accused|insisted|admitted|denied|offered|threatened|claimed|argued)\\b[^.]*\\b(refused|agreed|promised|accused|insisted|admitted|denied|offered|threatened|claimed|argued)\\b", label: "전달 동사 두 개" },
          ],
          feedback: fb("동사 두 개 이상.", "At first they refused to discuss pay, but in the end they agreed to a three percent rise and promised to review working hours.", "흐름: at first → in the end.", "They finally agreed.", "그들은 마침내 동의했다."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a reported summary", titleKo: "쓰기: 전달 요약문",
      objective: "회의 대화를 보고 참석자들이 한 말을 다양한 전달 동사로 정리한 요약문을 씁니다. 같은 동사(said)를 반복하지 않고 뉘앙스에 맞는 동사를 고릅니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:reporting-verb-gerund-that"], prompt: "'We really must finish by Friday,' said the manager. Which report is best?",
          options: [
            { text: "The manager insisted that we finish by Friday.", why: "정답. 강한 요구 = insist." },
            { text: "The manager said that we finish by Friday.", why: "said는 강한 뉘앙스를 전하지 못합니다." },
            { text: "The manager suggested us finishing by Friday.", why: "suggest us ✗, 뉘앙스도 약합니다." },
          ],
          answer: 0,
          feedback: fb("뉘앙스에 맞는 동사.", "The manager insisted that we finish by Friday.", "insist that + (should) 원형.", "She insisted that he leave.", "그녀는 그가 떠나야 한다고 고집했다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:reporting-verb-object-infinitive"], instruction: "Report with 'urged'.", source: "'Please, please reply to the survey,' HR said to all staff.",
          answers: ["HR urged all staff to reply to the survey", "HR urged all the staff to reply to the survey", "HR urged all staff members to reply to the survey"],
          feedback: fb("간절한 요청 → urge sb to.", "HR urged all staff to reply to the survey.", "please, please = 강한 요청.", "They urged us to act.", "그들은 우리에게 행동하라고 촉구했다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:reporting-verb-object-infinitive", "grammar:reporting-verb-gerund-that"],
          prompt: "Write a summary (80–120 words) of this practice meeting: Ji-woo: 'Let's offer free delivery.' Ben: 'That's too expensive. No way.' Ji-woo: 'OK, I was wrong about the cost.' Manager: 'Ben, please send me the figures by Monday. And everyone, don't share this plan yet.'",
          promptKo: "가상의 회의 대화를 80~120단어로 요약하세요. said를 쓰지 말고 전달 동사를 네 개 이상 쓰세요. 동사 + 사람 + to부정사(asked Ben to …, warned everyone not to …) 한 번 이상, -ing 또는 that절 패턴(suggested offering …, admitted that …) 한 번 이상을 넣으세요.",
          minWords: 80,
          requirements: [
            { pattern: "\\b(asked|told|warned|reminded|urged|advised|encouraged|instructed|ordered)\\b \\w+( \\w+)? (not )?to\\b", label: "동사 + 사람 + to부정사" },
            { pattern: "\\b(suggested|recommended|proposed|admitted|denied|objected to|insisted on)\\b \\w+ing\\b|\\b(suggested|admitted|insisted|argued|claimed|complained|agreed|acknowledged)\\b that\\b", label: "-ing / that절" },
            { pattern: "\\b(refused|rejected|objected|argued|complained|disagreed|dismissed)\\b", label: "반대 동사" },
          ],
          sample: "At the meeting, Ji-woo suggested offering free delivery to all our customers in order to increase sales. However, Ben strongly objected to the idea, arguing that it would be far too expensive for a company of our size. After some discussion, Ji-woo admitted that she had underestimated the cost and agreed to look at other options. At the end of the meeting, the manager asked Ben to send her the figures by Monday so that the team could make a final decision. She also warned everyone not to share the plan with other departments until it had been approved.",
          feedback: fb("동사 선택 = 정확한 요약.", "Ji-woo suggested offering … Ben objected to … the manager asked Ben to …", "시제 후퇴와 대명사 바꾸기.", "She admitted that she was wrong.", "그녀는 자신이 틀렸다고 인정했다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Impersonal reporting", titleKo: "비인칭 전달",
      objective: "It is said that … / He is believed to … 같은 비인칭 수동 구조로 소문과 보도를 객관적으로 전하고, to have + 과거분사로 과거의 일을 전합니다.",
      grammarTopicId: "impersonal-passives",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:impersonal-passives"], prompt: "People say that the castle is haunted. → The castle ___ haunted.",
          options: [
            { text: "is said to be", why: "정답. 주어 + be said to + 원형." },
            { text: "is said being", why: "to부정사가 필요합니다." },
            { text: "says to be", why: "수동태 is said가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("sb/sth is said to be.", "The castle is said to be haunted.", "It is said that the castle is haunted.", "He is said to be rich.", "그는 부자라고 한다."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:impersonal-passives"], sentence: "The suspect is believed ___ (leave) the country last week.",
          answers: ["to have left"], traps: { "to leave": "과거 일은 to have + p.p.", "having left": "be believed to have + p.p." },
          feedback: fb("과거 → to have + p.p.", "The suspect is believed to have left the country.", "믿음은 현재, 사건은 과거.", "She is thought to have died in 1900.", "그녀는 1900년에 사망한 것으로 여겨진다."),
        },
        {
          id: `${U}-l10-e3`, type: "transform", tags: ["grammar:impersonal-passives"], instruction: "Start with 'It is reported that …'.", source: "Reporters say that three people were injured.",
          answers: ["It is reported that three people were injured", "It is reported that 3 people were injured"],
          feedback: fb("It is + p.p. + that절.", "It is reported that three people were injured.", "주체를 숨겨 객관적으로.", "It is thought that …", "…라고 여겨진다."),
        },
        {
          id: `${U}-l10-e4`, type: "correct", tags: ["grammar:impersonal-passives"], sentence: "It is believed the painting to be worth millions.",
          answers: ["The painting is believed to be worth millions", "It is believed that the painting is worth millions", "It is believed the painting is worth millions"],
          feedback: fb("두 구조를 섞지 않기.", "The painting is believed to be worth millions.", "It … that절 / 주어 … to부정사.", "It is known that …", "…라고 알려져 있다."),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:impersonal-passives"], prompt: "Why do news reports often use 'The minister is said to be considering resigning'?",
          options: [
            { text: "It reports information without naming the source.", why: "정답." },
            { text: "It shows the journalist is certain.", why: "오히려 거리를 둡니다." },
            { text: "It is more informal.", why: "더 격식 있는 표현입니다." },
          ],
          answer: 0,
          feedback: fb("비인칭 = 출처 숨김 + 거리 두기.", "The minister is said to be considering resigning.", "진행형 to be -ing.", "He is thought to be hiding.", "그는 숨어 있는 것으로 여겨진다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:impersonal-passives"], ko: "그 다리는 로마인들이 지은 것으로 여겨진다.",
          words: ["The", "bridge", "is", "thought", "to", "have", "been", "built", "by", "the", "Romans"], answers: ["The bridge is thought to have been built by the Romans"],
          feedback: fb("완료 수동 to have been + p.p.", "The bridge is thought to have been built by the Romans.", "과거 + 수동.", "It is said to have been stolen.", "그것은 도난당했다고 한다."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:impersonal-passives"], source: "그 가수는 다음 달에 은퇴할 것으로 예상된다.",
          answers: ["The singer is expected to retire next month", "It is expected that the singer will retire next month", "The singer is expected to retire next month."],
          feedback: fb("be expected to do.", "The singer is expected to retire next month.", "It is expected that … will.", "Prices are expected to rise.", "물가가 오를 것으로 예상된다."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 13 exam", titleKo: "13단원 시험",
      objective: "B2 13단원의 전달 동사·분쟁 어휘, 동사 + 목적어 + to부정사, 동사 + -ing·that절, 비인칭 전달, 전달 동사 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:reporting-verb-object-infinitive"], prompt: "'Remember to lock the door,' she told me. → She ___ the door.",
          options: [
            { text: "reminded me to lock", why: "정답." },
            { text: "remembered me to lock", why: "remember는 기억하다." },
            { text: "reminded me locking", why: "remind sb to do." },
          ],
          answer: 0,
          feedback: fb("remind sb to do.", "She reminded me to lock the door.", "remember ≠ remind.", "Remind me to call him.", "그에게 전화하라고 나한테 말해 줘."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:reporting-verb-gerund-that"], sentence: "The manager threatened ___ (call) the police.",
          answers: ["to call"], traps: { calling: "threaten to do.", "of calling": "threaten 뒤에는 to부정사." },
          feedback: fb("threaten to do.", "The manager threatened to call the police.", "offer / refuse / agree도 to.", "He threatened to quit.", "그는 그만두겠다고 협박했다."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:reporting-verb-gerund-that"], sentence: "He denied to steal the money.",
          answers: ["He denied stealing the money", "He denied having stolen the money", "He denied that he had stolen the money", "He denied that he stole the money"],
          feedback: fb("deny -ing.", "He denied stealing the money.", "deny to ✗.", "She denied knowing him.", "그녀는 그를 안다는 것을 부인했다."),
        },
        {
          id: `${U}-ex-e4`, type: "fill", tags: ["grammar:impersonal-passives"], sentence: "The thieves are thought ___ (escape) through the roof.",
          answers: ["to have escaped"], traps: { "to escape": "과거 사건은 to have + p.p.", escaped: "be thought to + 원형/have p.p." },
          feedback: fb("to have + p.p.", "The thieves are thought to have escaped through the roof.", "비인칭 과거.", "He is said to have left.", "그는 떠났다고 한다."),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:settlement", "vocab:lawsuit"], prompt: "Instead of going to court, the company paid her and she dropped the ___. They reached a ___.",
          options: [
            { text: "lawsuit / settlement", why: "정답." },
            { text: "settlement / lawsuit", why: "취하하는(drop) 것은 lawsuit(소송), 도달하는(reach) 것은 settlement(합의)입니다. 순서가 바뀌었습니다." },
            { text: "mediator / breach", why: "mediator는 '중재자', breach는 '위반'입니다. drop과 reach의 짝이 되지 않습니다." },
          ],
          answer: 0,
          feedback: fb("lawsuit = 소송, settlement = 합의.", "She dropped the lawsuit. They reached a settlement.", "drop a lawsuit = 소송을 취하하다.", "They settled.", "그들은 합의했다."),
        },
        {
          id: `${U}-ex-e6`, type: "fill", tags: ["vocab:dismiss"], sentence: "Scientists ___ the claim as unscientific.",
          answers: ["dismissed", "rejected"], traps: { denied: "dismiss A as B 구조.", insisted: "뜻이 반대입니다." },
          feedback: fb("dismiss A as B.", "Scientists dismissed the claim as unscientific.", "일축하다.", "He dismissed it as a joke.", "그는 그것을 농담으로 치부했다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:reporting-verb-stress"],
          audio: "She apologised for interrupting the meeting.", options: ["She apologised for interrupting the meeting.", "She apologised to interrupt the meeting.", "She was apologising in the meeting."], answers: ["She apologised for interrupting the meeting."],
          feedback: fb("aPOLogised for -ing.", "she aPOLogised for interRUPTing the MEETing", "for + -ing.", "I apologise for the delay.", "지연에 사과드립니다."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: COFFEE, question: "What did Liebeck's lawyers reveal during the trial?",
          options: [
            { text: "McDonald's had received over 700 complaints about burns.", why: "정답." },
            { text: "Liebeck had been driving too fast.", why: "차는 주차되어 있었고 조수석에 앉아 있었습니다. They also revealed 뒤의 700건의 불만이 답입니다." },
            { text: "The coffee was colder than coffee made at home.", why: "집에서 만든 커피보다 훨씬 뜨거웠다(much hotter)고 했으므로 반대입니다." },
          ],
          answer: 0,
          feedback: fb("revealed that + 사실.", "They also revealed that the company had received more than 700 complaints", "had received = 과거완료.", "It revealed that …", "그것은 …을 드러냈다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:reporting-verb-stress", "speaking"],
          target: "They accused him of breaking the agreement.",
          feedback: fb("acCUSED, aGREEment.", "they acCUSED him of BREAKing the aGREEment", "accuse /əˈkjuːz/.", "She accused me.", "그녀가 나를 비난했다."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:reporting-verb-object-infinitive"], source: "경찰은 운전자들에게 그 도로를 피하라고 경고했다.",
          answers: ["The police warned drivers to avoid the road", "Police warned drivers to avoid the road", "The police warned drivers to avoid that road", "The police warned the drivers to avoid the road", "Police warned drivers to stay away from the road", "The police warned drivers not to use the road"],
          feedback: fb("warn sb to do.", "The police warned drivers to avoid the road.", "warn sb not to do도.", "They warned us not to swim.", "그들은 수영하지 말라고 경고했다."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "reporting-verb-object-infinitive",
      level: "B2",
      title: "Reporting verbs: verb + object + infinitive",
      titleKo: "전달 동사: 동사 + 목적어 + to부정사",
      concept:
        "다른 사람의 명령, 조언, 부탁, 경고를 전할 때 said 대신 그 의도를 담은 동사를 쓰면 훨씬 정확하고 자연스럽습니다. advise, warn, remind, encourage, persuade, invite, order, urge, ask, tell 같은 동사는 '동사 + 사람 + to부정사' 형태로 씁니다. 'You should rest,' the doctor said to me. → The doctor advised me to rest.",
      structure: {
        formulas: [
          "동사 + 사람 + to + 동사원형 → advised me to rest",
          "동사 + 사람 + not to + 동사원형 → warned us not to touch",
          "✗ suggest / explain / say + 사람 + to부정사",
        ],
        parts: [
          { label: "advise, recommend(×)", ko: "조언 (recommend는 이 구조로 잘 쓰지 않음)" },
          { label: "warn, remind", ko: "경고, 상기" },
          { label: "encourage, persuade, urge", ko: "격려, 설득, 촉구" },
          { label: "invite, order, ask, tell", ko: "초대, 명령, 부탁, 지시" },
        ],
        wordOrder: "사람 목적어는 반드시 동사 바로 뒤에 옵니다(advised me to …). 부정은 to 앞에 not을 둡니다(not to go). to not go도 들리지만 시험과 격식 있는 글에서는 not to가 기본입니다.",
      },
      explanation: [
        {
          heading: "said 대신 의도를 담은 동사",
          body:
            "직접 화법을 전달할 때 모든 문장을 'He said that …'으로 바꾸면 말의 의도가 사라집니다. 'Don't go near the edge!'는 명령이자 경고이므로 'He warned me not to go near the edge.'로 전하는 것이 정확합니다. 'Why don't you apply?'처럼 상대를 북돋우는 말은 'She encouraged me to apply.', 'Please come to dinner on Saturday.'는 'They invited us to come to dinner on Saturday.', 'You really must see a doctor.'는 'He urged me to see a doctor.'가 됩니다. 이렇게 동사를 고르면 원래 문장의 Please, must, Don't, Why don't you 같은 표현을 따로 옮기지 않아도 의미가 전달되기 때문에 요약문과 보고서가 간결해집니다.",
        },
        {
          heading: "동사별 의미 차이",
          body:
            "비슷해 보이는 동사들도 뉘앙스가 다릅니다. advise는 전문가나 윗사람의 조언, encourage는 용기를 북돋우는 격려, persuade는 설득에 '성공했다'는 뜻까지 포함하고, urge는 아주 강하게 촉구하는 것입니다. order와 tell은 명령, ask는 부탁, remind는 잊지 않도록 상기시키는 것, warn은 위험을 알리는 것입니다. 예를 들어 'She persuaded him to stay.'라고 하면 그가 실제로 머물렀다는 뜻이지만, 'She tried to persuade him to stay.'나 'She urged him to stay.'라고 하면 그가 머물렀는지는 알 수 없습니다. 상황에 맞는 동사를 고르는 연습이 이 단원의 핵심입니다.",
        },
        {
          heading: "이 구조를 쓸 수 없는 동사",
          body:
            "한국어 화자가 가장 자주 틀리는 것은 suggest, explain, say, recommend를 같은 구조로 쓰는 것입니다. 'She suggested me to go.'는 틀린 문장이고, 'She suggested that I go.' 또는 'She suggested going.'이라고 해야 합니다. explain도 'He explained me the rules.'가 아니라 'He explained the rules to me.' 또는 'He explained (to me) that …'으로 씁니다. say는 사람 목적어를 바로 받지 못하므로 'She said me to wait' 대신 'She told me to wait.'를 씁니다. recommend는 'I recommend that you see a doctor.' 또는 'I recommend seeing a doctor.'가 기본이며, 'recommend sb to do'는 일부 영국 영어에서만 쓰여 피하는 것이 안전합니다.",
        },
      ],
      examples: [
        { en: "The doctor advised me to drink more water.", ko: "의사는 나에게 물을 더 마시라고 조언했다.", note: "advise sb to" },
        { en: "She warned us not to swim after eating.", ko: "그녀는 우리에게 식사 후 수영하지 말라고 경고했다.", note: "warn sb not to" },
        { en: "My friend persuaded me to join the club.", ko: "친구가 나를 설득해 동아리에 가입하게 했다.", note: "persuade = 성공" },
        { en: "The police urged witnesses to come forward.", ko: "경찰은 목격자들에게 나서 달라고 촉구했다.", note: "urge = 강한 요청" },
        { en: "Can you remind me to buy milk?", ko: "우유 사라고 나한테 다시 말해 줄래?", note: "remind sb to" },
        { en: "They invited me to give a talk at the conference.", ko: "그들은 나에게 학회에서 강연해 달라고 요청했다.", note: "invite sb to" },
      ],
      mistakes: [
        { wrong: "She suggested me to take a break.", right: "She suggested that I take a break. / She suggested taking a break.", why: "suggest는 사람 + to부정사를 쓰지 않습니다." },
        { wrong: "He explained me how it works.", right: "He explained to me how it works.", why: "explain + to + 사람." },
        { wrong: "The teacher said us to be quiet.", right: "The teacher told us to be quiet.", why: "say는 사람 목적어를 받지 못합니다. tell을 씁니다." },
        { wrong: "They warned us to not go.", right: "They warned us not to go.", why: "부정은 not to가 기본입니다." },
      ],
      comparison: {
        title: "직접 화법 → 전달 동사",
        headers: ["직접 화법", "전달 동사 문장"],
        rows: [
          { a: "'You should rest.'", b: "He advised me to rest." },
          { a: "'Don't be late!'", b: "She warned us not to be late." },
          { a: "'Come on, you can do it!'", b: "They encouraged me to try." },
          { a: "'Would you like to come?'", b: "She invited me to come." },
        ],
        summary: "의도에 맞는 동사 + 사람 + (not) to부정사. suggest / explain / say는 이 구조 ✗.",
      },
    },
    {
      id: "reporting-verb-gerund-that",
      level: "B2",
      title: "Reporting verbs: -ing, preposition + -ing, that-clause, to-infinitive",
      titleKo: "전달 동사: -ing / 전치사 + -ing / that절 / to부정사",
      concept:
        "전달 동사마다 뒤에 오는 형태가 정해져 있습니다. deny, admit, suggest, recommend는 -ing 또는 that절, accuse sb of, apologise for, insist on, blame sb for, congratulate sb on은 전치사 + -ing, agree, refuse, offer, promise, threaten은 to부정사(사람 목적어 없이)를 씁니다. 동사와 형태를 짝으로 외워 두면 요약문을 정확하게 쓸 수 있습니다.",
      structure: {
        formulas: [
          "deny / admit / suggest / recommend + -ing 또는 that절",
          "accuse sb of / blame sb for / congratulate sb on + -ing",
          "apologise for / insist on / object to + -ing",
          "agree / refuse / offer / promise / threaten + to + 원형",
        ],
        parts: [
          { label: "-ing / that", ko: "deny, admit, suggest, recommend" },
          { label: "동사 + 사람 + 전치사 + -ing", ko: "accuse of, blame for, congratulate on" },
          { label: "동사 + 전치사 + -ing", ko: "apologise for, insist on, object to" },
          { label: "to부정사", ko: "agree, refuse, offer, promise, threaten" },
        ],
        wordOrder: "과거의 일을 분명히 하고 싶으면 having + 과거분사를 쓸 수 있습니다: 'He denied having taken it.' that절에서는 시제 후퇴와 대명사 바꾸기를 적용합니다: 'I'm sorry' → He admitted that he was wrong. suggest / recommend / insist의 that절에는 should + 원형이나 원형(가정법 현재)을 씁니다: 'She insisted that he (should) leave.'",
      },
      explanation: [
        {
          heading: "-ing와 that절을 모두 받는 동사",
          body:
            "deny(부인하다), admit(인정하다), suggest(제안하다), recommend(권하다)는 뒤에 -ing나 that절을 모두 쓸 수 있습니다. 'He denied taking the money.' = 'He denied that he had taken the money.' 'She suggested going by train.' = 'She suggested that we go by train.' -ing는 짧고 간결하며, 주어가 같거나 일반적인 제안일 때 자연스럽습니다. that절은 행동하는 사람이 누구인지 분명히 밝혀야 할 때 씁니다. 이 동사들은 to부정사를 받지 않으므로 'deny to take', 'suggest to go'는 틀립니다. 특히 suggest와 recommend는 '사람 + to부정사' 구조도 쓰지 않는다는 점을 기억하세요.",
        },
        {
          heading: "전치사 + -ing가 오는 동사",
          body:
            "일부 전달 동사는 전치사와 짝을 이루며, 전치사 뒤에는 항상 -ing가 옵니다. 비난과 책임에는 accuse sb of -ing(~했다고 비난하다), blame sb for -ing(~한 것을 탓하다)를 씁니다. 사과에는 apologise (to sb) for -ing, 축하에는 congratulate sb on -ing, 고집에는 insist on -ing, 반대에는 object to -ing를 씁니다. object to의 to는 전치사이므로 'object to paying'처럼 -ing가 옵니다. 'He apologised for being late.' 'They congratulated her on winning the award.' 'I object to working at weekends.' 이 전치사들은 한국어와 대응하지 않기 때문에 동사와 묶어서 하나의 표현으로 외우는 것이 가장 좋습니다.",
        },
        {
          heading: "to부정사가 오는 동사",
          body:
            "agree(동의하다), refuse(거절하다), offer(제안하다), promise(약속하다), threaten(위협하다)은 주어 자신이 할 행동을 말하므로 사람 목적어 없이 바로 to부정사가 옵니다: 'He offered to help.' 'She refused to answer.' 'They threatened to leave.' 'I promised to call.' 여기서 offer me to help처럼 사람을 넣으면 틀립니다(offer는 'offer sb sth'처럼 명사 목적어 두 개는 가능합니다: 'He offered me a drink.'). promise는 'He promised me that he would come.'처럼 사람 + that절도 가능합니다. 요약문을 쓸 때 이 세 그룹(-ing/that, 전치사 + -ing, to부정사)을 구별하면 대부분의 전달 동사를 정확하게 쓸 수 있습니다.",
        },
      ],
      examples: [
        { en: "The minister denied receiving any money.", ko: "장관은 돈을 받은 것을 부인했다.", note: "deny -ing" },
        { en: "She admitted that she had made a mistake.", ko: "그녀는 실수했다는 것을 인정했다.", note: "admit that" },
        { en: "They accused him of lying to the police.", ko: "그들은 그가 경찰에게 거짓말을 했다고 비난했다.", note: "accuse sb of -ing" },
        { en: "He apologised for keeping us waiting.", ko: "그는 우리를 기다리게 한 것에 대해 사과했다.", note: "apologise for -ing" },
        { en: "The company refused to give a refund.", ko: "회사는 환불을 거부했다.", note: "refuse to" },
        { en: "We congratulated her on passing the exam.", ko: "우리는 그녀가 시험에 합격한 것을 축하했다.", note: "congratulate sb on -ing" },
      ],
      mistakes: [
        { wrong: "He denied to know her.", right: "He denied knowing her.", why: "deny는 to부정사를 받지 않습니다." },
        { wrong: "She insisted to pay.", right: "She insisted on paying.", why: "insist on -ing." },
        { wrong: "They accused him for stealing.", right: "They accused him of stealing.", why: "accuse는 of와 짝을 이룹니다." },
        { wrong: "He offered me to drive.", right: "He offered to drive me.", why: "offer to do (사람 목적어 없이)." },
      ],
      comparison: {
        title: "동사와 뒤따르는 형태",
        headers: ["동사", "형태 + 예문"],
        rows: [
          { a: "deny, admit, suggest", b: "-ing / that: He admitted lying." },
          { a: "accuse of, blame for", b: "sb + 전치사 + -ing: She blamed me for losing it." },
          { a: "apologise for, insist on", b: "전치사 + -ing: He insisted on paying." },
          { a: "agree, refuse, offer", b: "to + 원형: They refused to leave." },
        ],
        summary: "동사마다 형태가 정해져 있으므로 '동사 + 형태'를 한 덩어리로 외우세요.",
      },
    },
  ],
  pron: [
    {
      id: "reporting-verb-stress",
      level: "B2",
      title: "Stress on reporting verbs",
      titleKo: "전달 동사의 강세 (deNY, adMIT, recomMEND)",
      sounds: [
        { symbol: "/əˈ…/", label: "약한 첫 음절 + 강한 둘째 음절 (adMIT, acCUSE)" },
        { symbol: "/ˌ…ˈ…/", label: "3음절 동사의 끝 강세 (recomMEND, guaranTEE)" },
        { symbol: "/ˈ…/", label: "예외: 앞 강세 동사 (PROmise, WARN)" },
        { symbol: "/-ˈ…ʃn/", label: "명사 -ion: 바로 앞 음절에 강세 (adMISsion)" },
      ],
      mouth:
        "2음절 전달 동사 대부분은 첫 음절이 약한 /ə/ 또는 /ɪ/이고 둘째 음절에 강세가 옵니다: admit /ədˈmɪt/, deny /dɪˈnaɪ/, insist /ɪnˈsɪst/, accuse /əˈkjuːz/, persuade /pəˈsweɪd/, suggest /səˈdʒest/, object /əbˈdʒekt/. 약한 음절은 입을 거의 벌리지 않고 짧게, 강세 음절은 입을 크게 벌리고 길고 높게 발음합니다.",
      voicing:
        "accuse의 끝 /z/와 refuse의 /z/는 유성음이라 성대를 울려야 합니다. 명사형 refusal /rɪˈfjuːzl/, denial /dɪˈnaɪəl/도 같은 강세를 유지합니다. 과거형 -ed: admitted /ɪd/, denied /d/, insisted /ɪd/, persuaded /ɪd/, accused /d/, apologised /d/.",
      koreanDifficulty:
        "한국어 화자는 첫 음절을 강하게 발음하는 경향이 있어 ADmit, DEny, INsist처럼 말하기 쉽습니다. 그러면 원어민에게는 다른 단어처럼 들리거나 리듬이 어색해집니다. 또 object를 동사(obJECT, 반대하다)와 명사(OBject, 물건)로 구별하지 못하는 경우가 많습니다. 전달 동사를 외울 때 강세 위치까지 함께 외우세요.",
      stress:
        "대부분 뒤 강세: adMIT, deNY, inSIST, acCUSE, perSUADE, sugGEST, obJECT, reFUSE, aGREE, comPLAIN, conFIRM, reVEAL. 앞 강세 예외: PROmise, WARN(1음절), THREATen, OFfer, ORder, URGE. 3~4음절: recomMEND, aPOLogise, enCOURage, conGRATulate, acKNOWledge. 명사: adMISsion, reCOMmendation(→ recommenDAtion), conGRATuLAtions.",
      linking:
        "denied_it → [디나이딧], admitted_it → [어드미티딧], accused_him_of → [어큐즈디머브], insisted_on → [인시스티던]처럼 동사 끝 자음이 뒤의 모음과 이어집니다.",
      intonation:
        "전달문에서 핵심 정보는 보통 전달 동사와 그 내용입니다: 'He deNIED it ↘.' 대조할 때는 동사에 강한 강세를 둡니다: 'He didn't deNY it | he adMITted it ↘.'",
      examples: [
        { word: "admit", ipa: "/ədˈmɪt/", ko: "인정하다" },
        { word: "deny", ipa: "/dɪˈnaɪ/", ko: "부인하다" },
        { word: "insist", ipa: "/ɪnˈsɪst/", ko: "고집하다" },
        { word: "accuse", ipa: "/əˈkjuːz/", ko: "비난하다, 고발하다" },
        { word: "persuade", ipa: "/pəˈsweɪd/", ko: "설득하다" },
        { word: "suggest", ipa: "/səˈdʒest/", ko: "제안하다" },
        { word: "recommend", ipa: "/ˌrekəˈmend/", ko: "추천하다" },
        { word: "apologise", ipa: "/əˈpɒlədʒaɪz/", ko: "사과하다" },
        { word: "promise", ipa: "/ˈprɒmɪs/", ko: "약속하다" },
        { word: "threaten", ipa: "/ˈθretn/", ko: "위협하다" },
        { word: "admission", ipa: "/ədˈmɪʃn/", ko: "인정, 입장" },
        { word: "congratulate", ipa: "/kənˈɡrætʃuleɪt/", ko: "축하하다" },
      ],
    },
  ],
  vocab: [
    {
      id: "allege", word: "allege", ko: "(증거 없이) 주장하다, 혐의를 제기하다", ipa: "/əˈledʒ/", pos: "verb", level: "B2",
      examples: [
        { en: "The newspaper alleged that the mayor had accepted bribes.", ko: "신문은 시장이 뇌물을 받았다고 주장했다." },
        { en: "He is alleged to have stolen the documents.", ko: "그는 서류를 훔친 혐의를 받고 있다." },
      ],
      synonyms: ["claim", "assert"], antonyms: ["deny", "prove"], collocations: ["allege that", "be alleged to", "alleged victim", "allegedly"],
      mistake: "철자 allege (alledge ✗). 형용사 alleged /əˈledʒd/.",
      usage: "아직 증명되지 않은 잘못을 주장할 때. 뉴스·법률 문맥.", register: "격식",
    },
    {
      id: "acknowledge", word: "acknowledge", ko: "인정하다, (받았음을) 알리다", ipa: "/əkˈnɒlɪdʒ/", pos: "verb", level: "B2",
      examples: [
        { en: "The government acknowledged that mistakes had been made.", ko: "정부는 실수가 있었다는 것을 인정했다." },
        { en: "Please acknowledge receipt of this email.", ko: "이 이메일을 받으셨는지 알려 주십시오." },
      ],
      synonyms: ["admit", "accept", "recognise"], antonyms: ["deny", "ignore"], collocations: ["acknowledge that", "acknowledge a mistake", "acknowledge receipt"],
      mistake: "k는 발음 /k/, w는 묵음 아님: ac-KNOW-ledge /əkˈnɒlɪdʒ/.",
      usage: "사실임을 (때로 마지못해) 인정할 때. admit보다 격식.", register: "격식",
    },
    {
      id: "insist", word: "insist", ko: "고집하다, 강력히 주장하다", ipa: "/ɪnˈsɪst/", pos: "verb", level: "B2",
      examples: [
        { en: "She insisted on driving me home.", ko: "그녀는 굳이 나를 집까지 태워 주겠다고 했다." },
        { en: "He insists that he has done nothing wrong.", ko: "그는 아무 잘못도 하지 않았다고 강력히 주장한다." },
      ],
      synonyms: ["demand", "maintain"], antonyms: ["give in", "concede"], collocations: ["insist on -ing", "insist that", "if you insist"],
      mistake: "insist on -ing (insist to ✗).",
      usage: "다른 사람이 반대해도 끝까지 요구하거나 주장할 때.",
    },
    {
      id: "reassure", word: "reassure", ko: "안심시키다", ipa: "/ˌriːəˈʃʊə/", pos: "verb", level: "B2",
      examples: [
        { en: "The pilot reassured passengers that there was no danger.", ko: "조종사는 승객들에게 위험이 없다고 안심시켰다." },
        { en: "I felt reassured after talking to the nurse.", ko: "간호사와 이야기한 뒤 마음이 놓였다." },
      ],
      synonyms: ["calm", "comfort"], antonyms: ["worry", "alarm"], collocations: ["reassure sb that", "feel reassured", "reassuring words"],
      mistake: "reassure + 사람 (reassured that ✗).",
      usage: "걱정하는 사람에게 괜찮다고 말해 마음을 편하게 할 때.",
    },
    {
      id: "dismiss", word: "dismiss", ko: "일축하다, 묵살하다, 해고하다", ipa: "/dɪsˈmɪs/", pos: "verb", level: "B2",
      examples: [
        { en: "She dismissed the idea as unrealistic.", ko: "그녀는 그 생각을 비현실적이라며 일축했다." },
        { en: "He was dismissed for being late too often.", ko: "그는 지각이 잦아 해고되었다." },
      ],
      synonyms: ["reject", "brush aside", "fire"], antonyms: ["accept", "consider"], collocations: ["dismiss A as B", "dismiss a claim", "be dismissed from"],
      mistake: "s 두 개 + s 두 개: di-s-mi-ss.",
      usage: "생각·주장을 진지하게 고려하지 않을 때, 또는 직원을 해고할 때.",
    },
    {
      id: "persuade", word: "persuade", ko: "설득하다", ipa: "/pəˈsweɪd/", pos: "verb", level: "B2",
      examples: [
        { en: "I persuaded my dad to buy a new laptop.", ko: "나는 아빠를 설득해 새 노트북을 사게 했다." },
        { en: "Nothing could persuade her to change her mind.", ko: "어떤 것도 그녀의 마음을 바꾸게 할 수 없었다." },
      ],
      synonyms: ["convince", "talk into"], antonyms: ["dissuade", "discourage"], collocations: ["persuade sb to do", "persuade sb that", "try to persuade"],
      mistake: "persuade sb to do (persuade sb doing ✗). 명사 persuasion.",
      usage: "이유를 대어 다른 사람이 어떤 행동을 하게 만들 때 (성공의 의미 포함).",
    },
    {
      id: "dispute", word: "dispute", ko: "분쟁, 논쟁; 이의를 제기하다", ipa: "/dɪˈspjuːt/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "The two countries have a long-running border dispute.", ko: "두 나라는 오랜 국경 분쟁을 겪고 있다." },
        { en: "Nobody disputes that the plan is expensive.", ko: "그 계획이 비싸다는 것에는 아무도 이의를 제기하지 않는다." },
      ],
      synonyms: ["argument", "conflict", "challenge"], antonyms: ["agreement"], collocations: ["a pay dispute", "in dispute", "settle a dispute"],
      mistake: "a dispute over/about (with sb).",
      usage: "단체·국가·회사 사이의 공식적인 다툼.",
    },
    {
      id: "settlement", word: "settlement", ko: "합의, 해결", ipa: "/ˈsetlmənt/", pos: "noun", level: "B2",
      examples: [
        { en: "The workers accepted the pay settlement.", ko: "노동자들은 임금 합의안을 받아들였다." },
        { en: "They reached an out-of-court settlement.", ko: "그들은 법정 밖 합의에 이르렀다." },
      ],
      synonyms: ["agreement", "deal", "resolution"], antonyms: ["dispute"], collocations: ["reach a settlement", "an out-of-court settlement", "a peace settlement"],
      mistake: "'정착지'의 뜻도 있음. 동사 settle.",
      usage: "분쟁을 끝내기 위한 공식 합의, 특히 법적 합의.",
    },
    {
      id: "breach", word: "breach", ko: "위반; 위반하다", ipa: "/briːtʃ/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "Selling customers' data is a breach of privacy law.", ko: "고객 정보를 파는 것은 개인정보 보호법 위반이다." },
        { en: "The company breached its contract with the supplier.", ko: "그 회사는 공급업체와의 계약을 위반했다." },
      ],
      synonyms: ["violation", "break"], antonyms: ["compliance"], collocations: ["breach of contract", "a data breach", "a security breach", "in breach of"],
      mistake: "breach 자체가 '어기다'이므로 break a breach ✗.",
      usage: "법·계약·규칙을 어기는 것. 보안 침해에도.", register: "격식",
    },
    {
      id: "mediator", word: "mediator", ko: "중재자", ipa: "/ˈmiːdieɪtə/", pos: "noun", level: "B2",
      examples: [
        { en: "A mediator was brought in to end the strike.", ko: "파업을 끝내기 위해 중재자가 투입되었다." },
        { en: "She acted as a mediator between her two friends.", ko: "그녀는 두 친구 사이에서 중재자 역할을 했다." },
      ],
      synonyms: ["go-between", "arbitrator", "negotiator"], antonyms: [], collocations: ["act as a mediator", "an independent mediator"],
      mistake: "meditator(명상하는 사람)와 혼동 주의.",
      usage: "다투는 양측이 합의하도록 돕는 중립적인 사람.",
    },
    {
      id: "lawsuit", word: "lawsuit", ko: "소송", ipa: "/ˈlɔːsuːt/", pos: "noun", level: "B2",
      examples: [
        { en: "The family filed a lawsuit against the hospital.", ko: "가족은 병원을 상대로 소송을 제기했다." },
        { en: "The lawsuit was dropped last week.", ko: "그 소송은 지난주에 취하되었다." },
      ],
      synonyms: ["legal action", "case", "suit"], antonyms: [], collocations: ["file a lawsuit", "drop a lawsuit", "win a lawsuit"],
      mistake: "한 단어 lawsuit. 동사는 sue.",
      usage: "법원에 판단을 요청하는 민사 소송.",
    },
    {
      id: "consensus", word: "consensus", ko: "합의, 의견 일치", ipa: "/kənˈsensəs/", pos: "noun", level: "B2",
      examples: [
        { en: "There is a scientific consensus that the climate is changing.", ko: "기후가 변하고 있다는 데 과학적 합의가 있다." },
        { en: "We couldn't reach a consensus on the budget.", ko: "우리는 예산에 대해 합의에 이르지 못했다." },
      ],
      synonyms: ["agreement", "unanimity"], antonyms: ["disagreement", "dissent"], collocations: ["reach a consensus", "a broad consensus", "a growing consensus"],
      mistake: "철자 consensus (concensus ✗).",
      usage: "집단 전체가 동의하는 의견.",
    },
  ],
};
