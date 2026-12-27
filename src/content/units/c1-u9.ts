import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u9";

const BLOG =
  "(연습용 가상 블로그) Why I've changed my mind about phones in schools\nFrankly, I used to think that banning phones in schools was an overreaction. Teenagers have always found ways to be distracted, and, admittedly, I spent half of my own maths lessons doodling. So why single out phones?\nWell, I've since spent a term working as a classroom assistant, and I have to say, what I saw surprised me. In lessons where phones were allowed, students checked them constantly, even when nothing had arrived. Conversely, in classes where phones stayed in bags, conversations were longer and, interestingly, students seemed calmer.\nI'm not alone in noticing this. Several countries have moved in the same direction: the Netherlands, for instance, introduced a ban on phones in classrooms in 2024, and England issued government guidance the same year encouraging schools to restrict them. Mind you, a ban is not a magic solution. Phones can be useful tools, and some students rely on them for medical or family reasons.\nNonetheless, I now believe that the default should be 'phones away' during lessons, with clear exceptions. In other words, the question is not whether phones are good or bad, but when they help learning and when they get in the way.\nTo sum up, I was wrong. Hopefully, I'm now a little less wrong.";

export const c1u9: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Spoken discourse markers", titleKo: "구어 담화 표지",
      objective: "대화의 흐름을 조절하는 구어 담화 표지(anyway, mind you, by the way, as I was saying, incidentally, I mean)의 기능을 익혀 자연스럽게 말합니다.",
      vocabIds: ["anyway", "mind-you", "by-the-way", "as-i-was-saying", "incidentally", "i-mean"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:anyway"], prompt: "'… and then the bus broke down. Anyway, I got there in the end.' Here 'anyway' is used to ___.",
          options: [
            { text: "return to the main story after extra details", why: "정답. 곁가지 이야기를 끝내고 본론으로." },
            { text: "add a new argument", why: "추가가 아니라 복귀 신호입니다." },
            { text: "disagree with someone", why: "상대의 말에 반대하는 자리가 아닙니다. 버스 이야기라는 곁가지를 끝내고 본론으로 돌아갑니다." },
          ],
          answer: 0,
          feedback: fb("anyway = 어쨌든 (본론 복귀).", "Anyway, I got there in the end.", "대화를 마무리할 때도: Anyway, I'd better go.", "Anyway, I'd better go.", "아무튼, 이만 가 볼게."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:mind-you"], sentence: "The hotel was expensive. ___ you, the view was incredible.",
          answers: ["Mind"], traps: { Remember: "고정 표현은 Mind you입니다.", Think: "Mind you가 고정 표현입니다." },
          feedback: fb("mind you = 하긴, 그렇긴 해도 (앞말을 약간 수정).", "Mind you, the view was incredible.", "영국 구어.", "Mind you, it was cheap.", "하긴, 싸긴 했어."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:by-the-way"], prompt: "Which marker introduces a new, unrelated topic?",
          options: [
            { text: "By the way, have you seen Mina recently?", why: "정답. 화제 전환." },
            { text: "As a result, have you seen Mina recently?", why: "결과 표지는 맞지 않습니다." },
            { text: "In conclusion, have you seen Mina recently?", why: "결론 표지는 어색합니다." },
          ],
          answer: 0,
          feedback: fb("by the way = 그런데 (화제 전환).", "By the way, have you seen Mina recently?", "격식 글에서는 incidentally.", "Oh, by the way, …", "아, 그런데 …"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:as-i-was-saying"], sentence: "As I said saying, the new system should save us time.",
          answers: ["As I was saying, the new system should save us time"],
          feedback: fb("as I was saying = 아까 하던 말을 계속하자면.", "As I was saying, the new system should save us time.", "방해받은 뒤 말을 이어갈 때.", "Where was I?", "제가 어디까지 말했죠?"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:i-mean"], sentence: "She's a great teacher. ___ mean, her students always do well.",
          answers: ["I"], traps: { You: "자신의 말을 보충할 때는 I mean입니다.", We: "I mean이 고정 표현입니다." },
          feedback: fb("I mean = 내 말은 (설명·보충·정정).", "I mean, her students always do well.", "정정: He's 30 – I mean, 40.", "I mean, …", "내 말은, …"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:incidentally"], ko: "덧붙여 말씀드리자면, 회의 장소가 바뀌었습니다.",
          words: ["Incidentally,", "the", "venue", "for", "the", "meeting", "has", "changed"], answers: ["Incidentally, the venue for the meeting has changed"],
          feedback: fb("incidentally = 덧붙여 말하자면 (by the way보다 격식).", "Incidentally, the venue for the meeting has changed.", "부수적인 정보 소개.", "venue", "장소"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:by-the-way", "vocab:anyway"], source: "그런데 다음 주에 시간 있어? 아무튼, 나중에 문자할게.",
          answers: ["By the way, are you free next week? Anyway, I'll text you later", "By the way, are you free next week? Anyway, I'll message you later", "By the way, are you free next week? Anyway, I'll send you a message later", "By the way, are you available next week? Anyway, I'll text you later", "By the way, do you have time next week? Anyway, I'll text you later"],
          feedback: fb("by the way(전환) + anyway(마무리).", "By the way, are you free next week? Anyway, I'll text you later.", "구어 표지 두 개.", "I'll text you.", "문자할게."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Stance markers: frankly, admittedly …", titleKo: "태도 표지: frankly, admittedly …",
      objective: "문장 전체에 대한 화자의 태도를 나타내는 문장 부사(frankly, admittedly, surprisingly, understandably, to be honest, interestingly)의 위치와 의미를 익힙니다.",
      grammarTopicId: "stance-adverbs",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:stance-adverbs"], prompt: "'Admittedly, the plan is expensive, but it will save money in the long run.' 'Admittedly' shows that the speaker ___.",
          options: [
            { text: "accepts a weakness before making a counter-argument", why: "정답. 양보 후 반박." },
            { text: "is completely against the plan", why: "결국 계획을 지지합니다." },
            { text: "is confessing a crime", why: "admit(자백)과 다른 쓰임입니다." },
          ],
          answer: 0,
          feedback: fb("admittedly = 인정하건대 (뒤에 but이 자주 옴).", "Admittedly, the plan is expensive, but …", "양보 → 주장.", "True, … but …", "물론 ~이지만 …"),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:stance-adverbs"], sentence: "___, I don't think he's the right person for the job. (honestly / directly)",
          answers: ["Frankly", "Honestly", "To be honest", "To be frank", "Quite frankly"], traps: { Frank: "부사 형태가 필요합니다.", Directly: "directly는 태도 부사로 쓰지 않습니다." },
          feedback: fb("frankly = 솔직히 말해서.", "Frankly, I don't think he's the right person.", "다소 직설적인 의견 앞.", "Quite frankly, …", "아주 솔직히 말하면, …"),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:stance-adverbs"], sentence: "Understandable, many residents are worried about the new road.",
          answers: ["Understandably, many residents are worried about the new road"],
          feedback: fb("문장 부사는 -ly 형태.", "Understandably, many residents are worried.", "= 그럴 만하게도.", "Not surprisingly, …", "놀랍지 않게도, …"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:stance-adverbs"], instruction: "Rewrite using the stance adverb 'Surprisingly' at the start.", source: "It is surprising that the cheaper model performed better.",
          answers: ["Surprisingly, the cheaper model performed better", "Surprisingly, the cheaper model performed better than the other"],
          feedback: fb("It is surprising that … → Surprisingly, ….", "Surprisingly, the cheaper model performed better.", "문장 부사로 간결하게.", "Interestingly, …", "흥미롭게도, …"),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:stance-adverbs"], prompt: "What is the difference? (a) 'Honestly, he answered the question.' (b) 'He answered the question honestly.'",
          options: [
            { text: "(a) shows the speaker's attitude; (b) describes how he answered.", why: "정답. 위치에 따라 문장 부사 vs 방법 부사." },
            { text: "They mean exactly the same.", why: "자리가 뜻을 바꿉니다. 맨 앞의 Honestly는 '솔직히 말해서', 맨 뒤의 honestly는 '정직하게'입니다." },
            { text: "(b) is ungrammatical.", why: "(b)는 문법적으로 올바르며, 방법을 나타내는 부사입니다." },
          ],
          answer: 0,
          feedback: fb("문두 + 쉼표 = 화자의 태도, 문말 = 방법.", "Honestly, … / … honestly.", "쉼표가 중요한 신호.", "Clearly, … vs … clearly", "분명히 vs 또렷하게"),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:stance-adverbs"], ko: "흥미롭게도, 가장 어린 참가자들이 가장 빨리 배웠다.",
          words: ["Interestingly,", "the", "youngest", "participants", "learned", "the", "fastest"], answers: ["Interestingly, the youngest participants learned the fastest"],
          feedback: fb("interestingly = 흥미롭게도.", "Interestingly, the youngest participants learned the fastest.", "의외의 결과 소개.", "Remarkably, …", "놀랍게도, …"),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:stance-adverbs"], source: "솔직히 말해서, 그 영화는 기대에 못 미쳤다.",
          answers: ["Frankly, the film didn't live up to my expectations", "To be honest, the film didn't live up to my expectations", "Honestly, the film didn't live up to my expectations", "Frankly, the film did not live up to my expectations", "Frankly, the movie didn't live up to my expectations", "To be honest, the movie didn't live up to my expectations"],
          feedback: fb("Frankly / To be honest + 의견.", "Frankly, the film didn't live up to my expectations.", "live up to = ~에 부응하다.", "fall short of expectations", "기대에 못 미치다"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: intonation of markers", titleKo: "발음: 담화 표지의 억양",
      objective: "담화 표지를 독립된 억양 단위로 말하고, 기능(전환, 양보, 강조)에 따라 하강조·하강-상승조를 구별해 사용합니다.",
      pronunciationId: "marker-intonation",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:marker-intonation"], prompt: "How is 'Anyway' usually said when changing back to the main topic?",
          options: [
            { text: "As a separate chunk with a falling tone, followed by a short pause", why: "정답. ANyway ↘ |" },
            { text: "Very quietly, joined to the next word", why: "전환 신호가 들리지 않습니다." },
            { text: "With a high question rise", why: "끝을 높이 올리면 질문처럼 들립니다. 화제를 되돌리는 Anyway는 내려 읽고 잠깐 쉽니다." },
          ],
          answer: 0,
          feedback: fb("전환 표지 = 하강조 + 멈춤.", "ANyway ↘ | where were we?", "표지를 독립 억양 단위로.", "Right ↘ | let's begin.", "자, 시작합시다."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:marker-intonation", "speaking"],
          target: "Admittedly, it's expensive. But it's worth every penny.",
          feedback: fb("admittedly는 하강-상승(양보), but 뒤는 하강(주장).", "adMITtedly ↘↗ | it's exPENsive | but it's WORTH every PENny ↘", "양보는 아직 끝나지 않은 느낌.", "worth every penny", "돈이 전혀 아깝지 않은"),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:marker-intonation", "listening"],
          audio: "Mind you, it was raining the whole time.",
          options: ["'Mind you' is stressed and separated, adding a contrasting point.", "'Mind you' is a command to pay attention.", "'Mind you' is unstressed and means 'because'."], answers: ["'Mind you' is stressed and separated, adding a contrasting point."],
          feedback: fb("MIND you ↘ | + 반대 정보.", "MIND you | it was RAINing the WHOLE time", "you는 약하게.", "Mind you, …", "하긴, …"),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:marker-intonation"], prompt: "Which marker is often said with a fall-rise to sound careful or reserved?",
          options: [
            { text: "Actually ↘↗ (I'm not sure that's right)", why: "정답. 부드러운 정정." },
            { text: "Anyway ↗ (a question)", why: "anyway는 보통 하강조입니다." },
            { text: "By the way ↘↘↘", why: "자연스러운 억양 패턴이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("fall-rise = 유보, 부드러운 반대.", "ACtually ↘↗ | I think it was on Tuesday.", "정정을 공손하게.", "Well ↘↗ …", "글쎄요 …"),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:marker-intonation", "speaking"],
          target: "By the way, did you hear about Jin's new job?",
          feedback: fb("by the way 뒤 짧은 멈춤, 질문은 상승.", "by the WAY | did you HEAR about JIN's new JOB ↗", "the는 /ðə/ 약하게.", "Oh, by the way, …", "아, 그런데 …"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:marker-intonation", "listening"],
          audio: "Frankly, I think we're wasting our time.",
          answers: ["Frankly, I think we're wasting our time.", "Frankly, I think we're wasting our time", "Frankly I think we're wasting our time", "Frankly, I think we are wasting our time"],
          feedback: fb("FRANKly ↘ | + 의견.", "FRANKly | i THINK we're WASTing our TIME", "표지 뒤 멈춤.", "Quite frankly, …", "아주 솔직히, …"),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Hold the floor", titleKo: "말하기: 발언권 지키기",
      objective: "토론에서 말을 끊기지 않도록 발언권을 유지하고(If I could just finish …), 끼어들고(Sorry to interrupt, but …), 다시 돌아가는(As I was saying …) 표현을 사용합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "vocab:as-i-was-saying"],
          target: "If I could just finish my point, I think there's a simpler solution.",
          feedback: fb("공손하게 발언권 유지.", "if i could just FINish my POINT | i think there's a SIMpler soLUtion", "just로 완화.", "Let me just finish.", "마저 말할게요."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:changing-topic"],
          target: "Colleague: (talking for a long time) … and that's why the budget …", promptKo: "공손하게 끼어드세요 (Sorry to interrupt, but … / Can I just come in here?).",
          requirements: [
            { pattern: "\\b(sorry to interrupt|can i (just )?come in|if i could (just )?(add|say|come in)|could i (just )?(add|say|jump in))\\b", label: "공손한 끼어들기" },
          ],
          feedback: fb("사과 + 끼어들기.", "Sorry to interrupt, but could I just add something about the budget?", "but 뒤 이유.", "Can I just jump in here?", "잠깐 끼어들어도 될까요?"),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:as-i-was-saying"],
          target: "Colleague: Sorry, go on. You were saying?", promptKo: "As I was saying … / Where was I? Oh yes … 로 하던 말로 돌아가세요.",
          requirements: [
            { pattern: "\\b(as i was saying|where was i|to get back to|going back to|coming back to)\\b", label: "본론 복귀" },
          ],
          feedback: fb("본론 복귀 표지.", "Thanks. As I was saying, we could save money by sharing the equipment.", "Thanks로 감사.", "To get back to my point, …", "제 요점으로 돌아가면, …"),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:stance-adverbs"],
          target: "Colleague: But surely that will take too long?", promptKo: "admittedly / to be fair / true 로 인정한 뒤 but 으로 반박하세요.",
          requirements: [
            { pattern: "\\b(admittedly|to be fair|true|granted|i admit)\\b[\\s\\S]*\\bbut\\b", label: "양보 + 반박" },
          ],
          feedback: fb("인정 후 반박.", "Admittedly, it will take a bit longer at first, but in the long run it'll save us time.", "in the long run = 장기적으로.", "Granted, … but …", "그건 인정하지만 …"),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:anyway"],
          target: "Chair: We're running out of time. Any final thoughts?", promptKo: "anyway / to sum up / so 로 짧게 마무리하세요.",
          requirements: [
            { pattern: "\\b(anyway|to sum up|in short|so,? (basically|in short)|all in all|to cut a long story short)\\b", label: "마무리 표지" },
          ],
          feedback: fb("짧은 마무리.", "Anyway, to sum up, I think sharing equipment is the most practical option.", "결론은 한 문장으로.", "In short, …", "요컨대, …"),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Written discourse markers", titleKo: "문어 담화 표지",
      objective: "글의 논리를 연결하는 격식 담화 표지(nonetheless, conversely, in other words, hence, notwithstanding, thereby)의 의미와 문장부호를 익힙니다.",
      vocabIds: ["nonetheless", "conversely", "in-other-words", "hence", "notwithstanding", "thereby"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:nonetheless"], prompt: "The evidence is limited. ___, the results are encouraging.",
          options: [
            { text: "Nonetheless", why: "정답. 그럼에도 불구하고." },
            { text: "Therefore", why: "결과가 아니라 대조입니다." },
            { text: "Similarly", why: "유사가 아니라 대조입니다." },
          ],
          answer: 0,
          feedback: fb("nonetheless = nevertheless = 그럼에도.", "The evidence is limited. Nonetheless, the results are encouraging.", "문두 + 쉼표.", "Even so, …", "그렇다 하더라도, …"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:conversely"], sentence: "Some students work better in the morning; ___, others prefer to study at night.",
          answers: ["conversely", "by contrast", "in contrast", "on the other hand"], traps: { converse: "부사 conversely가 필요합니다.", similarly: "대조가 필요합니다." },
          feedback: fb("conversely = 반대로.", "Some students work better in the morning; conversely, others prefer to study at night.", "세미콜론 + 부사 + 쉼표.", "on the other hand", "반면에"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:in-other-words"], prompt: "Which marker introduces a simpler restatement?",
          options: [
            { text: "In other words", why: "정답. 즉, 다시 말해." },
            { text: "However", why: "However는 앞과 반대되는 내용을 꺼냅니다. 쉽게 바꿔 말할 때는 In other words입니다." },
            { text: "Moreover", why: "Moreover는 새 내용을 덧붙입니다. 같은 말을 쉽게 바꿔 말할 때는 In other words입니다." },
          ],
          answer: 0,
          feedback: fb("in other words = 다시 말해.", "Sales fell by 40%. In other words, the product failed.", "that is (to say)도 비슷.", "that is to say", "즉"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:hence"], sentence: "The roads were icy, hence why the bus was late.",
          answers: ["The roads were icy; hence the delay", "The roads were icy, hence the delay", "The roads were icy, which is why the bus was late", "The roads were icy; hence, the bus was late"],
          feedback: fb("hence + 명사 (격식), 'hence why'는 피함.", "The roads were icy; hence the delay.", "hence = 그러므로, 그래서.", "hence the name", "그래서 그런 이름이 붙었다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:thereby"], sentence: "The company cut its prices, ___ attracting thousands of new customers.",
          answers: ["thereby", "thus"], traps: { therefore: "therefore 뒤에는 보통 절이 옵니다. -ing와 함께 쓰는 것은 thereby/thus입니다.", whereby: "whereby는 관계부사입니다." },
          feedback: fb("thereby + -ing = 그렇게 함으로써.", "The company cut its prices, thereby attracting thousands of new customers.", "결과를 분사구로.", "thus reducing costs", "그리하여 비용을 줄이며"),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:notwithstanding"], ko: "이러한 어려움에도 불구하고, 프로젝트는 일정대로 완료되었다.",
          words: ["Notwithstanding", "these", "difficulties,", "the", "project", "was", "completed", "on", "schedule"], answers: ["Notwithstanding these difficulties, the project was completed on schedule"],
          feedback: fb("notwithstanding + 명사 = despite (매우 격식).", "Notwithstanding these difficulties, the project was completed on schedule.", "법률·공문서에 많음.", "despite", "~에도 불구하고"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:in-other-words", "vocab:nonetheless"], source: "비용이 두 배가 되었다. 다시 말해, 그 계획은 실패했다. 그럼에도 우리는 많은 것을 배웠다.",
          answers: ["The cost doubled. In other words, the plan failed. Nonetheless, we learned a lot", "The cost doubled. In other words, the plan failed. Nonetheless, we learnt a lot", "Costs doubled. In other words, the plan failed. Nonetheless, we learned a great deal", "The cost doubled. In other words, the plan failed. Nevertheless, we learned a lot", "The costs doubled. In other words, the plan failed. Nonetheless, we learned a lot"],
          feedback: fb("재진술 + 양보.", "The cost doubled. In other words, the plan failed. Nonetheless, we learned a lot.", "짧은 문장 + 표지.", "a great deal", "많이"),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Signposting in talks", titleKo: "발표의 길잡이 표현",
      objective: "말하기에서 청중이 흐름을 따라오도록 순서(First of all), 이동(Moving on to …), 되돌아가기(Going back to …), 강조(What I want to stress is …), 요약(So, to recap …) 표현을 사용합니다.",
      grammarTopicId: "signposting-talks",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:signposting-talks"], prompt: "Which phrase signals moving to the next section of a talk?",
          options: [
            { text: "Moving on to the second point, …", why: "정답." },
            { text: "As a matter of fact, …", why: "As a matter of fact는 '사실은'이라며 상대의 생각을 고치거나 강조합니다. 다음으로 넘어갈 때는 Moving on to입니다." },
            { text: "Needless to say, …", why: "말할 필요도 없이입니다." },
          ],
          answer: 0,
          feedback: fb("Moving on to + 명사.", "Moving on to the second point, …", "Let's move on to …도 가능.", "Let's turn now to …", "이제 ~으로 넘어가겠습니다."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:signposting-talks"], sentence: "Going back ___ what I said earlier, the costs are lower than expected.",
          answers: ["to"], traps: { at: "go back to가 고정 표현입니다.", on: "go back to입니다." },
          feedback: fb("going back to + 명사/what절.", "Going back to what I said earlier, …", "앞의 내용 재언급.", "To return to …", "~으로 돌아가면"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:signposting-talks"], sentence: "What I want stress is that safety comes first.",
          answers: ["What I want to stress is that safety comes first", "What I would like to stress is that safety comes first"],
          feedback: fb("What I want to stress is that … (wh-cleft).", "What I want to stress is that safety comes first.", "want + to부정사.", "The key point is …", "핵심은 ~입니다."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:signposting-talks"], instruction: "Begin with 'So, to recap,' and summarise.", source: "We have looked at the problem, the causes and the solutions.",
          answers: ["So, to recap, we have looked at the problem, the causes and the solutions", "So, to recap, we've looked at the problem, the causes and the solutions", "So, to recap, we looked at the problem, the causes and the solutions"],
          feedback: fb("to recap = 요점을 정리하면.", "So, to recap, we've looked at the problem, the causes and the solutions.", "발표 마무리 전 요약.", "To sum up, …", "요약하면, …"),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:signposting-talks"], prompt: "Why is signposting more important in a talk than in an essay?",
          options: [
            { text: "Listeners can't go back and re-read, so they need clear signals.", why: "정답." },
            { text: "Essays don't need any structure.", why: "글에도 구조가 필요합니다." },
            { text: "Signposting makes a talk longer, which is always better.", why: "길이가 목적이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("청자는 되돌아 읽을 수 없음.", "First, … Moving on to … Finally, …", "말하기에서는 표지를 더 자주.", "I'll come back to that later.", "그건 나중에 다시 다루겠습니다."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:signposting-talks"], ko: "그 문제는 잠시 후에 다시 다루겠습니다.",
          words: ["I'll", "come", "back", "to", "that", "point", "in", "a", "moment"], answers: ["I'll come back to that point in a moment"],
          feedback: fb("come back to = 다시 다루다.", "I'll come back to that point in a moment.", "질문을 미룰 때도 사용.", "in a moment", "잠시 후"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:signposting-talks"], source: "먼저 배경을 설명하고, 그다음 결과로 넘어가겠습니다.",
          answers: ["First, I'll explain the background, and then I'll move on to the results", "First of all, I'll explain the background, and then I'll move on to the results", "First, I'll give you some background, and then I'll move on to the results", "First, I will explain the background, and then I will move on to the results", "I'll start by explaining the background, and then I'll move on to the results"],
          feedback: fb("First … then I'll move on to ….", "First, I'll explain the background, and then I'll move on to the results.", "발표 도입의 로드맵.", "I'll start by …", "~부터 시작하겠습니다."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an opinion blog", titleKo: "읽기: 의견 블로그",
      objective: "학교 내 휴대전화 금지에 대한 생각이 바뀐 과정을 쓴 연습용 가상 블로그를 읽고, 담화 표지가 글의 논리와 필자의 태도를 어떻게 드러내는지 분석합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:stance-adverbs"], passage: BLOG, question: "What did the writer originally think about phone bans?",
          options: [
            { text: "That they were an overreaction", why: "정답." },
            { text: "That they were essential", why: "처음에는 반대였습니다." },
            { text: "That phones should be banned everywhere", why: "처음부터 금지를 원한 것이 아닙니다. I used to think 뒤의 an overreaction이 원래 생각입니다." },
          ],
          answer: 0,
          feedback: fb("Frankly + 과거 의견.", "Frankly, I used to think that banning phones in schools was an overreaction.", "used to = 예전에는 ~했다.", "an overreaction", "과잉 반응"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:conversely"], passage: BLOG, question: "What does 'Conversely' introduce in the second paragraph?",
          options: [
            { text: "The opposite situation: classes where phones stayed in bags", why: "정답." },
            { text: "An example of the same situation", why: "Conversely는 '반대로'입니다. 앞은 휴대폰을 허용한 반, 뒤는 가방에 넣은 반입니다." },
            { text: "The writer's conclusion", why: "결론은 마지막 문단입니다." },
          ],
          answer: 0,
          feedback: fb("conversely = 반대로.", "Conversely, in classes where phones stayed in bags, conversations were longer", "대조되는 관찰.", "by contrast", "대조적으로"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: BLOG, question: "What changed the writer's mind?",
          options: [
            { text: "Working as a classroom assistant for a term", why: "정답." },
            { text: "Reading a government report", why: "정부 지침은 다른 나라의 예로만 나옵니다. I've since spent a term working이 계기입니다." },
            { text: "Their own school experience", why: "어린 시절 경험은 반대 근거였습니다." },
          ],
          answer: 0,
          feedback: fb("변화의 계기.", "I've since spent a term working as a classroom assistant", "since = 그 이후로.", "change your mind", "마음을 바꾸다"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:mind-you"], passage: BLOG, question: "What is the function of 'Mind you' in the third paragraph?",
          options: [
            { text: "To add a reservation: a ban is not a perfect solution", why: "정답. 앞 내용을 약간 수정." },
            { text: "To give a command to the reader", why: "명령처럼 보이지만 Mind you는 '그렇긴 해도'라는 뜻의 굳은 표현입니다. 앞의 주장에 단서를 답니다." },
            { text: "To introduce more support for bans", why: "오히려 한계를 지적합니다." },
          ],
          answer: 0,
          feedback: fb("mind you = 하긴 (단서 추가).", "Mind you, a ban is not a magic solution.", "균형 잡힌 글의 신호.", "a magic solution", "만능 해결책"),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:in-other-words"], passage: BLOG, question: "According to 'In other words …', what is the real question?",
          options: [
            { text: "When phones help learning and when they get in the way", why: "정답." },
            { text: "Whether phones are good or bad", why: "그것이 아니라고 했습니다." },
            { text: "How expensive phones are", why: "가격은 나오지 않습니다. In other words 문장의 not whether … but when에서 but 뒤가 답입니다." },
          ],
          answer: 0,
          feedback: fb("not X but Y + in other words.", "the question is not whether phones are good or bad, but when they help learning", "재진술로 핵심 정리.", "get in the way", "방해가 되다"),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:stance-adverbs"], passage: BLOG, question: "In the first paragraph, what does 'admittedly' introduce?",
          options: [
            { text: "An admission that the writer was also easily distracted at school", why: "정답. 자신의 경험을 인정하며 덧붙임." },
            { text: "The writer's final conclusion", why: "결론은 마지막 문단입니다." },
            { text: "A statistic from a study", why: "연구 수치가 아니라 자기 이야기입니다. 수학 시간의 절반을 낙서로 보냈다고 스스로 인정합니다." },
          ],
          answer: 0,
          feedback: fb("admittedly = 인정하건대.", "and, admittedly, I spent half of my own maths lessons doodling", "문중에 쉼표로 삽입.", "doodle", "낙서하다"),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a natural conversation", titleKo: "듣기: 자연스러운 대화",
      objective: "담화 표지가 자연스럽게 섞인 연습용 가상 친구 대화를 듣고 화제 전환, 정정, 양보의 신호를 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "vocab:i-mean"],
          audio: "(practice scenario) Hana: The concert was amazing. I mean, the sound wasn't perfect, but the atmosphere was incredible.",
          options: ["Hana loved the concert despite some sound problems.", "Hana hated the concert.", "Hana didn't go to the concert."], answers: ["Hana loved the concert despite some sound problems."],
          feedback: fb("I mean = 설명·보충.", "I mean, the sound wasn't perfect, but the atmosphere was incredible.", "부분적 단서 + 전체 평가.", "the atmosphere", "분위기"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "vocab:by-the-way"],
          audio: "Oh, by the way, Sam's having a party on Saturday.",
          answers: ["Oh, by the way, Sam's having a party on Saturday.", "Oh, by the way, Sam's having a party on Saturday", "Oh by the way, Sam's having a party on Saturday", "Oh, by the way, Sam is having a party on Saturday"],
          feedback: fb("화제 전환 + 현재 진행(예정).", "oh, by the WAY | SAM's having a PARty on SATurday", "be having a party = 파티를 열 예정.", "throw a party", "파티를 열다"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "pron:marker-intonation"],
          audio: "Ben: Isn't it on Friday? Hana: Actually, no, it's Saturday. I double-checked.",
          options: ["Hana politely corrects Ben.", "Hana agrees with Ben.", "Hana is unsure of the day."], answers: ["Hana politely corrects Ben."],
          feedback: fb("actually = 사실은 (정정).", "ACtually, no, it's SATurday.", "확인했다고 근거 제시.", "double-check", "재확인하다"),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "vocab:mind-you"],
          audio: "Ben: I'm not sure I'll go. I'm exhausted. Mind you, I haven't seen Sam for ages.",
          options: ["Ben might go because he hasn't seen Sam for a long time.", "Ben definitely won't go.", "Ben saw Sam yesterday."], answers: ["Ben might go because he hasn't seen Sam for a long time."],
          feedback: fb("mind you = 반대 고려 사항.", "Mind you, I haven't seen Sam for ages.", "for ages = 오랫동안.", "for ages", "오랫동안"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "vocab:anyway"],
          audio: "Anyway, I'd better get going. Let me know what you decide.",
          answers: ["Anyway, I'd better get going. Let me know what you decide.", "Anyway, I'd better get going. Let me know what you decide", "Anyway I'd better get going. Let me know what you decide", "Anyway, I had better get going. Let me know what you decide"],
          feedback: fb("anyway = 대화 마무리 신호.", "ANyway | i'd better get GOing", "I'd better = 가 봐야겠다.", "I'd better go.", "이만 가 볼게."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:mind-you"],
          target: "Friend: The new café is really expensive, isn't it?", promptKo: "동의한 뒤 mind you / to be fair / then again 으로 반대 측면을 덧붙이세요.",
          requirements: [
            { pattern: "\\b(mind you|to be fair|then again|having said that|that said)\\b", label: "반대 측면 표지" },
          ],
          feedback: fb("동의 + 단서.", "Yeah, it is. Mind you, the coffee is amazing.", "균형 잡힌 대답.", "Then again, …", "그런데 또 생각해 보면, …"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a well-signposted essay", titleKo: "쓰기: 길잡이가 잘 된 에세이",
      objective: "찬반 에세이를 쓰며 문어 담화 표지(Firstly, Furthermore, Conversely, Nonetheless, In other words, To conclude)와 태도 부사(Admittedly, Arguably)로 논리를 명확히 연결합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "vocab:nonetheless"], prompt: "Which marker best introduces a counter-argument in a formal essay?",
          options: [
            { text: "Admittedly, …", why: "정답. 반대 의견을 인정하며 시작." },
            { text: "Anyway, …", why: "Anyway는 말할 때 화제를 되돌리는 표현입니다. 글에서 반대 의견을 인정할 때는 Admittedly입니다." },
            { text: "By the way, …", why: "구어의 화제 전환입니다." },
          ],
          answer: 0,
          feedback: fb("격식 글: Admittedly / It could be argued that ….", "Admittedly, a ban may be difficult to enforce.", "구어 표지는 에세이에 부적절.", "It could be argued that …", "~라고 주장할 수도 있다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "vocab:hence"], instruction: "Join the sentences with '; hence' and a noun phrase.", source: "Many students were absent. That is why the exam was postponed.",
          answers: ["Many students were absent; hence the postponement of the exam", "Many students were absent; hence the exam's postponement", "Many students were absent; hence the postponement"],
          feedback: fb("hence + 명사구.", "Many students were absent; hence the postponement of the exam.", "격식 문어.", "hence the delay", "그래서 지연됨"),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:stance-adverbs", "vocab:nonetheless", "vocab:in-other-words"],
          prompt: "Write a short discursive essay (150–190 words): 'Should homework be abolished in primary schools?'",
          promptKo: "'초등학교 숙제를 폐지해야 하는가?'라는 주제로 150~190단어의 논술형 에세이를 쓰세요. 순서 표지(Firstly / Secondly), 추가 표지(Furthermore / Moreover), 양보·대조 표지(Admittedly / Conversely / Nonetheless / However), 재진술(In other words), 결론 표지(To conclude / In conclusion)를 모두 사용하고 구어 표지(anyway, by the way)는 쓰지 마세요.",
          minWords: 150,
          requirements: [
            { pattern: "\\b(firstly|first of all|to begin with)\\b", label: "순서 표지" },
            { pattern: "\\b(furthermore|moreover|in addition)\\b", label: "추가 표지" },
            { pattern: "\\b(admittedly|conversely|nonetheless|nevertheless|however)\\b", label: "양보·대조" },
            { pattern: "\\b(in other words|that is to say)\\b", label: "재진술" },
            { pattern: "\\b(to conclude|in conclusion|to sum up)\\b", label: "결론 표지" },
          ],
          sample: "Homework has been a feature of primary education for generations, yet many parents and teachers now question its value. This essay will consider both sides of the debate.\nFirstly, supporters argue that homework helps children develop good habits, such as working independently and managing their time. Furthermore, it gives parents a chance to see what their children are learning and to support them at home.\nAdmittedly, these are reasonable points. Nonetheless, there are strong arguments on the other side. Young children already spend six hours a day at school, and many need time to play, rest and spend time with their families. Moreover, homework can increase inequality, since some children have quiet rooms and helpful parents while others do not. In other words, homework may reward home advantages rather than effort.\nConversely, short and enjoyable tasks, such as reading for pleasure, appear to have few of these disadvantages.\nTo conclude, I believe that traditional homework should be abolished in primary schools, but children should still be encouraged to read every day.",
          feedback: fb("도입 → 찬성 → 양보·반대 → 대안 → 결론.", "Admittedly, these are reasonable points. Nonetheless, …", "표지 뒤 쉼표.", "This essay will consider …", "이 에세이는 ~을 검토할 것이다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Changing topic and digressing", titleKo: "화제 전환과 여담",
      objective: "대화나 발표에서 화제를 바꾸고(Speaking of …, That reminds me …), 잠시 곁길로 빠졌다가(If I can digress for a moment …), 다시 본론으로 돌아오는(Anyway, where was I?) 표현을 문법에 맞게 사용합니다.",
      grammarTopicId: "changing-topic",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:changing-topic"], prompt: "A: 'I've just been to Busan.' B: '___ Busan, have you tried the fish market there?'",
          options: [
            { text: "Speaking of", why: "정답. 방금 나온 말과 연결해 화제 전환." },
            { text: "Speaking about of", why: "about과 of를 함께 쓸 수 없습니다. '~ 얘기가 나온 김에'는 Speaking of입니다." },
            { text: "Spoken of", why: "고정 표현은 Speaking of입니다." },
          ],
          answer: 0,
          feedback: fb("Speaking of + 명사 = ~ 이야기가 나와서 말인데.", "Speaking of Busan, have you tried the fish market?", "Talking of도 가능 (영국).", "Talking of food, …", "음식 이야기가 나와서 말인데, …"),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:changing-topic"], sentence: "That ___ me: did you ever get your money back from the airline?",
          answers: ["reminds"], traps: { remind: "That이 주어이므로 3인칭 단수 reminds.", remembers: "remember는 '기억하다'로 주어가 사람이어야 합니다." },
          feedback: fb("That reminds me = 그러고 보니.", "That reminds me: did you ever get your money back?", "연상된 화제 꺼내기.", "That reminds me of …", "그러니까 ~이 생각나네."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:changing-topic"], sentence: "If I can digress for a moment, I want to tell you about what happened me yesterday.",
          answers: ["If I can digress for a moment, I want to tell you about what happened to me yesterday", "If I may digress for a moment, I want to tell you about what happened to me yesterday"],
          feedback: fb("happen to somebody.", "… what happened to me yesterday.", "digress = 여담으로 빠지다.", "If I may digress, …", "잠시 여담을 하자면, …"),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:changing-topic"], instruction: "Make a polite topic change beginning 'On a different note,'.", source: "Let's talk about the holiday schedule now.",
          answers: ["On a different note, let's talk about the holiday schedule", "On a different note, I'd like to talk about the holiday schedule", "On a different note, could we talk about the holiday schedule?", "On a different note, let's talk about the holiday schedule now"],
          feedback: fb("On a different note = 다른 이야기로.", "On a different note, let's talk about the holiday schedule.", "회의·메일에서 화제 전환.", "On another note, …", "다른 얘기로, …"),
        },
        {
          id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:changing-topic"], prompt: "Which phrase returns to the main topic after a digression?",
          options: [
            { text: "But I digress. Getting back to the budget, …", why: "정답." },
            { text: "Speaking of which, …", why: "새 화제로 넘어가는 표현입니다." },
            { text: "That reminds me, …", why: "연상된 새 화제입니다." },
          ],
          answer: 0,
          feedback: fb("But I digress = 이야기가 샜네요.", "But I digress. Getting back to the budget, …", "자기 인식 + 복귀.", "Where was I?", "어디까지 말했죠?"),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:changing-topic"], ko: "그 얘기가 나와서 말인데, 너 아직 그 회사에서 일해?",
          words: ["Speaking", "of", "which,", "are", "you", "still", "working", "for", "that", "company?"], answers: ["Speaking of which, are you still working for that company?"],
          feedback: fb("Speaking of which = 그 얘기가 나와서 말인데.", "Speaking of which, are you still working for that company?", "which = 방금 말한 것.", "work for", "~에서 일하다"),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:changing-topic"], source: "얘기가 샜네요. 아무튼, 본론으로 돌아가면, 우리는 더 많은 직원이 필요합니다.",
          answers: ["But I digress. Anyway, getting back to the point, we need more staff", "I digress. Anyway, getting back to the point, we need more staff", "But I digress. Anyway, to get back to the point, we need more staff", "But I digress. Anyway, coming back to the main point, we need more staff", "But I digress. Anyway, back to the point, we need more staff", "But I digress. Anyway, getting back to the main point, we need more staff"],
          feedback: fb("자기 인식 + 복귀 표지.", "But I digress. Anyway, getting back to the point, we need more staff.", "staff는 집합명사.", "back to the point", "본론으로"),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 9 exam", titleKo: "9단원 시험",
      objective: "C1 9단원의 구어·문어 담화 표지, 태도 부사, 발표 길잡이 표현, 화제 전환, 표지의 억양, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["vocab:incidentally"], prompt: "Which is the most formal way to add an unrelated piece of information in an email?",
          options: [
            { text: "Incidentally, …", why: "정답." },
            { text: "Oh, by the way, …", why: "Oh와 by the way는 말하는 투입니다. 이메일에서 격식 있게 덧붙일 때는 Incidentally입니다." },
            { text: "Anyway, …", why: "구어의 복귀·마무리 표지입니다." },
          ],
          answer: 0,
          feedback: fb("incidentally = 덧붙여 (격식).", "Incidentally, the office will be closed on Monday.", "by the way의 격식 버전.", "On a separate note, …", "별개로, …"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["vocab:thereby"], sentence: "The new law limits working hours, ___ reducing the risk of accidents.",
          answers: ["thereby", "thus"], traps: { therefore: "-ing 분사구와는 thereby/thus를 씁니다.", hence: "hence 뒤에는 보통 명사가 옵니다." },
          feedback: fb("thereby + -ing.", "The new law limits working hours, thereby reducing the risk of accidents.", "결과 분사구.", "thus ensuring …", "그리하여 ~을 보장하며"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:stance-adverbs"], sentence: "Surprising, the smallest team produced the best results.",
          answers: ["Surprisingly, the smallest team produced the best results"],
          feedback: fb("문장 부사 -ly.", "Surprisingly, the smallest team produced the best results.", "쉼표 필수.", "Remarkably, …", "놀랍게도"),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["grammar:signposting-talks"], prompt: "Which phrase is used to postpone a topic in a talk?",
          options: [
            { text: "I'll come back to that later.", why: "정답." },
            { text: "Moving on, …", why: "다음 주제로 이동입니다." },
            { text: "To recap, …", why: "To recap은 앞의 내용을 요약할 때 씁니다. 나중으로 미룰 때는 I'll come back to that later입니다." },
          ],
          answer: 0,
          feedback: fb("미루기 표현.", "That's a good question. I'll come back to that later.", "질문 처리에 유용.", "Bear with me.", "잠시만 기다려 주세요."),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:in-other-words"], sentence: "Profits fell for the third year running. In other ___, the strategy isn't working.",
          answers: ["words"], traps: { word: "복수 words입니다.", terms: "고정 표현은 in other words입니다." },
          feedback: fb("in other words.", "In other words, the strategy isn't working.", "재진술.", "Put simply, …", "간단히 말하면, …"),
        },
        {
          id: `${U}-ex-e6`, type: "read", tags: ["reading"], passage: BLOG, question: "What is the writer's final position?",
          options: [
            { text: "Phones should normally be put away during lessons, with exceptions.", why: "정답." },
            { text: "Phones should be allowed at all times.", why: "수업 중에는 기본이 'phones away'라고 했으므로 늘 허용하자는 말과 반대입니다." },
            { text: "Phones should be banned with no exceptions.", why: "with clear exceptions라고 했습니다. 의료나 가정 사정은 예외로 인정합니다." },
          ],
          answer: 0,
          feedback: fb("결론 파악.", "the default should be 'phones away' during lessons, with clear exceptions", "default = 기본값.", "with exceptions", "예외를 두고"),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "grammar:changing-topic"],
          audio: "Speaking of holidays, has anyone booked anything for the summer?",
          options: ["The speaker links to the previous topic to start a new one.", "The speaker is returning after a digression.", "The speaker is concluding the meeting."], answers: ["The speaker links to the previous topic to start a new one."],
          feedback: fb("Speaking of = 연결 전환.", "Speaking of holidays, has anyone booked anything?", "앞 화제에서 파생.", "book a holiday", "휴가를 예약하다"),
        },
        {
          id: `${U}-ex-e8`, type: "transform", tags: ["vocab:as-i-was-saying"], instruction: "Return to your point after an interruption, beginning 'As I was saying,'.", source: "The deadline is too tight.",
          answers: ["As I was saying, the deadline is too tight"],
          feedback: fb("As I was saying + 요점.", "As I was saying, the deadline is too tight.", "방해 후 복귀.", "To pick up where I left off, …", "하던 이야기를 이어서, …"),
        },
        {
          id: `${U}-ex-e9`, type: "mcq", tags: ["pron:marker-intonation"], prompt: "Why are discourse markers usually followed by a short pause?",
          options: [
            { text: "They form their own intonation unit and signal the direction of what follows.", why: "정답." },
            { text: "Because speakers forget what to say next.", why: "할 말을 잊어서 쉬는 것이 아닙니다. 담화 표지가 독립된 억양 단위라 뒤에 짧은 쉼이 옵니다." },
            { text: "Because grammar requires a full stop after them.", why: "문법 규칙이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("표지 = 독립 억양 단위.", "ANyway ↘ | … / ADmittedly ↘↗ | …", "멈춤이 방향을 알려 줌.", "a signpost", "이정표"),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:stance-adverbs", "vocab:nonetheless"], source: "물론 그 해결책은 비싸다. 그럼에도 장기적으로는 가장 합리적이다.",
          answers: ["Admittedly, the solution is expensive. Nonetheless, it is the most sensible in the long run", "Admittedly, the solution is expensive. Nonetheless, it's the most sensible in the long run", "Admittedly, the solution is expensive. Nevertheless, it is the most sensible in the long run", "Admittedly, the solution is expensive. Nonetheless, in the long run it is the most sensible", "Admittedly, the solution is expensive. Nonetheless, it is the most reasonable in the long run", "Admittedly, the solution is expensive. Nonetheless, it's the most reasonable in the long term"],
          feedback: fb("Admittedly … Nonetheless …", "Admittedly, the solution is expensive. Nonetheless, it is the most sensible in the long run.", "양보 → 주장.", "in the long run", "장기적으로"),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "stance-adverbs",
      level: "C1",
      title: "Stance adverbs (frankly, admittedly …)",
      titleKo: "태도 부사 (문장 전체에 대한 화자의 태도)",
      concept:
        "태도 부사(stance adverb 또는 sentence adverb)는 문장 속 동사를 꾸미는 것이 아니라 문장 전체에 대한 화자의 태도, 평가, 말하는 방식을 나타냅니다. frankly(솔직히), admittedly(인정하건대), surprisingly(놀랍게도), understandably(그럴 만하게도), interestingly(흥미롭게도), arguably(아마도 ~라고 할 수 있다) 등이 있으며, 보통 문장 맨 앞에 쉼표와 함께 씁니다. 같은 단어라도 위치에 따라 방법 부사가 될 수 있어 주의가 필요합니다.",
      structure: {
        formulas: [
          "Stance adverb + , + 절: Frankly, I don't agree.",
          "Admittedly, … but …: 양보 후 반박",
          "It is surprising that … → Surprisingly, …",
          "To be honest / To be fair / Strictly speaking + , + 절",
        ],
        parts: [
          { label: "manner of speaking", ko: "frankly, honestly, briefly, strictly speaking" },
          { label: "evaluation", ko: "surprisingly, fortunately, interestingly, understandably" },
          { label: "concession", ko: "admittedly, granted, to be fair" },
          { label: "certainty", ko: "arguably, presumably, apparently" },
        ],
        wordOrder: "태도 부사는 문두가 가장 흔하지만 문중(He was, understandably, upset.)이나 문말(It didn't work, unfortunately.)에도 올 수 있으며, 이때도 쉼표로 분리합니다. 쉼표 없이 동사 뒤에 오면 방법 부사가 됩니다: 'He spoke frankly'(솔직하게 말했다) vs 'Frankly, he spoke'(솔직히 말해서, 그가 말했다).",
      },
      explanation: [
        {
          heading: "태도 부사의 역할",
          body:
            "태도 부사는 듣는 사람에게 '이 말을 어떻게 받아들여야 하는지'를 미리 알려 줍니다. 'Frankly, …'라고 시작하면 뒤에 다소 직설적인 의견이 온다는 신호이고, 'Surprisingly, …'는 예상 밖의 정보를, 'Understandably, …'는 상대의 감정이나 반응을 이해한다는 태도를 보여 줍니다. 그래서 같은 사실도 태도 부사에 따라 전혀 다른 뉘앙스를 가집니다. 'The price went up'에 'Unfortunately'를 붙이면 아쉬움이, 'Predictably'를 붙이면 냉소가 담깁니다. C1 수준에서 이런 표현을 자연스럽게 쓰면 단순히 정보를 전달하는 것을 넘어 자신의 관점을 세련되게 드러낼 수 있습니다.",
        },
        {
          heading: "양보의 admittedly",
          body:
            "admittedly는 논증에서 특히 유용합니다. 상대방 주장의 일부를 먼저 인정한 뒤 but, however, nonetheless로 자신의 주장을 펴는 구조입니다: 'Admittedly, the plan is expensive, but it will save money in the long run.' 이 구조는 공정한 인상을 주어 오히려 설득력을 높입니다. 비슷한 표현으로 granted, to be fair, true가 있으며, 격식 글에서는 'It must be acknowledged that …'도 씁니다. admittedly를 쓰고 뒤에 반박을 하지 않으면 독자는 '그래서 무슨 말을 하려는 거지?'라고 느끼게 되므로, 거의 항상 대조 표지가 뒤따라야 합니다.",
        },
        {
          heading: "형태와 위치 주의",
          body:
            "태도 부사는 반드시 -ly 부사 형태나 to부정사 구(to be honest, to be fair)로 씁니다. 'Understandable, many residents are worried'는 형용사를 쓴 실수입니다. 또 위치와 쉼표가 의미를 바꿉니다. 'Honestly, he answered the question'은 '솔직히 말해, 그가 대답했다'이지만 'He answered the question honestly'는 '그가 정직하게 대답했다'입니다. 'Clearly, she explained it'(분명히 그녀가 설명했다)과 'She explained it clearly'(그녀가 명확하게 설명했다)도 마찬가지입니다. 한국어 화자는 '솔직히'를 'Honest,'로 쓰는 실수를 하기 쉬우니 Honestly 또는 To be honest를 쓰세요.",
        },
      ],
      examples: [
        { en: "Frankly, I don't think he's the right person for the job.", ko: "솔직히 그가 그 일에 적임자라고 생각하지 않는다.", note: "말하는 방식" },
        { en: "Admittedly, the plan is expensive, but it will save money in the long run.", ko: "물론 그 계획은 비싸지만 장기적으로는 돈을 절약할 것이다.", note: "양보 + but" },
        { en: "Understandably, many residents are worried about the new road.", ko: "그럴 만하게도 많은 주민이 새 도로를 걱정하고 있다.", note: "평가" },
        { en: "Surprisingly, the cheaper model performed better.", ko: "놀랍게도 더 저렴한 모델의 성능이 더 좋았다.", note: "예상 밖" },
        { en: "He was, understandably, upset by the decision.", ko: "그가 그 결정에 화가 난 것은 당연했다.", note: "문중 위치" },
        { en: "Arguably, it is the best novel of the century.", ko: "아마도 그것이 세기 최고의 소설이라고 할 수 있을 것이다.", note: "완곡한 주장" },
      ],
      mistakes: [
        { wrong: "Understandable, many residents are worried.", right: "Understandably, many residents are worried.", why: "태도 부사는 -ly 형태." },
        { wrong: "Honest, I didn't know.", right: "Honestly, I didn't know. / To be honest, I didn't know.", why: "형용사가 아닌 부사나 to부정사 구." },
        { wrong: "Admittedly, the plan is expensive. It is expensive.", right: "Admittedly, the plan is expensive, but it is worth it.", why: "admittedly 뒤에는 반박이 와야 합니다." },
      ],
      comparison: {
        title: "태도 부사 vs 방법 부사",
        headers: ["태도 부사 (문두, 쉼표)", "방법 부사 (동사 뒤)"],
        rows: [
          { a: "Honestly, he answered. (솔직히 말해서)", b: "He answered honestly. (정직하게)" },
          { a: "Clearly, she explained it. (분명히)", b: "She explained it clearly. (명확하게)" },
          { a: "Frankly, they spoke. (솔직히 말해서)", b: "They spoke frankly. (솔직하게)" },
        ],
        summary: "문두 + 쉼표는 화자의 태도, 동사 뒤는 행동의 방식입니다.",
      },
    },
    {
      id: "signposting-talks",
      level: "C1",
      title: "Signposting in talks",
      titleKo: "말하기의 길잡이 표현",
      concept:
        "길잡이 표현(signposting)은 청중에게 지금 어디에 있고 다음에 어디로 가는지 알려 주는 표현입니다. 독자는 글을 다시 읽을 수 있지만 청중은 되돌아 들을 수 없기 때문에, 발표나 강의, 긴 설명에서는 글보다 훨씬 자주, 분명하게 길잡이를 제공해야 합니다. 순서, 이동, 되돌아가기, 미루기, 강조, 요약의 기능별 표현을 익혀 두면 청중이 내용을 쉽게 따라올 수 있습니다.",
      structure: {
        formulas: [
          "순서: First of all, … / To start with, … / Secondly, … / Finally, …",
          "이동: Moving on to … / Let's turn now to … / That brings me to …",
          "되돌아가기: Going back to … / As I mentioned earlier, …",
          "미루기: I'll come back to that later / I'll say more about that in a moment",
          "강조: What I want to stress is that … / The key point here is …",
          "요약: So, to recap, … / To sum up, …",
        ],
        parts: [
          { label: "sequence", ko: "순서" },
          { label: "transition", ko: "이동" },
          { label: "reference", ko: "앞뒤 참조" },
          { label: "emphasis & summary", ko: "강조·요약" },
        ],
        wordOrder: "이동 표현은 to + 명사/동명사를 씁니다: 'Moving on to the results', 'That brings me to my final point'. 강조는 wh-cleft 구조를 자주 씁니다: 'What I want to stress is that …', 'What's really important here is …'.",
      },
      explanation: [
        {
          heading: "왜 말하기에서 더 중요한가",
          body:
            "글에서는 제목, 문단 나누기, 굵은 글씨가 구조를 보여 주지만, 말에서는 오직 언어만이 그 역할을 합니다. 청중은 한 번 놓친 문장을 다시 들을 수 없고, 집중력도 몇 분마다 떨어집니다. 그래서 좋은 발표자는 시작할 때 전체 구조를 예고하고(I'm going to talk about three things), 각 부분을 넘어갈 때 알리고(Moving on to the second point), 중요한 내용을 반복해 강조하고(What I want to stress is …), 마지막에 요약합니다(So, to recap). 글에서라면 지나치게 반복적으로 보일 표현도 말에서는 청중을 위한 배려입니다. 실제로 말하기에서는 '방금 무엇을 말했고, 지금 무엇을 말하고, 다음에 무엇을 말할지' 알려 주는 것이 기본 원칙입니다.",
        },
        {
          heading: "되돌아가기와 미루기",
          body:
            "발표 중에는 앞의 내용을 다시 언급하거나, 아직 다루지 않은 내용을 미룰 때가 있습니다. 'Going back to what I said earlier about costs, …', 'As I mentioned at the start, …'는 청중의 기억을 되살려 연결을 만들어 줍니다. 질문이 나왔는데 나중에 다룰 내용이라면 'That's a great question. I'll come back to it in a moment'라고 말해 흐름을 지킵니다. 다만 미룬 내용은 반드시 다시 다뤄야 신뢰를 잃지 않습니다. 'I'll say more about that later'라고 해 놓고 잊어버리는 것은 흔한 실수입니다.",
        },
        {
          heading: "강조와 요약",
          body:
            "청중이 꼭 기억했으면 하는 내용은 길잡이 표현으로 미리 표시합니다. 'What I want to stress is that safety comes first'처럼 wh-cleft 구조를 쓰면 문장 끝에 핵심이 오고, 그 앞에 짧은 기대감이 생깁니다. 'The key point here is …', 'If there's one thing I'd like you to remember, it's this: …'도 효과적입니다. 발표 끝에서는 'So, to recap, we've looked at …'으로 전체 구조를 다시 보여 준 뒤 결론을 말합니다. 이렇게 시작의 예고, 중간의 이동, 끝의 요약이 서로 맞물리면 청중은 길을 잃지 않습니다. 이 단원에서 익힌 표현은 14단원 발표에서 다시 활용합니다.",
        },
      ],
      examples: [
        { en: "First of all, I'll give you some background.", ko: "먼저 배경을 말씀드리겠습니다.", note: "순서" },
        { en: "Moving on to the second point, let's look at the costs.", ko: "두 번째로 넘어가서, 비용을 보겠습니다.", note: "이동" },
        { en: "Going back to what I said earlier, the costs are lower than expected.", ko: "앞서 말씀드린 것으로 돌아가면, 비용은 예상보다 낮습니다.", note: "되돌아가기" },
        { en: "I'll come back to that point in a moment.", ko: "그 점은 잠시 후에 다시 다루겠습니다.", note: "미루기" },
        { en: "What I want to stress is that safety comes first.", ko: "제가 강조하고 싶은 것은 안전이 최우선이라는 점입니다.", note: "강조 (wh-cleft)" },
        { en: "So, to recap, we've looked at the problem, the causes and the solutions.", ko: "정리하자면, 문제, 원인, 해결책을 살펴보았습니다.", note: "요약" },
      ],
      mistakes: [
        { wrong: "What I want stress is that safety comes first.", right: "What I want to stress is that safety comes first.", why: "want + to부정사." },
        { wrong: "Moving on the results, …", right: "Moving on to the results, …", why: "move on to + 명사." },
        { wrong: "I'll come back that later.", right: "I'll come back to that later.", why: "come back to + 대상." },
      ],
      comparison: {
        title: "글과 말의 길잡이",
        headers: ["글 (에세이)", "말 (발표)"],
        rows: [
          { a: "Firstly, …", b: "First of all, I'd like to …" },
          { a: "Furthermore, …", b: "Moving on to my next point, …" },
          { a: "As stated above, …", b: "As I mentioned earlier, …" },
          { a: "In conclusion, …", b: "So, to recap, …" },
        ],
        summary: "말에서는 길잡이를 더 자주, 더 분명하게: 예고하고, 알리고, 요약하세요.",
      },
    },
    {
      id: "changing-topic",
      level: "C1",
      title: "Changing topic and digressing",
      titleKo: "화제 전환과 여담",
      concept:
        "자연스러운 대화에는 화제를 바꾸고, 잠시 곁길로 빠졌다가, 다시 본론으로 돌아오는 순간이 많습니다. 영어에는 이런 이동을 부드럽게 만드는 정형 표현이 있습니다. 방금 나온 말과 연결해 전환하는 Speaking of …, That reminds me, 완전히 새로운 화제를 여는 By the way, On a different note, 여담을 예고하는 If I may digress, 본론으로 돌아오는 But I digress, Anyway, Getting back to … 등이 대표적입니다.",
      structure: {
        formulas: [
          "연결 전환: Speaking of + 명사, … / Speaking of which, … / That reminds me, …",
          "새 화제: By the way, … / On a different note, … / Incidentally, …",
          "여담 예고: If I may digress for a moment, … / Just as an aside, …",
          "복귀: But I digress. / Anyway, where was I? / Getting back to + 명사, …",
        ],
        parts: [
          { label: "linked shift", ko: "앞 화제와 연결된 전환" },
          { label: "new topic", ko: "새 화제" },
          { label: "aside", ko: "여담" },
          { label: "return", ko: "본론 복귀" },
        ],
        wordOrder: "Speaking of 뒤에는 명사나 which가 옵니다: 'Speaking of Busan', 'Speaking of which'. That reminds me는 콜론이나 쉼표 뒤에 새 화제를 이어 말하거나, of + 명사로 연상 대상을 밝힙니다: 'That reminds me of my first job.' Getting back to와 Going back to 뒤에는 명사나 what절이 옵니다.",
      },
      explanation: [
        {
          heading: "연결해서 바꾸기",
          body:
            "화제를 가장 자연스럽게 바꾸는 방법은 방금 나온 단어나 생각에 다리를 놓는 것입니다. 상대가 'I've just been to Busan'이라고 말했을 때 'Speaking of Busan, have you tried the fish market?'이라고 하면 대화가 끊기지 않고 이어집니다. 'Speaking of which'는 앞 문장 전체를 가리켜 'Speaking of which, are you still working there?'처럼 씁니다. 'That reminds me'는 상대의 말이 다른 생각을 떠오르게 했다는 신호로, 'That reminds me: did you ever get your money back?'처럼 새 화제를 꺼냅니다. 이런 표현은 상대의 말을 잘 듣고 있었다는 인상도 줍니다.",
        },
        {
          heading: "완전히 새로운 화제",
          body:
            "앞 내용과 관계없는 화제로 넘어갈 때는 'By the way'(구어), 'Incidentally'(조금 더 격식), 'On a different note'(회의·메일)를 씁니다. 'Oh, by the way, Sam's having a party on Saturday'처럼 감탄사 oh와 함께 쓰면 '방금 생각났다'는 느낌이 납니다. 회의에서는 갑작스러운 전환이 무례하게 들릴 수 있으므로 'If there's nothing else on this, could we move on to …?'처럼 현재 주제가 끝났는지 확인한 뒤 바꾸는 것이 좋습니다. 이메일에서는 'On a separate note, …'로 새 단락을 시작하면 읽는 사람이 전환을 쉽게 알아챕니다.",
        },
        {
          heading: "여담과 복귀",
          body:
            "발표나 긴 대화에서 잠시 관련된 이야기를 하고 싶을 때는 'If I may digress for a moment', 'Just as an aside'로 미리 알립니다. 그래야 청중이 이 부분이 핵심이 아니라는 것을 압니다. 여담이 끝나면 'But I digress'(이야기가 샜네요)로 스스로 인정하고, 'Getting back to the budget, …', 'Anyway, where was I? Oh yes, …'로 본론에 돌아옵니다. 'But I digress'는 약간 유머러스하고 자기 인식적인 표현이라 원어민도 즐겨 씁니다. 여담 자체는 나쁘지 않지만, 길어지면 청중이 핵심을 잊으므로 짧게 하고 분명히 복귀하는 것이 중요합니다.",
        },
      ],
      examples: [
        { en: "Speaking of Busan, have you tried the fish market there?", ko: "부산 얘기가 나와서 말인데, 거기 수산시장 가 봤어?", note: "연결 전환" },
        { en: "That reminds me: did you ever get your money back?", ko: "그러고 보니, 돈은 돌려받았어?", note: "연상" },
        { en: "On a different note, let's talk about the holiday schedule.", ko: "다른 이야기로, 휴가 일정에 대해 이야기합시다.", note: "새 화제 (회의)" },
        { en: "If I may digress for a moment, this reminds me of my first job.", ko: "잠시 여담을 하자면, 이건 제 첫 직장을 떠올리게 하네요.", note: "여담 예고" },
        { en: "But I digress. Getting back to the budget, …", ko: "이야기가 샜네요. 예산으로 돌아가서, …", note: "복귀" },
        { en: "Speaking of which, are you still working for that company?", ko: "그 얘기가 나와서 말인데, 아직 그 회사에서 일해?", note: "Speaking of which" },
      ],
      mistakes: [
        { wrong: "Speaking about of Busan, …", right: "Speaking of Busan, …", why: "Speaking of + 명사." },
        { wrong: "That remembers me of my childhood.", right: "That reminds me of my childhood.", why: "remind A of B (사물 주어)." },
        { wrong: "Getting back the budget, …", right: "Getting back to the budget, …", why: "get back to + 명사." },
      ],
      comparison: {
        title: "화제 이동 표현",
        headers: ["기능", "표현"],
        rows: [
          { a: "앞 화제와 연결", b: "Speaking of …, That reminds me" },
          { a: "새 화제 (구어/격식)", b: "By the way / Incidentally, On a different note" },
          { a: "여담 예고", b: "If I may digress, Just as an aside" },
          { a: "본론 복귀", b: "But I digress, Anyway, Getting back to …" },
        ],
        summary: "다리를 놓아 바꾸고, 여담은 예고하고, 복귀는 분명히 하세요.",
      },
    },
  ],
  pron: [
    {
      id: "marker-intonation",
      level: "C1",
      title: "Intonation of discourse markers",
      titleKo: "담화 표지의 억양",
      sounds: [
        { symbol: "↘", label: "하강조: 전환·마무리 (Anyway ↘, Right ↘)" },
        { symbol: "↘↗", label: "하강-상승조: 양보·유보 (Admittedly ↘↗, Actually ↘↗)" },
        { symbol: "|", label: "표지 뒤 짧은 멈춤" },
        { symbol: "stress", label: "표지 자체의 강세 음절" },
      ],
      mouth:
        "담화 표지는 문장의 나머지 부분과 분리된 하나의 억양 단위로 말합니다. 표지의 강세 음절(ANyway, adMITtedly, FRANKly, ACtually, inciDENtally)에서 입을 분명히 벌리고, 표지가 끝나면 잠깐 입을 멈춘 뒤 본 문장을 시작합니다.",
      voicing:
        "표지의 억양은 기능을 알려 줍니다. 하강조는 확정적인 전환이나 마무리, 하강-상승조는 '아직 할 말이 있다', '조심스럽다'는 신호입니다. 같은 'Actually'도 하강조면 단호한 정정, 하강-상승조면 부드러운 정정으로 들립니다.",
      koreanDifficulty:
        "한국어 화자는 담화 표지를 문장에 붙여 빠르게 말하거나('Anywayigotthere'), 모든 표지를 같은 평평한 억양으로 처리하는 경향이 있습니다. 또 'Actually'를 너무 자주, 강하게 써서 상대의 말을 반박하는 것처럼 들리게 만들기도 합니다. 표지 뒤에 짧은 멈춤을 두고 기능에 맞는 억양을 선택하는 연습이 필요합니다.",
      stress:
        "주요 표지의 강세 위치: ANyway, ACtually, adMITtedly, FRANKly, inciDENtally, MIND you, by the WAY, i MEAN, as i was SAYing, NONEtheLESS, CONversely (또는 conVERSEly). 표지 안에서 강세가 잘못되면 알아듣기 어렵습니다.",
      linking:
        "표지 내부는 연결합니다: 'by_the_way', 'mind_you', 'as_I_was saying'. 그러나 표지와 본 문장 사이는 멈춤으로 분리합니다: 'By the way | have you …'.",
      intonation:
        "전환: 'ANyway ↘ | where were we?' 양보: 'adMITtedly ↘↗ | it's expensive | but …' 부드러운 정정: 'ACtually ↘↗ | I think it was Tuesday.' 단호한 의견: 'FRANKly ↘ | it's a waste of time.'",
      examples: [
        { word: "anyway", ipa: "/ˈeniweɪ/", ko: "어쨌든" },
        { word: "actually", ipa: "/ˈæktʃuəli/", ko: "사실은" },
        { word: "admittedly", ipa: "/ədˈmɪtɪdli/", ko: "인정하건대" },
        { word: "frankly", ipa: "/ˈfræŋkli/", ko: "솔직히" },
        { word: "incidentally", ipa: "/ˌɪnsɪˈdentli/", ko: "덧붙여 말하자면" },
        { word: "nonetheless", ipa: "/ˌnʌnðəˈles/", ko: "그럼에도 불구하고" },
        { word: "conversely", ipa: "/ˈkɒnvɜːsli/", ko: "반대로" },
        { word: "mind you", ipa: "/ˈmaɪnd juː/", ko: "하긴" },
        { word: "interestingly", ipa: "/ˈɪntrəstɪŋli/", ko: "흥미롭게도" },
        { word: "understandably", ipa: "/ˌʌndəˈstændəbli/", ko: "당연하게도" },
        { word: "notwithstanding", ipa: "/ˌnɒtwɪθˈstændɪŋ/", ko: "~에도 불구하고" },
      ],
    },
  ],
  vocab: [
    {
      id: "anyway", word: "anyway", ko: "어쨌든, 아무튼", ipa: "/ˈeniweɪ/", pos: "adverb / discourse marker", level: "B1",
      examples: [
        { en: "Anyway, I got there in the end.", ko: "아무튼, 결국 거기 도착했어." },
        { en: "Anyway, I'd better go.", ko: "어쨌든, 이만 가 볼게." },
      ],
      synonyms: ["in any case", "at any rate"], antonyms: [], collocations: ["anyway, …", "but anyway"],
      mistake: "anyways는 미국 비격식. 격식 글에는 쓰지 않습니다.",
      usage: "본론 복귀, 대화 마무리, 화제 정리.", register: "구어",
    },
    {
      id: "mind-you", word: "mind you", ko: "하긴, 그렇긴 해도", ipa: "/ˈmaɪnd juː/", pos: "discourse marker", level: "C1",
      examples: [
        { en: "The hotel was expensive. Mind you, the view was incredible.", ko: "호텔이 비쌌어. 하긴, 경치는 끝내줬어." },
        { en: "He's very strict. Mind you, he's always fair.", ko: "그는 매우 엄격해. 그렇긴 해도 항상 공정해." },
      ],
      synonyms: ["having said that", "then again", "that said"], antonyms: [], collocations: ["mind you, …"],
      mistake: "명령문 'Mind you!'(조심해)과 다름.",
      usage: "앞에서 한 말에 단서나 반대 측면을 덧붙일 때.", register: "구어 (영국)",
    },
    {
      id: "by-the-way", word: "by the way", ko: "그런데, 그나저나", ipa: "/ˌbaɪ ðə ˈweɪ/", pos: "discourse marker", level: "B1",
      examples: [
        { en: "By the way, have you seen Mina recently?", ko: "그런데 요즘 미나 봤어?" },
        { en: "Oh, by the way, the meeting's been moved.", ko: "아, 그런데 회의가 옮겨졌어." },
      ],
      synonyms: ["incidentally", "on a different note"], antonyms: [], collocations: ["oh, by the way", "by the way, …"],
      mistake: "약어 BTW는 문자·채팅용.",
      usage: "새로운, 관련 없는 화제를 꺼낼 때.", register: "구어",
    },
    {
      id: "as-i-was-saying", word: "as I was saying", ko: "아까 하던 말을 계속하자면", ipa: "/əz ˌaɪ wəz ˈseɪɪŋ/", pos: "discourse marker", level: "B2",
      examples: [
        { en: "As I was saying, the new system should save us time.", ko: "아까 말씀드리던 대로, 새 시스템이 시간을 절약해 줄 겁니다." },
        { en: "Sorry about that. As I was saying, …", ko: "죄송합니다. 하던 말을 계속하면, …" },
      ],
      synonyms: ["to get back to what I was saying", "where was I?"], antonyms: [], collocations: ["as I was saying, …"],
      mistake: "과거 진행 was saying 고정.",
      usage: "방해받은 뒤 원래 하던 말로 돌아갈 때.",
    },
    {
      id: "incidentally", word: "incidentally", ko: "덧붙여 말하자면, 그런데", ipa: "/ˌɪnsɪˈdentli/", pos: "adverb", level: "C1",
      examples: [
        { en: "Incidentally, the venue for the meeting has changed.", ko: "덧붙여 말씀드리면, 회의 장소가 바뀌었습니다." },
        { en: "The film, incidentally, was shot in Korea.", ko: "그 영화는, 덧붙이자면, 한국에서 촬영되었다." },
      ],
      synonyms: ["by the way", "as an aside"], antonyms: [], collocations: ["incidentally, …"],
      mistake: "철자 -ally (incidently ✗).",
      usage: "부수적인 정보를 덧붙일 때 (by the way보다 격식).",
    },
    {
      id: "i-mean", word: "I mean", ko: "내 말은, 그러니까", ipa: "/aɪ ˈmiːn/", pos: "discourse marker", level: "B1",
      examples: [
        { en: "She's a great teacher. I mean, her students always do well.", ko: "그녀는 훌륭한 선생님이야. 내 말은, 학생들이 늘 잘해." },
        { en: "He's 30 – I mean, 40.", ko: "그는 서른, 아니 마흔 살이야." },
      ],
      synonyms: ["that is", "in other words"], antonyms: [], collocations: ["I mean, …"],
      mistake: "너무 자주 쓰면 습관적 군말로 들립니다.",
      usage: "앞말을 설명·보충·정정할 때.", register: "구어",
    },
    {
      id: "nonetheless", word: "nonetheless", ko: "그럼에도 불구하고", ipa: "/ˌnʌnðəˈles/", pos: "adverb", level: "C1",
      examples: [
        { en: "The evidence is limited. Nonetheless, the results are encouraging.", ko: "증거는 제한적이다. 그럼에도 결과는 고무적이다." },
        { en: "It was a difficult year, but we made progress nonetheless.", ko: "힘든 해였지만 그럼에도 우리는 진전을 이뤘다." },
      ],
      synonyms: ["nevertheless", "even so", "however"], antonyms: [], collocations: ["but … nonetheless", "nonetheless, …"],
      mistake: "한 단어로 씁니다 (none the less는 드묾).",
      usage: "앞 내용에도 불구하고 뒤 내용이 사실임을 나타냄.", register: "격식",
    },
    {
      id: "conversely", word: "conversely", ko: "반대로, 역으로", ipa: "/ˈkɒnvɜːsli/", pos: "adverb", level: "C1",
      examples: [
        { en: "Some students work better in the morning; conversely, others prefer the night.", ko: "어떤 학생은 아침에 더 잘하고, 반대로 다른 학생은 밤을 선호한다." },
        { en: "Higher prices reduce demand; conversely, lower prices increase it.", ko: "가격이 오르면 수요가 줄고, 반대로 가격이 내리면 수요가 는다." },
      ],
      synonyms: ["by contrast", "on the other hand", "in contrast"], antonyms: ["similarly", "likewise"], collocations: ["conversely, …"],
      mistake: "대조되는 두 상황을 나란히 둘 때 씀.",
      usage: "앞 내용과 반대되는 상황을 소개.", register: "격식",
    },
    {
      id: "in-other-words", word: "in other words", ko: "다시 말해, 즉", ipa: "/ɪn ˌʌðə ˈwɜːdz/", pos: "phrase", level: "B2",
      examples: [
        { en: "Sales fell by 40%. In other words, the product failed.", ko: "판매가 40% 줄었다. 다시 말해, 제품은 실패했다." },
        { en: "He's 'between jobs' – in other words, unemployed.", ko: "그는 '구직 중'이다. 즉, 실업 상태다." },
      ],
      synonyms: ["that is to say", "put simply", "i.e."], antonyms: [], collocations: ["in other words, …"],
      mistake: "words 복수형 고정.",
      usage: "앞 내용을 더 쉽거나 분명하게 바꿔 말할 때.",
    },
    {
      id: "hence", word: "hence", ko: "그러므로, 그래서", ipa: "/hens/", pos: "adverb", level: "C1",
      examples: [
        { en: "The roads were icy; hence the delay.", ko: "도로가 얼어 있었다. 그래서 지연되었다." },
        { en: "It is made from honey, hence its name.", ko: "그것은 꿀로 만들어져서 그런 이름이 붙었다." },
      ],
      synonyms: ["therefore", "thus", "consequently"], antonyms: [], collocations: ["hence the name", "hence the need for"],
      mistake: "hence + 명사가 자연스러움. 'hence why'는 피함.",
      usage: "앞 사실의 결과를 간결하게 제시.", register: "격식",
    },
    {
      id: "notwithstanding", word: "notwithstanding", ko: "~에도 불구하고", ipa: "/ˌnɒtwɪθˈstændɪŋ/", pos: "preposition / adverb", level: "C2",
      examples: [
        { en: "Notwithstanding these difficulties, the project was completed on schedule.", ko: "이러한 어려움에도 불구하고 프로젝트는 일정대로 완료되었다." },
        { en: "The plan went ahead, objections notwithstanding.", ko: "반대에도 불구하고 계획은 진행되었다." },
      ],
      synonyms: ["despite", "in spite of", "regardless of"], antonyms: [], collocations: ["notwithstanding the fact that", "… notwithstanding"],
      mistake: "명사 뒤에도 올 수 있음 (objections notwithstanding).",
      usage: "despite의 매우 격식 있는 형태.", register: "매우 격식·법률",
    },
    {
      id: "thereby", word: "thereby", ko: "그렇게 함으로써", ipa: "/ˌðeəˈbaɪ/", pos: "adverb", level: "C1",
      examples: [
        { en: "The company cut its prices, thereby attracting new customers.", ko: "회사는 가격을 내렸고, 그로써 새 고객을 끌어들였다." },
        { en: "He signed the contract, thereby accepting the terms.", ko: "그는 계약서에 서명함으로써 조건을 수락했다." },
      ],
      synonyms: ["thus", "in so doing", "as a result"], antonyms: [], collocations: ["thereby + -ing", "thereby reducing/increasing"],
      mistake: "보통 thereby + -ing 분사구.",
      usage: "앞의 행동이 낳은 결과를 나타냄.", register: "격식",
    },
  ],
};
