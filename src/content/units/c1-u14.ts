import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u14";

const SLIDES =
  "Slides that work: a short guide\nMost of us have sat through a presentation in which the speaker simply read out slide after slide of bullet points. It is rarely a memorable experience. Good slides support the speaker; they do not replace them.\nOne well-known rule of thumb comes from the marketing writer Guy Kawasaki, who proposed the '10/20/30 rule': a pitch should have no more than ten slides, last no longer than twenty minutes and use no font smaller than thirty points. The numbers are not magic, but the principle behind them is sound. Fewer slides force you to decide what really matters, and a large font makes it impossible to fill the screen with text.\nResearch on how people learn points in the same direction. The educational psychologist Richard Mayer found that people generally learn better from pictures and spoken words than from pictures, spoken words and the same words printed on screen. When the audience is trying to read and listen at the same time, the two compete for attention. This is known as the 'redundancy principle'.\nSo what does a good slide look like? Many experts recommend replacing a vague title such as 'Sales' with a full-sentence headline that states the main point, for example 'Online sales overtook in-store sales in March'. Below the headline, a single chart or image provides the evidence. If you need to show a lot of numbers, put them in a handout instead.\nFinally, remember that the slides are not the presentation. As you rehearse, try giving the talk with the projector switched off. If it still makes sense, your slides are doing their job: supporting, not carrying, your message.";

export const c1u14: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Presentation phrases", titleKo: "발표 어휘",
      objective: "발표 준비와 진행에 쓰는 어휘(handout, rehearse, captivate, takeaway, wrap up, visual aid)를 익힙니다.",
      vocabIds: ["handout", "rehearse", "captivate", "takeaway", "wrap-up", "visual-aid"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:handout"], prompt: "I'll give you a ___ at the end with all the figures, so you don't need to take notes.",
          options: [
            { text: "handout", why: "정답. 청중에게 나눠 주는 인쇄 자료." },
            { text: "hand-me-down", why: "물려받은 옷이나 물건입니다." },
            { text: "handbook", why: "안내서·편람으로, 발표 때 나눠 주는 자료와는 다릅니다." },
          ],
          answer: 0,
          feedback: fb("handout = 배포 자료.", "I'll give you a handout at the end with all the figures.", "hand out (동사구) → handout (명사).", "hand out copies", "사본을 나눠 주다"),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:rehearse"], sentence: "She ___ her talk five times before the conference.",
          answers: ["rehearsed", "practised", "practiced"], traps: { repeated: "repeat은 단순히 반복하다입니다. 발표 연습은 rehearse.", rehearsaled: "rehearsal은 명사입니다. 동사는 rehearse." },
          feedback: fb("rehearse = 예행연습하다.", "She rehearsed her talk five times.", "명사 rehearsal.", "a dress rehearsal", "총연습"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:captivate"], prompt: "Her opening story ___ the audience; nobody looked at their phone for twenty minutes.",
          options: [
            { text: "captivated", why: "정답. 마음을 사로잡았다." },
            { text: "captured", why: "capture는 붙잡다·포착하다이고, 청중의 마음을 사로잡다는 captivate가 자연스럽습니다." },
            { text: "captained", why: "captained는 '주장을 맡다'입니다. 청중의 마음을 사로잡은 것은 captivated입니다." },
          ],
          answer: 0,
          feedback: fb("captivate = 매료하다.", "Her opening story captivated the audience.", "형용사 captivating.", "a captivating speaker", "매력적인 연사"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:takeaway"], sentence: "The key take away from today's talk is that small habits matter.",
          answers: ["The key takeaway from today's talk is that small habits matter"],
          feedback: fb("명사는 한 단어 takeaway.", "The key takeaway from today's talk is that small habits matter.", "take away (동사구) / takeaway (명사).", "the main takeaway", "핵심 메시지"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:wrap-up"], sentence: "We're almost out of time, so let me ___ up with three key points.",
          answers: ["wrap", "sum"], traps: { wrapped: "let me 뒤에는 동사원형.", rap: "rap은 랩 음악입니다. 철자 wrap." },
          feedback: fb("wrap up = 마무리하다.", "Let me wrap up with three key points.", "to wrap up, … = 마무리하자면.", "to wrap things up", "마무리하자면"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:visual-aid"], ko: "시각 자료는 복잡한 생각을 설명하는 데 도움이 될 수 있다.",
          words: ["Visual", "aids", "can", "help", "to", "explain", "complex", "ideas"], answers: ["Visual aids can help to explain complex ideas"],
          feedback: fb("visual aid = 시각 자료.", "Visual aids can help to explain complex ideas.", "help (to) + 동사원형.", "use visual aids", "시각 자료를 활용하다"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:rehearse", "vocab:handout"], source: "발표를 연습하고 배포 자료를 준비하세요.",
          answers: ["Rehearse your presentation and prepare a handout", "Rehearse your presentation and prepare handouts", "Rehearse your talk and prepare a handout", "Practise your presentation and prepare a handout", "Practice your presentation and prepare a handout"],
          feedback: fb("명령문.", "Rehearse your presentation and prepare a handout.", "handout은 가산명사.", "prepare a handout", "배포 자료를 준비하다"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Referring to visuals", titleKo: "시각 자료 언급하기",
      objective: "슬라이드와 그래프를 가리키며 설명하는 구조(As you can see, What this chart shows is …, If you look at …, you'll notice …, What's striking here is …)를 정확히 사용합니다.",
      grammarTopicId: "referring-to-visuals",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:referring-to-visuals"], prompt: "Choose the natural way to point to a graph.",
          options: [
            { text: "As you can see from this graph, sales doubled.", why: "정답. As you can see from …" },
            { text: "As you can see this graph, sales doubled.", why: "from이 빠졌습니다. see from + 자료." },
            { text: "Like you see in this graph, sales doubled.", why: "격식 발표에서는 As you can see가 표준입니다. like you see는 구어적이고 어색합니다." },
          ],
          answer: 0,
          feedback: fb("As you can see from/in + 자료.", "As you can see from this graph, sales doubled.", "as = ~듯이.", "as you can see", "보시다시피"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:referring-to-visuals"], sentence: "What this chart ___ is that most users are under thirty.",
          answers: ["shows", "tells us", "reveals"], traps: { show: "What this chart가 주어이므로 3인칭 단수 shows.", showing: "동사가 필요합니다." },
          feedback: fb("What + 주어 + 동사 + is that … (wh-cleft).", "What this chart shows is that most users are under thirty.", "핵심을 뒤에 둬 강조.", "what this shows is", "이것이 보여 주는 것은"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:referring-to-visuals"], sentence: "If you will look at the left-hand column, you'll notice a sharp drop.",
          answers: ["If you look at the left-hand column, you'll notice a sharp drop", "If you look at the left-hand column, you will notice a sharp drop"],
          feedback: fb("If + 현재, … will.", "If you look at the left-hand column, you'll notice a sharp drop.", "조건절에 will ✗.", "the left-hand column", "왼쪽 열"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:referring-to-visuals"], instruction: "Rewrite starting with 'What's striking here is'.", source: "The gap between men and women is striking here.",
          answers: ["What's striking here is the gap between men and women", "What is striking here is the gap between men and women"],
          feedback: fb("What's striking here is + 명사.", "What's striking here is the gap between men and women.", "놀라운 점을 강조.", "what's interesting is", "흥미로운 점은"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:referring-to-visuals"], prompt: "The blue line ___ online sales, and the red line represents in-store sales.",
          options: [
            { text: "represents", why: "정답. represent = 나타내다." },
            { text: "is representing", why: "그래프의 고정된 의미는 단순 현재로 씁니다." },
            { text: "represented", why: "지금 보고 있는 슬라이드는 현재 시제로 설명합니다." },
          ],
          answer: 0,
          feedback: fb("그래프 범례 = 단순 현재.", "The blue line represents online sales.", "stand for도 가능.", "the vertical axis", "세로축"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:referring-to-visuals"], ko: "이 슬라이드에서 주목해 주셨으면 하는 것은 이 수치입니다.",
          words: ["What", "I'd", "like", "you", "to", "notice", "on", "this", "slide", "is", "this", "figure"], answers: ["What I'd like you to notice on this slide is this figure"],
          feedback: fb("What I'd like you to notice is …", "What I'd like you to notice on this slide is this figure.", "청중의 시선을 유도.", "draw your attention to", "~에 주목하게 하다"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:referring-to-visuals"], source: "보시다시피, 사용자 수가 두 배가 되었습니다.",
          answers: ["As you can see, the number of users has doubled", "As you can see, the number of users doubled", "As you can see, user numbers have doubled", "As you can see, the number of users has gone up twofold"],
          feedback: fb("the number of + 복수 명사 + 단수 동사.", "As you can see, the number of users has doubled.", "double = 두 배가 되다.", "has doubled", "두 배가 되었다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: pace and numbers", titleKo: "발음: 발표 속도와 숫자",
      objective: "발표에서 핵심 숫자와 요점을 천천히, 분명하게 말하고 숫자 앞에서 잠깐 멈춥니다. -teen과 -ty의 강세 차이(thirTEEN / THIRty)를 구별합니다.",
      pronunciationId: "presentation-pace",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:presentation-pace"], prompt: "Where is the stress in 'fifteen' when it is said on its own?",
          options: [
            { text: "fifTEEN", why: "정답. -teen 숫자는 단독으로 말할 때 뒤에 강세." },
            { text: "FIFteen", why: "명사 앞에서는 앞으로 옮기기도 하지만, 단독으로 말할 때는 fifTEEN입니다." },
            { text: "No stress", why: "모든 단어에는 강세가 있습니다." },
          ],
          answer: 0,
          feedback: fb("-teen 뒤 강세 / -ty 앞 강세.", "fifTEEN vs FIFty", "끝의 /n/을 분명히.", "fifteen per cent", "15퍼센트"),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:presentation-pace", "speaking"],
          target: "Sales rose by thirteen per cent, not thirty.",
          feedback: fb("대조되는 숫자를 확실히.", "sales ROSE by thirTEEN per cent | not THIRty", "대조 강세.", "not thirty", "30이 아니라"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:presentation-pace", "listening"],
          audio: "We now have forty thousand users.",
          options: ["40,000", "14,000", "4,000"], answers: ["40,000"],
          feedback: fb("FORty = 앞 강세, 끝 /ti/.", "we NOW have FORty THOUsand USers", "-ty는 끝이 /ti/.", "forty thousand", "4만"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:presentation-pace"], prompt: "What should you do just before an important number in a presentation?",
          options: [
            { text: "Pause briefly, then say it slowly and clearly", why: "정답. 멈춤이 숫자를 돋보이게 합니다." },
            { text: "Speed up so you don't waste time", why: "핵심 숫자는 천천히 말해야 청중이 기억합니다." },
            { text: "Lower your voice", why: "중요한 숫자는 분명히, 강세를 두어 말합니다." },
          ],
          answer: 0,
          feedback: fb("멈춤 + 천천히.", "profits | have risen by | FORty-TWO per CENT", "핵심 수치 앞 멈춤.", "let that sink in", "잠시 생각해 보세요"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:presentation-pace", "speaking"],
          target: "Last year, we had nineteen thousand customers. This year, we have ninety thousand.",
          feedback: fb("nineTEEN vs NINEty.", "last YEAR | we had nineTEEN THOUsand CUStomers | this YEAR | we have NINEty THOUsand", "대조 구조.", "nineteen thousand", "1만 9천"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:presentation-pace", "listening"],
          audio: "The project will take sixteen months.",
          answers: ["The project will take sixteen months.", "The project will take sixteen months", "The project will take 16 months"],
          feedback: fb("sixTEEN.", "the PROject will TAKE sixTEEN MONTHS", "끝 /n/.", "take months", "몇 달이 걸리다"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Give a short talk", titleKo: "말하기: 짧은 발표",
      objective: "익숙한 주제로 2분짜리 발표를 합니다. 주의를 끄는 시작, 개요 소개, 시각 자료 언급, 핵심 메시지로 마무리하는 구조를 연습합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:captivate"],
          target: "Imagine you could save two hours every day. What would you do with them?",
          feedback: fb("질문으로 시작해 주의를 끔.", "imAGine you could SAVE TWO HOURS every DAY | WHAT would you DO with them", "hook = 도입부의 관심 끌기.", "grab their attention", "주의를 끌다"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:referring-to-visuals"],
          target: "Host: Please begin your talk. Tell us what you are going to cover.", promptKo: "발표의 개요를 소개하세요 (I'm going to talk about … / I've divided my talk into …).",
          requirements: [
            { pattern: "\\b(i'm going to|i am going to|i'll|i will|i've divided|i have divided|my talk|today i)\\b", label: "개요 소개" },
          ],
          feedback: fb("개요 소개.", "Today I'm going to talk about time management. I've divided my talk into three parts.", "청중에게 지도를 줌.", "I've divided my talk into", "제 발표는 ~로 나뉩니다"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:referring-to-visuals"],
          target: "Host: (A slide appears showing a chart.) Go ahead.", promptKo: "슬라이드를 가리키며 설명하세요 (As you can see … / This chart shows …).",
          requirements: [
            { pattern: "\\b(as you can see|this (chart|graph|slide) shows|if you look at|what this (chart|graph|slide) shows)\\b", label: "시각 자료 언급" },
          ],
          feedback: fb("시각 자료 언급.", "As you can see from this chart, most people spend over two hours a day on their phones.", "차트의 핵심 한 가지만.", "as you can see from", "~에서 보시다시피"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:takeaway", "vocab:wrap-up"],
          target: "Host: You have thirty seconds left.", promptKo: "핵심 메시지로 마무리하세요 (To wrap up, … / The key takeaway is …).",
          requirements: [
            { pattern: "\\b(to wrap up|to sum up|in conclusion|to conclude|takeaway|let me finish)\\b", label: "마무리 표현" },
          ],
          feedback: fb("마무리 = 핵심 메시지 반복.", "To wrap up, the key takeaway is this: small changes add up to big results.", "마지막 문장을 기억에 남게.", "thank you for listening", "들어 주셔서 감사합니다"),
        },
        {
          id: `${U}-l4-e5`, type: "mcq", tags: ["speaking"], prompt: "Which is the most effective way to open a short talk?",
          options: [
            { text: "A surprising fact or a question to the audience", why: "정답. 관심을 끄는 hook." },
            { text: "An apology for being nervous", why: "자신감을 떨어뜨리고 청중의 기대를 낮춥니다." },
            { text: "Reading the title slide word for word", why: "청중도 읽을 수 있으므로 시간 낭비입니다." },
          ],
          answer: 0,
          feedback: fb("첫 30초가 중요.", "Did you know that the average person checks their phone dozens of times a day?", "사과로 시작하지 않기.", "open with a question", "질문으로 시작하다"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Describing data", titleKo: "데이터 묘사 어휘",
      objective: "설문과 통계를 설명하는 어휘(proportion, fraction, respondent, approximately, account for, outnumber)를 익힙니다.",
      vocabIds: ["proportion", "fraction", "respondent", "approximately", "account-for", "outnumber"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:respondent"], prompt: "Of the 2,000 people who answered the survey, 60% of ___ said they work from home.",
          options: [
            { text: "respondents", why: "정답. 응답자." },
            { text: "responders", why: "responder는 주로 긴급 출동 요원(first responder)을 말합니다." },
            { text: "responsibilities", why: "responsibilities는 '책임'입니다. 설문에 응답한(respond) 사람은 respondents입니다." },
          ],
          answer: 0,
          feedback: fb("respondent = 설문 응답자.", "60% of respondents said they work from home.", "survey respondents.", "survey respondents", "설문 응답자"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:account-for"], sentence: "Young people ___ for almost half of all online sales.",
          answers: ["account"], traps: { count: "count for는 '가치가 있다'로, 비율을 차지하다는 account for.", accounts: "Young people은 복수이므로 account." },
          feedback: fb("account for = (비율을) 차지하다.", "Young people account for almost half of all online sales.", "make up과 비슷.", "account for 40%", "40%를 차지하다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:outnumber"], prompt: "In the survey, women ___ men by two to one.",
          options: [
            { text: "outnumbered", why: "정답. 수적으로 앞서다." },
            { text: "overnumbered", why: "overnumber라는 단어는 없습니다. '수가 더 많다'는 out-을 붙인 outnumber입니다." },
            { text: "numbered over", why: "어순과 의미가 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("A outnumber B = A가 B보다 많다.", "Women outnumbered men by two to one.", "by two to one = 2대 1로.", "be outnumbered", "수적으로 밀리다"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:proportion"], sentence: "A large proportion of the students lives on campus.",
          answers: ["A large proportion of the students live on campus"],
          feedback: fb("a proportion of + 복수 명사 → 보통 복수 동사.", "A large proportion of the students live on campus.", "a majority of도 같음.", "a high proportion of", "높은 비율의"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:fraction"], sentence: "Only a small ___ of the budget is spent on research.",
          answers: ["fraction", "proportion", "part"], traps: { fiction: "fiction은 소설·허구입니다.", friction: "friction은 마찰입니다." },
          feedback: fb("a fraction of = 아주 작은 일부.", "Only a small fraction of the budget is spent on research.", "분수라는 뜻도 있음.", "a fraction of the cost", "비용의 극히 일부"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:approximately"], ko: "약 3분의 1의 응답자가 동의했다.",
          words: ["Approximately", "one", "third", "of", "respondents", "agreed"], answers: ["Approximately one third of respondents agreed"],
          feedback: fb("approximately = 약.", "Approximately one third of respondents agreed.", "roughly, around보다 격식.", "approximately half", "약 절반"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:account-for"], source: "수출은 그 나라 경제의 약 40%를 차지한다.",
          answers: ["Exports account for about 40% of the country's economy", "Exports account for approximately 40% of the country's economy", "Exports account for around 40% of the country's economy", "Exports account for about forty per cent of the country's economy", "Exports make up about 40% of the country's economy"],
          feedback: fb("account for + 비율.", "Exports account for about 40% of the country's economy.", "about/approximately.", "account for", "차지하다"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Describing trends", titleKo: "추세 표현",
      objective: "그래프의 변화를 동사 + 부사(rose sharply)와 형용사 + 명사(a sharp rise) 두 가지 방식으로 표현하고, 전치사 by/to/from/of를 정확히 씁니다.",
      grammarTopicId: "describing-trends",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:describing-trends"], prompt: "Prices rose from $10 ___ $15.",
          options: [
            { text: "to", why: "정답. from A to B." },
            { text: "by", why: "by는 변화의 폭($5)에 씁니다." },
            { text: "of", why: "of는 명사 뒤(a rise of $5)에 씁니다." },
          ],
          answer: 0,
          feedback: fb("from A to B (시작과 끝).", "Prices rose from $10 to $15.", "by = 차이.", "rise by $5", "5달러 오르다"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:describing-trends"], sentence: "There was a ___ increase in sales in March. (sharp)",
          answers: ["sharp"], traps: { sharply: "명사 increase 앞에는 형용사 sharp.", sharper: "비교 대상이 없습니다." },
          feedback: fb("형용사 + 명사 / 동사 + 부사.", "There was a sharp increase in sales.", "Sales increased sharply.", "a sharp increase", "급격한 증가"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:describing-trends"], sentence: "Unemployment has risen steady since 2020.",
          answers: ["Unemployment has risen steadily since 2020"],
          feedback: fb("동사 수식 = 부사.", "Unemployment has risen steadily since 2020.", "steady → steadily.", "a steady rise", "꾸준한 증가"),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:describing-trends"], instruction: "Rewrite using 'There was a … in …'.", source: "Profits fell dramatically in 2009.",
          answers: ["There was a dramatic fall in profits in 2009", "There was a dramatic drop in profits in 2009", "There was a dramatic decrease in profits in 2009", "There was a dramatic decline in profits in 2009"],
          feedback: fb("동사 + 부사 → 형용사 + 명사.", "There was a dramatic fall in profits in 2009.", "a fall in + 대상.", "a fall in profits", "이익 감소"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:describing-trends"], prompt: "Which sentence describes a period with no change?",
          options: [
            { text: "Sales levelled off at around 5,000 units.", why: "정답. level off = 안정되다." },
            { text: "Sales soared to 5,000 units.", why: "soar는 급등입니다." },
            { text: "Sales plummeted to 5,000 units.", why: "plummet은 급락입니다." },
          ],
          answer: 0,
          feedback: fb("level off / remain stable / plateau.", "Sales levelled off at around 5,000 units.", "at + 수치.", "remain stable", "안정을 유지하다"),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:describing-trends"], ko: "매출이 20% 증가했다.",
          words: ["There", "was", "an", "increase", "of", "20%", "in", "sales"], answers: ["There was an increase of 20% in sales"],
          feedback: fb("an increase of + 수치 + in + 대상.", "There was an increase of 20% in sales.", "동사로는 rose by 20%.", "an increase of 20%", "20%의 증가"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:describing-trends"], source: "가격이 2월에 급격히 떨어졌다가 점차 회복되었다.",
          answers: ["Prices fell sharply in February and then gradually recovered", "Prices dropped sharply in February and then gradually recovered", "Prices fell sharply in February before gradually recovering", "Prices fell sharply in February and then recovered gradually", "Prices fell dramatically in February and then gradually recovered"],
          feedback: fb("동사 + 부사.", "Prices fell sharply in February and then gradually recovered.", "recover = 회복하다.", "recover gradually", "점차 회복하다"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: slides that work", titleKo: "읽기: 좋은 슬라이드",
      objective: "효과적인 발표 슬라이드에 관한 안내문을 읽고, 10/20/30 법칙과 '중복 원리(redundancy principle)' 같은 근거를 파악합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: SLIDES, question: "According to the text, what is the main job of slides?",
          options: [
            { text: "To support the speaker, not replace them", why: "정답." },
            { text: "To contain everything the speaker says", why: "본문이 비판하는 방식입니다." },
            { text: "To entertain the audience with animations", why: "애니메이션 이야기는 없습니다. Good slides support the speaker; they do not replace them이 답입니다." },
          ],
          answer: 0,
          feedback: fb("Good slides support the speaker.", "Good slides support the speaker; they do not replace them.", "주제문 파악.", "support, not replace", "대체가 아니라 보조"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:approximately"], passage: SLIDES, question: "What does the '10/20/30 rule' recommend?",
          options: [
            { text: "Ten slides, twenty minutes, a font of at least thirty points", why: "정답." },
            { text: "Ten minutes, twenty slides, thirty words per slide", why: "숫자의 대상이 틀렸습니다." },
            { text: "Ten points per slide, twenty slides, thirty minutes", why: "숫자의 짝이 뒤바뀌었습니다. 10은 슬라이드 수, 20은 분, 30은 글자 크기입니다." },
          ],
          answer: 0,
          feedback: fb("세부 정보 정확히 읽기.", "no more than ten slides, … no longer than twenty minutes … no font smaller than thirty points", "no more than = 최대.", "no more than", "~이하"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: SLIDES, question: "What does the writer say about the numbers in the rule?",
          options: [
            { text: "They are not magic, but the idea behind them is sensible", why: "정답. The numbers are not magic, but the principle … is sound." },
            { text: "They are scientifically proven to be perfect", why: "The numbers are not magic이라고 했습니다. 숫자가 아니라 그 뒤의 원칙이 옳다(sound)는 말입니다." },
            { text: "They only apply to marketing presentations", why: "마케팅은 규칙을 만든 사람의 직업일 뿐입니다. 글쓴이는 원칙이 두루 옳다고 했습니다." },
          ],
          answer: 0,
          feedback: fb("sound = 타당한.", "The numbers are not magic, but the principle behind them is sound.", "필자의 평가.", "a sound principle", "타당한 원칙"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: SLIDES, question: "What is the 'redundancy principle'?",
          options: [
            { text: "People learn less well when the same words are both spoken and shown on screen", why: "정답." },
            { text: "Speakers should repeat each point twice", why: "두 번 말하라는 조언이 아닙니다. 같은 말을 듣고 동시에 읽으면 집중이 나뉜다는 원리입니다." },
            { text: "Slides should contain as much text as possible", why: "글을 줄이라는 근거로 나온 원리이므로 글을 가득 채우라는 말과 반대입니다." },
          ],
          answer: 0,
          feedback: fb("읽기와 듣기가 경쟁.", "the two compete for attention", "redundant = 불필요한, 중복된.", "redundant information", "중복 정보"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:referring-to-visuals"], passage: SLIDES, question: "What kind of slide title do many experts recommend?",
          options: [
            { text: "A full sentence that states the main point", why: "정답." },
            { text: "A single word such as 'Sales'", why: "본문이 바꾸라고 하는 예입니다." },
            { text: "No title at all", why: "제목을 없애라는 말은 없습니다. full-sentence headline으로 바꾸라고 했습니다." },
          ],
          answer: 0,
          feedback: fb("헤드라인 = 결론 문장.", "a full-sentence headline that states the main point", "예: Online sales overtook in-store sales in March.", "overtake", "추월하다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:handout"], passage: SLIDES, question: "Where should detailed numbers go?",
          options: [
            { text: "In a handout", why: "정답." },
            { text: "On the title slide", why: "제목 슬라이드가 아닙니다. put them in a handout, 나눠 주는 자료에 넣으라고 했습니다." },
            { text: "In the speaker's notes only", why: "본문은 handout을 권합니다." },
          ],
          answer: 0,
          feedback: fb("put them in a handout instead.", "If you need to show a lot of numbers, put them in a handout instead.", "instead = 대신.", "in a handout", "배포 자료에"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a TED-style talk", titleKo: "듣기: 강연",
      objective: "도시 숲에 관한 연습용 가상 강연을 듣고, 도입부의 질문, 시각 자료 언급, 추세 표현, 마무리 메시지를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:captivate"],
          audio: "(practice talk) Close your eyes for a moment and picture the street where you grew up. Were there any trees?",
          options: ["The speaker starts with a question to involve the audience.", "The speaker starts by apologising.", "The speaker starts with a list of statistics."], answers: ["The speaker starts with a question to involve the audience."],
          feedback: fb("질문으로 도입.", "CLOSE your EYES | and PICture the STREET where you GREW UP", "청중 참여 유도.", "picture this", "상상해 보세요"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:referring-to-visuals"],
          audio: "As you can see from this map, the greenest areas are also the coolest.",
          answers: ["As you can see from this map, the greenest areas are also the coolest.", "As you can see from this map, the greenest areas are also the coolest", "As you can see from this map the greenest areas are also the coolest"],
          feedback: fb("As you can see from + 자료.", "as you can SEE from this MAP | the GREENest AReas are ALso the COOLest", "최상급 비교.", "the greenest areas", "가장 녹지가 많은 지역"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:describing-trends"],
          audio: "In our city, tree cover fell steadily for twenty years, and then rose sharply after the planting scheme began.",
          options: ["It fell slowly for a long time, then went up quickly.", "It rose for twenty years, then fell.", "It stayed the same for twenty years."], answers: ["It fell slowly for a long time, then went up quickly."],
          feedback: fb("fell steadily → rose sharply.", "tree COVer fell STEADily | and then ROSE SHARPly", "추세 동사 + 부사.", "tree cover", "수목 피복률"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "pron:presentation-pace"],
          audio: "We planted fifteen thousand trees in three years.",
          answers: ["We planted fifteen thousand trees in three years.", "We planted fifteen thousand trees in three years", "We planted 15,000 trees in three years", "We planted 15000 trees in three years", "We planted 15,000 trees in 3 years"],
          feedback: fb("fifTEEN.", "we PLANted fifTEEN THOUsand TREES | in THREE YEARS", "숫자 강세.", "plant trees", "나무를 심다"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:takeaway"],
          audio: "So if there's one thing I'd like you to take away tonight, it's this: every tree counts.",
          options: ["The main message is that every tree is important.", "The speaker wants people to take trees home.", "The speaker is counting trees."], answers: ["The main message is that every tree is important."],
          feedback: fb("take away = 핵심을 가져가다.", "if there's ONE THING I'd like you to take aWAY | it's THIS | EVery TREE COUNTS", "count = 중요하다.", "every … counts", "모든 ~가 중요하다"),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:describing-trends"],
          target: "Friend: What was the talk about?", promptKo: "강연의 핵심 추세(fell / rose + 부사)를 포함해 요약하세요.",
          requirements: [
            { pattern: "\\b(fell|rose|dropped|increased|decreased|went up|went down|declined)\\b", label: "추세 동사" },
          ],
          feedback: fb("요약 + 추세.", "It was about urban trees. Tree cover in the city fell steadily for years but rose sharply after a planting scheme.", "핵심 + 근거.", "it was about", "~에 관한 것이었어"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a talk script", titleKo: "쓰기: 발표 원고",
      objective: "5분 발표의 원고를 씁니다. 관심을 끄는 도입, 개요, 시각 자료 언급, 추세 표현, 핵심 메시지로 마무리하는 구조를 사용합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which sentence is best for the outline section of a talk script?",
          options: [
            { text: "I've divided my talk into three parts: the problem, the evidence, and what we can do.", why: "정답. 개요를 명확히." },
            { text: "There are many things to say and I will say them.", why: "구체적인 정보가 없습니다." },
            { text: "Please read the slides yourselves.", why: "발표자의 역할을 포기하는 말입니다." },
          ],
          answer: 0,
          feedback: fb("개요 = 청중의 지도.", "I've divided my talk into three parts.", "세 부분이 기억하기 쉬움.", "first, second, finally", "첫째, 둘째, 마지막으로"),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:describing-trends"], instruction: "Rewrite in spoken, presentation style using 'As you can see'.", source: "The chart indicates a steady increase in cycling.",
          answers: ["As you can see, there has been a steady increase in cycling", "As you can see, cycling has increased steadily", "As you can see, there was a steady increase in cycling", "As you can see, cycling has risen steadily", "As you can see from the chart, there has been a steady increase in cycling"],
          feedback: fb("원고는 '말하는' 문체.", "As you can see, there has been a steady increase in cycling.", "청중에게 직접 말하기.", "a steady increase", "꾸준한 증가"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:referring-to-visuals", "grammar:describing-trends"],
          prompt: "Write a script for the opening and main point of a short talk (150–190 words) on a trend you know about.",
          promptKo: "알고 있는 추세(예: 자전거 이용, 온라인 쇼핑, 1인 가구)에 관한 짧은 발표 원고를 150~190단어로 쓰세요. 질문으로 시작하고, 개요를 소개하고(I've divided / I'm going to), 시각 자료를 언급하고(As you can see / This chart shows), 추세 표현(rose/fell + 부사 또는 a sharp rise)과 마무리(To wrap up / The key takeaway)를 사용하세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\?", label: "질문으로 시작" },
            { pattern: "\\b(i've divided|i have divided|i'm going to|i am going to|i'll|i will)\\b", label: "개요 소개" },
            { pattern: "\\b(as you can see|this (chart|graph|slide|map) shows|if you look at)\\b", label: "시각 자료 언급" },
            { pattern: "\\b(rose|fell|increased|decreased|dropped|grew|declined)\\b|\\ba (sharp|steady|gradual|dramatic|slight) (rise|fall|increase|decrease|drop|decline)\\b", label: "추세 표현" },
            { pattern: "\\b(to wrap up|to sum up|takeaway|in conclusion|to conclude)\\b", label: "마무리" },
          ],
          sample: "How many of you came here today by bicycle? Probably not many. But that may be about to change.\nGood morning, everyone. I'm going to talk about the rise of cycling in our city. I've divided my talk into three parts: what has happened, why it has happened, and what it means for the city council.\nLet's start with the numbers. As you can see from this chart, the number of people cycling to work stayed fairly stable for many years. Then, after the first protected bike lanes opened, it rose sharply. Over the next three years, there was a steady increase in cycling, while car journeys into the centre fell slightly.\nWhy did this happen? What our survey shows is that safety matters more than anything else. Respondents told us they simply did not feel safe on busy roads.\nTo wrap up, the key takeaway is this: if we build safe routes, people will use them. Thank you for listening, and I'm happy to take any questions.",
          feedback: fb("hook → 개요 → 근거 → 마무리.", "As you can see from this chart, … it rose sharply.", "원고는 짧은 문장으로.", "I'm happy to take any questions", "질문 받겠습니다"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Handling questions", titleKo: "질의응답 표현",
      objective: "발표 후 질문을 확인하고(If I've understood correctly, you're asking whether …), 답을 모를 때 정중하게 미루고(I'd need to check that), 범위를 벗어난 질문을 다루는 표현을 정확한 어순으로 사용합니다.",
      grammarTopicId: "handling-questions",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:handling-questions"], prompt: "Choose the correct way to check a question.",
          options: [
            { text: "So you're asking whether the plan is affordable.", why: "정답. 간접 의문문 어순(주어 + 동사)." },
            { text: "So you're asking whether is the plan affordable.", why: "간접 의문문에서는 도치하지 않습니다." },
            { text: "So you're asking is the plan affordable or not.", why: "whether/if가 빠졌고 어순도 틀렸습니다." },
          ],
          answer: 0,
          feedback: fb("whether + 주어 + 동사.", "So you're asking whether the plan is affordable.", "질문 확인하며 시간 벌기.", "if I've understood correctly", "제가 제대로 이해했다면"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:handling-questions"], sentence: "If I've understood you correctly, you want to know how much the project ___. (cost)",
          answers: ["will cost", "would cost", "costs", "cost"], traps: { "will it cost": "간접 의문문에서는 도치하지 않습니다.", "does it cost": "간접 의문문에 do 조동사를 쓰지 않습니다." },
          feedback: fb("간접 의문문 어순.", "you want to know how much the project will cost", "how much + 주어 + 동사.", "you want to know", "알고 싶으신 거죠"),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:handling-questions"], sentence: "I'm afraid I don't have the figures to hand, but I get back to you.",
          answers: ["I'm afraid I don't have the figures to hand, but I'll get back to you", "I'm afraid I don't have the figures to hand, but I will get back to you"],
          feedback: fb("즉석 약속 = will.", "… but I'll get back to you.", "get back to = 나중에 답하다.", "to hand", "당장 가진"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:handling-questions"], instruction: "Report the question politely, starting 'You're asking'.", source: "Why did the costs go up?",
          answers: ["You're asking why the costs went up", "You are asking why the costs went up", "You're asking why the costs have gone up"],
          feedback: fb("did + go → went (도치 해제).", "You're asking why the costs went up.", "직접 의문 → 간접 의문.", "why the costs went up", "왜 비용이 올랐는지"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:handling-questions"], prompt: "A question is outside the topic of your talk. What do you say?",
          options: [
            { text: "That's slightly beyond the scope of today's talk, but I'd be happy to discuss it afterwards.", why: "정답. 정중히 범위 밖임을 알림." },
            { text: "That's a stupid question.", why: "질문한 사람을 모욕하는 말입니다. beyond the scope of today's talk라고 하고 나중에 이야기하자고 하세요." },
            { text: "I don't care about that.", why: "무례하고 비전문적입니다." },
          ],
          answer: 0,
          feedback: fb("beyond the scope of = 범위 밖.", "That's slightly beyond the scope of today's talk.", "대안 제시.", "discuss it afterwards", "나중에 논의하다"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:handling-questions"], ko: "확인해 봐야겠지만, 그게 맞다고 생각합니다.",
          words: ["I'd", "need", "to", "check,", "but", "I", "believe", "that's", "correct"], answers: ["I'd need to check, but I believe that's correct"],
          feedback: fb("I'd need to check = 신중한 답변.", "I'd need to check, but I believe that's correct.", "확실하지 않을 때.", "I believe", "~라고 생각합니다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:handling-questions"], source: "좋은 질문입니다. 제가 제대로 이해했다면, 언제 시작하는지 물으시는 거죠?",
          answers: ["That's a good question. If I've understood correctly, you're asking when it starts", "Good question. If I've understood correctly, you're asking when it starts", "That's a good question. If I understand correctly, you're asking when it starts", "That's a good question. If I've understood you correctly, you're asking when it starts", "That's a good question. If I've understood correctly, you're asking when it will start"],
          feedback: fb("when + 주어 + 동사.", "If I've understood correctly, you're asking when it starts.", "간접 의문문.", "that's a good question", "좋은 질문입니다"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 14 exam", titleKo: "14단원 시험",
      objective: "C1 14단원의 발표·데이터 어휘, 시각 자료 언급, 추세 표현, 질의응답 표현, 숫자 발음, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:describing-trends"], prompt: "Sales rose ___ 10%, from 200 to 220 units.",
          options: [
            { text: "by", why: "정답. 변화 폭은 by." },
            { text: "to", why: "to는 도착점(220)에 씁니다." },
            { text: "at", why: "at은 머문 수준(level off at)에 씁니다." },
          ],
          answer: 0,
          feedback: fb("by = 차이.", "Sales rose by 10%.", "from/to = 시작/끝.", "rise by", "~만큼 오르다"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:account-for"], sentence: "Tourism ___ for about 10% of the country's jobs.",
          answers: ["accounts"], traps: { account: "Tourism은 단수이므로 accounts.", counts: "비율을 차지하다는 account for." },
          feedback: fb("account for.", "Tourism accounts for about 10% of jobs.", "3인칭 단수 -s.", "account for", "차지하다"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:handling-questions"], sentence: "You're asking how long will it take.",
          answers: ["You're asking how long it will take", "You are asking how long it will take"],
          feedback: fb("간접 의문문 어순.", "You're asking how long it will take.", "도치 ✗.", "how long it will take", "얼마나 걸릴지"),
        },
        {
          id: `${U}-ex-e4`, type: "transform", tags: ["grammar:describing-trends"], instruction: "Rewrite using a verb + adverb.", source: "There was a slight decrease in prices.",
          answers: ["Prices decreased slightly", "Prices fell slightly", "Prices dropped slightly", "Prices went down slightly"],
          feedback: fb("형용사 + 명사 → 동사 + 부사.", "Prices decreased slightly.", "slight → slightly.", "decrease slightly", "약간 감소하다"),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:referring-to-visuals"], prompt: "Complete: '___ this chart shows is a clear link between sleep and grades.'",
          options: [
            { text: "What", why: "정답. What … is (wh-cleft)." },
            { text: "That", why: "That this chart shows는 주어로 쓰기 어색합니다. What이 '~하는 것'." },
            { text: "Which", why: "Which는 선행사가 필요합니다." },
          ],
          answer: 0,
          feedback: fb("What + 주어 + 동사 + is …", "What this chart shows is a clear link between sleep and grades.", "핵심을 뒤에.", "what this shows", "이것이 보여 주는 것"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: SLIDES, question: "What test does the writer suggest while rehearsing?",
          options: [
            { text: "Giving the talk with the projector switched off", why: "정답." },
            { text: "Reading every slide aloud twice", why: "슬라이드를 읽으라는 말은 없습니다. try giving the talk with the projector switched off가 답입니다." },
            { text: "Adding more bullet points", why: "글을 줄이라는 글이므로 글머리표를 늘리는 것은 반대입니다." },
          ],
          answer: 0,
          feedback: fb("If it still makes sense, your slides are doing their job.", "try giving the talk with the projector switched off", "슬라이드 없이도 통하는지.", "switch off", "끄다"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:presentation-pace"],
          audio: "Our team grew to seventy people this year.",
          options: ["70", "17", "7"], answers: ["70"],
          feedback: fb("SEVenty = 앞 강세.", "our TEAM GREW to SEVenty PEOple", "-ty /ti/.", "grow to", "~로 늘다"),
        },
        {
          id: `${U}-ex-e8`, type: "order", tags: ["vocab:respondent", "vocab:proportion"], ko: "응답자의 높은 비율이 재택근무를 선호했다.",
          words: ["A", "high", "proportion", "of", "respondents", "preferred", "working", "from", "home"], answers: ["A high proportion of respondents preferred working from home"],
          feedback: fb("a high proportion of.", "A high proportion of respondents preferred working from home.", "prefer + -ing.", "work from home", "재택근무하다"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["vocab:outnumber"], prompt: "Online shoppers now ___ in-store shoppers.",
          options: [
            { text: "outnumber", why: "정답." },
            { text: "outweigh", why: "outweigh는 (중요도·이익이) 더 크다로, 사람 수에는 outnumber." },
            { text: "outrun", why: "더 빨리 달리다입니다." },
          ],
          answer: 0,
          feedback: fb("outnumber = 수가 더 많다.", "Online shoppers now outnumber in-store shoppers.", "outweigh와 구별.", "the benefits outweigh the costs", "이익이 비용보다 크다"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:describing-trends", "grammar:referring-to-visuals"], source: "보시다시피, 2020년 이후 매출이 꾸준히 증가했습니다.",
          answers: ["As you can see, sales have increased steadily since 2020", "As you can see, sales have risen steadily since 2020", "As you can see, there has been a steady increase in sales since 2020", "As you can see, sales have grown steadily since 2020", "As you can see, sales have steadily increased since 2020"],
          feedback: fb("since + 현재완료.", "As you can see, sales have increased steadily since 2020.", "steadily.", "since 2020", "2020년 이후"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "referring-to-visuals",
      level: "C1",
      title: "Referring to visuals",
      titleKo: "시각 자료 언급하기",
      concept:
        "발표에서 슬라이드, 그래프, 표를 가리킬 때는 청중의 시선을 정확히 이끄는 정형 표현을 씁니다. As you can see from …, If you look at …, you'll notice …, This chart shows …, The blue line represents … 같은 표현과, 핵심을 문장 끝으로 보내 강조하는 wh-분열문(What this chart shows is …, What's striking here is …)이 대표적입니다. 지금 화면에 보이는 자료는 단순 현재 시제로 설명합니다.",
      structure: {
        formulas: [
          "As you can see from/in + 자료, + 절",
          "If you look at + 부분, you'll notice + 명사/절",
          "This chart/graph shows (that) + 절",
          "What this chart shows is (that) + 절 / 명사",
          "What's striking/interesting here is + 명사/절",
        ],
        parts: [
          { label: "as you can see", ko: "보시다시피 (from/in + 자료)" },
          { label: "if you look at", ko: "~을 보시면 (조건절은 현재 시제)" },
          { label: "what … is", ko: "wh-분열문: 핵심을 뒤에 두어 강조" },
        ],
        wordOrder: "wh-분열문은 'What + 주어 + 동사 + is + 핵심'의 순서입니다. What 절이 주어이므로 뒤의 동사는 단수 is를 씁니다: 'What these figures show is …'(O). 위치를 가리킬 때는 on the left / on the right / in the top corner / along the bottom / on the vertical axis 같은 전치사구를 씁니다.",
      },
      explanation: [
        {
          heading: "청중의 시선 이끌기",
          body:
            "슬라이드가 바뀌면 청중은 어디를 봐야 할지 모릅니다. 그래서 발표자는 먼저 자료 전체를 소개하고(This chart shows sales over the past five years), 축과 범례를 설명한 뒤(The vertical axis shows revenue; the blue line represents online sales), 특정 부분으로 시선을 옮깁니다(If you look at the right-hand side, you'll notice a sharp rise). 'If you look at …' 조건절에는 will을 쓰지 않는다는 점에 유의하세요. 'If you will look at'은 틀린 형태입니다. 지금 보고 있는 그래프의 내용은 단순 현재(shows, represents)로 말하고, 그래프 속 과거의 변화는 과거 시제(sales rose in 2021)로 말합니다.",
        },
        {
          heading: "wh-분열문으로 핵심 강조하기",
          body:
            "'This chart shows that most users are under thirty'도 맞지만, 'What this chart shows is that most users are under thirty'라고 하면 청중이 '무엇을 보여 주는데?' 하고 기다리게 되어 핵심이 더 강하게 전달됩니다. 이런 구조를 wh-분열문(wh-cleft)이라고 합니다. 'What's striking here is the gap between men and women', 'What I'd like you to notice is this figure', 'What we found was surprising' 등으로 응용할 수 있습니다. 다만 모든 문장을 분열문으로 만들면 과장되게 들리므로, 정말 중요한 한두 지점에만 쓰는 것이 좋습니다.",
        },
        {
          heading: "흔한 실수와 자연스러운 표현",
          body:
            "한국어 '보시다시피'를 직역해 'Like you see'라고 하면 구어적이고 어색합니다. 발표에서는 'As you can see'가 표준입니다. 또 'see this graph'가 아니라 'see from/in this graph'처럼 전치사를 넣어야 '이 그래프에서 알 수 있듯이'라는 뜻이 됩니다. 슬라이드를 넘길 때는 'Let's move on to the next slide' 또는 'On this next slide, …'를 쓰고, 그래프의 일부를 가리킬 때는 'this peak here', 'this dip in 2020'처럼 지시어와 위치를 함께 씁니다. 숫자가 많은 표는 모두 읽지 말고 'The key figure here is …'처럼 하나만 골라 강조하세요.",
        },
      ],
      examples: [
        { en: "As you can see from this graph, sales doubled in two years.", ko: "이 그래프에서 보시다시피 매출이 2년 만에 두 배가 되었습니다.", note: "as you can see from" },
        { en: "If you look at the left-hand column, you'll notice a sharp drop.", ko: "왼쪽 열을 보시면 급격한 하락을 보실 수 있습니다.", note: "if you look at" },
        { en: "The blue line represents online sales.", ko: "파란 선은 온라인 매출을 나타냅니다.", note: "represents" },
        { en: "What this chart shows is that most users are under thirty.", ko: "이 차트가 보여 주는 것은 대부분의 사용자가 30세 미만이라는 점입니다.", note: "wh-cleft" },
        { en: "What's striking here is the gap between men and women.", ko: "여기서 눈에 띄는 것은 남녀 간의 격차입니다.", note: "what's striking" },
        { en: "Let's move on to the next slide.", ko: "다음 슬라이드로 넘어가겠습니다.", note: "moving on" },
      ],
      mistakes: [
        { wrong: "As you can see this graph, sales doubled.", right: "As you can see from this graph, sales doubled.", why: "from/in이 필요합니다." },
        { wrong: "If you will look at the left, you'll notice …", right: "If you look at the left, you'll notice …", why: "조건절에 will ✗." },
        { wrong: "What this chart show is …", right: "What this chart shows is …", why: "this chart는 3인칭 단수." },
      ],
      comparison: {
        title: "평범한 문장 vs 강조 구조",
        headers: ["평범한 표현", "발표용 강조 표현"],
        rows: [
          { a: "This chart shows that most users are young.", b: "What this chart shows is that most users are young." },
          { a: "The gap is striking.", b: "What's striking here is the gap." },
          { a: "Look at this number.", b: "What I'd like you to notice is this number." },
          { a: "Sales doubled.", b: "As you can see, sales doubled." },
        ],
        summary: "자료를 가리키는 정형 표현으로 시선을 이끌고, 핵심 한두 곳은 wh-분열문으로 강조하세요.",
      },
    },
    {
      id: "describing-trends",
      level: "C1",
      title: "Describing trends",
      titleKo: "추세 표현 (동사 + 부사 / 형용사 + 명사)",
      concept:
        "그래프의 변화는 두 가지 방식으로 표현할 수 있습니다. 동사 + 부사(Sales rose sharply)와 There was + 형용사 + 명사(There was a sharp rise in sales)입니다. 변화의 폭, 시작점, 끝점은 전치사로 구별합니다: rise by 10%(폭), from 200 to 220(시작과 끝), a rise of 10%(명사 뒤 폭), a rise in sales(변화의 대상), level off at 5,000(머문 수준).",
      structure: {
        formulas: [
          "주어 + rose/fell/increased/decreased + 부사 (sharply, steadily)",
          "There was a/an + 형용사 + rise/fall/increase/decrease + in + 대상",
          "rise/fall by + 폭 / from A to B",
          "a rise/fall of + 폭 + in + 대상",
          "level off / remain stable / peak / bottom out + at + 수치",
        ],
        parts: [
          { label: "verb + adverb", ko: "rose sharply, fell slightly, increased steadily" },
          { label: "adjective + noun", ko: "a sharp rise, a slight fall, a steady increase" },
          { label: "prepositions", ko: "by(폭), from/to(시작/끝), of(명사 뒤 폭), in(대상), at(수준)" },
        ],
        wordOrder: "부사는 보통 동사 뒤에 옵니다: 'Prices rose sharply in March.' 명사형에서는 형용사가 명사 앞에, 대상은 in 뒤에, 폭은 of 뒤에 옵니다: 'There was a sharp rise of 15% in prices in March.' 시간 표현은 문장 끝이나 맨 앞에 둡니다.",
      },
      explanation: [
        {
          heading: "두 가지 표현 방식",
          body:
            "같은 변화를 'Sales increased dramatically in 2021'처럼 동사와 부사로 말할 수도 있고, 'There was a dramatic increase in sales in 2021'처럼 형용사와 명사로 말할 수도 있습니다. 두 방식을 섞어 쓰면 발표나 보고서가 단조롭지 않습니다. 동사로 쓸 때는 부사(sharply, steadily, gradually, slightly, dramatically, significantly)를, 명사로 쓸 때는 형용사(sharp, steady, gradual, slight, dramatic, significant)를 써야 합니다. 'risen steady'나 'a sharply increase'는 품사를 혼동한 실수입니다.",
        },
        {
          heading: "전치사로 수치 구별하기",
          body:
            "추세 표현에서 가장 많이 틀리는 부분은 전치사입니다. 'Prices rose by $5'는 5달러만큼 올랐다는 뜻(변화의 폭)이고, 'Prices rose to $15'는 15달러가 되었다는 뜻(도착점)입니다. 'from $10 to $15'는 시작과 끝을 모두 보여 줍니다. 명사형에서는 폭을 of로 나타내고(a rise of $5), 변화의 대상을 in으로 나타냅니다(a rise in prices). 변화가 멈춘 수준은 at으로 표현합니다(Sales levelled off at 5,000 units; Unemployment peaked at 9%). 한국어의 '~만큼'은 by, '~로'는 to, '~에서'는 at으로 대응시키면 기억하기 쉽습니다.",
        },
        {
          heading: "정도와 방향을 정확히",
          body:
            "변화의 정도를 정확히 표현하는 어휘를 익혀 두면 데이터 설명이 훨씬 정밀해집니다. 급격한 상승은 soar, surge, rocket, rise sharply로, 급격한 하락은 plummet, plunge, fall sharply로, 완만한 변화는 rise gradually, fall slightly로 나타냅니다. 변화가 없을 때는 remain stable, stay the same, level off, plateau를 쓰고, 오르내릴 때는 fluctuate를 씁니다. 최고점과 최저점은 peak at, bottom out at으로 표현합니다. 다만 soar나 plummet 같은 극적인 단어는 실제로 큰 변화일 때만 써야 신뢰를 잃지 않습니다.",
        },
      ],
      examples: [
        { en: "Sales rose sharply in March.", ko: "3월에 매출이 급격히 증가했다.", note: "verb + adverb" },
        { en: "There was a sharp rise in sales in March.", ko: "3월에 매출이 급격히 증가했다.", note: "adjective + noun" },
        { en: "Prices rose from $10 to $15.", ko: "가격이 10달러에서 15달러로 올랐다.", note: "from … to" },
        { en: "Unemployment fell by 2% last year.", ko: "작년에 실업률이 2% 떨어졌다.", note: "by" },
        { en: "There was an increase of 20% in sales.", ko: "매출이 20% 증가했다.", note: "of + in" },
        { en: "Sales levelled off at around 5,000 units.", ko: "매출이 약 5,000개 수준에서 안정되었다.", note: "level off at" },
      ],
      mistakes: [
        { wrong: "Unemployment has risen steady.", right: "Unemployment has risen steadily.", why: "동사 수식은 부사." },
        { wrong: "There was a sharply increase in sales.", right: "There was a sharp increase in sales.", why: "명사 수식은 형용사." },
        { wrong: "Prices rose to 10%, from 200 to 220.", right: "Prices rose by 10%, from 200 to 220.", why: "폭은 by." },
      ],
      comparison: {
        title: "동사 + 부사 vs 형용사 + 명사",
        headers: ["동사 + 부사", "There was + 형용사 + 명사"],
        rows: [
          { a: "Sales rose sharply.", b: "There was a sharp rise in sales." },
          { a: "Prices fell slightly.", b: "There was a slight fall in prices." },
          { a: "Profits increased by 20%.", b: "There was an increase of 20% in profits." },
          { a: "Demand grew steadily.", b: "There was steady growth in demand." },
        ],
        summary: "두 방식을 번갈아 쓰고, by/to/from/of/in/at으로 수치의 역할을 정확히 나타내세요.",
      },
    },
    {
      id: "handling-questions",
      level: "C1",
      title: "Handling questions",
      titleKo: "질의응답 표현과 간접 의문문",
      concept:
        "발표 후 질의응답에서는 질문을 확인하고(So you're asking whether …), 답을 모르면 정중하게 미루고(I'd need to check that, but I'll get back to you), 주제를 벗어난 질문은 부드럽게 넘기는(That's beyond the scope of today's talk) 표현이 필요합니다. 질문을 되묻거나 요약할 때는 간접 의문문을 쓰므로, 의문사나 whether/if 뒤에 '주어 + 동사' 어순을 지켜야 합니다.",
      structure: {
        formulas: [
          "So you're asking whether/if + 주어 + 동사",
          "If I've understood (you) correctly, you want to know + wh- + 주어 + 동사",
          "I'd need to check, but I believe …",
          "I'm afraid I don't have the figures to hand, but I'll get back to you.",
          "That's (slightly) beyond the scope of today's talk, but …",
        ],
        parts: [
          { label: "checking", ko: "질문 확인: 간접 의문문 (도치 ✗)" },
          { label: "hedging", ko: "확실하지 않을 때: I'd need to check / I believe" },
          { label: "deflecting", ko: "범위 밖: beyond the scope of / discuss it afterwards" },
        ],
        wordOrder: "직접 의문문 'Why did the costs go up?'을 간접 의문문으로 바꾸면 조동사 did가 사라지고 시제가 동사로 옮겨 갑니다: 'You're asking why the costs went up.' 'How long will it take?' → 'You're asking how long it will take.' yes/no 질문은 whether나 if를 씁니다: 'Is it affordable?' → 'You're asking whether it is affordable.'",
      },
      explanation: [
        {
          heading: "질문을 확인하며 시간 벌기",
          body:
            "질문을 받으면 곧바로 답하기보다 먼저 질문을 확인하는 것이 좋습니다. 'If I've understood correctly, you're asking whether the plan is affordable'처럼 질문을 되풀이하면 다른 청중도 질문을 듣게 되고, 내가 제대로 이해했는지 확인할 수 있으며, 답을 생각할 몇 초를 벌 수 있습니다. 이때 간접 의문문 어순에 특히 주의해야 합니다. 'you're asking whether is the plan affordable'처럼 직접 의문문의 도치를 그대로 두는 것이 한국인 학습자에게 가장 흔한 실수입니다. 의문사나 whether/if 다음에는 반드시 평서문 어순(주어 + 동사)이 옵니다.",
        },
        {
          heading: "모를 때 정직하고 정중하게",
          body:
            "모든 질문에 답을 알 수는 없습니다. 추측으로 답하다가 틀리면 신뢰를 잃기 때문에, 모를 때는 정직하게 말하는 것이 전문적입니다. 'I'm afraid I don't have the figures to hand, but I'll get back to you by the end of the week'처럼 지금 답할 수 없음을 알리고 구체적인 후속 조치를 약속하세요. 여기서 즉석 약속에는 will을 씁니다. 어느 정도 알지만 확신이 없다면 'I'd need to check, but I believe that's correct'나 'As far as I know, …'처럼 단서를 붙여 답합니다. to hand는 '당장 가지고 있는'이라는 뜻의 영국식 표현입니다.",
        },
        {
          heading: "범위 밖의 질문과 공격적인 질문",
          body:
            "발표 주제와 관계없는 질문에는 'That's slightly beyond the scope of today's talk, but I'd be happy to discuss it afterwards'처럼 범위 밖임을 밝히고 다른 기회를 제안합니다. 공격적이거나 반박하는 질문에는 먼저 상대의 관점을 인정한 뒤(I take your point / That's a fair challenge) 근거로 답합니다. 'That's a good question'은 자연스러운 완충 표현이지만 모든 질문에 반복하면 기계적으로 들리므로 'Thanks for raising that', 'I'm glad you asked that'처럼 바꿔 쓰세요. 마지막으로 'Does that answer your question?'으로 확인하면 깔끔하게 마무리됩니다.",
        },
      ],
      examples: [
        { en: "If I've understood correctly, you're asking whether the plan is affordable.", ko: "제가 제대로 이해했다면, 그 계획이 감당할 만한지 물으시는 거죠.", note: "whether + S + V" },
        { en: "You're asking why the costs went up.", ko: "왜 비용이 올랐는지 물으시는 거군요.", note: "간접 의문문" },
        { en: "I'm afraid I don't have the figures to hand, but I'll get back to you.", ko: "죄송하지만 지금 수치가 없는데, 나중에 알려 드리겠습니다.", note: "deferring" },
        { en: "I'd need to check, but I believe that's correct.", ko: "확인해 봐야겠지만, 그게 맞다고 생각합니다.", note: "hedging" },
        { en: "That's slightly beyond the scope of today's talk, but I'd be happy to discuss it afterwards.", ko: "오늘 발표 범위를 조금 벗어나지만, 끝나고 기꺼이 이야기 나누겠습니다.", note: "deflecting" },
        { en: "Does that answer your question?", ko: "답이 되었을까요?", note: "checking" },
      ],
      mistakes: [
        { wrong: "So you're asking whether is the plan affordable.", right: "So you're asking whether the plan is affordable.", why: "간접 의문문 도치 ✗." },
        { wrong: "You're asking how long will it take.", right: "You're asking how long it will take.", why: "주어 + 동사 어순." },
        { wrong: "I don't have the figures, but I get back to you.", right: "…, but I'll get back to you.", why: "즉석 약속은 will." },
      ],
      comparison: {
        title: "직접 의문문 vs 질문 확인(간접 의문문)",
        headers: ["청중의 질문", "발표자의 확인"],
        rows: [
          { a: "Why did the costs go up?", b: "You're asking why the costs went up." },
          { a: "Is it affordable?", b: "You're asking whether it's affordable." },
          { a: "How long will it take?", b: "You want to know how long it will take." },
          { a: "When does it start?", b: "You're asking when it starts." },
        ],
        summary: "질문을 간접 의문문으로 확인하고, 모르면 정직하게 미루며, 범위 밖이면 부드럽게 넘기세요.",
      },
    },
  ],
  pron: [
    {
      id: "presentation-pace",
      level: "C1",
      title: "Pace and numbers in presentations",
      titleKo: "발표 속도와 숫자 발음",
      sounds: [
        { symbol: "-TEEN /tiːn/", label: "13–19: 단독으로는 뒤 강세, 긴 /iː/와 끝 /n/" },
        { symbol: "-ty /ti/", label: "30–90: 앞 강세, 짧은 /i/, /n/ 없음" },
        { symbol: "| pause |", label: "핵심 숫자 앞 짧은 멈춤" },
        { symbol: "slow down", label: "핵심 수치와 요점은 천천히" },
      ],
      mouth:
        "-teen은 입꼬리를 옆으로 당겨 긴 /iː/를 내고 혀끝을 윗잇몸에 대어 /n/으로 확실히 끝냅니다. -ty는 미국 영어에서 /t/가 가볍게 굴러(flap) 'thirdy'처럼 들리기도 하며, 짧은 /i/로 끝나고 /n/이 없습니다.",
      voicing:
        "발표에서 핵심 숫자는 목소리를 약간 높이고 길게 말합니다. 숫자 바로 앞에서 0.5초 정도 멈추면 청중의 주의가 모입니다: 'Profits rose by | forty-two per cent.' 숫자를 말한 뒤에도 잠깐 멈춰 청중이 받아들일 시간을 줍니다.",
      koreanDifficulty:
        "한국어는 숫자를 빠르고 평평하게 말하는 경향이 있어, 영어 발표에서 thirteen과 thirty, fifteen과 fifty가 구별되지 않는 경우가 많습니다. 또 긴장하면 말이 빨라져 핵심 숫자가 묻힙니다. 숫자가 나올 때마다 '멈춤 - 천천히 - 강세'를 의식적으로 연습하세요. 헷갈릴 만한 숫자는 'thirteen, one-three'처럼 한 번 더 확인해 주는 것도 좋습니다.",
      stress:
        "-teen 숫자는 단독이나 문장 끝에서 뒤에 강세(thirTEEN), -ty 숫자는 앞에 강세(THIRty)가 옵니다. 다만 명사 바로 앞에서는 -teen도 앞으로 강세가 옮겨 가기도 합니다(THIRteen PEOple). 그래서 대조가 중요할 때는 'thirTEEN, not THIRty'처럼 분명하게 말합니다.",
      linking:
        "숫자 덩어리 안에서는 이어 말합니다: 'forty_two_per cent', 'three_and_a half'. 그러나 숫자 앞의 멈춤 지점에서는 연음하지 않습니다: 'rose by | forty-two per cent'.",
      intonation:
        "새로운 핵심 수치는 하강조로 확정하듯 말합니다: 'Sales rose by twenty per cent ↘.' 목록을 말할 때는 앞 항목을 상승조로, 마지막 항목을 하강조로 말합니다: 'Ten slides ↗, twenty minutes ↗, thirty points ↘.'",
      examples: [
        { word: "thirteen", ipa: "/ˌθɜːˈtiːn/", ko: "13" },
        { word: "thirty", ipa: "/ˈθɜːti/", ko: "30" },
        { word: "fourteen", ipa: "/ˌfɔːˈtiːn/", ko: "14" },
        { word: "forty", ipa: "/ˈfɔːti/", ko: "40" },
        { word: "fifteen", ipa: "/ˌfɪfˈtiːn/", ko: "15" },
        { word: "fifty", ipa: "/ˈfɪfti/", ko: "50" },
        { word: "sixteen", ipa: "/ˌsɪksˈtiːn/", ko: "16" },
        { word: "sixty", ipa: "/ˈsɪksti/", ko: "60" },
        { word: "nineteen", ipa: "/ˌnaɪnˈtiːn/", ko: "19" },
        { word: "ninety", ipa: "/ˈnaɪnti/", ko: "90" },
        { word: "per cent", ipa: "/pə ˈsent/", ko: "퍼센트" },
        { word: "approximately", ipa: "/əˈprɒksɪmətli/", ko: "약" },
      ],
    },
  ],
  vocab: [
    {
      id: "handout", word: "handout", ko: "배포 자료, 유인물", ipa: "/ˈhændaʊt/", pos: "noun", level: "C1",
      examples: [
        { en: "I'll give you a handout at the end with all the figures.", ko: "끝에 모든 수치가 담긴 유인물을 드리겠습니다." },
        { en: "Please take a handout as you leave.", ko: "나가시면서 유인물을 가져가세요." },
      ],
      synonyms: ["leaflet", "printout"], antonyms: [], collocations: ["give out a handout", "prepare a handout", "a one-page handout"],
      mistake: "동사구 hand out(나눠 주다)과 구별. 정부 보조금(비판적 의미)이라는 뜻도 있음.",
      usage: "강의나 발표에서 청중에게 나눠 주는 인쇄 자료.",
    },
    {
      id: "rehearse", word: "rehearse", ko: "예행연습하다, 리허설하다", ipa: "/rɪˈhɜːs/", pos: "verb", level: "C1",
      examples: [
        { en: "She rehearsed her talk five times before the conference.", ko: "그녀는 학회 전에 발표를 다섯 번 연습했다." },
        { en: "It's worth rehearsing your answers to likely questions.", ko: "예상 질문에 대한 답을 연습해 둘 가치가 있다." },
      ],
      synonyms: ["practise", "run through"], antonyms: ["improvise"], collocations: ["rehearse a speech", "a dress rehearsal", "well-rehearsed"],
      mistake: "명사는 rehearsal.",
      usage: "공연·발표 등을 실제처럼 미리 연습하다.",
    },
    {
      id: "captivate", word: "captivate", ko: "매료하다, 사로잡다", ipa: "/ˈkæptɪveɪt/", pos: "verb", level: "C1",
      examples: [
        { en: "Her opening story captivated the audience.", ko: "그녀의 도입부 이야기가 청중을 사로잡았다." },
        { en: "He's a captivating speaker.", ko: "그는 매력적인 연사다." },
      ],
      synonyms: ["fascinate", "enthral", "charm"], antonyms: ["bore"], collocations: ["captivate an audience", "a captivating story", "be captivated by"],
      mistake: "capture(포착하다)와 구별.",
      usage: "강한 매력으로 관심을 완전히 사로잡다.",
    },
    {
      id: "takeaway", word: "takeaway", ko: "핵심 메시지, 시사점; (영) 포장 음식", ipa: "/ˈteɪkəweɪ/", pos: "noun", level: "C1",
      examples: [
        { en: "The key takeaway from today's talk is that small habits matter.", ko: "오늘 발표의 핵심은 작은 습관이 중요하다는 것이다." },
        { en: "What was your main takeaway from the meeting?", ko: "회의에서 얻은 가장 큰 시사점은 무엇이었나요?" },
      ],
      synonyms: ["key message", "lesson", "main point"], antonyms: [], collocations: ["the key takeaway", "the main takeaway", "takeaway message"],
      mistake: "명사는 한 단어. 영국 영어에서는 포장 음식이라는 뜻도 흔함.",
      usage: "발표·회의에서 기억해야 할 핵심 내용.",
      register: "neutral",
    },
    {
      id: "wrap-up", word: "wrap up", ko: "마무리하다", ipa: "/ræp ˈʌp/", pos: "phrasal verb", level: "C1",
      examples: [
        { en: "Let me wrap up with three key points.", ko: "세 가지 핵심으로 마무리하겠습니다." },
        { en: "To wrap up, I'd like to thank the team.", ko: "마무리하며 팀에 감사드리고 싶습니다." },
      ],
      synonyms: ["conclude", "sum up", "finish"], antonyms: ["begin", "kick off"], collocations: ["wrap up a meeting", "to wrap things up", "a quick wrap-up"],
      mistake: "rap(랩)과 철자 구별.",
      usage: "회의나 발표를 끝맺다.",
      register: "informal",
    },
    {
      id: "visual-aid", word: "visual aid", ko: "시각 자료", ipa: "/ˌvɪʒuəl ˈeɪd/", pos: "noun", level: "C1",
      examples: [
        { en: "Visual aids can help to explain complex ideas.", ko: "시각 자료는 복잡한 생각을 설명하는 데 도움이 될 수 있다." },
        { en: "Charts and maps are useful visual aids.", ko: "차트와 지도는 유용한 시각 자료다." },
      ],
      synonyms: ["graphic", "illustration"], antonyms: [], collocations: ["use visual aids", "an effective visual aid"],
      mistake: "aid(도움)를 aide(보좌관)와 혼동하지 않기.",
      usage: "발표에서 이해를 돕는 그림·차트·슬라이드 등.",
    },
    {
      id: "proportion", word: "proportion", ko: "비율, 부분", ipa: "/prəˈpɔːʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "A large proportion of the students live on campus.", ko: "학생들 중 상당한 비율이 캠퍼스에 산다." },
        { en: "The proportion of older people is rising.", ko: "노인 인구의 비율이 증가하고 있다." },
      ],
      synonyms: ["percentage", "share", "ratio"], antonyms: [], collocations: ["a high proportion of", "in proportion to", "out of proportion"],
      mistake: "a proportion of + 복수 명사는 보통 복수 동사.",
      usage: "전체 중 일부가 차지하는 양이나 비율.",
    },
    {
      id: "fraction", word: "fraction", ko: "아주 작은 부분; 분수", ipa: "/ˈfrækʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "Only a small fraction of the budget is spent on research.", ko: "예산의 극히 일부만 연구에 쓰인다." },
        { en: "It costs a fraction of the price.", ko: "가격의 극히 일부밖에 안 든다." },
      ],
      synonyms: ["small part", "tiny portion"], antonyms: ["whole", "bulk"], collocations: ["a fraction of the cost", "a small fraction", "a fraction of a second"],
      mistake: "fiction(소설), friction(마찰)과 철자 구별.",
      usage: "전체의 아주 작은 일부; 수학의 분수.",
    },
    {
      id: "respondent", word: "respondent", ko: "응답자", ipa: "/rɪˈspɒndənt/", pos: "noun", level: "C1",
      examples: [
        { en: "60% of respondents said they work from home.", ko: "응답자의 60%가 재택근무를 한다고 말했다." },
        { en: "Respondents were asked to rate the service.", ko: "응답자들은 서비스를 평가하도록 요청받았다." },
      ],
      synonyms: ["participant", "interviewee"], antonyms: [], collocations: ["survey respondents", "half of respondents", "respondents were asked"],
      mistake: "responder(구조대원 등)와 구별.",
      usage: "설문이나 조사에 답한 사람.",
      register: "formal",
    },
    {
      id: "approximately", word: "approximately", ko: "약, 대략", ipa: "/əˈprɒksɪmətli/", pos: "adverb", level: "C1",
      examples: [
        { en: "Approximately one third of respondents agreed.", ko: "응답자의 약 3분의 1이 동의했다." },
        { en: "The journey takes approximately two hours.", ko: "여정은 약 두 시간 걸린다." },
      ],
      synonyms: ["about", "roughly", "around"], antonyms: ["exactly", "precisely"], collocations: ["approximately half", "approximately 40%"],
      mistake: "구어에서는 about/around가 더 자연스러움.",
      usage: "정확하지 않은 수치를 말할 때.",
      register: "formal",
    },
    {
      id: "account-for", word: "account for", ko: "(비율을) 차지하다; 설명하다", ipa: "/əˈkaʊnt fɔː/", pos: "phrasal verb", level: "C1",
      examples: [
        { en: "Young people account for almost half of all online sales.", ko: "젊은 층이 온라인 매출의 거의 절반을 차지한다." },
        { en: "How do you account for the drop in sales?", ko: "매출 감소를 어떻게 설명하시겠습니까?" },
      ],
      synonyms: ["make up", "represent", "explain"], antonyms: [], collocations: ["account for 40%", "account for the difference"],
      mistake: "주어 수일치 (Tourism accounts for).",
      usage: "전체 중 일정 비율을 차지하다, 또는 원인을 설명하다.",
    },
    {
      id: "outnumber", word: "outnumber", ko: "수적으로 앞서다", ipa: "/ˌaʊtˈnʌmbə/", pos: "verb", level: "C1",
      examples: [
        { en: "In the survey, women outnumbered men by two to one.", ko: "그 조사에서 여성이 남성보다 2대 1로 많았다." },
        { en: "Online shoppers now outnumber in-store shoppers.", ko: "이제 온라인 구매자가 매장 구매자보다 많다." },
      ],
      synonyms: ["exceed", "be more numerous than"], antonyms: [], collocations: ["outnumber by two to one", "be heavily outnumbered"],
      mistake: "outweigh(더 중요하다)와 구별.",
      usage: "수에서 다른 집단보다 많다.",
    },
  ],
};
