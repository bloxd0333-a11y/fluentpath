import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u4";

const REVIEWS =
  "(연습용 가상 리뷰 두 편) Same hotel, different words\nReview A: 'The Harbour View Hotel is a cosy, old-fashioned guesthouse run by a family who are clearly passionate about their work. Our room was compact but spotless, and the owner was refreshingly frank: when we asked about the noisy bar next door, she admitted it can be lively until midnight and offered us a quieter room at the back. Breakfast was simple but generous, with fresh bread from a local bakery. The prices are modest for such a central location. If you want luxury, look elsewhere; if you want character and a warm welcome, I can wholeheartedly recommend it.'\nReview B: 'The Harbour View Hotel is a cramped, dated guesthouse. Our room was tiny, and the owner was rather blunt: when we complained about the noise from the bar next door, she simply told us it is always like that and moved us to a dark room at the back. Breakfast was basic. The hotel is cheap, but you get what you pay for. I would not stay here again.'\nWhat is interesting is how much the two reviews agree on the facts. Both describe a small, old building in the centre of town, a room that is not large, a noisy bar, a direct owner, a simple breakfast and low prices. The difference lies almost entirely in the writers' choice of words. 'Compact' and 'tiny', 'frank' and 'blunt', 'modest' and 'cheap' refer to the same reality, but they carry very different attitudes. A careful reader learns to notice these choices — and to ask which details each writer has decided to leave out.";

export const c1u4: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Verb–noun collocations", titleKo: "동사-명사 연어",
      objective: "격식 있는 글과 말에서 자주 쓰는 동사-명사 연어(pose a threat, meet a deadline, raise awareness, draw a conclusion, bear in mind, conduct research)를 익힙니다.",
      vocabIds: ["pose-a-threat", "meet-a-deadline", "raise-awareness", "draw-a-conclusion", "bear-in-mind", "conduct-research"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:pose-a-threat"], prompt: "Rising sea levels ___ a serious threat to coastal cities.",
          options: [
            { text: "pose", why: "정답. pose a threat." },
            { text: "make", why: "make a threat는 '협박하다'라는 다른 뜻입니다." },
            { text: "do", why: "do a threat는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("pose a threat / risk / challenge.", "Rising sea levels pose a serious threat.", "pose = 제기하다.", "pose a question", "질문을 제기하다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:meet-a-deadline"], sentence: "We worked all weekend to ___ the deadline.",
          answers: ["meet", "make", "hit"], traps: { keep: "keep a deadline은 쓰지 않습니다.", catch: "catch는 기차·버스에 씁니다." },
          feedback: fb("meet a deadline (반대: miss).", "We worked all weekend to meet the deadline.", "extend a deadline = 연장.", "We missed the deadline.", "마감을 놓쳤다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:raise-awareness"], prompt: "The campaign aims to ___ awareness of mental health issues.",
          options: [
            { text: "raise", why: "정답. raise awareness." },
            { text: "rise", why: "rise는 자동사라 목적어를 가질 수 없습니다." },
            { text: "grow up", why: "grow up은 사람이 자라다입니다." },
          ],
          answer: 0,
          feedback: fb("raise(타동사) vs rise(자동사).", "The campaign aims to raise awareness.", "raise money / concerns.", "raise concerns", "우려를 제기하다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:draw-a-conclusion"], sentence: "It is too early to make any conclusions.",
          answers: ["It is too early to draw any conclusions", "It's too early to draw any conclusions", "It is too early to reach any conclusions"],
          feedback: fb("draw / reach a conclusion.", "It is too early to draw any conclusions.", "make a conclusion은 부자연스러움.", "jump to conclusions", "성급히 결론 내리다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:bear-in-mind"], sentence: "___ in mind that the museum is closed on Mondays.",
          answers: ["Bear", "Keep"], traps: { Hold: "Bear/Keep in mind가 고정 표현.", Take: "take into account와 혼동하지 마세요." },
          feedback: fb("Bear in mind (that) …", "Bear in mind that the museum is closed on Mondays.", "Keep in mind와 같음.", "Bear this in mind.", "이걸 명심해."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:conduct-research"], ko: "그 대학은 기후 변화에 관한 연구를 수행하고 있다.",
          words: ["The", "university", "is", "conducting", "research", "into", "climate", "change"], answers: ["The university is conducting research into climate change"],
          feedback: fb("conduct research into/on.", "The university is conducting research into climate change.", "do research보다 격식.", "conduct a survey", "설문 조사를 실시하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:raise-awareness", "vocab:pose-a-threat"], source: "이 캠페인은 플라스틱이 바다 생물에 주는 위협에 대한 인식을 높이고자 한다.",
          answers: ["This campaign aims to raise awareness of the threat that plastic poses to marine life", "The campaign aims to raise awareness of the threat plastic poses to marine life", "This campaign aims to raise awareness of the threat that plastic poses to sea life", "This campaign aims to raise awareness of the threat plastic poses to marine life", "This campaign seeks to raise awareness of the threat that plastic poses to marine life", "This campaign aims to raise awareness of the threat posed by plastic to marine life"],
          feedback: fb("raise awareness of / pose a threat to.", "This campaign aims to raise awareness of the threat that plastic poses to marine life.", "두 연어 결합.", "marine life", "해양 생물"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Adjective–noun collocations", titleKo: "형용사-명사 연어",
      objective: "heavy traffic, strong coffee, a high price, a narrow escape처럼 원어민이 자연스럽게 함께 쓰는 형용사-명사 조합을 익히고, 한국어 직역으로 생기는 부자연스러운 조합을 피합니다.",
      grammarTopicId: "adjective-noun-collocations",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:adjective-noun-collocations"], prompt: "We were late because of the ___ traffic.",
          options: [
            { text: "heavy", why: "정답. heavy traffic." },
            { text: "many", why: "traffic은 불가산이며 many와 쓰지 않습니다." },
            { text: "strong", why: "strong traffic은 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("heavy traffic / heavy rain.", "We were late because of the heavy traffic.", "한국어 '많은 교통'을 직역 ✗.", "heavy rain", "폭우"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:adjective-noun-collocations"], sentence: "I need a cup of ___ coffee to wake up.",
          answers: ["strong", "black"], traps: { thick: "커피 농도는 strong.", deep: "deep coffee는 쓰지 않습니다." },
          feedback: fb("strong coffee / tea (반대 weak).", "I need a cup of strong coffee.", "진한 = strong.", "weak tea", "연한 차"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:adjective-noun-collocations"], sentence: "The price of houses in Seoul is very expensive.",
          answers: ["The price of houses in Seoul is very high", "House prices in Seoul are very high", "Houses in Seoul are very expensive", "The price of houses in Seoul is extremely high"],
          feedback: fb("price는 high/low, 물건은 expensive/cheap.", "House prices in Seoul are very high.", "price is expensive ✗.", "a low price", "낮은 가격"),
        },
        {
          id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:adjective-noun-collocations"], prompt: "Which collocation means 'almost had an accident but didn't'?",
          options: [
            { text: "a narrow escape", why: "정답. 구사일생." },
            { text: "a thin escape", why: "thin과는 쓰지 않습니다." },
            { text: "a small escape", why: "small과는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("a narrow escape / a narrow victory.", "We had a narrow escape.", "narrow = 아슬아슬한.", "a narrow majority", "근소한 과반"),
        },
        {
          id: `${U}-l2-e5`, type: "transform", tags: ["grammar:adjective-noun-collocations"], instruction: "Replace 'big' with a more natural collocation.", source: "Smoking is a big risk factor for heart disease.",
          answers: ["Smoking is a major risk factor for heart disease", "Smoking is a significant risk factor for heart disease", "Smoking is a key risk factor for heart disease", "Smoking is a serious risk factor for heart disease"],
          feedback: fb("big → major / significant.", "Smoking is a major risk factor for heart disease.", "격식 있는 글에서 big 피하기.", "a major problem", "중대한 문제"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:adjective-noun-collocations"], ko: "그는 오랫동안 큰 성공을 거둔 사업가다.",
          words: ["He", "is", "a", "highly", "successful", "businessman", "with", "a", "long", "career"], answers: ["He is a highly successful businessman with a long career"],
          feedback: fb("highly successful.", "He is a highly successful businessman.", "very보다 자연스러운 연어.", "highly qualified", "자격이 매우 뛰어난"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:adjective-noun-collocations"], source: "그 팀은 큰 실수를 했지만 빠르게 회복했다.",
          answers: ["The team made a serious mistake but recovered quickly", "The team made a big mistake but recovered quickly", "The team made a major mistake but recovered quickly", "The team made a serious mistake, but recovered quickly", "The team made a serious mistake but quickly recovered", "The team made a grave mistake but recovered quickly"],
          feedback: fb("make a serious / major mistake.", "The team made a serious mistake but recovered quickly.", "do a mistake ✗.", "a costly mistake", "값비싼 실수"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: collocation chunks", titleKo: "발음: 연어 덩어리 발음",
      objective: "연어를 단어 하나하나가 아니라 하나의 덩어리로 이어 말하고, 덩어리 안의 강세 패턴(heavy TRAFfic, meet the DEADline)을 익혀 유창하게 들리게 합니다.",
      pronunciationId: "collocation-chunks",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:collocation-chunks"], prompt: "In the chunk 'heavy traffic', where is the main stress?",
          options: [
            { text: "TRAFfic (the noun)", why: "정답. 형용사+명사 덩어리는 보통 명사에 주강세." },
            { text: "HEAvy only", why: "형용사에도 강세가 있지만 주강세는 명사." },
            { text: "No stress", why: "내용어는 강세를 받습니다." },
          ],
          answer: 0,
          feedback: fb("형용사 + 명사 → 명사에 주강세.", "heavy TRAFfic", "대조할 때만 형용사 강조.", "strong COFfee", "진한 커피"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:collocation-chunks", "speaking"],
          target: "We need to meet the deadline and draw some conclusions.",
          feedback: fb("meet the DEADline | draw some conCLUsions.", "we need to MEET the DEADline | and DRAW some conCLUsions", "the는 약하게 /ðə/.", "meet_the → [밋더]", "연결"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:collocation-chunks", "listening"],
          audio: "Bear in mind that it poses a serious risk.",
          answers: ["Bear in mind that it poses a serious risk.", "Bear in mind that it poses a serious risk"],
          feedback: fb("bear_in_mind → [베어린마인드].", "BEAR in MIND | that it POSes a SErious RISK", "연음 듣기.", "Keep in mind.", "명심해."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:collocation-chunks"], prompt: "Why do fluent speakers say collocations as chunks?",
          options: [
            { text: "They store them as single units, so they come out quickly and smoothly.", why: "정답." },
            { text: "Because collocations have no meaning", why: "연어에도 뜻이 있습니다. 덩어리로 기억하기 때문에 끊지 않고 빠르게 나오는 것입니다." },
            { text: "To speak more slowly", why: "오히려 더 빨라집니다." },
          ],
          answer: 0,
          feedback: fb("덩어리로 저장 → 빠른 인출.", "raise_awareness → [레이저웨어니스]", "단어 사이를 띄우지 않기.", "take_a_break → [테이커브레익]", "쉬다"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:collocation-chunks", "speaking"],
          target: "It was a narrow escape, but it raised awareness of the problem.",
          feedback: fb("a NARrow esCAPE | RAISED aWAREness.", "it was a NARrow esCAPE | but it RAISED aWAREness of the PROBlem", "raised_awareness 연결.", "a narrow escape", "구사일생"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "choose", tags: ["pron:collocation-chunks", "listening"],
          audio: "They're conducting research into renewable energy.",
          options: ["They're conducting research into renewable energy.", "They're conducting a search into renewable energy.", "They conduct a research in renewable energy."], answers: ["They're conducting research into renewable energy."],
          feedback: fb("research는 불가산 (a ✗).", "they're conDUCTing reSEARCH into reNEWable ENergy", "research 강세는 영 /rɪˈsɜːtʃ/ 미 /ˈriːsɜːrtʃ/도.", "do research", "연구하다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Describe nuance", titleKo: "말하기: 뉘앙스 설명",
      objective: "비슷한 단어의 차이(frank vs blunt, persistent vs stubborn)를 예를 들어 설명하고, 상황에 맞는 단어를 골라 사람이나 사물을 정확하게 묘사합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:connotation"],
          target: "Persistent sounds positive, but stubborn usually sounds negative.",
          feedback: fb("대조 강세.", "perSIStent sounds POSitive | but STUBborn usually sounds NEGative", "but 앞 쉼.", "frank vs blunt", "솔직한 vs 무뚝뚝한"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:assertive"],
          target: "Friend: What's the difference between 'assertive' and 'pushy'?", promptKo: "두 단어의 차이를 긍정/부정 뉘앙스로 설명하세요. (positive / negative 또는 whereas / but 사용)",
          requirements: [
            { pattern: "\\bassertive\\b", label: "assertive" },
            { pattern: "\\bpushy\\b", label: "pushy" },
            { pattern: "\\b(positive|negative|whereas|while|but)\\b", label: "대조" },
          ],
          feedback: fb("둘 다 적극적이지만 뉘앙스가 다름.", "Assertive is positive: you say what you want confidently. Pushy is negative: you put too much pressure on people.", "콜론으로 설명.", "whereas = 반면에", "대조 접속사"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:economical"],
          target: "Friend: Is it rude to call someone 'cheap'?", promptKo: "cheap 대신 쓸 수 있는 더 긍정적인 단어(economical, frugal, careful with money 등)를 제안하세요.",
          requirements: [
            { pattern: "\\b(economical|frugal|careful with money|thrifty|sensible)\\b", label: "긍정적 대안" },
          ],
          feedback: fb("부정적 → 긍정적 단어.", "It can be. If you want to sound positive, you could say she's careful with money or frugal.", "could say로 제안.", "a stingy person", "인색한 사람"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:adverb-adjective-collocations"],
          target: "Friend: How would you describe your best friend?", promptKo: "부사-형용사 연어(deeply loyal, highly intelligent, utterly reliable 등)를 하나 이상 써서 묘사하세요.",
          requirements: [
            { pattern: "\\b(deeply|highly|utterly|incredibly|remarkably|fiercely|genuinely|totally|completely|perfectly|thoroughly) [a-z]+\\b", label: "부사 + 형용사" },
          ],
          feedback: fb("자연스러운 부사-형용사 연어.", "She's fiercely loyal and genuinely funny, but she can be a bit stubborn.", "fiercely loyal.", "highly intelligent", "매우 지적인"),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:persistent"],
          target: "Friend: My manager keeps asking the client until they reply. Is that good?", promptKo: "persistent와 stubborn 중 어울리는 말을 골라 이유와 함께 답하세요.",
          requirements: [
            { pattern: "\\b(persistent|persistence|stubborn)\\b", label: "persistent / stubborn" },
          ],
          feedback: fb("목표를 향한 끈기 = persistent.", "That sounds persistent rather than stubborn. She keeps trying to reach a goal, which is usually a good thing.", "rather than으로 대조.", "persistent rain", "끈질기게 오는 비"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Near-synonyms", titleKo: "유의어 구별",
      objective: "뜻은 비슷하지만 뉘앙스가 다른 단어 쌍(assertive/pushy, persistent/stubborn, economical/stingy)을 구별합니다.",
      vocabIds: ["assertive", "pushy", "persistent", "stubborn", "economical", "stingy"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:pushy"], prompt: "The salesman wouldn't let us leave until we agreed to buy something. He was very ___.",
          options: [
            { text: "pushy", why: "정답. 지나치게 밀어붙이는 (부정)." },
            { text: "assertive", why: "assertive는 긍정적인 자기주장입니다." },
            { text: "economical", why: "절약하는이라는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("pushy = 강요하는 (부정).", "He was very pushy.", "assertive = 당당한 (긍정).", "Don't be pushy.", "너무 밀어붙이지 마."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:assertive"], sentence: "In the job interview, try to be ___: speak clearly and explain what you can offer.",
          answers: ["assertive", "confident"], traps: { pushy: "pushy는 부정적입니다.", aggressive: "aggressive는 공격적이라는 부정적 뜻입니다." },
          feedback: fb("assertive = 당당하게 자기 의견을 말하는.", "Try to be assertive.", "명사 assertiveness.", "assertiveness training", "자기주장 훈련"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:stubborn"], prompt: "Even when everyone showed him the map, he refused to admit he was wrong. He's so ___.",
          options: [
            { text: "stubborn", why: "정답. 고집 센 (부정)." },
            { text: "persistent", why: "persistent는 목표를 향한 끈기(긍정)." },
            { text: "economical", why: "economical은 '알뜰한'입니다. 틀린 것을 인정하지 않는 고집은 stubborn입니다." },
          ],
          answer: 0,
          feedback: fb("stubborn = 고집불통.", "He's so stubborn.", "as stubborn as a mule.", "a stubborn stain", "잘 안 지워지는 얼룩"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:economical"], sentence: "This car is very economic. It uses very little fuel.",
          answers: ["This car is very economical. It uses very little fuel", "This car is very economical. It uses very little fuel."],
          feedback: fb("economical = 경제적인(절약되는), economic = 경제의.", "This car is very economical.", "economic growth (경제 성장).", "economic policy", "경제 정책"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:persistent"], sentence: "Thanks to her ___ efforts, the charity finally got the funding it needed.",
          answers: ["persistent", "determined", "tireless"], traps: { stubborn: "stubborn은 부정적 뉘앙스입니다.", persisting: "형용사 persistent." },
          feedback: fb("persistent = 끈기 있는 (긍정).", "Thanks to her persistent efforts, …", "persistent cough = 계속되는 기침.", "a persistent problem", "지속되는 문제"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:stingy"], ko: "그는 부자인데도 팁을 줄 때는 인색하다.",
          words: ["He's", "rich,", "but", "he's", "stingy", "when", "it", "comes", "to", "tipping"], answers: ["He's rich, but he's stingy when it comes to tipping"],
          feedback: fb("stingy = 인색한 (부정).", "He's stingy when it comes to tipping.", "when it comes to = ~에 관해서는.", "mean (영) = 인색한", "인색한"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:assertive", "vocab:pushy"], source: "자기주장이 강한 것과 강압적인 것은 다르다.",
          answers: ["Being assertive is different from being pushy", "Being assertive is not the same as being pushy", "There is a difference between being assertive and being pushy", "Being assertive isn't the same as being pushy", "Being assertive is different to being pushy"],
          feedback: fb("동명사 비교.", "Being assertive is different from being pushy.", "different from.", "not the same as", "~와 같지 않은"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Adverb–adjective collocations", titleKo: "부사-형용사 연어",
      objective: "highly unlikely, deeply concerned, bitterly disappointed, fully aware, painfully slow처럼 자연스러운 부사-형용사 조합을 익혀 very를 대신하고 표현을 정밀하게 만듭니다.",
      grammarTopicId: "adverb-adjective-collocations",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:adverb-adjective-collocations"], prompt: "I am ___ aware of the risks, but I still want to try.",
          options: [
            { text: "fully", why: "정답. fully aware." },
            { text: "highly", why: "highly aware는 덜 자연스럽습니다." },
            { text: "bitterly", why: "bitterly는 disappointed, cold 등과 어울립니다." },
          ],
          answer: 0,
          feedback: fb("fully aware / well aware.", "I am fully aware of the risks.", "be aware of.", "well aware", "잘 알고 있는"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:adverb-adjective-collocations"], sentence: "The internet connection here is ___ slow. It took ten minutes to send one photo.",
          answers: ["painfully", "incredibly", "extremely", "really", "frustratingly"], traps: { pain: "부사 painfully.", bitterly: "bitterly slow는 쓰지 않습니다." },
          feedback: fb("painfully slow = 답답할 정도로 느린.", "The connection is painfully slow.", "painfully shy도 자주.", "painfully obvious", "뻔히 보이는"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:adverb-adjective-collocations"], sentence: "It is strongly unlikely that he will come.",
          answers: ["It is highly unlikely that he will come", "It's highly unlikely that he will come", "It is very unlikely that he will come", "It is extremely unlikely that he will come"],
          feedback: fb("highly unlikely.", "It is highly unlikely that he will come.", "strongly는 동사와 (strongly recommend).", "highly likely", "매우 가능성 높은"),
        },
        {
          id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:adverb-adjective-collocations"], prompt: "Which collocation is natural?",
          options: [
            { text: "deeply concerned", why: "정답." },
            { text: "heavily concerned", why: "heavily는 concerned와 쓰지 않습니다." },
            { text: "strongly concerned", why: "한국어 '강하게'를 옮긴 말이지만 함께 쓰지 않습니다. concerned는 deeply와 짝입니다." },
          ],
          answer: 0,
          feedback: fb("deeply + 감정 형용사.", "We are deeply concerned about the situation.", "deeply moved / grateful.", "deeply grateful", "깊이 감사하는"),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:adverb-adjective-collocations"], instruction: "Replace 'very' with a stronger, natural adverb.", source: "The two plans are very different.",
          answers: ["The two plans are completely different", "The two plans are entirely different", "The two plans are totally different", "The two plans are fundamentally different", "The two plans are radically different", "The two plans are strikingly different"],
          feedback: fb("very different → completely / fundamentally different.", "The two plans are completely different.", "fundamentally = 근본적으로.", "radically different", "근본적으로 다른"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:adverb-adjective-collocations"], ko: "그 결과는 놀라울 정도로 비슷했다.",
          words: ["The", "results", "were", "remarkably", "similar"], answers: ["The results were remarkably similar"],
          feedback: fb("remarkably similar.", "The results were remarkably similar.", "strikingly similar도 가능.", "remarkably well", "놀라울 만큼 잘"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:adverb-adjective-collocations"], source: "우리는 그 결과에 몹시 실망했다.",
          answers: ["We were bitterly disappointed with the result", "We were bitterly disappointed by the result", "We were deeply disappointed with the result", "We were bitterly disappointed with the results", "We were deeply disappointed by the result", "We were bitterly disappointed at the result"],
          feedback: fb("bitterly / deeply disappointed.", "We were bitterly disappointed with the result.", "disappointed with/by/at.", "sorely disappointed", "몹시 실망한"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: word choice in reviews", titleKo: "읽기: 리뷰 속 단어 선택",
      objective: "같은 호텔에 대한 연습용 가상 리뷰 두 편을 비교하며, 같은 사실이 단어 선택(compact/tiny, frank/blunt, modest/cheap)에 따라 어떻게 다르게 전달되는지 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:connotation"], passage: REVIEWS, question: "Which pair describes the room size with different attitudes?",
          options: [
            { text: "compact / tiny", why: "정답. 긍정적 vs 부정적." },
            { text: "spotless / basic", why: "청결과 아침 식사에 대한 말입니다." },
            { text: "central / dark", why: "위치와 방 밝기입니다." },
          ],
          answer: 0,
          feedback: fb("같은 사실, 다른 함축.", "'Compact' and 'tiny' … refer to the same reality", "compact = 아담한 (긍정).", "a compact car", "소형차"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:connotation"], passage: REVIEWS, question: "How does Review B describe the owner's directness?",
          options: [
            { text: "blunt", why: "정답. 무뚝뚝하고 퉁명스러운 (부정)." },
            { text: "frank", why: "그건 Review A의 단어입니다." },
            { text: "passionate", why: "A가 가족을 묘사한 단어입니다." },
          ],
          answer: 0,
          feedback: fb("frank(긍정) vs blunt(부정).", "the owner was rather blunt", "rather + 부정어 = 꽤.", "a blunt answer", "퉁명스러운 대답"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: REVIEWS, question: "What do both reviews agree about?",
          options: [
            { text: "The facts: a small old building, a noisy bar, simple breakfast and low prices", why: "정답." },
            { text: "That the hotel is luxurious", why: "둘 다 그렇게 말하지 않습니다." },
            { text: "That they would both return", why: "B는 다시 오지 않겠다고 합니다." },
          ],
          answer: 0,
          feedback: fb("사실 vs 태도 구별.", "What is interesting is how much the two reviews agree on the facts.", "Wh-cleft로 핵심 제시.", "agree on the facts", "사실에 동의하다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:conduct-research"], passage: REVIEWS, question: "Which detail does Review A include that Review B leaves out?",
          options: [
            { text: "The owner offered a quieter room and the bread came from a local bakery.", why: "정답." },
            { text: "The bar was noisy.", why: "시끄러운 바는 B도 말합니다(the noise from the bar next door). A에만 있는 것은 더 조용한 방 제안과 동네 빵집의 빵입니다." },
            { text: "The hotel is cheap.", why: "가격이 낮다는 점은 A도 modest로 말했습니다. A에만 있는 것은 더 조용한 방 제안과 동네 빵집의 빵입니다." },
          ],
          answer: 0,
          feedback: fb("선택적 정보 = 관점.", "offered us a quieter room … fresh bread from a local bakery", "leave out = 빼다.", "Don't leave anything out.", "아무것도 빼먹지 마."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:connotation"], passage: REVIEWS, question: "'You get what you pay for' in Review B suggests that ___.",
          options: [
            { text: "the low price explains the low quality", why: "정답. 싼 게 비지떡." },
            { text: "the hotel is excellent value", why: "칭찬이 아니라 '싼 게 비지떡'이라는 뜻입니다. 바로 뒤에 다시 묵지 않겠다고 했습니다." },
            { text: "the writer paid too much", why: "돈을 많이 냈다는 말이 아닙니다. 호텔은 cheap이고, 그만큼 질도 낮다는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("관용 표현의 함축.", "The hotel is cheap, but you get what you pay for.", "부정적 평가.", "good value for money", "가격 대비 좋은"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: REVIEWS, question: "What does the final paragraph advise readers to do?",
          options: [
            { text: "Notice word choices and ask what details are missing", why: "정답." },
            { text: "Always trust positive reviews", why: "좋은 후기를 무조건 믿으라는 말은 없습니다. A careful reader learns to 뒤가 조언입니다." },
            { text: "Avoid small hotels", why: "작은 호텔을 피하라는 말은 없습니다. 단어 선택을 살피고 빠진 내용을 물으라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("비판적 읽기.", "A careful reader learns to notice these choices — and to ask which details each writer has decided to leave out.", "대시 뒤 추가 조언.", "read between the lines", "행간을 읽다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a vocabulary podcast", titleKo: "듣기: 어휘 팟캐스트",
      objective: "연습용 가상 어휘 팟캐스트에서 진행자가 연어와 유의어의 차이를 설명하는 것을 듣고, 예문과 설명을 정확히 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:adjective-noun-collocations"],
          audio: "Today's tip: we say 'heavy rain' and 'strong wind', but never 'strong rain'.",
          options: ["'Heavy rain' is correct; 'strong rain' is not.", "'Strong rain' is correct.", "Both are equally natural."], answers: ["'Heavy rain' is correct; 'strong rain' is not."],
          feedback: fb("heavy rain / strong wind.", "we say 'heavy rain' and 'strong wind', but never 'strong rain'", "날씨 연어.", "a light breeze", "산들바람"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:meet-a-deadline"],
          audio: "You can meet a deadline, miss a deadline or extend a deadline.",
          answers: ["You can meet a deadline, miss a deadline or extend a deadline.", "You can meet a deadline, miss a deadline or extend a deadline", "You can meet a deadline, miss a deadline, or extend a deadline"],
          feedback: fb("deadline의 동사 연어 3개.", "meet / miss / extend a deadline", "set a deadline도.", "set a deadline", "마감을 정하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:connotation"],
          audio: "If you call someone 'slim', it's a compliment. If you call them 'skinny', it might not be.",
          options: ["'Slim' is positive; 'skinny' can be negative.", "'Skinny' is always a compliment.", "They mean exactly the same."], answers: ["'Slim' is positive; 'skinny' can be negative."],
          feedback: fb("slim(긍정) vs skinny(부정 가능).", "'slim' … a compliment … 'skinny', it might not be", "compliment = 칭찬.", "thin (중립)", "마른"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:adverb-adjective-collocations"],
          audio: "Instead of 'very sure', try 'absolutely certain'.",
          answers: ["Instead of 'very sure', try 'absolutely certain'.", "Instead of very sure, try absolutely certain", "Instead of 'very sure', try 'absolutely certain'"],
          feedback: fb("very 대신 자연스러운 연어.", "absolutely certain", "certain은 정도 강조에 absolutely.", "absolutely right", "전적으로 옳은"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:draw-a-conclusion"],
          audio: "Learners often say 'make a conclusion', but native speakers usually 'draw' or 'reach' one.",
          options: ["Use 'draw' or 'reach' with 'conclusion'.", "Use 'make' with 'conclusion'.", "Use 'do' with 'conclusion'."], answers: ["Use 'draw' or 'reach' with 'conclusion'."],
          feedback: fb("draw / reach a conclusion.", "native speakers usually 'draw' or 'reach' one", "come to a conclusion도 가능.", "come to a conclusion", "결론에 이르다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:adjective-noun-collocations"],
          target: "Host: Can you give our listeners an example of a useful collocation?", promptKo: "유용한 연어 하나를 예문과 함께 소개하세요. (예: heavy traffic, meet a deadline, raise awareness)",
          requirements: [
            { pattern: "\\b(heavy (traffic|rain)|strong (coffee|wind)|meet (a|the) deadline|raise awareness|draw (a|any) conclusion|pose a (threat|risk)|bear in mind|highly (unlikely|recommended|successful)|deeply (concerned|moved)|bitterly disappointed|conduct research|narrow escape|fully aware)\\b", label: "연어 사용" },
          ],
          feedback: fb("연어 + 예문.", "A useful one is 'raise awareness'. For example, the campaign raised awareness of plastic pollution.", "For example로 예문.", "For instance, …", "예를 들어, …"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: rewrite with precise words", titleKo: "쓰기: 정확한 어휘로 고쳐 쓰기",
      objective: "big, very, good, make, do 같은 일반적인 단어가 많은 단락을 정확한 연어와 뉘앙스가 맞는 단어로 고쳐 써서 C1 수준의 어휘로 다듬습니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:adjective-noun-collocations"], prompt: "Which is the most precise version of 'The company had a very big problem'?",
          options: [
            { text: "The company faced a serious crisis.", why: "정답. face + serious crisis." },
            { text: "The company had a very very big problem.", why: "반복은 정밀하지 않습니다." },
            { text: "The company did a big problem.", why: "do a problem은 틀립니다." },
          ],
          answer: 0,
          feedback: fb("일반 어휘 → 정확한 연어.", "The company faced a serious crisis.", "face a problem / crisis.", "face a challenge", "도전에 직면하다"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "vocab:conduct-research"], instruction: "Rewrite using more precise collocations: 'do' → 'conduct', 'get' → 'reach'.", source: "They did some research and got a conclusion.",
          answers: ["They conducted some research and reached a conclusion", "They conducted research and reached a conclusion", "They conducted some research and reached a conclusion."],
          feedback: fb("conduct research / reach a conclusion.", "They conducted some research and reached a conclusion.", "격식 연어.", "carry out research", "연구를 수행하다"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:adjective-noun-collocations", "grammar:adverb-adjective-collocations"],
          prompt: "Rewrite this paragraph (100–140 words) using precise collocations: 'Our city has a very big traffic problem. There are many cars, and in the morning the traffic is very strong. This makes a big danger to the environment. The government did some research, and it made the conclusion that people should use public transport. I think this is a very good idea, but the price of the bus is very expensive.'",
          promptKo: "위 단락을 100~140단어로 다시 쓰세요. 형용사-명사 연어(heavy traffic, high price 등), 동사-명사 연어(pose a threat, conduct research, reach/draw a conclusion 등), 부사-형용사 연어(highly, deeply, fully 등)를 각각 한 번 이상 쓰고, very는 두 번 이하로만 쓰세요.",
          minWords: 100,
          requirements: [
            { pattern: "\\b(heavy traffic|high (price|cost|fare)s?|serious (problem|threat|risk)|major (problem|issue|challenge)|significant (problem|impact))\\b", label: "형용사-명사 연어" },
            { pattern: "\\b(pose[sd]? a (serious |major |significant )?(threat|risk|danger)|conduct(ed|s)? (research|a study)|(reach|reached|draw|drew|drawn) (a|the) conclusion|raise[sd]? awareness)\\b", label: "동사-명사 연어" },
            { pattern: "\\b(highly|deeply|fully|bitterly|painfully|remarkably|entirely|completely|fundamentally|prohibitively|increasingly) [a-z]+\\b", label: "부사-형용사 연어" },
          ],
          sample: "Our city faces a serious problem with traffic. The number of cars on the roads has risen sharply, and during the morning rush hour the traffic is extremely heavy. Apart from wasting time, this congestion poses a significant threat to the environment, as exhaust fumes contribute to poor air quality. Last year, the city council conducted research into the issue and reached the conclusion that more people should be encouraged to use public transport. In principle, this is a highly sensible proposal. However, bus fares are currently prohibitively expensive for many low-income families, so the plan is unlikely to succeed unless the council also lowers the cost of public transport. If it does, the city could become noticeably cleaner and far less congested.",
          feedback: fb("일반 단어 → 정밀한 연어.", "this congestion poses a significant threat to the environment", "very 대신 extremely, highly 등.", "prohibitively expensive", "엄두를 못 낼 만큼 비싼"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Connotation", titleKo: "함축 의미",
      objective: "같은 대상을 가리키는 단어라도 긍정·중립·부정의 함축(slim/thin/skinny, confident/arrogant)이 다르다는 것을 이해하고, 목적에 맞는 단어를 선택합니다.",
      grammarTopicId: "connotation",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:connotation"], prompt: "Which word has the most POSITIVE connotation for a person who saves money?",
          options: [
            { text: "thrifty", why: "정답. 알뜰한 (긍정)." },
            { text: "stingy", why: "stingy는 '인색한'으로 돈을 안 쓰는 것을 나쁘게 보는 말입니다. 좋게 말하면 thrifty(알뜰한)입니다." },
            { text: "cheap", why: "사람에게 쓰면 쩨쩨한 (부정)." },
          ],
          answer: 0,
          feedback: fb("thrifty / frugal (긍정) ↔ stingy / cheap (부정).", "My grandmother was very thrifty.", "같은 행동, 다른 평가.", "a thrifty shopper", "알뜰한 쇼핑객"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:connotation"], sentence: "I wouldn't call him arrogant; he's just very ___. He knows he's good at his job. (긍정적인 말)",
          answers: ["confident", "self-assured", "self-confident"], traps: { proud: "proud는 맥락에 따라 오만하다는 뜻도 됩니다.", arrogance: "형용사가 필요합니다." },
          feedback: fb("arrogant(부정) → confident(긍정).", "He's just very confident.", "같은 특성을 긍정적으로.", "self-assured", "자신감 있는"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:connotation"], sentence: "Congratulations on your new house! It's so tiny and old.",
          answers: ["Congratulations on your new house! It's so cosy and full of character", "Congratulations on your new house! It's so cosy and charming", "Congratulations on your new house! It's so compact and charming", "Congratulations on your new house! It's so cosy"],
          feedback: fb("축하 맥락에는 긍정 함축.", "It's so cosy and full of character.", "tiny / old → cosy / charming.", "full of character", "개성이 넘치는"),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:connotation"], prompt: "A journalist who supports a protest calls the people 'demonstrators'. A critic might call them ___.",
          options: [
            { text: "a mob", why: "정답. 부정적 함축 (폭도)." },
            { text: "citizens", why: "citizens는 '시민'이라는 중립적인 말입니다. 비판하는 사람은 '폭도'라는 느낌의 a mob을 씁니다." },
            { text: "campaigners", why: "campaigners는 목적을 위해 활동하는 사람이라는 좋은 느낌입니다. 비판적인 말은 a mob입니다." },
          ],
          answer: 0,
          feedback: fb("단어 선택 = 관점.", "demonstrators (중립) / campaigners (긍정) / a mob (부정)", "뉴스 읽기에서 중요.", "freedom fighter vs rebel", "자유 투사 vs 반군"),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:connotation"], instruction: "Rewrite the sentence to sound positive.", source: "Our new manager is bossy and nosy.",
          answers: ["Our new manager is decisive and takes a real interest in our work", "Our new manager is confident and interested in what we do", "Our new manager is assertive and takes an interest in our work", "Our new manager is decisive and curious", "Our new manager is assertive and attentive"],
          feedback: fb("bossy → decisive/assertive, nosy → interested/curious.", "Our new manager is decisive and takes a real interest in our work.", "같은 행동을 긍정적으로.", "curious (긍정) / nosy (부정)", "호기심 많은 / 참견하는"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:connotation"], ko: "그 단어는 중립적으로 보이지만 부정적인 함축이 있다.",
          words: ["The", "word", "seems", "neutral,", "but", "it", "has", "negative", "connotations"], answers: ["The word seems neutral, but it has negative connotations"],
          feedback: fb("have negative / positive connotations.", "The word has negative connotations.", "보통 복수 connotations.", "positive connotations", "긍정적 함축"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:connotation"], source: "'날씬한'은 칭찬이지만 '비쩍 마른'은 칭찬이 아닐 수도 있다.",
          answers: ["'Slim' is a compliment, but 'skinny' may not be", "Slim is a compliment, but skinny may not be", "'Slim' is a compliment, but 'skinny' might not be", "'Slim' is a compliment but 'skinny' may not be", "Slim is a compliment but skinny might not be"],
          feedback: fb("slim vs skinny.", "'Slim' is a compliment, but 'skinny' may not be.", "생략: may not be (a compliment).", "thin (중립)", "마른"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 4 exam", titleKo: "4단원 시험",
      objective: "C1 4단원의 동사-명사·형용사-명사·부사-형용사 연어, 유의어 구별, 함축 의미, 연어 덩어리 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:pose-a-threat"], prompt: "Cyber attacks ___ a growing risk to small businesses.",
          options: [
            { text: "pose", why: "정답." },
            { text: "do", why: "do a risk ✗." },
            { text: "raise up", why: "raise up은 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("pose a risk.", "Cyber attacks pose a growing risk.", "pose a threat / challenge.", "pose a challenge", "도전 과제를 제기하다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:adverb-adjective-collocations"], sentence: "It is ___ unlikely that the meeting will finish on time.",
          answers: ["highly", "very", "extremely"], traps: { strongly: "strongly unlikely는 쓰지 않습니다.", deeply: "deeply unlikely는 쓰지 않습니다." },
          feedback: fb("highly unlikely.", "It is highly unlikely.", "highly + likely/unlikely.", "highly probable", "매우 가능성 높은"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:adjective-noun-collocations"], sentence: "There was a strong rain last night.",
          answers: ["There was heavy rain last night", "There was a heavy rain last night", "It rained heavily last night"],
          feedback: fb("heavy rain.", "There was heavy rain last night.", "strong wind와 구별.", "a heavy shower", "세찬 소나기"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:persistent", "vocab:stubborn"], prompt: "'She's ___ — she never gives up on her goals. Her brother is just ___ — he never admits he's wrong.'",
          options: [
            { text: "persistent / stubborn", why: "정답." },
            { text: "stubborn / persistent", why: "뉘앙스가 바뀌었습니다." },
            { text: "economical / pushy", why: "문맥에 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("persistent(긍정) / stubborn(부정).", "She's persistent. Her brother is just stubborn.", "just = 그냥 (부정적 평가).", "as stubborn as a mule", "황소고집"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:economical"], sentence: "Hybrid cars are more ___ to run than ordinary cars.",
          answers: ["economical", "efficient"], traps: { economic: "economic = 경제의. 절약되는 = economical.", stingy: "사람에게 쓰는 부정적 단어입니다." },
          feedback: fb("economical to run.", "Hybrid cars are more economical to run.", "economic growth와 구별.", "fuel-efficient", "연비가 좋은"),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:connotation"], instruction: "Replace the negative word with a positive one.", source: "Her new flat is tiny.",
          answers: ["Her new flat is compact", "Her new flat is cosy", "Her new flat is cozy", "Her new flat is snug"],
          feedback: fb("tiny → compact / cosy.", "Her new flat is compact.", "함축 바꾸기.", "a cosy café", "아늑한 카페"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:collocation-chunks"],
          audio: "We need to raise awareness and meet the deadline.",
          options: ["We need to raise awareness and meet the deadline.", "We need to rise awareness and meet the deadline.", "We need to raise a warning and meet the deadline."], answers: ["We need to raise awareness and meet the deadline."],
          feedback: fb("raise_awareness → [레이저웨어니스].", "we need to RAISE aWAREness | and MEET the DEADline", "연음 구별.", "raise a question", "질문을 제기하다"),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: REVIEWS, question: "Review A describes the prices as ___.",
          options: [
            { text: "modest", why: "정답." },
            { text: "cheap", why: "cheap은 B가 쓴 단어입니다. A는 같은 가격을 The prices are modest라고 좋게 말했습니다." },
            { text: "expensive", why: "두 리뷰 모두 저렴하다고 합니다." },
          ],
          answer: 0,
          feedback: fb("modest(긍정) vs cheap(부정 가능).", "The prices are modest for such a central location.", "modest = 적당한, 소박한.", "a modest salary", "많지 않은 급여"),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:collocation-chunks", "speaking"],
          target: "Bear in mind that it's highly unlikely to happen.",
          feedback: fb("BEAR in MIND | HIGHly unLIKEly.", "BEAR in MIND | that it's HIGHly unLIKEly to HAPpen", "덩어리로 말하기.", "bear_in_mind", "명심하다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:draw-a-conclusion", "grammar:adjective-noun-collocations"], source: "이 작은 표본으로 확고한 결론을 내리기는 어렵다.",
          answers: ["It is difficult to draw firm conclusions from this small sample", "It's difficult to draw firm conclusions from this small sample", "It is hard to draw firm conclusions from this small sample", "It is difficult to draw a firm conclusion from this small sample", "It is difficult to reach firm conclusions from this small sample", "It's hard to draw firm conclusions from such a small sample"],
          feedback: fb("draw firm conclusions from.", "It is difficult to draw firm conclusions from this small sample.", "firm = 확고한.", "a firm decision", "확고한 결정"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "adjective-noun-collocations",
      level: "C1",
      title: "Adjective–noun collocations",
      titleKo: "형용사-명사 연어 (heavy traffic, strong coffee, high price)",
      concept:
        "연어(collocation)란 원어민이 습관적으로 함께 쓰는 단어 조합입니다. 문법적으로는 다른 형용사도 가능해 보이지만, 실제로는 특정 조합만 자연스럽습니다. 예를 들어 '많은 교통'은 heavy traffic, '진한 커피'는 strong coffee, '높은 가격'은 high price입니다. 연어를 정확히 쓰면 C1 수준의 자연스럽고 정밀한 영어가 됩니다.",
      structure: {
        formulas: [
          "heavy + traffic / rain / smoker / workload",
          "strong + coffee / wind / accent / argument / evidence",
          "high / low + price / cost / level / standard",
          "serious / major / significant + problem / risk / impact",
          "narrow + escape / victory / majority",
        ],
        parts: [
          { label: "heavy", ko: "양이 많거나 정도가 심한 것" },
          { label: "strong", ko: "농도·힘·설득력" },
          { label: "high / low", ko: "가격, 수준, 비율" },
          { label: "major / serious", ko: "격식 있는 글에서 big 대신" },
        ],
        wordOrder: "형용사는 명사 앞에 오고, 부사로 강도를 조절할 수 있습니다: 'extremely heavy traffic'. 같은 명사도 반대 의미의 짝이 정해져 있습니다: heavy/light traffic, strong/weak coffee, high/low price. 서술 용법으로 바꿀 때도 연어를 유지합니다: 'The traffic was heavy.'",
      },
      explanation: [
        {
          heading: "왜 연어가 중요한가",
          body:
            "한국어 화자는 한국어 표현을 그대로 옮겨 'many traffic', 'strong rain', 'expensive price'처럼 말하기 쉽습니다. 문법적으로 완전히 틀린 것은 아니더라도 원어민에게는 어색하게 들리고, 영어 실력이 실제보다 낮아 보이게 만듭니다. 반대로 heavy traffic, torrential rain, a high price처럼 연어를 정확하게 쓰면 짧은 문장에서도 자연스러움과 정밀함이 드러납니다. 시험에서도 C1 수준의 어휘 평가는 단어를 얼마나 많이 아느냐보다 얼마나 자연스럽게 조합하느냐에 더 큰 비중을 둡니다. 따라서 새 명사를 배울 때는 함께 쓰는 형용사와 동사를 덩어리로 같이 외우는 것이 가장 효과적입니다.",
        },
        {
          heading: "자주 틀리는 연어",
          body:
            "price는 expensive나 cheap이 아니라 high나 low와 씁니다: 'The price is high.' 물건 자체가 expensive입니다: 'The bag is expensive.' rain, snow, traffic, smoker는 heavy와 어울리고 strong과는 어울리지 않습니다. 반대로 wind, coffee, tea, accent, argument는 strong과 어울립니다. mistake는 big보다 serious, major, costly, common과 자주 쓰입니다. chance, possibility는 high보다 good, strong, slim(낮은)과 씁니다: 'There's a slim chance.' risk는 high/low와 serious 모두 가능합니다. 이처럼 규칙으로 설명하기 어려운 경우가 많기 때문에, 사전의 연어 정보나 실제 글에서 자주 보이는 조합을 꾸준히 모아 두는 습관이 필요합니다.",
        },
        {
          heading: "격식과 정밀함",
          body:
            "big, good, bad 같은 기본 형용사는 대화에서는 괜찮지만 격식 있는 글에서는 막연하게 들립니다. 이때 명사에 맞는 정밀한 형용사를 쓰면 글의 수준이 올라갑니다. 'a big problem' → 'a serious / major / pressing problem', 'a good result' → 'an encouraging / impressive result', 'a bad effect' → 'an adverse / harmful effect', 'big changes' → 'significant / radical / sweeping changes'. 또 같은 명사라도 형용사에 따라 뉘앙스가 바뀝니다. 'a narrow victory'는 아슬아슬한 승리, 'a convincing victory'는 압도적인 승리입니다. 연어를 고를 때는 정확한 의미, 격식 수준, 그리고 긍정·부정의 함축을 함께 고려해야 합니다.",
        },
      ],
      examples: [
        { en: "We got stuck in heavy traffic.", ko: "우리는 심한 교통 체증에 갇혔다.", note: "heavy traffic" },
        { en: "She speaks with a strong Scottish accent.", ko: "그녀는 강한 스코틀랜드 억양으로 말한다.", note: "strong accent" },
        { en: "House prices are extremely high in the capital.", ko: "수도의 집값은 매우 높다.", note: "high price" },
        { en: "Climate change is a major threat to food security.", ko: "기후 변화는 식량 안보에 대한 중대한 위협이다.", note: "major threat" },
        { en: "The party won by a narrow majority.", ko: "그 정당은 근소한 과반으로 이겼다.", note: "narrow majority" },
        { en: "There's only a slim chance of rain today.", ko: "오늘 비가 올 가능성은 매우 낮다.", note: "slim chance" },
      ],
      mistakes: [
        { wrong: "The price is very expensive.", right: "The price is very high.", why: "price는 high/low." },
        { wrong: "There was strong rain all day.", right: "There was heavy rain all day.", why: "rain은 heavy." },
        { wrong: "He made a big mistake in the report.", right: "He made a serious mistake in the report.", why: "격식 있는 글에서는 serious/major." },
      ],
      comparison: {
        title: "한국어 직역 vs 자연스러운 연어",
        headers: ["직역 (어색함)", "연어 (자연스러움)"],
        rows: [
          { a: "many traffic", b: "heavy traffic" },
          { a: "thick coffee", b: "strong coffee" },
          { a: "expensive price", b: "high price" },
          { a: "big rain", b: "heavy / torrential rain" },
          { a: "small chance", b: "slim chance" },
        ],
        summary: "명사를 배울 때 함께 쓰는 형용사를 덩어리로 익히고, 격식 글에서는 big/good 대신 정밀한 형용사를.",
      },
    },
    {
      id: "adverb-adjective-collocations",
      level: "C1",
      title: "Adverb–adjective collocations",
      titleKo: "부사-형용사 연어 (highly unlikely, deeply concerned)",
      concept:
        "very는 거의 모든 형용사와 쓸 수 있지만, 원어민은 형용사마다 더 잘 어울리는 강조 부사를 씁니다. highly unlikely, deeply concerned, bitterly disappointed, fully aware, painfully slow, remarkably similar 같은 부사-형용사 연어를 쓰면 표현이 정밀해지고 수준이 높아집니다.",
      structure: {
        formulas: [
          "highly + likely / unlikely / successful / recommended / qualified",
          "deeply + concerned / moved / grateful / disappointed / rooted",
          "bitterly + disappointed / cold / opposed",
          "fully / well + aware",
          "completely / entirely / fundamentally + different",
          "painfully + slow / shy / obvious",
        ],
        parts: [
          { label: "highly", ko: "평가·가능성·자격" },
          { label: "deeply", ko: "감정·신념" },
          { label: "bitterly", ko: "실망·추위·반대 (부정적)" },
          { label: "fully / well", ko: "인식(aware)" },
        ],
        wordOrder: "부사는 형용사 바로 앞에 옵니다: 'deeply concerned'. 명사구 안에서도 마찬가지입니다: 'a highly successful company'. 동사를 꾸미는 strongly(strongly recommend, strongly agree)와 형용사를 꾸미는 highly(highly recommended)를 구별하세요.",
      },
      explanation: [
        {
          heading: "very를 대신하는 이유",
          body:
            "'I was very disappointed.'는 문법적으로 완벽하지만 특별한 인상을 주지 못합니다. 'I was bitterly disappointed.'는 실망의 쓰라림까지 전달합니다. 'It's very unlikely.'보다 'It's highly unlikely.'가 더 격식 있고 단정적으로 들립니다. 이처럼 형용사에 맞는 부사를 고르면 감정의 종류와 강도를 정밀하게 표현할 수 있습니다. 특히 에세이, 보고서, 공식 이메일에서는 very를 반복하면 어휘가 빈약해 보이므로, 적절한 연어로 바꾸는 것이 효과적입니다. 다만 모든 very를 없앨 필요는 없습니다. 연어를 모르는 조합에 억지로 다른 부사를 붙이면 오히려 어색해지므로, 확실히 아는 연어만 쓰는 것이 안전합니다.",
        },
        {
          heading: "주요 부사와 짝",
          body:
            "highly는 평가와 가능성을 나타내는 형용사와 어울립니다: highly likely, highly unlikely, highly successful, highly recommended, highly qualified, highly effective. deeply는 감정과 신념에 씁니다: deeply moved, deeply concerned, deeply grateful, deeply religious, deeply rooted. bitterly는 부정적 감정과 추위: bitterly disappointed, bitterly cold, bitterly opposed. utterly와 totally, completely는 극단 형용사나 절대적인 상태와 씁니다: utterly exhausted, completely different, totally unacceptable. painfully는 불쾌한 정도를 강조합니다: painfully slow, painfully shy. remarkably와 strikingly는 놀라움을 담습니다: remarkably similar, strikingly beautiful. fully와 well은 aware와 어울립니다: 'I'm fully aware of that.'",
        },
        {
          heading: "주의할 점",
          body:
            "첫째, strongly는 주로 동사와 씁니다(strongly agree, strongly believe, strongly recommend). 형용사 앞에서는 strongly opposed처럼 일부에만 씁니다. 'strongly unlikely'는 틀립니다. 둘째, absolutely와 utterly는 극단 형용사(exhausted, furious, ridiculous)와 쓰고, 일반 형용사(tired, angry)와는 잘 쓰지 않습니다. 셋째, 부정적 부사(bitterly, painfully, utterly)를 긍정적인 말과 쓰면 어색합니다: 'utterly happy'보다 'perfectly happy'나 'blissfully happy'가 자연스럽습니다. 넷째, quite와 rather는 영국 영어에서 '꽤, 다소'로 강도를 낮추는 경우가 많아 강조 부사로 쓰면 오해가 생길 수 있습니다. 연어는 사전의 예문이나 코퍼스로 확인하는 습관을 들이세요.",
        },
      ],
      examples: [
        { en: "It's highly unlikely that the flight will leave on time.", ko: "그 비행기가 제시간에 출발할 가능성은 매우 낮다.", note: "highly unlikely" },
        { en: "We are deeply concerned about the rise in prices.", ko: "우리는 물가 상승을 깊이 우려하고 있다.", note: "deeply concerned" },
        { en: "The fans were bitterly disappointed by the defeat.", ko: "팬들은 패배에 몹시 실망했다.", note: "bitterly disappointed" },
        { en: "I'm fully aware of the risks involved.", ko: "관련된 위험을 충분히 알고 있습니다.", note: "fully aware" },
        { en: "The two cultures are fundamentally different.", ko: "두 문화는 근본적으로 다르다.", note: "fundamentally different" },
        { en: "The download was painfully slow.", ko: "다운로드가 답답할 정도로 느렸다.", note: "painfully slow" },
      ],
      mistakes: [
        { wrong: "It is strongly unlikely.", right: "It is highly unlikely.", why: "likely/unlikely는 highly와." },
        { wrong: "I was absolutely tired.", right: "I was absolutely exhausted. / I was extremely tired.", why: "absolutely는 극단 형용사와." },
        { wrong: "I'm highly aware of the problem.", right: "I'm fully aware of the problem.", why: "aware는 fully/well과." },
      ],
      comparison: {
        title: "very vs 연어 부사",
        headers: ["very + 형용사", "연어"],
        rows: [
          { a: "very unlikely", b: "highly unlikely" },
          { a: "very worried", b: "deeply concerned" },
          { a: "very disappointed", b: "bitterly disappointed" },
          { a: "very different", b: "fundamentally different" },
          { a: "very slow", b: "painfully slow" },
        ],
        summary: "형용사마다 어울리는 부사가 있습니다. 확실히 아는 연어로 very를 바꾸면 정밀하고 자연스러워집니다.",
      },
    },
    {
      id: "connotation",
      level: "C1",
      title: "Connotation",
      titleKo: "함축 의미 (긍정·중립·부정)",
      concept:
        "단어에는 사전적 의미(denotation) 외에 감정적·평가적 의미(connotation)가 있습니다. slim, thin, skinny는 모두 '마른'이지만 각각 긍정, 중립, 부정의 느낌을 줍니다. 함축을 이해하면 상대를 칭찬하거나 비판할 때, 그리고 글쓴이의 관점을 읽어 낼 때 훨씬 정확해집니다.",
      structure: {
        formulas: [
          "긍정 / 중립 / 부정: slim / thin / skinny",
          "긍정 / 중립 / 부정: thrifty / careful with money / stingy",
          "긍정 / 부정: confident / arrogant, assertive / pushy",
          "긍정 / 부정: persistent / stubborn, curious / nosy",
          "긍정 / 부정: cosy, compact / cramped, tiny",
        ],
        parts: [
          { label: "denotation", ko: "사전적 의미 (무엇을 가리키는가)" },
          { label: "connotation", ko: "감정적 의미 (어떻게 평가하는가)" },
          { label: "positive", ko: "칭찬, 호의" },
          { label: "negative", ko: "비판, 불쾌감" },
        ],
        wordOrder: "함축은 문법이 아니라 단어 선택의 문제이지만, 주변 단어도 영향을 줍니다. 'rather', 'a bit', 'too'는 부정적 평가를 강화하고('a bit pushy', 'too stubborn'), 'refreshingly', 'admirably'는 긍정적 평가를 강화합니다('refreshingly frank').",
      },
      explanation: [
        {
          heading: "같은 사실, 다른 평가",
          body:
            "어떤 사람이 돈을 잘 쓰지 않는다는 사실은 같아도, 'She's thrifty'라고 하면 칭찬, 'She's stingy'라고 하면 비난이 됩니다. 작은 집을 'cosy'라고 하면 아늑하다는 칭찬, 'cramped'라고 하면 비좁다는 불평입니다. 이렇게 단어 하나가 말하는 사람의 태도를 드러내기 때문에, 원어민은 상황에 따라 단어를 신중하게 고릅니다. 집들이에 가서 'Your flat is tiny!'라고 하면 아무리 웃으며 말해도 실례가 될 수 있습니다. 반대로 비판이 필요한 리뷰나 항의 이메일에서는 부정적 함축의 단어가 효과적입니다. 영어를 C1 수준으로 사용하려면 단어의 뜻만이 아니라 그 단어가 주는 인상까지 함께 익혀야 합니다.",
        },
        {
          heading: "비판적 읽기와 함축",
          body:
            "뉴스와 광고, 정치적 글은 함축을 이용해 독자의 판단에 영향을 줍니다. 같은 사람들을 'protesters'(중립), 'campaigners'(긍정), 'a mob'(부정)으로 부를 수 있고, 같은 세금 정책을 'investment'(긍정) 또는 'spending'(중립), 'waste'(부정)로 표현할 수 있습니다. 부동산 광고의 'compact'는 '작다', 'full of character'는 '오래되었다'를 뜻하는 경우가 많습니다. 이런 단어를 알아차리면 글쓴이의 입장과 의도를 파악할 수 있고, 같은 사건을 다룬 다른 글과 비교해 더 균형 잡힌 판단을 할 수 있습니다. 이번 단원의 호텔 리뷰처럼 사실은 같아도 단어 선택이 전혀 다른 인상을 만든다는 점을 기억하세요.",
        },
        {
          heading: "외교적 표현과 주의점",
          body:
            "업무 상황에서 동료나 상사를 평가할 때는 부정적인 단어 대신 중립적이거나 긍정적인 단어로 바꾸는 외교적 표현이 필요합니다. 'He's lazy'보다 'He could be more proactive', 'She's bossy'보다 'She's very decisive', 'It's a terrible idea'보다 'I have some concerns about it'처럼 말합니다. 다만 너무 완곡하면 메시지가 전달되지 않을 수 있으니 상황에 맞게 조절해야 합니다. 또 함축은 문화와 문맥에 따라 달라질 수 있습니다. ambitious는 대체로 긍정적이지만 문맥에 따라 '야심이 지나친'으로 들릴 수 있고, proud도 '자랑스러운'과 '오만한' 양쪽으로 쓰입니다. 사전의 예문과 실제 사용 사례를 통해 각 단어의 함축을 확인하는 습관을 들이세요.",
        },
      ],
      examples: [
        { en: "She's slim. / She's thin. / She's skinny.", ko: "날씬하다(긍정) / 마르다(중립) / 비쩍 말랐다(부정)", note: "3단계 함축" },
        { en: "My grandfather was thrifty, not stingy.", ko: "할아버지는 인색한 게 아니라 알뜰하셨다.", note: "긍정 vs 부정" },
        { en: "The owner was refreshingly frank.", ko: "주인은 신선할 정도로 솔직했다.", note: "긍정 강화" },
        { en: "The owner was rather blunt.", ko: "주인은 꽤 퉁명스러웠다.", note: "부정" },
        { en: "The flat is compact but cosy.", ko: "그 아파트는 아담하지만 아늑하다.", note: "긍정적 묘사" },
        { en: "The flat is cramped and dark.", ko: "그 아파트는 비좁고 어둡다.", note: "부정적 묘사" },
      ],
      mistakes: [
        { wrong: "(칭찬하며) You're so skinny!", right: "You look so slim!", why: "skinny는 부정적으로 들릴 수 있습니다." },
        { wrong: "(추천서에서) He is very stubborn about quality.", right: "He is very persistent about quality.", why: "추천서에는 긍정적 함축." },
        { wrong: "(집들이에서) Your house is so old!", right: "Your house is full of character!", why: "축하 자리에는 긍정적 표현." },
      ],
      comparison: {
        title: "긍정 vs 부정 함축",
        headers: ["긍정", "부정"],
        rows: [
          { a: "slim", b: "skinny" },
          { a: "thrifty / frugal", b: "stingy / cheap" },
          { a: "confident / assertive", b: "arrogant / pushy" },
          { a: "persistent / determined", b: "stubborn" },
          { a: "frank / direct", b: "blunt / rude" },
          { a: "cosy / compact", b: "cramped / tiny" },
        ],
        summary: "같은 사실을 가리켜도 단어가 평가를 전달합니다. 목적(칭찬·비판·중립)에 맞는 함축을 선택하세요.",
      },
    },
  ],
  pron: [
    {
      id: "collocation-chunks",
      level: "C1",
      title: "Saying collocations as chunks",
      titleKo: "연어 덩어리 발음",
      sounds: [
        { symbol: "연결 (linking)", label: "자음 + 모음 연결: raise_awareness" },
        { symbol: "/ðə/", label: "덩어리 안의 the, a는 약형" },
        { symbol: "주강세", label: "형용사+명사는 명사, 동사+명사는 명사에 주강세" },
        { symbol: "|", label: "덩어리 사이에서만 쉼" },
      ],
      mouth:
        "연어를 말할 때는 두 단어 사이에서 입을 닫거나 멈추지 않고, 앞 단어의 끝소리에서 바로 다음 단어로 넘어갑니다. raise awareness는 /z/에서 /ə/로 미끄러지듯 이어 [레이저웨어니스], heavy traffic은 /i/에서 /t/로 바로 넘어갑니다. 관사 a, the는 입을 거의 벌리지 않고 /ə/, /ðə/로 짧게 냅니다.",
      voicing:
        "연어 덩어리 하나는 한 번의 호흡과 하나의 리듬 단위로 말합니다. 덩어리 안에서는 속도를 일정하게 유지하고, 덩어리와 덩어리 사이에서만 짧게 쉽니다. 이렇게 하면 단어 하나하나를 떼어 말할 때보다 훨씬 유창하게 들립니다.",
      koreanDifficulty:
        "한국어 화자는 단어를 하나씩 떠올리며 말하기 때문에 'heavy … traffic'처럼 단어 사이에 쉼이 생기기 쉽습니다. 또 모든 단어를 같은 세기로 말해 강세 패턴이 사라지거나, 자음 뒤에 [으] 모음을 넣어(meet → [미트]) 연결이 끊어집니다. 연어를 소리 덩어리로 반복 연습하면 이 문제를 크게 줄일 수 있습니다.",
      stress:
        "형용사 + 명사는 보통 명사에 주강세: heavy TRAFfic, strong COFfee, a narrow esCAPE. 동사 + 명사는 명사에 주강세: meet the DEADline, raise aWAREness, draw a conCLUsion. 부사 + 형용사는 형용사에 주강세: highly unLIKEly, deeply conCERNED. 대조할 때만 앞 단어를 강조합니다: 'HEAVY rain, not light rain.'",
      linking:
        "raise_awareness → [레이저웨어니스], meet_a_deadline → [미터데드라인], draw_a_conclusion → [드로러컨클루전] (영국식 연결 r), bear_in_mind → [베어린마인드], pose_a_threat → [포우저쓰렛]처럼 이어 말합니다.",
      intonation:
        "연어 덩어리는 하나의 억양 단위 안에 들어가며, 문장 끝의 연어에서 음높이가 크게 떨어집니다(We need to meet the DEADline ↘). 목록으로 나열할 때는 앞의 덩어리들을 살짝 올리고 마지막에서 내립니다(meet a deadline ↗, miss a deadline ↗, or extend a deadline ↘).",
      examples: [
        { word: "heavy traffic", ipa: "/ˌhevi ˈtræfɪk/", ko: "심한 교통 체증" },
        { word: "strong coffee", ipa: "/ˌstrɒŋ ˈkɒfi/", ko: "진한 커피" },
        { word: "meet a deadline", ipa: "/ˌmiːt ə ˈdedlaɪn/", ko: "마감을 지키다" },
        { word: "raise awareness", ipa: "/ˌreɪz əˈweənəs/", ko: "인식을 높이다" },
        { word: "draw a conclusion", ipa: "/ˌdrɔːr ə kənˈkluːʒn/", ko: "결론을 내리다" },
        { word: "pose a threat", ipa: "/ˌpəʊz ə ˈθret/", ko: "위협이 되다" },
        { word: "bear in mind", ipa: "/ˌbeər ɪn ˈmaɪnd/", ko: "명심하다" },
        { word: "highly unlikely", ipa: "/ˌhaɪli ʌnˈlaɪkli/", ko: "매우 가능성 낮은" },
        { word: "deeply concerned", ipa: "/ˌdiːpli kənˈsɜːnd/", ko: "깊이 우려하는" },
        { word: "a narrow escape", ipa: "/ə ˌnærəʊ ɪˈskeɪp/", ko: "구사일생" },
        { word: "conduct research", ipa: "/kənˌdʌkt rɪˈsɜːtʃ/", ko: "연구를 수행하다" },
      ],
    },
  ],
  vocab: [
    {
      id: "pose-a-threat", word: "pose a threat", ko: "위협이 되다", ipa: "/ˌpəʊz ə ˈθret/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "Plastic waste poses a serious threat to marine life.", ko: "플라스틱 쓰레기는 해양 생물에 심각한 위협이 된다." },
        { en: "The virus poses little risk to healthy adults.", ko: "그 바이러스는 건강한 성인에게는 위험이 거의 없다." },
      ],
      synonyms: ["present a threat", "endanger"], antonyms: [], collocations: ["pose a risk", "pose a challenge", "pose a question", "pose a danger"],
      mistake: "make a threat은 '협박하다'라는 다른 뜻.",
      usage: "격식 있는 글에서 위험·문제를 제기할 때.", register: "격식",
    },
    {
      id: "meet-a-deadline", word: "meet a deadline", ko: "마감을 지키다", ipa: "/ˌmiːt ə ˈdedlaɪn/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "We worked late to meet the deadline.", ko: "우리는 마감을 지키기 위해 늦게까지 일했다." },
        { en: "If we miss the deadline, we'll lose the contract.", ko: "마감을 놓치면 계약을 잃을 것이다." },
      ],
      synonyms: ["make a deadline", "hit a deadline"], antonyms: ["miss a deadline"], collocations: ["a tight deadline", "extend a deadline", "set a deadline"],
      mistake: "keep a deadline ✗. 'a tight deadline' = 빠듯한 마감.",
      usage: "정해진 기한 안에 일을 끝내는 것.",
    },
    {
      id: "raise-awareness", word: "raise awareness", ko: "인식을 높이다", ipa: "/ˌreɪz əˈweənəs/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "The charity aims to raise awareness of mental health.", ko: "그 자선 단체는 정신 건강에 대한 인식을 높이는 것을 목표로 한다." },
        { en: "The campaign raised awareness among young people.", ko: "그 캠페인은 젊은이들 사이의 인식을 높였다." },
      ],
      synonyms: ["increase awareness", "draw attention to"], antonyms: [], collocations: ["raise awareness of / about", "public awareness", "raise money", "raise concerns"],
      mistake: "rise(자동사)와 구별: raise awareness.",
      usage: "사회 문제에 대한 대중의 관심과 이해를 높이는 것.",
    },
    {
      id: "draw-a-conclusion", word: "draw a conclusion", ko: "결론을 내리다", ipa: "/ˌdrɔːr ə kənˈkluːʒn/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "It's too early to draw any conclusions.", ko: "어떤 결론을 내리기엔 너무 이르다." },
        { en: "What conclusions can we draw from the data?", ko: "그 데이터에서 어떤 결론을 끌어낼 수 있을까?" },
      ],
      synonyms: ["reach a conclusion", "come to a conclusion"], antonyms: [], collocations: ["draw conclusions from", "jump to conclusions", "a firm conclusion"],
      mistake: "make a conclusion은 부자연스러움.",
      usage: "근거를 바탕으로 판단을 내리는 것.",
    },
    {
      id: "bear-in-mind", word: "bear in mind", ko: "명심하다, 염두에 두다", ipa: "/ˌbeər ɪn ˈmaɪnd/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "Bear in mind that the shop closes at six.", ko: "그 가게가 6시에 닫는다는 걸 염두에 둬." },
        { en: "That's something to bear in mind when you choose a course.", ko: "그건 과정을 고를 때 염두에 둘 점이다." },
      ],
      synonyms: ["keep in mind", "remember", "take into account"], antonyms: ["forget", "overlook"], collocations: ["bear sth in mind", "bear in mind that", "worth bearing in mind"],
      mistake: "목적어가 짧으면 사이에: bear this in mind.",
      usage: "판단이나 행동 시 고려해야 할 점을 기억하는 것.",
    },
    {
      id: "conduct-research", word: "conduct research", ko: "연구를 수행하다", ipa: "/kənˌdʌkt rɪˈsɜːtʃ/", pos: "verb phrase", level: "C1",
      examples: [
        { en: "The team conducted research into sleep and memory.", ko: "그 팀은 수면과 기억에 관한 연구를 수행했다." },
        { en: "The survey was conducted online.", ko: "그 설문 조사는 온라인으로 실시되었다." },
      ],
      synonyms: ["carry out research", "do research"], antonyms: [], collocations: ["conduct a survey", "conduct an experiment", "conduct an investigation", "research into / on"],
      mistake: "research는 불가산: a research ✗, a study ○.",
      usage: "격식 있는 글에서 연구·조사를 실시하는 것.", register: "격식",
    },
    {
      id: "assertive", word: "assertive", ko: "자기주장이 확실한, 당당한", ipa: "/əˈsɜːtɪv/", pos: "adjective", level: "C1",
      examples: [
        { en: "You need to be more assertive in meetings.", ko: "회의에서 좀 더 당당하게 의견을 말할 필요가 있어." },
        { en: "She gave a calm but assertive answer.", ko: "그녀는 차분하지만 단호한 대답을 했다." },
      ],
      synonyms: ["confident", "self-assured", "firm"], antonyms: ["timid", "passive"], collocations: ["assertive behaviour", "become more assertive", "assertiveness training"],
      mistake: "aggressive(공격적인)와 달리 긍정적.",
      usage: "타인을 존중하면서 자기 의견을 분명히 표현하는 태도.",
    },
    {
      id: "pushy", word: "pushy", ko: "강요하는, 밀어붙이는", ipa: "/ˈpʊʃi/", pos: "adjective", level: "C1",
      examples: [
        { en: "The salesperson was so pushy that we left the shop.", ko: "판매원이 너무 강요해서 우리는 가게를 나왔다." },
        { en: "I don't want to sound pushy, but have you decided yet?", ko: "재촉하는 것 같아 미안하지만 혹시 결정하셨나요?" },
      ],
      synonyms: ["aggressive", "overbearing"], antonyms: ["easy-going", "laid-back"], collocations: ["a pushy salesman", "pushy parents", "sound pushy"],
      mistake: "assertive와 달리 부정적.",
      usage: "원하는 것을 얻으려고 남에게 지나치게 압력을 가하는.", register: "비격식",
    },
    {
      id: "persistent", word: "persistent", ko: "끈질긴, 끈기 있는; 지속되는", ipa: "/pəˈsɪstənt/", pos: "adjective", level: "C1",
      examples: [
        { en: "Her persistent efforts finally paid off.", ko: "그녀의 끈질긴 노력이 마침내 결실을 맺었다." },
        { en: "He has had a persistent cough for weeks.", ko: "그는 몇 주째 기침이 계속되고 있다." },
      ],
      synonyms: ["determined", "tenacious", "tireless"], antonyms: ["half-hearted", "temporary"], collocations: ["persistent efforts", "a persistent problem", "a persistent cough"],
      mistake: "사람에게는 긍정적, 문제·질병에는 '계속되는'.",
      usage: "어려움에도 포기하지 않고 계속하는.",
    },
    {
      id: "stubborn", word: "stubborn", ko: "고집 센, 완고한", ipa: "/ˈstʌbən/", pos: "adjective", level: "C1",
      examples: [
        { en: "He's too stubborn to admit he was wrong.", ko: "그는 너무 고집이 세서 자기가 틀렸다는 걸 인정하지 않는다." },
        { en: "This stubborn stain won't come out.", ko: "이 지독한 얼룩이 빠지지 않는다." },
      ],
      synonyms: ["obstinate", "inflexible", "pig-headed (비격식)"], antonyms: ["flexible", "open-minded"], collocations: ["as stubborn as a mule", "a stubborn refusal", "a stubborn stain"],
      mistake: "persistent와 달리 대개 부정적.",
      usage: "남의 의견을 받아들이지 않고 자기 생각만 고집하는.",
    },
    {
      id: "economical", word: "economical", ko: "경제적인, 절약하는", ipa: "/ˌiːkəˈnɒmɪkl/", pos: "adjective", level: "C1",
      examples: [
        { en: "Small cars are more economical to run.", ko: "소형차는 유지비가 더 경제적이다." },
        { en: "We need a more economical way of heating the building.", ko: "건물 난방을 더 경제적으로 하는 방법이 필요하다." },
      ],
      synonyms: ["cost-effective", "efficient", "thrifty"], antonyms: ["wasteful", "extravagant"], collocations: ["economical to run", "an economical use of", "economical with the truth (완곡: 거짓말하는)"],
      mistake: "economic(경제의: economic growth)과 구별.",
      usage: "돈이나 자원을 적게 쓰는.",
    },
    {
      id: "stingy", word: "stingy", ko: "인색한, 쩨쩨한", ipa: "/ˈstɪndʒi/", pos: "adjective", level: "C1",
      examples: [
        { en: "Don't be so stingy. It's only a small donation.", ko: "그렇게 인색하게 굴지 마. 작은 기부일 뿐이야." },
        { en: "The company is stingy with pay rises.", ko: "그 회사는 급여 인상에 인색하다." },
      ],
      synonyms: ["mean (영)", "tight-fisted", "cheap (미, 사람)"], antonyms: ["generous"], collocations: ["stingy with sth", "a stingy employer"],
      mistake: "발음 /ˈstɪndʒi/ [스틴지]. frugal, thrifty와 달리 부정적.",
      usage: "돈을 쓰거나 나누는 데 지나치게 인색한.", register: "비격식",
    },
  ],
};
