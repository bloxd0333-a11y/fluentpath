import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u15";

const TERMS =
  "(연습용 가상 약관) FitLife Gym: Membership Terms and Conditions\n1. Membership. By signing this agreement, you hereby apply for membership of FitLife Gym. Membership is personal to you and may not be transferred to any other person.\n2. Payment. Fees are payable monthly in advance by direct debit. In the event that a payment is not received, we reserve the right to suspend your membership until the outstanding amount has been paid in full.\n3. Minimum term. Unless otherwise stated, all memberships are subject to a minimum term of twelve months. Should you wish to cancel after the minimum term, you must give one month's notice in writing.\n4. Cancellation within 14 days. Pursuant to consumer protection law, if you join online you may cancel within fourteen days of signing up without giving any reason. Failing that, the minimum term set out in clause 3 will apply.\n5. Conduct. Members must comply with all safety rules displayed in the gym. It is essential that every member wipe down equipment after use. FitLife reserves the right to terminate the membership of any member who fails to comply with these rules.\n6. Liability. FitLife shall not be liable for any loss of or damage to personal belongings, unless such loss or damage is caused by our negligence.\n7. Changes. We may amend these terms from time to time, subject to giving members at least thirty days' notice.\nNothing in these terms affects your statutory rights.";

export const c1u15: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Legal and official language", titleKo: "법·공문 어휘",
      objective: "계약서와 공문에서 자주 쓰는 어휘(hereby, pursuant to, stipulate, provision, comply, liable)를 익힙니다.",
      vocabIds: ["hereby", "pursuant-to", "stipulate", "provision", "comply", "liable"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:hereby"], prompt: "I ___ resign from my position as treasurer, with effect from 1 March.",
          options: [
            { text: "hereby", why: "정답. 이 문서로써 (공식 선언)." },
            { text: "hereafter", why: "hereafter는 '이후로'라는 뜻입니다." },
            { text: "nearby", why: "nearby는 '근처에'입니다. '이로써'라고 공식적으로 선언하는 말은 hereby입니다." },
          ],
          answer: 0,
          feedback: fb("hereby = 이로써.", "I hereby resign from my position.", "공식 선언·통지에서.", "I hereby declare", "이로써 선언합니다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:comply"], sentence: "All members must ___ with the safety rules.",
          answers: ["comply"], traps: { complain: "complain은 불평하다입니다.", obey: "obey는 전치사 없이 씁니다 (obey the rules)." },
          feedback: fb("comply with = 준수하다.", "All members must comply with the safety rules.", "명사 compliance.", "comply with regulations", "규정을 준수하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:liable"], prompt: "The company shall not be ___ for any loss of personal belongings.",
          options: [
            { text: "liable", why: "정답. (법적) 책임이 있는." },
            { text: "reliable", why: "reliable은 믿을 수 있는입니다." },
            { text: "likely", why: "likely는 ~할 것 같은입니다." },
          ],
          answer: 0,
          feedback: fb("be liable for = ~에 대해 법적 책임이 있다.", "The company shall not be liable for any loss.", "명사 liability.", "be held liable", "책임을 지게 되다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:stipulate"], sentence: "The contract stipulates the tenant must pay on the first of each month.",
          answers: ["The contract stipulates that the tenant must pay on the first of each month", "The contract stipulates that the tenant pay on the first of each month"],
          feedback: fb("stipulate that + 절 (격식에서 that 생략하지 않음).", "The contract stipulates that the tenant must pay on the first of each month.", "규정하다.", "as stipulated in", "~에 규정된 대로"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:pursuant-to"], sentence: "___ to clause 4, you may cancel within fourteen days.",
          answers: ["Pursuant", "According"], traps: { Persuant: "철자는 pursuant입니다.", Pursuing: "pursue는 추구하다입니다." },
          feedback: fb("pursuant to = ~에 따라 (법률 문체).", "Pursuant to clause 4, you may cancel within fourteen days.", "일반 문체는 under / in accordance with.", "pursuant to section 2", "제2조에 따라"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:provision"], ko: "그 법은 장애인을 위한 특별 조항을 두고 있다.",
          words: ["The", "law", "makes", "special", "provision", "for", "disabled", "people"], answers: ["The law makes special provision for disabled people"],
          feedback: fb("make provision for = ~을 위한 대비·규정을 두다.", "The law makes special provision for disabled people.", "provision = 조항, 대비, 공급.", "a provision of the act", "법의 조항"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:comply", "vocab:liable"], source: "규칙을 준수하지 않는 회원은 손해에 대해 책임을 질 수 있다.",
          answers: ["Members who do not comply with the rules may be liable for damage", "Members who fail to comply with the rules may be liable for damage", "Members who do not comply with the rules may be liable for any damage", "Members who fail to comply with the rules may be held liable for damage", "Members who don't comply with the rules may be liable for damage"],
          feedback: fb("fail to comply with.", "Members who fail to comply with the rules may be liable for damage.", "be liable for.", "fail to comply", "준수하지 않다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "The subjunctive: I suggest that he be", titleKo: "가정법 현재 (명령적 가정법)",
      objective: "요구·제안·필요를 나타내는 동사와 형용사(recommend, insist, demand, essential, vital) 뒤 that절에서 동사원형을 쓰는 가정법 현재(that he be, that she attend)를 정확히 사용합니다.",
      grammarTopicId: "mandative-subjunctive",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:mandative-subjunctive"], prompt: "The committee recommends that the policy ___ reviewed annually.",
          options: [
            { text: "be", why: "정답. recommend that + 동사원형." },
            { text: "is", why: "격식 문체의 요구·권고 that절에서는 동사원형 be를 씁니다." },
            { text: "will be", why: "가정법 현재에는 will을 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("recommend that + 주어 + 동사원형.", "The committee recommends that the policy be reviewed annually.", "수동태 = be + p.p.", "be reviewed", "검토되다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:mandative-subjunctive"], sentence: "It is essential that every member ___ down equipment after use. (wipe)",
          answers: ["wipe", "should wipe"], traps: { wipes: "가정법 현재에서는 3인칭 단수 -s를 붙이지 않습니다.", wiped: "과거형이 아니라 동사원형입니다." },
          feedback: fb("essential that + 동사원형.", "It is essential that every member wipe down equipment.", "영국식은 should wipe도 흔함.", "it is vital that", "~하는 것이 필수적이다"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:mandative-subjunctive"], sentence: "The manager insisted that he attends the meeting.",
          answers: ["The manager insisted that he attend the meeting", "The manager insisted that he should attend the meeting"],
          feedback: fb("insist that + 동사원형 (시제 무관).", "The manager insisted that he attend the meeting.", "과거여도 attend.", "insist that", "~해야 한다고 주장하다"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:mandative-subjunctive"], instruction: "Rewrite using 'We suggest that' + the subjunctive.", source: "Staff should not use personal email for work.",
          answers: ["We suggest that staff not use personal email for work"],
          feedback: fb("부정 = not + 동사원형 (do 없음).", "We suggest that staff not use personal email for work.", "don't use ✗.", "that he not be", "그가 ~하지 않도록"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:mandative-subjunctive"], prompt: "Which sentence is correct in formal English?",
          options: [
            { text: "They demanded that the report be published.", why: "정답." },
            { text: "They demanded that the report was published.", why: "demand that 뒤 요구 내용은 동사원형(be)이나 should be로 씁니다." },
            { text: "They demanded the report to be published.", why: "demand는 목적어 + to부정사 구조를 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("demand that + 동사원형.", "They demanded that the report be published.", "demand sb to ✗.", "demand that", "~을 요구하다"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:mandative-subjunctive"], ko: "모든 지원자가 신분증을 제시하는 것이 필수적이다.",
          words: ["It", "is", "vital", "that", "every", "applicant", "provide", "identification"], answers: ["It is vital that every applicant provide identification"],
          feedback: fb("vital that + 동사원형.", "It is vital that every applicant provide identification.", "provides ✗.", "provide identification", "신분증을 제시하다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:mandative-subjunctive"], source: "위원회는 그 계획을 연기할 것을 권고했다.",
          answers: ["The committee recommended that the plan be postponed", "The committee recommended that the plan should be postponed", "The committee recommended that the plan be delayed", "The committee recommended postponing the plan", "The committee recommended that the plan be put off"],
          feedback: fb("recommend that + be + p.p.", "The committee recommended that the plan be postponed.", "postpone = 연기하다.", "be postponed", "연기되다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: formal pacing and full forms", titleKo: "발음: 격식체 속도와 완전형",
      objective: "공식 발언에서는 축약형 대신 완전형(do not, it is, we will)을 쓰고, 조동사(must, shall, will not)에 강세를 두어 단호하고 신중한 인상을 줍니다.",
      pronunciationId: "formal-full-forms",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:formal-full-forms"], prompt: "In a formal announcement, which is more typical?",
          options: [
            { text: "We will not accept late applications.", why: "정답. 완전형 + not에 강세로 단호함." },
            { text: "We won't accept late applications, yeah?", why: "축약형과 yeah는 비격식입니다." },
            { text: "We'll not accept late apps.", why: "apps는 구어 줄임말이고, 공식 발표에는 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("완전형 = 격식 + 강조.", "we will NOT acCEPT LATE appliCAtions", "not에 강세.", "will not", "~하지 않을 것"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:formal-full-forms", "speaking"],
          target: "Members must not use the equipment without supervision.",
          feedback: fb("must NOT 강세, 천천히.", "MEMbers must NOT USE the eQUIPment | without superVIsion", "규정 발표 톤.", "without supervision", "감독 없이"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:formal-full-forms", "listening"],
          audio: "It is essential that all staff attend the training.",
          options: ["Attendance is required.", "Attendance is optional.", "Only some staff should attend."], answers: ["Attendance is required."],
          feedback: fb("it IS essential = 강한 필수.", "it IS esSENtial | that ALL STAFF atTEND the TRAINing", "완전형 강조.", "attend the training", "교육에 참석하다"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:formal-full-forms"], prompt: "Why might a speaker say 'I do understand your concern' instead of 'I understand your concern'?",
          options: [
            { text: "To emphasise sincerity, with stress on 'do'", why: "정답. 강조의 do." },
            { text: "Because 'understand' needs 'do' in formal English", why: "평서문에 do는 필수가 아니며 강조용입니다." },
            { text: "To ask a question", why: "do가 주어 뒤에 있으므로 의문문이 아닙니다. 동사 앞의 do는 '정말로'라고 강조합니다." },
          ],
          answer: 0,
          feedback: fb("강조의 do + 강세.", "i DO underSTAND your conCERN", "진심을 강조.", "I do appreciate", "정말 감사드립니다"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:formal-full-forms", "speaking"],
          target: "The board has decided that the proposal shall be approved.",
          feedback: fb("shall은 격식 법률 문체.", "the BOARD has deCIDed | that the proPOsal shall be apPROVED", "결정 발표는 천천히.", "shall be approved", "승인될 것이다"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:formal-full-forms", "listening"],
          audio: "We do not anticipate any further delays.",
          answers: ["We do not anticipate any further delays.", "We do not anticipate any further delays"],
          feedback: fb("do not 완전형.", "we do NOT anTICipate any FURther deLAYS", "anticipate = 예상하다.", "further delays", "추가 지연"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Make formal recommendations", titleKo: "말하기: 공식 권고",
      objective: "회의나 공식 자리에서 가정법 현재와 격식 표현으로 권고안을 발표합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:mandative-subjunctive"],
          target: "We recommend that the company introduce flexible working hours.",
          feedback: fb("recommend that + 동사원형.", "we RECoMMEND that the COMpany introDUCE FLEXible WORKing HOURS", "introduces ✗.", "flexible working", "유연 근무"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mandative-subjunctive"],
          target: "Chair: What does your team recommend regarding remote work?", promptKo: "recommend/suggest/propose that + 동사원형으로 권고하세요.",
          requirements: [
            { pattern: "\\b(recommend|suggest|propose|advise)\\b that\\b", label: "recommend that …" },
          ],
          feedback: fb("공식 권고.", "We recommend that staff be allowed to work from home two days a week.", "be allowed.", "be allowed to", "~하도록 허용되다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mandative-subjunctive"],
          target: "Chair: Is there anything that must happen first?", promptKo: "It is essential/vital/important that …으로 전제 조건을 말하세요.",
          requirements: [
            { pattern: "\\bit is (essential|vital|important|crucial|imperative|necessary) that\\b", label: "It is essential that …" },
          ],
          feedback: fb("It is essential that + 동사원형.", "It is essential that managers receive training before the policy starts.", "receives ✗.", "receive training", "교육을 받다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:stakeholder"],
          target: "Board member: Have you consulted the people affected?", promptKo: "stakeholders / consult / feedback 등의 어휘로 답하세요.",
          requirements: [
            { pattern: "\\b(stakeholders?|consulted|consultation|feedback|survey)\\b", label: "협의 어휘" },
          ],
          feedback: fb("이해관계자 협의.", "Yes, we consulted all key stakeholders, including staff representatives.", "consult = 협의하다.", "key stakeholders", "주요 이해관계자"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which closing is most appropriate for a formal recommendation?",
          options: [
            { text: "We therefore propose that the board approve the plan at its next meeting.", why: "정답. 명확한 제안 + 가정법 현재." },
            { text: "So yeah, just do it, I guess.", why: "비격식이고 모호합니다." },
            { text: "Whatever you decide is fine with us.", why: "권고의 목적을 흐립니다." },
          ],
          answer: 0,
          feedback: fb("therefore + propose that.", "We therefore propose that the board approve the plan.", "approves ✗.", "at its next meeting", "다음 회의에서"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Policy vocabulary", titleKo: "정책 어휘",
      objective: "정책과 행정에 쓰는 어휘(mandate, stakeholder, scrutiny, initiative, incentive, statutory)를 익힙니다.",
      vocabIds: ["mandate", "stakeholder", "scrutiny", "initiative", "incentive", "statutory"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:stakeholder"], prompt: "Before changing the policy, we must consult all ___: staff, customers and suppliers.",
          options: [
            { text: "stakeholders", why: "정답. 이해관계자." },
            { text: "shareholders", why: "shareholder는 주주로, 범위가 더 좁습니다." },
            { text: "householders", why: "householders는 '집주인, 세대주'입니다. 직원, 고객, 공급업체처럼 이해가 걸린 사람은 stakeholders입니다." },
          ],
          answer: 0,
          feedback: fb("stakeholder = 이해관계자.", "We must consult all stakeholders.", "shareholder와 구별.", "key stakeholders", "주요 이해관계자"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:incentive"], sentence: "The tax cut is designed to give businesses an ___ to invest.",
          answers: ["incentive"], traps: { incident: "incident는 사건입니다.", intensive: "intensive는 집중적인입니다." },
          feedback: fb("incentive to + 동사 = ~할 유인.", "The tax cut gives businesses an incentive to invest.", "반대 disincentive.", "a financial incentive", "금전적 유인"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:scrutiny"], prompt: "The new law will be subject to close ___ by Parliament.",
          options: [
            { text: "scrutiny", why: "정답. 면밀한 검토." },
            { text: "security", why: "security는 '보안'입니다. 꼼꼼하게 따져 보는 '정밀 검토'는 scrutiny입니다." },
            { text: "society", why: "society는 '사회'입니다. 꼼꼼하게 따져 보는 '정밀 검토'는 scrutiny입니다." },
          ],
          answer: 0,
          feedback: fb("scrutiny = 면밀한 조사.", "The law will be subject to close scrutiny.", "동사 scrutinise.", "under scrutiny", "감시를 받는"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:statutory"], sentence: "Employees are entitled to statuary sick pay.",
          answers: ["Employees are entitled to statutory sick pay"],
          feedback: fb("statutory(법정의) / statuary(조각상).", "Employees are entitled to statutory sick pay.", "철자 주의.", "statutory rights", "법적 권리"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:initiative"], sentence: "The council launched a new ___ to reduce plastic waste.",
          answers: ["initiative", "scheme", "programme", "program", "campaign"], traps: { initial: "initial은 처음의입니다.", initiation: "initiation은 입회식·개시입니다." },
          feedback: fb("launch an initiative = 계획을 시작하다.", "The council launched a new initiative.", "take the initiative = 주도하다.", "launch an initiative", "새 계획을 시작하다"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:mandate"], ko: "정부는 개혁을 추진할 국민적 위임을 받았다.",
          words: ["The", "government", "has", "a", "clear", "mandate", "for", "reform"], answers: ["The government has a clear mandate for reform"],
          feedback: fb("a mandate for/to = 위임, 권한.", "The government has a clear mandate for reform.", "선거로 얻은 권한.", "a clear mandate", "분명한 권한"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:incentive", "vocab:initiative"], source: "그 계획은 기업들에게 직원을 훈련할 유인을 제공한다.",
          answers: ["The initiative gives businesses an incentive to train their staff", "The initiative gives companies an incentive to train their staff", "The initiative provides businesses with an incentive to train their staff", "The initiative gives businesses an incentive to train staff", "The scheme gives businesses an incentive to train their staff"],
          feedback: fb("give sb an incentive to do.", "The initiative gives businesses an incentive to train their staff.", "provide sb with.", "an incentive to", "~할 유인"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Formal conditions in official texts", titleKo: "공문의 조건 표현",
      objective: "약관과 공문에서 조건을 나타내는 격식 표현(in the event that, in the event of, unless otherwise stated, failing that, subject to, on condition that)을 정확히 사용합니다.",
      grammarTopicId: "official-conditions",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:official-conditions"], prompt: "___ fire, do not use the lifts.",
          options: [
            { text: "In the event of", why: "정답. in the event of + 명사." },
            { text: "In the event that", why: "in the event that 뒤에는 절이 와야 합니다." },
            { text: "In case that", why: "in case that은 쓰지 않으며, 의미도 '대비하여'입니다." },
          ],
          answer: 0,
          feedback: fb("in the event of + 명사 / in the event that + 절.", "In the event of fire, do not use the lifts.", "공식 안내문.", "in the event of an emergency", "비상시에"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:official-conditions"], sentence: "___ otherwise stated, all prices include VAT.",
          answers: ["Unless"], traps: { If: "If otherwise stated는 '달리 명시되면'으로 의미가 반대입니다.", Except: "Except otherwise stated는 쓰지 않는 표현입니다." },
          feedback: fb("unless otherwise stated = 달리 명시되지 않는 한.", "Unless otherwise stated, all prices include VAT.", "약관 정형 표현.", "unless otherwise agreed", "달리 합의하지 않는 한"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:official-conditions"], sentence: "In the event that a payment will not be received, your membership may be suspended.",
          answers: ["In the event that a payment is not received, your membership may be suspended"],
          feedback: fb("조건절은 현재 시제.", "In the event that a payment is not received, …", "will ✗.", "in the event that", "~하는 경우"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:official-conditions"], instruction: "Rewrite using 'subject to'.", source: "The offer is valid only if stock is available.",
          answers: ["The offer is subject to availability", "The offer is subject to stock availability", "The offer is valid subject to availability", "The offer is subject to the availability of stock"],
          feedback: fb("subject to + 명사 = ~을 조건으로.", "The offer is subject to availability.", "광고·약관 정형 표현.", "subject to change", "변경될 수 있음"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:official-conditions"], prompt: "Please pay within 14 days. ___, a late fee will be charged.",
          options: [
            { text: "Failing that", why: "정답. 그렇지 않으면 (격식)." },
            { text: "Failing", why: "Failing만으로는 앞 문장을 가리키지 못합니다. Failing that/which." },
            { text: "Unless", why: "Unless는 뒤에 절이 필요한 접속사입니다." },
          ],
          answer: 0,
          feedback: fb("failing that = 그렇게 하지 않으면.", "Please pay within 14 days. Failing that, a late fee will be charged.", "otherwise보다 격식.", "failing which", "그렇지 않을 경우"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:official-conditions"], ko: "대출은 3개월 안에 상환한다는 조건으로 승인되었다.",
          words: ["The", "loan", "was", "approved", "on", "condition", "that", "it", "is", "repaid", "within", "three", "months"], answers: ["The loan was approved on condition that it is repaid within three months"],
          feedback: fb("on condition that = ~라는 조건으로.", "The loan was approved on condition that it is repaid within three months.", "on the condition that도 가능.", "on condition that", "~라는 조건으로"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:official-conditions"], source: "가격은 사전 통지 없이 변경될 수 있다.",
          answers: ["Prices are subject to change without notice", "Prices are subject to change without prior notice", "Prices may change without notice", "Prices may be changed without prior notice", "Prices are subject to change without advance notice"],
          feedback: fb("subject to change.", "Prices are subject to change without notice.", "약관 정형 표현.", "without prior notice", "사전 통지 없이"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: terms and conditions", titleKo: "읽기: 약관",
      objective: "연습용 가상 헬스장 회원 약관을 읽고, 격식 조건 표현과 법률 어휘를 통해 권리와 의무를 정확히 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:official-conditions"], passage: TERMS, question: "What can happen if a payment is not received?",
          options: [
            { text: "The membership may be suspended until the debt is paid", why: "정답. 2조." },
            { text: "The member is fined twice the amount", why: "벌금을 두 배로 물린다는 말은 없습니다. reserve the right to 뒤의 suspend your membership이 답입니다." },
            { text: "Nothing happens", why: "2항의 In the event that 뒤에 회원 자격을 정지할 수 있다고 나옵니다." },
          ],
          answer: 0,
          feedback: fb("In the event that … we reserve the right to suspend …", "we reserve the right to suspend your membership", "reserve the right = 권리를 보유하다.", "reserve the right to", "~할 권리를 가지다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:official-conditions"], passage: TERMS, question: "How long is the minimum term, unless stated otherwise?",
          options: [
            { text: "Twelve months", why: "정답. 3조." },
            { text: "One month", why: "1개월은 해지 통지 기간입니다." },
            { text: "Fourteen days", why: "14일은 온라인 가입 철회 기간입니다." },
          ],
          answer: 0,
          feedback: fb("Unless otherwise stated …", "all memberships are subject to a minimum term of twelve months", "subject to.", "minimum term", "최소 약정 기간"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:pursuant-to"], passage: TERMS, question: "Who can cancel within fourteen days without a reason?",
          options: [
            { text: "People who joined online", why: "정답. 4조." },
            { text: "Every member at any time", why: "14일 취소는 if you join online, 온라인 가입자만 됩니다. 나머지는 12개월 최소 기간을 지킵니다." },
            { text: "Only members who are injured", why: "부상은 조건이 아닙니다. 이유를 말할 필요도 없고, 온라인으로 가입했으면 됩니다." },
          ],
          answer: 0,
          feedback: fb("if you join online.", "if you join online you may cancel within fourteen days", "Pursuant to = ~에 따라.", "cooling-off period", "청약 철회 기간"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:mandative-subjunctive"], passage: TERMS, question: "In 'It is essential that every member wipe down equipment', why is it 'wipe' and not 'wipes'?",
          options: [
            { text: "It is the subjunctive after 'essential that'", why: "정답." },
            { text: "It is a spelling mistake", why: "격식 문체의 올바른 가정법 현재입니다." },
            { text: "Because 'every member' is plural", why: "every member는 단수입니다. 가정법이라 동사원형." },
          ],
          answer: 0,
          feedback: fb("essential that + 동사원형.", "It is essential that every member wipe down equipment.", "가정법 현재.", "wipe down", "닦다"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:liable"], passage: TERMS, question: "When is the gym responsible for lost belongings?",
          options: [
            { text: "Only if the loss is caused by the gym's negligence", why: "정답. 6조." },
            { text: "Always", why: "shall not be liable, 원칙적으로 책임지지 않습니다. unless 뒤의 negligence일 때만 책임집니다." },
            { text: "Never, under any circumstances", why: "unless … negligence라는 예외가 있습니다." },
          ],
          answer: 0,
          feedback: fb("shall not be liable … unless …", "unless such loss or damage is caused by our negligence", "negligence = 과실.", "negligence", "과실, 부주의"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:statutory"], passage: TERMS, question: "What does the final sentence mean?",
          options: [
            { text: "The terms cannot remove the rights the law gives you", why: "정답." },
            { text: "You have no rights as a member", why: "Nothing … affects는 '어떤 것도 건드리지 않는다'는 뜻입니다. 법이 준 권리는 그대로 남습니다." },
            { text: "The gym may change the law", why: "체육관이 바꿀 수 있는 것은 약관(terms)입니다. 법이 준 권리(statutory rights)는 바꿀 수 없습니다." },
          ],
          answer: 0,
          feedback: fb("statutory rights = 법정 권리.", "Nothing in these terms affects your statutory rights.", "약관 정형 문구.", "statutory rights", "법적 권리"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a board meeting", titleKo: "듣기: 이사회",
      objective: "연습용 가상 이사회 회의를 듣고, 결정·권고·조건을 나타내는 격식 표현을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:mandative-subjunctive"],
          audio: "(practice scenario) The finance committee has recommended that the dividend be held at last year's level.",
          options: ["The dividend should stay the same as last year.", "The dividend should be doubled.", "The dividend should be cancelled."], answers: ["The dividend should stay the same as last year."],
          feedback: fb("be held at = ~에서 유지되다.", "recommended that the DIVidend be HELD at last YEAR'S LEVel", "가정법 현재.", "dividend", "배당금"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:official-conditions"],
          audio: "The acquisition is subject to approval by the regulator.",
          answers: ["The acquisition is subject to approval by the regulator.", "The acquisition is subject to approval by the regulator"],
          feedback: fb("subject to approval.", "the acquiSItion is SUBject to apPROVal by the REGulator", "인수 = acquisition.", "subject to approval", "승인을 조건으로"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:were-to-but-for"],
          audio: "Were it not for the strong pound, our profits would have been higher.",
          options: ["The strong pound reduced profits.", "The strong pound increased profits.", "The pound had no effect."], answers: ["The strong pound reduced profits."],
          feedback: fb("Were it not for = ~이 아니었다면.", "WERE it NOT for the STRONG POUND | our PROFits would have been HIGHer", "가정 → 실제는 반대.", "a strong currency", "강세 통화"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:scrutiny"],
          audio: "All major decisions will be subject to independent scrutiny.",
          answers: ["All major decisions will be subject to independent scrutiny.", "All major decisions will be subject to independent scrutiny"],
          feedback: fb("independent scrutiny.", "ALL MAjor deCIsions will be SUBject to indePENdent SCRUtiny", "강세 SCRU-.", "independent scrutiny", "독립적 검토"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:were-to-but-for"],
          audio: "If the regulator were to reject the deal, we would need to rethink our strategy.",
          options: ["Rejection is possible but not expected.", "The regulator has already rejected the deal.", "The deal is certain to be approved."], answers: ["Rejection is possible but not expected."],
          feedback: fb("were to = 가능성이 낮은 가정.", "if the REGulator were to reJECT the DEAL", "가설적 상황.", "were to", "만약 ~한다면"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mandative-subjunctive"],
          target: "Chair: Does anyone wish to propose a motion?", promptKo: "I propose that + 동사원형으로 안건을 제안하세요.",
          requirements: [
            { pattern: "\\b(i|we) (propose|move|recommend|suggest) that\\b", label: "I propose that …" },
          ],
          feedback: fb("동의 제출.", "I propose that the board approve the budget as presented.", "move that도 회의 용어.", "propose a motion", "안건을 발의하다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a policy proposal", titleKo: "쓰기: 정책 제안서",
      objective: "기관이나 회사에 제출하는 정책 제안서를 씁니다. 배경, 제안, 조건, 기대 효과를 가정법 현재와 격식 조건 표현으로 정리합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence best states the purpose of a policy proposal?",
          options: [
            { text: "The purpose of this proposal is to recommend that the university introduce a four-day week for administrative staff.", why: "정답. 목적 + 권고를 명확히." },
            { text: "I think maybe we could do something about work.", why: "모호하고 비격식입니다." },
            { text: "Everyone knows the current system is terrible.", why: "근거 없는 과장입니다." },
          ],
          answer: 0,
          feedback: fb("목적 진술.", "The purpose of this proposal is to recommend that …", "첫 문단에 핵심.", "the purpose of this proposal", "본 제안의 목적"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:mandative-subjunctive"], instruction: "Rewrite formally using 'It is recommended that'.", source: "We think the trial should run for six months.",
          answers: ["It is recommended that the trial run for six months", "It is recommended that the trial should run for six months", "It is recommended that the trial be run for six months"],
          feedback: fb("비인칭 + 가정법 현재.", "It is recommended that the trial run for six months.", "runs ✗.", "a pilot scheme", "시범 사업"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:mandative-subjunctive", "grammar:official-conditions", "grammar:were-to-but-for"],
          prompt: "Write a policy proposal (150–190 words) recommending a change at your school, university or workplace.",
          promptKo: "학교·대학·직장에 변화를 권고하는 정책 제안서를 150~190단어로 쓰세요. 가정법 현재(recommend/propose/essential that + 동사원형) 2회 이상, 격식 조건 표현(subject to / in the event that / unless / on condition that) 1회 이상, were to 또는 were it not for 1회 이상, 정책 어휘(stakeholder, incentive, initiative 등)를 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(recommend|propose|suggest|essential|vital|important|insist)\\w* that\\b[\\s\\S]*\\b(recommend|propose|suggest|essential|vital|important|insist)\\w* that\\b", label: "가정법 현재 2회" },
            { pattern: "\\b(subject to|in the event (that|of)|unless|on condition that|provided that|failing that)\\b", label: "격식 조건 표현" },
            { pattern: "\\bwere to\\b|\\bwere it not for\\b|\\bif it were not for\\b", label: "were to / were it not for" },
            { pattern: "\\b(stakeholders?|incentives?|initiatives?|scrutiny|mandate|statutory)\\b", label: "정책 어휘" },
          ],
          sample: "Proposal: A four-day week for administrative staff\nThe purpose of this proposal is to recommend that the university introduce a four-day working week for administrative staff on a trial basis.\nBackground\nStaff surveys have shown rising levels of stress, and the number of sick days has increased over the past two years. Were it not for the dedication of our staff, many services would already be under serious pressure.\nProposal\nWe propose that staff work the same number of hours over four days instead of five. It is essential that every office remain open from Monday to Friday, so teams would agree a rota among themselves. The trial would run for six months, subject to approval by the finance committee.\nConditions and review\nIn the event that service levels fall, the trial will be stopped. All stakeholders, including students, will be invited to give feedback.\nExpected benefits\nIf the university were to adopt this initiative permanently, it would provide a strong incentive for talented people to stay, and could reduce recruitment costs.",
          feedback: fb("목적 → 배경 → 제안 → 조건 → 효과.", "We propose that staff work the same number of hours over four days.", "소제목으로 구조화.", "on a trial basis", "시범적으로"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "were to and if it were not for", titleKo: "were to 가정과 if it were not for",
      objective: "가능성이 낮은 미래를 가정하는 if … were to와, 어떤 요인이 없었다면 결과가 달랐을 것임을 나타내는 if it were not for / if it had not been for / but for를 구별해 사용합니다.",
      grammarTopicId: "were-to-but-for",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:were-to-but-for"], prompt: "If the company ___ close the factory, hundreds of jobs would be lost.",
          options: [
            { text: "were to", why: "정답. 가능성이 낮은 미래 가정." },
            { text: "will", why: "if절에는 will을 쓰지 않으며, would와도 맞지 않습니다." },
            { text: "is to", why: "is to는 예정·의무로, would와 함께 쓰는 가정이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("If + 주어 + were to + 동사원형, … would.", "If the company were to close the factory, hundreds of jobs would be lost.", "주어가 단수여도 were.", "were to happen", "일어난다면"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:were-to-but-for"], sentence: "If it ___ not for your help, I would never have finished.",
          answers: ["had been", "were"], traps: { was: "격식 가정에서는 were, 또는 과거 결과는 had been.", is: "가정법이므로 현재형을 쓰지 않습니다." },
          feedback: fb("과거 결과 → if it had not been for.", "If it had not been for your help, I would never have finished.", "현재 결과면 were not for.", "if it hadn't been for", "~이 없었더라면"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:were-to-but-for"], sentence: "If it was not for the rain, we would be outside now.",
          answers: ["If it were not for the rain, we would be outside now", "If it weren't for the rain, we would be outside now", "Were it not for the rain, we would be outside now"],
          feedback: fb("격식에서는 were.", "If it were not for the rain, we would be outside now.", "구어 was는 비격식.", "were it not for", "~이 아니라면"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:were-to-but-for"], instruction: "Rewrite using 'But for'.", source: "If it had not been for the loan, the business would have failed.",
          answers: ["But for the loan, the business would have failed"],
          feedback: fb("But for + 명사 = ~이 없었다면.", "But for the loan, the business would have failed.", "가장 간결한 격식 형태.", "but for", "~이 없었다면"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:were-to-but-for"], prompt: "Which sentence suggests the event is unlikely?",
          options: [
            { text: "If interest rates were to rise, many people would struggle.", why: "정답. were to = 가능성 낮은 가정." },
            { text: "If interest rates rise, many people will struggle.", why: "현실적인 가능성(1조건)으로 표현한 문장입니다." },
            { text: "When interest rates rise, many people will struggle.", why: "when은 일어날 것을 전제로 합니다." },
          ],
          answer: 0,
          feedback: fb("were to = 가정 강조.", "If interest rates were to rise, many people would struggle.", "if/when과 비교.", "struggle", "어려움을 겪다"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:were-to-but-for"], ko: "만약 그 계획이 실패한다면, 누가 책임을 지겠는가?",
          words: ["If", "the", "plan", "were", "to", "fail,", "who", "would", "be", "responsible?"], answers: ["If the plan were to fail, who would be responsible?"],
          feedback: fb("were to + 동사원형.", "If the plan were to fail, who would be responsible?", "질문에도 사용.", "be responsible", "책임을 지다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:were-to-but-for"], source: "인터넷이 없다면 우리 사업은 존재하지 않을 것이다.",
          answers: ["If it were not for the internet, our business would not exist", "If it weren't for the internet, our business wouldn't exist", "Were it not for the internet, our business would not exist", "But for the internet, our business would not exist", "Without the internet, our business would not exist"],
          feedback: fb("현재 사실의 반대.", "If it were not for the internet, our business would not exist.", "were it not for도 가능.", "were it not for", "~이 없다면"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 15 exam", titleKo: "15단원 시험",
      objective: "C1 15단원의 법·정책 어휘, 가정법 현재, 공문 조건 표현, were to / if it were not for, 완전형 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:mandative-subjunctive"], prompt: "The doctor insisted that she ___ in bed for a week.",
          options: [
            { text: "stay", why: "정답." },
            { text: "stays", why: "insist that + 동사원형이므로 -s를 붙이지 않습니다." },
            { text: "stayed", why: "과거여도 that절은 동사원형." },
          ],
          answer: 0,
          feedback: fb("insist that + 동사원형.", "The doctor insisted that she stay in bed.", "시제 무관.", "stay in bed", "누워 있다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:official-conditions"], sentence: "In the ___ of an emergency, call 119.",
          answers: ["event", "case"], traps: { events: "in the event of는 단수 event.", eventual: "형용사입니다." },
          feedback: fb("in the event of.", "In the event of an emergency, call 119.", "in case of도 가능.", "in the event of", "~의 경우에"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:were-to-but-for"], sentence: "If he would were to resign, the party would collapse.",
          answers: ["If he were to resign, the party would collapse", "Were he to resign, the party would collapse"],
          feedback: fb("If + 주어 + were to.", "If he were to resign, the party would collapse.", "would 중복 ✗.", "were he to", "그가 ~한다면"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:mandative-subjunctive"], instruction: "Rewrite with 'It is essential that' + the subjunctive.", source: "Every visitor must sign in at reception.",
          answers: ["It is essential that every visitor sign in at reception", "It is essential that every visitor should sign in at reception"],
          feedback: fb("essential that + 동사원형.", "It is essential that every visitor sign in at reception.", "signs ✗.", "sign in", "서명하고 들어오다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:comply"], prompt: "Companies that fail to ___ with the new rules will be fined.",
          options: [
            { text: "comply", why: "정답." },
            { text: "complete", why: "complete with는 '~을 갖춘'으로 의미가 다릅니다." },
            { text: "compete", why: "compete with는 경쟁하다입니다." },
          ],
          answer: 0,
          feedback: fb("comply with.", "Companies that fail to comply with the new rules will be fined.", "명사 compliance.", "be fined", "벌금을 물다"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: TERMS, question: "What must the gym do before changing the terms?",
          options: [
            { text: "Give members at least thirty days' notice", why: "정답. 7조." },
            { text: "Ask every member to sign again", why: "다시 서명받는다는 말은 없습니다. subject to giving 뒤의 thirty days' notice가 조건입니다." },
            { text: "Nothing; it can change them at any time", why: "subject to giving notice라는 조건이 있습니다." },
          ],
          answer: 0,
          feedback: fb("subject to giving notice.", "subject to giving members at least thirty days' notice", "조건 표현.", "give notice", "통지하다"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:formal-full-forms"],
          audio: "The company will not tolerate any form of harassment.",
          options: ["Harassment is strictly forbidden.", "Some harassment is acceptable.", "The company has no policy."], answers: ["Harassment is strictly forbidden."],
          feedback: fb("will NOT 강조.", "the COMpany will NOT TOLerate ANy FORM of HARassment", "완전형 = 단호.", "tolerate", "용인하다"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:stakeholder"], ko: "모든 이해관계자가 협의 과정에 참여해야 한다.",
          words: ["All", "stakeholders", "should", "be", "involved", "in", "the", "consultation", "process"], answers: ["All stakeholders should be involved in the consultation process"],
          feedback: fb("be involved in.", "All stakeholders should be involved in the consultation process.", "consultation = 협의.", "consultation process", "협의 과정"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:were-to-but-for"], prompt: "___ the volunteers, the festival could not have taken place.",
          options: [
            { text: "But for", why: "정답. ~이 없었다면." },
            { text: "Except", why: "except는 '~을 제외하고'입니다." },
            { text: "Despite", why: "despite는 '~에도 불구하고'입니다." },
          ],
          answer: 0,
          feedback: fb("But for + 명사 + could not have p.p.", "But for the volunteers, the festival could not have taken place.", "과거 가정.", "take place", "개최되다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:mandative-subjunctive", "vocab:scrutiny"], source: "우리는 그 법안이 면밀히 검토될 것을 요구한다.",
          answers: ["We demand that the bill be carefully scrutinised", "We demand that the bill be carefully scrutinized", "We demand that the bill be subject to close scrutiny", "We demand that the bill be closely scrutinised", "We demand that the bill should be carefully scrutinised"],
          feedback: fb("demand that + be + p.p.", "We demand that the bill be carefully scrutinised.", "scrutinise = 면밀히 검토하다.", "close scrutiny", "면밀한 검토"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "mandative-subjunctive",
      level: "C1",
      title: "The subjunctive: I suggest that he be",
      titleKo: "가정법 현재 (명령적 가정법)",
      concept:
        "요구, 제안, 권고, 필요를 나타내는 동사(recommend, suggest, propose, insist, demand, request)와 형용사(essential, vital, important, necessary, imperative) 뒤의 that절에서는 주어와 시제에 관계없이 동사원형을 씁니다. 이것을 가정법 현재 또는 명령적 가정법(mandative subjunctive)이라 합니다. 'The committee recommends that the policy be reviewed', 'It is essential that every member wipe down equipment'. 영국 영어에서는 should + 동사원형도 흔히 씁니다.",
      structure: {
        formulas: [
          "recommend/suggest/propose/insist/demand + that + 주어 + 동사원형",
          "It is essential/vital/important/imperative + that + 주어 + 동사원형",
          "부정: that + 주어 + not + 동사원형",
          "수동: that + 주어 + be + 과거분사",
          "영국식 대안: that + 주어 + should + 동사원형",
        ],
        parts: [
          { label: "trigger", ko: "요구·제안 동사 또는 필요 형용사" },
          { label: "base form", ko: "3인칭 -s 없음, 과거형 없음 (be, attend, stay)" },
          { label: "negative", ko: "not + 동사원형 (do 조동사 없음)" },
        ],
        wordOrder: "부정은 do를 쓰지 않고 not을 동사원형 앞에 둡니다: 'We suggest that staff not use personal email.' 수동태는 be + 과거분사: 'that the report be published'. 주절이 과거여도 that절의 동사는 바뀌지 않습니다: 'She insisted that he attend.' suggest와 recommend는 that절 대신 동명사(-ing)도 가능합니다: 'He recommended postponing the plan.'",
      },
      explanation: [
        {
          heading: "왜 동사원형을 쓰는가",
          body:
            "'The manager insisted that he attends the meeting'은 한국인 학습자가 매우 자주 쓰는 문장이지만 격식 영어에서는 'that he attend'가 맞습니다. 이 that절은 사실을 보고하는 것이 아니라 '일어나야 할 일'을 나타내기 때문에, 시제나 주어에 따라 변하지 않는 동사원형을 씁니다. 그래서 주절이 과거(insisted)여도, 주어가 3인칭 단수(he)여도 attend 그대로입니다. 미국 영어와 법률·공식 문서에서는 이 형태가 표준이고, 영국 영어에서는 'that he should attend'도 똑같이 자연스럽습니다. 'that he attends'는 영국 구어에서 들리기도 하지만, 시험과 격식 문서에서는 피하는 것이 안전합니다.",
        },
        {
          heading: "부정과 수동태",
          body:
            "가정법 현재의 부정형은 do 조동사 없이 not을 동사원형 앞에 둡니다. 'We suggest that staff not use personal email for work'(O), 'that staff don't use'(X). be동사도 마찬가지로 'It is important that the data not be shared'처럼 씁니다. 수동태는 'be + 과거분사' 형태로, 'The committee recommends that the policy be reviewed annually', 'They demanded that the report be published'처럼 씁니다. 이때 is나 was를 쓰면 틀립니다. 수동형 가정법은 정책 제안서, 회의록, 판결문 등에서 특히 자주 보입니다.",
        },
        {
          heading: "자주 쓰는 동사·형용사와 다른 구조",
          body:
            "가정법 현재를 이끄는 동사에는 recommend, suggest, propose, insist, demand, request, require, urge, ask(격식)가 있고, 형용사에는 essential, vital, crucial, important, necessary, imperative, desirable가 있습니다. 명사(the recommendation that …, the requirement that …)도 같은 구조를 씁니다. 주의할 점은 demand와 suggest가 '목적어 + to부정사' 구조를 쓰지 않는다는 것입니다. 'They demanded the report to be published'나 'I suggest you to go'는 틀리고, 'They demanded that the report be published', 'I suggest (that) you go'가 맞습니다. 반면 recommend와 suggest는 동명사도 가능해 'I recommend leaving early'라고 할 수 있습니다.",
        },
      ],
      examples: [
        { en: "The committee recommends that the policy be reviewed annually.", ko: "위원회는 그 정책을 매년 검토할 것을 권고한다.", note: "be + p.p." },
        { en: "It is essential that every member wipe down equipment after use.", ko: "모든 회원은 사용 후 기구를 닦는 것이 필수적이다.", note: "essential that" },
        { en: "The manager insisted that he attend the meeting.", ko: "관리자는 그가 회의에 참석해야 한다고 주장했다.", note: "과거여도 attend" },
        { en: "We suggest that staff not use personal email for work.", ko: "직원들이 업무에 개인 이메일을 사용하지 않을 것을 제안합니다.", note: "not + 동사원형" },
        { en: "They demanded that the report be published.", ko: "그들은 보고서를 공개하라고 요구했다.", note: "demand that" },
        { en: "It is vital that every applicant provide identification.", ko: "모든 지원자가 신분증을 제시하는 것이 필수적이다.", note: "vital that" },
      ],
      mistakes: [
        { wrong: "The manager insisted that he attends the meeting.", right: "The manager insisted that he attend the meeting.", why: "가정법 현재는 동사원형." },
        { wrong: "We suggest that staff don't use personal email.", right: "We suggest that staff not use personal email.", why: "부정은 not + 동사원형." },
        { wrong: "They demanded the report to be published.", right: "They demanded that the report be published.", why: "demand + 목적어 + to ✗." },
      ],
      comparison: {
        title: "사실 보고 vs 요구·제안",
        headers: ["사실 보고 (직설법)", "요구·제안 (가정법 현재)"],
        rows: [
          { a: "He insisted that he was innocent. (주장한 사실)", b: "He insisted that she be present. (요구)" },
          { a: "The report suggests that sales are falling. (시사)", b: "The report suggests that prices be cut. (제안)" },
          { a: "It is true that she attends every week.", b: "It is essential that she attend every week." },
        ],
        summary: "'일어나야 할 일'을 말하는 that절은 주어·시제에 관계없이 동사원형을 씁니다.",
      },
    },
    {
      id: "official-conditions",
      level: "C1",
      title: "Formal conditions in official texts",
      titleKo: "공문·약관의 조건 표현",
      concept:
        "약관, 계약서, 공지문은 if 대신 더 정밀하고 격식 있는 조건 표현을 씁니다. in the event of + 명사 / in the event that + 절(~하는 경우), unless otherwise stated(달리 명시되지 않는 한), subject to + 명사(~을 조건으로, ~의 적용을 받는), on condition that(~라는 조건으로), failing that / failing which(그렇지 않으면)가 대표적입니다. 이 표현들은 조건의 범위를 분명히 하여 해석의 여지를 줄입니다.",
      structure: {
        formulas: [
          "In the event of + 명사 / In the event that + 절 (현재 시제)",
          "Unless otherwise stated/agreed/specified, …",
          "주어 + be subject to + 명사 (availability, approval, change)",
          "… on (the) condition that + 절",
          "문장. Failing that, … / …, failing which …",
        ],
        parts: [
          { label: "in the event", ko: "사건·비상 상황의 조건" },
          { label: "subject to", ko: "~을 조건으로 / ~의 대상이 되는" },
          { label: "failing that", ko: "앞의 요구가 이행되지 않으면" },
        ],
        wordOrder: "조건절에는 미래의 일이라도 현재 시제를 씁니다: 'In the event that a payment is not received …'(will not be ✗). subject to 뒤에는 명사나 동명사가 옵니다: 'subject to approval', 'subject to giving notice'. failing that은 새 문장 맨 앞에, failing which는 쉼표 뒤에 관계사처럼 씁니다.",
      },
      explanation: [
        {
          heading: "in the event of / in the event that",
          body:
            "in the event of와 in the event that은 '~하는 경우'라는 뜻으로 if보다 격식 있고, 보통 드물거나 바람직하지 않은 상황에 씁니다. 차이는 뒤에 오는 형태입니다. in the event of 뒤에는 명사(In the event of fire, do not use the lifts), in the event that 뒤에는 절(In the event that a payment is not received, …)이 옵니다. 일반 조건절과 마찬가지로 미래 상황이라도 현재 시제를 쓰므로 'in the event that a payment will not be received'는 틀립니다. 한국어로 '~할 경우'라고 생각하면 will을 넣고 싶어지지만 조건절 규칙을 그대로 따릅니다. 일상 대화에서는 if나 in case of가 더 자연스럽습니다.",
        },
        {
          heading: "subject to와 unless otherwise stated",
          body:
            "subject to는 약관과 광고에서 아주 흔합니다. 'The offer is subject to availability'(재고가 있는 경우에 한함), 'Prices are subject to change without notice'(가격은 사전 통지 없이 변경될 수 있음), 'The deal is subject to approval by the regulator'(규제 당국의 승인을 조건으로 함)처럼 쓰입니다. 여기서 subject는 형용사이고 to는 전치사이므로 뒤에 명사나 동명사가 옵니다. unless otherwise stated는 '달리 명시되지 않는 한'이라는 정형 표현으로, 기본 규칙을 정하고 예외를 허용할 때 씁니다. 'If otherwise stated'라고 하면 의미가 반대가 되니 주의하세요.",
        },
        {
          heading: "on condition that과 failing that",
          body:
            "on condition that(또는 on the condition that)은 어떤 일이 허락되거나 이루어지는 '필수 조건'을 나타냅니다. 'The loan was approved on condition that it is repaid within three months.' provided that과 비슷하지만 더 공식적이고 조건이 엄격하다는 느낌을 줍니다. failing that은 '그렇게 하지 않으면'이라는 뜻으로, 앞 문장의 요구가 이행되지 않을 때의 결과를 말합니다. 'Please pay within 14 days. Failing that, a late fee will be charged.' 한 문장 안에서는 '…, failing which a late fee will be charged'처럼 failing which를 씁니다. otherwise보다 격식 있어 공문과 독촉장에 자주 보입니다.",
        },
      ],
      examples: [
        { en: "In the event of fire, do not use the lifts.", ko: "화재 시 엘리베이터를 사용하지 마십시오.", note: "in the event of + 명사" },
        { en: "In the event that a payment is not received, your membership may be suspended.", ko: "결제가 이루어지지 않을 경우 회원 자격이 정지될 수 있습니다.", note: "in the event that + 절" },
        { en: "Unless otherwise stated, all prices include VAT.", ko: "달리 명시되지 않는 한 모든 가격은 부가세를 포함합니다.", note: "unless otherwise stated" },
        { en: "Prices are subject to change without notice.", ko: "가격은 사전 통지 없이 변경될 수 있습니다.", note: "subject to" },
        { en: "The loan was approved on condition that it is repaid within three months.", ko: "대출은 3개월 내 상환을 조건으로 승인되었다.", note: "on condition that" },
        { en: "Please pay within 14 days. Failing that, a late fee will be charged.", ko: "14일 이내에 납부해 주십시오. 그렇지 않으면 연체료가 부과됩니다.", note: "failing that" },
      ],
      mistakes: [
        { wrong: "In the event that fire, do not use the lifts.", right: "In the event of fire, do not use the lifts.", why: "명사 앞은 of." },
        { wrong: "In the event that a payment will not be received, …", right: "In the event that a payment is not received, …", why: "조건절은 현재 시제." },
        { wrong: "If otherwise stated, all prices include VAT.", right: "Unless otherwise stated, all prices include VAT.", why: "의미가 반대가 됨." },
      ],
      comparison: {
        title: "일상 표현 vs 공문 표현",
        headers: ["일상 표현", "공문·약관 표현"],
        rows: [
          { a: "If there's a fire, …", b: "In the event of fire, …" },
          { a: "only if it's available", b: "subject to availability" },
          { a: "If we don't say anything different, …", b: "Unless otherwise stated, …" },
          { a: "Otherwise, you'll pay a fee.", b: "Failing that, a fee will be charged." },
        ],
        summary: "공문의 조건 표현은 조건의 범위를 정밀하게 정합니다. 뒤에 명사가 오는지 절이 오는지 확인하세요.",
      },
    },
    {
      id: "were-to-but-for",
      level: "C1",
      title: "were to and if it were not for",
      titleKo: "were to 가정과 if it were not for / but for",
      concept:
        "if + 주어 + were to + 동사원형은 미래에 일어날 가능성이 낮거나 순전히 가설적인 상황을 가정할 때 씁니다(If the company were to close the factory, …). if it were not for + 명사는 '현재 ~이 없다면', if it had not been for + 명사는 '과거에 ~이 없었다면'이라는 뜻으로, 어떤 요인이 결과에 결정적이었음을 강조합니다. 격식 문체에서는 도치형(Were it not for …, Had it not been for …)이나 but for + 명사를 씁니다.",
      structure: {
        formulas: [
          "If + 주어 + were to + 동사원형, 주어 + would + 동사원형",
          "If it were not for + 명사, 주어 + would + 동사원형 (현재)",
          "If it had not been for + 명사, 주어 + would have + p.p. (과거)",
          "Were it not for / Had it not been for + 명사 (도치, 격식)",
          "But for + 명사, … would (have) …",
        ],
        parts: [
          { label: "were to", ko: "가능성이 낮은 미래 가정 (모든 주어에 were)" },
          { label: "were it not for", ko: "현재의 결정적 요인" },
          { label: "but for", ko: "가장 간결한 격식 형태 (+ 명사)" },
        ],
        wordOrder: "were to는 주어가 단수여도 were를 씁니다(If he were to resign). 격식체에서는 if를 생략하고 도치할 수 있습니다: 'Were he to resign, …', 'Were it not for the rain, …'. but for 뒤에는 명사만 옵니다(But for the loan, …); 절을 쓰려면 if it had not been for를 씁니다.",
      },
      explanation: [
        {
          heading: "were to: 가능성이 낮은 미래",
          body:
            "'If interest rates rise, many people will struggle'은 실제로 일어날 수 있는 상황을 말합니다. 반면 'If interest rates were to rise, many people would struggle'은 그 일이 일어날 가능성이 낮거나, 지금은 단지 가정으로 따져 본다는 느낌을 줍니다. 그래서 were to는 정책 토론, 위험 분석, 협상에서 민감한 가능성을 조심스럽게 꺼낼 때 유용합니다. 'If the regulator were to reject the deal, we would need to rethink our strategy'라고 하면 거절을 예상하지는 않지만 대비는 한다는 뜻입니다. if절에 will이나 would를 넣지 않도록 주의하세요. 'If he would were to'는 틀린 형태입니다.",
        },
        {
          heading: "if it were not for / if it had not been for",
          body:
            "이 구조는 어떤 요인이 없었다면 결과가 달랐을 것이라는 의미로, 그 요인의 중요성을 강조합니다. 현재 상황에는 'If it were not for the internet, our business would not exist'(지금 인터넷이 없다면 사업이 존재하지 않을 것), 과거 상황에는 'If it had not been for your help, I would never have finished'(그때 당신의 도움이 없었다면 끝내지 못했을 것)를 씁니다. 구어에서는 'If it wasn't for'도 들리지만, 격식 글과 시험에서는 were를 씁니다. 도치형 'Were it not for the strong pound, our profits would have been higher'처럼 현재 요인이 과거 결과에 영향을 준 혼합형도 가능합니다.",
        },
        {
          heading: "but for: 가장 간결한 형태",
          body:
            "but for + 명사는 if it were not for와 if it had not been for를 모두 대신할 수 있는 간결한 격식 표현입니다. 'But for the loan, the business would have failed'(대출이 없었다면 사업이 망했을 것), 'But for the volunteers, the festival could not have taken place'. 시간 관계는 주절의 동사(would / would have)가 결정합니다. but for 뒤에는 반드시 명사가 와야 하며 절은 올 수 없습니다. 일상 대화에서는 without도 같은 뜻으로 쓰입니다(Without your help, …). 이 표현들은 감사 연설, 회고, 보고서의 원인 분석에서 자주 쓰입니다.",
        },
      ],
      examples: [
        { en: "If the company were to close the factory, hundreds of jobs would be lost.", ko: "만약 회사가 공장을 닫는다면 수백 개의 일자리가 사라질 것이다.", note: "were to" },
        { en: "If interest rates were to rise, many people would struggle.", ko: "만약 금리가 오른다면 많은 사람이 어려움을 겪을 것이다.", note: "unlikely future" },
        { en: "If it were not for the internet, our business would not exist.", ko: "인터넷이 없다면 우리 사업은 존재하지 않을 것이다.", note: "present" },
        { en: "If it had not been for your help, I would never have finished.", ko: "당신의 도움이 없었다면 나는 결코 끝내지 못했을 것이다.", note: "past" },
        { en: "Were it not for the strong pound, our profits would have been higher.", ko: "파운드 강세가 아니었다면 이익이 더 높았을 것이다.", note: "inversion" },
        { en: "But for the loan, the business would have failed.", ko: "대출이 없었다면 사업은 실패했을 것이다.", note: "but for" },
      ],
      mistakes: [
        { wrong: "If he would were to resign, …", right: "If he were to resign, …", why: "if절에 would ✗." },
        { wrong: "But for they helped us, we would have failed.", right: "But for their help, we would have failed.", why: "but for + 명사." },
        { wrong: "If it is not for your help, I would have failed.", right: "If it had not been for your help, I would have failed.", why: "과거 가정은 had not been for." },
      ],
      comparison: {
        title: "현실 조건 vs were to 가정",
        headers: ["현실적 가능성", "가능성이 낮은 가정"],
        rows: [
          { a: "If rates rise, people will struggle.", b: "If rates were to rise, people would struggle." },
          { a: "If he resigns, we'll need a new leader.", b: "Were he to resign, we would need a new leader." },
          { a: "Thanks to your help, I finished.", b: "But for your help, I would not have finished." },
        ],
        summary: "were to는 거리를 둔 가정, if it were not for / but for는 결정적 요인을 강조합니다.",
      },
    },
  ],
  pron: [
    {
      id: "formal-full-forms",
      level: "C1",
      title: "Formal pacing and full forms",
      titleKo: "격식체 속도와 완전형 (do not, will not, it is)",
      sounds: [
        { symbol: "do NOT", label: "축약 대신 완전형, not에 강세" },
        { symbol: "it IS", label: "조동사·be동사 강조" },
        { symbol: "I DO understand", label: "강조의 do" },
        { symbol: "slower pace", label: "공식 발표는 평소보다 천천히" },
      ],
      mouth:
        "완전형을 쓸 때는 각 단어를 분리해 분명히 발음합니다. not의 /t/는 끝에서 살짝 막아 주고(do no(t)), 바로 뒤 단어와 지나치게 연결하지 않습니다. 입을 충분히 벌려 모음을 정확히 내면 신중하고 권위 있는 인상을 줍니다.",
      voicing:
        "공식 발표는 일상 대화보다 약간 느리게, 문장 사이에 분명한 멈춤을 두고 말합니다. 목소리 높이는 안정적으로 유지하고, 문장 끝은 확실하게 내려 확정적인 느낌을 줍니다. 강조할 조동사(must, will, shall, not)에서 음높이를 살짝 올립니다.",
      koreanDifficulty:
        "한국인 학습자는 교과서에서 배운 완전형을 일상 대화에서 너무 많이 써 딱딱하게 들리거나, 반대로 공식 자리에서 축약형을 그대로 써 가볍게 들리는 경우가 있습니다. 또 완전형을 쓰면서도 not이나 do에 강세를 주지 않아 강조 효과를 잃습니다. 공식 발언에서는 완전형 + 강세, 일상 대화에서는 축약형이라는 구분을 연습하세요.",
      stress:
        "완전형에서는 부정어 not과 강조 조동사에 강세가 옵니다: 'We will NOT accept …', 'It IS essential …', 'I DO understand …'. 일반 문장에서는 약하게 발음되는 조동사도 강조할 때는 강형으로 바뀝니다: can /kæn/, must /mʌst/, do /duː/.",
      linking:
        "완전형에서도 자연스러운 연결은 유지합니다(it_is → 'i-tis'). 다만 강조하는 not 앞뒤에서는 짧게 끊어 not을 돋보이게 합니다: 'we will | NOT | accept'.",
      intonation:
        "규칙과 결정을 발표할 때는 하강조로 단호하게 끝냅니다: 'Members must not use the equipment without supervision ↘.' 질문을 기대하지 않는다는 신호입니다.",
      examples: [
        { word: "do not", ipa: "/duː ˈnɒt/", ko: "~하지 않다 (완전형)" },
        { word: "will not", ipa: "/wɪl ˈnɒt/", ko: "~하지 않을 것" },
        { word: "must not", ipa: "/mʌst ˈnɒt/", ko: "~해서는 안 된다" },
        { word: "shall", ipa: "/ʃæl/", ko: "~할 것이다 (법률)" },
        { word: "it is", ipa: "/ɪt ˈɪz/", ko: "~이다 (강조)" },
        { word: "cannot", ipa: "/ˈkænɒt/", ko: "~할 수 없다" },
        { word: "pursuant", ipa: "/pəˈsjuːənt/", ko: "~에 따른" },
        { word: "stipulate", ipa: "/ˈstɪpjuleɪt/", ko: "규정하다" },
        { word: "liable", ipa: "/ˈlaɪəbl/", ko: "책임이 있는" },
        { word: "statutory", ipa: "/ˈstætʃətri/", ko: "법정의" },
        { word: "scrutiny", ipa: "/ˈskruːtəni/", ko: "면밀한 검토" },
      ],
    },
  ],
  vocab: [
    {
      id: "hereby", word: "hereby", ko: "이로써, 이에", ipa: "/ˌhɪəˈbaɪ/", pos: "adverb", level: "C1",
      examples: [
        { en: "I hereby resign from my position as treasurer.", ko: "이로써 회계 담당직에서 사임합니다." },
        { en: "You hereby apply for membership of the club.", ko: "귀하는 이에 클럽 회원 가입을 신청합니다." },
      ],
      synonyms: ["by this means", "with this"], antonyms: [], collocations: ["hereby declare", "hereby give notice", "hereby resign"],
      mistake: "hereafter(이후로), herein(이 안에)과 구별.",
      usage: "공식 문서나 선언에서 '이 문서/발언으로써'.",
      register: "formal",
    },
    {
      id: "pursuant-to", word: "pursuant to", ko: "~에 따라 (법률)", ipa: "/pəˈsjuːənt tuː/", pos: "preposition", level: "C1",
      examples: [
        { en: "Pursuant to clause 4, you may cancel within fourteen days.", ko: "제4조에 따라 14일 이내에 취소할 수 있습니다." },
        { en: "The order was made pursuant to section 2 of the Act.", ko: "그 명령은 법 제2조에 따라 내려졌다." },
      ],
      synonyms: ["in accordance with", "under"], antonyms: [], collocations: ["pursuant to section", "pursuant to the agreement"],
      mistake: "법률 문서 외에는 under / in accordance with가 자연스러움.",
      usage: "법률·계약에서 근거 조항을 밝힐 때.",
      register: "formal",
    },
    {
      id: "stipulate", word: "stipulate", ko: "규정하다, 명기하다", ipa: "/ˈstɪpjuleɪt/", pos: "verb", level: "C1",
      examples: [
        { en: "The contract stipulates that the tenant must pay on the first of each month.", ko: "계약서는 세입자가 매월 1일에 지불해야 한다고 규정한다." },
        { en: "The rules stipulate a maximum of three attempts.", ko: "규칙은 최대 세 번의 시도를 규정한다." },
      ],
      synonyms: ["specify", "require", "set out"], antonyms: [], collocations: ["stipulate that", "as stipulated in", "stipulate a condition"],
      mistake: "stipulate that + 절 (격식에서는 that 유지).",
      usage: "계약이나 규정에서 조건을 명확히 정하다.",
      register: "formal",
    },
    {
      id: "provision", word: "provision", ko: "조항; 대비; 공급", ipa: "/prəˈvɪʒn/", pos: "noun", level: "C1",
      examples: [
        { en: "The law makes special provision for disabled people.", ko: "그 법은 장애인을 위한 특별 규정을 두고 있다." },
        { en: "Under the provisions of the agreement, either side may withdraw.", ko: "협정 조항에 따라 어느 쪽이든 철회할 수 있다." },
      ],
      synonyms: ["clause", "term", "arrangement"], antonyms: [], collocations: ["make provision for", "the provisions of the act", "provision of services"],
      mistake: "make provision for (관사 없이)는 정형 표현.",
      usage: "법이나 계약의 조항; 미래를 위한 대비; 제공.",
    },
    {
      id: "comply", word: "comply", ko: "준수하다, 따르다", ipa: "/kəmˈplaɪ/", pos: "verb", level: "C1",
      examples: [
        { en: "All members must comply with the safety rules.", ko: "모든 회원은 안전 수칙을 준수해야 한다." },
        { en: "Companies that fail to comply will be fined.", ko: "준수하지 않는 회사는 벌금을 물게 된다." },
      ],
      synonyms: ["obey", "follow", "adhere to"], antonyms: ["breach", "violate", "disobey"], collocations: ["comply with regulations", "fail to comply", "fully comply"],
      mistake: "comply with (with 필수). 명사 compliance.",
      usage: "규칙·법·요구에 따르다.",
      register: "formal",
    },
    {
      id: "liable", word: "liable", ko: "(법적) 책임이 있는; ~하기 쉬운", ipa: "/ˈlaɪəbl/", pos: "adjective", level: "C1",
      examples: [
        { en: "The company shall not be liable for any loss of personal belongings.", ko: "회사는 개인 소지품 분실에 대해 책임지지 않는다." },
        { en: "The bridge is liable to flood in heavy rain.", ko: "그 다리는 폭우 때 침수되기 쉽다." },
      ],
      synonyms: ["responsible", "accountable"], antonyms: ["exempt", "not responsible"], collocations: ["be liable for", "be held liable", "be liable to"],
      mistake: "reliable(믿을 수 있는)과 구별. 명사 liability.",
      usage: "법적 책임이 있는; (나쁜 일이) 일어나기 쉬운.",
      register: "formal",
    },
    {
      id: "mandate", word: "mandate", ko: "(선거로 받은) 권한, 위임; 명령", ipa: "/ˈmændeɪt/", pos: "noun", level: "C1",
      examples: [
        { en: "The government has a clear mandate for reform.", ko: "정부는 개혁에 대한 분명한 권한을 위임받았다." },
        { en: "The committee's mandate is to review safety standards.", ko: "위원회의 임무는 안전 기준을 검토하는 것이다." },
      ],
      synonyms: ["authority", "authorisation", "remit"], antonyms: [], collocations: ["a clear mandate", "a mandate for change", "the mandate to"],
      mistake: "동사로도 쓰임 (mandate that = 의무화하다).",
      usage: "공식적으로 부여된 권한이나 임무.",
      register: "formal",
    },
    {
      id: "stakeholder", word: "stakeholder", ko: "이해관계자", ipa: "/ˈsteɪkhəʊldə/", pos: "noun", level: "C1",
      examples: [
        { en: "We must consult all stakeholders before changing the policy.", ko: "정책을 바꾸기 전에 모든 이해관계자와 협의해야 한다." },
        { en: "Key stakeholders include staff, customers and suppliers.", ko: "주요 이해관계자에는 직원, 고객, 공급업체가 포함된다." },
      ],
      synonyms: ["interested party"], antonyms: [], collocations: ["key stakeholders", "consult stakeholders", "stakeholder engagement"],
      mistake: "shareholder(주주)보다 넓은 개념.",
      usage: "어떤 결정이나 사업에 이해관계가 있는 사람·집단.",
    },
    {
      id: "scrutiny", word: "scrutiny", ko: "면밀한 조사·검토", ipa: "/ˈskruːtəni/", pos: "noun", level: "C1",
      examples: [
        { en: "The new law will be subject to close scrutiny by Parliament.", ko: "새 법은 의회의 면밀한 검토를 받게 될 것이다." },
        { en: "The company's accounts came under scrutiny.", ko: "그 회사의 회계가 조사 대상이 되었다." },
      ],
      synonyms: ["examination", "inspection", "review"], antonyms: [], collocations: ["close scrutiny", "under scrutiny", "public scrutiny"],
      mistake: "불가산. 동사 scrutinise.",
      usage: "세밀하고 비판적인 검토.",
      register: "formal",
    },
    {
      id: "initiative", word: "initiative", ko: "(새로운) 계획, 시책; 주도권", ipa: "/ɪˈnɪʃətɪv/", pos: "noun", level: "C1",
      examples: [
        { en: "The council launched a new initiative to reduce plastic waste.", ko: "시의회는 플라스틱 쓰레기를 줄이기 위한 새 계획을 시작했다." },
        { en: "She took the initiative and called the client herself.", ko: "그녀가 주도적으로 직접 고객에게 전화했다." },
      ],
      synonyms: ["scheme", "programme", "plan"], antonyms: [], collocations: ["launch an initiative", "take the initiative", "a government initiative"],
      mistake: "initial(처음의)과 구별.",
      usage: "문제를 해결하기 위한 새 계획; 스스로 나서는 태도.",
    },
    {
      id: "incentive", word: "incentive", ko: "유인, 장려책", ipa: "/ɪnˈsentɪv/", pos: "noun", level: "C1",
      examples: [
        { en: "The tax cut gives businesses an incentive to invest.", ko: "감세는 기업에 투자할 유인을 준다." },
        { en: "Staff receive financial incentives for good performance.", ko: "직원들은 좋은 성과에 대해 금전적 장려금을 받는다." },
      ],
      synonyms: ["motivation", "inducement", "encouragement"], antonyms: ["disincentive", "deterrent"], collocations: ["an incentive to", "a financial incentive", "tax incentives"],
      mistake: "incident(사건)와 철자 구별.",
      usage: "어떤 행동을 하도록 동기를 부여하는 것.",
    },
    {
      id: "statutory", word: "statutory", ko: "법으로 정한, 법정의", ipa: "/ˈstætʃətri/", pos: "adjective", level: "C1",
      examples: [
        { en: "Employees are entitled to statutory sick pay.", ko: "직원은 법정 병가 수당을 받을 권리가 있다." },
        { en: "Nothing in these terms affects your statutory rights.", ko: "본 약관의 어떤 내용도 귀하의 법적 권리에 영향을 주지 않습니다." },
      ],
      synonyms: ["legal", "mandatory"], antonyms: ["voluntary", "discretionary"], collocations: ["statutory rights", "statutory sick pay", "a statutory duty"],
      mistake: "statuary(조각상)와 철자 구별.",
      usage: "법률(statute)에 의해 정해진.",
      register: "formal",
    },
  ],
};
