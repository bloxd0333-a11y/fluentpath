import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u6";

const ARTICLE =
  "'Just Do It': how three words changed a brand\nIn the mid-1980s, Nike was in trouble. Its rival Reebok had overtaken it in sales, largely thanks to the boom in aerobics, a market that Nike had mostly ignored. In 1988, Nike and its advertising agency, Wieden+Kennedy, launched a new campaign built around a three-word slogan: 'Just Do It'.\nThe agency's co-founder, Dan Wieden, later explained that the line had been inspired by the last words of Gary Gilmore, a convicted murderer executed in Utah in 1977, who reportedly said 'Let's do it.' Wieden changed a single word, and in doing so turned a grim phrase into an invitation.\nThe first television advertisement in the campaign did not feature a famous athlete. Instead, it showed Walt Stack, an 80-year-old runner from San Francisco, jogging across the Golden Gate Bridge and joking about how he kept his teeth from chattering in winter. The message was clear: sport was not only for professionals.\nWhy did the slogan work so well? First, it is short, rhythmic and easy to remember. Second, it is an imperative: it speaks directly to the viewer and asks for action. Third, it says nothing about shoes. Rather than listing product features, the campaign appealed to emotion and identity, so that wearing Nike became a way of saying something about yourself. Because the phrase is so open, it can mean something to an Olympic champion and to someone going for their first run.\nNike went on to overtake Reebok again, and the slogan is still in use more than thirty-five years later. Critics have pointed out that a brand built on personal determination says little about how or where its products are made, a criticism Nike faced repeatedly in the 1990s. Nevertheless, as an example of persuasive language, 'Just Do It' is hard to beat.";

export const c1u6: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Persuasive language", titleKo: "설득의 언어",
      objective: "주장을 강하게 펼칠 때 쓰는 어휘(compelling, persuasive, undeniable, urge, vital, appeal)의 뜻과 연어를 익힙니다.",
      vocabIds: ["compelling", "persuasive", "undeniable", "urge", "vital", "appeal"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:compelling"], prompt: "'There is compelling evidence that smoking causes cancer.' 'Compelling' means ___.",
          options: [
            { text: "so strong that it is very convincing", why: "정답." },
            { text: "weak and uncertain", why: "compel은 '억지로 하게 하다'입니다. 믿지 않을 수 없을 만큼 강하다는 뜻이라 약하다는 말과 반대입니다." },
            { text: "forced by law", why: "compel(강요하다)에서 왔지만 compelling evidence는 '설득력 있는 증거'입니다." },
          ],
          answer: 0,
          feedback: fb("compelling = 매우 설득력 있는, 강렬한.", "There is compelling evidence that smoking causes cancer.", "compelling evidence / argument / reason이 대표 연어.", "a compelling story", "흡인력 있는 이야기"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:urge"], sentence: "Doctors ___ the public to get vaccinated before the winter.",
          answers: ["urge", "urged", "encourage", "encouraged"], traps: { urgent: "urgent는 형용사 '긴급한'입니다.", urging: "주어 Doctors 뒤에는 시제가 있는 동사가 필요합니다." },
          feedback: fb("urge somebody to do = ~에게 ~하라고 강력히 권고하다.", "Doctors urge the public to get vaccinated.", "ask보다 강하고 order보다 약함.", "I urge you to reconsider.", "재고해 주시기를 강력히 촉구합니다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:vital"], prompt: "Clean water is ___ for good health.",
          options: [
            { text: "vital", why: "정답. vital for/to = 꼭 필요한." },
            { text: "vitality", why: "vitality는 '활력'이라는 명사입니다. is ___ for 자리에는 형용사 vital(꼭 필요한)이 옵니다." },
            { text: "vitally", why: "부사입니다. be 뒤에는 형용사가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("vital = 절대적으로 중요한.", "Clean water is vital for good health.", "It is vital that … 구조도 자주 쓰임.", "play a vital role", "핵심적인 역할을 하다"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:appeal"], sentence: "The charity has appealed people to donate warm clothes.",
          answers: ["The charity has appealed to people to donate warm clothes", "The charity has appealed for people to donate warm clothes", "The charity has appealed to the public to donate warm clothes"],
          feedback: fb("appeal to somebody to do / appeal for something.", "The charity has appealed to people to donate warm clothes.", "appeal 뒤에 바로 사람 목적어를 쓰지 않습니다.", "appeal for help", "도움을 호소하다"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:undeniable"], sentence: "Whatever you think of his politics, it is ___ that he is a gifted speaker.",
          answers: ["undeniable", "undeniably true", "clear", "obvious"], traps: { undeniably: "it is 뒤에는 형용사가 필요합니다.", deniable: "부정할 수 있는 = 뜻이 반대입니다." },
          feedback: fb("It is undeniable that … = ~은 부정할 수 없다.", "It is undeniable that he is a gifted speaker.", "상대도 인정할 사실을 내세울 때.", "an undeniable fact", "부정할 수 없는 사실"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:persuasive"], ko: "그녀는 사형 제도에 반대하는 설득력 있는 주장을 펼쳤다.",
          words: ["She", "made", "a", "persuasive", "case", "against", "the", "death", "penalty"], answers: ["She made a persuasive case against the death penalty"],
          feedback: fb("make a case for/against = ~에 찬성/반대하는 주장을 펴다.", "She made a persuasive case against the death penalty.", "persuasive = 설득력 있는.", "a persuasive argument", "설득력 있는 논증"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:vital", "vocab:urge"], source: "지금 행동하는 것이 매우 중요하므로 모든 분께 참여를 강력히 권합니다.",
          answers: ["It is vital to act now, so I urge everyone to take part", "It is vital that we act now, so I urge everyone to take part", "It's vital to act now, so I urge everyone to take part", "It is vital to act now, so I urge everyone to join in", "It is vital to act now, so I urge everyone to participate", "It's vital that we act now, so I urge everyone to take part"],
          feedback: fb("It is vital to/that … + I urge you to ….", "It is vital to act now, so I urge everyone to take part.", "설득문의 결론에 자주 쓰는 조합.", "I urge you to act.", "행동하시길 촉구합니다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Rhetorical devices", titleKo: "수사 기법",
      objective: "설득력 있는 연설과 글에 쓰이는 수사 기법(반복 anaphora, 대조 antithesis, 병렬 구조 parallelism, 수사 의문문, 포괄적 we)의 문법적 형태를 익히고 직접 만들어 봅니다.",
      grammarTopicId: "rhetorical-devices",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:rhetorical-devices"], prompt: "'Ask not what your country can do for you – ask what you can do for your country.' (John F. Kennedy, 1961) This is an example of ___.",
          options: [
            { text: "antithesis: two opposite ideas in parallel structure", why: "정답. 같은 구조 안에서 you와 your country의 위치를 뒤바꿔 대조합니다." },
            { text: "a rhetorical question", why: "물음표가 없고 Ask로 시작하는 명령문입니다. 순서를 뒤집은 두 생각을 나란히 놓은 대조법입니다." },
            { text: "a passive structure", why: "be + 과거분사가 없으니 수동태가 아닙니다. 두 생각을 나란히 대비한 대조법(antithesis)입니다." },
          ],
          answer: 0,
          feedback: fb("antithesis = 대조되는 두 생각을 병렬 구조로.", "Ask not what your country can do for you – ask what you can do for your country.", "단어 순서를 뒤집는 형태는 chiasmus라고도 합니다.", "not because it is easy, but because it is hard", "쉬워서가 아니라 어려워서"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:rhetorical-devices"], sentence: "We need leaders who listen, leaders who learn and leaders ___ act.",
          answers: ["who", "that"], traps: { which: "사람에게는 which를 쓰지 않습니다.", whom: "주어 자리이므로 whom은 쓸 수 없습니다." },
          feedback: fb("병렬 구조: leaders who … 반복.", "leaders who listen, leaders who learn and leaders who act", "반복되는 구조를 똑같이 유지해야 효과가 납니다.", "people who care", "관심을 가진 사람들"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:rhetorical-devices"], sentence: "We will rebuild our schools, we will improve our hospitals and our roads will be repaired by us.",
          answers: ["We will rebuild our schools, we will improve our hospitals and we will repair our roads", "We will rebuild our schools, improve our hospitals and repair our roads"],
          feedback: fb("병렬 구조가 깨지면 리듬이 무너집니다.", "We will rebuild our schools, we will improve our hospitals and we will repair our roads.", "세 항목 모두 we will + 동사로.", "We will …, we will …, we will …", "우리는 …할 것입니다 (반복)"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:rhetorical-devices"], instruction: "Turn the statement into a rhetorical question beginning 'Who'.", source: "Nobody wants to breathe polluted air.",
          answers: ["Who wants to breathe polluted air?", "Who wants to breathe polluted air", "Who would want to breathe polluted air?", "Who would want to breathe polluted air"],
          feedback: fb("Nobody … → Who …? (답이 뻔한 질문).", "Who wants to breathe polluted air?", "청중이 마음속으로 '아무도 없지'라고 답하게 만듭니다.", "Who could argue with that?", "누가 그것에 반대할 수 있겠습니까?"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:rhetorical-devices"], prompt: "Which sentence uses anaphora (repeating words at the start of clauses)?",
          options: [
            { text: "We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.", why: "정답. 처칠의 1940년 연설로, We shall fight를 반복합니다." },
            { text: "We fought bravely and won the battle.", why: "앞부분이 되풀이되지 않습니다. 첫머리 반복은 we shall fight … we shall fight …처럼 씁니다." },
            { text: "The battle, which was long, was won.", why: "관계절일 뿐 반복이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("anaphora = 절 첫머리 반복.", "We shall fight on the beaches, we shall fight on the landing grounds …", "1940년 6월 4일 처칠 하원 연설.", "I have a dream …", "나에게는 꿈이 있습니다 (킹 목사, 1963)"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:rhetorical-devices"], ko: "이것은 끝이 아니라 시작입니다.",
          words: ["This", "is", "not", "an", "end", "but", "a", "beginning"], answers: ["This is not an end but a beginning"],
          feedback: fb("not A but B = 대조(antithesis).", "This is not an end but a beginning.", "A와 B는 같은 품사로.", "not words but actions", "말이 아니라 행동"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:rhetorical-devices"], source: "우리가 아니면 누가 하겠습니까? 지금이 아니면 언제 하겠습니까?",
          answers: ["If not us, who? If not now, when?", "If not us, who? If not now, then when?", "If not us, then who? If not now, then when?", "If we don't, who will? If not now, when?"],
          feedback: fb("짧은 병렬 수사 의문문.", "If not us, who? If not now, when?", "생략으로 리듬을 살립니다.", "If not now, when?", "지금이 아니면 언제?"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: pausing for effect", titleKo: "발음: 효과를 위한 멈춤",
      objective: "설득하는 말하기에서 핵심어 앞, 수사 의문문 뒤, 세 항목 사이에서 의도적으로 멈추고 속도를 늦추어 메시지를 강조합니다.",
      pronunciationId: "pausing-for-effect",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:pausing-for-effect"], prompt: "Where is the most effective place to pause? 'The answer is simple: education.'",
          options: [
            { text: "after 'simple:' just before 'education'", why: "정답. 핵심어 앞의 짧은 침묵이 기대감을 만듭니다." },
            { text: "between 'The' and 'answer'", why: "관사와 명사 사이는 끊지 않습니다." },
            { text: "nowhere: say it as fast as possible", why: "설득하는 말하기에서는 멈춤이 강조의 핵심입니다." },
          ],
          answer: 0,
          feedback: fb("핵심어 앞 멈춤 = dramatic pause.", "The answer is simple: | EDucation.", "멈춘 뒤 핵심어를 천천히, 크게.", "And the winner is … | you.", "그리고 우승자는 … 바로 당신입니다."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:pausing-for-effect", "speaking"],
          target: "We came. We saw. We changed everything.",
          feedback: fb("세 문장 사이에 짧게 멈춥니다.", "we CAME. | we SAW. | we CHANGED EVerything.", "마지막 항목을 가장 천천히.", "I came, I saw, I conquered.", "왔노라, 보았노라, 이겼노라."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:pausing-for-effect", "listening"],
          audio: "How many more children must go hungry? ... Not one more.",
          options: ["The speaker pauses after the question before giving the answer.", "The speaker asks and answers without any pause.", "The speaker pauses in the middle of 'children'."], answers: ["The speaker pauses after the question before giving the answer."],
          feedback: fb("수사 의문문 뒤 멈춤.", "How many more children must go hungry? | NOT one MORE.", "청중이 답을 생각할 시간을 줍니다.", "Is that fair? | No.", "그게 공정합니까? 아닙니다."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:pausing-for-effect"], prompt: "Which way of speaking makes a key point sound MORE important?",
          options: [
            { text: "slowing down and stressing each content word", why: "정답. 속도를 늦추고 내용어마다 강세를 줍니다." },
            { text: "speeding up and lowering the volume", why: "중요한 내용이 묻힙니다." },
            { text: "adding 'um' before every word", why: "망설임으로 들려 설득력이 떨어집니다." },
          ],
          answer: 0,
          feedback: fb("핵심 문장은 느리게, 또박또박.", "THIS | IS | our MOment.", "말을 늦추는 것 자체가 강조 신호.", "Let me be clear.", "분명히 말씀드리겠습니다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:pausing-for-effect", "speaking"],
          target: "This is not about money. It's about people.",
          feedback: fb("대조의 두 부분 사이에 멈춤.", "this is NOT about MOney. | it's about PEOple.", "not 과 people에 강한 강세.", "not about me, but about us", "내가 아니라 우리에 관한 것"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:pausing-for-effect", "listening"],
          audio: "Imagine a city where every child can walk safely to school.",
          answers: ["Imagine a city where every child can walk safely to school.", "Imagine a city where every child can walk safely to school"],
          feedback: fb("Imagine 뒤 짧은 멈춤.", "IMAGine | a CIty where EVery CHILD can WALK SAFEly to SCHOOL", "청중이 장면을 떠올리게 합니다.", "Imagine if …", "만약 ~라면 상상해 보세요"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Persuasive pitch", titleKo: "말하기: 설득 피치",
      objective: "짧은 시간 안에 아이디어나 제안을 설득력 있게 소개합니다. 문제 제기, 수사 의문문, 세 가지 이점, 행동 촉구(call to action)의 순서로 말합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:compelling"],
          target: "There are three compelling reasons to invest in this idea.",
          feedback: fb("이유를 세 개로 예고.", "there are THREE comPELling REAsons | to inVEST in this iDEA", "청중이 구조를 예상할 수 있게 합니다.", "Let me give you three reasons.", "세 가지 이유를 말씀드리겠습니다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:rhetorical-devices"],
          target: "Investor: You have one minute. Start by grabbing my attention.", promptKo: "수사 의문문(How many of you …? / Have you ever …? / What if …?)으로 피치를 시작하세요.",
          requirements: [
            { pattern: "\\b(how many|have you ever|what if|imagine|who|why)\\b[^?]*\\?", label: "수사 의문문" },
          ],
          feedback: fb("질문으로 시작해 주의를 끕니다.", "Have you ever thrown away food because you forgot it was in the fridge?", "청중 자신의 경험과 연결.", "What if there were a better way?", "더 나은 방법이 있다면요?"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:rule-of-three"],
          target: "Investor: So what are the benefits?", promptKo: "세 가지 이점을 같은 문법 형태로 나열하세요 (It saves …, it reduces … and it helps …).",
          requirements: [
            { pattern: "\\w[^,.?]*,[^,.?]*\\w(,| and) \\w+", label: "세 항목 나열" },
          ],
          feedback: fb("병렬 구조의 세 항목.", "It saves money, it reduces waste and it helps the planet.", "마지막 항목이 가장 강하게.", "faster, cheaper and greener", "더 빠르고, 더 싸고, 더 친환경적인"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:ethos-pathos-logos"],
          target: "Investor: Why should I trust you?", promptKo: "자신의 경험이나 자격을 내세워 신뢰(ethos)를 쌓으세요 (As someone who … / I have … years of experience / I have worked …).",
          requirements: [
            { pattern: "\\b(as (a|an|someone)|i have (worked|spent|been)|years of experience|i've (worked|spent|been))\\b", label: "경험·자격 제시" },
          ],
          feedback: fb("ethos = 화자의 신뢰성.", "As someone who has worked in restaurants for ten years, I've seen how much food is wasted.", "자격 → 문제에 대한 이해.", "As a teacher, I know …", "교사로서 저는 ~을 압니다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:urge"],
          target: "Investor: How do you want to finish?", promptKo: "행동 촉구(call to action)로 마무리하세요 (I urge you to … / Join us … / Let's …).",
          requirements: [
            { pattern: "\\b(i urge you|join (us|me)|let's|let us|i'm asking you|i ask you|invest)\\b", label: "행동 촉구" },
          ],
          feedback: fb("마지막은 구체적인 요청으로.", "Join us today, and together let's make food waste a thing of the past.", "a thing of the past = 과거의 일.", "Don't wait. Act now.", "기다리지 마세요. 지금 행동하세요."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Marketing", titleKo: "마케팅 어휘",
      objective: "광고와 마케팅에서 쓰는 어휘(slogan, endorse, target audience, campaign, catchy, consumer)를 익혀 광고를 분석하고 설명합니다.",
      vocabIds: ["slogan", "endorse", "target-audience", "campaign", "catchy", "consumer"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:slogan"], prompt: "'Just Do It' is Nike's famous ___.",
          options: [
            { text: "slogan", why: "정답. 브랜드의 짧은 문구." },
            { text: "logo", why: "logo는 그림·기호입니다." },
            { text: "label", why: "label은 제품에 붙은 정보 표시입니다." },
          ],
          answer: 0,
          feedback: fb("slogan = 표어, 광고 문구.", "'Just Do It' is Nike's famous slogan.", "tagline도 비슷한 뜻.", "an advertising slogan", "광고 문구"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:endorse"], sentence: "The sports drink is ___ by several Olympic champions.",
          answers: ["endorsed", "promoted", "advertised"], traps: { endorse: "수동태이므로 과거분사가 필요합니다.", endorsement: "명사는 be 뒤에 올 수 없습니다." },
          feedback: fb("be endorsed by = ~의 보증·광고를 받다.", "The drink is endorsed by Olympic champions.", "celebrity endorsement = 유명인 광고.", "endorse a candidate", "후보를 공개 지지하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:target-audience"], prompt: "A toy advert shown during children's cartoons has children and parents as its ___.",
          options: [
            { text: "target audience", why: "정답." },
            { text: "target practice", why: "target practice는 '사격 연습'입니다. 광고가 노리는 사람들은 target audience입니다." },
            { text: "audience target", why: "꾸미는 말 target이 앞에 와야 합니다: target audience." },
          ],
          answer: 0,
          feedback: fb("target audience = 대상 고객층.", "Its target audience is children and parents.", "target market도 비슷.", "reach a wider audience", "더 넓은 층에 다가가다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:catchy"], sentence: "The jingle was so catching that everyone was singing it.",
          answers: ["The jingle was so catchy that everyone was singing it", "The tune was so catchy that everyone was singing it"],
          feedback: fb("catchy = 귀에 쏙 들어오는.", "The jingle was so catchy that everyone was singing it.", "catching은 '전염되는'이라는 뜻으로 쓰입니다.", "a catchy tune", "중독성 있는 멜로디"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:campaign"], sentence: "The company launched a new advertising ___ on social media last month.",
          answers: ["campaign"], traps: { champagne: "champagne(샴페인)과 철자와 발음이 비슷하지만 뜻이 전혀 다릅니다.", campain: "철자: campaign (g 묵음)." },
          feedback: fb("launch a campaign = 캠페인을 시작하다.", "The company launched a new advertising campaign.", "g는 소리 나지 않음 /kæmˈpeɪn/.", "an election campaign", "선거 운동"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:consumer"], ko: "요즘 소비자들은 지속 가능성에 더 관심이 많다.",
          words: ["Consumers", "today", "are", "more", "concerned", "about", "sustainability"], answers: ["Consumers today are more concerned about sustainability"],
          feedback: fb("consumer = 소비자.", "Consumers today are more concerned about sustainability.", "concerned about = ~에 관심·우려가 있는.", "consumer rights", "소비자 권리"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:campaign", "vocab:target-audience"], source: "그 캠페인의 대상 고객층은 20대였다.",
          answers: ["The campaign's target audience was people in their twenties", "The target audience of the campaign was people in their twenties", "The campaign's target audience was people in their 20s", "The target audience for the campaign was people in their twenties", "The campaign was aimed at people in their twenties"],
          feedback: fb("in their twenties = 20대.", "The campaign's target audience was people in their twenties.", "be aimed at도 가능.", "aimed at young people", "젊은 층을 겨냥한"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "The rule of three", titleKo: "3의 법칙",
      objective: "세 항목을 같은 문법 형태로 나열하는 3의 법칙(tricolon)을 익히고, 마지막 항목을 가장 길거나 강하게 배치해 클라이맥스를 만듭니다.",
      grammarTopicId: "rule-of-three",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:rule-of-three"], prompt: "Which list follows the rule of three correctly?",
          options: [
            { text: "Our product is faster, cheaper and more reliable.", why: "정답. 세 개의 비교급으로 형태가 같습니다." },
            { text: "Our product is faster, cheaper and it is reliability.", why: "형태가 섞여 병렬 구조가 깨졌습니다." },
            { text: "Our product is faster and cheaper.", why: "두 가지만 나열했습니다. 셋의 법칙은 faster, cheaper and more reliable처럼 세 가지를 묶습니다." },
          ],
          answer: 0,
          feedback: fb("세 항목 + 같은 형태.", "faster, cheaper and more reliable", "비교급 + 비교급 + 비교급.", "safer, cleaner and greener", "더 안전하고, 깨끗하고, 푸른"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:rule-of-three"], sentence: "Government of the people, by the people, ___ the people.",
          answers: ["for"], traps: { to: "링컨의 원문은 for the people입니다.", with: "원문과 다릅니다." },
          feedback: fb("링컨, 게티즈버그 연설 (1863).", "government of the people, by the people, for the people", "전치사만 바꾸는 세 항목.", "of, by and for", "~의, ~에 의한, ~을 위한"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:rule-of-three"], sentence: "The plan will create jobs, reducing crime and improve schools.",
          answers: ["The plan will create jobs, reduce crime and improve schools"],
          feedback: fb("세 동사 모두 원형.", "The plan will create jobs, reduce crime and improve schools.", "will 뒤 세 동사가 같은 형태여야 합니다.", "to learn, to grow and to lead", "배우고, 성장하고, 이끌기 위해"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:rule-of-three"], instruction: "Add a third adjective so that the list has three items and builds to a climax (use 'life-changing').", source: "The course was challenging and rewarding.",
          answers: ["The course was challenging, rewarding and life-changing", "The course was challenging, rewarding and truly life-changing", "The course was challenging, rewarding, and life-changing"],
          feedback: fb("A, B and C (C가 가장 강하게).", "The course was challenging, rewarding and life-changing.", "쉼표 + and.", "simple, effective and affordable", "간단하고 효과적이며 저렴한"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:rule-of-three"], prompt: "Why do speakers often put the longest item last in a list of three?",
          options: [
            { text: "It creates a sense of climax and sounds complete.", why: "정답. 점점 커지는 리듬이 끝맺음을 느끼게 합니다." },
            { text: "Grammar requires the longest item to come last.", why: "문법 규칙이 아니라 수사적 선택입니다." },
            { text: "Short items are harder to understand.", why: "짧은 항목은 오히려 이해하기 쉽습니다." },
          ],
          answer: 0,
          feedback: fb("end-weight + climax.", "We will work hard, we will work together, and we will build a country our children can be proud of.", "마지막 항목을 확장.", "ascending order", "점층적 순서"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:rule-of-three"], ko: "우리의 목표는 단순하다. 배우고, 나누고, 성장하는 것이다.",
          words: ["Our", "aim", "is", "simple:", "to", "learn,", "to", "share", "and", "to", "grow"], answers: ["Our aim is simple: to learn, to share and to grow"],
          feedback: fb("to부정사 세 개.", "Our aim is simple: to learn, to share and to grow.", "콜론으로 목록 예고.", "to inform, to educate and to entertain", "알리고, 교육하고, 즐겁게 하기"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:rule-of-three"], source: "우리에게 필요한 것은 용기, 인내, 그리고 서로에 대한 믿음입니다.",
          answers: ["What we need is courage, patience and faith in each other", "What we need is courage, patience and trust in each other", "What we need is courage, patience, and faith in each other", "What we need is courage, perseverance and faith in each other", "What we need is courage, patience and belief in each other", "We need courage, patience and faith in each other"],
          feedback: fb("명사 세 개, 마지막이 가장 길게.", "What we need is courage, patience and faith in each other.", "wh-cleft + tricolon.", "blood, toil, tears and sweat", "피, 노고, 눈물, 땀 (처칠, 1940)"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an advertising campaign", titleKo: "읽기: 광고 캠페인",
      objective: "1988년 나이키 'Just Do It' 캠페인의 배경과 성공 요인을 분석한 글을 읽고, 광고가 사용한 설득 기법을 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What was Nike's situation in the mid-1980s?",
          options: [
            { text: "A rival had overtaken it, partly because of the aerobics boom.", why: "정답." },
            { text: "It was the clear market leader.", why: "Reebok에 추월당했습니다." },
            { text: "It had just entered the aerobics market successfully.", why: "에어로빅 시장을 대부분 무시했습니다." },
          ],
          answer: 0,
          feedback: fb("배경 파악.", "Its rival Reebok had overtaken it in sales, largely thanks to the boom in aerobics", "overtake = 추월하다.", "be in trouble", "곤경에 처하다"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What inspired the slogan, according to Dan Wieden?",
          options: [
            { text: "The last words of a man executed in 1977", why: "정답. Gary Gilmore의 'Let's do it.'" },
            { text: "A famous athlete's motto", why: "유명 선수는 첫 광고에 나오지 않았다는 말에서만 나옵니다. inspired by 뒤의 the last words가 답입니다." },
            { text: "A line from a film", why: "영화는 나오지 않습니다. inspired by 뒤의 the last words of Gary Gilmore가 답입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보.", "inspired by the last words of Gary Gilmore … who reportedly said 'Let's do it.'", "reportedly = 전해지는 바에 따르면.", "be inspired by", "~에서 영감을 받다"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:target-audience"], passage: ARTICLE, question: "Why did the first TV advert show an 80-year-old runner?",
          options: [
            { text: "To show that sport was for everyone, not only professionals", why: "정답. 대상 고객층을 넓히는 메시지." },
            { text: "Because no famous athletes were available", why: "선수를 못 구했다는 말은 없습니다. The message was clear 뒤에 이유가 나옵니다." },
            { text: "To advertise products for elderly people only", why: "고객층을 좁히는 것이 아니었습니다." },
          ],
          answer: 0,
          feedback: fb("광고 의도 추론.", "The message was clear: sport was not only for professionals.", "not only for = ~만을 위한 것이 아닌.", "for everyone", "모두를 위한"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:rule-of-three"], passage: ARTICLE, question: "How is the paragraph beginning 'Why did the slogan work so well?' organised?",
          options: [
            { text: "A rhetorical question followed by three reasons (First, Second, Third)", why: "정답. 글 자체가 수사 의문문과 3의 법칙을 사용합니다." },
            { text: "A story told in time order", why: "시간 순서 이야기가 아닙니다." },
            { text: "A list of disadvantages", why: "성공 이유를 나열합니다." },
          ],
          answer: 0,
          feedback: fb("구조 분석.", "Why did the slogan work so well? First, … Second, … Third, …", "설득문의 전형적 구조.", "First, … Second, … Finally, …", "첫째… 둘째… 마지막으로…"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:ethos-pathos-logos"], passage: ARTICLE, question: "According to the writer, what did the campaign appeal to instead of product features?",
          options: [
            { text: "Emotion and identity", why: "정답. pathos에 가까운 호소." },
            { text: "Low prices", why: "가격 언급은 없습니다." },
            { text: "Technical data", why: "제품 특징 대신이라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("appeal to = ~에 호소하다.", "the campaign appealed to emotion and identity", "pathos(감정)와 정체성.", "appeal to reason", "이성에 호소하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading"], passage: ARTICLE, question: "What criticism does the writer mention?",
          options: [
            { text: "The slogan said little about how or where the products were made.", why: "정답. 1990년대 생산 환경 비판." },
            { text: "The slogan was too long to remember.", why: "짧고 기억하기 쉽다고 했습니다." },
            { text: "The adverts only showed professional athletes.", why: "첫 광고는 일반인이었습니다." },
          ],
          answer: 0,
          feedback: fb("균형 잡힌 글의 비판 부분.", "a brand built on personal determination says little about how or where its products are made", "Nevertheless로 결론 전환.", "Critics have pointed out that …", "비평가들은 ~을 지적했다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a charity appeal", titleKo: "듣기: 자선 모금 호소",
      objective: "연습용 가상 푸드뱅크 모금 호소 방송을 듣고 화자가 사용하는 설득 기법(감정 호소, 구체적 수치, 행동 촉구)을 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:ethos-pathos-logos"],
          audio: "Appeal (practice scenario): Tonight, somewhere in this city, a mother will go without dinner so that her children can eat.",
          options: ["It appeals to the listener's emotions.", "It presents statistics.", "It describes the speaker's qualifications."], answers: ["It appeals to the listener's emotions."],
          feedback: fb("pathos = 구체적 장면으로 감정에 호소.", "a mother will go without dinner so that her children can eat", "go without = ~ 없이 지내다.", "go without food", "굶다"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:appeal"],
          audio: "We are appealing for donations of tinned food and warm clothing.",
          answers: ["We are appealing for donations of tinned food and warm clothing.", "We are appealing for donations of tinned food and warm clothing", "We're appealing for donations of tinned food and warm clothing"],
          feedback: fb("appeal for + 필요한 것.", "We are appealing for donations of tinned food and warm clothing.", "tinned = 통조림의 (미국 canned).", "appeal for donations", "기부를 호소하다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:ethos-pathos-logos"],
          audio: "Appeal: Just ten pounds provides a family with a week of healthy meals.",
          options: ["It makes the donation feel small and the result concrete.", "It asks for a very large donation.", "It complains about the government."], answers: ["It makes the donation feel small and the result concrete."],
          feedback: fb("logos + 구체성: 작은 금액 → 구체적 결과.", "Just ten pounds provides a family with a week of healthy meals.", "Just = 단지 (작게 보이게).", "for as little as …", "~만으로도"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:rule-of-three"],
          audio: "Give what you can, tell your friends, and help us reach every family in need.",
          answers: ["Give what you can, tell your friends, and help us reach every family in need.", "Give what you can, tell your friends, and help us reach every family in need", "Give what you can, tell your friends and help us reach every family in need"],
          feedback: fb("명령문 세 개 + 마지막이 가장 긺.", "GIVE what you CAN, | TELL your FRIENDS, | and HELP us reach EVery FAMily in NEED.", "3의 법칙과 행동 촉구.", "families in need", "도움이 필요한 가정"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:urge"],
          audio: "Appeal: Our shelves are almost empty, and winter is coming. Please, don't wait until tomorrow.",
          options: ["The speaker creates a sense of urgency.", "The speaker says there is plenty of food.", "The speaker asks people to wait until spring."], answers: ["The speaker creates a sense of urgency."],
          feedback: fb("긴박감(urgency) 조성.", "Our shelves are almost empty, and winter is coming.", "시간 압박은 흔한 설득 기법.", "a sense of urgency", "긴박감"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:ethos-pathos-logos"],
          target: "Friend: Did you find that appeal persuasive? Why?", promptKo: "emotion / emotional / statistics / numbers / urgent / concrete 중 하나를 써서 이유를 설명하세요.",
          requirements: [
            { pattern: "\\b(emotion|emotional|emotions|statistic|statistics|numbers|figures|urgent|urgency|concrete|specific)\\b", label: "설득 기법 언급" },
          ],
          feedback: fb("기법을 짚어 평가.", "Yes, because it was emotional but also concrete: it told me exactly what ten pounds would do.", "but also로 두 요소 연결.", "It struck a balance.", "균형을 잘 잡았다."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a persuasive article", titleKo: "쓰기: 설득하는 기사",
      objective: "'모든 학교에서 응급처치를 가르쳐야 한다'는 주제로 설득하는 기사를 씁니다. 수사 의문문, 3의 법칙, 근거(logos), 감정 호소(pathos), 행동 촉구를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:rhetorical-devices"], prompt: "Which opening is the most effective for a persuasive article?",
          options: [
            { text: "What would you do if a friend suddenly collapsed in front of you?", why: "정답. 독자를 상황 속에 넣는 수사 의문문." },
            { text: "In this article I will write about first aid.", why: "밋밋하고 주의를 끌지 못합니다." },
            { text: "First aid is a thing that exists.", why: "의미 없는 문장입니다." },
          ],
          answer: 0,
          feedback: fb("hook = 첫 문장으로 주의 끌기.", "What would you do if a friend suddenly collapsed in front of you?", "가정법 질문으로 독자 참여.", "Picture this: …", "이런 장면을 떠올려 보세요: …"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:rule-of-three"], instruction: "Rewrite as one sentence using the rule of three with parallel verbs.", source: "First aid lessons are cheap. They are quick to teach. Also, they can save lives.",
          answers: ["First aid lessons are cheap, quick to teach and can save lives", "First aid lessons are cheap, quick to teach and capable of saving lives", "First aid lessons are cheap, quick and life-saving", "First aid lessons are cheap, quick to teach and potentially life-saving"],
          feedback: fb("세 형용사(구)로 병렬.", "First aid lessons are cheap, quick to teach and potentially life-saving.", "마지막이 가장 강력하게.", "cheap, quick and effective", "싸고, 빠르고, 효과적인"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:rhetorical-devices", "grammar:rule-of-three", "grammar:ethos-pathos-logos"],
          prompt: "Write a persuasive article (130–170 words) arguing that every secondary school should teach first aid.",
          promptKo: "'모든 중·고등학교가 응급처치를 가르쳐야 한다'고 주장하는 설득 기사를 130~170단어로 쓰세요. 수사 의문문(?), 3의 법칙(A, B and C), 근거 표현(research / evidence / studies / according to), 강한 설득 어휘(vital / essential / compelling / undeniable / crucial), 행동 촉구(I urge / let's / we must)를 넣으세요.",
          minWords: 130,
          requirements: [
            { pattern: "\\?", label: "수사 의문문" },
            { pattern: "\\b\\w+, [\\w -]+,? and \\w+", label: "3의 법칙" },
            { pattern: "\\b(research|evidence|studies|according to|figures|data)\\b", label: "근거 (logos)" },
            { pattern: "\\b(vital|essential|compelling|undeniable|crucial)\\b", label: "설득 어휘" },
            { pattern: "\\b(i urge|let's|let us|we must|it is time)\\b", label: "행동 촉구" },
          ],
          sample: "What would you do if a classmate suddenly collapsed in front of you? Most teenagers would have no idea, and that is a problem we can easily solve. Every secondary school should teach first aid.\nThe case is compelling. According to the American Heart Association, immediate CPR can double or triple a person's chance of surviving a cardiac arrest. Yet in an emergency, the first person on the scene is rarely a doctor; it is usually a friend, a relative or a stranger. Teaching young people what to do turns them from helpless bystanders into confident helpers.\nFirst aid lessons are cheap, quick to teach and potentially life-saving. A few hours each year would be enough to cover the basics, from treating burns to performing chest compressions. Imagine knowing that your child could save a life.\nIt is vital that we stop treating these skills as optional. I urge parents, teachers and politicians to support compulsory first aid lessons in every school.",
          feedback: fb("hook → 근거 → 이점 3개 → 감정 → 행동 촉구.", "First aid lessons are cheap, quick to teach and potentially life-saving.", "ethos·pathos·logos를 고르게.", "I urge you to support …", "~을 지지해 주시기를 촉구합니다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Ethos, pathos and logos", titleKo: "에토스·파토스·로고스",
      objective: "아리스토텔레스의 세 가지 설득 방식(신뢰 ethos, 감정 pathos, 논리 logos)을 각각 드러내는 영어 표현과 문법 구조를 익히고 상황에 맞게 조합합니다.",
      grammarTopicId: "ethos-pathos-logos",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:ethos-pathos-logos"], prompt: "'As a nurse with twenty years' experience, I have seen the damage that smoking does.' This mainly uses ___.",
          options: [
            { text: "ethos: the speaker's credibility", why: "정답. 경력으로 신뢰를 얻습니다." },
            { text: "logos: statistics and logic", why: "수치나 논리 전개가 중심이 아닙니다." },
            { text: "pathos: pure emotion", why: "경력과 자격이 핵심입니다." },
          ],
          answer: 0,
          feedback: fb("As + 직업/경험 = ethos.", "As a nurse with twenty years' experience, I have seen …", "twenty years' experience (복수 소유격).", "Speaking as a parent, …", "부모로서 말씀드리자면, …"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:ethos-pathos-logos"], sentence: "If we reduce speed limits, there will be fewer accidents; ___, lives will be saved.",
          answers: ["therefore", "consequently", "as a result", "thus", "hence"], traps: { however: "however는 대조입니다. 결과를 나타내는 말이 필요합니다.", although: "although는 접속사로 세미콜론 뒤 이 자리에 맞지 않습니다." },
          feedback: fb("logos = 원인 → 결과의 논리.", "If we reduce speed limits, there will be fewer accidents; therefore, lives will be saved.", "세미콜론 + 연결 부사 + 쉼표.", "It follows that …", "따라서 ~이다."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:ethos-pathos-logos"], sentence: "Imagine you are a child who have never seen the sea.",
          answers: ["Imagine you are a child who has never seen the sea", "Imagine being a child who has never seen the sea"],
          feedback: fb("관계대명사 who의 동사는 선행사(a child)에 일치.", "Imagine you are a child who has never seen the sea.", "Imagine … = pathos의 대표 표현.", "Imagine how it feels to …", "~하는 기분이 어떨지 상상해 보세요."),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:ethos-pathos-logos"], instruction: "Add logos: begin with 'Research shows that' and keep the meaning.", source: "Children who read for pleasure do better at school.",
          answers: ["Research shows that children who read for pleasure do better at school", "Research shows that children who read for pleasure perform better at school"],
          feedback: fb("근거 표현 + that절.", "Research shows that children who read for pleasure do better at school.", "Research는 불가산, shows.", "Studies suggest that …", "연구들은 ~을 시사한다."),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:ethos-pathos-logos"], prompt: "Which sentence is the clearest example of pathos?",
          options: [
            { text: "Every night, thousands of families go to bed cold and afraid.", why: "정답. 감정을 불러일으키는 구체적 장면." },
            { text: "Heating costs rose by 12% last year.", why: "12%라는 수치로 논리에 호소하는 logos입니다. pathos는 추위와 두려움처럼 감정을 건드립니다." },
            { text: "I have worked in housing policy for fifteen years.", why: "15년 경력으로 신뢰를 얻는 ethos입니다. pathos는 추위와 두려움처럼 감정을 건드립니다." },
          ],
          answer: 0,
          feedback: fb("pathos = 감정적 형용사 + 생생한 장면.", "Every night, thousands of families go to bed cold and afraid.", "cold and afraid = 감정어.", "heartbreaking", "가슴 아픈"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:ethos-pathos-logos"], ko: "전문가로서 저는 증거가 명확하다고 말씀드릴 수 있습니다.",
          words: ["As", "an", "expert,", "I", "can", "tell", "you", "that", "the", "evidence", "is", "clear"], answers: ["As an expert, I can tell you that the evidence is clear"],
          feedback: fb("ethos + logos 결합.", "As an expert, I can tell you that the evidence is clear.", "As + 신분, 주절.", "In my experience, …", "제 경험으로는, …"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:ethos-pathos-logos"], source: "증거는 명확합니다. 우리가 지금 행동하지 않으면 다음 세대가 그 대가를 치를 것입니다.",
          answers: ["The evidence is clear. If we do not act now, the next generation will pay the price", "The evidence is clear. If we don't act now, the next generation will pay the price", "The evidence is clear: if we don't act now, the next generation will pay the price", "The evidence is clear. Unless we act now, the next generation will pay the price", "The evidence is clear. If we do not act now, future generations will pay the price"],
          feedback: fb("logos(증거) + pathos(다음 세대).", "The evidence is clear. If we don't act now, the next generation will pay the price.", "pay the price = 대가를 치르다.", "pay a heavy price", "큰 대가를 치르다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 6 exam", titleKo: "6단원 시험",
      objective: "C1 6단원의 설득 어휘, 마케팅 어휘, 수사 기법, 3의 법칙, 에토스·파토스·로고스, 효과적인 멈춤, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:compelling"], prompt: "The lawyer presented a ___ argument, and the jury was convinced.",
          options: [
            { text: "compelling", why: "정답." },
            { text: "compelled", why: "compelled는 '강요받은'입니다." },
            { text: "compulsory", why: "compulsory는 '의무적인'입니다." },
          ],
          answer: 0,
          feedback: fb("compelling argument = 설득력 있는 주장.", "The lawyer presented a compelling argument.", "compel / compelling / compulsory 구별.", "compulsory education", "의무 교육"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:endorse"], sentence: "The famous chef agreed to ___ the new range of kitchen knives.",
          answers: ["endorse", "promote", "advertise"], traps: { endorsed: "agreed to 뒤에는 동사원형이 필요합니다.", endorsement: "to 뒤에 명사는 올 수 없습니다." },
          feedback: fb("agree to + 동사원형.", "The chef agreed to endorse the new range.", "endorse = 광고·보증하다.", "a celebrity endorsement", "유명인 광고"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:rule-of-three"], sentence: "Our volunteers are kind, patient and they work hard.",
          answers: ["Our volunteers are kind, patient and hard-working", "Our volunteers are kind, patient and hardworking"],
          feedback: fb("세 형용사로 병렬.", "Our volunteers are kind, patient and hard-working.", "절을 섞지 않습니다.", "kind, patient and generous", "친절하고 인내심 있고 너그러운"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:rhetorical-devices"], prompt: "'It is not the critic who counts …' (Theodore Roosevelt, 1910) The structure 'It is not X who …, but Y' creates ___.",
          options: [
            { text: "a contrast that highlights Y", why: "정답. 대조로 Y를 강조합니다." },
            { text: "a polite question", why: "물음표도 의문문 어순도 없습니다. not X but Y는 X를 밀어내고 Y를 돋보이게 합니다." },
            { text: "a reported statement", why: "간접 화법이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("not X but Y = antithesis.", "It is not the critic who counts … The credit belongs to the man who is actually in the arena.", "It-cleft + 대조.", "not X but Y", "X가 아니라 Y"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:vital"], sentence: "It is ___ that we reach a decision before the end of the week.",
          answers: ["vital", "essential", "crucial", "important", "imperative"], traps: { vitally: "it is 뒤에는 형용사가 필요합니다.", vitality: "명사는 이 자리에 맞지 않습니다." },
          feedback: fb("It is vital that + 주어 + (should) 동사원형.", "It is vital that we reach a decision.", "격식체에서는 가정법 현재도 가능.", "It is vital that he be informed.", "그가 반드시 통보받아야 한다."),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading", "vocab:slogan"], passage: ARTICLE, question: "Which feature of the slogan does the writer NOT mention?",
          options: [
            { text: "It rhymes.", why: "정답. 운율(rhyme)은 언급하지 않았습니다." },
            { text: "It is short and rhythmic.", why: "First 뒤에 short, rhythmic이라고 나옵니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
            { text: "It is an imperative.", why: "Second 뒤에 it is an imperative라고 나옵니다. NOT이 있으니 본문에 없는 것을 골라야 합니다." },
          ],
          answer: 0,
          feedback: fb("NOT 문제: 본문과 대조.", "it is short, rhythmic and easy to remember … it is an imperative … it says nothing about shoes", "rhythmic ≠ rhyming.", "a catchy rhyme", "귀에 쏙 들어오는 운율"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:pausing-for-effect"],
          audio: "There is only one thing standing between us and success ... fear.",
          options: ["The speaker pauses before the key word 'fear'.", "The speaker pauses after 'only'.", "The speaker does not pause."], answers: ["The speaker pauses before the key word 'fear'."],
          feedback: fb("핵심어 앞 멈춤.", "there is ONly ONE thing standing between us and sucCESS | FEAR.", "멈춘 뒤 한 단어로 강조.", "And the answer is … | no.", "그리고 답은 … 아니오."),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["grammar:rhetorical-devices"], instruction: "Rewrite as a rhetorical question beginning 'Can we really …'.", source: "We cannot afford to ignore this problem any longer.",
          answers: ["Can we really afford to ignore this problem any longer?", "Can we really afford to ignore this problem any longer"],
          feedback: fb("부정 진술 → 수사 의문문.", "Can we really afford to ignore this problem any longer?", "답은 '아니다'로 정해져 있음.", "Can we really say that …?", "정말 ~라고 말할 수 있습니까?"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["grammar:ethos-pathos-logos"], prompt: "'Since 2015, the number of cyclists has doubled, while accidents have fallen by a third.' This appeal is mainly ___.",
          options: [
            { text: "logos", why: "정답. 수치와 논리." },
            { text: "pathos", why: "감정적 장면이 없습니다." },
            { text: "ethos", why: "화자의 자격 언급이 없습니다." },
          ],
          answer: 0,
          feedback: fb("수치·통계 = logos.", "the number of cyclists has doubled, while accidents have fallen by a third", "while = 반면에.", "fall by a third", "3분의 1 감소하다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["vocab:urge", "grammar:rule-of-three"], source: "기부하고, 자원봉사하고, 이 소식을 널리 알려 주시기를 강력히 권합니다.",
          answers: ["I urge you to donate, volunteer and spread the word", "I urge you to donate, to volunteer and to spread the word", "I urge you to donate, volunteer, and spread the word", "I urge everyone to donate, volunteer and spread the word", "I urge you to give, volunteer and spread the word"],
          feedback: fb("urge + 목적어 + to + 세 동사.", "I urge you to donate, volunteer and spread the word.", "spread the word = 소문을 내다.", "spread the word", "널리 알리다"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "rhetorical-devices",
      level: "C1",
      title: "Rhetorical devices",
      titleKo: "수사 기법 (반복·대조·병렬·수사 의문문)",
      concept:
        "수사 기법(rhetorical devices)은 내용을 바꾸지 않고 형식을 통해 메시지를 더 기억에 남고 설득력 있게 만드는 장치입니다. 대표적인 것은 같은 말로 여러 절을 시작하는 반복(anaphora), 반대되는 생각을 같은 구조에 담는 대조(antithesis), 같은 문법 형태를 나란히 놓는 병렬 구조(parallelism), 답을 기대하지 않는 수사 의문문, 그리고 화자와 청중을 묶는 포괄적 we입니다. 이 기법들은 모두 정확한 문법 구조를 바탕으로 합니다.",
      structure: {
        formulas: [
          "반복(anaphora): We shall fight …, we shall fight …, we shall fight …",
          "대조(antithesis): not X but Y / X, not Y / It is not X that …, it is Y",
          "병렬 구조: to + V, to + V and to + V / -ing, -ing and -ing",
          "수사 의문문: Who …? / How can we …? / Isn't it time …?",
          "포괄적 we: Together, we can … / Let's …",
        ],
        parts: [
          { label: "anaphora", ko: "절 첫머리 반복" },
          { label: "antithesis", ko: "대조되는 생각의 병치" },
          { label: "parallelism", ko: "같은 문법 형태 나열" },
          { label: "rhetorical question", ko: "답이 정해진 질문" },
        ],
        wordOrder: "병렬 구조에서는 각 항목의 품사와 형태가 같아야 합니다: 'to learn, to grow and to lead' (O) / 'to learn, growing and leadership' (X). 대조에서는 대조되는 두 요소를 같은 위치에 둡니다: 'Ask not what your country can do for you – ask what you can do for your country.'",
      },
      explanation: [
        {
          heading: "반복과 병렬 구조",
          body:
            "반복(anaphora)은 연설에서 가장 강력한 기법 중 하나입니다. 처칠은 1940년 6월 4일 하원 연설에서 'We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields and in the streets'라고 말했고, 마틴 루서 킹은 1963년 워싱턴 행진 연설에서 'I have a dream'을 여러 번 반복했습니다. 반복은 청중이 핵심 메시지를 놓치지 않게 하고, 리듬을 만들어 감정을 고조시킵니다. 반복이 효과를 내려면 뒤에 오는 부분도 병렬 구조를 지켜야 합니다. 'We will rebuild our schools, we will improve our hospitals and our roads will be repaired'처럼 마지막에 수동태로 바뀌면 리듬이 깨집니다. 같은 주어, 같은 시제, 같은 품사를 유지하세요.",
        },
        {
          heading: "대조",
          body:
            "대조(antithesis)는 반대되는 두 생각을 같은 문법 틀 안에 나란히 놓아 차이를 선명하게 만듭니다. 존 F. 케네디는 1961년 취임 연설에서 'Ask not what your country can do for you – ask what you can do for your country'라고 말했습니다. 여기서는 you와 your country의 자리를 바꾸는 방식(chiasmus)으로 대조를 만들었습니다. 일상적인 설득문에서는 'not X but Y', 'X, not Y', 'It is not X that matters, it is Y' 같은 구조가 자주 쓰입니다: 'This is not about money; it is about fairness.' 대조되는 두 요소는 같은 품사여야 합니다. 'not words but acting'이 아니라 'not words but actions'입니다.",
        },
        {
          heading: "수사 의문문과 포괄적 we",
          body:
            "수사 의문문은 대답을 기대하지 않고 청중이 마음속으로 답하게 만드는 질문입니다. 'Who wants to breathe polluted air?'는 사실상 'Nobody wants to breathe polluted air'라는 뜻이지만, 질문 형태로 바꾸면 청중이 스스로 결론에 도달한 느낌을 줍니다. 'Can we really afford to …?', 'Isn't it time we …?', 'How many more … must …?' 같은 틀이 유용합니다. 단, 너무 많이 쓰면 공격적이거나 유치하게 들리므로 글 하나에 한두 번이 적당합니다. 포괄적 we(inclusive we)는 화자와 청중을 한편으로 묶습니다: 'Together, we can make a difference.' you만 반복하면 청중을 비난하는 느낌을 줄 수 있으므로 we와 let's를 함께 활용하세요.",
        },
      ],
      examples: [
        { en: "We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.", ko: "우리는 해변에서 싸울 것이고, 상륙지에서 싸울 것이며, 들판에서 싸울 것입니다.", note: "반복 (처칠, 1940)" },
        { en: "Ask not what your country can do for you – ask what you can do for your country.", ko: "국가가 여러분을 위해 무엇을 해 줄지 묻지 말고, 여러분이 국가를 위해 무엇을 할 수 있을지 물으십시오.", note: "대조 (케네디, 1961)" },
        { en: "This is not about money; it is about fairness.", ko: "이것은 돈의 문제가 아니라 공정함의 문제입니다.", note: "not X, but Y" },
        { en: "Who wants to breathe polluted air?", ko: "누가 오염된 공기를 마시고 싶겠습니까?", note: "수사 의문문" },
        { en: "We need leaders who listen, leaders who learn and leaders who act.", ko: "우리에게는 경청하고, 배우고, 행동하는 지도자가 필요합니다.", note: "반복 + 병렬" },
        { en: "Together, we can make this city safer for everyone.", ko: "함께라면 우리는 이 도시를 모두에게 더 안전하게 만들 수 있습니다.", note: "포괄적 we" },
      ],
      mistakes: [
        { wrong: "We will rebuild our schools, we will improve our hospitals and our roads will be repaired.", right: "We will rebuild our schools, we will improve our hospitals and we will repair our roads.", why: "반복 구조의 마지막에서 형태가 바뀌면 효과가 사라집니다." },
        { wrong: "It's not about words but acting.", right: "It's not about words but about actions.", why: "대조되는 두 요소는 같은 품사로." },
        { wrong: "Who doesn't want clean air? Who doesn't want safe streets? Who doesn't want good schools? Who doesn't want …? (질문만 열 개)", right: "Who doesn't want clean air, safe streets and good schools? Then let's act.", why: "수사 의문문을 남용하면 설득력이 떨어집니다." },
      ],
      comparison: {
        title: "평범한 문장 vs 수사적 문장",
        headers: ["평범한 문장", "수사 기법 적용"],
        rows: [
          { a: "Nobody wants pollution.", b: "Who wants to breathe polluted air? (수사 의문문)" },
          { a: "Money is less important than fairness here.", b: "This is not about money; it is about fairness. (대조)" },
          { a: "We will fix schools, hospitals and roads.", b: "We will fix our schools, we will fix our hospitals, we will fix our roads. (반복)" },
          { a: "You must change.", b: "Together, we can change. (포괄적 we)" },
        ],
        summary: "같은 내용도 반복, 대조, 병렬, 질문의 형식을 입히면 기억에 남고 설득력이 커집니다.",
      },
    },
    {
      id: "rule-of-three",
      level: "C1",
      title: "The rule of three (tricolon)",
      titleKo: "3의 법칙 (세 항목 병렬)",
      concept:
        "3의 법칙(the rule of three)은 생각이나 예시를 세 개로 묶어 나열하는 기법입니다. 세 항목은 패턴을 만들기에 충분하면서도 기억하기 쉬운 최소 단위여서, 연설, 광고, 글의 결론에서 매우 자주 쓰입니다. 수사학에서는 tricolon이라고 부릅니다. 효과를 내려면 세 항목의 문법 형태가 같아야 하고, 보통 마지막 항목을 가장 길거나 강하게 만들어 절정(climax)을 이룹니다.",
      structure: {
        formulas: [
          "A, B and C (형용사·명사·동사 세 개)",
          "to + V, to + V and to + V",
          "주어 + V, 주어 + V, 주어 + V (세 개의 절)",
          "First, … Second, … Third/Finally, … (세 가지 이유)",
          "짧은 항목 → 긴 항목 (점층)",
        ],
        parts: [
          { label: "same form", ko: "세 항목의 품사·형태 일치" },
          { label: "climax", ko: "마지막 항목을 가장 강하게" },
          { label: "punctuation", ko: "A, B and C (영국식) / A, B, and C (옥스퍼드 쉼표)" },
        ],
        wordOrder: "형용사 세 개: 'simple, effective and affordable'. 명사구 세 개: 'courage, patience and faith in each other'. 비교급 세 개: 'faster, cheaper and more reliable'. 마지막 항목 앞의 쉼표(Oxford comma)는 미국식 글과 일부 출판사에서 쓰며, 영국식에서는 흔히 생략합니다. 둘 다 맞지만 한 글 안에서는 통일하세요.",
      },
      explanation: [
        {
          heading: "왜 셋인가",
          body:
            "둘은 대조처럼 들리고, 넷 이상은 목록처럼 들립니다. 셋은 패턴이 시작되었다가 완성되는 느낌을 주어 귀에 가장 자연스럽게 남습니다. 율리우스 카이사르의 'Veni, vidi, vici (I came, I saw, I conquered)', 링컨이 1863년 게티즈버그 연설에서 말한 'government of the people, by the people, for the people', 토니 블레어가 1996년 노동당 대회에서 우선순위를 'education, education, education'이라고 말한 것이 모두 3의 법칙입니다. 광고에서도 'faster, cheaper, better' 같은 형태가 흔합니다. 이렇게 셋으로 묶으면 듣는 사람은 메시지를 하나의 완결된 덩어리로 기억합니다.",
        },
        {
          heading: "형태를 일치시키기",
          body:
            "3의 법칙의 힘은 리듬에서 나오고, 리듬은 문법적 병렬 구조에서 나옵니다. 'The plan will create jobs, reducing crime and improve schools'처럼 형태가 섞이면 리듬이 무너지고 문법적으로도 틀립니다. will 뒤에 오는 세 동사는 모두 원형이어야 합니다: 'create jobs, reduce crime and improve schools'. 형용사 둘에 절 하나를 섞는 것도 흔한 실수입니다: 'kind, patient and they work hard' → 'kind, patient and hard-working'. 항목을 쓰기 전에 '세 항목이 모두 같은 질문에 답하는가, 같은 품사인가'를 확인하세요.",
        },
        {
          heading: "점층과 절정",
          body:
            "세 항목 중 마지막을 가장 길거나 의미상 가장 강하게 배치하면 자연스러운 절정이 생깁니다. 'The course was challenging, rewarding and life-changing'에서 life-changing은 앞의 두 단어보다 강한 의미를 가집니다. 'We will work hard, we will work together, and we will build a country our children can be proud of'처럼 마지막 절을 길게 늘이는 방식도 효과적입니다. 영어에는 무겁고 긴 정보를 문장 끝에 두는 경향(end-weight)이 있어서, 이렇게 배치하면 문장이 안정적으로 끝납니다. 반대로 가장 강한 항목을 처음에 두면 뒤로 갈수록 힘이 빠지는 느낌을 줍니다.",
        },
      ],
      examples: [
        { en: "I came, I saw, I conquered.", ko: "왔노라, 보았노라, 이겼노라.", note: "카이사르, 세 개의 절" },
        { en: "Government of the people, by the people, for the people.", ko: "국민의, 국민에 의한, 국민을 위한 정부.", note: "링컨, 1863" },
        { en: "Our product is faster, cheaper and more reliable.", ko: "저희 제품은 더 빠르고, 더 저렴하며, 더 믿을 수 있습니다.", note: "비교급 세 개" },
        { en: "Our aim is simple: to learn, to share and to grow.", ko: "우리의 목표는 간단합니다. 배우고, 나누고, 성장하는 것입니다.", note: "to부정사 세 개" },
        { en: "The course was challenging, rewarding and life-changing.", ko: "그 과정은 힘들었고, 보람 있었으며, 인생을 바꿔 놓았습니다.", note: "점층" },
        { en: "Give what you can, tell your friends, and help us reach every family in need.", ko: "할 수 있는 만큼 기부하고, 친구들에게 알리고, 도움이 필요한 모든 가정에 닿을 수 있게 도와주세요.", note: "명령문 세 개, 마지막이 가장 긺" },
      ],
      mistakes: [
        { wrong: "The plan will create jobs, reducing crime and improve schools.", right: "The plan will create jobs, reduce crime and improve schools.", why: "세 동사의 형태를 일치시킵니다." },
        { wrong: "Our volunteers are kind, patient and they work hard.", right: "Our volunteers are kind, patient and hard-working.", why: "형용사 둘 + 절 하나는 병렬이 아닙니다." },
        { wrong: "The course was life-changing, rewarding and OK.", right: "The course was challenging, rewarding and life-changing.", why: "가장 강한 항목을 마지막에 두어야 절정이 생깁니다." },
      ],
      comparison: {
        title: "두 항목 vs 세 항목",
        headers: ["두 항목", "세 항목"],
        rows: [
          { a: "fast and cheap", b: "fast, cheap and reliable" },
          { a: "대조나 균형의 느낌", b: "완결과 리듬의 느낌" },
          { a: "We came and we saw.", b: "We came, we saw, we conquered." },
        ],
        summary: "세 항목, 같은 형태, 마지막에 가장 강한 것: 이것이 3의 법칙입니다.",
      },
    },
    {
      id: "ethos-pathos-logos",
      level: "C1",
      title: "Ethos, pathos and logos",
      titleKo: "에토스·파토스·로고스 (세 가지 설득 방식)",
      concept:
        "고대 그리스 철학자 아리스토텔레스는 『수사학』에서 설득의 세 가지 방식을 구분했습니다. 에토스(ethos)는 화자의 신뢰성과 인격에 기대는 설득, 파토스(pathos)는 청중의 감정에 호소하는 설득, 로고스(logos)는 논리와 증거에 기대는 설득입니다. 영어에는 각 방식을 드러내는 전형적인 표현과 문법 구조가 있으며, 효과적인 설득문은 세 가지를 균형 있게 섞습니다.",
      structure: {
        formulas: [
          "Ethos: As a/an + 직업/신분, I … / With … years' experience, … / Speaking as …",
          "Pathos: Imagine … / Picture … / 감정 형용사 (heartbreaking, terrifying) / 구체적 개인 사례",
          "Logos: Research shows that … / According to … / If …, then … / therefore, consequently / 수치",
        ],
        parts: [
          { label: "ethos", ko: "신뢰: 경험, 자격, 공정함" },
          { label: "pathos", ko: "감정: 장면, 개인 이야기, 감정어" },
          { label: "logos", ko: "논리: 증거, 수치, 인과 관계" },
        ],
        wordOrder: "Ethos 표현은 보통 문장 앞에 둡니다: 'As a doctor, I …'. 이때 As 뒤의 명사와 주절의 주어가 같은 사람이어야 합니다. 'As a doctor, the evidence is clear'는 의사가 증거라는 뜻이 되어 틀립니다. Logos의 결과 표현은 '; therefore,' 또는 '. As a result,'처럼 문장부호에 주의합니다.",
      },
      explanation: [
        {
          heading: "에토스: 왜 이 사람의 말을 믿어야 하는가",
          body:
            "에토스는 청중이 화자를 믿게 만드는 요소입니다. 전문 지식(As a nurse with twenty years' experience …), 개인적 경험(Having lived in three countries, I …), 공정한 태도(I understand the concerns of those who disagree …)가 모두 에토스를 높입니다. 반대 의견을 인정하는 것도 신뢰를 줍니다. 문법적으로는 As + 명사, Having + 과거분사, With + 명사구 같은 도입 구조가 자주 쓰이는데, 이 구조의 의미상 주어는 반드시 주절의 주어와 같아야 합니다. 'As a teacher, my students …'는 '내 학생들이 교사다'라는 뜻이 되므로 'As a teacher, I have seen my students …'로 고쳐야 합니다.",
        },
        {
          heading: "파토스: 청중의 마음을 움직이기",
          body:
            "파토스는 감정에 호소합니다. 가장 효과적인 방법은 추상적인 숫자 대신 구체적인 한 사람이나 장면을 보여 주는 것입니다. 'Many families are poor'보다 'Tonight, a mother will go without dinner so that her children can eat'가 훨씬 강하게 와닿습니다. Imagine …, Picture this: … 같은 명령문은 청중을 장면 속으로 끌어들이고, heartbreaking, devastating, terrified 같은 감정어는 분위기를 만듭니다. 그러나 감정 호소만 계속되면 조작적이라는 인상을 주므로, 근거(logos)와 함께 써야 합니다. 특히 학술적이거나 공식적인 글에서는 파토스를 절제해야 합니다.",
        },
        {
          heading: "로고스: 근거와 논리",
          body:
            "로고스는 증거와 추론으로 설득합니다. 'Research shows that …', 'According to …', 'The figures speak for themselves' 같은 표현으로 근거를 제시하고, 'If …, then …', 'therefore', 'consequently', 'It follows that …'으로 논리를 연결합니다. 수치를 인용할 때는 출처를 함께 밝히는 것이 원칙입니다. 원인과 결과를 연결하는 부사는 문장부호에 주의해야 합니다: 'There will be fewer accidents; therefore, lives will be saved.' 세 가지 방식을 조합한 예는 다음과 같습니다: 'As a paramedic (ethos), I have held the hands of people who did not survive (pathos). Research shows that immediate CPR can double or triple survival rates (logos).' 이렇게 셋을 섞으면 청중의 머리와 마음을 동시에 움직일 수 있습니다.",
        },
      ],
      examples: [
        { en: "As a nurse with twenty years' experience, I have seen the damage that smoking does.", ko: "20년 경력의 간호사로서 저는 흡연이 어떤 해를 끼치는지 보아 왔습니다.", note: "ethos" },
        { en: "Every night, thousands of families go to bed cold and afraid.", ko: "매일 밤 수천 가정이 춥고 두려운 채로 잠자리에 듭니다.", note: "pathos" },
        { en: "Research shows that children who read for pleasure do better at school.", ko: "연구에 따르면 즐거움을 위해 책을 읽는 아이들이 학업 성취가 더 높습니다.", note: "logos" },
        { en: "If we reduce speed limits, there will be fewer accidents; therefore, lives will be saved.", ko: "제한 속도를 낮추면 사고가 줄어들고, 따라서 생명을 구할 수 있습니다.", note: "logos, 인과" },
        { en: "Imagine you are a child who has never seen the sea.", ko: "바다를 한 번도 본 적 없는 아이라고 상상해 보세요.", note: "pathos, Imagine" },
        { en: "I understand why some people are worried, and their concerns deserve a serious answer.", ko: "일부 사람들이 왜 걱정하는지 이해하며, 그 우려는 진지한 답을 받을 만합니다.", note: "ethos, 반대 의견 인정" },
      ],
      mistakes: [
        { wrong: "As a doctor, the evidence is clear to me.", right: "As a doctor, I can tell you that the evidence is clear.", why: "As + 명사의 의미상 주어와 주절의 주어를 일치시킵니다." },
        { wrong: "There will be fewer accidents, therefore lives will be saved.", right: "There will be fewer accidents; therefore, lives will be saved.", why: "therefore는 접속사가 아니므로 쉼표만으로 두 절을 잇지 않습니다." },
        { wrong: "Research show that exercise improves mood.", right: "Research shows that exercise improves mood.", why: "research는 불가산 명사로 단수 동사를 씁니다." },
      ],
      comparison: {
        title: "세 가지 설득 방식 비교",
        headers: ["방식", "대표 표현"],
        rows: [
          { a: "Ethos (신뢰)", b: "As a …, I … / In my twenty years as … / I understand the concerns …" },
          { a: "Pathos (감정)", b: "Imagine … / Picture this … / heartbreaking, devastating / 개인 이야기" },
          { a: "Logos (논리)", b: "Research shows … / According to … / therefore / 수치와 출처" },
        ],
        summary: "신뢰로 귀를 열고, 감정으로 마음을 움직이고, 논리로 결정을 굳힙니다.",
      },
    },
  ],
  pron: [
    {
      id: "pausing-for-effect",
      level: "C1",
      title: "Pausing for effect",
      titleKo: "효과를 위한 멈춤 (극적 휴지)",
      sounds: [
        { symbol: "|", label: "짧은 멈춤 (약 0.5초)" },
        { symbol: "||", label: "긴 멈춤 (1초 이상): 핵심어 앞, 질문 뒤" },
        { symbol: "slow", label: "핵심 문장은 속도를 늦춤" },
        { symbol: "CAPS", label: "멈춘 뒤 오는 핵심어에 강한 강세" },
      ],
      mouth:
        "멈춤은 숨을 고르는 시간이기도 합니다. 멈추는 동안 입을 다물고 조용히 숨을 들이쉰 뒤, 다음 핵심어를 입을 크게 벌려 분명하게 시작합니다. '음', '어' 같은 소리로 침묵을 채우지 않는 것이 중요합니다. 침묵 자체가 강조의 신호입니다.",
      voicing:
        "멈춤 직전에는 음높이를 살짝 올리거나 유지하여 '아직 끝나지 않았다'는 긴장감을 만들고, 멈춘 뒤의 핵심어는 더 크고 길고 높게 말한 다음 끝에서 떨어뜨립니다. 핵심 문장에서는 말하는 속도를 평소의 2/3 정도로 늦추고 내용어 하나하나에 강세를 줍니다.",
      koreanDifficulty:
        "한국어 화자는 영어 발표에서 긴장하면 말이 빨라지고 멈춤 없이 이어 말하는 경향이 있습니다. 또 침묵을 실수로 여겨 '음', 'so', 'and' 같은 말로 채우기 쉽습니다. 영어 연설에서는 의도적인 침묵이 자신감과 권위의 표시로 받아들여지므로, 원고에 멈춤 표시(|, ||)를 미리 해 두고 연습하는 것이 효과적입니다.",
      stress:
        "멈춤 뒤의 단어는 핵강세(nuclear stress)를 받습니다: 'The answer is simple: || EDucation.' 세 항목 나열에서는 각 항목의 강세 음절에 힘을 주고 사이를 끊습니다: 'GOVernment of the PEOple, | by the PEOple, | for the PEOple.' 대조에서는 대조되는 두 단어가 가장 강합니다: 'This is NOT about MOney. | It's about PEOple.'",
      linking:
        "멈추는 지점에서는 연음을 하지 않고, 의미 덩어리 안에서는 자연스럽게 연결합니다: 'Imagine_a city | where_every child | can walk safely_to school.'",
      intonation:
        "수사 의문문 뒤에는 긴 멈춤을 두고, 답은 하강조로 짧게 말합니다: 'Is that fair? ↗ || No. ↘' 세 항목 나열에서는 앞의 두 항목을 상승조로, 마지막 항목을 하강조로 말해 완결감을 줍니다: 'faster ↗ | cheaper ↗ | and more reliable ↘'.",
      examples: [
        { word: "absolutely", ipa: "/ˈæbsəluːtli/", ko: "전적으로" },
        { word: "undeniable", ipa: "/ˌʌndɪˈnaɪəbl/", ko: "부정할 수 없는" },
        { word: "imagine", ipa: "/ɪˈmædʒɪn/", ko: "상상하다" },
        { word: "together", ipa: "/təˈɡeðə/", ko: "함께" },
        { word: "never", ipa: "/ˈnevə/", ko: "결코 ~않다" },
        { word: "today", ipa: "/təˈdeɪ/", ko: "오늘" },
        { word: "everyone", ipa: "/ˈevriwʌn/", ko: "모두" },
        { word: "future", ipa: "/ˈfjuːtʃə/", ko: "미래" },
        { word: "essential", ipa: "/ɪˈsenʃl/", ko: "필수적인" },
        { word: "persuade", ipa: "/pəˈsweɪd/", ko: "설득하다" },
        { word: "education", ipa: "/ˌedʒuˈkeɪʃn/", ko: "교육" },
      ],
    },
  ],
  vocab: [
    {
      id: "compelling", word: "compelling", ko: "설득력 있는, 강렬한", ipa: "/kəmˈpelɪŋ/", pos: "adjective", level: "C1",
      examples: [
        { en: "There is compelling evidence that smoking causes cancer.", ko: "흡연이 암을 유발한다는 설득력 있는 증거가 있다." },
        { en: "The documentary tells a compelling story.", ko: "그 다큐멘터리는 흡인력 있는 이야기를 들려준다." },
      ],
      synonyms: ["convincing", "persuasive", "powerful"], antonyms: ["weak", "unconvincing"], collocations: ["compelling evidence", "a compelling argument", "a compelling reason", "a compelling case"],
      mistake: "compelled(강요받은), compulsory(의무적인)와 구별.",
      usage: "너무 강력해서 믿거나 주목할 수밖에 없는.",
    },
    {
      id: "persuasive", word: "persuasive", ko: "설득력 있는", ipa: "/pəˈsweɪsɪv/", pos: "adjective", level: "C1",
      examples: [
        { en: "She made a persuasive case against the plan.", ko: "그녀는 그 계획에 반대하는 설득력 있는 주장을 펼쳤다." },
        { en: "He can be very persuasive when he wants something.", ko: "그는 뭔가를 원할 때 아주 설득력이 있다." },
      ],
      synonyms: ["convincing", "compelling", "influential"], antonyms: ["unconvincing", "weak"], collocations: ["a persuasive argument", "persuasive writing", "a persuasive speaker"],
      mistake: "동사 persuade /pəˈsweɪd/, 명사 persuasion. 발음 -sive /sɪv/.",
      usage: "다른 사람이 생각이나 행동을 바꾸게 만드는 힘이 있는.",
    },
    {
      id: "undeniable", word: "undeniable", ko: "부정할 수 없는", ipa: "/ˌʌndɪˈnaɪəbl/", pos: "adjective", level: "C1",
      examples: [
        { en: "It is undeniable that the climate is changing.", ko: "기후가 변하고 있다는 것은 부정할 수 없다." },
        { en: "She has an undeniable talent for music.", ko: "그녀는 음악에 부정할 수 없는 재능이 있다." },
      ],
      synonyms: ["indisputable", "unquestionable", "clear"], antonyms: ["doubtful", "questionable"], collocations: ["an undeniable fact", "undeniable evidence", "undeniably true"],
      mistake: "부사 undeniably는 형용사 자리에 쓰지 않습니다.",
      usage: "너무 분명해서 아무도 부인할 수 없는.",
    },
    {
      id: "urge", word: "urge", ko: "강력히 권고하다, 촉구하다", ipa: "/ɜːdʒ/", pos: "verb", level: "C1",
      examples: [
        { en: "Doctors urge the public to get vaccinated.", ko: "의사들은 대중에게 백신 접종을 강력히 권고한다." },
        { en: "I urge you to reconsider your decision.", ko: "결정을 재고해 주시기를 강력히 촉구합니다." },
      ],
      synonyms: ["encourage", "press", "call on"], antonyms: ["discourage", "dissuade"], collocations: ["urge somebody to do", "strongly urge", "urge caution"],
      mistake: "urge + 목적어 + to부정사. 형용사 urgent와 혼동 주의.",
      usage: "누군가에게 어떤 행동을 하라고 강하게 요청하다. 명사로는 '충동'(an urge to eat).",
    },
    {
      id: "vital", word: "vital", ko: "필수적인, 매우 중요한", ipa: "/ˈvaɪtl/", pos: "adjective", level: "B2",
      examples: [
        { en: "Clean water is vital for good health.", ko: "깨끗한 물은 건강에 필수적이다." },
        { en: "Teachers play a vital role in society.", ko: "교사는 사회에서 핵심적인 역할을 한다." },
      ],
      synonyms: ["essential", "crucial", "indispensable"], antonyms: ["unimportant", "minor"], collocations: ["vital for/to", "a vital role", "vital information", "It is vital that …"],
      mistake: "명사 vitality(활력)와 구별.",
      usage: "없어서는 안 될 만큼 중요한.",
    },
    {
      id: "appeal", word: "appeal", ko: "호소하다; 호소, 매력", ipa: "/əˈpiːl/", pos: "verb / noun", level: "B2",
      examples: [
        { en: "The police are appealing for witnesses.", ko: "경찰이 목격자를 찾고 있다." },
        { en: "The idea doesn't appeal to me.", ko: "그 아이디어는 내 마음에 들지 않는다." },
      ],
      synonyms: ["plead", "call", "attract"], antonyms: ["repel"], collocations: ["appeal for help", "appeal to somebody to do", "appeal to emotion", "broad appeal"],
      mistake: "appeal to + 사람 / appeal for + 필요한 것. 'appeal people'은 틀립니다.",
      usage: "도움을 간절히 요청하다, 또는 ~의 마음을 끌다.",
    },
    {
      id: "slogan", word: "slogan", ko: "표어, 광고 문구", ipa: "/ˈsləʊɡən/", pos: "noun", level: "B2",
      examples: [
        { en: "'Just Do It' is one of the most famous advertising slogans.", ko: "'Just Do It'은 가장 유명한 광고 문구 중 하나다." },
        { en: "Protesters chanted slogans outside the building.", ko: "시위대가 건물 밖에서 구호를 외쳤다." },
      ],
      synonyms: ["catchphrase", "tagline", "motto"], antonyms: [], collocations: ["an advertising slogan", "a campaign slogan", "chant slogans"],
      mistake: "발음 /ˈsləʊɡən/: 첫 음절 강세.",
      usage: "기억하기 쉬운 짧은 문구.",
    },
    {
      id: "endorse", word: "endorse", ko: "(공개적으로) 지지하다, 광고하다", ipa: "/ɪnˈdɔːs/", pos: "verb", level: "C1",
      examples: [
        { en: "The drink is endorsed by several Olympic champions.", ko: "그 음료는 여러 올림픽 챔피언이 광고한다." },
        { en: "The newspaper endorsed the opposition candidate.", ko: "그 신문은 야당 후보를 공개 지지했다." },
      ],
      synonyms: ["support", "back", "promote"], antonyms: ["oppose", "reject"], collocations: ["endorse a product", "endorse a candidate", "celebrity endorsement"],
      mistake: "명사 endorsement. 강세 en-DORSE.",
      usage: "제품이나 사람, 생각을 공개적으로 지지하거나 보증하다.",
    },
    {
      id: "target-audience", word: "target audience", ko: "대상 고객층, 목표 청중", ipa: "/ˈtɑːɡɪt ˈɔːdiəns/", pos: "noun phrase", level: "C1",
      examples: [
        { en: "The campaign's target audience was people in their twenties.", ko: "그 캠페인의 대상 고객층은 20대였다." },
        { en: "Know your target audience before you write.", ko: "글을 쓰기 전에 대상 독자를 파악하라." },
      ],
      synonyms: ["target market", "intended audience"], antonyms: [], collocations: ["reach a target audience", "the target audience for/of", "a young target audience"],
      mistake: "audience target으로 순서를 바꾸지 않습니다.",
      usage: "광고, 제품, 글이 겨냥하는 특정 집단.",
    },
    {
      id: "campaign", word: "campaign", ko: "캠페인, (조직적) 운동", ipa: "/kæmˈpeɪn/", pos: "noun / verb", level: "B2",
      examples: [
        { en: "The company launched a new advertising campaign.", ko: "그 회사는 새 광고 캠페인을 시작했다." },
        { en: "They are campaigning for safer roads.", ko: "그들은 더 안전한 도로를 위해 운동을 벌이고 있다." },
      ],
      synonyms: ["drive", "crusade", "push"], antonyms: [], collocations: ["launch a campaign", "an advertising campaign", "an election campaign", "campaign for/against"],
      mistake: "g는 묵음 /kæmˈpeɪn/. champagne과 혼동 주의.",
      usage: "특정 목표를 위한 일련의 계획된 활동.",
    },
    {
      id: "catchy", word: "catchy", ko: "기억하기 쉬운, 귀에 쏙 들어오는", ipa: "/ˈkætʃi/", pos: "adjective", level: "B2",
      examples: [
        { en: "The jingle was so catchy that everyone was singing it.", ko: "그 광고 음악은 너무 중독성이 있어서 모두가 따라 불렀다." },
        { en: "We need a catchy name for the app.", ko: "앱에 기억하기 쉬운 이름이 필요하다." },
      ],
      synonyms: ["memorable", "snappy"], antonyms: ["forgettable"], collocations: ["a catchy tune", "a catchy slogan", "a catchy title"],
      mistake: "catching은 주로 '전염되는'의 뜻.",
      usage: "노래, 문구 등이 쉽게 기억에 남는.", register: "약간 비격식",
    },
    {
      id: "consumer", word: "consumer", ko: "소비자", ipa: "/kənˈsjuːmə/", pos: "noun", level: "B2",
      examples: [
        { en: "Consumers today are more concerned about sustainability.", ko: "요즘 소비자들은 지속 가능성에 더 관심이 많다." },
        { en: "Consumer spending fell sharply last year.", ko: "작년에 소비 지출이 급감했다." },
      ],
      synonyms: ["customer", "buyer", "shopper"], antonyms: ["producer", "manufacturer"], collocations: ["consumer rights", "consumer spending", "consumer confidence", "consumer goods"],
      mistake: "강세 con-SU-mer. 동사 consume.",
      usage: "상품이나 서비스를 구매하고 사용하는 사람.",
    },
  ],
};
