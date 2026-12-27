import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u16";

const SHACKLETON =
  "Leadership profile: Ernest Shackleton\nIn 1914, the Irish-born explorer Ernest Shackleton set out to make the first crossing of Antarctica on foot. The expedition never even reached the continent. In January 1915, his ship, the Endurance, became trapped in pack ice in the Weddell Sea, and in November of that year it was crushed and sank.\nShackleton's original goal was now impossible. What he did next has made him one of the most studied leaders in history: he changed the goal. From that moment on, the only aim was to bring every man home alive.\nFor months the crew of 28 camped on the drifting ice. Shackleton kept strict daily routines, shared out the worst jobs fairly and made sure that men who might cause trouble stayed close to him, where he could manage them. When the ice finally broke up, the men sailed three small lifeboats to Elephant Island, a remote and uninhabited place where no one would ever look for them.\nShackleton then made a decision that many considered reckless. With five companions, he sailed one of the lifeboats, the James Caird, about 1,300 kilometres across the Southern Ocean to the island of South Georgia, a journey that took over two weeks. Having landed on the wrong side of the island, three of them then crossed its unmapped mountains on foot to reach a whaling station.\nIt took Shackleton four attempts to get a ship through the ice to Elephant Island. When he finally arrived in August 1916, every one of the men he had left behind was still alive. Not a single member of the Endurance crew died.\nShackleton failed to achieve what he set out to do. Yet his ability to adapt, to stay optimistic and to put his people first is still used as a case study in leadership courses today.";

export const c1u16: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Interview language", titleKo: "면접 어휘",
      objective: "면접과 이력서에서 자신의 경험을 설명하는 어휘(track record, spearhead, streamline, proactive, accomplishment, liaise)를 익힙니다.",
      vocabIds: ["track-record", "spearhead", "streamline", "proactive", "accomplishment", "liaise"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:track-record"], prompt: "She has a proven ___ of delivering projects on time.",
          options: [
            { text: "track record", why: "정답. 실적, 이력." },
            { text: "record track", why: "순서가 바뀌었습니다. '실적'은 track record로 굳어져 있습니다." },
            { text: "race record", why: "race record는 '경주 기록'입니다. 지금까지의 '실적'은 track record입니다." },
          ],
          answer: 0,
          feedback: fb("a proven track record of + -ing.", "She has a proven track record of delivering projects on time.", "면접·이력서 필수 표현.", "a proven track record", "검증된 실적"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:streamline"], sentence: "I ___ the ordering process, which cut delivery times by a third.",
          answers: ["streamlined", "simplified"], traps: { streamed: "stream은 흐르다·스트리밍하다입니다.", streamline: "과거의 성과이므로 과거형 streamlined." },
          feedback: fb("streamline = 간소화·효율화하다.", "I streamlined the ordering process.", "성과 + 결과 수치.", "streamline a process", "절차를 간소화하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:spearhead"], prompt: "In my last job, I ___ a campaign that doubled our social media following.",
          options: [
            { text: "spearheaded", why: "정답. 앞장서서 이끌었다." },
            { text: "headed up to", why: "head up to는 '~로 향하다'에 가깝습니다. 이끌다는 head up (to 없이)." },
            { text: "speared", why: "speared는 '창으로 찌르다'입니다. 창끝(spearhead)처럼 '앞장서 이끌다'는 spearheaded입니다." },
          ],
          answer: 0,
          feedback: fb("spearhead = 선봉에서 주도하다.", "I spearheaded a campaign that doubled our following.", "lead보다 강한 인상.", "spearhead an initiative", "계획을 주도하다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:liaise"], sentence: "My role involved liaising to clients in five countries.",
          answers: ["My role involved liaising with clients in five countries"],
          feedback: fb("liaise with = ~와 연락·협력하다.", "My role involved liaising with clients in five countries.", "involve + -ing.", "liaise with", "~와 연락을 주고받다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:proactive"], sentence: "Rather than waiting for problems, I try to be ___ and fix them early.",
          answers: ["proactive"], traps: { productive: "productive는 생산적인입니다.", reactive: "reactive는 반대 의미(사후 대응)입니다." },
          feedback: fb("proactive = 선제적인.", "I try to be proactive and fix problems early.", "반대 reactive.", "take a proactive approach", "선제적으로 접근하다"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:accomplishment"], ko: "제가 가장 자랑스러워하는 성과는 신입 사원 교육 프로그램을 만든 것입니다.",
          words: ["The", "accomplishment", "I'm", "proudest", "of", "is", "creating", "a", "training", "programme", "for", "new", "staff"], answers: ["The accomplishment I'm proudest of is creating a training programme for new staff"],
          feedback: fb("the accomplishment I'm proudest of.", "The accomplishment I'm proudest of is creating a training programme.", "면접 단골 질문.", "be proud of", "~을 자랑스러워하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:track-record"], source: "저는 매출 증대에 대한 검증된 실적이 있습니다.",
          answers: ["I have a proven track record of increasing sales", "I have a proven track record in increasing sales", "I've got a proven track record of increasing sales", "I have a proven track record of boosting sales", "I have a proven track record of growing sales"],
          feedback: fb("track record of + -ing.", "I have a proven track record of increasing sales.", "proven = 입증된.", "increase sales", "매출을 늘리다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Talking about achievements", titleKo: "성과 서술 구문",
      objective: "면접과 자기소개서에서 성과를 설명하는 구조(과거 시제 + 결과 수치, which resulted in, Having + p.p., 현재완료로 경력 요약)를 정확히 사용합니다.",
      grammarTopicId: "achievement-structures",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:achievement-structures"], prompt: "Choose the best sentence for an interview answer.",
          options: [
            { text: "I redesigned the website, which resulted in a 40% rise in sales.", why: "정답. 행동 + which resulted in + 결과." },
            { text: "I redesigned the website, it resulted a 40% rise in sales.", why: "쉼표로 두 절을 이을 수 없고, result in의 in이 빠졌습니다." },
            { text: "I was redesigning the website and sales were rising 40%.", why: "진행형은 완료된 성과를 전달하지 못합니다." },
          ],
          answer: 0,
          feedback: fb("행동 → 결과 수치.", "I redesigned the website, which resulted in a 40% rise in sales.", "result in + 명사.", "which resulted in", "그 결과 ~이 되었다"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:achievement-structures"], sentence: "___ managed a team of ten, I understand the challenges of leadership. (have)",
          answers: ["Having"], traps: { Have: "분사구문은 Having + p.p.", Had: "주절과 연결하는 분사구문이 필요합니다." },
          feedback: fb("Having + p.p. = ~한 경험이 있어서.", "Having managed a team of ten, I understand the challenges of leadership.", "먼저 일어난 일.", "having worked", "일해 본 경험이 있어"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:achievement-structures"], sentence: "I have led the project in 2022 and it finished under budget.",
          answers: ["I led the project in 2022 and it finished under budget", "I led the project in 2022, and it finished under budget"],
          feedback: fb("특정 과거 시점(in 2022) = 과거 시제.", "I led the project in 2022.", "현재완료 + 과거 시점 ✗.", "under budget", "예산 내로"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:achievement-structures"], instruction: "Combine with 'which resulted in'.", source: "I introduced a new booking system. Waiting times fell by half.",
          answers: ["I introduced a new booking system, which resulted in waiting times falling by half", "I introduced a new booking system, which resulted in a 50% fall in waiting times", "I introduced a new booking system, which resulted in waiting times being cut by half", "I introduced a new booking system, which resulted in a fall of 50% in waiting times"],
          feedback: fb("result in + 명사/동명사.", "I introduced a new booking system, which resulted in waiting times falling by half.", "결과를 한 문장에.", "result in", "~을 초래하다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:achievement-structures"], prompt: "Interviewer: 'Tell me about your experience.' Which opening sums up a career best?",
          options: [
            { text: "I've worked in marketing for eight years, mainly in the tech sector.", why: "정답. 현재까지 이어진 경력 = 현재완료." },
            { text: "I work in marketing since eight years.", why: "since + 시점, for + 기간이며, 현재완료가 필요합니다." },
            { text: "I was working in marketing eight years.", why: "현재까지 이어지는 경력을 말하지 못합니다." },
          ],
          answer: 0,
          feedback: fb("경력 요약 = 현재완료 + for.", "I've worked in marketing for eight years.", "이후 구체적 사례는 과거 시제.", "mainly in", "주로 ~에서"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:achievement-structures"], ko: "제 역할은 고객 서비스 개선을 담당하는 것이었습니다.",
          words: ["I", "was", "responsible", "for", "improving", "customer", "service"], answers: ["I was responsible for improving customer service"],
          feedback: fb("be responsible for + -ing.", "I was responsible for improving customer service.", "역할 설명.", "be in charge of", "~을 맡다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:achievement-structures"], source: "저는 새로운 시스템을 도입했고, 그 결과 비용이 20% 줄었습니다.",
          answers: ["I introduced a new system, which resulted in a 20% reduction in costs", "I introduced a new system, which reduced costs by 20%", "I introduced a new system, which resulted in costs falling by 20%", "I introduced a new system, and as a result costs fell by 20%", "I introduced a new system, which cut costs by 20%"],
          feedback: fb("which resulted in / which reduced.", "I introduced a new system, which resulted in a 20% reduction in costs.", "수치로 증명.", "a 20% reduction", "20% 감소"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: confident intonation", titleKo: "발음: 자신감 있는 억양",
      objective: "평서문을 분명한 하강조로 끝내 자신감을 전달하고, 평서문 끝을 올리는 업토크(uptalk)와 망설임 표현을 줄입니다. 핵심 성과 단어에 강세를 둡니다.",
      pronunciationId: "confident-intonation",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:confident-intonation"], prompt: "In an interview, how should 'I led a team of twelve people' usually end?",
          options: [
            { text: "With a clear fall", why: "정답. 하강조 = 확신." },
            { text: "With a rise, like a question", why: "평서문을 올리면(uptalk) 확신이 없는 것처럼 들릴 수 있습니다." },
            { text: "With a whisper", why: "자신감이 없어 보입니다." },
          ],
          answer: 0,
          feedback: fb("평서문 = 하강조.", "i LED a TEAM of TWELVE PEOple ↘", "uptalk 피하기.", "sound confident", "자신감 있게 들리다"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:confident-intonation", "speaking"],
          target: "I increased sales by thirty per cent in my first year.",
          feedback: fb("핵심 = 동사 + 수치, 끝은 하강.", "i inCREASED SALES by THIRty per CENT | in my FIRST YEAR ↘", "숫자에 강세.", "in my first year", "첫해에"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:confident-intonation", "listening"],
          audio: "I'm confident I can do this job.",
          options: ["The speaker sounds certain.", "The speaker is asking a question.", "The speaker is joking."], answers: ["The speaker sounds certain."],
          feedback: fb("하강조 평서문 = 확신.", "i'm CONfident i can DO this JOB ↘", "CON-fident 강세.", "I'm confident that", "~라고 확신합니다"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:confident-intonation"], prompt: "Which habit makes a candidate sound least confident?",
          options: [
            { text: "Ending every statement with a rise and adding 'sort of'", why: "정답. 업토크 + 모호한 표현." },
            { text: "Pausing briefly before key points", why: "짧은 멈춤은 오히려 침착해 보입니다." },
            { text: "Stressing the main verbs and numbers", why: "핵심 강조는 자신감을 줍니다." },
          ],
          answer: 0,
          feedback: fb("uptalk + hedging = 불확실.", "i MANaged the BUDget ↘ (not: i sort of managed the budget ↗)", "멈춤은 괜찮음.", "hedging", "얼버무리기"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:confident-intonation", "speaking"],
          target: "My greatest strength is that I stay calm under pressure.",
          feedback: fb("STRENGTH, CALM, PRESSure 강세.", "my GREATest STRENGTH | is that i STAY CALM under PRESSure ↘", "멈춤 후 핵심.", "under pressure", "압박 속에서"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:confident-intonation", "listening"],
          audio: "I delivered the project two weeks ahead of schedule.",
          answers: ["I delivered the project two weeks ahead of schedule.", "I delivered the project two weeks ahead of schedule"],
          feedback: fb("ahead of schedule.", "i deLIVered the PROject | TWO WEEKS aHEAD of SCHEDule ↘", "영 /ˈʃedjuːl/, 미 /ˈskedʒuːl/.", "ahead of schedule", "예정보다 일찍"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "A job interview", titleKo: "말하기: 모의 면접",
      objective: "실제 면접 질문에 STAR 방식(상황-과제-행동-결과)으로 답하며 성과 서술 구문과 면접 어휘를 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:track-record"],
          target: "I have a strong track record of managing complex projects.",
          feedback: fb("자기소개 핵심 문장.", "i have a STRONG TRACK REcord | of MANaging COMplex PROjects ↘", "TRACK REcord 강세.", "complex projects", "복잡한 프로젝트"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:achievement-structures"],
          target: "Interviewer: Tell me about a time you solved a difficult problem at work.", promptKo: "STAR 방식으로 답하고 결과를 말하세요 (which resulted in / as a result).",
          requirements: [
            { pattern: "\\b(resulted in|as a result|which meant|which led to|led to)\\b", label: "결과 표현" },
          ],
          feedback: fb("상황 → 행동 → 결과.", "Our team kept missing deadlines, so I introduced weekly check-ins, which resulted in every project being delivered on time.", "결과 = 수치나 구체적 변화.", "miss deadlines", "마감을 놓치다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:proactive"],
          target: "Interviewer: What would your colleagues say about you?", promptKo: "구체적인 강점 형용사(proactive / reliable / organised 등)와 근거를 말하세요.",
          requirements: [
            { pattern: "\\b(proactive|reliable|organised|organized|supportive|calm|decisive|resilient|hard-working|hardworking)\\b", label: "강점 형용사" },
          ],
          feedback: fb("강점 + 근거.", "They'd probably say I'm proactive. For example, I often spot problems before they become serious.", "for example로 증명.", "spot a problem", "문제를 알아차리다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:clarification-requests"],
          target: "Interviewer: How would you approach our 'growth mindset' culture?", promptKo: "질문이 모호하면 먼저 확인 질문을 하세요 (When you say …, do you mean …?).",
          requirements: [
            { pattern: "\\b(when you say|do you mean|could you (clarify|explain|elaborate)|what exactly do you mean|are you asking)\\b", label: "확인 질문" },
          ],
          feedback: fb("모호한 질문 = 확인 후 답변.", "When you say 'growth mindset', do you mean being open to feedback and learning from mistakes?", "추측보다 확인.", "growth mindset", "성장형 사고방식"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Interviewer: 'What is your greatest weakness?' Which answer is most effective?",
          options: [
            { text: "I used to find it hard to delegate, but I've learned to trust my team, and our results have improved.", why: "정답. 진짜 약점 + 개선 노력 + 결과." },
            { text: "I'm a perfectionist and I work too hard.", why: "흔한 상투적 답변이라 진정성이 떨어져 보입니다." },
            { text: "I don't really have any weaknesses.", why: "자기 인식이 부족해 보입니다." },
          ],
          answer: 0,
          feedback: fb("약점 → 개선 → 결과.", "I used to find it hard to delegate, but I've learned to trust my team.", "used to = 과거의 약점.", "learn to delegate", "위임하는 법을 배우다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Leadership", titleKo: "리더십 어휘",
      objective: "리더의 자질과 행동을 설명하는 어휘(delegate, mentor, empower, visionary, decisive, resilient)를 익힙니다.",
      vocabIds: ["delegate", "mentor", "empower", "visionary", "decisive", "resilient"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:delegate"], prompt: "A good manager doesn't do everything alone; she knows how to ___ tasks.",
          options: [
            { text: "delegate", why: "정답. 위임하다." },
            { text: "delete", why: "delete는 '삭제하다'입니다. 다른 사람에게 일을 '맡기다'는 delegate입니다." },
            { text: "dedicate", why: "dedicate는 바치다·헌신하다입니다." },
          ],
          answer: 0,
          feedback: fb("delegate tasks to sb = 위임하다.", "She knows how to delegate tasks.", "명사로는 대표(단).", "delegate responsibility", "책임을 위임하다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:empower"], sentence: "Good leaders ___ their staff to make their own decisions.",
          answers: ["empower", "encourage", "allow"], traps: { power: "power는 동사로 '동력을 공급하다'입니다.", empowers: "leaders는 복수이므로 empower." },
          feedback: fb("empower sb to do = 권한을 주다.", "Good leaders empower their staff to make decisions.", "명사 empowerment.", "empower employees", "직원에게 권한을 주다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:resilient"], prompt: "After the company nearly went bankrupt, she proved remarkably ___ and rebuilt it within two years.",
          options: [
            { text: "resilient", why: "정답. 회복력이 있는." },
            { text: "resistant", why: "resistant는 저항하는입니다 (resistant to change)." },
            { text: "resident", why: "resident는 '거주자, 거주하는'입니다. 어려움에서 다시 일어서는 성질은 resilient입니다." },
          ],
          answer: 0,
          feedback: fb("resilient = 역경을 이겨 내는.", "She proved remarkably resilient.", "명사 resilience.", "build resilience", "회복력을 기르다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:mentor"], sentence: "She mentored to several young engineers.",
          answers: ["She mentored several young engineers"],
          feedback: fb("mentor + 목적어 (to 없음).", "She mentored several young engineers.", "명사 a mentor.", "act as a mentor", "멘토 역할을 하다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:decisive"], sentence: "In a crisis, people need a ___ leader who can act quickly.",
          answers: ["decisive", "strong"], traps: { decided: "decided는 '확고한, 분명한'으로, 결단력 있는은 decisive.", decision: "명사입니다." },
          feedback: fb("decisive = 결단력 있는.", "People need a decisive leader.", "반대 indecisive.", "decisive action", "단호한 조치"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:visionary"], ko: "그녀는 업계의 미래를 내다본 선견지명 있는 리더였다.",
          words: ["She", "was", "a", "visionary", "leader", "who", "saw", "the", "future", "of", "the", "industry"], answers: ["She was a visionary leader who saw the future of the industry"],
          feedback: fb("visionary = 선견지명 있는.", "She was a visionary leader who saw the future of the industry.", "명사로도 쓰임.", "a visionary leader", "선견지명 있는 리더"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:delegate", "vocab:empower"], source: "좋은 리더는 업무를 위임하고 팀원에게 권한을 준다.",
          answers: ["Good leaders delegate tasks and empower their team members", "Good leaders delegate work and empower their team", "A good leader delegates tasks and empowers team members", "Good leaders delegate tasks and empower their team", "A good leader delegates work and empowers their team members"],
          feedback: fb("delegate + empower.", "Good leaders delegate tasks and empower their team members.", "주어 수일치.", "team members", "팀원"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Diplomatic disagreement", titleKo: "외교적 반대",
      objective: "회의에서 반대 의견을 부드럽게 전달하는 '거리 두기' 문법(과거 진행형 I was wondering, 부정 의문문 Wouldn't it be better …?, 가정 I'd have thought, 조동사 might/could)을 사용합니다.",
      grammarTopicId: "distancing-for-tact",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:distancing-for-tact"], prompt: "Which is the most diplomatic way to disagree with your manager's plan?",
          options: [
            { text: "I was wondering whether we might consider a different timeline.", why: "정답. 과거 진행 + might = 거리 두기." },
            { text: "Your timeline is wrong.", why: "직설적이라 상사에게 무례하게 들릴 수 있습니다." },
            { text: "I wonder you consider a different timeline.", why: "wonder 뒤에 whether/if가 빠졌습니다." },
          ],
          answer: 0,
          feedback: fb("과거 진행 = 현재의 공손함.", "I was wondering whether we might consider a different timeline.", "시간이 아니라 거리.", "I was wondering if", "~해도 될지 궁금했습니다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:distancing-for-tact"], sentence: "___ it be better to wait until after the launch?",
          answers: ["Wouldn't", "Would not"], traps: { "Won't": "won't는 미래 예측이라 제안의 공손함이 약합니다.", "Doesn't": "be 동사원형 앞에는 조동사가 필요합니다." },
          feedback: fb("부정 의문문 = 부드러운 제안.", "Wouldn't it be better to wait until after the launch?", "동의를 기대하는 질문.", "wouldn't it be better", "~하는 게 낫지 않을까요"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:distancing-for-tact"], sentence: "I'd have think the budget is too tight.",
          answers: ["I'd have thought the budget was too tight", "I would have thought the budget was too tight", "I'd have thought the budget is too tight", "I would have thought the budget is too tight"],
          feedback: fb("I'd have thought + 절.", "I'd have thought the budget was too tight.", "have + p.p.", "I'd have thought", "~라고 생각했을 텐데요"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:distancing-for-tact"], instruction: "Make it more diplomatic, starting 'I'm not sure'.", source: "That's a bad idea.",
          answers: ["I'm not sure that's a good idea", "I'm not sure that's the best idea", "I'm not sure that would be a good idea", "I'm not sure it's a good idea", "I'm not sure that is a good idea"],
          feedback: fb("부정 + 긍정 단어 = 완곡.", "I'm not sure that's a good idea.", "bad → not … good.", "I'm not sure", "잘 모르겠어요"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:distancing-for-tact"], prompt: "Which phrase acknowledges a point before disagreeing?",
          options: [
            { text: "I take your point, but I'm not entirely convinced.", why: "정답. 인정 + 완곡한 반대." },
            { text: "No, you're completely wrong.", why: "인정 없이 정면으로 반박합니다." },
            { text: "Whatever you say.", why: "무관심하거나 빈정대는 것처럼 들립니다." },
          ],
          answer: 0,
          feedback: fb("인정 → but → 반대.", "I take your point, but I'm not entirely convinced.", "not entirely = 부분 부정.", "I take your point", "말씀은 이해합니다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:distancing-for-tact"], ko: "다른 방식으로 접근해 볼 수도 있지 않을까 싶었습니다.",
          words: ["I", "was", "thinking", "we", "could", "perhaps", "approach", "it", "differently"], answers: ["I was thinking we could perhaps approach it differently"],
          feedback: fb("과거 진행 + could + perhaps.", "I was thinking we could perhaps approach it differently.", "완곡 장치를 겹쳐 씀.", "approach it differently", "다르게 접근하다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:distancing-for-tact"], source: "무슨 말씀인지는 알겠지만, 그게 효과가 있을지 잘 모르겠습니다.",
          answers: ["I see what you mean, but I'm not sure it would work", "I see what you mean, but I'm not sure that would work", "I take your point, but I'm not sure it would work", "I see what you mean, but I'm not sure it will work", "I understand what you mean, but I'm not sure it would work"],
          feedback: fb("인정 + 완곡 반대.", "I see what you mean, but I'm not sure it would work.", "would = 거리 두기.", "I see what you mean", "무슨 말씀인지 알겠습니다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a leadership profile", titleKo: "읽기: 리더 프로필",
      objective: "남극 탐험가 어니스트 섀클턴의 인듀어런스호 원정(1914–1916)을 다룬 리더십 프로필을 읽고, 리더의 결정과 자질을 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: SHACKLETON, question: "What was the original aim of the expedition?",
          options: [
            { text: "To cross Antarctica on foot", why: "정답." },
            { text: "To reach the South Pole first", why: "본문의 목표는 횡단이었습니다." },
            { text: "To map the Weddell Sea", why: "웨들해는 배가 얼음에 갇힌 곳입니다. set out to 뒤의 남극 횡단이 목표입니다." },
          ],
          answer: 0,
          feedback: fb("set out to = ~하려고 나서다.", "to make the first crossing of Antarctica on foot", "목표 파악.", "set out to", "~하기 시작하다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:decisive"], passage: SHACKLETON, question: "What did Shackleton do after the ship was lost?",
          options: [
            { text: "He changed the goal to bringing everyone home alive", why: "정답." },
            { text: "He continued trying to cross the continent", why: "본문은 목표가 불가능해졌다고 합니다." },
            { text: "He waited for a rescue ship to find them", why: "아무도 찾지 않을 곳이라 기다리지 않고 직접 배를 몰아 도움을 구하러 갔습니다." },
          ],
          answer: 0,
          feedback: fb("he changed the goal.", "the only aim was to bring every man home alive", "적응력.", "change the goal", "목표를 바꾸다"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:delegate"], passage: SHACKLETON, question: "Why did Shackleton keep possible troublemakers close to him?",
          options: [
            { text: "So that he could manage them", why: "정답. where he could manage them." },
            { text: "Because they were his best friends", why: "친해서가 아닙니다. where he could manage them, 관리할 수 있게 가까이 두었습니다." },
            { text: "To punish them", why: "벌을 준다는 말은 없습니다. where he could manage them이 이유입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "made sure that men who might cause trouble stayed close to him, where he could manage them", "갈등 관리.", "cause trouble", "말썽을 일으키다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: SHACKLETON, question: "Why was Elephant Island a dangerous place to wait?",
          options: [
            { text: "It was remote and no one would look for them there", why: "정답." },
            { text: "It was full of dangerous animals", why: "동물은 나오지 않습니다. remote and uninhabited place where no one would ever look이 이유입니다." },
            { text: "It was an active volcano", why: "화산은 나오지 않습니다. remote and uninhabited place where no one would ever look이 이유입니다." },
          ],
          answer: 0,
          feedback: fb("remote and uninhabited.", "a remote and uninhabited place where no one would ever look for them", "uninhabited = 사람이 살지 않는.", "uninhabited", "무인의"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:achievement-structures"], passage: SHACKLETON, question: "In 'Having landed on the wrong side of the island, three of them then crossed …', what does 'Having landed' show?",
          options: [
            { text: "The landing happened before the crossing", why: "정답. Having + p.p. = 먼저 일어난 일." },
            { text: "They landed after crossing the mountains", why: "순서가 반대입니다. Having + 과거분사는 뒤의 crossed보다 먼저 일어난 일입니다." },
            { text: "They never landed", why: "Having landed는 '상륙하고 나서'이므로 상륙했습니다. 섬의 반대편에 내렸을 뿐입니다." },
          ],
          answer: 0,
          feedback: fb("Having + p.p. = 선행 동작.", "Having landed on the wrong side, three of them then crossed …", "분사구문.", "having done", "~한 후에"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:resilient"], passage: SHACKLETON, question: "What is the writer's overall view of Shackleton?",
          options: [
            { text: "He failed his original mission but was an outstanding leader", why: "정답." },
            { text: "He was reckless and should not be studied", why: "일부가 무모하다고 봤다는 언급은 있지만 필자의 결론은 아닙니다." },
            { text: "He was successful in every goal", why: "본문은 원래 목표 달성에 실패했다고 합니다." },
          ],
          answer: 0,
          feedback: fb("Yet = 대조 → 필자의 평가.", "Shackleton failed to achieve what he set out to do. Yet his ability to adapt … is still used as a case study.", "결론 문단에 주목.", "a case study", "사례 연구"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a strategy meeting", titleKo: "듣기: 전략 회의",
      objective: "연습용 가상 전략 회의를 듣고, 외교적 반대와 확인 질문, 결정 사항을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:distancing-for-tact"],
          audio: "(practice scenario) I take your point about speed, but I'm not entirely convinced we're ready to launch in May.",
          options: ["The speaker has doubts about a May launch.", "The speaker fully agrees with a May launch.", "The speaker wants to launch earlier."], answers: ["The speaker has doubts about a May launch."],
          feedback: fb("인정 + not entirely convinced.", "i TAKE your POINT | but i'm NOT enTIREly CONvinced", "완곡한 반대.", "not entirely", "완전히는 아닌"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:clarification-requests"],
          audio: "When you say we're not ready, do you mean the product or the marketing?",
          answers: ["When you say we're not ready, do you mean the product or the marketing?", "When you say we're not ready, do you mean the product or the marketing", "When you say we are not ready, do you mean the product or the marketing?"],
          feedback: fb("When you say X, do you mean …?", "when you SAY we're NOT READy | do you MEAN the PROduct ↗ or the MARketing ↘", "선택 의문문 억양.", "do you mean", "~라는 뜻인가요"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:distancing-for-tact"],
          audio: "Wouldn't it make more sense to test it with a smaller group first?",
          options: ["The speaker is suggesting a small trial first.", "The speaker is against any testing.", "The speaker is asking for a bigger budget."], answers: ["The speaker is suggesting a small trial first."],
          feedback: fb("부정 의문문 = 제안.", "WOULDn't it make MORE SENSE | to TEST it with a SMALLer GROUP FIRST", "make sense = 합리적이다.", "make more sense", "더 합리적이다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:delegate"],
          audio: "I'll delegate the testing to Mina's team.",
          answers: ["I'll delegate the testing to Mina's team.", "I'll delegate the testing to Mina's team", "I will delegate the testing to Mina's team"],
          feedback: fb("delegate A to B.", "i'll DELegate the TESTing to MIna's TEAM", "동사 강세 DEL-.", "delegate to", "~에게 맡기다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:decisive"],
          audio: "Right, let's be decisive. We'll run a pilot in April and make a final decision in June.",
          options: ["A pilot in April, a decision in June.", "A full launch in April.", "No decision until next year."], answers: ["A pilot in April, a decision in June."],
          feedback: fb("결정 사항 요약.", "we'll RUN a PIlot in APril | and make a FInal deCIsion in JUNE", "pilot = 시범 운영.", "run a pilot", "시범 운영하다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:distancing-for-tact"],
          target: "Manager: I think we should cut the marketing budget by half.", promptKo: "외교적으로 반대하세요 (I take your point, but … / I'm not sure … / Wouldn't it …?).",
          requirements: [
            { pattern: "\\b(i take your point|i see what you mean|i'm not (sure|entirely convinced)|i am not sure|wouldn't it|would it not|i was wondering|i'd have thought|i would have thought)\\b", label: "외교적 반대" },
          ],
          feedback: fb("인정 + 완곡한 반대 + 대안.", "I take your point, but wouldn't it be risky to cut it by half just before the launch?", "대안 제시.", "just before", "직전에"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a cover letter", titleKo: "쓰기: 자기소개서 (커버레터)",
      objective: "지원 직무에 맞춘 커버레터를 씁니다. 지원 동기, 성과(수치 포함), 적합성, 마무리 인사를 격식 있게 구성합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best opening for a cover letter?",
          options: [
            { text: "I am writing to apply for the position of Project Coordinator, as advertised on your website.", why: "정답. 목적 + 직무 + 출처." },
            { text: "Hi! I really want this job.", why: "비격식이고 정보가 부족합니다." },
            { text: "My name is Minji and I was born in 1998.", why: "출생 연도는 커버레터 첫 문장에 불필요한 정보입니다." },
          ],
          answer: 0,
          feedback: fb("I am writing to apply for …", "I am writing to apply for the position of Project Coordinator.", "as advertised = 공고된 대로.", "as advertised on", "~에 공고된"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:achievement-structures"], instruction: "Rewrite as one sentence beginning with 'Having'.", source: "I worked in customer service for three years. I understand what clients expect.",
          answers: ["Having worked in customer service for three years, I understand what clients expect"],
          feedback: fb("Having + p.p., 주절.", "Having worked in customer service for three years, I understand what clients expect.", "경험 → 역량.", "what clients expect", "고객이 기대하는 것"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:achievement-structures", "vocab:track-record"],
          prompt: "Write a cover letter (150–190 words) for a job you would like.",
          promptKo: "원하는 직무에 지원하는 커버레터를 150~190단어로 쓰세요. 'I am writing to apply for'로 시작하고, 현재완료로 경력을 요약하고, 성과를 which resulted in 또는 Having + p.p.로 설명하며(수치 포함), 면접·리더십 어휘(track record, proactive, delegate 등)를 쓰고, 격식 있게 마무리하세요(I look forward to …).",
          minWords: 150,
          requirements: [
            { pattern: "\\bi am writing to apply\\b|\\bi'm writing to apply\\b", label: "지원 목적" },
            { pattern: "\\b(i have|i've) (worked|been|led|managed|spent)\\b", label: "현재완료 경력 요약" },
            { pattern: "\\bresulted in\\b|\\bhaving (worked|led|managed|spent|been|developed)\\b", label: "성과 구조" },
            { pattern: "\\d", label: "수치" },
            { pattern: "\\bi look forward to\\b", label: "격식 마무리" },
          ],
          sample: "Dear Ms Taylor,\nI am writing to apply for the position of Project Coordinator, as advertised on your website. I have worked in event management for five years, and I believe my experience makes me a strong fit for your team.\nIn my current role at a conference company in Seoul, I am responsible for planning events for up to 500 guests. Last year, I streamlined our booking process, which resulted in a 30% reduction in registration errors. I also spearheaded a new feedback system for clients, and our satisfaction scores have risen every quarter since.\nHaving led a team of six coordinators, I know how to delegate effectively and keep projects on schedule. My colleagues would describe me as proactive and calm under pressure, and I have a proven track record of delivering events on budget.\nI am particularly excited about your company's international focus, as I speak English, Korean and some Japanese.\nThank you for considering my application. I look forward to the opportunity to discuss how I could contribute to your team.\nYours sincerely,\nJiwoo Park",
          feedback: fb("목적 → 경력 → 성과 → 적합성 → 마무리.", "I streamlined our booking process, which resulted in a 30% reduction in registration errors.", "수치로 증명.", "Yours sincerely", "(이름을 알 때) 맺음말"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Asking for clarification", titleKo: "명확화 요청",
      objective: "회의와 면접에서 상대의 말을 확인하고 구체화를 요청하는 구조(When you say …, do you mean …? / Could you elaborate on …? / What exactly do you mean by …? / Are you saying that …?)를 정확히 사용합니다.",
      grammarTopicId: "clarification-requests",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:clarification-requests"], prompt: "Choose the correct question.",
          options: [
            { text: "What exactly do you mean by 'flexible'?", why: "정답. mean by + 단어." },
            { text: "What exactly you mean by 'flexible'?", why: "직접 의문문에는 조동사 do가 필요합니다." },
            { text: "What exactly do you mean with 'flexible'?", why: "mean 뒤에는 by를 씁니다." },
          ],
          answer: 0,
          feedback: fb("What do you mean by X?", "What exactly do you mean by 'flexible'?", "exactly로 정밀하게.", "what do you mean by", "~이 무슨 뜻인가요"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:clarification-requests"], sentence: "Could you ___ on what the role involves day to day?",
          answers: ["elaborate", "expand"], traps: { explain: "explain on은 쓰지 않습니다. explain what … (on 없이).", elaborated: "Could you 뒤에는 동사원형." },
          feedback: fb("elaborate on = 자세히 설명하다.", "Could you elaborate on what the role involves?", "expand on도 가능.", "elaborate on", "~에 대해 자세히 말하다"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:clarification-requests"], sentence: "Are you saying that we should to cancel the project?",
          answers: ["Are you saying that we should cancel the project?", "Are you saying that we should cancel the project", "Are you saying we should cancel the project?"],
          feedback: fb("should + 동사원형 (to 없음).", "Are you saying that we should cancel the project?", "상대 의도 확인.", "are you saying", "~라는 말씀인가요"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:clarification-requests"], instruction: "Make it a polite indirect question starting 'Could you tell me'.", source: "What does the job involve?",
          answers: ["Could you tell me what the job involves?", "Could you tell me what the job involves"],
          feedback: fb("간접 의문문 어순 (does 삭제, -s 이동).", "Could you tell me what the job involves?", "도치 ✗.", "could you tell me", "말씀해 주실 수 있나요"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:clarification-requests"], prompt: "You missed a number in a meeting. What do you say?",
          options: [
            { text: "Sorry, did you say fifteen or fifty?", why: "정답. 구체적으로 무엇을 놓쳤는지 확인." },
            { text: "What?", why: "격식 회의에서 무례하게 들릴 수 있습니다." },
            { text: "You speak too fast.", why: "상대를 탓하는 말이라 공손하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("선택지를 주며 확인.", "Sorry, did you say fifteen or fifty?", "놓친 부분만 정확히.", "did you say", "~라고 하셨나요"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:clarification-requests"], ko: "'곧'이라고 하실 때, 이번 달을 말씀하시는 건가요?",
          words: ["When", "you", "say", "'soon',", "do", "you", "mean", "this", "month?"], answers: ["When you say 'soon', do you mean this month?"],
          feedback: fb("When you say X, do you mean Y?", "When you say 'soon', do you mean this month?", "모호한 단어 확인.", "when you say", "~라고 하실 때"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:clarification-requests"], source: "제가 제대로 이해했는지 확인하고 싶은데요, 마감이 금요일이라는 말씀인가요?",
          answers: ["I'd just like to check I've understood correctly. Are you saying the deadline is Friday?", "Just to check I've understood correctly, are you saying the deadline is Friday?", "I'd like to make sure I've understood correctly. Are you saying the deadline is Friday?", "I just want to check I've understood correctly. Are you saying that the deadline is Friday?", "Just to make sure I've understood, are you saying the deadline is Friday?"],
          feedback: fb("확인 + Are you saying …?", "Just to check I've understood correctly, are you saying the deadline is Friday?", "평서문 어순 + 상승조.", "just to check", "확인차"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 16 exam", titleKo: "16단원 시험",
      objective: "C1 16단원의 면접·리더십 어휘, 성과 서술 구문, 외교적 반대, 명확화 요청, 자신감 있는 억양, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:achievement-structures"], prompt: "I cut our energy use, ___ saved the company £20,000 a year.",
          options: [
            { text: "which", why: "정답. 앞 절 전체를 받는 which." },
            { text: "that", why: "쉼표 뒤 비제한 관계절에는 that을 쓸 수 없습니다." },
            { text: "what", why: "what은 선행사를 포함하므로 여기에 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb(", which + 결과.", "I cut our energy use, which saved the company £20,000 a year.", "성과 서술.", "save money", "돈을 절약하다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:liaise"], sentence: "I regularly ___ with suppliers to make sure deliveries arrive on time.",
          answers: ["liaise", "work", "communicate"], traps: { liase: "철자는 liaise (i가 두 번).", liaison: "liaison은 명사입니다." },
          feedback: fb("liaise with.", "I regularly liaise with suppliers.", "명사 liaison.", "liaise with", "~와 연락하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:distancing-for-tact"], sentence: "I was wondering if we can perhaps move the meeting.",
          answers: ["I was wondering if we could perhaps move the meeting", "I was wondering whether we could perhaps move the meeting"],
          feedback: fb("I was wondering + could (시제 일치·공손).", "I was wondering if we could perhaps move the meeting.", "can보다 could.", "move the meeting", "회의 일정을 옮기다"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:clarification-requests"], instruction: "Make it an indirect question starting 'Could you explain'.", source: "Why was the budget reduced?",
          answers: ["Could you explain why the budget was reduced?", "Could you explain why the budget was reduced"],
          feedback: fb("why + 주어 + 동사.", "Could you explain why the budget was reduced?", "was 도치 해제.", "could you explain", "설명해 주시겠어요"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:resilient"], prompt: "Which word best describes someone who recovers quickly from setbacks?",
          options: [
            { text: "resilient", why: "정답." },
            { text: "reluctant", why: "reluctant는 꺼리는입니다." },
            { text: "relevant", why: "relevant는 관련 있는입니다." },
          ],
          answer: 0,
          feedback: fb("resilient = 회복력 있는.", "She is resilient and recovers quickly from setbacks.", "setback = 차질.", "a setback", "차질, 좌절"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: SHACKLETON, question: "How many of the Endurance crew died?",
          options: [
            { text: "None", why: "정답. Not a single member of the Endurance crew died." },
            { text: "Five", why: "5는 함께 항해한 동료의 수입니다." },
            { text: "Twenty-eight", why: "28은 전체 대원 수입니다." },
          ],
          answer: 0,
          feedback: fb("Not a single … = 단 한 명도 ~않다.", "Not a single member of the Endurance crew died.", "부정 강조.", "not a single", "단 하나도 ~않는"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:confident-intonation"],
          audio: "I'm the right person for this role.",
          options: ["A confident statement", "A question", "An apology"], answers: ["A confident statement"],
          feedback: fb("하강조 평서문.", "i'm the RIGHT PERson for this ROLE ↘", "확신.", "the right person", "적임자"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:empower", "vocab:mentor"], ko: "그녀는 젊은 직원들을 멘토링하고 그들이 주도권을 갖도록 힘을 실어 주었다.",
          words: ["She", "mentored", "young", "staff", "and", "empowered", "them", "to", "take", "the", "lead"], answers: ["She mentored young staff and empowered them to take the lead"],
          feedback: fb("empower sb to do.", "She mentored young staff and empowered them to take the lead.", "take the lead = 주도하다.", "take the lead", "앞장서다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:clarification-requests"], prompt: "Your manager says 'We need to be more agile.' How do you ask politely what she means?",
          options: [
            { text: "When you say 'more agile', what exactly do you have in mind?", why: "정답." },
            { text: "Agile? That makes no sense.", why: "상사의 말이 말도 안 된다고 공격하는 표현입니다. what exactly do you have in mind?로 뜻을 물으세요." },
            { text: "What you mean agile?", why: "조동사 do가 빠지고 by도 빠졌습니다." },
          ],
          answer: 0,
          feedback: fb("have in mind = 염두에 두다.", "When you say 'more agile', what exactly do you have in mind?", "모호한 유행어 확인.", "have in mind", "생각하고 있다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:achievement-structures", "vocab:delegate"], source: "열 명의 팀을 이끈 경험이 있어서, 저는 업무를 효과적으로 위임하는 법을 압니다.",
          answers: ["Having led a team of ten, I know how to delegate effectively", "Having led a team of ten people, I know how to delegate tasks effectively", "Having managed a team of ten, I know how to delegate effectively", "Having led a team of ten, I know how to delegate work effectively", "Having led a team of ten people, I know how to delegate effectively"],
          feedback: fb("Having + p.p.", "Having led a team of ten, I know how to delegate effectively.", "경험 → 역량.", "delegate effectively", "효과적으로 위임하다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "achievement-structures",
      level: "C1",
      title: "Talking about achievements",
      titleKo: "성과 서술 구문",
      concept:
        "면접과 자기소개서에서는 성과를 구체적으로, 결과 중심으로 말해야 합니다. 경력 전체는 현재완료(I've worked in marketing for eight years), 구체적인 사례는 과거 시제(In 2022, I led …)로 말하고, 결과는 ', which resulted in …' 또는 ', which + 동사'로 연결합니다. 경험을 근거로 역량을 말할 때는 분사구문 Having + p.p.(Having managed a team of ten, I …)를 씁니다.",
      structure: {
        formulas: [
          "경력 요약: I've + p.p. + for/since …",
          "구체적 사례: 과거 시제 + 시점 (In 2022, I led …)",
          "결과: …, which resulted in + 명사/동명사 / …, which + 과거 동사",
          "Having + p.p., 주어 + 동사 (경험 → 현재 역량)",
          "I was responsible for + -ing / My role involved + -ing",
        ],
        parts: [
          { label: "present perfect", ko: "현재까지 이어진 경력" },
          { label: "past simple", ko: "끝난 구체적 성과" },
          { label: "which resulted in", ko: "행동 → 수치화된 결과" },
        ],
        wordOrder: "result in 뒤에는 명사 또는 동명사가 옵니다: 'which resulted in a 40% rise in sales', 'which resulted in waiting times falling by half'. Having + p.p. 분사구문의 주어는 주절의 주어와 같아야 합니다: 'Having led a team, I know …'(O), 'Having led a team, delegation is easy for me'(X, 주어 불일치).",
      },
      explanation: [
        {
          heading: "현재완료와 과거 시제의 역할 분담",
          body:
            "면접 첫 질문 'Tell me about yourself'에는 보통 현재완료로 경력을 요약합니다. 'I've worked in marketing for eight years, mainly in the tech sector.' 이것은 지금까지 이어지는 경력이라는 뜻입니다. 그다음 구체적인 사례로 넘어가면 과거 시제를 씁니다. 'In 2022, I led a project that …' 특정 과거 시점(in 2022, last year, at my previous company)이 있는데 현재완료를 쓰는 것은 흔한 실수입니다. 'I have led the project in 2022'는 틀리고 'I led the project in 2022'가 맞습니다. 결과가 지금까지 이어지면 다시 현재완료로 돌아갈 수 있습니다: 'Our scores have risen every quarter since.'",
        },
        {
          heading: "행동에서 결과로: which resulted in",
          body:
            "면접관은 무엇을 했는지보다 그 결과 무엇이 달라졌는지를 듣고 싶어 합니다. 그래서 성과 문장은 '행동 + 결과 + 가능하면 수치'의 구조를 가져야 합니다. 'I redesigned the website, which resulted in a 40% rise in sales.' 여기서 which는 앞 절 전체를 받는 비제한 관계대명사이므로 쉼표가 필요하고 that으로 바꿀 수 없습니다. 'it resulted …'처럼 쉼표로 새 절을 이으면 문법 오류가 됩니다. result in 대신 led to, meant that, saved, cut, increased 같은 구체적인 동사도 씁니다: 'which saved the company £20,000 a year'. 이런 문장 구조는 STAR 기법의 마지막 R(Result)을 표현하는 핵심 도구입니다.",
        },
        {
          heading: "Having + p.p.: 경험을 역량으로",
          body:
            "'Having managed a team of ten, I understand the challenges of leadership'처럼 Having + 과거분사로 시작하는 분사구문은 '~한 경험이 있기 때문에'라는 의미로, 과거 경험을 현재의 역량과 연결합니다. 이 구조는 두 문장(I managed a team. I understand …)을 하나로 합쳐 글을 간결하고 세련되게 만들어 자기소개서에 특히 유용합니다. 주의할 점은 분사구문의 의미상 주어가 주절의 주어와 같아야 한다는 것입니다. 'Having led a team, the job was easy'는 '일이 팀을 이끌었다'는 뜻이 되어 틀립니다. 또 같은 구조를 한 글에서 너무 자주 쓰면 부자연스러우니 한두 번만 쓰는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "I've worked in marketing for eight years, mainly in the tech sector.", ko: "저는 주로 기술 분야에서 8년간 마케팅 일을 해 왔습니다.", note: "present perfect" },
        { en: "In 2022, I led a project that finished under budget.", ko: "2022년에 예산 내로 끝난 프로젝트를 이끌었습니다.", note: "past simple" },
        { en: "I redesigned the website, which resulted in a 40% rise in sales.", ko: "웹사이트를 재설계했고, 그 결과 매출이 40% 증가했습니다.", note: "which resulted in" },
        { en: "Having managed a team of ten, I understand the challenges of leadership.", ko: "열 명의 팀을 관리해 봐서 리더십의 어려움을 이해합니다.", note: "Having + p.p." },
        { en: "I was responsible for improving customer service.", ko: "저는 고객 서비스 개선을 담당했습니다.", note: "responsible for" },
        { en: "I cut our energy use, which saved the company £20,000 a year.", ko: "에너지 사용을 줄여 회사가 연간 2만 파운드를 절약했습니다.", note: ", which + verb" },
      ],
      mistakes: [
        { wrong: "I have led the project in 2022.", right: "I led the project in 2022.", why: "특정 과거 시점 = 과거 시제." },
        { wrong: "I redesigned the website, it resulted a rise in sales.", right: "I redesigned the website, which resulted in a rise in sales.", why: "쉼표 연결 ✗, result in." },
        { wrong: "Having led a team, the job was easy for me.", right: "Having led a team, I found the job easy.", why: "분사구문 주어 불일치." },
      ],
      comparison: {
        title: "약한 표현 vs 성과 중심 표현",
        headers: ["약한 표현", "성과 중심 표현"],
        rows: [
          { a: "I did the website.", b: "I redesigned the website, which resulted in a 40% rise in sales." },
          { a: "I was a manager. I know leadership.", b: "Having managed a team of ten, I understand leadership." },
          { a: "I work in marketing since 2016.", b: "I've worked in marketing since 2016." },
        ],
        summary: "경력은 현재완료, 사례는 과거, 결과는 which resulted in + 수치로 연결하세요.",
      },
    },
    {
      id: "distancing-for-tact",
      level: "C1",
      title: "Diplomatic disagreement: distancing",
      titleKo: "외교적 반대: 거리 두기 문법",
      concept:
        "영어에서는 문법적으로 '거리'를 두어 반대 의견이나 제안을 부드럽게 만듭니다. 현재의 생각을 과거 진행형으로 말하고(I was wondering whether …), 단정 대신 가정·조동사를 쓰고(I'd have thought …, we might/could …), 부정 의문문으로 동의를 구하며(Wouldn't it be better to …?), 부정어 + 긍정 단어로 비판을 완화합니다(I'm not sure that's a good idea). 상대의 말을 먼저 인정하는 것(I take your point, but …)도 중요합니다.",
      structure: {
        formulas: [
          "I was wondering whether/if + 주어 + might/could …",
          "Wouldn't it be better/more sensible to …?",
          "I'd have thought (that) + 절",
          "I'm not sure (that) + 절 / I'm not entirely convinced",
          "I take your point / I see what you mean, but …",
        ],
        parts: [
          { label: "past for distance", ko: "과거 시제·진행형으로 현재의 공손함" },
          { label: "modals", ko: "might, could, would로 단정 완화" },
          { label: "negative questions", ko: "Wouldn't it …? 동의 유도형 제안" },
        ],
        wordOrder: "I was wondering 뒤에는 if/whether + 평서문 어순이 오고, 시제 일치로 could/might를 씁니다: 'I was wondering if we could …'. 부정 의문문은 Wouldn't/Shouldn't + 주어 + 동사원형 순서입니다. 완화 장치는 겹쳐 쓸 수 있습니다: 'I was thinking we could perhaps …'.",
      },
      explanation: [
        {
          heading: "과거형으로 만드는 공손함",
          body:
            "'I was wondering whether we might consider a different timeline'은 과거 진행형이지만 과거의 일을 말하는 것이 아닙니다. 현재의 생각을 과거형으로 표현하면 '확정된 의견이 아니라 잠깐 든 생각'처럼 들려 상대에게 부담을 덜 줍니다. 마찬가지로 'I was thinking we could perhaps approach it differently'도 지금의 제안입니다. 여기에 might, could, perhaps 같은 완화어를 더하면 더욱 부드러워집니다. 'I'd have thought the budget was too tight'의 I'd have thought는 '저라면 ~라고 생각했을 텐데요'라는 뜻으로, 정중하지만 분명한 반대 의견을 나타냅니다. 이런 표현은 특히 상사나 고객에게 반대할 때 유용합니다.",
        },
        {
          heading: "부정 의문문과 부분 부정",
          body:
            "'Wouldn't it be better to wait until after the launch?'처럼 부정 의문문으로 제안하면 '당신도 그렇게 생각하지 않나요?'라는 느낌으로 상대의 동의를 이끌어 냅니다. 직접 'We should wait'라고 하는 것보다 상대가 결정에 참여하는 느낌을 줍니다. 비판할 때는 부정어 + 긍정 단어를 씁니다. 'That's a bad idea' 대신 'I'm not sure that's a good idea', 'It's wrong' 대신 'I don't think that's quite right'라고 합니다. 'I'm not entirely convinced'의 not entirely는 '완전히는 아니다'라는 부분 부정으로, 반대하면서도 여지를 남깁니다.",
        },
        {
          heading: "인정하고, 반대하고, 대안을 제시하기",
          body:
            "외교적 반대의 기본 구조는 '인정 → but → 반대 → 대안'입니다. 'I take your point about speed, but I'm not entirely convinced we're ready. Wouldn't it make more sense to test it with a smaller group first?' 먼저 상대의 논점을 인정하는 표현(I take your point, I see what you mean, That's a fair point)은 상대가 무시당했다고 느끼지 않게 합니다. 다만 이런 완화 표현을 너무 많이 겹치면 오히려 의견이 무엇인지 불분명해지므로, 핵심 반대 내용은 분명히 전달해야 합니다. 한국어의 공손한 말투를 영어로 옮길 때 높임말 대신 이런 문법적 거리 두기를 사용한다고 생각하면 됩니다.",
        },
      ],
      examples: [
        { en: "I was wondering whether we might consider a different timeline.", ko: "다른 일정을 고려해 볼 수도 있지 않을까 생각했습니다.", note: "past progressive" },
        { en: "Wouldn't it be better to wait until after the launch?", ko: "출시 이후까지 기다리는 게 낫지 않을까요?", note: "negative question" },
        { en: "I'd have thought the budget was too tight.", ko: "예산이 너무 빠듯하지 않나 싶었는데요.", note: "I'd have thought" },
        { en: "I'm not sure that's a good idea.", ko: "그게 좋은 생각인지 잘 모르겠습니다.", note: "softened criticism" },
        { en: "I take your point, but I'm not entirely convinced.", ko: "말씀은 이해하지만 완전히 납득되지는 않습니다.", note: "acknowledge + disagree" },
        { en: "I was thinking we could perhaps approach it differently.", ko: "다르게 접근해 볼 수도 있지 않을까 생각했습니다.", note: "stacked softeners" },
      ],
      mistakes: [
        { wrong: "I wonder you consider a different timeline.", right: "I was wondering whether you might consider a different timeline.", why: "whether/if 필요." },
        { wrong: "I was wondering if we can move the meeting.", right: "I was wondering if we could move the meeting.", why: "과거형과 시제 일치 + 공손." },
        { wrong: "I'd have think the budget is too tight.", right: "I'd have thought the budget was too tight.", why: "have + 과거분사." },
      ],
      comparison: {
        title: "직설적 표현 vs 외교적 표현",
        headers: ["직설적", "외교적"],
        rows: [
          { a: "Your timeline is wrong.", b: "I was wondering whether we might consider a different timeline." },
          { a: "We should wait.", b: "Wouldn't it be better to wait?" },
          { a: "That's a bad idea.", b: "I'm not sure that's a good idea." },
          { a: "No, I disagree.", b: "I take your point, but I'm not entirely convinced." },
        ],
        summary: "과거형·조동사·부정 의문문으로 거리를 두되, 반대의 핵심은 분명히 전달하세요.",
      },
    },
    {
      id: "clarification-requests",
      level: "C1",
      title: "Asking for clarification",
      titleKo: "명확화 요청",
      concept:
        "회의, 면접, 협상에서 상대의 말이 모호하거나 일부를 놓쳤을 때는 추측하지 말고 정확히 확인해야 합니다. 모호한 단어를 짚는 'When you say X, do you mean Y?', 'What exactly do you mean by X?', 더 자세한 설명을 청하는 'Could you elaborate on …?', 상대의 의도를 확인하는 'Are you saying (that) …?', 공손한 간접 의문문 'Could you tell me what …?' 등이 대표적입니다.",
      structure: {
        formulas: [
          "When you say X, do you mean Y?",
          "What exactly do you mean by X?",
          "Could you elaborate on / expand on + 명사?",
          "Are you saying (that) + 평서문?",
          "Could you tell/explain + wh- + 주어 + 동사?",
        ],
        parts: [
          { label: "mean by", ko: "mean 뒤 전치사는 by (with ✗)" },
          { label: "elaborate on", ko: "자세히 설명하다 (explain on ✗)" },
          { label: "indirect question", ko: "Could you tell me + 평서문 어순" },
        ],
        wordOrder: "직접 의문문(What do you mean by …?)에는 do 조동사가 필요하고, 간접 의문문(Could you tell me what the job involves?)에는 do를 쓰지 않고 평서문 어순을 씁니다. 'Are you saying …?' 뒤에도 평서문 어순이 오며, 말할 때는 끝을 올려 확인을 구합니다.",
      },
      explanation: [
        {
          heading: "모호한 단어 짚기",
          body:
            "회의에서 'We need to be more agile', 'The deadline is soon', 'We want someone flexible'처럼 모호한 말을 들으면 사람마다 다르게 이해할 수 있습니다. 이때 'When you say \"soon\", do you mean this month?'처럼 상대가 쓴 단어를 그대로 인용하고 구체적인 해석을 제시하면, 상대는 예/아니요로 쉽게 답할 수 있습니다. 'What exactly do you mean by \"flexible\"?'는 해석을 상대에게 맡기는 열린 질문입니다. mean 뒤에는 by를 쓴다는 점에 주의하세요. 'mean with'는 틀린 표현입니다. exactly를 넣으면 '정확히' 알고 싶다는 뜻이 되지만, 어조에 따라 따지는 것처럼 들릴 수 있으니 부드럽게 말하세요.",
        },
        {
          heading: "더 자세한 설명 요청하기",
          body:
            "면접에서 직무에 대해 더 알고 싶을 때는 'Could you elaborate on what the role involves day to day?'나 'Could you expand on that?'이라고 합니다. elaborate on과 expand on은 '이미 말한 내용을 더 자세히 설명하다'라는 뜻입니다. explain은 on과 함께 쓰지 않으므로 'Could you explain what the role involves?'처럼 써야 합니다. 질문을 공손하게 하려면 간접 의문문을 씁니다. 'What does the job involve?' → 'Could you tell me what the job involves?' 이때 does가 사라지고 동사에 -s가 붙는 변화를 정확히 해야 합니다. 'Could you tell me what does the job involve?'는 흔한 오류입니다.",
        },
        {
          heading: "의도 확인과 놓친 정보 다시 묻기",
          body:
            "상대의 말이 예상 밖이거나 중요한 결정을 담고 있으면 'Are you saying that we should cancel the project?'처럼 의도를 확인합니다. 이 질문은 오해를 막을 뿐 아니라, 상대가 자신의 말을 다시 생각하게 만드는 효과도 있습니다. 숫자나 이름을 놓쳤을 때는 'What?'이나 'Pardon?' 대신 'Sorry, did you say fifteen or fifty?'처럼 무엇을 놓쳤는지 구체적으로 물으면 효율적이고 전문적으로 들립니다. 확인 전에 'Just to check I've understood correctly, …'를 붙이면 책임을 내 이해력에 두어 더욱 정중해집니다. 확인 후에는 'Thanks, that's clear now'로 마무리합니다.",
        },
      ],
      examples: [
        { en: "When you say 'soon', do you mean this month?", ko: "'곧'이라고 하실 때, 이번 달을 말씀하시는 건가요?", note: "when you say" },
        { en: "What exactly do you mean by 'flexible'?", ko: "'유연한'이 정확히 무슨 뜻인가요?", note: "mean by" },
        { en: "Could you elaborate on what the role involves day to day?", ko: "이 직무가 매일 어떤 일을 하는지 자세히 말씀해 주시겠어요?", note: "elaborate on" },
        { en: "Are you saying that we should cancel the project?", ko: "프로젝트를 취소해야 한다는 말씀인가요?", note: "are you saying" },
        { en: "Could you tell me what the job involves?", ko: "그 일이 어떤 업무를 포함하는지 말씀해 주실 수 있나요?", note: "indirect question" },
        { en: "Sorry, did you say fifteen or fifty?", ko: "죄송한데 15라고 하셨나요, 50이라고 하셨나요?", note: "checking a number" },
      ],
      mistakes: [
        { wrong: "What exactly do you mean with 'flexible'?", right: "What exactly do you mean by 'flexible'?", why: "mean by." },
        { wrong: "Could you explain on what the role involves?", right: "Could you elaborate on what the role involves?", why: "explain on ✗." },
        { wrong: "Could you tell me what does the job involve?", right: "Could you tell me what the job involves?", why: "간접 의문문 어순." },
      ],
      comparison: {
        title: "직접 질문 vs 공손한 명확화 요청",
        headers: ["직접 질문", "공손한 요청"],
        rows: [
          { a: "What?", b: "Sorry, did you say fifteen or fifty?" },
          { a: "What does the job involve?", b: "Could you tell me what the job involves?" },
          { a: "Explain more.", b: "Could you elaborate on that?" },
          { a: "You want to cancel?", b: "Are you saying that we should cancel the project?" },
        ],
        summary: "추측하지 말고 확인하세요. 모호한 단어는 인용해 짚고, 공손함은 간접 의문문으로 더하세요.",
      },
    },
  ],
  pron: [
    {
      id: "confident-intonation",
      level: "C1",
      title: "Confident intonation",
      titleKo: "자신감 있는 억양 (하강조와 업토크 피하기)",
      sounds: [
        { symbol: "↘", label: "평서문 끝 분명한 하강 = 확신" },
        { symbol: "↗ (uptalk)", label: "평서문 끝 상승 = 불확실하게 들릴 수 있음" },
        { symbol: "STRESS", label: "핵심 동사·수치에 강세" },
        { symbol: "| pause |", label: "핵심 앞 짧은 멈춤 = 침착함" },
      ],
      mouth:
        "자신감 있게 말하려면 입을 충분히 벌려 모음을 분명히 내고, 문장 끝까지 소리를 유지합니다. 문장 끝을 삼키거나 흐리면 자신감이 없어 보입니다. 마지막 내용어의 강세 음절에서 음을 내리고 그대로 마무리합니다.",
      voicing:
        "가슴에서 울리는 안정적인 목소리로 말하고, 문장 끝에서 음높이를 분명히 낮춥니다. 긴장하면 목소리가 높아지고 빨라지므로, 숨을 충분히 쉬고 핵심 앞에서 잠깐 멈추세요. 강조할 동사와 숫자는 음높이를 올렸다가 내리는 하강조로 말합니다.",
      koreanDifficulty:
        "한국어는 문장 끝(~요, ~다)의 어미로 태도를 나타내기 때문에, 한국인 학습자는 영어 문장 끝의 억양에 덜 신경 쓰는 경향이 있습니다. 또 면접처럼 긴장된 상황에서 평서문 끝을 올리면(업토크) '이게 맞나요?'처럼 들려 확신이 없어 보일 수 있습니다. sort of, kind of, maybe를 반복하는 습관도 자신감을 떨어뜨립니다. 성과를 말할 때는 짧은 문장 + 하강조를 연습하세요.",
      stress:
        "성과 문장에서는 행동 동사와 결과 수치에 강세를 둡니다: 'I inCREASED SALES by THIRty per cent.' 자신을 낮추는 단어(just, only, a bit)는 빼거나 약하게 말합니다. 형용사 confident는 CON-fident로 첫 음절에 강세가 옵니다.",
      linking:
        "자연스러운 연음을 유지하되, 핵심 수치 앞에서는 끊습니다: 'I led_a team | of TWELVE people.' 지나치게 끊어 말하면 로봇처럼 들리므로, 의미 단위 안에서는 이어서 말합니다.",
      intonation:
        "평서문은 하강조로 끝냅니다: 'I delivered the project two weeks ahead of schedule ↘.' 목록은 마지막 항목만 하강합니다: 'I'm organised ↗, reliable ↗ and calm under pressure ↘.' 질문을 받을 때와 달리 자신을 소개할 때는 상승조를 피합니다.",
      examples: [
        { word: "confident", ipa: "/ˈkɒnfɪdənt/", ko: "자신감 있는" },
        { word: "achievement", ipa: "/əˈtʃiːvmənt/", ko: "성과" },
        { word: "accomplishment", ipa: "/əˈkʌmplɪʃmənt/", ko: "업적" },
        { word: "delegate (v)", ipa: "/ˈdelɪɡeɪt/", ko: "위임하다" },
        { word: "decisive", ipa: "/dɪˈsaɪsɪv/", ko: "결단력 있는" },
        { word: "resilient", ipa: "/rɪˈzɪliənt/", ko: "회복력 있는" },
        { word: "visionary", ipa: "/ˈvɪʒənri/", ko: "선견지명 있는" },
        { word: "proactive", ipa: "/prəʊˈæktɪv/", ko: "선제적인" },
        { word: "liaise", ipa: "/liˈeɪz/", ko: "연락하다" },
        { word: "schedule", ipa: "/ˈʃedjuːl/", ko: "일정 (영국식)" },
        { word: "strength", ipa: "/streŋθ/", ko: "강점" },
      ],
    },
  ],
  vocab: [
    {
      id: "track-record", word: "track record", ko: "실적, 지금까지의 성과", ipa: "/ˈtræk ˌrekɔːd/", pos: "noun", level: "C1",
      examples: [
        { en: "She has a proven track record of delivering projects on time.", ko: "그녀는 프로젝트를 제때 완수한 검증된 실적이 있다." },
        { en: "The company has a poor track record on safety.", ko: "그 회사는 안전 면에서 실적이 좋지 않다." },
      ],
      synonyms: ["record", "history", "background"], antonyms: [], collocations: ["a proven track record", "a strong track record", "a track record of"],
      mistake: "record track ✗ (어순).",
      usage: "과거의 성과나 행적으로 판단하는 능력.",
    },
    {
      id: "spearhead", word: "spearhead", ko: "선봉에 서다, 주도하다", ipa: "/ˈspɪəhed/", pos: "verb", level: "C1",
      examples: [
        { en: "I spearheaded a campaign that doubled our social media following.", ko: "저는 소셜 미디어 팔로워를 두 배로 늘린 캠페인을 주도했습니다." },
        { en: "She spearheaded the company's move into Asia.", ko: "그녀가 회사의 아시아 진출을 주도했다." },
      ],
      synonyms: ["lead", "head up", "drive"], antonyms: ["follow"], collocations: ["spearhead a campaign", "spearhead an initiative"],
      mistake: "spear(창 + 찌르다)와 구별.",
      usage: "새로운 활동이나 변화를 앞장서서 이끌다.",
    },
    {
      id: "streamline", word: "streamline", ko: "간소화하다, 효율화하다", ipa: "/ˈstriːmlaɪn/", pos: "verb", level: "C1",
      examples: [
        { en: "I streamlined the ordering process, which cut delivery times by a third.", ko: "주문 절차를 간소화해 배송 시간을 3분의 1 줄였습니다." },
        { en: "The new software will streamline our work.", ko: "새 소프트웨어가 업무를 효율화할 것이다." },
      ],
      synonyms: ["simplify", "rationalise"], antonyms: ["complicate"], collocations: ["streamline a process", "streamlined operations"],
      mistake: "stream(흐르다)과 구별.",
      usage: "불필요한 단계를 없애 더 효율적으로 만들다.",
    },
    {
      id: "proactive", word: "proactive", ko: "선제적인, 주도적인", ipa: "/prəʊˈæktɪv/", pos: "adjective", level: "C1",
      examples: [
        { en: "Rather than waiting for problems, I try to be proactive.", ko: "문제를 기다리기보다 선제적으로 움직이려고 합니다." },
        { en: "We need a more proactive approach to safety.", ko: "안전에 대해 더 선제적인 접근이 필요하다." },
      ],
      synonyms: ["enterprising", "forward-thinking"], antonyms: ["reactive", "passive"], collocations: ["a proactive approach", "take proactive steps"],
      mistake: "productive(생산적인)와 구별.",
      usage: "문제가 생기기 전에 미리 행동하는.",
    },
    {
      id: "accomplishment", word: "accomplishment", ko: "업적, 성취", ipa: "/əˈkʌmplɪʃmənt/", pos: "noun", level: "C1",
      examples: [
        { en: "The accomplishment I'm proudest of is creating a training programme.", ko: "제가 가장 자랑스러워하는 성과는 교육 프로그램을 만든 것입니다." },
        { en: "Finishing a marathon is a real accomplishment.", ko: "마라톤 완주는 진정한 성취다." },
      ],
      synonyms: ["achievement", "success"], antonyms: ["failure"], collocations: ["a major accomplishment", "a sense of accomplishment"],
      mistake: "동사 accomplish.",
      usage: "노력으로 이룬 성과.",
    },
    {
      id: "liaise", word: "liaise", ko: "연락하다, 협력하다", ipa: "/liˈeɪz/", pos: "verb", level: "C1",
      examples: [
        { en: "My role involved liaising with clients in five countries.", ko: "제 역할은 5개국 고객과 연락하는 것이었습니다." },
        { en: "I regularly liaise with suppliers.", ko: "저는 정기적으로 공급업체와 협력합니다." },
      ],
      synonyms: ["communicate", "coordinate", "work with"], antonyms: [], collocations: ["liaise with", "liaise closely"],
      mistake: "철자 liaise (i 두 번). 명사 liaison.",
      usage: "업무상 다른 사람·조직과 정보를 주고받으며 협력하다.",
      register: "formal",
    },
    {
      id: "delegate", word: "delegate", ko: "위임하다; 대표", ipa: "/ˈdelɪɡeɪt/", pos: "verb", level: "C1",
      examples: [
        { en: "A good manager knows how to delegate tasks.", ko: "좋은 관리자는 업무를 위임할 줄 안다." },
        { en: "I'll delegate the testing to Mina's team.", ko: "테스트는 미나 팀에 맡기겠습니다." },
      ],
      synonyms: ["assign", "entrust", "hand over"], antonyms: [], collocations: ["delegate tasks", "delegate responsibility", "delegate to"],
      mistake: "명사(대표)는 /ˈdelɪɡət/로 끝 발음이 다름.",
      usage: "업무나 권한을 다른 사람에게 맡기다.",
    },
    {
      id: "mentor", word: "mentor", ko: "멘토(하다), 조언·지도하다", ipa: "/ˈmentɔː/", pos: "verb", level: "C1",
      examples: [
        { en: "She mentored several young engineers.", ko: "그녀는 여러 젊은 엔지니어를 지도했다." },
        { en: "He acted as a mentor to new staff.", ko: "그는 신입 직원의 멘토 역할을 했다." },
      ],
      synonyms: ["guide", "coach", "advise"], antonyms: [], collocations: ["mentor young staff", "act as a mentor", "a mentoring scheme"],
      mistake: "동사로 쓸 때 to 없이 목적어.",
      usage: "경험이 적은 사람을 장기적으로 조언하고 이끌다.",
    },
    {
      id: "empower", word: "empower", ko: "권한을 주다, 힘을 실어 주다", ipa: "/ɪmˈpaʊə/", pos: "verb", level: "C1",
      examples: [
        { en: "Good leaders empower their staff to make their own decisions.", ko: "좋은 리더는 직원이 스스로 결정하도록 권한을 준다." },
        { en: "The programme aims to empower women in business.", ko: "그 프로그램은 비즈니스 분야 여성의 역량 강화를 목표로 한다." },
      ],
      synonyms: ["enable", "authorise", "equip"], antonyms: ["disempower", "restrict"], collocations: ["empower sb to do", "empower employees", "feel empowered"],
      mistake: "power(동력을 공급하다)와 구별.",
      usage: "다른 사람이 스스로 행동할 수 있도록 권한이나 자신감을 주다.",
    },
    {
      id: "visionary", word: "visionary", ko: "선견지명 있는 (사람)", ipa: "/ˈvɪʒənri/", pos: "adjective", level: "C1",
      examples: [
        { en: "She was a visionary leader who saw the future of the industry.", ko: "그녀는 업계의 미래를 내다본 선견지명 있는 리더였다." },
        { en: "His visionary ideas changed the company.", ko: "그의 선견지명 있는 아이디어가 회사를 바꾸었다." },
      ],
      synonyms: ["forward-looking", "innovative", "far-sighted"], antonyms: ["short-sighted"], collocations: ["a visionary leader", "a visionary idea"],
      mistake: "명사로도 쓰임 (a visionary).",
      usage: "미래를 상상하고 계획하는 능력이 뛰어난.",
    },
    {
      id: "decisive", word: "decisive", ko: "결단력 있는; 결정적인", ipa: "/dɪˈsaɪsɪv/", pos: "adjective", level: "C1",
      examples: [
        { en: "In a crisis, people need a decisive leader.", ko: "위기 때 사람들은 결단력 있는 리더를 필요로 한다." },
        { en: "It was a decisive moment in the war.", ko: "그것은 전쟁의 결정적인 순간이었다." },
      ],
      synonyms: ["firm", "resolute", "determined"], antonyms: ["indecisive", "hesitant"], collocations: ["decisive action", "a decisive leader", "a decisive role"],
      mistake: "decided(확고한)와 구별.",
      usage: "빠르고 분명하게 결정하는; 결과를 좌우하는.",
    },
    {
      id: "resilient", word: "resilient", ko: "회복력 있는, 잘 이겨 내는", ipa: "/rɪˈzɪliənt/", pos: "adjective", level: "C1",
      examples: [
        { en: "After the company nearly went bankrupt, she proved remarkably resilient.", ko: "회사가 파산할 뻔한 뒤 그녀는 놀라운 회복력을 보였다." },
        { en: "Children are often more resilient than we think.", ko: "아이들은 종종 우리 생각보다 회복력이 강하다." },
      ],
      synonyms: ["tough", "adaptable", "strong"], antonyms: ["fragile", "vulnerable"], collocations: ["remarkably resilient", "a resilient economy", "build resilience"],
      mistake: "resistant(저항하는)와 구별.",
      usage: "어려움이나 실패에서 빨리 회복하는.",
    },
  ],
};
