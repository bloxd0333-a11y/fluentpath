import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u11";

const REPORT =
  "South Korea and the 1997 Asian financial crisis\nThe crisis began in July 1997 with the collapse of the Thai baht and spread rapidly across East Asia. In South Korea, the combination of heavy short-term foreign borrowing, high levels of corporate debt and a sharp fall in the value of the won led to a severe shortage of foreign currency reserves. By December 1997, the government had been forced to accept a rescue package of about 57 billion US dollars led by the International Monetary Fund (IMF).\nThe conditions attached to the package included higher interest rates, cuts in public spending and the restructuring of banks and large companies. The consequences for ordinary people were severe. Several major conglomerates went bankrupt, the economy shrank sharply in 1998, and the unemployment rate rose to around 7 per cent.\nOne of the most widely reported responses was a nationwide gold-collecting campaign in early 1998, in which around 3.5 million people donated jewellery and other gold items, amounting to roughly 227 tonnes. Although the campaign made only a modest contribution to the country's reserves, it became a powerful symbol of national solidarity.\nThe recovery was faster than many observers had expected. Growth returned in 1999, and in August 2001 South Korea completed the repayment of its IMF loans, nearly three years ahead of schedule. Nevertheless, the crisis left a lasting legacy, including greater job insecurity and a widespread reluctance among households to rely on the state for economic security.";

export const c1u11: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Abstract nouns", titleKo: "추상 명사",
      objective: "격식 글에서 자주 쓰는 추상 명사(emergence, reliance, reluctance, scarcity, prevalence, deterioration)와 그 동사·형용사 형태를 익힙니다.",
      vocabIds: ["emergence", "reliance", "reluctance", "scarcity", "prevalence", "deterioration"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:emergence"], prompt: "The ___ of online shopping has changed city centres.",
          options: [
            { text: "emergence", why: "정답. emerge → emergence (출현)." },
            { text: "emergency", why: "emergency는 '비상사태'입니다. emerge(나타나다)의 명사 '등장'은 emergence입니다." },
            { text: "emerging", why: "명사 자리에 the + -ing보다 emergence가 자연스럽습니다." },
          ],
          answer: 0,
          feedback: fb("emerge → emergence.", "The emergence of online shopping has changed city centres.", "emergency와 혼동 주의.", "the emergence of new technologies", "신기술의 출현"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:reliance"], sentence: "The country's heavy ___ on imported oil makes it vulnerable.",
          answers: ["reliance", "dependence"], traps: { rely: "명사 reliance가 필요합니다.", reliable: "형용사입니다." },
          feedback: fb("rely on → reliance on.", "The country's heavy reliance on imported oil …", "전치사 on 유지.", "over-reliance", "과도한 의존"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:reluctance"], prompt: "Choose the nominalised form: 'Banks were reluctant to lend.' → 'Banks' ___ to lend …'",
          options: [
            { text: "reluctance", why: "정답. reluctant → reluctance." },
            { text: "reluctantly", why: "reluctantly는 '마지못해'라는 부사입니다. Banks' 뒤에는 명사 reluctance가 옵니다." },
            { text: "reluct", why: "존재하지 않는 동사입니다." },
          ],
          answer: 0,
          feedback: fb("reluctant to do → reluctance to do.", "Banks' reluctance to lend …", "to부정사 유지.", "a reluctance to change", "변화에 대한 거부감"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:scarcity"], sentence: "The scarceness of water in the region has led to conflict.",
          answers: ["The scarcity of water in the region has led to conflict", "The shortage of water in the region has led to conflict"],
          feedback: fb("scarce → scarcity (scarceness는 거의 쓰지 않음).", "The scarcity of water has led to conflict.", "격식 명사형.", "water scarcity", "물 부족"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:prevalence"], sentence: "The ___ of obesity among children has risen sharply.",
          answers: ["prevalence", "rate"], traps: { prevalent: "형용사입니다.", prevention: "prevention은 '예방'입니다." },
          feedback: fb("prevalent → prevalence (유병률, 만연).", "The prevalence of obesity among children has risen.", "의학·사회 통계에 자주 쓰임.", "high prevalence", "높은 유병률"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:deterioration"], ko: "관계 악화가 무역 감소로 이어졌다.",
          words: ["The", "deterioration", "in", "relations", "led", "to", "a", "decline", "in", "trade"], answers: ["The deterioration in relations led to a decline in trade"],
          feedback: fb("deteriorate → deterioration in/of.", "The deterioration in relations led to a decline in trade.", "명사 + led to + 명사.", "a sharp deterioration", "급격한 악화"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:scarcity", "vocab:reliance"], source: "자원 부족과 수입 의존이 경제를 약화시켰다.",
          answers: ["The scarcity of resources and reliance on imports weakened the economy", "Resource scarcity and reliance on imports weakened the economy", "The scarcity of resources and the reliance on imports weakened the economy", "A scarcity of resources and reliance on imports weakened the economy", "The scarcity of resources and dependence on imports weakened the economy"],
          feedback: fb("명사구 두 개를 주어로.", "The scarcity of resources and reliance on imports weakened the economy.", "명사화로 간결하게.", "reliance on imports", "수입 의존"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Nominalisation", titleKo: "명사화",
      objective: "동사와 형용사를 명사로 바꾸어(decide → decision, important → importance) 절을 명사구로 압축하고, 격식 있고 정보 밀도가 높은 문장을 만듭니다.",
      grammarTopicId: "nominalisation",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:nominalisation"], prompt: "Choose the nominalised version: 'Prices increased rapidly, which worried investors.'",
          options: [
            { text: "The rapid increase in prices worried investors.", why: "정답. 동사 → 명사, 부사 → 형용사." },
            { text: "Prices increasing rapidly worried investors a lot.", why: "명사화가 불완전하고 비격식입니다." },
            { text: "Investors were worried because prices increased.", why: "동사 increased와 because절이 그대로 남았습니다. 명사화는 The rapid increase in prices처럼 동사를 명사로 바꿉니다." },
          ],
          answer: 0,
          feedback: fb("increase(v) rapidly → the rapid increase(n) in.", "The rapid increase in prices worried investors.", "부사 → 형용사로 함께 변환.", "a sharp rise in", "~의 급증"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:nominalisation"], sentence: "The government's ___ to raise taxes was unpopular. (decide)",
          answers: ["decision"], traps: { decided: "소유격 뒤에는 명사형이 필요합니다.", deciding: "명사 decision이 필요합니다." },
          feedback: fb("decide → decision (소유격 + 명사 + to).", "The government's decision to raise taxes was unpopular.", "명사 + to부정사.", "a decision to", "~하기로 한 결정"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:nominalisation"], sentence: "The fail of the bank caused panic.",
          answers: ["The failure of the bank caused panic", "The collapse of the bank caused panic"],
          feedback: fb("fail → failure.", "The failure of the bank caused panic.", "명사형 확인.", "bank failure", "은행 파산"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:nominalisation"], instruction: "Nominalise: begin with 'The introduction of'.", source: "When the new tax was introduced, sales fell.",
          answers: ["The introduction of the new tax led to a fall in sales", "The introduction of the new tax caused a fall in sales", "The introduction of the new tax resulted in a fall in sales", "The introduction of the new tax led to falling sales"],
          feedback: fb("절 → 명사구 + led to.", "The introduction of the new tax led to a fall in sales.", "시간절 → 원인 명사구.", "result in", "~을 낳다"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:nominalisation"], prompt: "Which is the correct noun form of 'analyse'?",
          options: [
            { text: "analysis", why: "정답. 복수 analyses." },
            { text: "analysation", why: "존재하지 않는 단어입니다." },
            { text: "analyst", why: "analyst는 분석하는 '사람'입니다. '분석'이라는 명사는 analysis입니다." },
          ],
          answer: 0,
          feedback: fb("analyse → analysis.", "A detailed analysis of the data …", "불규칙 명사형 주의.", "carry out an analysis", "분석을 수행하다"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:nominalisation"], ko: "실업률 증가는 소비 감소의 원인이 되었다.",
          words: ["The", "rise", "in", "unemployment", "contributed", "to", "a", "fall", "in", "spending"], answers: ["The rise in unemployment contributed to a fall in spending"],
          feedback: fb("명사 + in + 명사.", "The rise in unemployment contributed to a fall in spending.", "contribute to = ~의 원인이 되다.", "a fall in demand", "수요 감소"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:nominalisation"], source: "정부가 금리를 인하하기로 결정한 것은 시장을 놀라게 했다.",
          answers: ["The government's decision to cut interest rates surprised the markets", "The government's decision to lower interest rates surprised the markets", "The government's decision to reduce interest rates surprised the market", "The government's decision to cut interest rates surprised the market", "The government's decision to lower interest rates came as a surprise to the markets"],
          feedback: fb("주어를 명사구로.", "The government's decision to cut interest rates surprised the markets.", "절 → 명사구.", "cut interest rates", "금리를 인하하다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: noun/verb stress shift", titleKo: "발음: 명사·동사 강세 이동",
      objective: "철자가 같은 2음절 단어에서 명사는 첫 음절, 동사는 두 번째 음절에 강세가 오는 패턴(an INcrease / to inCREASE)을 익혀 데이터 발표에서 정확히 사용합니다.",
      pronunciationId: "noun-verb-stress-shift",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:noun-verb-stress-shift"], prompt: "'There was a sharp increase in sales.' How is 'increase' stressed here?",
          options: [
            { text: "INcrease (noun: first syllable)", why: "정답." },
            { text: "inCREASE (verb stress)", why: "inCREASE는 동사일 때의 강세입니다. a sharp 뒤의 명사는 앞을 강하게 INcrease로 읽습니다." },
            { text: "Both syllables equally", why: "강세는 한 음절입니다." },
          ],
          answer: 0,
          feedback: fb("명사 INcrease, 동사 inCREASE.", "a SHARP INcrease in SALES", "명사 앞 → 앞 강세 (Noun = 앞, Verb = 뒤).", "Prices will inCREASE.", "가격이 오를 것이다."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:noun-verb-stress-shift", "speaking"],
          target: "We expect exports to increase, despite the decrease last year.",
          feedback: fb("동사 inCREASE, 명사 DEcrease.", "we exPECT EXports to inCREASE | desPITE the DEcrease last YEAR", "exports(명사)도 앞 강세.", "to exPORT / EXports", "수출하다 / 수출품"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:noun-verb-stress-shift", "listening"],
          audio: "The company set a new record. It will record the results tomorrow.",
          options: ["REcord (noun), then reCORD (verb)", "reCORD both times", "REcord both times"], answers: ["REcord (noun), then reCORD (verb)"],
          feedback: fb("record: 명사 /ˈrekɔːd/, 동사 /rɪˈkɔːd/.", "a new REcord | will reCORD", "모음 소리도 달라짐.", "a world record", "세계 기록"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:noun-verb-stress-shift"], prompt: "Which pair follows the noun-verb stress pattern?",
          options: [
            { text: "PROgress (n) / proGRESS (v)", why: "정답." },
            { text: "deVELop (n) / DEvelop (v)", why: "develop은 명사형이 development이고 강세가 바뀌지 않습니다." },
            { text: "HAPpen (n) / hapPEN (v)", why: "happen은 동사만 있습니다." },
          ],
          answer: 0,
          feedback: fb("progress: 명사 앞 강세, 동사 뒤 강세.", "We've made PROgress. / Talks will proGRESS.", "다른 예: OBject/obJECT, CONduct/conDUCT.", "PERmit / perMIT", "허가증 / 허가하다"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:noun-verb-stress-shift", "speaking"],
          target: "Imports rose sharply, but we hope to reduce our imports next year.",
          feedback: fb("명사 IMports (두 번 모두 명사).", "IMports ROSE SHARPly | but we HOPE to reDUCE our IMports", "reduce는 원래 뒤 강세 동사.", "to imPORT goods", "물건을 수입하다"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:noun-verb-stress-shift", "listening"],
          audio: "Protesters plan to protest against the decrease in funding.",
          answers: ["Protesters plan to protest against the decrease in funding.", "Protesters plan to protest against the decrease in funding"],
          feedback: fb("동사 proTEST, 명사 DEcrease.", "proTESters PLAN to proTEST against the DEcrease in FUNDing", "protesters는 동사 강세 유지.", "a PROtest", "시위"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Present data formally", titleKo: "말하기: 데이터를 격식 있게 발표하기",
      objective: "경제 데이터를 명사화와 명사·동사 강세를 활용해 격식 있게 발표합니다 (There was a sharp increase in …, The decline in … can be attributed to …).",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "pron:noun-verb-stress-shift"],
          target: "There was a significant increase in exports in the first quarter.",
          feedback: fb("명사 INcrease, EXports.", "there was a sigNIFicant INcrease in EXports | in the FIRST QUARter", "quarter = 분기.", "the first quarter (Q1)", "1분기"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:nominalisation"],
          target: "Chair: What happened to consumer spending last year?", promptKo: "명사화 표현으로 답하세요 (There was a … decline/fall/rise in … / … saw a … in …).",
          requirements: [
            { pattern: "\\b(a|an) (\\w+ )?(rise|increase|fall|decline|drop|decrease|growth|reduction)\\b", label: "명사화 추세 표현" },
          ],
          feedback: fb("There was a + 형용사 + 명사 + in.", "There was a gradual decline in consumer spending, especially in the second half of the year.", "gradual, sharp, slight 등 형용사.", "a slight fall", "약간의 하락"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:of-noun-phrases"],
          target: "Chair: Why did that happen?", promptKo: "원인을 명사구로 말하세요 (This can be attributed to … / This was due to … / The main cause was …).",
          requirements: [
            { pattern: "\\b(attributed to|due to|caused by|the result of|a result of|because of|owing to)\\b", label: "원인 표현" },
          ],
          feedback: fb("원인을 명사구로.", "This can be attributed to the rise in interest rates and the uncertainty about jobs.", "attributed to + 명사구.", "owing to", "~ 때문에 (격식)"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:inflation"],
          target: "Chair: What's the outlook for inflation?", promptKo: "inflation과 예측 표현(is expected to / is likely to / is forecast to)으로 답하세요.",
          requirements: [
            { pattern: "\\binflation\\b", label: "inflation" },
            { pattern: "\\b(is|are) (expected|likely|forecast|predicted|projected) to\\b", label: "예측 표현" },
          ],
          feedback: fb("주어 + is expected to + 동사.", "Inflation is expected to fall slightly over the next six months.", "격식 예측.", "the outlook for", "~의 전망"),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:when-not-to-nominalise"],
          target: "Chair: Can you sum that up in one simple sentence for the staff newsletter?", promptKo: "직원 소식지용으로 명사화를 줄이고 쉬운 동사 중심 문장으로 요약하세요 (We spent less because … / Prices rose, so …).",
          requirements: [
            { pattern: "\\b(we|people|customers|prices|sales|costs)\\b \\b(spent|rose|fell|went|bought|increased|decreased|dropped|grew)\\b", label: "주어 + 동사 중심" },
          ],
          feedback: fb("독자에 맞게 명사화 해제.", "People spent less last year because interest rates went up.", "쉬운 독자 = 동사 중심.", "in plain English", "쉬운 영어로"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Economics", titleKo: "경제 어휘",
      objective: "경제 뉴스와 보고서의 핵심 어휘(inflation, recession, deficit, fiscal, subsidy, tariff)를 익힙니다.",
      vocabIds: ["inflation", "recession", "deficit", "fiscal", "subsidy", "tariff"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:recession"], prompt: "A period when the economy shrinks, usually for at least two quarters in a row, is a ___.",
          options: [
            { text: "recession", why: "정답. 흔히 쓰는 기준: 두 분기 연속 마이너스 성장." },
            { text: "boom", why: "boom은 경제가 크게 성장하는 '호황'이라 반대입니다. 줄어드는 시기는 recession입니다." },
            { text: "surplus", why: "surplus는 '흑자, 남는 것'입니다. 경제가 줄어드는 시기는 recession입니다." },
          ],
          answer: 0,
          feedback: fb("recession = 경기 침체.", "The country fell into recession.", "two consecutive quarters of negative growth는 흔한 기준.", "go into recession", "경기 침체에 빠지다"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:inflation"], sentence: "Rising energy prices pushed ___ to its highest level in decades.",
          answers: ["inflation"], traps: { inflate: "명사 inflation이 필요합니다.", inflated: "형용사·분사입니다." },
          feedback: fb("inflation = 물가 상승률.", "Rising energy prices pushed inflation to its highest level in decades.", "inflation rate.", "high inflation", "높은 인플레이션"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:deficit"], prompt: "When a government spends more than it receives in taxes, it has a budget ___.",
          options: [
            { text: "deficit", why: "정답. 적자." },
            { text: "surplus", why: "surplus는 번 돈이 더 많은 '흑자'라 반대입니다. 쓴 돈이 더 많으면 deficit입니다." },
            { text: "profit", why: "profit은 기업이 남긴 '이익'입니다. 정부가 더 많이 써서 생기는 적자는 deficit입니다." },
          ],
          answer: 0,
          feedback: fb("budget deficit = 재정 적자.", "The government has a budget deficit.", "반대 surplus.", "a trade deficit", "무역 적자"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:fiscal"], sentence: "Fiscal policy is about how a central bank controls interest rates.",
          answers: ["Monetary policy is about how a central bank controls interest rates", "Fiscal policy is about how a government uses taxation and spending"],
          feedback: fb("fiscal = 재정(세금·지출), monetary = 통화(금리·통화량).", "Monetary policy is about how a central bank controls interest rates.", "두 용어 구별.", "fiscal year", "회계 연도"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:tariff"], sentence: "The country imposed a 25% ___ on imported steel.",
          answers: ["tariff", "duty", "tax"], traps: { tarif: "철자: tariff (f 두 개).", tarrif: "철자: tariff." },
          feedback: fb("impose a tariff on = ~에 관세를 부과하다.", "The country imposed a 25% tariff on imported steel.", "철자 tariff.", "trade tariffs", "무역 관세"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:subsidy"], ko: "정부는 농부들에게 보조금을 지급한다.",
          words: ["The", "government", "provides", "subsidies", "to", "farmers"], answers: ["The government provides subsidies to farmers"],
          feedback: fb("subsidy (복수 subsidies).", "The government provides subsidies to farmers.", "동사 subsidise.", "heavily subsidised", "많은 보조금을 받는"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:recession", "vocab:inflation"], source: "경기 침체와 높은 인플레이션이 동시에 일어나는 것은 드물다.",
          answers: ["It is rare for a recession and high inflation to happen at the same time", "It is unusual for a recession and high inflation to occur at the same time", "A recession and high inflation rarely happen at the same time", "It is rare for recession and high inflation to occur at the same time", "It's rare for a recession and high inflation to happen at the same time"],
          feedback: fb("It is rare for A to …", "It is rare for a recession and high inflation to happen at the same time.", "이 현상을 stagflation이라 부름.", "stagflation", "스태그플레이션"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Noun phrases with of", titleKo: "of를 이용한 명사구",
      objective: "명사화 뒤에 오는 전치사(the increase in, the reduction of/in, the cause of, the demand for, the effect on)를 정확히 고르고, 긴 명사구를 문법적으로 구성합니다.",
      grammarTopicId: "of-noun-phrases",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:of-noun-phrases"], prompt: "There has been a sharp rise ___ house prices.",
          options: [
            { text: "in", why: "정답. a rise/increase/fall in + 대상." },
            { text: "of", why: "a rise of 5%처럼 수치에는 of." },
            { text: "on", why: "rise와 어울리지 않습니다." },
          ],
          answer: 0,
          feedback: fb("rise in + 대상 / rise of + 수치.", "a sharp rise in house prices / a rise of 10%", "가장 흔한 혼동.", "an increase of 5% in sales", "매출 5% 증가"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:of-noun-phrases"], sentence: "There is a growing demand ___ electric cars.",
          answers: ["for"], traps: { of: "demand for가 고정 연어입니다.", on: "demand on은 '부담'이라는 다른 뜻입니다." },
          feedback: fb("demand for + 물건.", "There is a growing demand for electric cars.", "need for, desire for도 for.", "demand for housing", "주택 수요"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:of-noun-phrases"], sentence: "The effect of the tax in small businesses was severe.",
          answers: ["The effect of the tax on small businesses was severe", "The impact of the tax on small businesses was severe"],
          feedback: fb("effect of A on B.", "The effect of the tax on small businesses was severe.", "impact on도 같은 구조.", "have an effect on", "~에 영향을 미치다"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:of-noun-phrases"], instruction: "Nominalise using 'the cause of' as subject.", source: "Why did the company fail? Because it borrowed too much.",
          answers: ["The cause of the company's failure was excessive borrowing", "The cause of the company's failure was that it borrowed too much", "The cause of the failure of the company was excessive borrowing"],
          feedback: fb("the cause of + 명사.", "The cause of the company's failure was excessive borrowing.", "이중 명사화.", "excessive borrowing", "과도한 차입"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:of-noun-phrases"], prompt: "Which noun phrase is correct?",
          options: [
            { text: "the government's response to the crisis", why: "정답. response to." },
            { text: "the government's response of the crisis", why: "response to가 맞습니다." },
            { text: "the government's response for the crisis", why: "'위기에 대한 대응'에서 response는 for가 아니라 to와 함께 씁니다: response to." },
          ],
          answer: 0,
          feedback: fb("response/reaction/solution to.", "the government's response to the crisis", "to + 대상.", "a solution to the problem", "문제의 해결책"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:of-noun-phrases"], ko: "외화 보유고의 심각한 부족이 위기로 이어졌다.",
          words: ["A", "severe", "shortage", "of", "foreign", "currency", "reserves", "led", "to", "a", "crisis"], answers: ["A severe shortage of foreign currency reserves led to a crisis"],
          feedback: fb("shortage of + 명사.", "A severe shortage of foreign currency reserves led to a crisis.", "명사구가 길어도 핵심은 shortage.", "a shortage of staff", "인력 부족"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:of-noun-phrases"], source: "금리 인상이 소비자 지출에 미친 영향은 예상보다 컸다.",
          answers: ["The effect of the rise in interest rates on consumer spending was greater than expected", "The impact of the rise in interest rates on consumer spending was greater than expected", "The effect of higher interest rates on consumer spending was greater than expected", "The impact of higher interest rates on consumer spending was bigger than expected", "The effect of the interest rate rise on consumer spending was greater than expected"],
          feedback: fb("effect of A on B + 비교.", "The effect of the rise in interest rates on consumer spending was greater than expected.", "긴 명사구 주어 + 단수 동사.", "than expected", "예상보다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an economic report", titleKo: "읽기: 경제 보고서",
      objective: "1997년 아시아 외환위기와 한국의 회복을 다룬 보고서를 읽고, 명사화된 문장 속 인과 관계와 수치를 정확히 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: REPORT, question: "Where did the crisis begin?",
          options: [
            { text: "In Thailand, with the collapse of the baht", why: "정답." },
            { text: "In South Korea", why: "한국으로 확산되었습니다." },
            { text: "In the United States", why: "달러가 나오지만 미국에서 시작된 것은 아닙니다. began … with the collapse of the Thai baht입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "The crisis began in July 1997 with the collapse of the Thai baht", "collapse = 폭락.", "spread rapidly", "빠르게 확산되다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:nominalisation"], passage: REPORT, question: "According to the report, what led to the shortage of foreign currency reserves?",
          options: [
            { text: "Short-term foreign borrowing, corporate debt and the falling won", why: "정답. 명사구 세 개가 원인." },
            { text: "The gold-collecting campaign", why: "위기 이후의 대응입니다." },
            { text: "Higher interest rates", why: "구제금융의 조건입니다." },
          ],
          answer: 0,
          feedback: fb("긴 명사구 주어 + led to.", "the combination of heavy short-term foreign borrowing, high levels of corporate debt and a sharp fall in the value of the won led to …", "the combination of로 묶음.", "the combination of", "~의 결합"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:fiscal"], passage: REPORT, question: "Which of these was a condition of the IMF package?",
          options: [
            { text: "Cuts in public spending", why: "정답. 긴축 재정." },
            { text: "Lower interest rates", why: "금리는 내린 것이 아니라 올렸습니다(higher interest rates)." },
            { text: "A national gold campaign", why: "자발적 시민 운동입니다." },
          ],
          answer: 0,
          feedback: fb("conditions attached to = 부가 조건.", "higher interest rates, cuts in public spending and the restructuring of banks", "명사화된 조건 목록.", "austerity", "긴축"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: REPORT, question: "What does the writer say about the gold-collecting campaign?",
          options: [
            { text: "Its financial effect was modest, but it became a strong symbol of solidarity.", why: "정답." },
            { text: "It solved the crisis on its own.", why: "기여는 크지 않았다고 했습니다." },
            { text: "Very few people took part.", why: "약 350만 명이 참여했습니다." },
          ],
          answer: 0,
          feedback: fb("Although 양보 구조 해석.", "Although the campaign made only a modest contribution …, it became a powerful symbol of national solidarity.", "modest contribution = 크지 않은 기여.", "a symbol of", "~의 상징"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: REPORT, question: "When did South Korea finish repaying the IMF?",
          options: [
            { text: "August 2001, nearly three years early", why: "정답." },
            { text: "December 1997", why: "구제금융을 받은 시점입니다." },
            { text: "1999", why: "성장이 회복된 해입니다." },
          ],
          answer: 0,
          feedback: fb("ahead of schedule = 예정보다 일찍.", "in August 2001 South Korea completed the repayment of its IMF loans, nearly three years ahead of schedule", "the repayment of = 명사화.", "ahead of schedule", "예정보다 앞서"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:reluctance"], passage: REPORT, question: "What lasting effect does the report mention?",
          options: [
            { text: "Greater job insecurity and reluctance to rely on the state", why: "정답." },
            { text: "A permanent ban on foreign borrowing", why: "외국에서 돈을 빌리는 것을 금지했다는 말은 없습니다. lasting legacy, including 뒤가 답입니다." },
            { text: "The end of all large companies", why: "여러 대기업이 파산했을 뿐 모두 사라진 것은 아닙니다. lasting legacy, including 뒤가 답입니다." },
          ],
          answer: 0,
          feedback: fb("legacy = 남긴 영향.", "greater job insecurity and a widespread reluctance among households to rely on the state", "명사화 두 개.", "a lasting legacy", "지속적인 유산"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a business news brief", titleKo: "듣기: 경제 뉴스 브리핑",
      objective: "연습용 가상 경제 뉴스 브리핑을 듣고 명사화된 표현과 명사·동사 강세를 통해 수치와 추세를 정확히 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:inflation"],
          audio: "(practice scenario) Newsreader: Inflation fell to two point four per cent last month, its lowest level in three years.",
          options: ["Inflation went down to 2.4%.", "Inflation rose to 2.4%.", "Inflation was 3%."], answers: ["Inflation went down to 2.4%."],
          feedback: fb("fall to + 수치.", "Inflation fell to two point four per cent", "소수점은 point.", "its lowest level in", "~ 만에 최저 수준"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:nominalisation"],
          audio: "The decline in energy prices was the main factor.",
          answers: ["The decline in energy prices was the main factor.", "The decline in energy prices was the main factor"],
          feedback: fb("명사화 주어.", "the deCLINE in ENergy PRICes was the MAIN FACtor", "decline in.", "the main factor", "주요 요인"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:noun-verb-stress-shift"],
          audio: "Exports to Asia increased by eight per cent, while imports showed a slight decrease.",
          options: ["Exports went up 8%; imports went down slightly.", "Both exports and imports fell.", "Imports went up 8%."], answers: ["Exports went up 8%; imports went down slightly."],
          feedback: fb("동사 inCREASED, 명사 DEcrease.", "EXports … inCREASED by EIGHT per CENT | IMports showed a SLIGHT DEcrease", "while = 반면.", "increase by", "~만큼 증가하다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:tariff"],
          audio: "The new tariffs on steel will come into effect in January.",
          answers: ["The new tariffs on steel will come into effect in January.", "The new tariffs on steel will come into effect in January"],
          feedback: fb("tariff on + 품목.", "the NEW TARiffs on STEEL will come into efFECT in JANuary", "come into effect = 발효되다.", "come into force", "시행되다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:deficit"],
          audio: "Despite the improvement, the government still faces a significant budget deficit.",
          options: ["The government is still spending more than it earns.", "The government now has a surplus.", "The budget problem is solved."], answers: ["The government is still spending more than it earns."],
          feedback: fb("Despite + 명사, still = 여전히.", "the government still faces a significant budget deficit", "face a deficit.", "reduce the deficit", "적자를 줄이다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:nominalisation"],
          target: "Colleague: What was the main news in that brief?", promptKo: "명사화된 표현으로 핵심을 요약하세요 (a fall in inflation / the decline in … / an increase in …).",
          requirements: [
            { pattern: "\\b(a|the) (\\w+ )?(fall|decline|drop|rise|increase|decrease) in\\b", label: "명사화 + in" },
          ],
          feedback: fb("요약 = 명사화.", "The main news was a fall in inflation, mainly due to the decline in energy prices.", "due to + 명사구.", "mainly due to", "주로 ~ 때문에"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: formalise a text", titleKo: "쓰기: 글을 격식체로 바꾸기",
      objective: "비격식 메모를 명사화, 정확한 전치사, 격식 어휘를 사용해 공식 보고서 단락으로 바꿔 씁니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:nominalisation"], prompt: "Informal: 'Lots of people lost their jobs, so they spent less.' Which is the best formal version?",
          options: [
            { text: "The rise in unemployment led to a reduction in consumer spending.", why: "정답. 명사화 + 인과." },
            { text: "Loads of jobs went, so spending dropped a lot.", why: "loads of와 went, a lot은 여전히 말하는 투입니다. 격식체는 The rise in unemployment처럼 명사로 압축합니다." },
            { text: "People were losing jobs and so were spending less money.", why: "동사로 풀어 쓴 문장 그대로입니다. 격식체는 The rise in unemployment처럼 명사로 압축합니다." },
          ],
          answer: 0,
          feedback: fb("주어·동사 → 명사구 + led to.", "The rise in unemployment led to a reduction in consumer spending.", "격식 인과.", "a reduction in", "~의 감소"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:of-noun-phrases"], instruction: "Formalise using 'The failure of … to …'.", source: "The company didn't adapt to the market, and that's why it collapsed.",
          answers: ["The failure of the company to adapt to the market led to its collapse", "The failure of the company to adapt to the market resulted in its collapse", "The failure of the company to adapt to the market caused its collapse", "The company's failure to adapt to the market led to its collapse"],
          feedback: fb("failure to + 동사 → led to + 명사.", "The company's failure to adapt to the market led to its collapse.", "부정 → failure to.", "failure to comply", "준수하지 않음"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:nominalisation", "grammar:of-noun-phrases", "grammar:when-not-to-nominalise"],
          prompt: "Rewrite these informal notes as a formal report paragraph (120–160 words): 'Sales went down a lot this year. People didn't have much money because prices went up. Also, a new competitor opened nearby. We think we should cut prices a bit and do more online ads.'",
          promptKo: "위 비격식 메모를 120~160단어의 공식 보고서 단락으로 바꿔 쓰세요. 명사화 추세 표현(a decline/fall/rise in …) 2개 이상, 원인 표현(due to / attributed to / the result of), 정확한 전치사 구(the effect of … on / the demand for / the opening of), 권고 표현(It is recommended that / should)을 사용하세요. 단, 모든 문장을 명사로만 채우지 말고 읽기 쉽게 쓰세요.",
          minWords: 120,
          requirements: [
            { pattern: "\\b(decline|fall|drop|rise|increase|reduction|decrease) in\\b[\\s\\S]*\\b(decline|fall|drop|rise|increase|reduction|decrease) in\\b", label: "명사화 추세 2개" },
            { pattern: "\\b(due to|attributed to|the result of|a result of|owing to|caused by)\\b", label: "원인 표현" },
            { pattern: "\\b(effect of|impact of|demand for|opening of|introduction of)\\b", label: "전치사 명사구" },
            { pattern: "\\b(it is recommended|should)\\b", label: "권고" },
          ],
          sample: "This year saw a significant decline in sales compared with the previous twelve months. This can largely be attributed to two factors. Firstly, the sharp rise in consumer prices reduced the amount of money that customers had available for non-essential purchases, and the demand for our products fell accordingly. Secondly, the opening of a new competitor in the immediate area had a noticeable effect on the number of customers visiting our store.\nIn response to these developments, two measures are proposed. It is recommended that prices on our most popular product lines should be reduced slightly in order to remain competitive. In addition, the company should increase its investment in online advertising, which would allow us to reach customers beyond the local area. If these changes are implemented promptly, we expect sales to recover during the next financial year.",
          feedback: fb("명사화는 필요한 곳에, 행동 권고는 동사로 명확하게.", "This can largely be attributed to two factors.", "명사화와 동사 중심 문장의 균형.", "In response to these developments, …", "이러한 상황에 대응하여, …"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "When not to nominalise", titleKo: "명사화하지 말아야 할 때",
      objective: "과도한 명사화가 글을 모호하고 읽기 어렵게 만드는 경우를 알아보고, 행위자와 행동을 분명히 하는 동사 중심 문장으로 다시 씁니다.",
      grammarTopicId: "when-not-to-nominalise",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:when-not-to-nominalise"], prompt: "Which sentence is clearer for a general reader?",
          options: [
            { text: "We need to decide how to reduce costs.", why: "정답. 주어와 동사가 분명합니다." },
            { text: "There is a need for the making of a decision regarding cost reduction.", why: "명사화 과잉으로 모호합니다." },
            { text: "Cost reduction decision-making necessity exists.", why: "명사만 나열되어 이해하기 어렵습니다." },
          ],
          answer: 0,
          feedback: fb("과도한 명사화 → 동사로 되돌리기.", "We need to decide how to reduce costs.", "누가 무엇을 하는지 분명히.", "plain English", "쉬운 영어"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:when-not-to-nominalise"], sentence: "(clearer) 'The implementation of the plan will be carried out by the team.' → 'The team will ___ the plan.'",
          answers: ["implement", "carry out"], traps: { implementation: "동사가 필요합니다.", implemented: "will 뒤에는 동사원형입니다." },
          feedback: fb("명사 + carry out → 동사 하나로.", "The team will implement the plan.", "짧고 능동적.", "smothered verbs", "명사에 묻힌 동사"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:when-not-to-nominalise"], sentence: "(for a children's website) The consumption of vegetables on a daily basis is of importance for growth.",
          answers: ["Eating vegetables every day is important for growing", "Eating vegetables every day helps you grow", "It is important to eat vegetables every day so that you grow", "Eating vegetables every day is important for growth"],
          feedback: fb("독자에 맞게 동사·형용사로.", "Eating vegetables every day helps you grow.", "of importance → important.", "on a daily basis → every day", "매일"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:when-not-to-nominalise"], instruction: "Rewrite with a clear subject ('The manager') and verb ('reviewed').", source: "A review of the applications was conducted by the manager.",
          answers: ["The manager reviewed the applications"],
          feedback: fb("conduct a review → review.", "The manager reviewed the applications.", "수동 + 명사화 → 능동 동사.", "make an assessment of → assess", "평가하다"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:when-not-to-nominalise"], prompt: "Why can heavy nominalisation be a problem in an apology?",
          options: [
            { text: "It can hide who was responsible: 'There was a failure in communication.'", why: "정답. 행위자를 감춥니다." },
            { text: "It is always grammatically wrong.", why: "문법적으로는 맞습니다." },
            { text: "It makes the text too short.", why: "명사화는 of와 전치사가 늘어 글이 길어지기 쉽습니다. 사과에서의 문제는 누가 잘못했는지 숨는 것입니다." },
          ],
          answer: 0,
          feedback: fb("명사화 = 행위자 숨김.", "We failed to tell you. (vs There was a failure in communication.)", "책임 인정에는 동사.", "take responsibility", "책임지다"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:when-not-to-nominalise"], ko: "우리는 고객들에게 변경 사항을 알리지 못했습니다.",
          words: ["We", "failed", "to", "inform", "our", "customers", "about", "the", "changes"], answers: ["We failed to inform our customers about the changes"],
          feedback: fb("능동 + 동사로 책임 명확히.", "We failed to inform our customers about the changes.", "a failure in communication보다 진솔.", "inform somebody about", "~에게 ~을 알리다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:when-not-to-nominalise"], source: "(쉬운 영어로) 우리는 비용을 줄이기 위해 사무실을 옮기기로 결정했습니다.",
          answers: ["We have decided to move offices to reduce costs", "We have decided to move offices to cut costs", "We decided to move offices to reduce costs", "We've decided to move offices to save money", "We have decided to move to a new office to reduce costs", "We've decided to move offices to reduce costs"],
          feedback: fb("주어 + 동사 + to부정사.", "We have decided to move offices to reduce costs.", "명사화 없이 명확하게.", "to cut costs", "비용을 줄이기 위해"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 11 exam", titleKo: "11단원 시험",
      objective: "C1 11단원의 추상 명사, 경제 어휘, 명사화, of 명사구와 전치사, 과도한 명사화 피하기, 명사·동사 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:nominalisation"], prompt: "Choose the nominalised version: 'The economy grew slowly.'",
          options: [
            { text: "The slow growth of the economy", why: "정답." },
            { text: "The slowly growing of economy", why: "slowly는 부사라 명사 growth를 꾸밀 수 없습니다. The slow growth of the economy로 씁니다." },
            { text: "The economy's slowly grow", why: "grow는 동사라 소유격 economy's 뒤에 올 수 없습니다. 명사 growth와 형용사 slow를 씁니다." },
          ],
          answer: 0,
          feedback: fb("grow slowly → slow growth.", "The slow growth of the economy …", "부사 → 형용사.", "economic growth", "경제 성장"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:of-noun-phrases"], sentence: "The report examines the impact of social media ___ teenagers' sleep.",
          answers: ["on"], traps: { in: "impact on이 고정 연어입니다.", to: "impact on입니다." },
          feedback: fb("impact of A on B.", "the impact of social media on teenagers' sleep", "effect/influence on도 같음.", "have an impact on", "~에 영향을 주다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:prevalence"], sentence: "The prevalent of the disease is highest in rural areas.",
          answers: ["The prevalence of the disease is highest in rural areas"],
          feedback: fb("명사 prevalence.", "The prevalence of the disease is highest in rural areas.", "형용사 prevalent와 구별.", "prevalence rate", "유병률"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:fiscal"], prompt: "Raising taxes and cutting government spending are examples of ___ policy.",
          options: [
            { text: "fiscal", why: "정답." },
            { text: "monetary", why: "금리·통화량 정책입니다." },
            { text: "physical", why: "철자와 뜻이 다릅니다." },
          ],
          answer: 0,
          feedback: fb("fiscal = 재정.", "fiscal policy", "monetary policy = 중앙은행.", "fiscal year", "회계 연도"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:deterioration"], sentence: "Doctors are concerned about the ___ in her condition.",
          answers: ["deterioration", "decline"], traps: { deteriorate: "명사가 필요합니다.", deteriorating: "the + 명사가 자연스럽습니다." },
          feedback: fb("deteriorate → deterioration in.", "the deterioration in her condition", "악화.", "a gradual deterioration", "점진적 악화"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: REPORT, question: "Approximately how much gold was collected in the 1998 campaign?",
          options: [
            { text: "About 227 tonnes", why: "정답." },
            { text: "About 57 tonnes", why: "57은 구제금융 규모(억 달러 단위)입니다." },
            { text: "About 3.5 tonnes", why: "3.5는 참여자 수(백만 명)입니다." },
          ],
          answer: 0,
          feedback: fb("숫자 구별.", "amounting to roughly 227 tonnes", "amount to = 총 ~에 달하다.", "amount to", "총계가 ~에 이르다"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:noun-verb-stress-shift"],
          audio: "We object to this plan. The main object of the meeting is to find alternatives.",
          options: ["obJECT (verb), then OBject (noun)", "OBject both times", "obJECT both times"], answers: ["obJECT (verb), then OBject (noun)"],
          feedback: fb("object: 동사 /əbˈdʒekt/, 명사 /ˈɒbdʒɪkt/.", "we obJECT | the MAIN OBject", "강세 + 모음 변화.", "object to", "~에 반대하다"),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["grammar:when-not-to-nominalise"], instruction: "Make it clearer with a subject and an active verb, beginning 'The committee'.", source: "A decision was made by the committee to approve the budget.",
          answers: ["The committee decided to approve the budget", "The committee approved the budget"],
          feedback: fb("make a decision → decide.", "The committee decided to approve the budget.", "짧고 명확하게.", "reach a decision", "결정에 이르다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:of-noun-phrases"], prompt: "Which is correct?",
          options: [
            { text: "an increase of 5% in sales", why: "정답. of + 수치, in + 대상." },
            { text: "an increase in 5% of sales", why: "전치사 위치가 바뀌었습니다." },
            { text: "an increase on 5% for sales", why: "변화의 크기는 of, 변화한 대상은 in으로 말합니다: an increase of 5% in sales." },
          ],
          answer: 0,
          feedback: fb("increase of + 수치 + in + 대상.", "an increase of 5% in sales", "자주 시험에 나오는 구조.", "a fall of 3% in profits", "이익 3% 감소"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:nominalisation", "vocab:recession"], source: "수출 감소가 경기 침체의 주요 원인이었다.",
          answers: ["The fall in exports was the main cause of the recession", "The decline in exports was the main cause of the recession", "The drop in exports was the main cause of the recession", "A fall in exports was the main cause of the recession", "The decrease in exports was the main cause of the recession"],
          feedback: fb("명사구 주어 + the main cause of.", "The fall in exports was the main cause of the recession.", "fall in + 대상.", "the root cause", "근본 원인"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "nominalisation",
      level: "C1",
      title: "Nominalisation",
      titleKo: "명사화 (동사·형용사 → 명사)",
      concept:
        "명사화(nominalisation)는 동사나 형용사로 표현할 내용을 명사로 바꾸는 것입니다. 'Prices increased rapidly'를 'the rapid increase in prices'로 바꾸면 하나의 절이 명사구가 되어 다른 문장의 주어나 목적어로 쓸 수 있습니다. 학술 글, 보고서, 경제 기사 같은 격식 문어는 명사화를 많이 사용해 정보를 압축하고, 사건을 '과정'이 아닌 '개념'으로 다룹니다.",
      structure: {
        formulas: [
          "동사 → 명사: decide → decision, fail → failure, analyse → analysis, grow → growth",
          "형용사 → 명사: important → importance, scarce → scarcity, reluctant → reluctance",
          "부사 → 형용사: increase rapidly → a rapid increase",
          "주어 → 소유격/of: The government decided … → The government's decision / the decision of the government",
          "절 + so/because → 명사구 + led to / caused / resulted in",
        ],
        parts: [
          { label: "-tion/-sion", ko: "introduce → introduction" },
          { label: "-ment", ko: "develop → development" },
          { label: "-ance/-ence", ko: "rely → reliance, emerge → emergence" },
          { label: "-ity/-ure", ko: "scarce → scarcity, fail → failure" },
        ],
        wordOrder: "명사화된 구에서 원래 동사의 목적어나 대상은 보통 전치사로 연결됩니다: 'reduce costs → the reduction of/in costs', 'rely on imports → reliance on imports'. 원래 동사와 함께 쓰던 전치사(rely on, respond to)는 명사에서도 대부분 유지됩니다.",
      },
      explanation: [
        {
          heading: "명사화의 효과",
          body:
            "명사화는 두 가지 효과가 있습니다. 첫째, 정보를 압축합니다. 'Prices increased rapidly, and this worried investors'라는 두 절을 'The rapid increase in prices worried investors'라는 한 문장으로 만들 수 있습니다. 둘째, 앞에서 말한 내용을 하나의 개념으로 묶어 다음 문장의 출발점으로 삼을 수 있습니다: 'Prices rose by 10%. This increase was the largest in a decade.' 이렇게 하면 글의 흐름이 자연스럽고 논리적으로 이어집니다. 그래서 경제 보고서, 학술 논문, 공식 문서는 명사화가 매우 많습니다. 1997년 외환위기 보고서의 'the combination of heavy short-term foreign borrowing …'처럼 여러 원인을 하나의 명사구로 묶는 것도 명사화의 힘입니다.",
        },
        {
          heading: "형태 바꾸기",
          body:
            "명사화의 첫 단계는 정확한 명사형을 아는 것입니다. 규칙적인 접미사(-tion, -ment, -ance, -ity)도 있지만 불규칙한 것이 많습니다: fail → failure, grow → growth, analyse → analysis, fly → flight, choose → choice, lose → loss, high → height. 'the fail of the bank', 'an analysation'처럼 없는 형태를 만드는 실수가 흔하므로 사전으로 확인하는 습관이 필요합니다. 동사를 수식하던 부사는 명사를 수식하는 형용사로 함께 바뀝니다: 'increase rapidly → a rapid increase', 'decline gradually → a gradual decline'. 주어는 소유격이나 of 구로 바꿉니다: 'The government decided … → The government's decision / the decision of the government'.",
        },
        {
          heading: "문장 재구성",
          body:
            "명사화를 하면 문장 전체를 다시 짜야 합니다. 원래 절 사이의 접속사(because, so, when)는 명사구 사이의 동사(led to, caused, resulted in, was due to, contributed to)로 바뀝니다. 'When the new tax was introduced, sales fell' → 'The introduction of the new tax led to a fall in sales.' 'Because unemployment rose, people spent less' → 'The rise in unemployment resulted in a reduction in spending.' 이렇게 원인과 결과를 명사구로 놓고 그 사이를 인과 동사로 연결하는 것이 격식 문어의 전형적인 구조입니다. 단, 다음 단원의 'When not to nominalise'에서 보듯이 지나친 명사화는 글을 어렵게 만들 수 있습니다.",
        },
      ],
      examples: [
        { en: "The rapid increase in prices worried investors.", ko: "물가의 급격한 상승이 투자자들을 불안하게 했다.", note: "increase rapidly → rapid increase" },
        { en: "The government's decision to raise taxes was unpopular.", ko: "세금을 인상하기로 한 정부의 결정은 인기가 없었다.", note: "decide → decision" },
        { en: "The introduction of the new tax led to a fall in sales.", ko: "새 세금의 도입은 판매 감소로 이어졌다.", note: "절 → 명사구 + led to" },
        { en: "The failure of the bank caused panic.", ko: "은행의 파산은 공황을 일으켰다.", note: "fail → failure" },
        { en: "The scarcity of water has led to conflict.", ko: "물 부족이 갈등으로 이어졌다.", note: "scarce → scarcity" },
        { en: "The rise in unemployment contributed to a fall in spending.", ko: "실업 증가가 소비 감소에 기여했다.", note: "명사구 + contributed to + 명사구" },
      ],
      mistakes: [
        { wrong: "The fail of the bank caused panic.", right: "The failure of the bank caused panic.", why: "fail의 명사형은 failure." },
        { wrong: "The rapidly increase in prices …", right: "The rapid increase in prices …", why: "명사 앞에는 형용사." },
        { wrong: "The government decision of raise taxes …", right: "The government's decision to raise taxes …", why: "소유격 + decision + to부정사." },
      ],
      comparison: {
        title: "동사 중심 vs 명사 중심",
        headers: ["동사 중심 (구어·일반)", "명사 중심 (격식 문어)"],
        rows: [
          { a: "Prices rose quickly.", b: "a rapid rise in prices" },
          { a: "The bank failed, so people panicked.", b: "The failure of the bank caused panic." },
          { a: "The government decided to …", b: "The government's decision to …" },
          { a: "Water is scarce, so …", b: "The scarcity of water has led to …" },
        ],
        summary: "동사를 명사로, 부사를 형용사로, 접속사를 인과 동사로 바꾸면 격식 문어가 됩니다.",
      },
    },
    {
      id: "of-noun-phrases",
      level: "C1",
      title: "Noun phrases with of and other prepositions",
      titleKo: "명사구의 전치사 (of, in, on, for, to)",
      concept:
        "명사화를 하면 명사 뒤에 어떤 전치사를 쓸지가 중요해집니다. of는 가장 일반적인 연결어로 주체나 대상을 나타내지만(the failure of the bank), 많은 명사는 고유한 전치사와 짝을 이룹니다: an increase in, a demand for, an effect on, a response to, a shortage of, reliance on. 잘못된 전치사는 C1 수준 글에서 가장 눈에 띄는 오류 중 하나입니다.",
      structure: {
        formulas: [
          "변화 명사 + in + 대상: a rise/fall/increase/decrease/decline in prices",
          "변화 명사 + of + 수치: a rise of 5% / an increase of 5% in sales",
          "영향: the effect/impact/influence of A on B",
          "필요·요구: demand/need/desire for",
          "반응·해결: response/reaction/solution/answer to",
          "부족·원인: shortage/lack/cause/source of",
        ],
        parts: [
          { label: "of", ko: "주체, 소유, 부분, 수치" },
          { label: "in", ko: "변화가 일어나는 영역" },
          { label: "on", ko: "영향을 받는 대상" },
          { label: "for / to", ko: "필요의 대상 / 반응의 대상" },
        ],
        wordOrder: "한 명사구에 전치사구가 여러 개 올 때는 수치(of)를 먼저, 대상(in)을 뒤에 둡니다: 'an increase of 5% in sales'. 영향은 'the effect of A on B' 순서입니다. 명사구가 길어져도 문장의 동사는 핵심 명사에 일치시킵니다: 'The effect of the rise in interest rates on consumer spending was …'(단수).",
      },
      explanation: [
        {
          heading: "변화를 나타내는 명사",
          body:
            "경제와 데이터 글에서 가장 자주 쓰는 명사화는 rise, fall, increase, decrease, decline, drop, growth, reduction입니다. 이 명사들은 변화가 일어난 대상 앞에 in을 씁니다: 'a sharp rise in house prices', 'a decline in exports'. 변화의 크기(수치)는 of로 나타냅니다: 'a rise of 10%'. 둘을 함께 쓰면 'a rise of 10% in house prices'가 됩니다. 한국어 화자는 '~의 증가'를 그대로 옮겨 'the increase of prices'라고 쓰는 경우가 많은데, 이것은 틀린 것은 아니지만 대부분의 격식 글에서는 'the increase in prices'가 표준입니다. growth는 예외적으로 'the growth of the economy'와 'growth in exports'가 모두 쓰입니다.",
        },
        {
          heading: "고정된 전치사 짝",
          body:
            "많은 명사는 특정 전치사와 짝을 이룹니다. 이런 짝은 원래 동사의 전치사를 따르기도 하고(rely on → reliance on, respond to → response to), 그렇지 않기도 합니다(demand something → demand for something, affect something → an effect on something). 특히 주의할 짝은 다음과 같습니다: effect/impact/influence on, demand/need/desire/preference for, response/reaction/solution/approach to, shortage/lack/source/cause of, increase/decrease/change in, reason for, attitude towards. 이런 짝은 덩어리째 외우고, 글을 쓴 뒤 명사 뒤의 전치사를 하나씩 점검하는 습관을 들이면 정확도가 크게 높아집니다.",
        },
        {
          heading: "긴 명사구 다루기",
          body:
            "격식 문어에서는 명사구가 매우 길어질 수 있습니다: 'The effect of the rise in interest rates on consumer spending was greater than expected.' 이런 문장을 이해하고 쓰려면 핵심 명사(head noun)를 찾아야 합니다. 이 문장의 핵심은 effect이고, of the rise in interest rates(무엇의 영향)와 on consumer spending(무엇에 대한 영향)이 그것을 꾸밉니다. 동사 was는 effect에 맞춰 단수입니다. 'A severe shortage of foreign currency reserves led to a crisis'에서도 핵심은 shortage입니다. 읽을 때는 핵심 명사와 동사를 먼저 찾고, 쓸 때는 전치사구가 세 개 이상 이어지면 문장을 나누는 것을 고려하세요.",
        },
      ],
      examples: [
        { en: "There has been a sharp rise in house prices.", ko: "집값이 급격히 올랐다.", note: "rise in + 대상" },
        { en: "Sales showed an increase of 5% in the first quarter.", ko: "1분기 매출이 5% 증가했다.", note: "of + 수치" },
        { en: "There is a growing demand for electric cars.", ko: "전기차 수요가 증가하고 있다.", note: "demand for" },
        { en: "The effect of the tax on small businesses was severe.", ko: "그 세금이 소기업에 미친 영향은 심각했다.", note: "effect of A on B" },
        { en: "The government's response to the crisis was slow.", ko: "위기에 대한 정부의 대응은 느렸다.", note: "response to" },
        { en: "A severe shortage of foreign currency reserves led to a crisis.", ko: "외화 보유고의 심각한 부족이 위기로 이어졌다.", note: "shortage of" },
      ],
      mistakes: [
        { wrong: "The effect of the tax in small businesses was severe.", right: "The effect of the tax on small businesses was severe.", why: "effect on + 대상." },
        { wrong: "There is a big demand of electric cars.", right: "There is a big demand for electric cars.", why: "demand for." },
        { wrong: "an increase in 5% of sales", right: "an increase of 5% in sales", why: "of + 수치, in + 대상." },
      ],
      comparison: {
        title: "자주 쓰는 명사 + 전치사",
        headers: ["명사", "전치사"],
        rows: [
          { a: "rise, fall, increase, decline, change", b: "in (대상) / of (수치)" },
          { a: "effect, impact, influence", b: "on" },
          { a: "demand, need, reason, preference", b: "for" },
          { a: "response, reaction, solution, approach", b: "to" },
          { a: "shortage, lack, cause, source", b: "of" },
        ],
        summary: "명사화한 뒤에는 반드시 전치사를 확인하세요: 변화는 in, 영향은 on, 필요는 for, 반응은 to.",
      },
    },
    {
      id: "when-not-to-nominalise",
      level: "C1",
      title: "When not to nominalise",
      titleKo: "명사화하지 말아야 할 때",
      concept:
        "명사화는 격식 글의 핵심 도구이지만, 지나치게 쓰면 글이 길고 추상적이며 모호해집니다. 특히 누가 무엇을 했는지 숨기거나, 하나의 동사로 충분한 내용을 '약한 동사 + 명사'(carry out an implementation of)로 늘이거나, 일반 독자를 위한 글에서 학술적 명사를 남발하는 것은 피해야 합니다. 쉬운 영어(plain English) 원칙은 '사람이나 사물을 주어로, 행동을 동사로'입니다.",
      structure: {
        formulas: [
          "묻힌 동사 되살리기: make a decision → decide, carry out an analysis → analyse",
          "conduct a review of → review, give consideration to → consider",
          "행위자 드러내기: There was a failure to inform customers. → We failed to inform customers.",
          "독자에 맞추기: The consumption of vegetables is of importance → Eating vegetables is important",
          "of importance → important, on a daily basis → every day",
        ],
        parts: [
          { label: "smothered verbs", ko: "명사에 묻힌 동사" },
          { label: "hidden agents", ko: "숨은 행위자" },
          { label: "audience", ko: "일반 독자 vs 전문 독자" },
        ],
        wordOrder: "명사화를 풀 때는 숨어 있던 행위자를 주어로 세우고, 핵심 명사를 동사로 바꿉니다: 'A review of the applications was conducted by the manager' → 'The manager reviewed the applications.' 이렇게 하면 문장이 짧아지고 수동태도 함께 사라집니다.",
      },
      explanation: [
        {
          heading: "명사에 묻힌 동사",
          body:
            "'The implementation of the plan will be carried out by the team'에는 행동이 두 번 들어 있습니다. implementation과 carry out입니다. 하지만 실제 행동은 하나뿐이므로 'The team will implement the plan'으로 충분합니다. 이렇게 의미 있는 동사가 명사가 되고, 그 자리를 carry out, make, conduct, give 같은 의미가 약한 동사가 차지한 것을 '묻힌 동사(smothered verbs)'라고 부릅니다. 'make a decision about'은 'decide', 'give consideration to'는 'consider', 'conduct an investigation into'는 'investigate', 'be in possession of'는 'have'로 줄일 수 있습니다. 공식 문서라도 한 문장에 이런 구조가 여러 번 나오면 독자는 지칩니다.",
        },
        {
          heading: "행위자를 숨기는 명사화",
          body:
            "명사화는 수동태처럼 행위자를 숨길 수 있습니다. 'There was a failure in communication'은 누가 무엇을 하지 않았는지 알려 주지 않습니다. 사과문에서 이런 표현은 책임을 회피하는 것처럼 들립니다. 'We failed to tell you about the changes'라고 쓰면 훨씬 진솔합니다. 마찬가지로 'A decision was made to close the branch'보다 'The board decided to close the branch'가 정보가 많고 투명합니다. 행위자가 중요한 문장, 특히 책임, 사과, 요청, 지시를 담은 문장에서는 명사화를 풀어 주어와 동사를 분명히 하세요.",
        },
        {
          heading: "독자에 맞추기",
          body:
            "명사화의 적절한 정도는 독자에 따라 다릅니다. 경제 전문가를 위한 보고서에서는 'the rise in unemployment led to a reduction in consumer spending'이 자연스럽지만, 직원 소식지나 일반 시민을 위한 안내문, 어린이용 웹사이트에서는 'People spent less because many lost their jobs'가 훨씬 효과적입니다. 'The consumption of vegetables on a daily basis is of importance for growth'는 어린이에게 거의 이해되지 않습니다. 영국 정부와 여러 공공 기관도 공문서에 쉬운 영어를 쓰도록 권장합니다. C1 학습자의 목표는 명사화를 최대한 많이 쓰는 것이 아니라, 필요할 때 쓰고 필요 없을 때 풀 수 있는 능력입니다.",
        },
      ],
      examples: [
        { en: "We need to decide how to reduce costs. (not: There is a need for the making of a decision regarding cost reduction.)", ko: "비용을 어떻게 줄일지 결정해야 한다.", note: "묻힌 동사 풀기" },
        { en: "The team will implement the plan.", ko: "팀이 계획을 실행할 것이다.", note: "carry out the implementation → implement" },
        { en: "The manager reviewed the applications.", ko: "관리자가 지원서를 검토했다.", note: "conduct a review → review" },
        { en: "We failed to inform our customers about the changes.", ko: "고객에게 변경 사항을 알리지 못했습니다.", note: "행위자 드러내기" },
        { en: "Eating vegetables every day helps you grow.", ko: "매일 채소를 먹으면 성장에 도움이 된다.", note: "어린이 독자" },
        { en: "People spent less because interest rates went up.", ko: "금리가 올라서 사람들이 지출을 줄였다.", note: "일반 독자용 요약" },
      ],
      mistakes: [
        { wrong: "The implementation of the plan will be carried out by the team.", right: "The team will implement the plan.", why: "행동을 한 번만, 동사로." },
        { wrong: "There was a failure in communication. (사과문)", right: "We failed to tell you.", why: "책임을 분명히." },
        { wrong: "The consumption of vegetables is of importance. (어린이용)", right: "Eating vegetables is important.", why: "독자 수준에 맞추기." },
      ],
      comparison: {
        title: "과도한 명사화 vs 명확한 동사",
        headers: ["과도한 명사화", "명확한 동사"],
        rows: [
          { a: "make a decision about", b: "decide" },
          { a: "carry out an analysis of", b: "analyse" },
          { a: "give consideration to", b: "consider" },
          { a: "is of importance", b: "is important" },
          { a: "There was a failure to …", b: "We failed to …" },
        ],
        summary: "전문 독자에게는 명사화로 압축을, 일반 독자와 책임 있는 문장에는 주어 + 동사로 명확함을.",
      },
    },
  ],
  pron: [
    {
      id: "noun-verb-stress-shift",
      level: "C1",
      title: "Noun/verb stress shift",
      titleKo: "명사·동사 강세 이동",
      sounds: [
        { symbol: "N = 1st", label: "명사: 첫 음절 강세 (an INcrease)" },
        { symbol: "V = 2nd", label: "동사: 둘째 음절 강세 (to inCREASE)" },
        { symbol: "/ə/", label: "강세 없는 음절 모음 약화" },
        { symbol: "vowel change", label: "REcord /ˈrekɔːd/ vs reCORD /rɪˈkɔːd/" },
      ],
      mouth:
        "강세 음절에서는 모음을 분명하고 길게, 강세 없는 음절에서는 /ə/나 /ɪ/로 약하게 냅니다. 그래서 record는 명사일 때 첫 모음이 /e/로 분명하고(REcord), 동사일 때 첫 모음이 /ɪ/로 약해집니다(reCORD). object도 명사 /ˈɒbdʒɪkt/와 동사 /əbˈdʒekt/에서 모음이 모두 달라집니다.",
      voicing:
        "강세 음절은 더 크고, 길고, 음높이가 높습니다. 데이터 발표에서 'There was an INcrease'와 'Sales will inCREASE'를 정확히 구별하면 청자가 품사, 즉 문장 구조를 바로 파악할 수 있어 이해가 훨씬 쉬워집니다.",
      koreanDifficulty:
        "한국어 화자는 increase, record, present처럼 익숙한 단어를 품사에 관계없이 한 가지 강세로만 발음하는 경우가 많습니다. 특히 동사 inCREASE를 명사처럼 INcrease로 말하거나, 명사 PRESent를 동사처럼 preSENT로 말하기 쉽습니다. 'Noun = 앞, Verb = 뒤'라는 규칙을 기억하세요.",
      stress:
        "대표 쌍: INcrease / inCREASE, DEcrease / deCREASE, REcord / reCORD, PROgress / proGRESS, EXport / exPORT, IMport / imPORT, OBject / obJECT, PROtest / proTEST, PERmit / perMIT, CONduct / conDUCT, PRESent / preSENT, REbel / reBEL. 예외도 있습니다: reSPECT, conTROL, reSEARCH(명사·동사 모두 흔히 둘째 음절)처럼 강세가 바뀌지 않는 단어도 있습니다.",
      linking:
        "명사 앞의 관사·형용사와 자연스럽게 연결합니다: 'a_sharp_INcrease_in sales', 'the_DEcrease_in_imports'. 동사는 주어·조동사 뒤에서: 'will_inCREASE', 'to_reCORD_it'.",
      intonation:
        "데이터 발표에서는 변화 명사와 수치에 핵강세가 옵니다: 'There was an INcrease of FIVE per cent.' 대조할 때: 'EXports ROSE, but IMports FELL.'",
      examples: [
        { word: "increase (n)", ipa: "/ˈɪŋkriːs/", ko: "증가" },
        { word: "increase (v)", ipa: "/ɪnˈkriːs/", ko: "증가하다" },
        { word: "record (n)", ipa: "/ˈrekɔːd/", ko: "기록" },
        { word: "record (v)", ipa: "/rɪˈkɔːd/", ko: "기록하다" },
        { word: "export (n)", ipa: "/ˈekspɔːt/", ko: "수출(품)" },
        { word: "export (v)", ipa: "/ɪkˈspɔːt/", ko: "수출하다" },
        { word: "progress (n)", ipa: "/ˈprəʊɡres/", ko: "진전" },
        { word: "progress (v)", ipa: "/prəˈɡres/", ko: "진행되다" },
        { word: "object (n)", ipa: "/ˈɒbdʒɪkt/", ko: "물체, 목적" },
        { word: "object (v)", ipa: "/əbˈdʒekt/", ko: "반대하다" },
        { word: "permit (n)", ipa: "/ˈpɜːmɪt/", ko: "허가증" },
        { word: "permit (v)", ipa: "/pəˈmɪt/", ko: "허락하다" },
      ],
    },
  ],
  vocab: [
    {
      id: "emergence", word: "emergence", ko: "출현, 등장", ipa: "/ɪˈmɜːdʒəns/", pos: "noun", level: "C1",
      examples: [
        { en: "The emergence of online shopping has changed city centres.", ko: "온라인 쇼핑의 등장이 도심을 바꿨다." },
        { en: "We are seeing the emergence of new markets in Africa.", ko: "아프리카에서 새로운 시장이 등장하고 있다." },
      ],
      synonyms: ["appearance", "rise", "arrival"], antonyms: ["disappearance", "decline"], collocations: ["the emergence of", "rapid emergence"],
      mistake: "emergency(비상사태)와 구별.",
      usage: "새로운 것이 나타나 중요해지는 과정.",
    },
    {
      id: "reliance", word: "reliance", ko: "의존", ipa: "/rɪˈlaɪəns/", pos: "noun", level: "C1",
      examples: [
        { en: "The country's heavy reliance on imported oil makes it vulnerable.", ko: "수입 석유에 대한 높은 의존도는 그 나라를 취약하게 만든다." },
        { en: "We need to reduce our reliance on cars.", ko: "자동차 의존도를 줄여야 한다." },
      ],
      synonyms: ["dependence"], antonyms: ["independence", "self-sufficiency"], collocations: ["reliance on", "heavy reliance", "over-reliance"],
      mistake: "reliance on (전치사 on).",
      usage: "무언가에 기대거나 의존하는 상태.",
    },
    {
      id: "reluctance", word: "reluctance", ko: "꺼림, 마지못함", ipa: "/rɪˈlʌktəns/", pos: "noun", level: "C1",
      examples: [
        { en: "Banks' reluctance to lend slowed the recovery.", ko: "은행의 대출 기피가 회복을 늦췄다." },
        { en: "She agreed, but with obvious reluctance.", ko: "그녀는 동의했지만 분명히 마지못해서였다." },
      ],
      synonyms: ["unwillingness", "hesitation"], antonyms: ["willingness", "eagerness"], collocations: ["reluctance to do", "with reluctance", "a widespread reluctance"],
      mistake: "형용사 reluctant to do.",
      usage: "어떤 일을 하기 싫어하는 마음.",
    },
    {
      id: "scarcity", word: "scarcity", ko: "부족, 희소성", ipa: "/ˈskeəsəti/", pos: "noun", level: "C1",
      examples: [
        { en: "The scarcity of water in the region has led to conflict.", ko: "그 지역의 물 부족은 갈등으로 이어졌다." },
        { en: "Scarcity drives up prices.", ko: "희소성은 가격을 올린다." },
      ],
      synonyms: ["shortage", "lack", "insufficiency"], antonyms: ["abundance", "plenty"], collocations: ["water scarcity", "the scarcity of", "relative scarcity"],
      mistake: "scarceness보다 scarcity가 표준.",
      usage: "필요한 양보다 적은 상태.",
    },
    {
      id: "prevalence", word: "prevalence", ko: "만연, 유병률", ipa: "/ˈprevələns/", pos: "noun", level: "C1",
      examples: [
        { en: "The prevalence of obesity among children has risen.", ko: "아동 비만율이 상승했다." },
        { en: "The prevalence of smartphones has changed how we read.", ko: "스마트폰의 보급은 읽는 방식을 바꿨다." },
      ],
      synonyms: ["frequency", "commonness", "spread"], antonyms: ["rarity"], collocations: ["the prevalence of", "high prevalence", "prevalence rate"],
      mistake: "형용사 prevalent, prevention(예방)과 구별.",
      usage: "어떤 것이 널리 퍼져 있는 정도.", register: "학술·의학",
    },
    {
      id: "deterioration", word: "deterioration", ko: "악화", ipa: "/dɪˌtɪəriəˈreɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "The deterioration in relations led to a decline in trade.", ko: "관계 악화가 무역 감소로 이어졌다." },
        { en: "Doctors are concerned about the deterioration in her condition.", ko: "의사들은 그녀의 상태 악화를 우려한다." },
      ],
      synonyms: ["decline", "worsening"], antonyms: ["improvement"], collocations: ["deterioration in/of", "a sharp deterioration", "gradual deterioration"],
      mistake: "동사 deteriorate /dɪˈtɪəriəreɪt/.",
      usage: "점점 나빠지는 과정.",
    },
    {
      id: "inflation", word: "inflation", ko: "인플레이션, 물가 상승(률)", ipa: "/ɪnˈfleɪʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "Inflation fell to 2.4% last month.", ko: "지난달 물가 상승률은 2.4%로 떨어졌다." },
        { en: "Rising energy prices pushed inflation up.", ko: "에너지 가격 상승이 인플레이션을 끌어올렸다." },
      ],
      synonyms: ["price rises"], antonyms: ["deflation"], collocations: ["high inflation", "the inflation rate", "control inflation", "inflation target"],
      mistake: "동사 inflate(부풀리다).",
      usage: "일반적인 물가 수준이 오르는 현상.",
    },
    {
      id: "recession", word: "recession", ko: "경기 침체", ipa: "/rɪˈseʃn/", pos: "noun", level: "B2",
      examples: [
        { en: "The country fell into recession.", ko: "그 나라는 경기 침체에 빠졌다." },
        { en: "Many businesses closed during the recession.", ko: "경기 침체 동안 많은 기업이 문을 닫았다." },
      ],
      synonyms: ["downturn", "slump"], antonyms: ["boom", "recovery"], collocations: ["go into recession", "a deep recession", "come out of recession"],
      mistake: "흔한 정의: 두 분기 연속 마이너스 성장.",
      usage: "경제 활동이 상당 기간 위축되는 시기.",
    },
    {
      id: "deficit", word: "deficit", ko: "적자", ipa: "/ˈdefɪsɪt/", pos: "noun", level: "C1",
      examples: [
        { en: "The government has a large budget deficit.", ko: "정부는 큰 재정 적자를 안고 있다." },
        { en: "The country has a trade deficit with China.", ko: "그 나라는 중국과의 무역에서 적자다." },
      ],
      synonyms: ["shortfall"], antonyms: ["surplus"], collocations: ["budget deficit", "trade deficit", "reduce the deficit"],
      mistake: "강세 DEF-i-cit.",
      usage: "지출이 수입보다 많은 금액.",
    },
    {
      id: "fiscal", word: "fiscal", ko: "재정의", ipa: "/ˈfɪskl/", pos: "adjective", level: "C1",
      examples: [
        { en: "The government announced new fiscal measures.", ko: "정부는 새 재정 조치를 발표했다." },
        { en: "The fiscal year starts in April.", ko: "회계 연도는 4월에 시작한다." },
      ],
      synonyms: ["financial", "budgetary"], antonyms: [], collocations: ["fiscal policy", "fiscal year", "fiscal stimulus"],
      mistake: "monetary(통화의)와 구별.",
      usage: "정부의 세금과 지출에 관한.", register: "경제",
    },
    {
      id: "subsidy", word: "subsidy", ko: "보조금", ipa: "/ˈsʌbsədi/", pos: "noun", level: "C1",
      examples: [
        { en: "The government provides subsidies to farmers.", ko: "정부는 농민에게 보조금을 지급한다." },
        { en: "Fuel subsidies are expensive for the state.", ko: "연료 보조금은 국가에 큰 부담이다." },
      ],
      synonyms: ["grant", "financial support"], antonyms: ["tax"], collocations: ["government subsidy", "provide subsidies", "cut subsidies"],
      mistake: "동사 subsidise(영) / subsidize(미).",
      usage: "가격을 낮추거나 산업을 돕기 위해 정부가 주는 돈.",
    },
    {
      id: "tariff", word: "tariff", ko: "관세", ipa: "/ˈtærɪf/", pos: "noun", level: "C1",
      examples: [
        { en: "The country imposed a 25% tariff on imported steel.", ko: "그 나라는 수입 철강에 25% 관세를 부과했다." },
        { en: "The new tariffs will come into effect in January.", ko: "새 관세는 1월에 발효된다." },
      ],
      synonyms: ["duty", "import tax"], antonyms: [], collocations: ["impose a tariff on", "trade tariffs", "lift tariffs"],
      mistake: "철자 tariff (r 하나, f 둘).",
      usage: "수입품에 부과하는 세금.",
    },
  ],
};
