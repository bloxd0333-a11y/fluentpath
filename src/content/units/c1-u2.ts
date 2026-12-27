import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "c1-u2";

const EDITORIAL =
  "(연습용 가상 사설) It isn't the hours that matter — it's what we do with them\nIn 2022, around 2,900 employees at 61 British companies took part in what was then the world's largest trial of a four-day working week. Organised by the non-profit group 4 Day Week Global together with researchers, the six-month pilot asked staff to work 80% of their usual hours for 100% of their pay, provided that they kept productivity at the same level. When the results were published in February 2023, 56 of the 61 companies said they would continue with the shorter week, and 18 said the change was permanent.\nWhat critics often miss is that the trial was never really about doing less. What participating firms had to do was rethink how work was organised: shorter meetings, fewer interruptions and clearer priorities. It was this redesign, not the extra day off, that seems to have made the difference.\nThis is not to say that a four-day week would suit every organisation. Hospitals, schools and shops cannot simply close on Fridays, and a trial in which companies chose to take part may not tell us how reluctant employers would cope. All we can say with confidence is that, for the firms involved, the model worked better than many had expected.\nThe real lesson, then, is a broader one. The reason so many of us feel overworked is not only how long we work but how much of that time is wasted. What employers should be asking is not 'How many hours?' but 'Which hours actually matter?'";

export const c1u2: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Focus expressions", titleKo: "초점 표현",
      objective: "말과 글에서 특정 정보에 초점을 맞추는 부사와 표현(particularly, notably, precisely, above all, specifically, primarily)을 익힙니다.",
      vocabIds: ["particularly", "notably", "precisely", "above-all", "specifically", "primarily"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:precisely"], prompt: "'So you think the price is the problem?' '___. That's exactly what I mean.'",
          options: [
            { text: "Precisely", why: "정답. 상대의 말이 정확하다고 강하게 동의." },
            { text: "Primarily", why: "주로라는 뜻으로 대답으로 쓰지 않습니다." },
            { text: "Notably", why: "특히 주목할 만하게라는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("Precisely. = Exactly.", "Precisely. That's exactly what I mean.", "강한 동의 응답.", "Precisely the point.", "바로 그게 요점이야."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:above-all"], sentence: "A good manager needs to be organised, fair and, ___ all, honest.",
          answers: ["above"], traps: { over: "고정 표현 above all.", after: "after all은 '결국, 어쨌든'입니다." },
          feedback: fb("above all = 무엇보다도.", "and, above all, honest", "가장 중요한 것을 마지막에.", "Above all, be kind.", "무엇보다 친절하라."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:notably"], prompt: "Several countries, ___ Finland and Denmark, have very high levels of trust in government.",
          options: [
            { text: "notably", why: "정답. 대표적 예를 들 때." },
            { text: "precisely", why: "예시를 도입하는 말이 아닙니다." },
            { text: "primarily", why: "주로라는 뜻으로 예시 도입에 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("notably + 대표 예시.", "Several countries, notably Finland and Denmark, …", "= in particular.", "most notably", "가장 두드러지게"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:specifically"], sentence: "The course is designed specific for beginners.",
          answers: ["The course is designed specifically for beginners", "The course is specifically designed for beginners"],
          feedback: fb("동사를 꾸미는 부사 specifically.", "The course is designed specifically for beginners.", "specifically for = 특별히 ~를 위해.", "I specifically asked for tea.", "나는 분명히 차를 달라고 했다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:primarily"], sentence: "The app is used ___ by students, although some teachers use it too.",
          answers: ["primarily", "mainly", "mostly", "chiefly"], traps: { primary: "동사를 꾸미는 부사 primarily.", firstly: "firstly는 순서를 나열할 때 씁니다." },
          feedback: fb("primarily = mainly (격식).", "The app is used primarily by students.", "강세 pri-MA-ri-ly (미국) / PRI-ma-ri-ly (영국).", "primarily responsible", "주로 책임이 있는"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:particularly"], ko: "나는 그 영화가 좋았는데, 특히 음악이 좋았다.",
          words: ["I", "enjoyed", "the", "film,", "particularly", "the", "music"], answers: ["I enjoyed the film, particularly the music"],
          feedback: fb("particularly + 명사 (초점).", "I enjoyed the film, particularly the music.", "= especially.", "not particularly", "별로 ~하지 않은"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:above-all", "vocab:particularly"], source: "우리는 무엇보다도 고객의 안전, 특히 아이들의 안전을 중요하게 생각합니다.",
          answers: ["Above all, we value our customers' safety, particularly the safety of children", "Above all, we care about customer safety, particularly children's safety", "Above all, we value customer safety, particularly the safety of children", "Above all, we prioritise our customers' safety, particularly children's safety", "Above all, we value the safety of our customers, particularly children", "Above all, we value our customers' safety, especially the safety of children"],
          feedback: fb("Above all + particularly.", "Above all, we value our customers' safety, particularly the safety of children.", "초점을 두 단계로.", "particularly children", "특히 아이들"),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "It-clefts", titleKo: "It 분열문",
      objective: "It is/was + 강조할 말 + that/who …(It was Mina who called)로 문장의 한 부분에 초점을 두고, 오해를 바로잡거나 대조를 만듭니다.",
      grammarTopicId: "it-clefts",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:it-clefts"], prompt: "'Did Tom break the window?' 'No, it was Sam ___ broke it.'",
          options: [
            { text: "who", why: "정답. 사람에 초점 → who 또는 that." },
            { text: "which", why: "사람에는 which를 쓰지 않습니다." },
            { text: "what", why: "It-cleft에는 what을 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("It was + 사람 + who/that.", "It was Sam who broke it.", "오해를 바로잡기.", "It was me who called.", "전화한 건 나였어."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:it-clefts"], sentence: "It was only in 2019 ___ the company started making a profit.",
          answers: ["that"], traps: { when: "It-cleft는 시간이 초점이어도 보통 that을 씁니다.", which: "부사구 초점 뒤에는 that." },
          feedback: fb("시간·장소 초점도 that.", "It was only in 2019 that the company started making a profit.", "only와 함께 자주.", "It was here that we met.", "우리가 만난 곳은 여기였다."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:it-clefts"], sentence: "It is the managers who is responsible for the delay.",
          answers: ["It is the managers who are responsible for the delay", "It's the managers who are responsible for the delay"],
          feedback: fb("who 뒤 동사는 초점 명사에 일치.", "It is the managers who are responsible.", "managers → are.", "It's my parents who decide.", "결정하는 건 부모님이야."),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:it-clefts"], instruction: "Focus on 'the noise' using an it-cleft.", source: "The noise kept me awake, not the heat.",
          answers: ["It was the noise that kept me awake, not the heat", "It was the noise which kept me awake, not the heat", "It was the noise, not the heat, that kept me awake"],
          feedback: fb("It was X that …, not Y.", "It was the noise that kept me awake, not the heat.", "대조 강조.", "It was the price, not the quality.", "문제는 품질이 아니라 가격이었다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:it-clefts"], prompt: "Which sentence puts the focus on WHERE?",
          options: [
            { text: "It was in Busan that they first met.", why: "정답. 장소에 초점." },
            { text: "It was they who first met in Busan.", why: "사람에 초점이며 어색합니다." },
            { text: "They first met in Busan, it was.", why: "it was를 뒤에 붙인다고 강조 구문이 되지 않습니다. It was + 강조할 말 + that 순서로 씁니다." },
          ],
          answer: 0,
          feedback: fb("It was + 장소 + that.", "It was in Busan that they first met.", "전치사구 통째로 초점.", "It was at school that I learned it.", "그걸 배운 건 학교에서였다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:it-clefts"], ko: "내가 걱정하는 건 비용이 아니라 시간이야.",
          words: ["It's", "not", "the", "cost", "that", "worries", "me;", "it's", "the", "time"], answers: ["It's not the cost that worries me; it's the time"],
          feedback: fb("It's not X that …; it's Y.", "It's not the cost that worries me; it's the time.", "부정 + 대조.", "It's not you; it's me.", "네 탓이 아니라 내 탓이야."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:it-clefts"], source: "그 실수를 처음 발견한 사람은 인턴이었다.",
          answers: ["It was the intern who first noticed the mistake", "It was the intern who noticed the mistake first", "It was the intern that first noticed the mistake", "It was the intern who first spotted the mistake", "It was the intern who first found the mistake", "It was the intern who discovered the mistake first"],
          feedback: fb("It was + 사람 + who.", "It was the intern who first noticed the mistake.", "notice / spot = 알아차리다.", "It was Jin who spotted it.", "그걸 발견한 건 진이었다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: nuclear stress in clefts", titleKo: "발음: 분열문 강세",
      objective: "분열문에서 초점이 되는 말에 가장 강한 강세(핵강세)를 두고, 뒤따르는 that/who절은 낮고 약하게 말하는 리듬을 익힙니다.",
      pronunciationId: "cleft-nuclear-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:cleft-nuclear-stress"], prompt: "In 'It was SAM who broke it', where is the main stress?",
          options: [
            { text: "On SAM, the focused word", why: "정답. 초점 = 핵강세." },
            { text: "On broke", why: "who절은 이미 아는 정보라 낮고 약하게." },
            { text: "On It", why: "It은 자리만 채우는 말이라 약하게 읽습니다. 강조 구문에서는 was 뒤의 SAM이 가장 강합니다." },
          ],
          answer: 0,
          feedback: fb("초점어에 가장 강한 강세.", "it was SAM who broke it", "who절은 낮게.", "It was ME who paid.", "돈 낸 사람은 나야."),
        },
        {
          id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:cleft-nuclear-stress", "speaking"],
          target: "What I need is a long holiday.",
          feedback: fb("What I need 뒤 살짝 올리고 HOLiday에 핵강세.", "what i NEED ↗ | is a LONG HOLiday ↘", "Wh-cleft의 두 부분.", "What I want is sleep.", "내가 원하는 건 잠이야."),
        },
        {
          id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:cleft-nuclear-stress", "listening"],
          audio: "It was the manager who cancelled the meeting, not the client.",
          options: ["The manager cancelled the meeting.", "The client cancelled the meeting.", "Nobody cancelled the meeting."], answers: ["The manager cancelled the meeting."],
          feedback: fb("초점 + not 대조.", "it was the MANager who cancelled the meeting | not the CLIent", "대조되는 두 단어에 강세.", "It was Monday, not Tuesday.", "화요일이 아니라 월요일이었어."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:cleft-nuclear-stress"], prompt: "Which is said with a slight rise and pause? 'What really annoys me | is the noise.'",
          options: [
            { text: "'What really annoys me', before the pause", why: "정답. 앞부분은 올리며 기대감을 만듦." },
            { text: "'the noise', at the end", why: "끝의 새 정보는 내려 읽습니다. 살짝 올리고 쉬는 곳은 아직 말이 남은 앞부분입니다." },
            { text: "Neither part", why: "Wh-cleft는 두 부분으로 나뉩니다." },
          ],
          answer: 0,
          feedback: fb("Wh-cleft: 앞 ↗ | 뒤 ↘.", "what really anNOYS me ↗ | is the NOISE ↘", "핵심 정보는 끝.", "What we need ↗ | is time ↘.", "필요한 건 시간이다."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:cleft-nuclear-stress", "speaking"],
          target: "It's not the money that matters; it's the time.",
          feedback: fb("MONey와 TIME 대조 강세.", "it's NOT the MONey that matters | it's the TIME", "that matters는 낮게.", "It's not the size; it's the quality.", "크기가 아니라 품질이야."),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:cleft-nuclear-stress", "listening"],
          audio: "All I wanted was a quiet evening.",
          answers: ["All I wanted was a quiet evening.", "All I wanted was a quiet evening"],
          feedback: fb("All I wanted = 내가 원한 건 오직.", "all i WANTed ↗ | was a QUIet EVEning ↘", "All-cleft.", "All I need is you.", "내게 필요한 건 너뿐이야."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Correct a misunderstanding", titleKo: "말하기: 오해 바로잡기",
      objective: "동료와의 대화에서 생긴 오해를 분열문(It wasn't X that …, What I meant was …, The thing is …)으로 정중하지만 분명하게 바로잡습니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:wh-clefts"],
          target: "What I meant was that we need more time, not more people.",
          feedback: fb("What I meant was … = 오해 정정.", "what i MEANT was | that we need more TIME | not more PEOple", "대조어 강세.", "What I said was…", "내가 말한 건…"),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:it-clefts"],
          target: "Colleague: So you're saying my report was badly written?", promptKo: "It wasn't … that … 또는 It was … that … 분열문으로 진짜 문제(보고서가 아닌 다른 것)를 짚으세요.",
          requirements: [
            { pattern: "\\bit (wasn't|was not|isn't|is not|was|is|'s not)\\b[^.]*\\b(that|who)\\b", label: "It-cleft" },
          ],
          feedback: fb("It wasn't X that …; it was Y.", "No, not at all. It wasn't the writing that was the problem; it was the deadline.", "부정 + 대조로 오해 해소.", "It wasn't you that I meant.", "내가 말한 건 네가 아니었어."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:wh-clefts"],
          target: "Colleague: Then what exactly do you want me to change?", promptKo: "What I'd like you to do is … 형태의 Wh-cleft로 요청하세요.",
          requirements: [
            { pattern: "\\bwhat (i'd|i would|i|we|we'd) (like|want|need|suggest|meant|mean)\\b[^.]*\\b(is|was)\\b", label: "Wh-cleft" },
          ],
          feedback: fb("What I'd like you to do is + (to) 원형.", "What I'd like you to do is add a short summary at the start.", "요청을 명확하고 부드럽게.", "What we need is a plan.", "우리에게 필요한 건 계획이야."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:all-thing-reason-clefts"],
          target: "Colleague: I thought you were angry with me.", promptKo: "The thing is, … / The reason I … was that … / All I … was … 중 하나로 설명하세요.",
          requirements: [
            { pattern: "\\b(the thing is|the reason (i|why)|all i|the problem is|the point is)\\b", label: "The thing / reason / All cleft" },
          ],
          feedback: fb("The reason I … was that …", "Not at all. The reason I sounded stressed was that I'd just had a call with the client.", "감정적 오해 풀기.", "The thing is, I was tired.", "실은 내가 피곤했어."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:miscommunication"],
          target: "Colleague: OK, I'm glad we talked.", promptKo: "miscommunication 또는 misunderstanding을 써서 대화를 마무리하고 앞으로의 방안을 제안하세요.",
          requirements: [
            { pattern: "\\b(miscommunication|misunderstanding|misunderstood)\\b", label: "miscommunication" },
          ],
          feedback: fb("오해 인정 + 제안.", "Me too. It was just a miscommunication. Maybe we should check in briefly every Monday.", "check in = 짧게 상황 공유.", "Let's avoid this next time.", "다음엔 이런 일 없도록 하자."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 5, passAccuracy: 0.6,
      title: "Workplace issues", titleKo: "직장 문제 어휘",
      objective: "직장에서 생기는 문제를 말하는 어휘(workload, micromanage, burnout, morale, understaffed, miscommunication)를 익힙니다.",
      vocabIds: ["workload", "micromanage", "burnout", "morale", "understaffed", "miscommunication"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:micromanage"], prompt: "My boss checks every email I send and tells me how to do every small task. She ___.",
          options: [
            { text: "micromanages", why: "정답. 지나치게 세세하게 관리하다." },
            { text: "delegates", why: "delegate는 일을 위임하다로 반대에 가깝습니다." },
            { text: "motivates", why: "동기를 부여하다입니다." },
          ],
          answer: 0,
          feedback: fb("micromanage = 사소한 것까지 간섭하다.", "She micromanages everything.", "부정적 의미.", "Don't micromanage your team.", "팀을 지나치게 간섭하지 마."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:morale"], sentence: "After the job cuts, staff ___ was very low.",
          answers: ["morale"], traps: { moral: "moral은 도덕적인 / 교훈. 사기는 morale.", motivation: "staff morale이 고정 연어입니다." },
          feedback: fb("morale /məˈrɑːl/ = 사기.", "Staff morale was very low.", "moral /ˈmɒrəl/과 구별.", "boost morale", "사기를 높이다"),
        },
        {
          id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:understaffed"], prompt: "The hospital is ___, so nurses often work double shifts.",
          options: [
            { text: "understaffed", why: "정답. 인력이 부족한." },
            { text: "overstaffed", why: "인력이 남는다는 뜻입니다." },
            { text: "understated", why: "절제된이라는 뜻입니다." },
          ],
          answer: 0,
          feedback: fb("under- = 부족한.", "The hospital is understaffed.", "short-staffed도 같은 뜻.", "We're short-staffed today.", "오늘 일손이 부족해."),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:workload"], sentence: "I have too many workloads this month.",
          answers: ["I have too much work this month", "My workload is too heavy this month", "I have a heavy workload this month", "My workload is too high this month"],
          feedback: fb("workload는 보통 단수, heavy/high와.", "I have a heavy workload this month.", "too many workloads ✗.", "reduce the workload", "업무량을 줄이다"),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:burnout"], sentence: "Working seventy hours a week for months led to ___. She had to take six weeks off.",
          answers: ["burnout", "exhaustion"], traps: { "burn out": "동사구는 burn out, 명사는 burnout.", burning: "명사 burnout." },
          feedback: fb("명사 burnout / 동사 burn out.", "It led to burnout.", "suffer from burnout.", "He burned out.", "그는 번아웃이 왔다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:miscommunication"], ko: "그 지연은 두 팀 사이의 소통 오류 때문이었다.",
          words: ["The", "delay", "was", "caused", "by", "miscommunication", "between", "the", "two", "teams"], answers: ["The delay was caused by miscommunication between the two teams"],
          feedback: fb("miscommunication between A and B.", "The delay was caused by miscommunication between the two teams.", "mis- = 잘못.", "a simple misunderstanding", "단순한 오해"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:workload", "vocab:morale"], source: "업무량이 늘어나자 직원들의 사기가 떨어졌다.",
          answers: ["As the workload increased, staff morale fell", "As the workload increased, staff morale dropped", "When the workload increased, staff morale fell", "Staff morale fell as the workload increased", "As the workload grew, staff morale fell", "As the workload increased, employee morale fell", "As the workload increased, the staff's morale fell"],
          feedback: fb("workload increased / morale fell.", "As the workload increased, staff morale fell.", "as = ~함에 따라.", "Morale is high.", "사기가 높다."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Wh-clefts", titleKo: "What 분열문",
      objective: "What + 주어 + 동사 + is/was …(What I need is a break)로 새로운 정보를 문장 끝에 두어 강조하고, What happened was … / What you should do is … 같은 형태로 활용합니다.",
      grammarTopicId: "wh-clefts",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:wh-clefts"], prompt: "___ I need right now is a cup of coffee.",
          options: [
            { text: "What", why: "정답. What + 주어 + 동사 + is …" },
            { text: "That", why: "That절로는 이 구조를 만들 수 없습니다." },
            { text: "Which", why: "Wh-cleft는 what을 씁니다." },
          ],
          answer: 0,
          feedback: fb("What I need is …", "What I need right now is a cup of coffee.", "초점은 is 뒤.", "What I want is peace.", "내가 원하는 건 평화야."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:wh-clefts"], sentence: "What happened ___ that the server crashed during the update.",
          answers: ["was"], traps: { were: "What절은 단수 취급 → was.", is: "과거 사건 → was." },
          feedback: fb("What happened was (that) …", "What happened was that the server crashed.", "사건 설명의 도입.", "What happened was…", "무슨 일이 있었냐면…"),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:wh-clefts"], sentence: "What you should do is to call them immediately.",
          answers: ["What you should do is call them immediately", "What you should do is to call them immediately."],
          feedback: fb("What … do is + 원형 (to 생략이 일반적).", "What you should do is call them immediately.", "do 뒤 is + 원형.", "What I did was leave.", "내가 한 건 떠나는 거였어."),
        },
        {
          id: `${U}-l6-e4`, type: "transform", tags: ["grammar:wh-clefts"], instruction: "Rewrite as a wh-cleft beginning 'What …'.", source: "The lack of communication surprised me.",
          answers: ["What surprised me was the lack of communication", "What surprised me was the lack of communication."],
          feedback: fb("동사 + me → What + 동사 + me + was …", "What surprised me was the lack of communication.", "새 정보를 끝으로.", "What worries me is the cost.", "걱정되는 건 비용이야."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:wh-clefts"], prompt: "Which is a correct reversed wh-cleft?",
          options: [
            { text: "A long holiday is what I need.", why: "정답. 초점을 앞에 두는 역분열문." },
            { text: "A long holiday is that I need.", why: "what을 써야 합니다." },
            { text: "A long holiday what I need is.", why: "is가 what I need 앞에 와야 합니다: A long holiday is what I need." },
          ],
          answer: 0,
          feedback: fb("X is what … (역순).", "A long holiday is what I need.", "That's what I mean도 같은 구조.", "That's what I said.", "내 말이 그거야."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:wh-clefts"], ko: "우리가 해야 할 일은 일정을 다시 짜는 것이다.",
          words: ["What", "we", "need", "to", "do", "is", "rethink", "the", "schedule"], answers: ["What we need to do is rethink the schedule"],
          feedback: fb("What we need to do is + 원형.", "What we need to do is rethink the schedule.", "회의에서 제안할 때.", "What we should do is wait.", "우리가 해야 할 건 기다리는 거야."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:wh-clefts"], source: "내가 이해할 수 없는 건 왜 아무도 우리에게 말하지 않았는가이다.",
          answers: ["What I can't understand is why nobody told us", "What I don't understand is why nobody told us", "What I cannot understand is why nobody told us", "What I can't understand is why no one told us", "What I don't understand is why no one told us", "What I can't understand is why nobody told us anything"],
          feedback: fb("What I can't understand is why …", "What I can't understand is why nobody told us.", "간접의문문 어순.", "What I wonder is how.", "궁금한 건 방법이야."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an editorial", titleKo: "읽기: 사설",
      objective: "2022년 영국 주 4일 근무 시범 사업을 다룬 연습용 가상 사설을 읽고, 실제 결과와 필자의 주장, 분열문이 강조하는 핵심 논지를 구별합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: EDITORIAL, question: "What were employees asked to do during the trial?",
          options: [
            { text: "Work 80% of their hours for full pay while keeping productivity the same", why: "정답." },
            { text: "Work four longer days of ten hours each", why: "열 시간씩 나흘이 아니라 80% of their usual hours, 총 시간을 줄이고 급여는 그대로입니다." },
            { text: "Accept 80% of their pay", why: "급여는 100%였습니다." },
          ],
          answer: 0,
          feedback: fb("숫자와 조건 확인.", "work 80% of their usual hours for 100% of their pay, provided that they kept productivity at the same level", "provided that = 조건.", "full pay", "급여 전액"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: EDITORIAL, question: "How many companies said they would continue with the four-day week?",
          options: [
            { text: "56 of the 61", why: "정답." },
            { text: "18 of the 61", why: "18곳은 영구 도입한 회사 수입니다." },
            { text: "All 61", why: "61은 참가한 회사 전체의 수입니다. 계속하겠다고 한 곳은 그중 56곳입니다." },
          ],
          answer: 0,
          feedback: fb("비슷한 숫자 구별.", "56 of the 61 companies said they would continue … and 18 said the change was permanent", "continue vs permanent.", "a permanent change", "영구적인 변화"),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:it-clefts"], passage: EDITORIAL, question: "According to the writer, what made the difference?",
          options: [
            { text: "Redesigning how work was organised", why: "정답. It was this redesign … that …" },
            { text: "The extra day off itself", why: "필자는 이것이 아니라고 말합니다." },
            { text: "Higher salaries", why: "급여는 100% 그대로였습니다. It was this redesign이 차이를 만든 원인을 강조합니다." },
          ],
          answer: 0,
          feedback: fb("It-cleft가 핵심 주장을 강조.", "It was this redesign, not the extra day off, that seems to have made the difference.", "not X로 대조.", "It was teamwork that won.", "승리를 이끈 건 팀워크였다."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: EDITORIAL, question: "What limitation of the trial does the writer mention?",
          options: [
            { text: "The companies chose to take part, so the results may not apply to reluctant employers.", why: "정답." },
            { text: "The trial lasted ten years.", why: "10년이 아니라 여섯 달(six-month pilot)이었습니다. 한계는 스스로 참가한 회사만 있었다는 점입니다." },
            { text: "Productivity fell sharply.", why: "생산성이 떨어졌다는 말은 없습니다. 한계는 companies chose to take part에 있습니다." },
          ],
          answer: 0,
          feedback: fb("한계 인정 = 균형 잡힌 논증.", "a trial in which companies chose to take part may not tell us how reluctant employers would cope", "This is not to say … = 그렇다고 ~는 아니다.", "This is not to say it's easy.", "그렇다고 쉽다는 말은 아니다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:all-thing-reason-clefts"], passage: EDITORIAL, question: "'All we can say with confidence is that…' This sentence shows the writer is being ___.",
          options: [
            { text: "careful not to overstate the conclusion", why: "정답. All = 그것뿐." },
            { text: "extremely confident about every workplace", why: "오히려 범위를 제한합니다." },
            { text: "angry about the results", why: "감정 표현이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("All-cleft = 범위 제한.", "All we can say with confidence is that, for the firms involved, the model worked.", "only와 비슷한 제한.", "All I know is this.", "내가 아는 건 이것뿐이다."),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "grammar:wh-clefts"], passage: EDITORIAL, question: "What question does the writer think employers should ask?",
          options: [
            { text: "Which hours actually matter?", why: "정답." },
            { text: "How many hours?", why: "필자는 이 질문이 아니라고 말합니다." },
            { text: "Should we close on Fridays?", why: "금요일 휴무는 일부 기관에 어렵다는 말에서 나옵니다. not A but B에서 B가 권하는 질문입니다." },
          ],
          answer: 0,
          feedback: fb("not X but Y → Y가 핵심.", "What employers should be asking is not 'How many hours?' but 'Which hours actually matter?'", "Wh-cleft로 결론 강조.", "What matters is quality.", "중요한 건 질이다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: clearing up confusion", titleKo: "듣기: 오해 풀기",
      objective: "연습용 가상 대화에서 두 동료가 일정 혼선을 풀어 가는 과정을 듣고, 분열문이 어떤 정보를 바로잡는지 파악합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "choose", tags: ["listening", "grammar:it-clefts"],
          audio: "I think there's been a mix-up. It was Thursday that I suggested, not Tuesday.",
          options: ["The speaker suggested Thursday.", "The speaker suggested Tuesday.", "The speaker didn't suggest a day."], answers: ["The speaker suggested Thursday."],
          feedback: fb("It was X that …, not Y.", "It was Thursday that I suggested, not Tuesday.", "mix-up = 혼동.", "There's been a mix-up.", "착오가 있었네요."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "type", tags: ["listening", "grammar:wh-clefts"],
          audio: "What I wrote in the email was the twelfth, not the twentieth.",
          answers: ["What I wrote in the email was the twelfth, not the twentieth.", "What I wrote in the email was the twelfth, not the twentieth", "What I wrote in the email was the 12th, not the 20th", "What I wrote in the email was the twelfth not the twentieth"],
          feedback: fb("twelfth vs twentieth 구별.", "What I wrote in the email was the twelfth, not the twentieth.", "-th 발음 주의.", "the twelfth of May", "5월 12일"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:all-thing-reason-clefts"],
          audio: "The reason I didn't reply was that your message went to my spam folder.",
          options: ["The message was filtered as spam.", "The speaker ignored the message.", "The speaker was on holiday."], answers: ["The message was filtered as spam."],
          feedback: fb("The reason … was that …", "The reason I didn't reply was that your message went to my spam folder.", "because를 중복하지 않음.", "The reason is that…", "이유는 ~ 때문이다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "grammar:all-thing-reason-clefts"],
          audio: "All I'm asking is that you copy me in next time.",
          options: ["The speaker wants to be included in future emails.", "The speaker wants a new job.", "The speaker is very angry."], answers: ["The speaker wants to be included in future emails."],
          feedback: fb("All I'm asking is … = 부탁은 그것뿐.", "All I'm asking is that you copy me in next time.", "copy sb in = 참조에 넣다.", "Please copy me in.", "저도 참조에 넣어 주세요."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:all-thing-reason-clefts"],
          audio: "The thing is, we were both working from different versions of the document.",
          answers: ["The thing is, we were both working from different versions of the document.", "The thing is, we were both working from different versions of the document", "The thing is we were both working from different versions of the document"],
          feedback: fb("The thing is, … = 실은 ~야.", "The thing is, we were both working from different versions.", "문제의 핵심 소개.", "The thing is, I forgot.", "사실 내가 잊어버렸어."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:it-clefts"],
          target: "Colleague: Sorry, I thought you said the meeting was in Room 3.", promptKo: "It-cleft나 What-cleft로 실제 회의실을 바로잡으세요. (It was Room 5 that … / What I said was …)",
          requirements: [
            { pattern: "\\b(it was|it's|it is)\\b[^.]*\\b(that|who)\\b|\\bwhat i (said|meant|wrote)\\b", label: "분열문으로 정정" },
          ],
          feedback: fb("정중한 정정.", "No problem. What I said was Room 5, but I can see how it was confusing.", "상대의 체면 배려.", "Easy mistake to make.", "누구나 할 수 있는 실수예요."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a clarification email", titleKo: "쓰기: 해명 이메일",
      objective: "잘못 전달된 정보를 바로잡는 해명 이메일을 씁니다. 분열문(It was … that, What I meant was, The reason … was that)으로 정정 내용을 분명히 하고 정중한 어조를 유지합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:wh-clefts"], prompt: "Which sentence corrects a misunderstanding most politely?",
          options: [
            { text: "What I meant to say was that the deadline is flexible.", why: "정답. 자신의 표현을 탓해 정중하게." },
            { text: "You misunderstood me completely.", why: "상대를 탓해 공격적입니다." },
            { text: "Read my email again.", why: "명령문이라 상대가 잘못 읽었다고 탓하는 말로 들립니다. What I meant to say was로 내 쪽에서 바로잡으세요." },
          ],
          answer: 0,
          feedback: fb("What I meant to say was …", "What I meant to say was that the deadline is flexible.", "자기 책임으로 표현.", "I may not have been clear.", "제가 명확하지 않았던 것 같습니다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:all-thing-reason-clefts"], instruction: "Rewrite with 'The reason … was that …'.", source: "I changed the date because the venue was unavailable.",
          answers: ["The reason I changed the date was that the venue was unavailable", "The reason why I changed the date was that the venue was unavailable", "The reason I changed the date was because the venue was unavailable"],
          feedback: fb("The reason … was that …", "The reason I changed the date was that the venue was unavailable.", "격식에서는 was that 선호.", "The reason is simple.", "이유는 간단합니다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:it-clefts", "grammar:wh-clefts", "grammar:all-thing-reason-clefts"],
          prompt: "Write a clarification email (100–140 words) to your team correcting information from a previous email.",
          promptKo: "이전 이메일의 잘못된 정보를 바로잡는 해명 이메일을 팀원들에게 100~140단어로 쓰세요. It-cleft(It was … that) 1회, What-cleft(What I meant / What we need) 1회, The reason … was that 또는 All … is 1회 이상 쓰고, 사과와 맺음말을 넣으세요.",
          minWords: 100,
          requirements: [
            { pattern: "\\b(it was|it is|it's|it wasn't|it isn't)\\b[^.]*\\b(that|who)\\b", label: "It-cleft" },
            { pattern: "\\bwhat (i|we|you|they)\\b[^.]*\\b(is|was)\\b", label: "What-cleft" },
            { pattern: "\\b(the reason (i|we|why)|all (i|we|you))\\b", label: "reason / All cleft" },
            { pattern: "\\b(apologise|apologize|sorry|apologies)\\b", label: "사과" },
            { pattern: "\\b(best regards|kind regards|regards|best wishes|thanks|thank you)\\b", label: "맺음말" },
          ],
          sample: "Hi everyone,\nI'm writing to clarify a point from my email on Monday, which seems to have caused some confusion. I apologise for not being clearer.\nIt was the client presentation that I moved to Friday, not the team meeting. The team meeting will still take place on Wednesday at 10 a.m. in Room 4. The reason I moved the presentation was that the client asked for more time to review our proposal.\nWhat I meant by 'draft slides' was a rough outline, not a finished presentation, so please don't spend too long on the design at this stage. All we need by Wednesday is a list of the main points each of you would like to cover.\nIf anything is still unclear, just let me know.\nBest regards,\nHyejin",
          feedback: fb("사과 → It-cleft 정정 → 이유 → What-cleft 설명 → 요청.", "It was the client presentation that I moved to Friday, not the team meeting.", "핵심 정정을 앞쪽에.", "To clarify, …", "명확히 하자면, …"),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "All, the thing, the reason clefts", titleKo: "All·The thing 분열문",
      objective: "All I want is …, The thing is …, The reason (why) … is that …, The place where …, The person who … is … 같은 변형 분열문으로 초점과 범위를 조절합니다.",
      grammarTopicId: "all-thing-reason-clefts",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:all-thing-reason-clefts"], prompt: "___ I want is a quiet weekend. Nothing more.",
          options: [
            { text: "All", why: "정답. All = 원하는 것은 그것뿐." },
            { text: "Every", why: "Every 뒤에는 명사가 옵니다." },
            { text: "Everything", why: "Everything I want는 '원하는 모든 것'이라 뜻이 달라집니다." },
          ],
          answer: 0,
          feedback: fb("All + 주어 + 동사 + is = 단지 ~뿐.", "All I want is a quiet weekend.", "Nothing more로 확인.", "All you need is love.", "필요한 건 사랑뿐."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:all-thing-reason-clefts"], sentence: "The reason I called ___ that I need your advice.",
          answers: ["is", "was"], traps: { because: "The reason … is that (because 중복 지양).", are: "The reason은 단수." },
          feedback: fb("The reason … is/was that …", "The reason I called is that I need your advice.", "because 중복 피하기.", "The reason is that…", "그 이유는 ~ 때문이다."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:all-thing-reason-clefts"], sentence: "All what I need is some sleep.",
          answers: ["All I need is some sleep", "All that I need is some sleep", "What I need is some sleep"],
          feedback: fb("All (that) + 절. All what ✗.", "All I need is some sleep.", "All that은 가능.", "All that matters is…", "중요한 건 ~뿐이다."),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:all-thing-reason-clefts"], prompt: "Which phrase introduces a problem or explanation in conversation?",
          options: [
            { text: "The thing is, …", why: "정답. 실은, 문제는." },
            { text: "The things are, …", why: "고정 표현은 단수 The thing is." },
            { text: "A thing is, …", why: "정관사 the를 씁니다." },
          ],
          answer: 0,
          feedback: fb("The thing is = 실은 / 문제는.", "The thing is, I've already made plans.", "부드러운 거절·설명.", "The thing is, it's expensive.", "문제는 그게 비싸다는 거야."),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:all-thing-reason-clefts"], instruction: "Rewrite beginning 'The person who …'.", source: "Minho helped me most.",
          answers: ["The person who helped me most was Minho", "The person who helped me the most was Minho", "The person that helped me most was Minho"],
          feedback: fb("The person who … was X.", "The person who helped me most was Minho.", "사람 초점.", "The place where we met was Jeju.", "우리가 만난 곳은 제주였다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:all-thing-reason-clefts"], ko: "우리가 이 집을 고른 이유는 정원 때문이었다.",
          words: ["The", "reason", "we", "chose", "this", "house", "was", "the", "garden"], answers: ["The reason we chose this house was the garden"],
          feedback: fb("The reason + 절 + was + 명사.", "The reason we chose this house was the garden.", "명사로도 가능.", "The reason was money.", "이유는 돈이었다."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:all-thing-reason-clefts"], source: "내가 한 건 그에게 질문 하나 한 것뿐이었다.",
          answers: ["All I did was ask him a question", "All I did was ask him one question", "All I did was to ask him a question", "All that I did was ask him a question", "All I did was ask him a single question"],
          feedback: fb("All I did was + 원형.", "All I did was ask him a question.", "억울함을 표현.", "All I did was smile.", "나는 그냥 웃었을 뿐이야."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 2 exam", titleKo: "2단원 시험",
      objective: "C1 2단원의 초점 표현, 직장 문제 어휘, It-cleft, Wh-cleft, All·The thing·The reason 분열문, 분열문 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:it-clefts"], prompt: "It was the design team ___ came up with the idea.",
          options: [
            { text: "that", why: "정답. 집단에도 that/who 가능." },
            { text: "what", why: "It-cleft는 what을 쓰지 않습니다." },
            { text: "where", why: "강조하는 말이 장소가 아니라 the design team입니다. 분열문에는 that이나 who를 씁니다." },
          ],
          answer: 0,
          feedback: fb("It was X that …", "It was the design team that came up with the idea.", "come up with = 생각해 내다.", "Who came up with this?", "누가 이걸 생각해 냈어?"),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:wh-clefts"], sentence: "What surprised everyone ___ how quickly she recovered.",
          answers: ["was"], traps: { were: "What절은 단수 취급.", is: "과거 이야기 → was." },
          feedback: fb("What … was + 명사절.", "What surprised everyone was how quickly she recovered.", "how 간접의문.", "What matters is how.", "중요한 건 방법이다."),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["grammar:all-thing-reason-clefts"], sentence: "The reason why I left is because I was tired.",
          answers: ["The reason why I left is that I was tired", "The reason I left is that I was tired", "The reason why I left was that I was tired", "The reason I left was that I was tired"],
          feedback: fb("reason … because는 중복.", "The reason I left was that I was tired.", "격식에서는 that.", "The reason is that…", "이유는 ~이다."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:morale", "vocab:understaffed"], prompt: "'The department is badly ___, and ___ is at an all-time low.'",
          options: [
            { text: "understaffed / morale", why: "정답." },
            { text: "overstaffed / moral", why: "뜻과 철자가 맞지 않습니다." },
            { text: "micromanaged / workload", why: "workload is at an all-time low는 문맥에 맞지 않습니다." },
          ],
          answer: 0,
          feedback: fb("understaffed / morale.", "The department is badly understaffed, and morale is at an all-time low.", "at an all-time low = 사상 최저.", "an all-time high", "사상 최고"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["vocab:precisely"], sentence: "'So the problem is the timing, not the budget?' '___. You've understood perfectly.'",
          answers: ["Precisely", "Exactly"], traps: { Primarily: "대답으로 쓰는 말은 Precisely/Exactly.", Particularly: "특히라는 뜻입니다." },
          feedback: fb("Precisely = 바로 그거야.", "Precisely. You've understood perfectly.", "강한 동의.", "Exactly right.", "정확해."),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:wh-clefts"], instruction: "Rewrite as a wh-cleft beginning 'What …'.", source: "We need a clear plan.",
          answers: ["What we need is a clear plan", "What we need is a clear plan."],
          feedback: fb("What we need is …", "What we need is a clear plan.", "초점을 끝으로.", "What we lack is time.", "부족한 건 시간이다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:cleft-nuclear-stress"],
          audio: "It was the PRICE that put me off, not the location.",
          options: ["The price was the problem.", "The location was the problem.", "Nothing was a problem."], answers: ["The price was the problem."],
          feedback: fb("핵강세 = 초점.", "it was the PRICE that put me off | not the loCAtion", "put sb off = 마음을 돌리게 하다.", "The smell put me off.", "냄새 때문에 정이 떨어졌다."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: EDITORIAL, question: "When were the results of the trial published?",
          options: [
            { text: "February 2023", why: "정답." },
            { text: "2022", why: "시범 사업이 진행된 해입니다." },
            { text: "After ten years", why: "10년은 나오지 않습니다. When the results were published in February 2023을 보세요." },
          ],
          answer: 0,
          feedback: fb("날짜 정보 찾기.", "When the results were published in February 2023, …", "publish = 발표하다.", "The report was published.", "보고서가 발표되었다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:cleft-nuclear-stress", "speaking"],
          target: "What really matters is how we treat each other.",
          feedback: fb("MATters ↗ | TREAT ↘.", "what REALly MATters ↗ | is how we TREAT each OTHer ↘", "두 부분 리듬.", "What matters is trust.", "중요한 건 신뢰다."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:it-clefts"], source: "우리를 실망시킨 건 결과가 아니라 태도였다.",
          answers: ["It wasn't the result that disappointed us; it was the attitude", "It was the attitude, not the result, that disappointed us", "It was not the result that disappointed us but the attitude", "It wasn't the result that disappointed us, it was the attitude", "It was the attitude that disappointed us, not the result", "What disappointed us was the attitude, not the result"],
          feedback: fb("It wasn't X that …; it was Y.", "It wasn't the result that disappointed us; it was the attitude.", "대조 분열문.", "It wasn't me; it was him.", "내가 아니라 그였어."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "it-clefts",
      level: "C1",
      title: "It-clefts",
      titleKo: "It 분열문 (It is/was … that/who …)",
      concept:
        "분열문(cleft sentence)은 하나의 문장을 두 부분으로 나누어 특정 정보에 초점을 맞추는 구조입니다. It-cleft는 'It is/was + 초점 + that/who + 나머지'의 형태로, 주어, 목적어, 시간, 장소, 이유 등 거의 모든 요소를 강조할 수 있습니다. 특히 상대의 오해를 바로잡거나 두 가지를 대조할 때 효과적입니다.",
      structure: {
        formulas: [
          "It is/was + 명사(사람) + who/that + 동사 …",
          "It is/was + 명사(사물) + that + …",
          "It is/was + 시간·장소·전치사구 + that + …",
          "It is/was + not X + that … ; it is/was Y",
          "It was only when … that … / It was because … that …",
        ],
        parts: [
          { label: "It is / It was", ko: "형식상의 틀, 시제는 문맥에 맞춤" },
          { label: "초점", ko: "새롭거나 대조되는 정보, 강세를 받음" },
          { label: "that / who", ko: "사람은 who/that, 그 외는 that" },
          { label: "나머지 절", ko: "이미 알려진 정보" },
        ],
        wordOrder: "초점 요소를 It is/was와 that 사이에 넣고, 나머지는 원래 어순 그대로 둡니다. 'Jin met Sora in Paris in 2019.' → 'It was Jin who met Sora …', 'It was Sora that Jin met …', 'It was in Paris that Jin met Sora.', 'It was in 2019 that Jin met Sora.' 시간 초점에는 when 대신 that을 쓰는 것이 표준입니다.",
      },
      explanation: [
        {
          heading: "기능: 초점과 대조",
          body:
            "영어는 보통 문장 끝에 새로운 정보를 두지만, It-cleft를 쓰면 원하는 정보를 문장의 중심으로 끌어올릴 수 있습니다. 예를 들어 누군가 'Tom broke the window, didn't he?'라고 할 때 'No, it was Sam who broke it.'이라고 하면 '깬 사람은 톰이 아니라 샘'이라는 점이 분명해집니다. 이처럼 It-cleft는 상대가 잘못 알고 있는 정보를 바로잡거나, 'It's not the money that worries me; it's the time.'처럼 두 가지를 대조할 때 가장 많이 쓰입니다. 또 'It was only in 2019 that …'처럼 only와 결합하면 '~에 이르러서야 비로소'라는 뜻을 만들 수 있습니다. 말할 때는 초점 단어에 가장 강한 강세를 두어야 효과가 살아납니다.",
        },
        {
          heading: "형태상의 주의점",
          body:
            "첫째, that/who 뒤의 동사는 초점이 된 명사와 수를 일치시킵니다: 'It is the managers who are responsible.'(○), 'who is responsible'(✗). 둘째, 사람에는 who나 that을, 사물과 부사구에는 that을 씁니다. which도 가능하지만 that이 훨씬 일반적입니다. 셋째, 초점이 대명사 주어일 때는 격식에 따라 'It was I who …'(매우 격식)와 'It was me who …'(일반적)가 모두 쓰입니다. 넷째, 시제는 보통 문맥과 맞춥니다. 과거 사건이면 'It was', 현재 상황이면 'It is'를 씁니다. 다섯째, 부정형은 'It wasn't X that …, it was Y'처럼 대조를 완성하면 자연스럽습니다. 문장이 길어질 때는 대조 부분을 쉼표로 덧붙일 수도 있습니다: 'It was the noise, not the heat, that kept me awake.'",
        },
        {
          heading: "Wh-cleft와 언제 다르게 쓰나",
          body:
            "It-cleft는 초점이 문장 앞부분에 오기 때문에, 대조나 정정처럼 '바로 이것!'이라고 짚을 때 적합합니다. 반면 다음 단원에서 배울 Wh-cleft(What I need is …)는 앞부분에서 기대감을 만든 뒤 새로운 정보를 끝에 두어, 설명이나 제안을 소개할 때 적합합니다. 'It was the lack of planning that caused the delay.'는 원인을 콕 집어 말하는 느낌이고, 'What caused the delay was the lack of planning.'은 설명을 차근차근 전개하는 느낌입니다. 또 It-cleft는 부사구(시간, 장소, 이유)를 강조할 수 있지만, Wh-cleft는 이것이 어렵습니다: 'It was in 1990 that …'(○). 글쓰기에서는 한 단락에 분열문을 너무 많이 쓰면 과장되게 보이므로, 핵심 주장에만 사용하는 것이 좋습니다.",
        },
      ],
      examples: [
        { en: "It was Sam who broke the window, not Tom.", ko: "창문을 깬 건 톰이 아니라 샘이었다.", note: "사람 초점 + 대조" },
        { en: "It's the noise that bothers me, not the size of the room.", ko: "날 괴롭히는 건 방 크기가 아니라 소음이야.", note: "사물 초점" },
        { en: "It was in Busan that they first met.", ko: "그들이 처음 만난 곳은 부산이었다.", note: "장소 초점" },
        { en: "It was only in 2019 that the company made a profit.", ko: "그 회사는 2019년이 되어서야 수익을 냈다.", note: "only + 시간" },
        { en: "It isn't the cost that worries me; it's the time.", ko: "걱정되는 건 비용이 아니라 시간이다.", note: "부정 대조" },
        { en: "It was because of the rain that the match was cancelled.", ko: "경기가 취소된 건 비 때문이었다.", note: "이유 초점" },
      ],
      mistakes: [
        { wrong: "It was in 2019 when the company was founded.", right: "It was in 2019 that the company was founded.", why: "It-cleft에서는 시간 초점도 that이 표준." },
        { wrong: "It is the managers who is responsible.", right: "It is the managers who are responsible.", why: "who 뒤 동사는 초점 명사와 수 일치." },
        { wrong: "It was the noise what kept me awake.", right: "It was the noise that kept me awake.", why: "It-cleft에는 what을 쓰지 않습니다." },
      ],
      comparison: {
        title: "일반 문장 vs It-cleft",
        headers: ["일반 문장", "It-cleft (초점)"],
        rows: [
          { a: "Sam broke the window.", b: "It was SAM who broke the window." },
          { a: "They met in Busan.", b: "It was in BUSAN that they met." },
          { a: "The time worries me.", b: "It's the TIME that worries me (not the cost)." },
        ],
        summary: "It is/was + 초점 + that/who + 나머지. 정정·대조에 효과적이며 초점어에 강세.",
      },
    },
    {
      id: "wh-clefts",
      level: "C1",
      title: "Wh-clefts",
      titleKo: "What 분열문 (What I need is …)",
      concept:
        "Wh-cleft는 'What + 주어 + 동사 + is/was + 초점'의 형태로, 앞부분(What I need)에서 듣는 사람의 기대를 만든 뒤 문장 끝에 새로운 핵심 정보(a long holiday)를 두는 구조입니다. 설명을 시작하거나 제안하거나 감정을 강조할 때 자주 쓰이며, 대화와 발표에서 매우 흔합니다.",
      structure: {
        formulas: [
          "What + 주어 + 동사 + is/was + 명사구",
          "What + 주어 + 동사 + is/was + (that) 절",
          "What + 주어 + do/did + is/was + (to) 동사원형",
          "What happened was (that) + 절",
          "명사구 + is/was + what + 주어 + 동사 (역분열문)",
        ],
        parts: [
          { label: "What절", ko: "알려진 정보·기대 만들기, 단수 취급" },
          { label: "is / was", ko: "What절과 초점을 연결" },
          { label: "초점", ko: "새 정보, 문장 끝, 핵강세" },
          { label: "do 형태", ko: "동작을 초점으로: What I did was call her." },
        ],
        wordOrder: "What절은 간접의문문처럼 '주어 + 동사' 어순입니다: 'What I want is …'(○), 'What do I want is …'(✗). 동작을 초점으로 삼을 때는 'What we should do is call them.'처럼 is 뒤에 동사원형(구어) 또는 to부정사(격식)를 둡니다. 역분열문 'That's what I mean.'처럼 초점을 앞에 둘 수도 있습니다.",
      },
      explanation: [
        {
          heading: "정보의 흐름: 기대 → 핵심",
          body:
            "Wh-cleft의 가장 큰 장점은 듣는 사람이 핵심 정보를 기다리게 만든다는 것입니다. 'I need a long holiday.'보다 'What I need is a long holiday.'가 더 강하게 들리는 이유는, What I need에서 잠깐 긴장이 생기고 그 뒤에 답이 나오기 때문입니다. 그래서 발표에서 'What I'd like to talk about today is …', 문제를 설명할 때 'What happened was that …', 조언할 때 'What you should do is …'처럼 다양하게 활용됩니다. 특히 'What I mean is …', 'What I meant was …'는 자신의 말을 명확히 하거나 오해를 바로잡을 때 아주 유용합니다. 말할 때는 What절 끝에서 목소리를 살짝 올리고 짧게 쉰 다음, 초점에서 강하게 내립니다.",
        },
        {
          heading: "형태: 단수 취급과 do 구문",
          body:
            "What절 전체는 단수로 취급하므로 연결 동사는 is나 was를 씁니다. 초점이 복수 명사여도 보통 is를 유지합니다: 'What we need is more volunteers.'(구어에서는 are도 들리지만 is가 안전합니다). 동작 자체를 강조하려면 do를 씁니다: 'What I did was (to) call the police.', 'What you need to do is focus.' 이때 is 뒤에는 to 없는 원형이 구어에서 더 자연스럽고, to부정사는 격식 있는 글에서 씁니다. 시제는 What절의 동사와 연결 동사를 맞추는 것이 일반적입니다: 'What I wanted was …', 'What I want is …'. 또 What 대신 'The thing (that) I need is …', 'The place where …'처럼 다른 명사를 쓰는 변형도 다음 단원에서 배웁니다.",
        },
        {
          heading: "It-cleft와 비교, 흔한 실수",
          body:
            "It-cleft는 초점이 앞에 있어 '바로 그것'을 짚는 데 강하고, Wh-cleft는 초점이 뒤에 있어 설명과 소개에 강합니다. 'It's time that we need.'는 어색하지만 'What we need is time.'은 자연스럽습니다. 반대로 'What was in 1990 that …'처럼 시간이나 장소 부사구를 Wh-cleft로 강조하는 것은 어렵습니다. 한국어 화자가 자주 하는 실수는 What절에 의문문 어순을 쓰는 것('What do I need is …')과 What 대신 That이나 Which를 쓰는 것('That I need is …')입니다. 또 'What I want is that you will come.'처럼 that절에 will을 넣기보다 'What I want is for you to come.'이나 'All I want is for you to be happy.'처럼 for + 목적어 + to부정사를 쓰는 것이 자연스럽습니다.",
        },
      ],
      examples: [
        { en: "What I need is a long holiday.", ko: "내가 필요한 건 긴 휴가야.", note: "기본형" },
        { en: "What happened was that the server crashed.", ko: "무슨 일이 있었냐면, 서버가 다운됐어요.", note: "사건 설명" },
        { en: "What you should do is talk to your manager.", ko: "네가 해야 할 일은 매니저와 이야기하는 거야.", note: "조언 + 원형" },
        { en: "What surprised me was how calm she stayed.", ko: "놀라웠던 건 그녀가 얼마나 침착했는가였다.", note: "명사절 초점" },
        { en: "What I meant was that we need more time.", ko: "내 말은 시간이 더 필요하다는 거였어.", note: "오해 정정" },
        { en: "A good night's sleep is what you need.", ko: "네게 필요한 건 숙면이야.", note: "역분열문" },
      ],
      mistakes: [
        { wrong: "What do I need is a break.", right: "What I need is a break.", why: "What절은 평서문 어순." },
        { wrong: "That I need is a break.", right: "What I need is a break.", why: "Wh-cleft는 what으로 시작." },
        { wrong: "What I want is that you will come.", right: "What I want is for you to come.", why: "want 뒤 that절보다 for + 목적어 + to부정사." },
      ],
      comparison: {
        title: "It-cleft vs Wh-cleft",
        headers: ["It-cleft", "Wh-cleft"],
        rows: [
          { a: "It was the planning that failed.", b: "What failed was the planning." },
          { a: "초점이 앞 (정정·대조)", b: "초점이 뒤 (설명·소개)" },
          { a: "시간·장소 강조 가능", b: "동작 강조 가능 (What I did was …)" },
        ],
        summary: "What + 주어 + 동사 + is/was + 초점. 앞에서 기대를 만들고 끝에서 새 정보를 전달.",
      },
    },
    {
      id: "all-thing-reason-clefts",
      level: "C1",
      title: "All, the thing, the reason clefts",
      titleKo: "All·The thing·The reason 분열문",
      concept:
        "Wh-cleft의 What 자리에 다른 말을 넣으면 의미가 더 구체적으로 바뀝니다. All I want is …는 '내가 원하는 건 그것뿐'이라는 제한, The thing is …는 '실은, 문제는'이라는 설명의 도입, The reason (why) … is that …는 이유의 강조, The person who / The place where / The day when …은 사람·장소·시간의 초점을 나타냅니다.",
      structure: {
        formulas: [
          "All (that) + 주어 + 동사 + is/was + 초점 → ~뿐이다",
          "The thing is, + 절 → 실은 / 문제는",
          "The reason (why) + 절 + is/was + that 절",
          "The person who / The place where / The time when + 절 + is/was + 초점",
          "The only thing + 절 + is …",
        ],
        parts: [
          { label: "All", ko: "제한, '단지 그것뿐'" },
          { label: "The thing is", ko: "구어의 설명·변명 도입" },
          { label: "The reason … is that", ko: "이유 강조 (because 중복 지양)" },
          { label: "The person / place / day", ko: "사람·장소·시간 초점" },
        ],
        wordOrder: "All 뒤에는 what을 쓰지 않습니다: 'All I need'(○), 'All what I need'(✗). 동작이 초점이면 All I did was + 원형. The reason 구문은 is that이 격식 있고 정확한 형태이며, is because는 구어에서 흔하지만 글에서는 피하는 것이 좋습니다. The thing is 뒤에는 쉼표를 두는 경우가 많습니다.",
      },
      explanation: [
        {
          heading: "All: '그것뿐'이라는 제한",
          body:
            "All I want is a quiet weekend.은 What I want is a quiet weekend.와 비슷하지만, '다른 건 필요 없고 오직 그것만'이라는 제한의 뉘앙스가 더해집니다. 그래서 억울함이나 겸손을 표현할 때 자주 씁니다: 'All I did was ask a question!'(나는 질문 하나 했을 뿐이야!), 'All I'm asking is that you copy me in.'(제가 부탁드리는 건 참조에 넣어 달라는 것뿐입니다). 논증에서도 결론의 범위를 신중하게 제한할 때 씁니다: 'All we can say with confidence is that …' 주의할 점은 All 다음에 what을 쓰지 않는다는 것과, All이 '모든 것'이 아니라 '유일한 것'이라는 뜻이라는 점입니다. '모든 것'을 말하려면 Everything I own을 씁니다.",
        },
        {
          heading: "The thing is와 The reason … is that",
          body:
            "The thing is, …는 구어에서 매우 자주 쓰이는 표현으로, 문제를 소개하거나 부드럽게 거절하거나 사정을 설명할 때 씁니다: 'I'd love to come. The thing is, I've already made plans.' 상대에게 '사실은 말이야'라는 신호를 주어 다음 말을 부드럽게 받아들이게 합니다. The reason (why) … is that …는 이유에 초점을 둡니다: 'The reason I'm late is that the train was cancelled.' 구어에서는 'The reason is because …'도 흔히 들리지만, reason과 because가 의미상 중복되므로 시험과 격식 있는 글에서는 that을 쓰세요. 이유가 명사라면 'The reason was the weather.'처럼 바로 명사를 써도 됩니다.",
        },
        {
          heading: "The person / place / day 분열문",
          body:
            "What은 사물에만 쓰이므로, 사람, 장소, 시간을 초점으로 삼고 싶다면 The person who, The place where, The day when 같은 명사구를 씁니다: 'The person who helped me most was my aunt.', 'The place where we got engaged was a small café in Jeonju.', 'The day when everything changed was 3 March.' 이 구조는 이야기나 발표에서 중요한 인물이나 순간을 소개할 때 극적인 효과를 줍니다. 또 The only thing (that) … is …, The last thing I want is … 같은 표현도 같은 원리입니다: 'The last thing I want is to upset you.'(너를 속상하게 하는 건 내가 가장 원하지 않는 일이야.) 이런 변형을 익히면 같은 내용을 훨씬 다양하고 섬세하게 표현할 수 있습니다.",
        },
      ],
      examples: [
        { en: "All I want is a quiet weekend.", ko: "내가 원하는 건 조용한 주말뿐이야.", note: "All = 제한" },
        { en: "All I did was ask a question!", ko: "나는 질문 하나 했을 뿐이라고!", note: "All I did was + 원형" },
        { en: "The thing is, I've already made plans.", ko: "실은 내가 이미 약속이 있어.", note: "부드러운 거절" },
        { en: "The reason I'm late is that the train was cancelled.", ko: "늦은 이유는 기차가 취소됐기 때문이에요.", note: "이유 초점" },
        { en: "The person who taught me most was my grandmother.", ko: "나에게 가장 많은 것을 가르쳐 준 사람은 할머니였다.", note: "사람 초점" },
        { en: "The last thing I want is to upset you.", ko: "너를 속상하게 하는 건 내가 가장 원하지 않는 일이야.", note: "The last thing" },
      ],
      mistakes: [
        { wrong: "All what I need is sleep.", right: "All I need is sleep.", why: "All 뒤에 what을 쓰지 않습니다." },
        { wrong: "The reason why I left is because I was tired.", right: "The reason I left is that I was tired.", why: "reason과 because 중복 → that." },
        { wrong: "The things is, I'm busy.", right: "The thing is, I'm busy.", why: "고정 표현 The thing is." },
      ],
      comparison: {
        title: "What vs All vs The thing",
        headers: ["형태", "뉘앙스"],
        rows: [
          { a: "What I need is rest.", b: "필요한 것 소개 (중립)" },
          { a: "All I need is rest.", b: "그것뿐 (제한·억울함·겸손)" },
          { a: "The thing is, I need rest.", b: "실은 (사정 설명·거절)" },
          { a: "The reason I'm tired is that …", b: "이유 강조" },
        ],
        summary: "All = 제한, The thing is = 설명 도입, The reason … is that = 이유 초점, The person/place = 사람·장소 초점.",
      },
    },
  ],
  pron: [
    {
      id: "cleft-nuclear-stress",
      level: "C1",
      title: "Nuclear stress in cleft sentences",
      titleKo: "분열문의 핵강세",
      sounds: [
        { symbol: "핵강세", label: "문장에서 가장 강하고 음높이 변화가 큰 강세" },
        { symbol: "↗ |", label: "Wh-cleft 앞부분 끝의 상승과 쉼" },
        { symbol: "↘", label: "초점에서의 큰 하강" },
        { symbol: "/ðət/", label: "분열문의 that은 약형" },
      ],
      mouth:
        "초점이 되는 단어의 강세 음절에서는 입을 크게 벌리고 모음을 길게 늘입니다. 반면 It was, that, who, is는 입을 거의 움직이지 않고 /ɪt wəz/, /ðət/, /hu/, /ɪz/처럼 약하고 빠르게 말합니다. 대조가 있을 때는 두 대조어 모두에서 입을 크게 벌립니다.",
      voicing:
        "핵강세가 오는 단어는 소리가 가장 크고 길며, 음높이가 크게 떨어집니다. 그 뒤에 오는 that/who절은 이미 알려진 정보이므로 낮고 평평하게, 거의 속삭이듯 말해도 됩니다. 이 대비가 있어야 초점이 분명하게 들립니다.",
      koreanDifficulty:
        "한국어는 강조를 조사(~는, ~가)나 어순으로 표현하는 경우가 많아, 영어 분열문을 말할 때 모든 단어를 비슷한 세기로 말하기 쉽습니다. 특히 that절의 동사(broke, matters)에 강세를 두면 초점이 흐려집니다. 또 Wh-cleft에서 What I need 뒤에 쉼 없이 바로 이어 말하면 구조의 효과가 사라집니다.",
      stress:
        "It-cleft: 초점어에 핵강세(It was SAM who …). 대조가 있으면 두 대조어 모두에 강세(It's not the MONey, it's the TIME). Wh-cleft: What절의 동사에 2차 강세, 초점 명사에 핵강세(What I NEED ↗ | is a HOLiday ↘). All-cleft: All에도 강세를 두면 제한의 뜻이 강해집니다(ALL I want is …).",
      linking:
        "It_was → [이트워즈 → 잇워즈], what_I → [와라이] (미국식 t 플랩), all_I → [얼라이], is_a → [이저], that_I → [대라이]처럼 기능어를 연결해 약하게 말합니다.",
      intonation:
        "It-cleft는 초점에서 크게 내리고 나머지는 낮게 유지합니다(It was SAM ↘ who broke it). Wh-cleft는 앞부분 끝을 올리고(What I need ↗) 초점에서 내립니다(is a HOLiday ↘). 대조 꼬리(not Tom)는 낮게 내리거나 하강-상승으로 덧붙입니다.",
      examples: [
        { word: "It was Sam who did it.", ipa: "/ɪt wəz ˈsæm hu ˈdɪd ɪt/", ko: "그건 샘이 했어." },
        { word: "It's the time that matters.", ipa: "/ɪts ðə ˈtaɪm ðət ˈmætəz/", ko: "중요한 건 시간이야." },
        { word: "What I need is a holiday.", ipa: "/ˌwɒt aɪ ˈniːd ɪz ə ˈhɒlədeɪ/", ko: "내가 필요한 건 휴가야." },
        { word: "What happened was …", ipa: "/ˌwɒt ˈhæpənd wəz/", ko: "무슨 일이 있었냐면 …" },
        { word: "All I want is peace.", ipa: "/ˈɔːl aɪ ˈwɒnt ɪz ˈpiːs/", ko: "원하는 건 평화뿐이야." },
        { word: "The thing is, …", ipa: "/ðə ˈθɪŋ ɪz/", ko: "실은 …" },
        { word: "The reason is that …", ipa: "/ðə ˈriːzn ɪz ðət/", ko: "이유는 ~이다" },
        { word: "It wasn't me.", ipa: "/ɪt ˈwɒznt ˈmiː/", ko: "나 아니었어." },
        { word: "That's what I meant.", ipa: "/ˈðæts ˌwɒt aɪ ˈment/", ko: "내 말이 그거야." },
        { word: "morale", ipa: "/məˈrɑːl/", ko: "사기" },
        { word: "miscommunication", ipa: "/ˌmɪskəˌmjuːnɪˈkeɪʃn/", ko: "소통 오류" },
      ],
    },
  ],
  vocab: [
    {
      id: "particularly", word: "particularly", ko: "특히", ipa: "/pəˈtɪkjələli/", pos: "adverb", level: "C1",
      examples: [
        { en: "I enjoyed the trip, particularly the food.", ko: "여행이 즐거웠는데, 특히 음식이 좋았다." },
        { en: "The exam wasn't particularly difficult.", ko: "시험이 특별히 어렵지는 않았다." },
      ],
      synonyms: ["especially", "in particular"], antonyms: ["generally"], collocations: ["particularly important", "not particularly", "particularly in"],
      mistake: "not particularly = 별로 ~하지 않은 (완곡한 부정).",
      usage: "여러 가지 중 하나에 초점을 맞출 때.",
    },
    {
      id: "notably", word: "notably", ko: "특히, 두드러지게", ipa: "/ˈnəʊtəbli/", pos: "adverb", level: "C1",
      examples: [
        { en: "Several cities, notably Seoul and Tokyo, have very high housing costs.", ko: "몇몇 도시, 특히 서울과 도쿄는 주거비가 매우 높다." },
        { en: "The report was notably silent on the issue of cost.", ko: "그 보고서는 비용 문제에 대해 눈에 띄게 침묵했다." },
      ],
      synonyms: ["in particular", "especially", "markedly"], antonyms: [], collocations: ["most notably", "notably absent", "notably different"],
      mistake: "예시 도입 시 쉼표 사이에 넣는 경우가 많음.",
      usage: "대표적인 예를 들거나 눈에 띄는 점을 지적할 때.", register: "격식",
    },
    {
      id: "precisely", word: "precisely", ko: "정확히; (대답) 바로 그거야", ipa: "/prɪˈsaɪsli/", pos: "adverb", level: "C1",
      examples: [
        { en: "The train left at precisely 9:15.", ko: "기차는 정확히 9시 15분에 출발했다." },
        { en: "'So the timing is the problem?' 'Precisely.'", ko: "'그러니까 타이밍이 문제라는 거지?' '바로 그거야.'" },
      ],
      synonyms: ["exactly", "accurately"], antonyms: ["roughly", "approximately"], collocations: ["precisely because", "at precisely", "precisely what"],
      mistake: "'precisely because'는 '바로 ~때문에'라는 강조.",
      usage: "정확성 강조, 또는 강한 동의 응답.",
    },
    {
      id: "above-all", word: "above all", ko: "무엇보다도", ipa: "/əˌbʌv ˈɔːl/", pos: "phrase", level: "C1",
      examples: [
        { en: "Above all, stay calm.", ko: "무엇보다도 침착하세요." },
        { en: "We want a home that is safe, affordable and, above all, quiet.", ko: "우리는 안전하고 저렴하며, 무엇보다 조용한 집을 원한다." },
      ],
      synonyms: ["most importantly", "first and foremost"], antonyms: [], collocations: ["and above all", "above all else"],
      mistake: "after all(결국, 어쨌든)과 혼동 주의.",
      usage: "가장 중요한 것을 강조할 때. 목록의 마지막에 자주.",
    },
    {
      id: "specifically", word: "specifically", ko: "특별히, 구체적으로", ipa: "/spəˈsɪfɪkli/", pos: "adverb", level: "C1",
      examples: [
        { en: "The course is designed specifically for beginners.", ko: "그 과정은 특별히 초보자를 위해 설계되었다." },
        { en: "More specifically, the problem is the delivery date.", ko: "더 구체적으로 말하면 문제는 배송일이다." },
      ],
      synonyms: ["particularly", "explicitly"], antonyms: ["generally", "vaguely"], collocations: ["more specifically", "specifically designed", "specifically ask"],
      mistake: "형용사 specific과 구별.",
      usage: "범위를 좁히거나 분명히 할 때.",
    },
    {
      id: "primarily", word: "primarily", ko: "주로", ipa: "/praɪˈmerəli/", pos: "adverb", level: "C1",
      examples: [
        { en: "The museum is primarily aimed at children.", ko: "그 박물관은 주로 어린이를 대상으로 한다." },
        { en: "The delay was primarily due to bad weather.", ko: "지연은 주로 악천후 때문이었다." },
      ],
      synonyms: ["mainly", "chiefly", "mostly"], antonyms: ["secondarily"], collocations: ["primarily responsible", "primarily due to", "primarily concerned with"],
      mistake: "영국 /ˈpraɪmərəli/, 미국 /praɪˈmerəli/.",
      usage: "mainly의 격식 있는 표현.", register: "격식",
    },
    {
      id: "workload", word: "workload", ko: "업무량", ipa: "/ˈwɜːkləʊd/", pos: "noun", level: "C1",
      examples: [
        { en: "Teachers complain about their heavy workload.", ko: "교사들은 과중한 업무량에 대해 불평한다." },
        { en: "We hired two people to reduce the workload.", ko: "우리는 업무량을 줄이기 위해 두 명을 채용했다." },
      ],
      synonyms: ["amount of work"], antonyms: [], collocations: ["a heavy workload", "manage your workload", "reduce the workload"],
      mistake: "보통 단수. many workloads ✗.",
      usage: "한 사람이나 조직이 처리해야 하는 일의 양.",
    },
    {
      id: "micromanage", word: "micromanage", ko: "사소한 것까지 간섭하다", ipa: "/ˈmaɪkrəʊmænɪdʒ/", pos: "verb", level: "C1",
      examples: [
        { en: "Good leaders trust their teams and don't micromanage.", ko: "좋은 리더는 팀을 신뢰하고 지나치게 간섭하지 않는다." },
        { en: "I feel micromanaged when my boss checks every email.", ko: "상사가 모든 이메일을 확인하면 지나치게 감시받는 느낌이 든다." },
      ],
      synonyms: ["over-supervise"], antonyms: ["delegate", "empower"], collocations: ["feel micromanaged", "a micromanaging boss"],
      mistake: "명사 micromanagement, 사람 micromanager.",
      usage: "부하 직원의 일을 지나치게 세세하게 통제하는 것. 부정적.",
    },
    {
      id: "burnout", word: "burnout", ko: "번아웃, 극도의 피로", ipa: "/ˈbɜːnaʊt/", pos: "noun", level: "C1",
      examples: [
        { en: "Long hours and constant pressure can lead to burnout.", ko: "장시간 근무와 끊임없는 압박은 번아웃으로 이어질 수 있다." },
        { en: "She took a break to recover from burnout.", ko: "그녀는 번아웃에서 회복하기 위해 휴식을 가졌다." },
      ],
      synonyms: ["exhaustion"], antonyms: [], collocations: ["suffer from burnout", "prevent burnout", "risk of burnout"],
      mistake: "명사 burnout, 동사구 burn out.",
      usage: "과로와 스트레스로 인한 신체적·정신적 탈진.",
    },
    {
      id: "morale", word: "morale", ko: "사기", ipa: "/məˈrɑːl/", pos: "noun", level: "C1",
      examples: [
        { en: "Morale improved after the team got a pay rise.", ko: "급여 인상 후 팀의 사기가 올라갔다." },
        { en: "Low morale can affect productivity.", ko: "낮은 사기는 생산성에 영향을 줄 수 있다." },
      ],
      synonyms: ["team spirit", "confidence"], antonyms: [], collocations: ["boost morale", "low morale", "staff morale", "morale is high"],
      mistake: "moral /ˈmɒrəl/(도덕적인, 교훈)과 철자·발음 구별.",
      usage: "집단의 자신감과 의욕.",
    },
    {
      id: "understaffed", word: "understaffed", ko: "인력이 부족한", ipa: "/ˌʌndəˈstɑːft/", pos: "adjective", level: "C1",
      examples: [
        { en: "The clinic is badly understaffed.", ko: "그 병원은 인력이 심각하게 부족하다." },
        { en: "Being understaffed means everyone has to work longer.", ko: "인력이 부족하다는 건 모두가 더 오래 일해야 한다는 뜻이다." },
      ],
      synonyms: ["short-staffed", "short-handed"], antonyms: ["overstaffed"], collocations: ["badly understaffed", "chronically understaffed"],
      mistake: "understated(절제된)와 혼동 주의.",
      usage: "필요한 직원 수보다 적은 상태.",
    },
    {
      id: "miscommunication", word: "miscommunication", ko: "소통 오류, 의사소통 착오", ipa: "/ˌmɪskəˌmjuːnɪˈkeɪʃn/", pos: "noun", level: "C1",
      examples: [
        { en: "The mistake was the result of miscommunication between departments.", ko: "그 실수는 부서 간 소통 오류의 결과였다." },
        { en: "Let's write everything down to avoid miscommunication.", ko: "소통 오류를 피하기 위해 모든 것을 적어 둡시다." },
      ],
      synonyms: ["misunderstanding", "mix-up"], antonyms: ["clear communication"], collocations: ["avoid miscommunication", "a case of miscommunication", "miscommunication between"],
      mistake: "가산(a miscommunication)·불가산 모두 가능.",
      usage: "정보가 잘못 전달되거나 이해되는 것.",
    },
  ],
};
