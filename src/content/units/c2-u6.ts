import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c2-u6";

const WHITE_PAPER =
  "(연습용 가상 백서) Reducing missed outpatient appointments: a white paper\nExecutive summary\nMissed outpatient appointments, often called 'did not attend' (DNA) appointments, waste clinical time, lengthen waiting lists and delay diagnosis. This paper reviews the main causes of non-attendance at a fictional regional hospital trust and recommends three low-cost interventions.\nBackground\nPatients miss appointments for many reasons. Some simply forget. Others receive letters that are confusing or arrive too late. A smaller group, often those with chronic conditions or caring responsibilities, cannot find transport or time off work. Crucially, few patients who miss an appointment intend to waste resources; most face practical barriers.\nRecommendations\nFirst, the trust should send automated text-message reminders seven days and two days before each appointment, with a simple option to cancel or rebook. Second, appointment letters should be rewritten in plain English: the date, time and location should appear at the top, and medical jargon should be avoided or explained. Third, clinics should offer video or telephone consultations where a physical examination is not required.\nLimitations\nThis paper does not estimate costs precisely, and the effect of each intervention will vary between departments. A six-month pilot in two clinics is proposed before any trust-wide roll-out.\nConclusion\nNon-attendance is not primarily a problem of patient behaviour but of communication and access. Small changes to how the trust communicates could free up a significant amount of clinical time.";

export const c2u6: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Medical English", titleKo: "의학 영어",
      objective: "진료와 건강 정보에서 자주 쓰는 의학 어휘(diagnosis, symptom, chronic, acute, prognosis, benign)를 정확히 익힙니다.",
      vocabIds: ["diagnosis", "symptom", "chronic", "acute", "prognosis", "benign"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:chronic"], prompt: "Asthma that a patient has had for many years is a ___ condition.",
          options: [
            { text: "chronic", why: "정답. 오래 지속되는 만성의." },
            { text: "acute", why: "acute는 갑자기 시작해 짧게 지속되는 급성입니다." },
            { text: "benign", why: "benign은 양성(해롭지 않은)입니다." },
          ],
          answer: 0,
          feedback: fb("chronic = 만성의.", "Asthma is a chronic condition.", "acute(급성)와 짝으로 기억.", "a chronic condition", "만성 질환"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:diagnosis"], sentence: "The doctor made a ___ of pneumonia after looking at the X-ray.",
          answers: ["diagnosis"], traps: { diagnose: "diagnose는 동사입니다. make a + 명사 diagnosis.", prognosis: "prognosis는 앞으로의 경과 예측입니다." },
          feedback: fb("make a diagnosis = 진단을 내리다.", "The doctor made a diagnosis of pneumonia.", "동사 diagnose / 명사 diagnosis.", "make a diagnosis", "진단을 내리다"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:benign"], prompt: "'The tumour is benign.' This means the tumour is ___.",
          options: [
            { text: "not cancerous", why: "정답. benign = 양성." },
            { text: "spreading quickly", why: "그것은 malignant(악성) 종양의 특징입니다." },
            { text: "impossible to treat", why: "benign은 위험하지 않다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("benign ↔ malignant.", "The tumour is benign.", "일상어로는 '온화한'.", "a benign tumour", "양성 종양"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:symptom"], sentence: "Common symptons of flu include fever and aching muscles.",
          answers: ["Common symptoms of flu include fever and aching muscles"],
          feedback: fb("철자: symptom (p 묵음).", "Common symptoms of flu include fever and aching muscles.", "/ˈsɪmptəm/.", "symptoms of", "~의 증상"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:prognosis"], sentence: "Because the cancer was found early, the ___ is good: most patients make a full recovery.",
          answers: ["prognosis", "outlook"], traps: { diagnosis: "diagnosis는 병명 판정이고, 앞으로의 전망은 prognosis입니다.", progress: "progress는 진행·진척입니다." },
          feedback: fb("prognosis = 예후.", "The prognosis is good.", "pro(앞) + gnosis(앎).", "a good prognosis", "좋은 예후"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:acute"], ko: "그는 급성 복통으로 응급실에 실려 갔다.",
          words: ["He", "was", "taken", "to", "A&E", "with", "acute", "abdominal", "pain"], answers: ["He was taken to A&E with acute abdominal pain"],
          feedback: fb("acute = 급성의, 심한.", "He was taken to A&E with acute abdominal pain.", "A&E = 영국의 응급실 (미국 ER).", "acute pain", "급성 통증"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:diagnosis", "vocab:chronic"], source: "그녀는 만성 질환 진단을 받았지만 예후는 좋다.",
          answers: ["She was diagnosed with a chronic condition, but the prognosis is good", "She was diagnosed with a chronic illness, but the prognosis is good", "She was diagnosed with a chronic disease, but her prognosis is good", "She was diagnosed with a chronic condition, but her prognosis is good", "She received a diagnosis of a chronic condition, but the prognosis is good"],
          feedback: fb("be diagnosed with + 병명.", "She was diagnosed with a chronic condition, but the prognosis is good.", "수동태가 자연스러움.", "be diagnosed with", "~로 진단받다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Noun compounds and stacking", titleKo: "명사 복합어와 명사 나열",
      objective: "전문 분야 글에 많은 명사+명사 복합어(blood pressure, risk assessment)와 여러 명사를 쌓은 구(patient waiting time reduction)를 해석하고, 지나친 나열을 of/for 구문으로 풀어 씁니다.",
      grammarTopicId: "noun-compound-stacking",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:noun-compound-stacking"], prompt: "What does 'a heart rate monitor' mean?",
          options: [
            { text: "A device that monitors the rate of the heart", why: "정답. 마지막 명사(monitor)가 중심어." },
            { text: "A heart that monitors the rate", why: "중심어는 마지막 명사입니다." },
            { text: "The rate of a monitor's heart", why: "명사 복합어는 오른쪽에서 왼쪽으로 해석합니다." },
          ],
          answer: 0,
          feedback: fb("중심어 = 마지막 명사.", "a heart rate monitor = a monitor of heart rate", "오른쪽부터 해석.", "heart rate", "심박수"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:noun-compound-stacking"], sentence: "Most car ___ happen in towns, not on motorways. (accidents involving cars)",
          answers: ["accidents"], traps: { "car's": "명사 복합어에서는 소유격 없이 car accidents." },
          feedback: fb("앞 명사는 형용사 역할.", "Most car accidents happen in towns.", "복수는 마지막 명사에만.", "car accidents", "교통사고"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:noun-compound-stacking"], sentence: "The hospital is collecting patients feedback forms.",
          answers: ["The hospital is collecting patient feedback forms"],
          feedback: fb("앞 명사는 보통 단수.", "The hospital is collecting patient feedback forms.", "patients ✗ → patient.", "patient feedback", "환자 의견"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:noun-compound-stacking"], instruction: "Unpack the noun stack using 'of' and 'for'.", source: "outpatient appointment reminder system",
          answers: ["a system of reminders for outpatient appointments", "a reminder system for outpatient appointments", "a system for reminding patients of outpatient appointments", "a system that sends reminders for outpatient appointments", "a system for sending reminders about outpatient appointments"],
          feedback: fb("명사 나열 → 전치사 구로 풀기.", "a reminder system for outpatient appointments", "4개 이상 쌓이면 풀어 쓰기.", "unpack", "풀어 쓰다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:noun-compound-stacking"], prompt: "Which version is clearest for a general reader?",
          options: [
            { text: "a plan to reduce how long patients wait", why: "정답. 동사를 살려 쉽게 풀어 씀." },
            { text: "a patient waiting time reduction plan", why: "명사 4개가 쌓여 읽기 어렵습니다." },
            { text: "a reduction plan time waiting patient", why: "명사를 늘어놓기만 해서 뜻이 통하지 않습니다. a plan to reduce처럼 동사로 풀어 쓰세요." },
          ],
          answer: 0,
          feedback: fb("명사 쌓기 대신 동사 사용.", "a plan to reduce how long patients wait", "일반 독자용 글의 원칙.", "waiting time", "대기 시간"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:noun-compound-stacking"], ko: "그 연구는 혈압 측정 오류를 조사했다.",
          words: ["The", "study", "examined", "blood", "pressure", "measurement", "errors"], answers: ["The study examined blood pressure measurement errors"],
          feedback: fb("blood pressure → measurement → errors.", "The study examined blood pressure measurement errors.", "중심어는 errors.", "blood pressure", "혈압"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:noun-compound-stacking"], source: "모든 직원은 화재 안전 교육을 받아야 한다.",
          answers: ["All staff must receive fire safety training", "All employees must receive fire safety training", "All staff must do fire safety training", "All staff have to receive fire safety training", "All staff must attend fire safety training"],
          feedback: fb("fire safety training (명사 3개).", "All staff must receive fire safety training.", "training은 셀 수 없는 명사.", "fire safety", "화재 안전"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: stress in technical terms", titleKo: "발음: 전문 용어의 강세",
      objective: "명사 복합어의 첫 요소 강세(BLOOD pressure), -ic/-ion/-ity 접미사 앞 강세 이동(diagnose → diagNOStic), 그리스·라틴계 의학 용어의 강세를 연습합니다.",
      pronunciationId: "technical-term-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:technical-term-stress"], prompt: "Where is the main stress in the compound 'heart rate'?",
          options: [
            { text: "HEART rate", why: "정답. 명사 복합어는 보통 첫 요소에 강세." },
            { text: "heart RATE", why: "형용사+명사라면 뒤에 오지만, 명사 복합어는 앞입니다." },
            { text: "Both words equally", why: "복합 명사는 두 단어를 똑같이 읽지 않습니다. 앞 단어를 강하게 HEART rate로 읽습니다." },
          ],
          answer: 0,
          feedback: fb("명사+명사 → 앞 강세.", "HEART rate, BLOOD pressure, RISK assessment", "a green HOUSE vs a GREENhouse.", "compound stress", "복합어 강세"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:technical-term-stress", "speaking"],
          target: "The diagnosis was confirmed by a diagnostic test.",
          feedback: fb("diagNOsis / diagNOStic.", "the diagNOsis was conFIRMED by a diagNOStic TEST", "-ic 앞 음절 강세.", "diagnostic test", "진단 검사"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:technical-term-stress", "listening"],
          audio: "Your blood pressure is slightly high, so we'll monitor it.",
          options: ["Blood pressure", "Blood test", "Heart rate"], answers: ["Blood pressure"],
          feedback: fb("BLOOD pressure.", "your BLOOD pressure is SLIGHTly HIGH", "앞 강세 복합어.", "monitor", "관찰하다"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:technical-term-stress"], prompt: "Which word has stress on the third syllable?",
          options: [
            { text: "anaesthetic (an-aes-THET-ic)", why: "정답. -ic 바로 앞 음절." },
            { text: "chronic (CHRON-ic)", why: "2음절, 첫 음절 강세입니다." },
            { text: "symptom (SYMP-tom)", why: "symptom은 두 음절뿐이라 셋째 음절이 없습니다. 첫 음절을 강하게 읽습니다." },
          ],
          answer: 0,
          feedback: fb("-ic 접미사 규칙.", "anaesTHETic, diagNOStic, therapeutic", "-ic 바로 앞에 강세.", "anaesthetic", "마취제"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:technical-term-stress", "speaking"],
          target: "Chronic conditions need long-term management, not just acute care.",
          feedback: fb("CHRONic / aCUTE / MANagement.", "CHRONic conDItions need long-TERM MANagement | not just aCUTE CARE", "대조어에 강세.", "long-term", "장기적인"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:technical-term-stress", "listening"],
          audio: "The prognosis is excellent.",
          answers: ["The prognosis is excellent.", "The prognosis is excellent", "the prognosis is excellent"],
          feedback: fb("progNOsis.", "the progNOsis is EXcellent", "/prɒɡˈnəʊsɪs/.", "prognosis", "예후"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Explain to a non-expert", titleKo: "말하기: 비전문가에게 설명하기",
      objective: "전문 용어를 쉬운 말로 풀고, 비유와 확인 질문을 사용해 비전문가에게 개념을 설명합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking"],
          target: "In simple terms, a benign tumour is a lump that doesn't spread.",
          feedback: fb("In simple terms = 쉽게 말하면.", "in SIMple TERMS | a beNIGN TUmour is a LUMP that DOESn't SPREAD", "용어 → 쉬운 정의.", "in simple terms", "쉽게 말하면"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Patient: What does 'chronic' mean?", promptKo: "쉬운 말로 풀어 설명하세요 (basically / in other words / it means).",
          requirements: [
            { pattern: "\\b(basically|in other words|it means|simply put|in simple terms|that is)\\b", label: "풀어 설명하기" },
          ],
          feedback: fb("정의 + 예.", "Basically, it means the condition lasts a long time, like asthma or diabetes.", "like + 예시.", "in other words", "다시 말해"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Friend: What's an algorithm?", promptKo: "비유를 사용해 설명하세요 (It's like / Think of it as).",
          requirements: [
            { pattern: "\\b(it's like|it is like|think of it as|imagine|a bit like|similar to)\\b", label: "비유" },
          ],
          feedback: fb("비유 = 이해의 다리.", "Think of it as a recipe: a list of steps that a computer follows.", "익숙한 것과 연결.", "think of it as", "~라고 생각해 봐"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Patient: I'm still a bit confused.", promptKo: "이해했는지 확인하는 질문을 하세요.",
          requirements: [
            { pattern: "\\b(does that make sense|is that clear|shall i|would it help|any questions|which part)\\b", label: "확인 질문" },
          ],
          feedback: fb("확인 질문.", "Which part shall I explain again? Does that make sense so far?", "책임을 상대에게 돌리지 않기.", "does that make sense", "이해가 되나요"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which explanation suits a patient with no medical training?",
          options: [
            { text: "Your blood pressure is a bit high, which means your heart is working harder than it should.", why: "정답. 쉬운 말 + 의미 설명." },
            { text: "You present with stage 1 hypertension per current guidelines.", why: "전문 용어만 있어 이해하기 어렵습니다." },
            { text: "It's complicated; you wouldn't understand.", why: "무례하고 정보가 없습니다." },
          ],
          answer: 0,
          feedback: fb("which means로 의미 연결.", "which means your heart is working harder than it should", "전문어 → 일상어.", "which means", "그 말은 즉"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Legal and financial English", titleKo: "법률·금융 영어",
      objective: "법률과 금융 분야의 기본 어휘(plaintiff, defendant, verdict, asset, equity, liquidity)를 익힙니다.",
      vocabIds: ["plaintiff", "defendant", "verdict", "asset", "equity", "liquidity"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:plaintiff"], prompt: "In a civil case, the person who brings the case to court is the ___.",
          options: [
            { text: "plaintiff", why: "정답. 원고 (영국에서는 claimant라고도 함)." },
            { text: "defendant", why: "defendant는 소송을 당한 피고입니다." },
            { text: "witness", why: "witness는 증인입니다." },
          ],
          answer: 0,
          feedback: fb("plaintiff = 원고.", "The plaintiff sued the company.", "영국 민사 절차에서는 claimant.", "the plaintiff", "원고"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:verdict"], sentence: "After three days, the jury reached a ___ of not guilty.",
          answers: ["verdict"], traps: { sentence: "sentence는 판사가 정하는 형량입니다.", verdit: "철자는 verdict입니다." },
          feedback: fb("verdict = 배심원 평결.", "The jury reached a verdict of not guilty.", "verdict(평결) → sentence(형 선고).", "reach a verdict", "평결에 이르다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:liquidity"], prompt: "A company with high liquidity ___.",
          options: [
            { text: "can easily turn its assets into cash", why: "정답. liquidity = 유동성." },
            { text: "sells drinks", why: "liquid(액체)와 관련된 말장난일 뿐입니다." },
            { text: "has no debts at all", why: "유동성은 부채 유무가 아니라 현금화 능력입니다." },
          ],
          answer: 0,
          feedback: fb("liquidity = 현금화 용이성.", "The company has high liquidity.", "liquid assets = 유동 자산.", "liquidity", "유동성"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:defendant"], sentence: "The defendent denied all the charges.",
          answers: ["The defendant denied all the charges"],
          feedback: fb("철자: defendant (-ant).", "The defendant denied all the charges.", "defend + ant.", "deny the charges", "혐의를 부인하다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:equity"], sentence: "The founders gave up 20% of their ___ in exchange for investment.",
          answers: ["equity", "shares", "stake"], traps: { equality: "equality는 평등입니다.", equipment: "equipment는 장비입니다." },
          feedback: fb("equity = 지분, 자기 자본.", "They gave up 20% of their equity.", "주택 equity = 집값 − 대출.", "equity stake", "지분"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:asset"], ko: "경험이 많은 직원들은 회사의 가장 큰 자산이다.",
          words: ["Experienced", "staff", "are", "the", "company's", "greatest", "asset"], answers: ["Experienced staff are the company's greatest asset"],
          feedback: fb("asset = 자산 (비유적으로도).", "Experienced staff are the company's greatest asset.", "assets ↔ liabilities.", "a valuable asset", "귀중한 자산"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:plaintiff", "vocab:defendant"], source: "원고는 피고에게 손해 배상을 청구했다.",
          answers: ["The plaintiff claimed damages from the defendant", "The plaintiff sued the defendant for damages", "The plaintiff sought damages from the defendant", "The claimant claimed damages from the defendant", "The plaintiff demanded damages from the defendant"],
          feedback: fb("damages(복수) = 손해 배상금.", "The plaintiff sued the defendant for damages.", "damage(손상) vs damages(배상금).", "sue for damages", "손해 배상을 청구하다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Latin and Greek roots", titleKo: "라틴어·그리스어 어근",
      objective: "전문 용어를 구성하는 라틴어·그리스어 어근과 접사(cardio-, -itis, -ology, bio-, chron-, -cide)를 분석해 처음 보는 단어의 뜻을 추론합니다.",
      grammarTopicId: "latin-greek-roots",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:latin-greek-roots"], prompt: "'-itis' means inflammation. What is 'tonsillitis'?",
          options: [
            { text: "Inflammation of the tonsils", why: "정답." },
            { text: "Removal of the tonsils", why: "제거는 -ectomy(tonsillectomy)입니다." },
            { text: "The study of tonsils", why: "학문은 -ology입니다." },
          ],
          answer: 0,
          feedback: fb("-itis = 염증.", "tonsillitis, arthritis, bronchitis", "-ectomy = 절제.", "-itis", "~염"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:latin-greek-roots"], sentence: "A doctor who specialises in the heart is a ___ologist. (Greek kardia = heart)",
          answers: ["cardi"], traps: { heart: "그리스어 어근 cardi- 를 씁니다.", card: "cardiologist (cardi + ologist)." },
          feedback: fb("cardi(o)- = 심장.", "a cardiologist", "cardiac arrest = 심정지.", "cardiology", "심장학"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:latin-greek-roots"], sentence: "Chronology is the study of living things.",
          answers: ["Biology is the study of living things", "Chronology is the study of time", "Chronology is the arrangement of events in time order"],
          feedback: fb("chron- = 시간 / bio- = 생명.", "Biology is the study of living things.", "chronic = 오래 지속되는.", "chronology", "연대기"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:latin-greek-roots"], instruction: "Explain the word using its roots, starting 'It means'.", source: "pesticide (Latin pestis = plague, -cide = killing)",
          answers: ["It means a substance that kills pests", "It means something that kills pests", "It means a chemical that kills pests", "It means a substance used to kill pests", "It means a product that kills pests"],
          feedback: fb("-cide = 죽이는 것.", "It means a substance that kills pests.", "insecticide, herbicide.", "-cide", "~을 죽이는 것"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:latin-greek-roots"], prompt: "'Hypo-' means under or below, 'hyper-' means over or above. 'Hypothermia' is ___.",
          options: [
            { text: "a dangerously low body temperature", why: "정답. hypo(아래) + therm(열)." },
            { text: "a dangerously high body temperature", why: "그것은 hyperthermia입니다." },
            { text: "a type of thermometer", why: "-ia는 상태를 나타냅니다." },
          ],
          answer: 0,
          feedback: fb("hypo- ↔ hyper-.", "hypothermia vs hyperthermia", "발음이 비슷하니 주의.", "hypothermia", "저체온증"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:latin-greek-roots"], ko: "어근을 알면 낯선 단어의 뜻을 추측할 수 있다.",
          words: ["Knowing", "the", "roots", "helps", "you", "guess", "unfamiliar", "words"], answers: ["Knowing the roots helps you guess unfamiliar words"],
          feedback: fb("동명사 주어 + help + 목적어 + 동사원형.", "Knowing the roots helps you guess unfamiliar words.", "root = 어근.", "word root", "어근"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:latin-greek-roots"], source: "'neurology'는 그리스어로 '신경'을 뜻하는 neuron과 '학문'을 뜻하는 -logy에서 왔다.",
          answers: ["'Neurology' comes from the Greek neuron, meaning 'nerve', and -logy, meaning 'study'", "Neurology comes from Greek neuron, meaning nerve, and -logy, meaning study", "'Neurology' comes from the Greek word neuron, meaning 'nerve', and -logy, meaning 'study'", "Neurology comes from the Greek neuron, which means nerve, and -logy, which means study", "'Neurology' is from the Greek neuron, meaning 'nerve', and -logy, meaning 'study'"],
          feedback: fb("comes from + 어원, meaning ~.", "'Neurology' comes from the Greek neuron, meaning 'nerve', and -logy, meaning 'study'.", "분사구 meaning으로 뜻 덧붙이기.", "come from", "~에서 유래하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a white paper", titleKo: "읽기: 백서",
      objective: "연습용 가상 병원 백서를 읽고, 요약-배경-권고-한계-결론으로 이어지는 백서의 구조와 전문 어휘를 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "What is the main purpose of this white paper?",
          options: [
            { text: "To recommend ways to reduce missed appointments", why: "정답." },
            { text: "To blame patients for wasting resources", why: "본문은 환자 탓이 아니라고 말합니다." },
            { text: "To advertise a new hospital", why: "병원을 광고하는 글이 아닙니다. recommends three low-cost interventions, 예약 부도를 줄일 방법을 권합니다." },
          ],
          answer: 0,
          feedback: fb("백서 = 문제 분석 + 권고.", "This paper … recommends three low-cost interventions.", "executive summary에서 목적 확인.", "white paper", "백서"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "What does 'DNA' stand for in this text?",
          options: [
            { text: "Did not attend", why: "정답. 맥락에 따라 약어의 뜻이 달라짐." },
            { text: "Deoxyribonucleic acid", why: "생물학의 DNA와 다른 뜻입니다." },
            { text: "Doctor not available", why: "글자를 맞춰 지어낸 말입니다. 첫 문장의 often called 'did not attend'가 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("약어는 맥락으로 판단.", "'did not attend' (DNA) appointments", "첫 등장 시 풀어 씀.", "did not attend", "불참"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:chronic"], passage: WHITE_PAPER, question: "Which group is most likely to face transport or time problems?",
          options: [
            { text: "People with chronic conditions or caring responsibilities", why: "정답." },
            { text: "Hospital managers", why: "병원 관리자는 나오지 않습니다. A smaller group, often those with 뒤가 답입니다." },
            { text: "Patients who simply forget", why: "그들은 다른 이유입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보 찾기.", "often those with chronic conditions or caring responsibilities", "caring responsibilities = 돌봄 책임.", "caring responsibilities", "돌봄 책임"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "Which is NOT one of the three recommendations?",
          options: [
            { text: "Fining patients who miss appointments", why: "정답. 벌금은 제안되지 않았습니다." },
            { text: "Text-message reminders", why: "First 뒤에 나온 첫 번째 권고입니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
            { text: "Video or telephone consultations", why: "Third 뒤에 나온 세 번째 권고입니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
          ],
          answer: 0,
          feedback: fb("NOT 문제: 하나씩 대조.", "reminders / plain-English letters / remote consultations", "First, Second, Third 표지.", "recommendation", "권고"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "What does the paper propose before a trust-wide roll-out?",
          options: [
            { text: "A six-month pilot in two clinics", why: "정답." },
            { text: "An immediate change in every department", why: "먼저 시범 운영을 제안합니다." },
            { text: "No further action", why: "시범 사업을 제안합니다." },
          ],
          answer: 0,
          feedback: fb("pilot = 시범 사업.", "A six-month pilot in two clinics is proposed.", "roll-out = 전면 도입.", "a pilot scheme", "시범 사업"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "According to the conclusion, non-attendance is mainly a problem of…",
          options: [
            { text: "communication and access", why: "정답." },
            { text: "patient laziness", why: "본문은 이를 부정합니다." },
            { text: "a lack of doctors", why: "의사가 부족하다는 말은 없습니다. 결론의 not … but 뒤에 communication and access가 나옵니다." },
          ],
          answer: 0,
          feedback: fb("not primarily A but B.", "not primarily a problem of patient behaviour but of communication and access", "결론의 핵심 대조.", "not A but B", "A가 아니라 B"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an expert interview", titleKo: "듣기: 전문가 인터뷰",
      objective: "연습용 가상 전문가 인터뷰를 듣고, 전문 용어와 그 풀이, 약어, 강세 패턴을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:acute"],
          audio: "(practice interview) Acute pain comes on suddenly, for example after an injury, whereas chronic pain lasts for more than three months.",
          options: ["Acute pain is sudden; chronic pain is long-lasting.", "Acute pain is always worse than chronic pain.", "Chronic pain comes on suddenly."], answers: ["Acute pain is sudden; chronic pain is long-lasting."],
          feedback: fb("whereas = 대조.", "aCUTE pain comes on SUDdenly | whereas CHRONic pain LASTS", "정의 대조 구조.", "whereas", "반면에"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:diagnosis"],
          audio: "An early diagnosis makes a huge difference.",
          answers: ["An early diagnosis makes a huge difference.", "An early diagnosis makes a huge difference", "an early diagnosis makes a huge difference"],
          feedback: fb("diagNOsis.", "an EARly diagNOsis makes a HUGE DIFference", "make a difference.", "early diagnosis", "조기 진단"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:acronyms-initialisms"],
          audio: "(practice interview) We use MRI, that's magnetic resonance imaging, to see soft tissue in detail.",
          options: ["MRI stands for magnetic resonance imaging.", "MRI is a type of medicine.", "MRI shows only bones."], answers: ["MRI stands for magnetic resonance imaging."],
          feedback: fb("that's + 풀이.", "we use M-R-I | THAT'S magNETic RESonance IMaging", "initialism은 글자별로 읽음.", "stand for", "~의 약자이다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:technical-term-stress"],
          audio: "Put simply, it's a problem with blood flow to the brain.",
          answers: ["Put simply, it's a problem with blood flow to the brain.", "Put simply, it's a problem with blood flow to the brain", "Put simply it's a problem with blood flow to the brain"],
          feedback: fb("Put simply = 쉽게 말하면.", "PUT SIMPly | it's a PROBlem with BLOOD flow to the BRAIN", "BLOOD flow 앞 강세.", "put simply", "간단히 말하면"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:prognosis"],
          audio: "(practice interview) I can't promise a cure, but the prognosis for most patients is very encouraging.",
          options: ["Most patients are likely to do well.", "Most patients will not survive.", "There is a guaranteed cure."], answers: ["Most patients are likely to do well."],
          feedback: fb("can't promise, but … encouraging.", "the progNOsis … is VERy enCOURaging", "신중한 낙관 표현.", "encouraging", "고무적인"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Interviewer: Could you explain that in plain English for our listeners?", promptKo: "전문가가 되어 쉬운 말로 다시 설명하세요.",
          requirements: [
            { pattern: "\\b(basically|in other words|put simply|simply put|in plain english|it means|it's like|think of)\\b", label: "쉬운 풀이 표지" },
          ],
          feedback: fb("풀이 표지 + 쉬운 말.", "Of course. Put simply, it means the blood isn't reaching part of the brain.", "Of course로 협조.", "in plain English", "쉬운 말로"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a plain-English summary", titleKo: "쓰기: 쉬운 영어 요약문",
      objective: "전문적인 글(의학·법률·금융 정보)을 일반 독자를 위한 쉬운 영어 요약문으로 다시 씁니다. 전문 용어를 풀고, 명사 나열을 동사로 바꾸고, 약어를 설명합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence follows plain-English principles?",
          options: [
            { text: "We will send you a text two days before your appointment.", why: "정답. 능동태, 쉬운 단어, 구체적 정보." },
            { text: "Patient appointment reminder communications will be facilitated.", why: "명사 나열과 수동태로 모호합니다." },
            { text: "Reminders may or may not be sent in due course.", why: "모호하고 정보가 없습니다." },
          ],
          answer: 0,
          feedback: fb("plain English = 능동 + 구체.", "We will send you a text two days before your appointment.", "we / you 사용.", "plain English", "쉬운 영어"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:noun-compound-stacking"], instruction: "Rewrite in plain English using 'you'.", source: "Appointment cancellation must be notified 48 hours in advance.",
          answers: ["You must tell us 48 hours before if you need to cancel your appointment", "If you need to cancel, please tell us at least 48 hours in advance", "Please tell us at least 48 hours before your appointment if you need to cancel", "If you want to cancel your appointment, you must tell us 48 hours in advance", "You must let us know 48 hours in advance if you need to cancel"],
          feedback: fb("명사화 → 동사, 수동 → 능동.", "If you need to cancel, please tell us at least 48 hours in advance.", "독자를 you로.", "in advance", "미리"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:noun-compound-stacking", "grammar:acronyms-initialisms"],
          prompt: "Write a plain-English summary (150–190 words) of a medical, legal or financial document for a general reader.",
          promptKo: "의학·법률·금융 문서를 일반 독자를 위한 쉬운 영어 요약문으로 150~190단어로 쓰세요. 독자를 you로 부르고, 전문 용어를 풀이하는 표현(which means / in other words / that is) 1회 이상, 약어 풀이(stands for / short for) 1회 이상, 핵심 행동 안내(you should / you need to / please) 1회 이상을 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(you|your)\\b", label: "독자를 you로" },
            { pattern: "\\b(which means|in other words|that is|this means|in simple terms|put simply)\\b", label: "용어 풀이" },
            { pattern: "\\b(stands for|short for|is an abbreviation)\\b", label: "약어 풀이" },
            { pattern: "\\b(you should|you need to|you must|please)\\b", label: "행동 안내" },
          ],
          sample: "Your blood test results: what they mean\nYour recent blood test showed that your HbA1c level is slightly higher than normal. HbA1c is short for glycated haemoglobin. In simple terms, it shows the average amount of sugar in your blood over the last two to three months.\nYour result puts you in the 'prediabetes' range, which means your blood sugar is higher than it should be, but not high enough for a diagnosis of type 2 diabetes. In other words, this is a warning sign, not an illness.\nThe good news is that prediabetes can often be reversed. Small changes to your daily routine can make a big difference. You should try to walk briskly for at least thirty minutes on most days, cut down on sugary drinks and white bread, and eat more vegetables and whole grains.\nYou need to have another blood test in twelve months so that we can check your progress. Please book this with reception. If you notice symptoms such as constant thirst or needing the toilet much more often, please contact the surgery sooner.\nIf anything in this letter is unclear, our practice nurse will be happy to explain it.",
          feedback: fb("결론 먼저 → 용어 풀이 → 행동 안내.", "In other words, this is a warning sign, not an illness.", "짧은 문장, 능동태.", "a warning sign", "경고 신호"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Acronyms and initialisms", titleKo: "두문자어와 이니셜 약어",
      objective: "단어처럼 읽는 두문자어(NATO, NASA)와 글자별로 읽는 이니셜 약어(BBC, MRI)를 구별하고, 관사(a/an) 선택, 복수형, 첫 등장 시 풀어 쓰는 규칙을 익힙니다.",
      grammarTopicId: "acronyms-initialisms",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:acronyms-initialisms"], prompt: "Which is pronounced as a word, not letter by letter?",
          options: [
            { text: "NATO", why: "정답. /ˈneɪtəʊ/ 한 단어처럼 (acronym)." },
            { text: "BBC", why: "B-B-C 글자별 (initialism)." },
            { text: "FBI", why: "F-B-I 글자별 (initialism)." },
          ],
          answer: 0,
          feedback: fb("acronym = 단어처럼 / initialism = 글자별.", "NATO, NASA, UNESCO vs BBC, FBI, MRI", "발음이 관사를 결정.", "acronym", "두문자어"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:acronyms-initialisms"], sentence: "The doctor ordered ___ MRI scan.",
          answers: ["an"], traps: { a: "M은 /em/으로 모음 소리로 시작하므로 an." },
          feedback: fb("관사는 철자가 아니라 소리로.", "an MRI scan (/em/)", "a NATO country (/n/).", "an MRI", "MRI 한 번"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:acronyms-initialisms"], sentence: "She works for an UN agency.",
          answers: ["She works for a UN agency"],
          feedback: fb("UN = /juː en/ → 자음 소리 /j/.", "She works for a UN agency.", "a university와 같은 원리.", "a UN agency", "유엔 기구"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:acronyms-initialisms"], instruction: "Rewrite the first mention correctly, giving the full form first.", source: "The WHO published new guidelines.",
          answers: ["The World Health Organization (WHO) published new guidelines", "The World Health Organisation (WHO) published new guidelines"],
          feedback: fb("첫 등장: 전체 이름 (약어).", "The World Health Organization (WHO) published new guidelines.", "이후에는 약어만.", "full form", "전체 명칭"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:acronyms-initialisms"], prompt: "What is the correct plural?",
          options: [
            { text: "Several CEOs attended.", why: "정답. 아포스트로피 없이 -s." },
            { text: "Several CEO's attended.", why: "아포스트로피는 소유격에만 씁니다." },
            { text: "Several CEOes attended.", why: "-es를 붙이지 않습니다." },
          ],
          answer: 0,
          feedback: fb("약어 복수 = -s.", "CEOs, PhDs, FAQs", "CEO's = CEO의 (소유).", "CEOs", "최고경영자들"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:acronyms-initialisms"], ko: "GDP는 국내총생산의 약자다.",
          words: ["GDP", "stands", "for", "gross", "domestic", "product"], answers: ["GDP stands for gross domestic product"],
          feedback: fb("stand for = ~의 약자다.", "GDP stands for gross domestic product.", "be short for도 가능.", "stand for", "~을 나타내다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:acronyms-initialisms"], source: "보고서에서 약어를 처음 쓸 때는 전체 명칭을 먼저 써야 한다.",
          answers: ["When you first use an abbreviation in a report, you should write the full form first", "The first time you use an abbreviation in a report, you should give the full form first", "When an abbreviation first appears in a report, the full form should be written first", "When you use an abbreviation for the first time in a report, you should write the full name first", "The first time an abbreviation is used in a report, the full form should come first"],
          feedback: fb("the first time + 절.", "The first time you use an abbreviation in a report, you should give the full form first.", "abbreviation = 약어 총칭.", "the full form", "전체 명칭"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 6 exam", titleKo: "6단원 시험",
      objective: "C2 6단원의 의학·법률·금융 어휘, 명사 복합어, 라틴어·그리스어 어근, 약어, 전문 용어 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:acute"], prompt: "A sudden, severe illness that needs immediate treatment is ___.",
          options: [
            { text: "acute", why: "정답." },
            { text: "chronic", why: "chronic은 오래 지속되는 것입니다." },
            { text: "benign", why: "benign은 해롭지 않은 것입니다." },
          ],
          answer: 0,
          feedback: fb("acute = 급성.", "an acute illness", "chronic ↔ acute.", "acute", "급성의"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:verdict"], sentence: "The jury returned a guilty ___.",
          answers: ["verdict"], traps: { sentence: "sentence는 형량입니다." },
          feedback: fb("return a verdict.", "The jury returned a guilty verdict.", "return = (평결을) 내리다.", "guilty verdict", "유죄 평결"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:acronyms-initialisms"], sentence: "He has a MBA from a top university.",
          answers: ["He has an MBA from a top university"],
          feedback: fb("MBA = /em/ → an.", "He has an MBA.", "소리 기준.", "an MBA", "경영학 석사"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:latin-greek-roots"], prompt: "'Dermatitis' is most likely…",
          options: [
            { text: "inflammation of the skin", why: "정답. derm(피부) + -itis(염증)." },
            { text: "the study of skin", why: "그것은 dermatology입니다." },
            { text: "removal of skin", why: "-ectomy가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("derm- + -itis.", "dermatitis = 피부염", "dermatologist = 피부과 의사.", "dermatitis", "피부염"),
        },
        {
          id: `${U}-ex-e5`, type: "transform", tags: ["grammar:noun-compound-stacking"], instruction: "Unpack using 'for'.", source: "staff training budget",
          answers: ["a budget for staff training", "the budget for staff training", "a budget for training staff", "the budget for training staff"],
          feedback: fb("중심어 budget + for.", "a budget for staff training", "오른쪽에서 왼쪽으로.", "training budget", "교육 예산"),
        },
        {
          id: `${U}-ex-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:technical-term-stress"],
          audio: "We need a full risk assessment before the trial begins.",
          options: ["Risk assessment", "Risk management", "Blood pressure"], answers: ["Risk assessment"],
          feedback: fb("RISK assessment.", "we need a FULL RISK assessment", "명사 복합어 앞 강세.", "risk assessment", "위험 평가"),
        },
        {
          id: `${U}-ex-e7`, type: "order", tags: ["vocab:liquidity"], ko: "그 은행은 유동성 위기에 직면했다.",
          words: ["The", "bank", "faced", "a", "liquidity", "crisis"], answers: ["The bank faced a liquidity crisis"],
          feedback: fb("liquidity crisis = 유동성 위기.", "The bank faced a liquidity crisis.", "명사+명사 복합어.", "liquidity crisis", "유동성 위기"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: WHITE_PAPER, question: "How should appointment letters change, according to the paper?",
          options: [
            { text: "Key details at the top, in plain English", why: "정답." },
            { text: "They should be longer and more technical", why: "in plain English, 쉬운 말로 쓰고 전문 용어는 피하라고 했으므로 반대입니다." },
            { text: "They should be replaced by phone calls only", why: "편지를 없애자는 말은 없습니다. should be rewritten in plain English, 고쳐 쓰자고 했습니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "the date, time and location should appear at the top", "plain English 원칙.", "at the top", "맨 위에"),
        },
        {
          id: `${U}-ex-e9`, type: "translate", direction: "ko-en", tags: ["vocab:asset", "vocab:equity"], source: "그 회사는 자산을 팔아 지분을 되샀다.",
          answers: ["The company sold assets to buy back equity", "The company sold its assets to buy back equity", "The company sold assets and bought back equity", "The company sold its assets and bought back its equity", "The company sold some assets to buy back equity"],
          feedback: fb("buy back = 되사다.", "The company sold its assets to buy back equity.", "assets 복수.", "buy back", "되사다"),
        },
        {
          id: `${U}-ex-e10`, type: "speak", mode: "respond", tags: ["speaking"],
          target: "Client: What does 'liability' mean on this form?", promptKo: "비전문가에게 쉬운 말로 설명하세요.",
          requirements: [
            { pattern: "\\b(basically|in other words|it means|put simply|simply put|in simple terms|that is)\\b", label: "쉬운 풀이" },
          ],
          feedback: fb("용어 풀이.", "Basically, it means legal responsibility: if something goes wrong, who has to pay.", "콜론으로 부연.", "legal responsibility", "법적 책임"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "noun-compound-stacking",
      level: "C2",
      title: "Noun compounds and noun stacking",
      titleKo: "명사 복합어와 명사 나열",
      concept:
        "전문 분야의 영어는 명사를 형용사처럼 앞에 붙인 복합어(blood pressure, risk assessment)를 매우 많이 씁니다. 여러 명사가 쌓이면(blood pressure measurement errors) 마지막 명사가 중심어이고, 앞의 명사들은 그것을 수식합니다. 정보 밀도가 높아 전문가끼리는 효율적이지만, 일반 독자에게는 해석이 어려우므로 of/for 구문이나 동사로 풀어 쓰는 능력도 필요합니다.",
      structure: {
        formulas: [
          "명사 + 명사: blood pressure, heart rate, risk assessment",
          "명사 + 명사 + 명사: fire safety training, staff training budget",
          "해석: 오른쪽(중심어)부터 → a budget for staff training",
          "앞 명사는 보통 단수: patient feedback (patients ✗), car accidents",
          "풀어 쓰기: patient waiting time reduction plan → a plan to reduce how long patients wait",
        ],
        parts: [
          { label: "head noun", ko: "마지막 명사 = 중심어" },
          { label: "modifier nouns", ko: "앞의 명사들 = 수식어 (보통 단수)" },
          { label: "unpacking", ko: "of / for / 동사로 풀어 쓰기" },
        ],
        wordOrder: "복수 표시는 마지막 명사에만 붙입니다: 'car accidents'(cars accidents ✗). 예외적으로 sports, clothes, arms처럼 원래 복수형인 명사나 sales department, systems analyst 같은 일부 관용 표현은 복수형 수식어를 씁니다.",
      },
      explanation: [
        {
          heading: "오른쪽에서 왼쪽으로 해석하기",
          body:
            "명사 복합어의 핵심 규칙은 '마지막 명사가 중심어'라는 것입니다. 'a heart rate monitor'는 '심박수를 측정하는 기계'이고, 'a monitor heart rate'는 성립하지 않습니다. 여러 명사가 쌓인 구는 오른쪽부터 거꾸로 읽으면 이해하기 쉽습니다. 'blood pressure measurement errors'는 errors(오류) → measurement(측정의) → blood pressure(혈압의) 순서로 '혈압 측정 오류'가 됩니다. 한국어도 '혈압 측정 오류'처럼 같은 순서로 명사를 쌓기 때문에 해석은 비교적 쉽지만, 영어로 쓸 때 앞 명사를 복수형이나 소유격으로 만드는 실수가 흔합니다. 'patients feedback'이나 'patient's feedback form' 대신 'patient feedback form'이라고 씁니다.",
        },
        {
          heading: "전문가 글과 일반 독자 글의 차이",
          body:
            "의학 논문, 법률 문서, 기술 보고서에서는 명사 나열이 짧고 정확한 표현으로 환영받습니다. 'risk assessment', 'quality control', 'data protection policy'는 하나의 개념으로 굳어진 용어입니다. 하지만 일반 독자를 위한 글에서 명사가 네다섯 개 쌓이면(outpatient appointment reminder system improvement project) 독자는 어떤 단어가 무엇을 꾸미는지 알기 어렵습니다. 이때는 전치사(of, for, about)나 동사를 사용해 관계를 드러내야 합니다: 'a project to improve the system that reminds patients about their appointments.' 길어지더라도 이해하기는 훨씬 쉽습니다.",
        },
        {
          heading: "모호성 주의",
          body:
            "명사 복합어는 관계를 명시하지 않기 때문에 모호해질 수 있습니다. 'a child safety seat'은 '아이를 위한 안전 좌석'이지만, 'a man-eating plant'와 'a plant-eating man'처럼 의미 관계를 문맥으로만 알 수 있는 경우가 많습니다. 'student loan advice'는 학생에게 주는 대출 조언인지, 학자금 대출에 관한 조언인지 애매합니다. C2 수준의 글쓰기에서는 전문 용어로 굳어진 복합어는 그대로 쓰되, 새로 만든 명사 나열이 모호하면 과감히 풀어 쓰는 판단력이 중요합니다.",
        },
      ],
      examples: [
        { en: "Your blood pressure is slightly high.", ko: "혈압이 약간 높습니다.", note: "명사 + 명사" },
        { en: "All staff must receive fire safety training.", ko: "모든 직원은 화재 안전 교육을 받아야 한다.", note: "명사 3개" },
        { en: "The study examined blood pressure measurement errors.", ko: "그 연구는 혈압 측정 오류를 조사했다.", note: "명사 4개" },
        { en: "The hospital is collecting patient feedback forms.", ko: "병원은 환자 의견서를 모으고 있다.", note: "앞 명사 단수" },
        { en: "a plan to reduce how long patients wait", ko: "환자 대기 시간을 줄이기 위한 계획", note: "풀어 쓰기" },
        { en: "We need a full risk assessment.", ko: "전면적인 위험 평가가 필요하다.", note: "굳어진 용어" },
      ],
      mistakes: [
        { wrong: "patients feedback forms", right: "patient feedback forms", why: "앞 명사는 단수." },
        { wrong: "a monitor of heart rate device", right: "a heart rate monitor", why: "중심어는 마지막." },
        { wrong: "the outpatient appointment reminder system improvement project (일반 독자용)", right: "a project to improve how we remind patients about appointments", why: "지나친 나열은 풀어 쓰기." },
      ],
      comparison: {
        title: "명사 나열 vs 풀어 쓰기",
        headers: ["명사 나열 (전문가용)", "풀어 쓰기 (일반 독자용)"],
        rows: [
          { a: "staff training budget", b: "the budget for training staff" },
          { a: "patient waiting time reduction", b: "reducing how long patients wait" },
          { a: "data protection policy", b: "our policy on protecting your data" },
          { a: "appointment cancellation notification", b: "telling us if you need to cancel" },
        ],
        summary: "굳어진 용어는 그대로, 새로 쌓은 3~4개 이상의 명사는 독자에 맞게 풀어 쓰세요.",
      },
    },
    {
      id: "latin-greek-roots",
      level: "C2",
      title: "Latin and Greek roots in specialist vocabulary",
      titleKo: "전문 어휘의 라틴어·그리스어 어근",
      concept:
        "의학, 법률, 과학 용어의 상당수는 라틴어와 그리스어 어근으로 만들어졌습니다. cardi-(심장), derm-(피부), neur-(신경), bio-(생명), chron-(시간) 같은 어근과 -itis(염증), -ectomy(절제), -ology(학문), -cide(죽이는 것) 같은 접미사, hypo-/hyper-(아래/위) 같은 접두사를 알면 처음 보는 전문 용어의 뜻을 상당히 정확하게 추론할 수 있습니다.",
      structure: {
        formulas: [
          "어근 + -itis = ~염: arthritis, tonsillitis, dermatitis",
          "어근 + -ectomy = ~절제: appendectomy, tonsillectomy",
          "어근 + -ology / -ologist = ~학 / ~학자: cardiology, neurologist",
          "어근 + -cide = ~을 죽이는 것: pesticide, insecticide, homicide",
          "hypo- (아래, 부족) ↔ hyper- (위, 과다): hypothermia / hyperthermia",
        ],
        parts: [
          { label: "prefix", ko: "앞: hypo-, hyper-, anti-, micro-" },
          { label: "root", ko: "중심 의미: cardi, derm, neur, chron, bio" },
          { label: "suffix", ko: "뒤: -itis, -ectomy, -ology, -cide" },
        ],
        wordOrder: "그리스어 계열 합성어는 연결 모음 -o-를 자주 씁니다: cardi + o + logy = cardiology, neur + o + surgeon = neurosurgeon. 모음 앞에서는 o가 빠집니다: cardi + itis → carditis.",
      },
      explanation: [
        {
          heading: "어근으로 뜻 추론하기",
          body:
            "'gastroenteritis'라는 긴 단어를 처음 보면 당황스럽지만, gastr(위) + enter(장) + itis(염증)로 나누면 '위장염'이라는 뜻을 쉽게 알 수 있습니다. 'hepatitis'(hepat = 간 → 간염), 'nephrology'(nephr = 신장 → 신장학)도 같은 방식입니다. 한국어 의학 용어가 한자 어근(심장, 피부, 염)으로 만들어지는 것과 비슷한 원리입니다. C2 학습자는 모든 전문 용어를 외우기보다, 자주 나오는 어근 30~50개를 익혀 추론 능력을 기르는 것이 효율적입니다. 다만 어근 분석은 추측일 뿐이므로 중요한 문서에서는 사전으로 확인해야 합니다.",
        },
        {
          heading: "일상 어휘와의 연결",
          body:
            "전문 어근은 일상 어휘에도 숨어 있습니다. chron-(시간)은 chronic(만성의), chronological(시간 순서의), synchronise(동시에 맞추다)에, bio-(생명)는 biography(전기), antibiotic(항생제)에, -cide는 suicide, genocide에 들어 있습니다. 이런 연결을 알면 어휘가 서로 묶여 기억에 오래 남습니다. 또 hypo-와 hyper-처럼 반대 의미를 가진 접두사는 hypothermia/hyperthermia, hypotension/hypertension처럼 짝으로 익히면 혼동을 줄일 수 있습니다.",
        },
        {
          heading: "주의할 점",
          body:
            "어근 분석이 항상 현재 의미와 일치하지는 않습니다. 'malaria'는 이탈리아어 mal aria(나쁜 공기)에서 왔지만 실제로는 모기가 옮기는 병입니다. 'hysteria'는 그리스어 hystera(자궁)에서 왔지만, 그 어원은 오래된 편견을 반영하므로 현대 의학에서는 이 용어를 거의 쓰지 않습니다. 또 같은 소리처럼 보이는 어근이 다른 뜻일 수 있습니다: 'pedi-'는 라틴어로 '발'(pedestrian)이고 그리스어로 '아이'(paediatrics)입니다. 어근은 강력한 추론 도구이지만, 문맥과 사전 확인을 함께 사용해야 정확합니다.",
        },
        {
          heading: "효과적인 학습 방법",
          body:
            "어근은 따로 외우기보다 단어군으로 묶어 익히는 것이 효과적입니다. 예를 들어 neur-(신경)를 배울 때 neurology, neurologist, neurosurgeon, neuron, neurotic을 함께 적어 두고, 각 단어의 강세 위치도 표시합니다. 새로운 전문 용어를 만나면 먼저 접두사, 어근, 접미사로 나누어 보고, 추측한 뜻을 적은 뒤 사전으로 확인하는 습관을 들이세요. 이렇게 하면 의학 기사, 법률 문서, 과학 보고서를 읽을 때 모르는 단어 때문에 멈추는 횟수가 크게 줄어듭니다. 또 일반 독자에게 설명할 때도 'cardio means heart, so cardiology is the study of the heart'처럼 어근을 활용하면 상대가 쉽게 이해하고 기억할 수 있습니다.",
        },
      ],
      examples: [
        { en: "Tonsillitis is inflammation of the tonsils.", ko: "편도염은 편도의 염증이다.", note: "-itis" },
        { en: "A cardiologist specialises in the heart.", ko: "심장 전문의는 심장을 전문으로 한다.", note: "cardi- + -ologist" },
        { en: "Pesticides kill insects that damage crops.", ko: "살충제는 작물을 해치는 곤충을 죽인다.", note: "-cide" },
        { en: "Hypothermia is a dangerously low body temperature.", ko: "저체온증은 위험할 정도로 낮은 체온이다.", note: "hypo-" },
        { en: "Biology is the study of living things.", ko: "생물학은 생명체를 연구하는 학문이다.", note: "bio- + -logy" },
        { en: "He had an appendectomy last year.", ko: "그는 작년에 맹장 수술을 받았다.", note: "-ectomy" },
      ],
      mistakes: [
        { wrong: "Tonsillitis is the removal of the tonsils.", right: "Tonsillectomy is the removal of the tonsils.", why: "-itis(염증) vs -ectomy(절제)." },
        { wrong: "Hyperthermia means very low body temperature.", right: "Hypothermia means very low body temperature.", why: "hypo- = 아래." },
        { wrong: "a cardiaologist", right: "a cardiologist", why: "cardi + o + logist." },
      ],
      comparison: {
        title: "헷갈리는 접두사·접미사 짝",
        headers: ["형태", "의미와 예"],
        rows: [
          { a: "hypo- / hyper-", b: "아래·부족 / 위·과다: hypotension / hypertension" },
          { a: "-itis / -ectomy", b: "염증 / 절제: appendicitis / appendectomy" },
          { a: "-ology / -ologist", b: "학문 / 전문가: neurology / neurologist" },
          { a: "pedi- (라틴) / paed- (그리스)", b: "발 / 아이: pedestrian / paediatrician" },
        ],
        summary: "어근은 추론의 출발점입니다. 중요한 문서에서는 반드시 사전으로 확인하세요.",
      },
    },
    {
      id: "acronyms-initialisms",
      level: "C2",
      title: "Acronyms and initialisms",
      titleKo: "두문자어와 이니셜 약어",
      concept:
        "약어 중에서 NATO, NASA, UNESCO처럼 한 단어로 읽는 것을 acronym(두문자어), BBC, MRI, CEO처럼 글자를 하나씩 읽는 것을 initialism이라고 합니다. 이 구별은 발음뿐 아니라 관사 선택에도 영향을 줍니다. 관사는 철자가 아니라 첫소리로 정하므로 an MRI, a UN agency, a NATO member가 됩니다. 글에서는 첫 등장 시 전체 명칭을 쓰고 괄호 안에 약어를 넣는 것이 원칙입니다.",
      structure: {
        formulas: [
          "acronym (단어처럼): NATO /ˈneɪtəʊ/, NASA, AIDS, PIN",
          "initialism (글자별): BBC, FBI, MRI, CEO, GDP",
          "관사 = 첫소리 기준: an MRI (/em/), an FBI agent (/ef/), a UN report (/juː/)",
          "복수 = -s (아포스트로피 ✗): CEOs, FAQs, PhDs",
          "첫 등장: the World Health Organization (WHO) → 이후 WHO",
        ],
        parts: [
          { label: "acronym", ko: "한 단어로 발음" },
          { label: "initialism", ko: "글자별로 발음" },
          { label: "stands for / is short for", ko: "~의 약자다" },
        ],
        wordOrder: "initialism 앞에는 보통 the를 붙입니다(the BBC, the FBI, the UN). acronym 조직명은 대개 관사 없이 씁니다(NATO, NASA, UNESCO). 다만 관용에 따라 예외가 있으니 실제 사용을 확인합니다.",
      },
      explanation: [
        {
          heading: "발음과 관사",
          body:
            "관사 a/an은 철자가 아니라 발음의 첫소리로 결정됩니다. MRI는 'em-ar-ai'로 읽어 모음 소리 /e/로 시작하므로 'an MRI'이고, UN은 'you-en'으로 읽어 자음 /j/로 시작하므로 'a UN agency'입니다. 같은 원리로 'an hour', 'a university'가 됩니다. 한국인 학습자는 철자의 첫 글자만 보고 'a MBA', 'an UN report'라고 쓰는 실수를 자주 합니다. 반면 NATO처럼 단어로 읽는 acronym은 그 단어의 첫소리를 따릅니다: 'a NATO country' (/n/). 약어를 읽을 때 머릿속으로 실제 발음을 떠올리는 습관을 들이면 관사 실수가 줄어듭니다.",
        },
        {
          heading: "글에서 약어 쓰기",
          body:
            "격식 있는 글과 전문 문서에서는 약어를 처음 쓸 때 전체 명칭을 먼저 쓰고 괄호에 약어를 넣습니다: 'The World Health Organization (WHO) published new guidelines.' 이후에는 약어만 씁니다. 독자가 모두 알 만한 약어(BBC, USA)는 예외로 둘 수 있지만, 분야 내부 약어(DNA = did not attend 같은 병원 용어)는 반드시 풀어야 합니다. 같은 약어가 분야마다 다른 뜻을 가질 수 있기 때문입니다. 또 한 문단에 약어가 너무 많으면 '약어 수프'(alphabet soup)가 되어 읽기 어려우므로, 일반 독자용 글에서는 꼭 필요한 약어만 쓰는 것이 좋습니다.",
        },
        {
          heading: "복수형과 소유격",
          body:
            "약어의 복수형은 아포스트로피 없이 -s를 붙입니다: 'several CEOs', 'two PhDs', 'FAQs'. 'CEO's'는 'CEO의'라는 소유격입니다. 한때 복수형에 아포스트로피를 쓰던 관습이 있었지만 현대 영어 스타일 가이드는 대부분 이를 권하지 않습니다. 말할 때 약어를 설명하는 정형 표현으로는 'GDP stands for gross domestic product', 'HbA1c is short for glycated haemoglobin', 'MRI, that's magnetic resonance imaging'이 있습니다. 듣기에서는 화자가 'that's', 'which stands for' 뒤에 풀이를 덧붙이는 신호를 잡는 것이 중요합니다.",
        },
      ],
      examples: [
        { en: "The doctor ordered an MRI scan.", ko: "의사가 MRI 검사를 지시했다.", note: "an + /em/" },
        { en: "She works for a UN agency.", ko: "그녀는 유엔 기구에서 일한다.", note: "a + /juː/" },
        { en: "NATO was founded in 1949.", ko: "나토는 1949년에 창설되었다.", note: "acronym" },
        { en: "GDP stands for gross domestic product.", ko: "GDP는 국내총생산의 약자다.", note: "stands for" },
        { en: "Several CEOs attended the summit.", ko: "여러 CEO가 정상 회의에 참석했다.", note: "복수 -s" },
        { en: "The World Health Organization (WHO) published new guidelines.", ko: "세계보건기구(WHO)가 새 지침을 발표했다.", note: "첫 등장" },
      ],
      mistakes: [
        { wrong: "He has a MBA.", right: "He has an MBA.", why: "M = /em/ 모음 소리." },
        { wrong: "She works for an UN agency.", right: "She works for a UN agency.", why: "U = /juː/ 자음 소리." },
        { wrong: "Several CEO's attended.", right: "Several CEOs attended.", why: "복수에 아포스트로피 ✗." },
      ],
      comparison: {
        title: "acronym vs initialism",
        headers: ["acronym (단어처럼)", "initialism (글자별)"],
        rows: [
          { a: "NATO /ˈneɪtəʊ/ → a NATO member", b: "BBC /ˌbiː biː ˈsiː/ → the BBC" },
          { a: "NASA → NASA scientists", b: "MRI → an MRI scan" },
          { a: "PIN → your PIN number", b: "FBI → an FBI agent" },
          { a: "UNESCO → a UNESCO site", b: "UN → a UN agency" },
        ],
        summary: "관사는 소리로 정하고, 글에서는 첫 등장 때 전체 명칭을 밝히세요.",
      },
    },
  ],
  pron: [
    {
      id: "technical-term-stress",
      level: "C2",
      title: "Stress in technical terms",
      titleKo: "전문 용어의 강세 (복합어, 접미사, 그리스·라틴계 어휘)",
      sounds: [
        { symbol: "ˈN + N", label: "명사 복합어: 첫 요소 강세 (BLOOD pressure)" },
        { symbol: "ˈ-ic", label: "-ic 바로 앞 음절 강세 (diagNOStic)" },
        { symbol: "ˈ-ion", label: "-ion 바로 앞 음절 강세 (inFECtion)" },
        { symbol: "ˈ-ity", label: "-ity 바로 앞 음절 강세 (liQUIDity)" },
        { symbol: "-ˈology", label: "-ology 의 o 강세 (cardiOLogy)" },
      ],
      mouth:
        "강세 음절은 모음을 길고 분명하게, 입을 충분히 벌려 발음합니다. 약한 음절의 모음은 대부분 슈와 /ə/로 약해집니다: diagnosis /ˌdaɪəɡˈnəʊsɪs/에서 첫 음절 dai는 약한 2차 강세, no가 주강세입니다. 긴 용어도 한 음절만 크게 말하고 나머지는 빠르고 가볍게 처리합니다.",
      voicing:
        "용어를 처음 소개할 때는 조금 천천히 말하고, 강세 음절에서 음높이를 올립니다. 풀이를 덧붙일 때(that's, which means)는 음높이를 낮추고 속도를 약간 빠르게 해 부가 정보임을 표시합니다: 'an MRI, | that's magnetic resonance imaging.'",
      koreanDifficulty:
        "한국어는 음절마다 비슷한 길이와 세기로 발음하기 때문에, 한국인 학습자는 긴 전문 용어를 모든 음절을 똑같이 말하는 경향이 있습니다(di-ag-no-sis). 그러면 원어민은 단어를 알아듣기 어렵습니다. 또 접미사가 붙으면 강세가 이동하는 규칙(PHOtograph → phoTOgraphy → photoGRAphic)을 모르면 아는 단어도 듣고 놓칩니다. 단어군을 묶어 강세 이동을 연습하세요.",
      stress:
        "명사 복합어는 첫 요소: BLOOD pressure, RISK assessment, HEART rate. -ic, -ion, -ity, -ical은 바로 앞 음절: diagNOStic, prescRIPtion, liQUIDity, CHEMical. -ology/-ologist는 o에: cardiOLogy, neurOLogist. 단어군의 강세 이동: DIAGnose → diagNOsis → diagNOStic; ECOnomy → ecoNOMic.",
      linking:
        "명사 복합어는 한 덩어리로 이어 말합니다: 'blood_pressure', 'heart_rate_monitor'. 약어는 글자 사이를 끊지 않고 이어 말하며 마지막 글자에 강세를 둡니다: 'M-R-I' → /ˌem ɑːr ˈaɪ/, 'B-B-C' → /ˌbiː biː ˈsiː/.",
      intonation:
        "용어 소개: 'This is called ↗ hyperTENsion ↘.' 풀이 덧붙이기: 'hypertension, | which means → high blood pressure ↘' (낮고 평평하게). 확인 질문: 'Does that make sense? ↗'",
      examples: [
        { word: "diagnosis", ipa: "/ˌdaɪəɡˈnəʊsɪs/", ko: "진단" },
        { word: "diagnostic", ipa: "/ˌdaɪəɡˈnɒstɪk/", ko: "진단의" },
        { word: "prognosis", ipa: "/prɒɡˈnəʊsɪs/", ko: "예후" },
        { word: "chronic", ipa: "/ˈkrɒnɪk/", ko: "만성의" },
        { word: "acute", ipa: "/əˈkjuːt/", ko: "급성의" },
        { word: "benign", ipa: "/bɪˈnaɪn/", ko: "양성의" },
        { word: "anaesthetic", ipa: "/ˌænəsˈθetɪk/", ko: "마취제" },
        { word: "cardiology", ipa: "/ˌkɑːdiˈɒlədʒi/", ko: "심장학" },
        { word: "liquidity", ipa: "/lɪˈkwɪdəti/", ko: "유동성" },
        { word: "plaintiff", ipa: "/ˈpleɪntɪf/", ko: "원고" },
        { word: "blood pressure", ipa: "/ˈblʌd ˌpreʃə/", ko: "혈압" },
      ],
    },
  ],
  vocab: [
    {
      id: "diagnosis", word: "diagnosis", ko: "진단", ipa: "/ˌdaɪəɡˈnəʊsɪs/", pos: "noun", level: "C2",
      examples: [
        { en: "The doctor made a diagnosis of pneumonia.", ko: "의사가 폐렴 진단을 내렸다." },
        { en: "An early diagnosis makes a huge difference.", ko: "조기 진단은 큰 차이를 만든다." },
      ],
      synonyms: ["identification", "assessment"], antonyms: ["misdiagnosis"], collocations: ["make a diagnosis", "an early diagnosis", "be diagnosed with"],
      mistake: "복수형 diagnoses /-siːz/. 동사는 diagnose.",
      usage: "증상을 보고 병명을 판정하는 것.",
    },
    {
      id: "symptom", word: "symptom", ko: "증상", ipa: "/ˈsɪmptəm/", pos: "noun", level: "C2",
      examples: [
        { en: "Common symptoms of flu include fever and aching muscles.", ko: "독감의 흔한 증상에는 열과 근육통이 있다." },
        { en: "Rising prices are a symptom of a deeper problem.", ko: "물가 상승은 더 깊은 문제의 징후다." },
      ],
      synonyms: ["sign", "indication"], antonyms: [], collocations: ["develop symptoms", "mild symptoms", "a symptom of"],
      mistake: "철자 symptom (p 포함). 비유적으로 '징후'.",
      usage: "병이 있음을 보여 주는 신체적·정신적 변화.",
    },
    {
      id: "chronic", word: "chronic", ko: "만성의, 고질적인", ipa: "/ˈkrɒnɪk/", pos: "adjective", level: "C2",
      examples: [
        { en: "Asthma is a chronic condition.", ko: "천식은 만성 질환이다." },
        { en: "The region suffers from a chronic shortage of housing.", ko: "그 지역은 고질적인 주택 부족을 겪고 있다." },
      ],
      synonyms: ["long-term", "persistent"], antonyms: ["acute"], collocations: ["chronic pain", "a chronic condition", "chronic shortage"],
      mistake: "구어에서 '아주 나쁜'의 뜻으로도 쓰이지만 격식체에서는 피함.",
      usage: "오래 지속되거나 반복되는.",
    },
    {
      id: "acute", word: "acute", ko: "급성의, 심각한, 예리한", ipa: "/əˈkjuːt/", pos: "adjective", level: "C2",
      examples: [
        { en: "He was taken to A&E with acute abdominal pain.", ko: "그는 급성 복통으로 응급실에 실려 갔다." },
        { en: "Dogs have an acute sense of smell.", ko: "개는 후각이 예민하다." },
      ],
      synonyms: ["sudden", "severe", "sharp"], antonyms: ["chronic", "mild"], collocations: ["acute pain", "an acute shortage", "acute awareness"],
      mistake: "cute와 무관. 수학에서는 예각(acute angle).",
      usage: "갑자기 시작되어 심한; 감각이 예리한.",
    },
    {
      id: "prognosis", word: "prognosis", ko: "예후, 전망", ipa: "/prɒɡˈnəʊsɪs/", pos: "noun", level: "C2",
      examples: [
        { en: "Because it was found early, the prognosis is good.", ko: "일찍 발견되어 예후가 좋다." },
        { en: "The economic prognosis for next year is uncertain.", ko: "내년 경제 전망은 불확실하다." },
      ],
      synonyms: ["outlook", "forecast"], antonyms: [], collocations: ["a good/poor prognosis", "the long-term prognosis"],
      mistake: "diagnosis(현재 병명)와 구별: prognosis는 앞으로의 경과.",
      usage: "병이나 상황이 앞으로 어떻게 될지에 대한 예측.",
    },
    {
      id: "benign", word: "benign", ko: "양성의; 온화한", ipa: "/bɪˈnaɪn/", pos: "adjective", level: "C2",
      examples: [
        { en: "Fortunately, the tumour was benign.", ko: "다행히 종양은 양성이었다." },
        { en: "The region has a benign climate.", ko: "그 지역은 기후가 온화하다." },
      ],
      synonyms: ["harmless", "non-cancerous", "mild"], antonyms: ["malignant"], collocations: ["a benign tumour", "benign neglect"],
      mistake: "g는 묵음: /bɪˈnaɪn/.",
      usage: "(의학) 암이 아닌; (일반) 해롭지 않은, 온화한.",
    },
    {
      id: "plaintiff", word: "plaintiff", ko: "원고", ipa: "/ˈpleɪntɪf/", pos: "noun", level: "C2",
      examples: [
        { en: "The plaintiff sued the company for damages.", ko: "원고는 회사를 상대로 손해 배상 소송을 냈다." },
        { en: "The court ruled in favour of the plaintiff.", ko: "법원은 원고의 손을 들어 주었다." },
      ],
      synonyms: ["claimant", "complainant"], antonyms: ["defendant"], collocations: ["rule in favour of the plaintiff"],
      mistake: "영국 민사 절차에서는 현재 claimant를 주로 씀.",
      usage: "민사 소송을 제기한 사람.",
    },
    {
      id: "defendant", word: "defendant", ko: "피고", ipa: "/dɪˈfendənt/", pos: "noun", level: "C2",
      examples: [
        { en: "The defendant denied all the charges.", ko: "피고는 모든 혐의를 부인했다." },
        { en: "The defendant was found not guilty.", ko: "피고는 무죄 판결을 받았다." },
      ],
      synonyms: ["the accused", "respondent"], antonyms: ["plaintiff", "claimant", "prosecution"], collocations: ["the defendant pleaded guilty", "deny the charges"],
      mistake: "철자 -ant (defendent ✗).",
      usage: "소송을 당하거나 기소된 사람.",
    },
    {
      id: "verdict", word: "verdict", ko: "평결, 판정", ipa: "/ˈvɜːdɪkt/", pos: "noun", level: "C2",
      examples: [
        { en: "The jury reached a verdict of not guilty.", ko: "배심원단은 무죄 평결에 이르렀다." },
        { en: "What's your verdict on the new restaurant?", ko: "새 식당에 대한 네 평가는 어때?" },
      ],
      synonyms: ["judgement", "decision", "ruling"], antonyms: [], collocations: ["reach a verdict", "return a verdict", "a guilty verdict"],
      mistake: "sentence(형량)와 구별: verdict는 유무죄 판단.",
      usage: "배심원의 유무죄 결정; 비유적으로 의견, 판단.",
    },
    {
      id: "asset", word: "asset", ko: "자산; 귀중한 존재", ipa: "/ˈæset/", pos: "noun", level: "C2",
      examples: [
        { en: "Experienced staff are the company's greatest asset.", ko: "경험 많은 직원이 회사의 가장 큰 자산이다." },
        { en: "The company sold assets to pay its debts.", ko: "회사는 빚을 갚기 위해 자산을 팔았다." },
      ],
      synonyms: ["resource", "property", "strength"], antonyms: ["liability", "drawback"], collocations: ["a valuable asset", "fixed assets", "asset management"],
      mistake: "회계에서는 주로 복수형 assets.",
      usage: "가치 있는 재산이나 사람, 능력.",
    },
    {
      id: "equity", word: "equity", ko: "자기 자본, 지분; 공정성", ipa: "/ˈekwəti/", pos: "noun", level: "C2",
      examples: [
        { en: "The founders gave up 20% of their equity.", ko: "창업자들은 지분의 20%를 내주었다." },
        { en: "The policy aims to improve equity in healthcare.", ko: "그 정책은 의료의 공정성 향상을 목표로 한다." },
      ],
      synonyms: ["shares", "stake", "fairness"], antonyms: ["debt", "inequity"], collocations: ["equity stake", "private equity", "home equity"],
      mistake: "equality(평등)와 구별: equity는 형평, 공정.",
      usage: "(금융) 회사·자산에 대한 소유 지분; (일반) 공정성.",
    },
    {
      id: "liquidity", word: "liquidity", ko: "유동성", ipa: "/lɪˈkwɪdəti/", pos: "noun", level: "C2",
      examples: [
        { en: "The bank faced a liquidity crisis.", ko: "그 은행은 유동성 위기에 직면했다." },
        { en: "Cash gives a business liquidity.", ko: "현금은 기업에 유동성을 준다." },
      ],
      synonyms: ["cash flow", "solvency"], antonyms: ["illiquidity"], collocations: ["a liquidity crisis", "high liquidity", "liquid assets"],
      mistake: "강세 liQUIDity.",
      usage: "자산을 쉽고 빠르게 현금으로 바꿀 수 있는 정도.",
    },
  ],
};
