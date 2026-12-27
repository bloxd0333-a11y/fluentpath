import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u1";

const TWO_PAPERS =
  "(연습용 가상 기사 두 편: 같은 사건, 다른 매체)\nVERSION A (a popular tabloid)\nCHAOS AT THE TOWN HALL! Furious locals stormed out of a council meeting last night after bosses dropped a bombshell: the much-loved Riverside Library is set to shut its doors for good. 'It's a disgrace,' fumed mum-of-three Karen Hill, 42. 'They've pulled the rug out from under us.' Council chiefs say they're strapped for cash, but angry residents reckon the cash-strapped council has wasted millions on fancy new offices. One thing's for sure: this fight is far from over.\nVERSION B (a broadsheet newspaper)\nResidents voiced strong opposition at a council meeting yesterday evening following the announcement that Riverside Library is to close permanently. The council attributed the decision to a budget shortfall of £1.2 million, which it said had left it with 'no viable alternative'. A number of those present questioned the council's spending priorities, citing the recent refurbishment of its headquarters. Karen Hill, a local parent, described the closure as 'deeply disappointing' and said residents had not been adequately consulted. The council has indicated that it will review proposals for community-run services before a final decision is taken in March.";

export const c2u1: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Register markers", titleKo: "문체 표지어",
      objective: "글의 격식 수준을 드러내는 어휘(commence, endeavour, ascertain, deem)와 문체를 설명하는 어휘(colloquial, jargon)를 익히고, 일상어와의 대응을 구별합니다.",
      vocabIds: ["commence", "endeavour", "ascertain", "deem", "colloquial", "jargon"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:commence"], prompt: "Which word is the most formal equivalent of 'start' in 'The ceremony will ___ at 10 a.m.'?",
          options: [
            { text: "commence", why: "정답. 공식 안내문의 '시작하다'." },
            { text: "kick off", why: "kick off는 비격식 구동사입니다." },
            { text: "get going", why: "get going은 구어 표현입니다." },
          ],
          answer: 0,
          feedback: fb("commence = start (격식).", "The ceremony will commence at 10 a.m.", "일상 대화에서 commence는 과장되게 들림.", "commence proceedings", "절차를 개시하다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:ascertain"], sentence: "The inquiry will attempt to ___ the cause of the accident.",
          answers: ["ascertain", "establish", "determine"], traps: { assert: "assert는 주장하다입니다.", ascend: "ascend는 오르다입니다." },
          feedback: fb("ascertain = find out (격식).", "The inquiry will attempt to ascertain the cause of the accident.", "확실히 알아내다.", "ascertain whether", "~인지 확인하다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:deem"], prompt: "The building was ___ unsafe and closed immediately.",
          options: [
            { text: "deemed", why: "정답. ~로 간주되다 (격식)." },
            { text: "doomed", why: "doomed는 '운이 다한'으로, 판단 결과를 말하지 않습니다." },
            { text: "dimmed", why: "dimmed는 빛을 '어둡게 했다'입니다. '~하다고 여겨지다'는 deemed입니다." },
          ],
          answer: 0,
          feedback: fb("be deemed + 형용사 = ~로 판단되다.", "The building was deemed unsafe.", "consider보다 격식.", "as you deem appropriate", "적절하다고 판단하시는 대로"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:endeavour"], sentence: "We will endeavour for reply within five working days.",
          answers: ["We will endeavour to reply within five working days"],
          feedback: fb("endeavour to + 동사원형.", "We will endeavour to reply within five working days.", "try의 격식어.", "every endeavour", "모든 노력"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:colloquial"], sentence: "'Gonna' and 'wanna' are ___ forms that are best avoided in formal writing.",
          answers: ["colloquial", "informal", "spoken"], traps: { colonial: "colonial은 식민지의입니다.", collegial: "collegial은 동료 간의입니다." },
          feedback: fb("colloquial = 구어체의.", "'Gonna' is a colloquial form.", "명사 colloquialism.", "colloquial English", "구어 영어"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:jargon"], ko: "그 보고서는 전문 용어로 가득해 일반 독자는 이해하기 어렵다.",
          words: ["The", "report", "is", "so", "full", "of", "jargon", "that", "ordinary", "readers", "struggle", "to", "follow", "it"], answers: ["The report is so full of jargon that ordinary readers struggle to follow it"],
          feedback: fb("jargon = (불필요한) 전문 용어.", "The report is so full of jargon that ordinary readers struggle to follow it.", "so … that 구조.", "legal jargon", "법률 용어"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:deem", "vocab:ascertain"], source: "위원회는 사실을 확인하기 전에는 조치를 취하는 것이 부적절하다고 판단했다.",
          answers: ["The committee deemed it inappropriate to take action before ascertaining the facts", "The committee deemed it inappropriate to act before ascertaining the facts", "The committee deemed it inappropriate to take action until the facts had been ascertained", "The committee deemed it inappropriate to take action before the facts were ascertained", "The committee considered it inappropriate to take action before ascertaining the facts"],
          feedback: fb("deem it + 형용사 + to부정사.", "The committee deemed it inappropriate to take action before ascertaining the facts.", "가목적어 it.", "deem it necessary", "필요하다고 판단하다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Shifting register", titleKo: "문체 전환과 일관성",
      objective: "같은 내용을 라틴어계 격식 어휘(obtain, require, assist)와 게르만계 일상 어휘·구동사(get, need, help out)로 바꾸어 문체를 전환하고, 한 글 안에서 문체가 충돌하는(register clash) 문장을 찾아 고칩니다.",
      grammarTopicId: "register-consistency",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:register-consistency"], prompt: "Which sentence contains a register clash?",
          options: [
            { text: "We regret to inform you that your application has been, like, totally rejected.", why: "정답. 격식 문장에 like, totally가 섞였습니다." },
            { text: "We regret to inform you that your application has been unsuccessful.", why: "처음부터 끝까지 격식 문체로 일관됩니다." },
            { text: "Sorry, but you didn't get the job this time.", why: "일관된 비격식 문체입니다." },
          ],
          answer: 0,
          feedback: fb("register clash = 문체 충돌.", "We regret to inform you that your application has been unsuccessful.", "한 글 안에서 일관성.", "register clash", "문체 충돌"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:register-consistency"], sentence: "Formal: 'Visitors are ___ to sign in at reception.' (informal: need to)",
          answers: ["required", "requested", "asked"], traps: { needed: "be needed to는 '필요로 되다'라는 어색한 수동입니다. be required to.", wanted: "be wanted to는 쓰지 않는 구조입니다." },
          feedback: fb("need to → be required to.", "Visitors are required to sign in at reception.", "공지문 문체.", "be required to", "~해야 한다"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:register-consistency"], sentence: "Dear Sir or Madam, I am writing to find out about your courses and stuff.",
          answers: ["Dear Sir or Madam, I am writing to enquire about your courses", "Dear Sir or Madam, I am writing to inquire about your courses", "Dear Sir or Madam, I am writing to enquire about your courses and related services", "Dear Sir or Madam, I am writing to find out about your courses"],
          feedback: fb("and stuff = 구어.", "Dear Sir or Madam, I am writing to enquire about your courses.", "격식 편지에서는 enquire.", "enquire about", "~에 대해 문의하다"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:register-consistency"], instruction: "Rewrite in a formal register.", source: "We need to find out what went wrong and sort it out.",
          answers: ["We need to establish what went wrong and resolve it", "We must ascertain what went wrong and resolve the problem", "We need to determine what went wrong and rectify it", "It is necessary to establish what went wrong and resolve the issue", "We need to ascertain what went wrong and resolve it"],
          feedback: fb("find out → establish/ascertain, sort out → resolve.", "We need to establish what went wrong and resolve it.", "구동사 → 라틴어계 동사.", "resolve an issue", "문제를 해결하다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:register-consistency"], prompt: "A friend texts 'Can you help me move on Saturday?' Which reply is NOT appropriate in register?",
          options: [
            { text: "I shall endeavour to render assistance on the aforementioned date.", why: "정답. 친구에게 지나치게 격식적이라 우스꽝스럽습니다." },
            { text: "Sure, what time?", why: "친구 사이에 자연스럽습니다." },
            { text: "Sorry, I can't make it this weekend.", why: "자연스러운 비격식 거절입니다." },
          ],
          answer: 0,
          feedback: fb("지나친 격식도 문체 오류.", "Sure, what time?", "상황에 맞는 문체.", "can't make it", "못 가다"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:register-consistency"], ko: "고객께서는 추가 지원이 필요하시면 저희에게 연락하시기 바랍니다.",
          words: ["Customers", "requiring", "further", "assistance", "should", "contact", "us"], answers: ["Customers requiring further assistance should contact us"],
          feedback: fb("requiring = who require (격식 축약).", "Customers requiring further assistance should contact us.", "need help → require assistance.", "further assistance", "추가 지원"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:register-consistency"], source: "(격식 공지문으로) 건물 내 흡연은 금지되어 있습니다.",
          answers: ["Smoking is prohibited in the building", "Smoking is prohibited inside the building", "Smoking is not permitted in the building", "Smoking is strictly prohibited in the building", "Smoking is forbidden in the building"],
          feedback: fb("공지문 = 수동 + 격식 동사.", "Smoking is prohibited in the building.", "Don't smoke here보다 격식.", "is not permitted", "허용되지 않는다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: tone of voice", titleKo: "발음: 목소리 어조",
      objective: "같은 말도 음높이의 폭(pitch range)에 따라 따뜻함·관심(넓은 폭)과 무관심·냉담함(좁고 평평한 폭)이 다르게 전달됨을 이해하고, 상황에 맞는 어조로 말합니다.",
      pronunciationId: "attitude-pitch-range",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:attitude-pitch-range"], prompt: "Someone says 'That's great' in a flat, low voice with almost no change in pitch. What do they probably mean?",
          options: [
            { text: "They are not really impressed", why: "정답. 평평하고 낮은 어조 = 무관심이나 실망." },
            { text: "They are extremely excited", why: "신난 상태라면 음높이의 폭이 넓어집니다." },
            { text: "They are asking a question", why: "의문의 억양이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("좁은 음역 = 무관심.", "that's GREAT (flat) vs that's ↗GREAT↘ (wide)", "말보다 어조가 우선.", "flat tone", "평평한 어조"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:attitude-pitch-range", "speaking"],
          target: "Congratulations! That's wonderful news!",
          feedback: fb("넓은 음역 = 진심 어린 기쁨.", "congratuLAtions | that's WONderful NEWS", "강세 음절에서 높게 올렸다 내리기.", "wonderful news", "멋진 소식"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:attitude-pitch-range", "listening"],
          audio: "Oh, I'm so sorry to hear that.",
          options: ["Sympathy", "Excitement", "Anger"], answers: ["Sympathy"],
          feedback: fb("공감 = 부드럽고 낮은 하강.", "oh | i'm SO SORry to HEAR that", "천천히, 부드럽게.", "sorry to hear that", "안타깝네요"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:attitude-pitch-range"], prompt: "Why might a Korean speaker of English sound unintentionally cold?",
          options: [
            { text: "Using a narrow pitch range, because Korean relies more on endings than on pitch to show attitude", why: "정답." },
            { text: "Speaking too loudly", why: "크기보다 음높이의 폭이 핵심입니다." },
            { text: "Using too many polite words", why: "공손한 어휘는 차갑게 들리게 하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("한국어는 어미로 태도 표시.", "영어는 음높이 폭으로 태도 표시", "의식적으로 폭을 넓히기.", "pitch range", "음역"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:attitude-pitch-range", "speaking"],
          target: "Thank you so much for your help. I really appreciate it.",
          feedback: fb("so, really에서 음을 높게.", "THANK you SO MUCH for your HELP | i REALly apPREciate it", "감사는 따뜻하게.", "really appreciate", "정말 감사하다"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:attitude-pitch-range", "listening"],
          audio: "Well, that's one way of looking at it.",
          answers: ["Well, that's one way of looking at it.", "Well, that's one way of looking at it", "Well that's one way of looking at it"],
          feedback: fb("완곡한 반대 어조.", "WELL | that's ONE WAY of LOOKing at it", "one way = 내 생각은 다름.", "one way of looking at it", "하나의 관점"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "One message, three audiences", titleKo: "말하기: 청중별 메시지",
      objective: "같은 소식(행사 연기)을 친구, 동료, 고객이라는 세 청중에게 각각 알맞은 문체로 전달합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:register-consistency"],
          target: "We regret to announce that this evening's event has been postponed.",
          feedback: fb("고객 대상 격식 문체.", "we reGRET to anNOUNCE | that this EVEning's eVENT has been postPONED", "regret to = 유감스럽게도.", "has been postponed", "연기되었다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:register-consistency"],
          target: "Friend: Hey, are we still on for tonight?", promptKo: "친구에게 비격식으로 행사가 미뤄졌다고 말하세요 (put off / pushed back / called off 등).",
          requirements: [
            { pattern: "\\b(put off|pushed back|moved|called off|cancelled|canceled|not happening|off)\\b", label: "비격식 표현" },
          ],
          feedback: fb("친구 = 구동사, 축약형.", "Sorry, it's been pushed back to next week. Gutted!", "gutted = (영) 몹시 실망한.", "push back", "미루다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:register-consistency"],
          target: "Colleague: What's happening with tonight's event?", promptKo: "동료에게 중립적인 업무 문체로 연기와 새 날짜를 말하세요.",
          requirements: [
            { pattern: "\\b(postponed|rescheduled|moved|delayed|pushed back)\\b", label: "연기 표현" },
          ],
          feedback: fb("동료 = 중립 문체.", "It's been rescheduled to next Thursday because the speaker is ill.", "이유 + 새 일정.", "reschedule", "일정을 다시 잡다"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:endeavour"],
          target: "Customer: I've already paid for my ticket. What happens now?", promptKo: "고객에게 격식 있게 안내하세요 (will be / we will endeavour / refund).",
          requirements: [
            { pattern: "\\b(refund|refunded|valid|transferred|endeavour|endeavor|apologise|apologize)\\b", label: "격식 안내" },
          ],
          feedback: fb("고객 = 격식 + 해결책.", "Your ticket will remain valid for the new date, or we would be happy to offer a full refund.", "선택지 제시.", "a full refund", "전액 환불"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which version suits an announcement to customers?",
          options: [
            { text: "We apologise for any inconvenience this may cause.", why: "정답. 고객 대상 정형 사과." },
            { text: "Soz about that, guys.", why: "soz는 매우 비격식적인 속어입니다." },
            { text: "It's not our fault, so deal with it.", why: "deal with it은 '알아서 해'라는 무례한 말입니다. 고객 공지는 We apologise for로 사과합니다." },
          ],
          answer: 0,
          feedback: fb("공식 사과 정형문.", "We apologise for any inconvenience this may cause.", "may cause = 완곡.", "apologise for", "~에 대해 사과하다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Euphemism", titleKo: "완곡어법",
      objective: "불편하거나 민감한 사실을 부드럽게 표현하는 완곡어(pass away, let go, between jobs, economical with the truth, collateral damage, senior citizen)의 의미와 효과를 이해합니다.",
      vocabIds: ["pass-away", "let-go", "between-jobs", "economical-with-the-truth", "collateral-damage", "senior-citizen"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:let-go"], prompt: "'We had to let 200 staff go' means that 200 staff ___.",
          options: [
            { text: "lost their jobs", why: "정답. let go = 해고하다 (완곡)." },
            { text: "went on holiday", why: "휴가를 보낸 것이 아닙니다. let someone go는 '해고하다'를 부드럽게 돌려 말한 표현입니다." },
            { text: "were promoted", why: "승진과 반대입니다. let someone go는 '해고하다'를 부드럽게 돌려 말한 표현입니다." },
          ],
          answer: 0,
          feedback: fb("let sb go = fire의 완곡어.", "We had to let 200 staff go.", "회사 발표에서 흔함.", "let someone go", "내보내다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:pass-away"], sentence: "I'm sorry to tell you that my grandfather ___ away last week.",
          answers: ["passed"], traps: { past: "past는 형용사·전치사입니다. 동사 과거형은 passed.", passing: "과거 시제가 필요합니다." },
          feedback: fb("pass away = die (완곡).", "My grandfather passed away last week.", "조의 표현에서 사용.", "pass away peacefully", "평온히 세상을 떠나다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:economical-with-the-truth"], prompt: "If a politician was 'economical with the truth', he ___.",
          options: [
            { text: "did not tell the whole truth", why: "정답. 거짓말을 완곡하게 표현." },
            { text: "saved money for the government", why: "economical의 문자적 의미에 속은 해석입니다." },
            { text: "spoke very briefly", why: "말의 길이가 아니라 진실성에 관한 표현입니다." },
          ],
          answer: 0,
          feedback: fb("= 진실을 일부 숨기다/거짓말하다.", "He was economical with the truth.", "아이러니한 완곡어.", "economical with the truth", "진실을 아끼는"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:between-jobs"], sentence: "At the moment I'm among jobs, so I'm doing some freelance work.",
          answers: ["At the moment I'm between jobs, so I'm doing some freelance work", "At the moment I am between jobs, so I am doing some freelance work"],
          feedback: fb("between jobs = 실직 중 (완곡).", "At the moment I'm between jobs.", "unemployed보다 부드러움.", "between jobs", "구직 중"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:collateral-damage"], sentence: "Critics argued that the phrase 'collateral ___' hid the reality of civilian deaths.",
          answers: ["damage"], traps: { damages: "collateral damage는 단수 불가산 표현입니다. damages는 손해배상금.", destruction: "정형 표현은 collateral damage입니다." },
          feedback: fb("collateral damage = 민간 피해 (군사 완곡어).", "the phrase 'collateral damage'", "비판적으로 자주 언급됨.", "collateral damage", "부수적 피해"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:senior-citizen"], ko: "노인은 버스를 무료로 탈 수 있다.",
          words: ["Senior", "citizens", "are", "entitled", "to", "free", "bus", "travel"], answers: ["Senior citizens are entitled to free bus travel"],
          feedback: fb("senior citizen = old person (정중).", "Senior citizens are entitled to free bus travel.", "be entitled to = 권리가 있다.", "older people", "고령자"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:let-go"], source: "회사는 구조조정 과정에서 직원 50명을 내보냈다.",
          answers: ["The company let 50 employees go during the restructuring", "The company let fifty employees go during the restructuring", "The company let 50 staff go during the restructuring", "The company let go of 50 employees during the restructuring", "The company let 50 employees go as part of the restructuring"],
          feedback: fb("let + 목적어 + go.", "The company let 50 employees go during the restructuring.", "restructuring = 구조조정 (이것도 완곡어).", "restructuring", "구조조정"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Formality through grammar: generic pronouns", titleKo: "문법으로 격식 조절: 총칭 대명사",
      objective: "일반적인 사람을 가리키는 총칭 대명사 one(격식), you(일상), we(공동체), they(익명의 권위)의 격식 차이를 이해하고, 한 글 안에서 일관되게 사용합니다.",
      grammarTopicId: "generic-pronouns",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:generic-pronouns"], prompt: "Which is the most formal version?",
          options: [
            { text: "One should always read a contract carefully.", why: "정답. one = 격식 총칭." },
            { text: "You should always read a contract carefully.", why: "총칭 you는 맞지만 일상 문체입니다." },
            { text: "People, like, should read contracts.", why: "like는 구어 채움말입니다." },
          ],
          answer: 0,
          feedback: fb("one = 격식 '사람은'.", "One should always read a contract carefully.", "일상에서는 you.", "one should", "누구든 ~해야 한다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:generic-pronouns"], sentence: "In formal writing: 'One should always do ___ best.'",
          answers: ["one's"], traps: { your: "one과 your를 섞으면 일관성이 깨집니다.", his: "격식 영국 영어에서는 one … one's로 일관합니다." },
          feedback: fb("one … one's.", "One should always do one's best.", "you라면 your best.", "do one's best", "최선을 다하다"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:generic-pronouns"], sentence: "One should always keep your promises.",
          answers: ["One should always keep one's promises", "You should always keep your promises"],
          feedback: fb("one … one's / you … your (일관성).", "One should always keep one's promises.", "섞어 쓰지 않기.", "keep one's word", "약속을 지키다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:generic-pronouns"], instruction: "Rewrite in a more formal style using 'one'.", source: "You never know what might happen.",
          answers: ["One never knows what might happen", "One never knows what may happen"],
          feedback: fb("you → one (3인칭 단수 동사).", "One never knows what might happen.", "knows의 -s.", "one never knows", "누구도 알 수 없다"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:generic-pronouns"], prompt: "'They say the new road will open next year.' Who are 'they'?",
          options: [
            { text: "Unspecified people or authorities", why: "정답. 총칭 they = 불특정 다수·당국." },
            { text: "A group mentioned earlier", why: "앞에 언급된 집단이 없어도 쓸 수 있는 총칭입니다." },
            { text: "The speaker and listener", why: "그것은 we의 의미입니다." },
          ],
          answer: 0,
          feedback: fb("they say = 사람들 말로는.", "They say the new road will open next year.", "격식에서는 It is said that.", "they say", "~라고들 한다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:generic-pronouns"], ko: "공정한 판단을 내리려면 양쪽 의견을 모두 고려해야 한다.",
          words: ["To", "reach", "a", "fair", "judgement,", "one", "must", "consider", "both", "sides"], answers: ["To reach a fair judgement, one must consider both sides"],
          feedback: fb("격식 일반론 = one.", "To reach a fair judgement, one must consider both sides.", "학술·철학 글에서.", "one must", "~해야 한다"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:generic-pronouns"], source: "(일상 대화체로) 여행할 때는 항상 여권 사본을 가지고 다녀야 해.",
          answers: ["You should always carry a copy of your passport when you travel", "When you travel, you should always carry a copy of your passport", "You should always take a copy of your passport when you travel", "You should always keep a copy of your passport when you travel", "When you travel, you should always take a copy of your passport"],
          feedback: fb("일상 총칭 = you.", "You should always carry a copy of your passport when you travel.", "one은 대화에서 딱딱함.", "carry a copy", "사본을 소지하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: same story, different papers", titleKo: "읽기: 매체별 같은 기사",
      objective: "같은 사건을 다룬 연습용 가상 기사 두 편(대중지와 정론지)을 비교하며 어휘, 문장 구조, 인용 방식, 어조의 차이를 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:register-consistency"], passage: TWO_PAPERS, question: "Which phrase from Version A is the most informal?",
          options: [
            { text: "pulled the rug out from under us", why: "정답. 구어 관용 표현." },
            { text: "a council meeting", why: "a council meeting은 B에도 나오는 중립적인 말입니다. 비격식인 것은 관용어 pulled the rug out입니다." },
            { text: "last night", why: "중립적 시간 표현입니다." },
          ],
          answer: 0,
          feedback: fb("관용어 = 비격식.", "'They've pulled the rug out from under us.'", "대중지는 감정적 인용.", "pull the rug out from under sb", "갑자기 도움을 끊다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: TWO_PAPERS, question: "Which version gives the reason for the closure in precise terms?",
          options: [
            { text: "Version B: a budget shortfall of £1.2 million", why: "정답." },
            { text: "Version A: the council is strapped for cash", why: "이유는 있지만 정밀하지 않은 구어 표현입니다." },
            { text: "Neither version gives a reason", why: "두 기사 모두 이유를 언급합니다." },
          ],
          answer: 0,
          feedback: fb("정론지 = 구체적 수치.", "a budget shortfall of £1.2 million", "strapped for cash = 돈이 쪼들리는.", "budget shortfall", "예산 부족"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:colloquial"], passage: TWO_PAPERS, question: "Which word pair shows the same idea in informal (A) and formal (B) register?",
          options: [
            { text: "'shut its doors for good' / 'close permanently'", why: "정답." },
            { text: "'bosses' / 'Karen Hill'", why: "같은 대상이 아닙니다." },
            { text: "'last night' / 'March'", why: "같은 의미가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("for good = permanently.", "shut its doors for good → close permanently", "관용 구동사 vs 라틴어계 부사.", "for good", "영원히"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: TWO_PAPERS, question: "How does Version A describe Karen Hill, compared with Version B?",
          options: [
            { text: "By her age and number of children; B calls her 'a local parent'", why: "정답." },
            { text: "By her job title in both versions", why: "직업은 언급되지 않습니다." },
            { text: "Version A doesn't mention her", why: "A에도 mum-of-three Karen Hill, 42로 나옵니다. 나이와 자녀 수로 소개한 점이 B와 다릅니다." },
          ],
          answer: 0,
          feedback: fb("대중지 관습: 나이, 'mum-of-three'.", "fumed mum-of-three Karen Hill, 42", "정론지는 중립적 신원.", "a local parent", "지역 학부모"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: TWO_PAPERS, question: "Which reporting verb in Version A shows strong emotion?",
          options: [
            { text: "fumed", why: "정답. 몹시 화내며 말했다." },
            { text: "say", why: "중립적인 전달 동사입니다." },
            { text: "described", why: "B에 나오는 중립적 동사입니다." },
          ],
          answer: 0,
          feedback: fb("감정적 전달 동사: fumed, raged, slammed.", "'It's a disgrace,' fumed …", "정론지: said, described, indicated.", "fume", "씩씩대다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:register-consistency"], passage: TWO_PAPERS, question: "What does Version B's final sentence suggest that Version A does not?",
          options: [
            { text: "The decision is not yet final and alternatives will be considered", why: "정답." },
            { text: "The library has already closed", why: "아직 닫지 않았습니다. before a final decision is taken in March라고 했으니 결정 전입니다." },
            { text: "Residents have stopped protesting", why: "주민이 항의를 멈췄다는 말은 없습니다. 의회가 대안을 검토한 뒤 결정한다는 것이 새 정보입니다." },
          ],
          answer: 0,
          feedback: fb("정론지 = 절차와 후속 정보.", "before a final decision is taken in March", "대중지는 갈등을 강조.", "take a decision", "결정을 내리다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: code-switching", titleKo: "듣기: 상황별 말투",
      objective: "한 사람이 상사, 친구, 고객과 차례로 통화하는 연습용 가상 장면을 듣고, 어휘·문법·어조가 상대에 따라 어떻게 바뀌는지 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:register-consistency"],
          audio: "(practice scenario) Good morning, Mr Davies. I'm afraid the report won't be ready until Thursday.",
          options: ["She is speaking to her boss.", "She is speaking to a close friend.", "She is speaking to a child."], answers: ["She is speaking to her boss."],
          feedback: fb("Mr + 성, I'm afraid = 격식.", "good MORNing mister DAvies | i'm aFRAID …", "호칭이 단서.", "I'm afraid", "유감스럽지만"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:colloquial"],
          audio: "Hiya! Honestly, I'm totally swamped. Can we do drinks next week instead?",
          answers: ["Hiya! Honestly, I'm totally swamped. Can we do drinks next week instead?", "Hiya! Honestly, I'm totally swamped. Can we do drinks next week instead", "Hiya, honestly, I'm totally swamped. Can we do drinks next week instead?"],
          feedback: fb("swamped = 일에 파묻힌 (구어).", "HIya | HONestly i'm TOtally SWAMPED", "친구 대상.", "do drinks", "한잔하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:attitude-pitch-range"],
          audio: "Thank you for calling. How may I help you today?",
          options: ["A customer service greeting", "A message to a family member", "An angry complaint"], answers: ["A customer service greeting"],
          feedback: fb("How may I help you = 고객 응대 정형문.", "THANK you for CALLing | how MAY i HELP you toDAY", "밝고 넓은 음역.", "how may I help", "무엇을 도와드릴까요"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:endeavour"],
          audio: "We will endeavour to resolve the matter as soon as possible.",
          answers: ["We will endeavour to resolve the matter as soon as possible.", "We will endeavour to resolve the matter as soon as possible", "We will endeavor to resolve the matter as soon as possible"],
          feedback: fb("endeavour to = 격식 '노력하다'.", "we will enDEAVour to reSOLVE the MATter", "강세 -DEAV-.", "resolve the matter", "문제를 해결하다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:register-consistency"],
          audio: "Sorry, Mum, can't talk now. I'll ring you back in a bit, yeah?",
          options: ["Very informal, to a family member", "Formal, to a client", "Neutral, to a colleague"], answers: ["Very informal, to a family member"],
          feedback: fb("주어 생략, ring back, in a bit, yeah.", "SORry MUM | CAN'T TALK NOW", "구어 생략 문법.", "ring sb back", "다시 전화하다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:register-consistency"],
          target: "Manager: Can you let the client know we need another week?", promptKo: "고객에게 보낼 격식 있는 한두 문장을 말하세요 (I'm afraid / we regret / we will endeavour).",
          requirements: [
            { pattern: "\\b(i'm afraid|i am afraid|we regret|unfortunately|we apologise|we apologize|endeavour|endeavor)\\b", label: "격식 완충 표현" },
          ],
          feedback: fb("고객 대상 = 완충 + 정보 + 사과.", "I'm afraid the delivery will be delayed by one week. We apologise for any inconvenience.", "구체적 일정.", "be delayed by", "~만큼 지연되다"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: rewrite for an audience", titleKo: "쓰기: 독자에 맞게 고쳐 쓰기",
      objective: "친구에게 쓴 비격식 메시지를 같은 정보로 공식 공지문으로 다시 씁니다. 어휘, 문법, 대명사, 어조를 일관된 격식 문체로 바꿉니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:register-consistency"], prompt: "Which is the best formal version of 'The gym's shut till Monday cos they're fixing the showers'?",
          options: [
            { text: "The gym will remain closed until Monday while essential repairs are carried out to the showers.", why: "정답. 미래 + 수동 + 격식 어휘." },
            { text: "The gym is shut till Monday because of the showers being fixed.", why: "shut, till이 여전히 비격식이고 구조가 어색합니다." },
            { text: "Gym closed. Showers. Monday.", why: "정보가 부족하고 문장이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("shut → remain closed, cos → while.", "The gym will remain closed until Monday while repairs are carried out.", "carry out repairs.", "carry out repairs", "수리를 하다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:register-consistency"], instruction: "Rewrite formally.", source: "If you've got any questions, just give us a shout.",
          answers: ["If you have any questions, please do not hesitate to contact us", "Should you have any questions, please do not hesitate to contact us", "If you have any queries, please do not hesitate to contact us", "Should you have any queries, please do not hesitate to contact us", "If you have any questions, please contact us"],
          feedback: fb("give us a shout → do not hesitate to contact us.", "Should you have any questions, please do not hesitate to contact us.", "격식 마무리 정형문.", "do not hesitate to", "주저하지 마시고"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:register-consistency", "grammar:generic-pronouns", "vocab:commence"],
          prompt: "Rewrite this informal message as a formal notice to all residents (150–190 words): 'Hey all! Heads up – they're digging up the car park from Monday so you can't park there for like two weeks. Sorry! Use the street or the leisure centre (it's free if you show your key card). Bins are moving too, round the back. Any probs, ping Sam. Cheers!'",
          promptKo: "위의 비격식 메시지를 모든 입주민에게 보내는 공식 공지문으로 150~190단어로 다시 쓰세요. 격식 어휘(commence, remain, be required to, endeavour 등), 수동태, 사과 정형문(We apologise for any inconvenience), 격식 마무리(do not hesitate to contact)를 쓰고, 축약형과 구어 표현을 쓰지 마세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(commence|commencing|will begin|will be carried out|will be undertaken)\\b", label: "격식 시작 표현" },
            { pattern: "\\b(is|are|will be|has been|have been) (closed|relocated|moved|required|permitted|unavailable|carried out|provided|asked|advised)\\b", label: "수동태" },
            { pattern: "\\bwe (apologise|apologize|regret)\\b", label: "공식 사과" },
            { pattern: "\\b(do not hesitate|please contact|should you)\\b", label: "격식 마무리" },
          ],
          sample: "Notice to all residents: Temporary closure of the car park\nPlease be advised that resurfacing work on the residents' car park will commence on Monday 3 March and is expected to last approximately two weeks. During this period, the car park will be closed and no vehicles will be permitted on site.\nResidents are kindly asked to use on-street parking or the car park at the nearby leisure centre. Parking at the leisure centre will be provided free of charge to residents who present their building key card at reception.\nPlease also note that the communal waste bins will be relocated to the rear of the building for the duration of the works. Collection days will remain unchanged.\nWe will endeavour to keep noise and disruption to a minimum, and every effort will be made to complete the work on schedule. We apologise for any inconvenience this may cause and thank residents for their patience and cooperation.\nShould you have any questions or concerns, please do not hesitate to contact the building manager, Sam Lee, at the management office.\nThe Management Team",
          feedback: fb("비격식 → 격식: 어휘, 수동태, 대명사, 마무리.", "Residents are kindly asked to use on-street parking.", "축약형 제거.", "for the duration of", "~하는 동안 내내"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Tone in emails", titleKo: "이메일 어조",
      objective: "이메일에서 요청과 독촉의 어조를 조절하는 장치(완화어 just/possibly, 과거형 I wondered, 수동태로 책임 흐리기)와, 공격적으로 읽힐 수 있는 표현(As per my last email, As I already said)을 구별해 적절히 사용합니다.",
      grammarTopicId: "email-tone",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:email-tone"], prompt: "A colleague hasn't replied for a week. Which follow-up is polite but clear?",
          options: [
            { text: "I just wanted to follow up on my email from last Monday. Would you be able to send the figures by Friday?", why: "정답. 완화어 + 구체적 요청." },
            { text: "As per my last email, which you obviously ignored, I need the figures.", why: "비난이 담겨 공격적으로 읽힙니다." },
            { text: "Figures. Now.", why: "동사도 인사도 없어 명령으로 들립니다. follow up on으로 이유를 밝히고 기한을 물으세요." },
          ],
          answer: 0,
          feedback: fb("just wanted to follow up = 부드러운 독촉.", "I just wanted to follow up on my email from last Monday.", "구체적 마감 포함.", "follow up on", "후속 확인하다"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:email-tone"], sentence: "I ___ whether you might have time for a quick call this week. (wonder, past)",
          answers: ["wondered", "was wondering"], traps: { wonder: "과거형이 더 공손한 거리를 둡니다. 여기서는 과거형을 쓰세요.", wondering: "주어 뒤에 동사가 필요합니다 (was wondering)." },
          feedback: fb("과거형 = 공손한 거리.", "I wondered whether you might have time for a quick call.", "might = 완화.", "a quick call", "짧은 통화"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:email-tone"], sentence: "You made a mistake in the invoice.",
          answers: ["There seems to be a mistake in the invoice", "There appears to be a mistake in the invoice", "There seems to be an error in the invoice", "I think there may be a mistake in the invoice", "It looks as though there may be a mistake in the invoice"],
          feedback: fb("you 비난 → 비인칭 there seems to be.", "There seems to be a mistake in the invoice.", "책임 대신 문제에 초점.", "there seems to be", "~이 있는 것 같습니다"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:email-tone"], instruction: "Make it softer, starting 'Would you be able to'.", source: "Send me the report today.",
          answers: ["Would you be able to send me the report today?", "Would you be able to send me the report today", "Would you be able to send the report to me today?"],
          feedback: fb("명령 → 능력 질문.", "Would you be able to send me the report today?", "Can you보다 공손.", "would you be able to", "~해 주실 수 있을까요"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:email-tone"], prompt: "Why might 'As I said in my previous email' sound negative?",
          options: [
            { text: "It suggests the reader didn't pay attention", why: "정답. 독자를 탓하는 뉘앙스." },
            { text: "It is grammatically incorrect", why: "문법은 맞습니다. 문제는 함축된 어조입니다." },
            { text: "It is too informal", why: "격식 수준이 아니라 비난의 함축이 문제입니다." },
          ],
          answer: 0,
          feedback: fb("함축된 비난.", "To recap, … / Just to reiterate, …", "중립적 대안 사용.", "to recap", "요약하자면"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:email-tone"], ko: "혹시 이번 주말까지 검토해 주실 수 있다면 정말 감사하겠습니다.",
          words: ["I'd", "be", "very", "grateful", "if", "you", "could", "possibly", "review", "it", "by", "the", "end", "of", "the", "week"], answers: ["I'd be very grateful if you could possibly review it by the end of the week"],
          feedback: fb("I'd be grateful if you could … = 공손한 요청.", "I'd be very grateful if you could possibly review it by the end of the week.", "possibly = 완화.", "I'd be grateful if", "~해 주시면 감사하겠습니다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:email-tone"], source: "지난주 보내 드린 이메일 관련해서 확인차 연락드립니다.",
          answers: ["I'm just following up on the email I sent last week", "I just wanted to follow up on the email I sent last week", "I'm writing to follow up on my email from last week", "I'm just following up on my email from last week", "I'm just checking in regarding the email I sent last week"],
          feedback: fb("follow up on.", "I'm just following up on the email I sent last week.", "just = 부드럽게.", "follow up", "후속 연락하다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 1 exam", titleKo: "1단원 시험",
      objective: "C2 1단원의 문체 표지어, 완곡어, 문체 일관성, 총칭 대명사, 이메일 어조, 음역과 어조, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:deem"], prompt: "Take whatever action you ___ necessary.",
          options: [
            { text: "deem", why: "정답. 판단하다 (격식)." },
            { text: "dream", why: "dream은 '꿈꾸다'입니다. '필요하다고 여기다'는 deem necessary입니다." },
            { text: "doom", why: "doom은 '나쁜 운명을 지우다'입니다. '필요하다고 여기다'는 deem necessary입니다." },
          ],
          answer: 0,
          feedback: fb("deem + 목적어 + 형용사.", "Take whatever action you deem necessary.", "consider의 격식어.", "deem necessary", "필요하다고 판단하다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:pass-away"], sentence: "Her father ___ away peacefully in his sleep.",
          answers: ["passed"], traps: { past: "동사는 passed.", passes: "과거 사건입니다." },
          feedback: fb("pass away.", "Her father passed away peacefully in his sleep.", "완곡어.", "in his sleep", "자는 중에"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:generic-pronouns"], sentence: "One must do what you think is right.",
          answers: ["One must do what one thinks is right", "You must do what you think is right"],
          feedback: fb("one/you 일관성.", "One must do what one thinks is right.", "섞지 않기.", "do what is right", "옳은 일을 하다"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:register-consistency"], instruction: "Rewrite formally.", source: "We'll start the meeting at nine.",
          answers: ["The meeting will commence at nine", "The meeting will commence at 9", "We will commence the meeting at nine", "The meeting will commence at nine o'clock", "The meeting will begin at nine"],
          feedback: fb("start → commence, 축약형 제거.", "The meeting will commence at nine.", "공지 문체.", "commence at", "~에 시작하다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:email-tone"], prompt: "Which sentence is the most diplomatic way to point out an error?",
          options: [
            { text: "It looks as though the date on the invoice may be incorrect.", why: "정답. 비인칭 + 완화." },
            { text: "You got the date wrong again.", why: "상대를 직접 비난하고 again이 공격적입니다." },
            { text: "The date is wrong, obviously.", why: "obviously가 무례하게 들립니다." },
          ],
          answer: 0,
          feedback: fb("It looks as though + may.", "It looks as though the date may be incorrect.", "비인칭 주어.", "it looks as though", "~인 것 같다"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: TWO_PAPERS, question: "What did residents criticise, according to Version B?",
          options: [
            { text: "The council's spending priorities, such as refurbishing its headquarters", why: "정답." },
            { text: "The library's opening hours", why: "도서관 운영 시간은 나오지 않습니다. questioned 뒤의 spending priorities가 답입니다." },
            { text: "Karen Hill's comments", why: "캐런 힐은 비판받은 사람이 아니라 폐관을 비판한 주민입니다. questioned 뒤를 보세요." },
          ],
          answer: 0,
          feedback: fb("questioned the council's spending priorities.", "citing the recent refurbishment of its headquarters", "cite = 예로 들다.", "spending priorities", "지출 우선순위"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:attitude-pitch-range"],
          audio: "Oh, wow. Another meeting. How exciting.",
          options: ["The speaker is bored or sarcastic.", "The speaker is genuinely excited.", "The speaker is frightened."], answers: ["The speaker is bored or sarcastic."],
          feedback: fb("평평한 어조 + 긍정 단어 = 반어.", "oh WOW | another MEEting | how exCIting (flat)", "어조가 의미를 뒤집음.", "how exciting", "참 신나네(반어)"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:economical-with-the-truth"], ko: "그 장관은 비용에 대해 사실을 다 말하지 않았다는 비난을 받았다.",
          words: ["The", "minister", "was", "accused", "of", "being", "economical", "with", "the", "truth", "about", "the", "costs"], answers: ["The minister was accused of being economical with the truth about the costs"],
          feedback: fb("be accused of + -ing.", "The minister was accused of being economical with the truth about the costs.", "완곡한 '거짓말'.", "be accused of", "~했다고 비난받다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["vocab:jargon"], prompt: "'Let's leverage our synergies to drive actionable outcomes.' A critic would call this ___.",
          options: [
            { text: "jargon", why: "정답. 의미가 모호한 업계 전문어." },
            { text: "slang", why: "slang은 비격식 속어로, 이 문장은 오히려 과도한 업무 전문어입니다." },
            { text: "poetry", why: "운율이나 비유가 있는 시가 아닙니다. leverage, synergies처럼 업계에서만 쓰는 공허한 말은 jargon입니다." },
          ],
          answer: 0,
          feedback: fb("business jargon.", "Let's work together to get practical results.", "쉬운 말로 바꾸기.", "corporate jargon", "기업 전문어"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:email-tone", "grammar:register-consistency"], source: "문의 사항이 있으시면 주저하지 마시고 연락 주십시오.",
          answers: ["Should you have any questions, please do not hesitate to contact us", "If you have any questions, please do not hesitate to contact us", "Should you have any queries, please do not hesitate to contact us", "If you have any queries, please do not hesitate to contact us", "Should you have any questions, please do not hesitate to get in touch"],
          feedback: fb("격식 마무리 정형문.", "Should you have any questions, please do not hesitate to contact us.", "Should you = If you (격식).", "do not hesitate", "주저하지 마세요"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "register-consistency",
      level: "C2",
      title: "Shifting register",
      titleKo: "문체 전환과 일관성 (register clash 피하기)",
      concept:
        "문체(register)는 어휘, 문법, 구두점, 어조가 함께 만드는 격식 수준입니다. 영어에서는 같은 의미를 라틴어·프랑스어계 단어(obtain, require, assist, commence)와 게르만계 단어·구동사(get, need, help out, start)로 표현할 수 있으며, 전자는 격식, 후자는 일상 문체를 만듭니다. C2 수준에서는 상황에 맞게 문체를 자유롭게 전환하고, 한 글 안에서 문체가 갑자기 바뀌는 register clash를 피해야 합니다.",
      structure: {
        formulas: [
          "격식: 라틴어계 동사 (obtain, require, assist, commence, enquire, resolve)",
          "일상: 게르만계 동사·구동사 (get, need, help out, start, find out, sort out)",
          "격식: 수동태·명사화 (Visitors are required to …)",
          "일상: 능동태·축약형 (You'll need to …)",
          "의도적 전환: 효과를 위해 한 번만, 분명한 목적으로",
        ],
        parts: [
          { label: "lexis", ko: "어휘 선택: 라틴어계 vs 게르만계" },
          { label: "grammar", ko: "수동태·명사화 vs 능동태·축약" },
          { label: "consistency", ko: "한 글 안에서 일관된 수준 유지" },
        ],
        wordOrder: "격식 문체로 바꿀 때는 대개 '사람 주어 + 구동사'를 '사물 주어 + 수동태 + 라틴어계 동사'로 바꿉니다: 'We need to sort out the problem' → 'The problem needs to be resolved'. 축약형(won't, it's)은 완전형으로, 구어 접속사(cos, so yeah)는 because, therefore로 바꿉니다.",
      },
      explanation: [
        {
          heading: "두 층의 어휘",
          body:
            "영어 어휘는 역사적으로 두 층을 이룹니다. 1066년 노르만 정복 이후 프랑스어와 라틴어에서 들어온 단어들은 법, 행정, 학문의 언어가 되었고, 고대 영어에서 내려온 게르만계 단어들은 일상의 언어로 남았습니다. 그래서 오늘날에도 'commence / start', 'enquire / ask', 'assist / help', 'obtain / get', 'require / need', 'purchase / buy' 같은 쌍에서 앞의 단어가 더 격식 있게 느껴집니다. 구동사(find out, sort out, put off)는 대부분 일상 문체이며, 격식 문체에서는 한 단어 동사(ascertain, resolve, postpone)로 바꾸는 경우가 많습니다. 다만 모든 구동사가 비격식은 아니며(carry out, set up), 학술 글에서도 흔히 쓰입니다.",
        },
        {
          heading: "register clash 찾아 고치기",
          body:
            "C2 학습자의 글에서 자주 보이는 문제는 문법 오류가 아니라 문체의 불일치입니다. 'Dear Sir or Madam, I am writing to find out about your courses and stuff'는 격식 있는 인사로 시작해 and stuff라는 구어로 끝나 독자를 당황하게 합니다. 반대로 친구에게 'I shall endeavour to render assistance'라고 쓰면 지나친 격식으로 우스꽝스러워집니다. 글을 고칠 때는 먼저 목표 문체를 정하고, 그 기준에서 벗어나는 단어(like, totally, stuff, gonna)와 구조(축약형, 생략된 주어)를 찾아 바꿉니다. 한 문장만 다른 수준이어도 독자는 바로 알아차립니다.",
        },
        {
          heading: "의도적인 문체 전환",
          body:
            "숙련된 작가는 때때로 문체를 의도적으로 바꿔 효과를 냅니다. 격식 있는 칼럼 중간에 짧은 구어 문장('Frankly, it's a mess.')을 넣어 독자의 주의를 끌거나, 격식 있는 연설에서 갑자기 일상적인 이야기로 청중과 거리를 좁히는 것이 그 예입니다. 이것은 실수인 register clash와 달리, 작가가 분명한 목적을 가지고 한 번 사용하는 장치입니다. 핵심은 독자가 그 전환을 '의도된 것'으로 느끼게 하는 것입니다. 이를 위해서는 먼저 기본 문체를 일관되게 유지할 수 있어야 하며, 전환은 드물게 사용해야 효과가 있습니다.",
        },
      ],
      examples: [
        { en: "Visitors are required to sign in at reception.", ko: "방문객은 안내데스크에서 서명해야 합니다.", note: "formal: required" },
        { en: "You'll need to sign in at the front desk.", ko: "앞쪽 데스크에서 서명하셔야 해요.", note: "neutral/informal" },
        { en: "We need to establish what went wrong and resolve it.", ko: "무엇이 잘못되었는지 밝히고 해결해야 한다.", note: "find out → establish" },
        { en: "Customers requiring further assistance should contact us.", ko: "추가 지원이 필요한 고객은 연락 주십시오.", note: "need help → require assistance" },
        { en: "Smoking is prohibited in the building.", ko: "건물 내 흡연은 금지되어 있습니다.", note: "notice style" },
        { en: "Frankly, it's a mess.", ko: "솔직히 말해 엉망이다.", note: "deliberate shift for effect" },
      ],
      mistakes: [
        { wrong: "Dear Sir or Madam, I am writing to find out about your courses and stuff.", right: "Dear Sir or Madam, I am writing to enquire about your courses.", why: "격식 편지에 구어 혼합." },
        { wrong: "Visitors are needed to sign in.", right: "Visitors are required to sign in.", why: "be required to가 정형." },
        { wrong: "(to a friend) I shall endeavour to render assistance.", right: "Sure, I can help.", why: "상황에 비해 과도한 격식." },
      ],
      comparison: {
        title: "일상 어휘 vs 격식 어휘",
        headers: ["일상 (게르만계·구동사)", "격식 (라틴어계)"],
        rows: [
          { a: "start", b: "commence" },
          { a: "find out", b: "ascertain / establish" },
          { a: "sort out", b: "resolve" },
          { a: "ask about", b: "enquire about" },
          { a: "try", b: "endeavour" },
        ],
        summary: "목표 문체를 정하고 끝까지 유지하세요. 전환은 의도와 효과가 분명할 때만 씁니다.",
      },
    },
    {
      id: "generic-pronouns",
      level: "C2",
      title: "Formality through grammar: generic pronouns",
      titleKo: "총칭 대명사 one / you / we / they",
      concept:
        "영어에서 '일반적인 사람'을 가리키는 방법은 여러 가지이며, 각각 격식 수준과 뉘앙스가 다릅니다. one은 격식 있고 다소 고풍스러운 총칭(One should always …), you는 일상적인 총칭(You never know …), we는 화자를 포함한 공동체(We all need …), they는 화자와 청자를 제외한 불특정 다수나 권위(They say …)를 나타냅니다. 한 글 안에서는 하나의 총칭 대명사를 일관되게 써야 합니다.",
      structure: {
        formulas: [
          "One + 3인칭 단수 동사 … one's / oneself (격식)",
          "You + 동사 … your / yourself (일상)",
          "We + 동사 … our (공동체, 연설·학술)",
          "They say (that) … (불특정 다수·당국)",
          "격식 대안: It is said that … / People generally …",
        ],
        parts: [
          { label: "one", ko: "격식·고풍, 영국 영어에서 더 흔함" },
          { label: "you", ko: "가장 일반적인 일상 총칭" },
          { label: "they", ko: "사람들·당국 (화자 제외)" },
        ],
        wordOrder: "one은 3인칭 단수이므로 동사에 -s가 붙고(One never knows), 소유격은 one's, 재귀형은 oneself입니다. 미국 영어에서는 one 뒤에 his/her나 their를 쓰기도 하지만, 영국식 격식 문체에서는 one … one's로 일관합니다. one과 you를 한 문장에서 섞는 것은 오류입니다.",
      },
      explanation: [
        {
          heading: "one: 격식 있는 일반론",
          body:
            "'One should always read a contract carefully'처럼 one은 특정한 사람이 아니라 '누구든'을 뜻하는 격식 총칭 대명사입니다. 학술 글, 철학 에세이, 격식 연설에서 쓰이며, 일상 대화에서 쓰면 매우 딱딱하거나 상류층 말투처럼 들립니다. one을 주어로 쓰면 이어지는 대명사도 one's, oneself로 일관해야 합니다. 'One should always keep your promises'는 one과 your가 충돌하는 흔한 실수로, 'One should always keep one's promises'가 맞습니다. 다만 one이 너무 반복되면 어색해지므로, 긴 글에서는 people, individuals 같은 명사나 비인칭 구조로 변화를 줍니다.",
        },
        {
          heading: "you, we, they의 차이",
          body:
            "일상 영어에서 가장 흔한 총칭은 you입니다. 'You never know what might happen'의 you는 듣는 사람만이 아니라 모든 사람을 가리킵니다. we는 화자와 청자를 포함한 집단을 나타내 연대감을 줍니다. 연설에서 'We all have a responsibility to …'라고 하면 청중을 같은 편으로 끌어들이는 효과가 있고, 학술 글의 'we'는 '저자와 독자가 함께'라는 뜻입니다. they는 화자와 청자를 제외한 불특정 다수나 권위를 가리킵니다. 'They say the new road will open next year'의 they는 정부나 언론, 또는 그냥 '사람들'입니다. 격식 글에서는 이를 'It is said that …'으로 바꿉니다.",
        },
        {
          heading: "한국어 화자를 위한 조언",
          body:
            "한국어는 주어를 자주 생략하기 때문에, 일반론을 말할 때 영어로 어떤 대명사를 써야 할지 고민하게 됩니다. 기본 원칙은 간단합니다. 일상 대화와 블로그는 you, 격식 에세이는 one이나 비인칭 구조(It is important to …), 연설과 공동체 메시지는 we를 씁니다. 그리고 어떤 것을 선택했든 글 전체에서 일관되게 유지합니다. 예를 들어 여행 안내 블로그에 'One should always carry a copy of one's passport'라고 쓰면 어색하고, 'You should always carry a copy of your passport'가 자연스럽습니다. 반대로 철학 에세이에서는 you가 지나치게 가볍게 느껴질 수 있습니다.",
        },
      ],
      examples: [
        { en: "One should always read a contract carefully.", ko: "계약서는 항상 꼼꼼히 읽어야 한다.", note: "formal one" },
        { en: "One should always keep one's promises.", ko: "약속은 항상 지켜야 한다.", note: "one … one's" },
        { en: "You never know what might happen.", ko: "무슨 일이 일어날지 아무도 모른다.", note: "generic you" },
        { en: "We all have a responsibility to protect the environment.", ko: "우리 모두는 환경을 보호할 책임이 있다.", note: "inclusive we" },
        { en: "They say the new road will open next year.", ko: "새 도로가 내년에 개통된다고들 한다.", note: "generic they" },
        { en: "To reach a fair judgement, one must consider both sides.", ko: "공정한 판단을 내리려면 양쪽을 모두 고려해야 한다.", note: "academic one" },
      ],
      mistakes: [
        { wrong: "One should always keep your promises.", right: "One should always keep one's promises.", why: "one과 your 혼용." },
        { wrong: "One never know what might happen.", right: "One never knows what might happen.", why: "one은 3인칭 단수." },
        { wrong: "(travel blog) One should pack light, as one's bag will feel heavy.", right: "You should pack light, as your bag will feel heavy.", why: "블로그에는 you가 자연스러움." },
      ],
      comparison: {
        title: "총칭 대명사의 격식 수준",
        headers: ["대명사", "쓰임"],
        rows: [
          { a: "one", b: "격식 에세이, 철학, 격식 연설" },
          { a: "you", b: "일상 대화, 블로그, 안내문" },
          { a: "we", b: "연설, 공동체 메시지, 학술 글" },
          { a: "they", b: "소문, 불특정 다수, 당국" },
        ],
        summary: "글의 목적과 독자에 맞는 총칭 대명사를 고르고, 끝까지 일관되게 쓰세요.",
      },
    },
    {
      id: "email-tone",
      level: "C2",
      title: "Tone in emails",
      titleKo: "이메일 어조 조절",
      concept:
        "이메일은 목소리와 표정이 없기 때문에, 같은 내용도 문법과 어휘 선택에 따라 정중하게, 혹은 공격적으로 읽힙니다. 요청을 부드럽게 하는 장치로는 완화어(just, possibly, a quick …), 과거형 거리 두기(I wondered whether …), 능력 질문(Would you be able to …?), 조건 감사(I'd be grateful if you could …)가 있습니다. 반대로 As per my last email, As I already said, obviously 같은 표현은 독자를 탓하는 함축 때문에 공격적으로 읽힐 수 있습니다.",
      structure: {
        formulas: [
          "I just wanted to follow up on …",
          "I wondered / was wondering whether you might …",
          "Would you be able to …?",
          "I'd be (very) grateful if you could (possibly) …",
          "There seems to be / It looks as though there may be + 문제",
        ],
        parts: [
          { label: "softeners", ko: "just, possibly, a quick, a little" },
          { label: "distancing", ko: "과거형·진행형, might/could" },
          { label: "depersonalising", ko: "you 대신 비인칭 주어로 문제 지적" },
        ],
        wordOrder: "요청은 명령문 대신 의문문이나 조건문으로 만듭니다: 'Send me the report' → 'Would you be able to send me the report?' 실수 지적은 사람 주어 대신 비인칭 주어를 씁니다: 'You made a mistake' → 'There seems to be a mistake.' 완화어는 동사 앞(just wanted)이나 조동사 뒤(could possibly)에 둡니다.",
      },
      explanation: [
        {
          heading: "요청을 부드럽게 만드는 장치",
          body:
            "영어 이메일에서 'Send me the report today'라고 쓰면 명령처럼 읽혀 받는 사람이 불쾌할 수 있습니다. 'Would you be able to send me the report today?'는 상대의 능력과 상황을 묻는 형식이라 훨씬 정중합니다. 'I'd be very grateful if you could possibly review it by Friday'처럼 조건과 감사를 결합하면 더욱 공손해집니다. just는 요청의 크기를 줄여 부담을 덜어 주고('I just wanted to check …'), 과거형 'I wondered whether …'은 현재의 요청을 조심스럽게 꺼내는 효과가 있습니다. 하지만 완화어를 너무 많이 겹치면 자신감이 없어 보이거나 요청의 핵심이 흐려지므로, 마감일 같은 핵심 정보는 분명히 적어야 합니다.",
        },
        {
          heading: "공격적으로 읽힐 수 있는 표현",
          body:
            "'As per my last email', 'As I said in my previous email', 'As I already mentioned'는 문법적으로 맞지만, '내가 이미 말했는데 당신이 안 읽었다'는 함축 때문에 직장에서 수동적 공격(passive-aggressive) 표현으로 널리 인식됩니다. obviously, clearly, simply 같은 부사도 '당연한 걸 왜 모르냐'는 뉘앙스를 줄 수 있습니다. 같은 내용을 반복해야 할 때는 'To recap, …', 'Just to reiterate, …', 'I've included the details again below for convenience'처럼 독자를 탓하지 않는 표현을 씁니다. 상대의 실수를 지적할 때도 'You got the date wrong' 대신 'It looks as though the date may be incorrect'처럼 문제 자체에 초점을 맞춥니다.",
        },
        {
          heading: "독촉 메일의 구조",
          body:
            "답장을 받지 못했을 때 보내는 독촉 메일(follow-up)은 '부드러운 시작 → 원래 요청 상기 → 구체적인 다음 단계' 구조로 씁니다. 'I just wanted to follow up on my email from last Monday about the budget figures. Would you be able to send them by Friday, so that we can finalise the report?' 이유(so that …)를 덧붙이면 요청이 정당하게 느껴집니다. 독촉이 여러 번 필요하면 어조를 점점 분명하게 하되, 비난 대신 결과를 알립니다: 'If I don't receive the figures by Friday, I'm afraid the report will be delayed.' 마지막에 'Thanks in advance'보다 'Many thanks'나 'Thank you for your help with this'가 더 부담 없이 읽힙니다.",
        },
      ],
      examples: [
        { en: "I just wanted to follow up on my email from last Monday.", ko: "지난 월요일에 보낸 메일 관련해서 확인차 연락드립니다.", note: "follow up" },
        { en: "I wondered whether you might have time for a quick call this week.", ko: "이번 주에 잠깐 통화하실 시간이 있으실지 궁금했습니다.", note: "past for distance" },
        { en: "Would you be able to send me the report today?", ko: "오늘 보고서를 보내 주실 수 있을까요?", note: "ability question" },
        { en: "I'd be very grateful if you could possibly review it by the end of the week.", ko: "혹시 이번 주말까지 검토해 주시면 정말 감사하겠습니다.", note: "conditional thanks" },
        { en: "There seems to be a mistake in the invoice.", ko: "송장에 오류가 있는 것 같습니다.", note: "impersonal" },
        { en: "To recap, the deadline is Friday 14 March.", ko: "다시 정리하자면 마감은 3월 14일 금요일입니다.", note: "neutral repetition" },
      ],
      mistakes: [
        { wrong: "As per my last email, I need the figures.", right: "I just wanted to follow up on my last email about the figures.", why: "독자를 탓하는 함축." },
        { wrong: "You made a mistake in the invoice.", right: "There seems to be a mistake in the invoice.", why: "비난 대신 문제에 초점." },
        { wrong: "Send me the report today.", right: "Would you be able to send me the report today?", why: "명령문은 무례하게 읽힘." },
      ],
      comparison: {
        title: "공격적으로 읽히는 표현 vs 중립적 대안",
        headers: ["피할 표현", "대안"],
        rows: [
          { a: "As per my last email, …", b: "Just to follow up on my previous email, …" },
          { a: "As I already said, …", b: "To recap, …" },
          { a: "You forgot to attach the file.", b: "I don't think the file came through." },
          { a: "Obviously, we need more time.", b: "It seems we may need a little more time." },
        ],
        summary: "요청은 질문이나 조건으로, 지적은 비인칭으로, 반복은 중립적 표현으로 쓰세요.",
      },
    },
  ],
  pron: [
    {
      id: "attitude-pitch-range",
      level: "C2",
      title: "Tone of voice: pitch range and attitude",
      titleKo: "음역과 태도 (따뜻함, 무관심, 공감)",
      sounds: [
        { symbol: "wide range", label: "넓은 음역 = 관심, 열정, 따뜻함" },
        { symbol: "narrow / flat", label: "좁은 음역 = 무관심, 지루함, 냉담함" },
        { symbol: "low + soft", label: "낮고 부드러운 하강 = 공감, 위로" },
        { symbol: "high start", label: "높은 시작 = 놀람, 흥미" },
      ],
      mouth:
        "따뜻하게 말할 때는 입꼬리를 살짝 올리면(미소) 모음의 음색이 밝아집니다. 공감할 때는 입과 턱의 긴장을 풀고 천천히 말합니다. 같은 단어도 얼굴 근육의 긴장에 따라 소리가 달라지므로, 전화 통화에서도 표정을 의식하면 어조가 바뀝니다.",
      voicing:
        "관심과 열정은 강세 음절에서 음을 크게 올렸다가 내리는 넓은 음역으로 표현합니다('That's WONderful!'). 무관심은 음높이 변화가 거의 없는 평평한 소리로 들립니다. 공감은 낮은 음역에서 부드럽게 하강하며, 속도를 늦춥니다('I'm so sorry to hear that').",
      koreanDifficulty:
        "한국어는 '~네요', '~거든요' 같은 어미로 화자의 태도를 나타내기 때문에, 한국인 학습자는 영어를 말할 때 음높이의 폭이 좁은 경향이 있습니다. 그 결과 'That's great'처럼 긍정적인 말도 평평하게 들려 무관심하거나 빈정대는 것처럼 오해받을 수 있습니다. 영어로 감사, 축하, 공감을 표현할 때는 평소보다 음역을 의식적으로 넓히는 연습이 필요합니다.",
      stress:
        "감정을 담은 단어(so, really, wonderful, sorry)에 강한 강세를 두고 그 음절에서 음높이 변화를 크게 합니다: 'Thank you SO much', 'I REALLY appreciate it.' 무관심하게 들리지 않으려면 핵심 감정어를 약하게 말하지 않습니다.",
      linking:
        "따뜻한 어조에서는 말이 부드럽게 이어집니다: 'thank_you_so much', 'sorry_to_hear_that'. 단어를 하나씩 끊어 말하면 딱딱하고 사무적으로 들립니다.",
      intonation:
        "같은 문장도 억양에 따라 태도가 달라집니다. 'That's great ↗↘'(넓은 상승-하강) = 진심, 'That's great →'(평평) = 무관심이나 반어, 'Well, that's one way of looking at it ↘↗'(하강-상승) = 완곡한 반대. 공감 표현은 낮게 시작해 천천히 하강합니다.",
      examples: [
        { word: "wonderful", ipa: "/ˈwʌndəfl/", ko: "훌륭한" },
        { word: "congratulations", ipa: "/kənˌɡrætʃuˈleɪʃnz/", ko: "축하합니다" },
        { word: "appreciate", ipa: "/əˈpriːʃieɪt/", ko: "감사하다" },
        { word: "sorry", ipa: "/ˈsɒri/", ko: "미안한, 안타까운" },
        { word: "exciting", ipa: "/ɪkˈsaɪtɪŋ/", ko: "신나는" },
        { word: "honestly", ipa: "/ˈɒnɪstli/", ko: "솔직히" },
        { word: "fantastic", ipa: "/fænˈtæstɪk/", ko: "환상적인" },
        { word: "unfortunately", ipa: "/ʌnˈfɔːtʃənətli/", ko: "유감스럽게도" },
        { word: "endeavour", ipa: "/ɪnˈdevə/", ko: "노력하다" },
        { word: "colloquial", ipa: "/kəˈləʊkwiəl/", ko: "구어체의" },
        { word: "euphemism", ipa: "/ˈjuːfəmɪzəm/", ko: "완곡어" },
      ],
    },
  ],
  vocab: [
    {
      id: "commence", word: "commence", ko: "시작하다 (격식)", ipa: "/kəˈmens/", pos: "verb", level: "C2",
      examples: [
        { en: "The ceremony will commence at 10 a.m.", ko: "의식은 오전 10시에 시작됩니다." },
        { en: "Work on the new bridge commenced in May.", ko: "새 다리 공사는 5월에 시작되었다." },
      ],
      synonyms: ["begin", "start"], antonyms: ["conclude", "end"], collocations: ["commence work", "commence proceedings", "commence on"],
      mistake: "일상 대화에서는 start/begin.",
      usage: "공식 행사·절차·공사의 시작.",
      register: "formal",
    },
    {
      id: "endeavour", word: "endeavour", ko: "노력하다; 노력", ipa: "/ɪnˈdevə/", pos: "verb", level: "C2",
      examples: [
        { en: "We will endeavour to reply within five working days.", ko: "영업일 기준 5일 이내에 답변드리도록 노력하겠습니다." },
        { en: "Despite our best endeavours, the project failed.", ko: "최선의 노력에도 불구하고 프로젝트는 실패했다." },
      ],
      synonyms: ["try", "strive", "attempt"], antonyms: ["neglect"], collocations: ["endeavour to", "every endeavour", "human endeavour"],
      mistake: "endeavour to + 동사원형. 미국 철자 endeavor.",
      usage: "격식 문맥에서 '~하려고 애쓰다'.",
      register: "formal",
    },
    {
      id: "ascertain", word: "ascertain", ko: "확인하다, 알아내다 (격식)", ipa: "/ˌæsəˈteɪn/", pos: "verb", level: "C2",
      examples: [
        { en: "The inquiry will attempt to ascertain the cause of the accident.", ko: "조사단은 사고 원인을 밝히려 할 것이다." },
        { en: "We need to ascertain whether the data is accurate.", ko: "데이터가 정확한지 확인해야 한다." },
      ],
      synonyms: ["find out", "establish", "determine"], antonyms: [], collocations: ["ascertain whether", "ascertain the facts", "difficult to ascertain"],
      mistake: "강세 -TAIN. assert와 구별.",
      usage: "사실을 확실히 알아내다.",
      register: "formal",
    },
    {
      id: "deem", word: "deem", ko: "~로 여기다, 판단하다 (격식)", ipa: "/diːm/", pos: "verb", level: "C2",
      examples: [
        { en: "The building was deemed unsafe and closed immediately.", ko: "그 건물은 안전하지 않다고 판단되어 즉시 폐쇄되었다." },
        { en: "Take whatever action you deem necessary.", ko: "필요하다고 판단하는 조치를 취하세요." },
      ],
      synonyms: ["consider", "judge", "regard as"], antonyms: [], collocations: ["deem necessary", "deem appropriate", "be deemed to be"],
      mistake: "진행형으로 잘 쓰지 않음.",
      usage: "공식적으로 어떤 성격을 가진 것으로 판단하다.",
      register: "formal",
    },
    {
      id: "colloquial", word: "colloquial", ko: "구어체의", ipa: "/kəˈləʊkwiəl/", pos: "adjective", level: "C2",
      examples: [
        { en: "'Gonna' is a colloquial form best avoided in formal writing.", ko: "'gonna'는 격식 글에서는 피하는 게 좋은 구어 형태다." },
        { en: "The novel is written in colloquial English.", ko: "그 소설은 구어체 영어로 쓰였다." },
      ],
      synonyms: ["informal", "conversational", "everyday"], antonyms: ["formal", "literary"], collocations: ["colloquial English", "colloquial expression", "colloquialism"],
      mistake: "colonial(식민지의)과 구별.",
      usage: "일상 대화에서 쓰이는 비격식 언어의.",
    },
    {
      id: "jargon", word: "jargon", ko: "(특정 분야의) 전문 용어, 은어", ipa: "/ˈdʒɑːɡən/", pos: "noun", level: "C2",
      examples: [
        { en: "The report is so full of jargon that ordinary readers struggle to follow it.", ko: "보고서가 전문 용어로 가득해 일반 독자는 이해하기 어렵다." },
        { en: "Try to avoid legal jargon when writing to clients.", ko: "고객에게 쓸 때는 법률 용어를 피하도록 하세요." },
      ],
      synonyms: ["technical language", "terminology"], antonyms: ["plain English"], collocations: ["legal jargon", "business jargon", "jargon-free"],
      mistake: "보통 비판적 의미. 불가산.",
      usage: "외부인이 이해하기 어려운 분야별 전문어.",
    },
    {
      id: "pass-away", word: "pass away", ko: "돌아가시다 (die의 완곡어)", ipa: "/pɑːs əˈweɪ/", pos: "phrasal verb", level: "C2",
      examples: [
        { en: "My grandfather passed away last week.", ko: "할아버지께서 지난주에 돌아가셨다." },
        { en: "She passed away peacefully in her sleep.", ko: "그녀는 자는 중에 평온히 세상을 떠났다." },
      ],
      synonyms: ["die", "pass on"], antonyms: ["be born"], collocations: ["pass away peacefully", "sadly passed away"],
      mistake: "past away ✗.",
      usage: "죽음을 부드럽게 표현할 때.",
    },
    {
      id: "let-go", word: "let go", ko: "(직원을) 내보내다, 해고하다 (완곡)", ipa: "/let ˈɡəʊ/", pos: "phrasal verb", level: "C2",
      examples: [
        { en: "We had to let 200 staff go.", ko: "직원 200명을 내보내야 했다." },
        { en: "He was let go after the merger.", ko: "그는 합병 후 해고되었다." },
      ],
      synonyms: ["dismiss", "lay off", "make redundant"], antonyms: ["hire", "take on"], collocations: ["let sb go", "be let go"],
      mistake: "fire보다 부드러운 완곡어.",
      usage: "해고를 부드럽게 말할 때.",
    },
    {
      id: "between-jobs", word: "between jobs", ko: "구직 중인, 실직 상태인 (완곡)", ipa: "/bɪˈtwiːn dʒɒbz/", pos: "phrase", level: "C2",
      examples: [
        { en: "At the moment I'm between jobs, so I'm doing some freelance work.", ko: "지금은 구직 중이라 프리랜서 일을 좀 하고 있어요." },
        { en: "He's been between jobs for a few months.", ko: "그는 몇 달째 일자리를 찾고 있다." },
      ],
      synonyms: ["out of work", "unemployed"], antonyms: ["employed"], collocations: ["be between jobs"],
      mistake: "among jobs ✗.",
      usage: "실업 상태를 부드럽게 말할 때.",
      register: "informal",
    },
    {
      id: "economical-with-the-truth", word: "economical with the truth", ko: "진실을 다 말하지 않는 (거짓말의 완곡어)", ipa: "/ˌiːkəˈnɒmɪkl wɪð ðə truːθ/", pos: "phrase", level: "C2",
      examples: [
        { en: "The minister was accused of being economical with the truth.", ko: "장관은 진실을 다 말하지 않았다는 비난을 받았다." },
        { en: "I think he was being a little economical with the truth.", ko: "그가 사실을 좀 숨긴 것 같아." },
      ],
      synonyms: ["misleading", "evasive"], antonyms: ["honest", "candid"], collocations: ["be economical with the truth"],
      mistake: "economical(경제적인)의 문자적 의미가 아님.",
      usage: "거짓말이나 정보 은폐를 아이러니하게 완곡히 표현.",
    },
    {
      id: "collateral-damage", word: "collateral damage", ko: "부수적 피해 (특히 민간인 피해)", ipa: "/kəˌlætərəl ˈdæmɪdʒ/", pos: "noun", level: "C2",
      examples: [
        { en: "Critics argued that 'collateral damage' hid the reality of civilian deaths.", ko: "비판자들은 '부수적 피해'라는 말이 민간인 사망의 현실을 감춘다고 주장했다." },
        { en: "Small businesses became collateral damage in the trade war.", ko: "소기업들이 무역 전쟁의 부수적 피해자가 되었다." },
      ],
      synonyms: ["unintended harm", "side effects"], antonyms: [], collocations: ["cause collateral damage", "become collateral damage"],
      mistake: "불가산. damages(손해배상금)와 구별.",
      usage: "군사 작전의 의도치 않은 피해를 가리키는 완곡어; 비유적으로도 사용.",
    },
    {
      id: "senior-citizen", word: "senior citizen", ko: "어르신, 노인 (정중한 표현)", ipa: "/ˌsiːniə ˈsɪtɪzn/", pos: "noun", level: "C2",
      examples: [
        { en: "Senior citizens are entitled to free bus travel.", ko: "어르신은 버스를 무료로 이용할 수 있다." },
        { en: "The centre offers classes for senior citizens.", ko: "그 센터는 어르신을 위한 강좌를 제공한다." },
      ],
      synonyms: ["older person", "pensioner", "elderly person"], antonyms: [], collocations: ["senior citizen discount", "a senior citizens' club"],
      mistake: "요즘은 older people이 더 중립적이라고 보는 견해도 있음.",
      usage: "노인을 정중하게 부르는 표현.",
    },
  ],
};
