import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u9";

const DOORS =
  "Sliding doors: the moments that change everything\nThe phrase 'a sliding doors moment' comes from the 1998 film Sliding Doors, in which a young woman's life splits into two different stories depending on whether or not she catches a train on the London Underground. In one story she gets on the train; in the other, the doors close in front of her. Today, people use the phrase to describe any small moment that changes the direction of a life.\nMost of us can think of our own sliding doors moments. If I hadn't missed the bus that morning, I wouldn't have met my best friend. If my parents hadn't moved to a new city, I might be doing a completely different job now. Had I chosen a different university, would I be the same person today?\nPsychologists call this kind of 'what if' thinking counterfactual thinking. It can be useful: imagining how things could have gone better helps us learn from mistakes. However, it can also make us unhappy, especially if we spend too much time regretting choices that we cannot change.\nThe healthiest approach, many experts suggest, is to think about the past as long as it helps us make better decisions in the future. Even if we could go back and change one moment, there is no guarantee that the other path would have been better. Perhaps the most useful question is not 'What if?' but 'What now?'";

const IFHAD = "\\bif (i|we|you|he|she|they|my \\w+) (had|hadn't|'d|’d) (not |never )?\\w+|\\bhad (i|we|you|he|she|they) (not )?\\w+";
const NOWRES = "\\b(now|today|still|these days|at the moment)\\b";

export const b2Unit9: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Life choices", titleKo: "인생의 선택 어휘",
    objective: "인생의 큰 결정을 말할 때 쓰는 표현(take the plunge, play it safe, commitment, sacrifice, gap year, follow your heart)을 익힙니다.",
    vocabIds: ["take-the-plunge", "play-it-safe", "commitment", "sacrifice", "gap-year", "follow-your-heart"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:take-the-plunge"], prompt: "After years of dreaming about it, she finally ___ and opened her own café.",
        options: [
          { text: "took the plunge", why: "정답. 과감히 결정함." },
          { text: "played it safe", why: "안전하게 가는 것은 반대입니다." },
          { text: "made a sacrifice", why: "make a sacrifice는 '희생하다'입니다. 오래 망설이다 과감히 뛰어드는 것은 take the plunge입니다." },
        ],
        answer: 0,
        feedback: fb("take the plunge = 과감히 결정하다.", "She finally took the plunge and opened her own café.", "오래 망설이다가.", "We're taking the plunge and getting married.", "우리는 과감히 결혼하기로 했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:play-it-safe"], sentence: "I didn't want to take any risks, so I decided to play it ___.",
        answers: ["safe"], traps: { safely: "관용구 play it safe.", save: "safe(안전한)입니다." },
        feedback: fb("play it safe = 신중하게 가다.", "I decided to play it safe.", "반대 take a risk.", "Let's play it safe.", "안전하게 가자."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:sacrifice"], sentence: "My parents made a lot of ___ so that I could go to university.",
        answers: ["sacrifices"], traps: { sacrifice: "a lot of + 복수형.", commitments: "희생의 뜻이 필요합니다." },
        feedback: fb("make sacrifices.", "My parents made a lot of sacrifices.", "do ✗.", "It was worth the sacrifice.", "그 희생은 가치가 있었다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:commitment"], sentence: "Having a dog is a big committment.",
        answers: ["Having a dog is a big commitment"],
        feedback: fb("철자 commitment.", "Having a dog is a big commitment.", "commit → committed / commitment.", "It's a long-term commitment.", "그것은 장기적인 책임이다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:follow-your-heart"], prompt: "'Follow your heart' means ___.",
        options: [
          { text: "do what you really want, not what seems sensible", why: "정답." },
          { text: "go to the doctor", why: "문자 그대로의 뜻이 아닙니다." },
          { text: "always play it safe", why: "play it safe는 안전한 쪽을 고르는 것이라 마음이 끌리는 대로 하라는 말과 반대입니다." },
        ],
        answer: 0,
        feedback: fb("follow your heart ↔ follow your head.", "Follow your heart and study art.", "감정 vs 이성.", "I followed my heart.", "나는 마음이 시키는 대로 했다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:gap-year"], ko: "그는 대학 입학 전에 여행하려고 1년을 쉬었다.",
        words: ["He", "took", "a", "gap", "year", "to", "travel", "before", "university"], answers: ["He took a gap year to travel before university"],
        feedback: fb("take a gap year.", "He took a gap year to travel before university.", "to + 목적.", "I'm taking a gap year.", "나는 1년 쉴 거야."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:take-the-plunge", "vocab:play-it-safe"], source: "안전하게 갈지 과감히 결정할지 모르겠어.",
        answers: ["I don't know whether to play it safe or take the plunge", "I don't know if I should play it safe or take the plunge", "I don't know whether I should play it safe or take the plunge", "I'm not sure whether to play it safe or take the plunge", "I'm not sure if I should play it safe or take the plunge", "I can't decide whether to play it safe or take the plunge", "I don't know whether to take the plunge or play it safe", "I'm not sure whether to take the plunge or play it safe"],
        feedback: fb("whether to A or B.", "I don't know whether to play it safe or take the plunge.", "두 관용구 대비.", "I can't decide whether to go.", "갈지 말지 결정을 못 하겠어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Mixed conditionals", titleKo: "혼합 가정법",
    objective: "과거의 조건 → 현재의 결과(If I had …, I would … now), 현재의 조건 → 과거의 결과(If I were …, I would have …)를 시간에 맞게 씁니다.",
    grammarTopicId: "mixed-conditionals",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:mixed-conditionals"], prompt: "If I had taken that job, I ___ in Tokyo now.",
        options: [
          { text: "would be living", why: "정답. now = 현재 결과." },
          { text: "would have lived", why: "과거 결과의 형태입니다." },
          { text: "had lived", why: "주절에는 would가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("과거 조건 → 현재 결과.", "If I had taken that job, I would be living in Tokyo now.", "now → would + 원형.", "If I'd saved, I'd be rich now.", "저축했다면 지금 부자일 텐데."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:mixed-conditionals"], sentence: "If I ___ (not / go) to bed so late, I wouldn't be so tired now.",
        answers: ["hadn't gone", "had not gone"], traps: { "didn't go": "과거의 일 → had + p.p.", "wouldn't go": "if절에 would ✗." },
        feedback: fb("과거 조건 = had + p.p.", "If I hadn't gone to bed so late, I wouldn't be so tired now.", "결과는 now.", "If I hadn't eaten so much, I'd feel better now.", "그렇게 많이 먹지 않았다면 지금 속이 더 편할 텐데."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:mixed-conditionals"], sentence: "If I spoke French, I would understand what the guide said yesterday.",
        answers: ["If I spoke French, I would have understood what the guide said yesterday", "If I could speak French, I would have understood what the guide said yesterday", "If I spoke French, I'd have understood what the guide said yesterday"],
        feedback: fb("현재 능력 → 과거 결과.", "If I spoke French, I would have understood what the guide said yesterday.", "yesterday → would have + p.p.", "If I were taller, I'd have made the team.", "키가 더 크다면 팀에 뽑혔을 텐데."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:mixed-conditionals"], prompt: "'If he weren't so shy, he would have asked her out years ago.' What is TRUE?",
        options: [
          { text: "He is shy, and he didn't ask her out.", why: "정답." },
          { text: "He isn't shy, and he asked her out.", why: "가정법은 사실과 반대입니다." },
          { text: "He was shy in the past, but he isn't now.", why: "weren't = 현재의 성격." },
        ],
        answer: 0,
        feedback: fb("가정법 = 사실의 반대.", "He is shy (now) → he didn't ask her out (past).", "현재 성격 → 과거 결과.", "If I weren't so busy, I'd have called.", "내가 이렇게 바쁘지 않다면 전화했을 텐데."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:mixed-conditionals"], instruction: "Make one mixed conditional sentence.", source: "I didn't study medicine. I'm not a doctor now.",
        answers: ["If I had studied medicine, I would be a doctor now", "If I'd studied medicine, I'd be a doctor now", "If I had studied medicine, I'd be a doctor now", "If I'd studied medicine, I would be a doctor now", "I would be a doctor now if I had studied medicine", "I'd be a doctor now if I'd studied medicine"],
        feedback: fb("If + had p.p., would + 원형 + now.", "If I had studied medicine, I would be a doctor now.", "사실의 반대로.", "If I'd learned to drive, I'd have a car now.", "운전을 배웠다면 지금 차가 있을 텐데."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:mixed-conditionals"], ko: "그녀가 비행기를 놓치지 않았다면 오늘 파리에 있을 텐데.",
        words: ["If", "she", "hadn't", "missed", "the", "flight,", "she", "would", "be", "in", "Paris", "today."], answers: ["If she hadn't missed the flight, she would be in Paris today."],
        feedback: fb("hadn't + p.p. → would be + today.", "If she hadn't missed the flight, she would be in Paris today.", "혼합 가정법.", "If I hadn't lost my keys, I'd be home now.", "열쇠를 잃어버리지 않았다면 지금 집에 있을 텐데."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:mixed-conditionals"], source: "학교에서 더 열심히 공부했다면 지금 더 좋은 직장을 갖고 있을지도 모른다.",
        answers: ["If I had studied harder at school, I might have a better job now", "If I'd studied harder at school, I might have a better job now", "If I had studied harder at school, I might have a better job today", "If I had worked harder at school, I might have a better job now", "If I'd worked harder at school, I might have a better job now", "If I had studied harder at school, I could have a better job now", "If I'd studied harder at school, I could have a better job now", "I might have a better job now if I had studied harder at school", "I might have a better job now if I'd studied harder at school", "If I had studied harder in school, I might have a better job now", "If I'd studied harder in school, I might have a better job now"],
        feedback: fb("might + 원형 + now.", "If I'd studied harder at school, I might have a better job now.", "might = ~일지도.", "If I'd known, I might be there now.", "알았다면 지금 거기 있을지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
    title: "Pronunciation: long conditional rhythm", titleKo: "발음: 긴 조건문 리듬",
    objective: "긴 가정법 문장을 if절 ↗ | 주절 ↘의 두 덩어리로 말하고, I'd / would have / wouldn't have의 축약을 자연스럽게 씁니다.",
    pronunciationId: "long-conditional-rhythm",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:long-conditional-rhythm"], prompt: "'If I'd known, I'd have helped.' What do the two 'd mean?",
        options: [
          { text: "had … would", why: "정답. known(과거분사) 앞은 had, have 앞은 would." },
          { text: "would … had", why: "if절의 'd는 뒤에 known(p.p.)이 와서 had, 주절의 'd는 뒤에 have가 와서 would입니다. 순서가 반대입니다." },
          { text: "did … did", why: "'d는 did의 축약이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("'d + p.p. = had / 'd + 원형 = would.", "If I'd (had) known, I'd (would) have helped.", "뒤의 동사 형태로 구별.", "I'd be there if I'd left earlier.", "더 일찍 출발했다면 지금 거기 있을 텐데."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:long-conditional-rhythm"], prompt: "Where should you pause? 'If I'd taken that job I'd be living in Tokyo now.'",
        options: [
          { text: "If I'd taken that job | I'd be living in Tokyo now.", why: "정답. if절 | 주절." },
          { text: "If I'd | taken that job I'd be | living in Tokyo now.", why: "의미 단위를 깨뜨립니다." },
          { text: "No pause at all", why: "긴 문장은 두 덩어리로 나누는 것이 자연스럽습니다." },
        ],
        answer: 0,
        feedback: fb("if절 ↗ | 주절 ↘.", "if I'd TAKen that JOB ↗ | I'd be LIVing in TOkyo NOW ↘", "두 덩어리 리듬.", "If I'd known ↗ | I'd have come ↘.", "알았다면 왔을 텐데."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:long-conditional-rhythm", "listening"],
        audio: "If I'd known about the party, I'd have come.",
        answers: ["If I'd known about the party, I'd have come.", "If I'd known about the party, I'd have come", "If I had known about the party, I would have come", "If I'd known about the party I'd have come"],
        feedback: fb("I'd have [아이더브].", "if I'd KNOWN about the PARty ↗ | I'd have COME ↘", "have의 h 탈락.", "I'd have helped you.", "너를 도왔을 텐데."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:long-conditional-rhythm", "listening"],
        audio: "I wouldn't have gone if you hadn't asked me.", options: ["I wouldn't have gone if you hadn't asked me.", "I would have gone if you had asked me."], answers: ["I wouldn't have gone if you hadn't asked me."],
        feedback: fb("wouldn't have [우든터브].", "i WOULDN'T have GONE if you HADN'T ASKED me", "부정어 강세.", "I wouldn't have known.", "나는 몰랐을 거야."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:long-conditional-rhythm", "speaking"],
        target: "If I'd taken that job, I'd be living in Tokyo now.",
        feedback: fb("↗ | ↘.", "if I'd TAKen that JOB ↗ | I'd be LIVing in TOkyo NOW ↘", "'d는 아주 약하게.", "If I'd stayed, I'd be happier now.", "머물렀다면 지금 더 행복할 텐데."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:long-conditional-rhythm", "speaking"],
        target: "Had I known about the traffic, I would have left much earlier.",
        feedback: fb("HAD I KNOWN ↗ | … ↘.", "HAD I KNOWN about the TRAFfic ↗ | I would have LEFT much EARlier ↘", "도치의 Had 강조.", "Had I known, I'd have called.", "알았더라면 전화했을 텐데."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
    title: "Alternative lives", titleKo: "말하기: 또 다른 인생",
    objective: "친구와의 대화에서 과거의 선택이 현재에 준 영향, 성격이 과거에 준 영향을 혼합 가정법으로 말하고, if 없는 조건과 도치 가정법도 사용합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:mixed-conditionals"],
        target: "If I had studied abroad, I would probably speak much better English now.",
        feedback: fb("과거 조건 → 현재 결과.", "if I had STUDied aBROAD ↗ | I would PROBably SPEAK much BETter ENGlish NOW ↘", "probably로 확신 조절.", "If I'd moved, I'd be happier now.", "이사했다면 지금 더 행복할 텐데."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mixed-conditionals"],
        target: "Friend: What's one choice you made that still affects your life today?", promptKo: "If I hadn't … / If I had …(과거)로 시작해 지금(now)의 결과를 말하세요.",
        requirements: [
          { pattern: IFHAD, label: "If + had p.p. (과거 조건)" },
          { pattern: NOWRES, label: "현재 결과 (now / today / still)" },
        ],
        feedback: fb("과거 조건 + 현재 결과.", "If I hadn't joined the hiking club at university, I wouldn't know most of my close friends now.", "now로 시간 표시.", "If I'd chosen law, I'd be a lawyer today.", "법을 선택했다면 지금 변호사일 텐데."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mixed-conditionals"],
        target: "Friend: Is there anything about your personality that has held you back in the past?", promptKo: "If I weren't so … / If I were more …(현재 성격) + would have / might have + p.p.(과거 결과)로 말하세요.",
        requirements: [
          { pattern: "\\bif i (were|was|weren't|wasn't|were not|was not|had|didn't|did not|could|spoke|knew|liked)\\b", label: "If + 과거시제 (현재 성격·능력)" },
          { pattern: "\\b(would|wouldn't|might|could|'d|’d) (not )?have \\w+", label: "would have + p.p. (과거 결과)" },
        ],
        feedback: fb("현재 성격 → 과거 결과.", "If I weren't so shy, I would have spoken up more in meetings at my first job.", "weren't = 지금도 그렇다.", "If I were more patient, I'd have stayed longer.", "내가 더 참을성이 있다면 더 오래 있었을 텐데."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:conditionals-without-if"],
        target: "Friend: Would you change careers now? Tell me under what conditions.", promptKo: "as long as / provided (that) / even if / unless / otherwise 중 하나를 써서 조건을 말하세요.",
        requirements: [
          { pattern: "\\b(as long as|provided|providing|on condition that|even if|unless|otherwise|supposing|in case)\\b", label: "if 없는 조건 표현" },
        ],
        feedback: fb("조건 강조 = as long as / provided.", "I'd happily change careers as long as I could still pay my rent. Even if the salary were lower, I'd be happier.", "조건 접속사 뒤 현재·과거시제.", "I'll do it provided I get some training.", "교육을 받는다는 조건이라면 할게."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:inverted-conditionals"],
        target: "Friend: Now imagine you're giving a formal speech about your life. Start a sentence with 'Had I …'.", promptKo: "Had I + p.p., I would (have) …로 격식 있는 도치 가정법 문장을 말하세요.",
        requirements: [
          { pattern: "\\bhad (i|we) (not |never )?\\w+", label: "Had I 도치" },
        ],
        feedback: fb("Had I + p.p. = If I had + p.p.", "Had I not taken a gap year, I would never have discovered my love of teaching.", "부정 = Had I not.", "Had I known then what I know now, …", "지금 아는 것을 그때 알았더라면 …"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Career paths", titleKo: "진로 어휘",
    objective: "다양한 진로를 말하는 단어(apprenticeship, qualification, freelance, entrepreneur, internship, vocation)를 익힙니다.",
    vocabIds: ["apprenticeship", "qualification", "freelance", "entrepreneur", "internship", "vocation"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:freelance"], prompt: "She isn't employed by one company. She works for different clients as a ___ designer.",
        options: [
          { text: "freelance", why: "정답." },
          { text: "vocation", why: "vocation은 '천직'이라는 명사라 designer를 꾸밀 수 없습니다. 여러 고객과 일하는 것은 freelance입니다." },
          { text: "qualification", why: "qualification은 '자격'이라는 명사입니다. 회사에 속하지 않고 일하는 방식은 freelance입니다." },
        ],
        answer: 0,
        feedback: fb("freelance = 프리랜서의.", "She works as a freelance designer.", "go freelance.", "I went freelance last year.", "나는 작년에 프리랜서가 되었다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:apprenticeship"], sentence: "Instead of going to university, he did a four-year ___ as a plumber.",
        answers: ["apprenticeship", "training"], traps: { apprentice: "apprentice는 사람(견습생).", internship: "기술직 장기 과정은 apprenticeship." },
        feedback: fb("do an apprenticeship.", "He did a four-year apprenticeship as a plumber.", "earn while you learn.", "She's an apprentice chef.", "그녀는 견습 요리사다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:qualification"], sentence: "You need a teaching ___ to work in a state school.",
        answers: ["qualification", "certificate", "degree", "licence", "license"], traps: { qualified: "명사가 필요합니다.", quality: "quality는 품질입니다." },
        feedback: fb("teaching qualification.", "You need a teaching qualification.", "qualified = 자격을 갖춘.", "She's highly qualified.", "그녀는 자격이 아주 뛰어나다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:vocation"], sentence: "For him, teaching is a vacation, not just a job.",
        answers: ["For him, teaching is a vocation, not just a job", "For him, teaching is a calling, not just a job", "For him teaching is a vocation, not just a job"],
        feedback: fb("vocation(천직) ≠ vacation(휴가).", "For him, teaching is a vocation, not just a job.", "철자 주의.", "She found her vocation.", "그녀는 천직을 찾았다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:entrepreneur"], prompt: "Which person is an 'entrepreneur'?",
        options: [
          { text: "Someone who starts their own business", why: "정답." },
          { text: "Someone who works in a factory", why: "공장에서 일하는 사람은 직원(employee)입니다. entrepreneur는 자기 사업을 시작한 사람입니다." },
          { text: "Someone who is still at school", why: "학생(student)을 설명한 말입니다. entrepreneur는 자기 사업을 시작한 사람입니다." },
        ],
        answer: 0,
        feedback: fb("entrepreneur = 창업가.", "She is a successful entrepreneur.", "강세 NEUR.", "He's a young entrepreneur.", "그는 젊은 창업가다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:internship"], ko: "나는 은행에서 3개월간 인턴을 했다.",
        words: ["I", "did", "a", "three-month", "internship", "at", "a", "bank"], answers: ["I did a three-month internship at a bank"],
        feedback: fb("do an internship.", "I did a three-month internship at a bank.", "three-month (하이픈, 단수).", "It was a six-month internship.", "6개월 인턴십이었다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:internship", "grammar:mixed-conditionals"], source: "그 인턴십을 하지 않았다면 나는 지금 이 일을 하고 있지 않을 것이다.",
        answers: ["If I hadn't done that internship, I wouldn't be doing this job now", "If I had not done that internship, I would not be doing this job now", "If I hadn't done that internship, I wouldn't be doing this job today", "If I hadn't done the internship, I wouldn't be doing this job now", "If I hadn't done that internship, I wouldn't have this job now", "I wouldn't be doing this job now if I hadn't done that internship", "If I had not done that internship, I wouldn't be doing this job now", "If I hadn't done that internship, I wouldn't be working in this job now", "If I hadn't done that internship, I would not be doing this job now"],
        feedback: fb("과거 조건 → 현재 결과.", "If I hadn't done that internship, I wouldn't be doing this job now.", "hadn't + p.p. / wouldn't be -ing.", "If I hadn't met her, I wouldn't be here.", "그녀를 만나지 않았다면 나는 여기 없을 거야."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Conditionals without if", titleKo: "if 없는 조건문",
    objective: "as long as, provided (that), even if, unless, supposing, otherwise, in case를 구별하여 조건과 대비를 정확하게 표현합니다.",
    grammarTopicId: "conditionals-without-if",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:conditionals-without-if"], prompt: "You can borrow my car ___ you bring it back by six.",
        options: [
          { text: "as long as", why: "정답. 그 조건만 충족되면." },
          { text: "unless", why: "unless는 '~하지 않으면'이라 '돌려주지 않으면 빌려 간다'는 반대의 뜻이 됩니다." },
          { text: "in case", why: "대비의 뜻이라 맞지 않습니다." },
        ],
        answer: 0,
        feedback: fb("as long as = ~하기만 하면.", "You can borrow my car as long as you bring it back by six.", "조건 강조.", "You can stay as long as you're quiet.", "조용히만 하면 있어도 돼."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:conditionals-without-if"], sentence: "Take an umbrella ___ case it rains.",
        answers: ["in"], traps: { "if": "in case = ~에 대비해서.", on: "in case가 정답입니다." },
        feedback: fb("in case = 대비해서.", "Take an umbrella in case it rains.", "if와 다름.", "I'll write it down in case I forget.", "잊어버릴 경우에 대비해 적어 둘게."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:conditionals-without-if"], sentence: "You'll miss the bus unless you don't hurry.",
        answers: ["You'll miss the bus unless you hurry", "You will miss the bus unless you hurry", "You'll miss the bus if you don't hurry", "You will miss the bus if you don't hurry"],
        feedback: fb("unless = if not (not 중복 ✗).", "You'll miss the bus unless you hurry.", "= if you don't hurry.", "I won't go unless you come.", "네가 안 오면 나도 안 가."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:conditionals-without-if"], prompt: "'Even if I won the lottery, I would keep working.' This means ___.",
        options: [
          { text: "winning the lottery wouldn't change my decision to work", why: "정답." },
          { text: "I have won the lottery", why: "if + 과거형(won)은 실제가 아닌 가정입니다. 당첨되었다는 말이 아닙니다." },
          { text: "I will stop working if I win", why: "even if는 '설령 ~하더라도'입니다. 당첨되어도 계속 일한다는 뜻이므로 반대입니다." },
        ],
        answer: 0,
        feedback: fb("even if = 설령 ~하더라도 (결과 불변).", "Even if I won the lottery, I would keep working.", "even though = 사실.", "Even if it rains, we'll go.", "비가 오더라도 우리는 갈 거야."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:conditionals-without-if"], instruction: "Join with 'otherwise'.", source: "Write it down. If you don't, you'll forget.",
        answers: ["Write it down, otherwise you'll forget", "Write it down, otherwise you will forget", "Write it down. Otherwise, you'll forget", "Write it down. Otherwise you'll forget", "Write it down or otherwise you'll forget"],
        feedback: fb("otherwise = 안 그러면.", "Write it down, otherwise you'll forget.", "앞 문장의 반대 상황.", "Leave now, otherwise you'll be late.", "지금 나가, 안 그러면 늦을 거야."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:conditionals-without-if"], ko: "2년간 근무한다는 조건으로 회사가 수강료를 내 줄 것이다.",
        words: ["The", "company", "will", "pay", "for", "the", "course", "provided", "that", "you", "stay", "for", "two", "years"], answers: ["The company will pay for the course provided that you stay for two years"],
        feedback: fb("provided that + 현재시제.", "The company will pay for the course provided that you stay for two years.", "will stay ✗.", "Providing it's sunny, we'll go.", "날씨가 좋으면 갈 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:conditionals-without-if"], source: "만약 일자리를 잃는다면 월세를 어떻게 낼 거야?",
        answers: ["Supposing you lost your job, how would you pay the rent", "Suppose you lost your job, how would you pay the rent", "Supposing you lost your job, how would you pay your rent", "Suppose you lost your job, how would you pay your rent", "If you lost your job, how would you pay the rent", "If you lost your job, how would you pay your rent", "What if you lost your job? How would you pay the rent", "Imagine you lost your job. How would you pay the rent", "Supposing you lost your job, how would you pay rent"],
        feedback: fb("Supposing + 과거시제 (가상).", "Supposing you lost your job, how would you pay the rent?", "= What if …?", "Suppose it rains – what then?", "비가 온다고 치자. 그럼 어떡해?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: sliding doors", titleKo: "읽기: 슬라이딩 도어스",
    objective: "'슬라이딩 도어스 모먼트'에 관한 글을 읽고, 혼합 가정법·도치 가정법·if 없는 조건이 '만약에' 사고를 어떻게 표현하는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: DOORS, question: "Where does the phrase 'a sliding doors moment' come from?",
        options: [
          { text: "A 1998 film about a woman whose life splits into two stories", why: "정답." },
          { text: "A famous psychology book", why: "심리학은 뒤의 counterfactual thinking에서 나옵니다. 표현의 출처는 1998년 영화입니다." },
          { text: "A train company's advertisement", why: "열차는 영화 속 장면입니다. comes from 뒤의 the 1998 film이 출처입니다." },
        ],
        answer: 0,
        feedback: fb("comes from = ~에서 유래하다.", "The phrase comes from the 1998 film Sliding Doors.", "depending on whether = ~인지에 따라.", "The word comes from Latin.", "그 단어는 라틴어에서 왔다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:mixed-conditionals"], passage: DOORS, question: "'If my parents hadn't moved to a new city, I might be doing a completely different job now.' What is TRUE?",
        options: [
          { text: "The parents moved, and the writer has a job that came from that.", why: "정답. 가정법 = 사실의 반대." },
          { text: "The parents never moved.", why: "hadn't moved = 실제로는 이사했다." },
          { text: "The writer is unemployed.", why: "직업이 없다는 말이 아닙니다. '지금과 다른 일을 하고 있을지도'라는 말은 지금 일이 있다는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("과거 조건 → 현재 결과 (혼합).", "If my parents hadn't moved …, I might be doing … now.", "might = 가능성.", "If I hadn't moved, I might be single now.", "이사하지 않았다면 지금 혼자일지도 몰라."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:inverted-conditionals"], passage: DOORS, question: "'Had I chosen a different university, would I be the same person today?' 'Had I chosen' means ___.",
        options: [
          { text: "If I had chosen", why: "정답. 도치 가정법." },
          { text: "I have chosen", why: "Had가 주어 앞에 나온 것은 if를 생략한 도치입니다. 현재완료 have chosen과 다릅니다." },
          { text: "Did I choose", why: "질문이 아니라 조건입니다." },
        ],
        answer: 0,
        feedback: fb("Had I + p.p. = If I had + p.p.", "Had I chosen a different university, …", "격식 있는 도치.", "Had I known, I'd have come.", "알았다면 왔을 텐데."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: DOORS, question: "According to the text, when can 'what if' thinking be harmful?",
        options: [
          { text: "When we spend too much time regretting choices we cannot change", why: "정답." },
          { text: "When it helps us learn from mistakes", why: "그것은 유익한 경우입니다." },
          { text: "When we watch films", why: "영화는 표현의 출처로만 나옵니다. especially if 뒤의 바꿀 수 없는 선택을 계속 후회할 때가 해롭습니다." },
        ],
        answer: 0,
        feedback: fb("However = 반대 측면.", "it can also make us unhappy, especially if we spend too much time regretting …", "counterfactual thinking = 반사실적 사고.", "Don't dwell on the past.", "과거에 얽매이지 마."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:conditionals-without-if"], passage: DOORS, question: "'Think about the past as long as it helps us make better decisions.' 'As long as' here means ___.",
        options: [
          { text: "only if / provided that", why: "정답. 조건." },
          { text: "for a long time", why: "시간의 길이가 아닙니다." },
          { text: "even though", why: "even though는 '비록 ~지만'이라는 양보입니다. as long as는 '~하는 한'이라는 조건입니다." },
        ],
        answer: 0,
        feedback: fb("as long as = ~하기만 하면 (조건).", "as long as it helps us make better decisions", "provided that과 같음.", "As long as you're happy, I'm happy.", "네가 행복하다면 나도 행복해."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:conditionals-without-if"], source: "Even if we could go back and change one moment, the other path might not have been better.",
        answers: ["설령 우리가 돌아가서 한 순간을 바꿀 수 있다 해도, 다른 길이 더 나았을 거라는 보장은 없다", "돌아가서 한 순간을 바꿀 수 있다 하더라도, 다른 길이 더 나았을지는 모른다", "설령 과거로 돌아가 한 순간을 바꿀 수 있더라도 다른 길이 더 좋았을 거라고 할 수 없다", "우리가 돌아가 한 순간을 바꿀 수 있다고 해도 다른 길이 더 나았을지는 알 수 없다", "설령 돌아가서 한 순간을 바꿀 수 있다 해도 다른 길이 더 나았을 거라는 보장은 없다", "돌아가서 한 순간을 바꿀 수 있다고 해도 다른 길이 더 나았을 것이라는 보장은 없다"],
        feedback: fb("Even if = 설령 ~하더라도.", "Even if we could go back …", "might not have been = ~이 아니었을지도.", "Even if I tried, I couldn't.", "설령 해 본다 해도 못 할 거야."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: career stories", titleKo: "듣기: 진로 이야기",
    objective: "연습용 가상 팟캐스트에서 여러 사람이 진로 선택을 돌아보는 이야기를 듣고, 혼합 가정법과 if 없는 조건을 이해합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:mixed-conditionals", "vocab:internship"],
        audio: "If I hadn't done that internship, I wouldn't be working in fashion now.",
        answers: ["If I hadn't done that internship, I wouldn't be working in fashion now.", "If I hadn't done that internship, I wouldn't be working in fashion now", "If I had not done that internship, I would not be working in fashion now", "If I hadn't done that internship I wouldn't be working in fashion now"],
        feedback: fb("과거 조건 → 현재 결과.", "If I hadn't done that internship, I wouldn't be working in fashion now.", "wouldn't be -ing.", "If I hadn't moved, I wouldn't be here.", "이사하지 않았다면 여기 없을 거야."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:inverted-conditionals", "vocab:apprenticeship"],
        audio: "I was offered a place at university, but I chose an apprenticeship instead. Had I gone to university, I'd have a big student loan now.",
        options: ["She is glad she doesn't have a big student loan.", "She went to university.", "She regrets doing an apprenticeship."], answers: ["She is glad she doesn't have a big student loan."],
        feedback: fb("Had I gone = If I had gone.", "Had I gone to university, I'd have a big student loan now.", "도치 + 혼합.", "Had I stayed, I'd be bored now.", "머물렀다면 지금 지루할 거야."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:conditionals-without-if", "vocab:freelance"],
        audio: "I went freelance five years ago. It's great, as long as you have regular clients.",
        options: ["Freelancing works well provided you have regular clients.", "Freelancing is always difficult.", "He stopped freelancing five years ago."], answers: ["Freelancing works well provided you have regular clients."],
        feedback: fb("as long as = provided.", "It's great, as long as you have regular clients.", "go freelance.", "It's fine as long as it's quiet.", "조용하기만 하면 괜찮아."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:mixed-conditionals"],
        audio: "If I weren't so impatient, I would have stayed in my old job.",
        answers: ["If I weren't so impatient, I would have stayed in my old job.", "If I weren't so impatient, I would have stayed in my old job", "If I wasn't so impatient, I would have stayed in my old job", "If I weren't so impatient, I'd have stayed in my old job", "If I were not so impatient, I would have stayed in my old job"],
        feedback: fb("현재 성격 → 과거 결과.", "If I weren't so impatient, I would have stayed in my old job.", "weren't = 지금도 그렇다.", "If I were braver, I'd have said something.", "내가 더 용감하다면 뭐라고 말했을 텐데."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:conditionals-without-if", "vocab:follow-your-heart"],
        audio: "My advice? Follow your heart, otherwise you'll always wonder what might have been.",
        options: ["If you don't follow your heart, you'll always wonder about the other path.", "You should always play it safe.", "You'll never wonder about the past."], answers: ["If you don't follow your heart, you'll always wonder about the other path."],
        feedback: fb("otherwise = if you don't.", "Follow your heart, otherwise you'll always wonder …", "what might have been = 그랬을지도 모를 일.", "Do it now, otherwise you'll regret it.", "지금 해, 안 그러면 후회할 거야."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:mixed-conditionals"],
        target: "Host: How would your life be different now if you had made one different choice in the past?", promptKo: "If I had (not) … + would / might + 원형 + now로 혼합 가정법 문장을 말하세요.",
        requirements: [
          { pattern: IFHAD, label: "If + had p.p. (과거 조건)" },
          { pattern: NOWRES, label: "현재 결과 (now / today / still)" },
        ],
        feedback: fb("과거 조건 + 현재 결과.", "If I had studied engineering instead of history, I would probably be earning more now, but I might not enjoy my work.", "probably / might로 조절.", "If I'd stayed in Busan, I'd still be living with my parents.", "부산에 남았다면 아직 부모님과 살고 있을 거야."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: an alternate history", titleKo: "쓰기: 또 다른 역사",
    objective: "자신(또는 가상 인물)의 삶에서 한 순간이 달랐다면 어떻게 되었을지, 혼합 가정법·도치 가정법·if 없는 조건을 사용해 짧은 이야기를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:mixed-conditionals"], prompt: "Which sentence correctly links a past event to the present?",
        options: [
          { text: "If I had missed that train, I would never have met my wife.", why: "3형식(과거 → 과거)입니다." },
          { text: "If I had missed that train, I wouldn't be married now.", why: "정답. 과거 조건 → 현재 결과." },
          { text: "If I miss that train, I won't be married.", why: "If I miss …, I won't는 앞으로의 일입니다. 과거의 일과 지금의 결과를 이으려면 had missed와 wouldn't be를 씁니다." },
        ],
        answer: 1,
        feedback: fb("혼합 = had p.p. + would + 원형 + now.", "If I had missed that train, I wouldn't be married now.", "시간 표현 확인.", "If I'd left, I wouldn't be here now.", "떠났다면 지금 여기 없을 거야."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:inverted-conditionals"], sentence: "Hadn't I missed the bus, I would never have met her.",
        answers: ["Had I not missed the bus, I would never have met her", "If I hadn't missed the bus, I would never have met her", "If I had not missed the bus, I would never have met her"],
        feedback: fb("도치 부정 = Had I not.", "Had I not missed the bus, I would never have met her.", "Hadn't I ✗.", "Had it not rained, we'd have won.", "비가 오지 않았다면 우리가 이겼을 텐데."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:mixed-conditionals", "grammar:inverted-conditionals", "grammar:conditionals-without-if"],
        prompt: "Write a short alternate history of your own life (or an imaginary person's): describe one moment and how life would be different now if it had gone another way (9–12 sentences).",
        promptKo: "자신(또는 가상 인물)의 삶에서 한 순간을 골라, 그것이 다르게 흘러갔다면 지금 삶이 어떻게 달라졌을지 9~12문장으로 쓰세요. 혼합 가정법(If … had …, … would … now) 한 번, 도치 가정법(Had I … / Were I …) 한 번, if 없는 조건(as long as / even if / otherwise / unless) 한 번, would have + p.p. 한 번을 넣으세요.",
        minWords: 110,
        requirements: [
          { pattern: "\\bif (i|we|you|he|she|they|my \\w+) (had|hadn't|'d|’d) (not |never )?\\w+[^.]*\\b(would|wouldn't|might|could|'d|’d) (not )?(be|have|live|work|know|speak|feel|own|probably)\\b[^.]*\\b(now|today|still)\\b", label: "혼합 가정법 (… now)" },
          { pattern: "\\b(had (i|we|he|she|they) (not |never )?\\w+|were (i|it|he|she) (not )?\\w*|should (you|i|we) \\w+)", label: "도치 가정법" },
          { pattern: "\\b(as long as|provided|providing|even if|otherwise|unless|supposing|in case)\\b", label: "if 없는 조건" },
          { pattern: "\\b(would|wouldn't|might|could|'d|’d) (not |never )?have \\w+", label: "would have + p.p." },
        ],
        sample: "The Phone Call I Almost Missed\nTen years ago, I was about to leave my flat when my phone rang. It was a number I didn't know, and I almost didn't answer. In the end I did, and it was a small company offering me an interview for a job in Seoul.\nIf I hadn't answered that call, I would probably still be living in my small hometown now. I wouldn't have moved to the city, and I would never have met most of my closest friends. Had I ignored it, I might be working in my uncle's shop today instead of running my own design studio.\nOf course, I can't be sure that the other life would have been worse. Even if I had stayed at home, I might have found happiness in a different way. My parents would have been glad to have me nearby, otherwise they wouldn't have asked me to stay so many times.\nStill, whenever my phone rings with an unknown number, I always answer it, just in case.",
        feedback: fb("그 순간 → 혼합 가정법 → 도치 → 반대 가능성 → 마무리.", "If I hadn't answered …, I would still be living … now. Had I ignored it, … Even if …", "사실과 가정을 구별.", "Who knows what might have happened?", "무슨 일이 일어났을지 누가 알겠어요?"),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Inverted conditionals: Had I known", titleKo: "도치 가정법",
    objective: "Had I known / Were I / Should you need / Were it not for 같은 도치 가정법을 이해하고, 격식 있는 이메일과 연설에서 사용합니다.",
    grammarTopicId: "inverted-conditionals",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:inverted-conditionals"], prompt: "___ any questions, please do not hesitate to contact me.",
        options: [
          { text: "Should you have", why: "정답. 공손한 도치." },
          { text: "Had you have", why: "Had + p.p. 형태가 아닙니다." },
          { text: "Should you will have", why: "Should + 원형." },
        ],
        answer: 0,
        feedback: fb("Should you + 원형 = If you should.", "Should you have any questions, please contact me.", "이메일 단골 표현.", "Should you need help, call us.", "도움이 필요하시면 연락 주세요."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:inverted-conditionals"], sentence: "___ I known about the traffic, I would have left earlier.",
        answers: ["Had"], traps: { If: "도치에서는 if 없이 Had.", Have: "Had + 주어 + p.p." },
        feedback: fb("Had I known = If I had known.", "Had I known about the traffic, I would have left earlier.", "3형식 도치.", "Had we left earlier, we'd have made it.", "더 일찍 출발했다면 시간에 맞췄을 텐데."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:inverted-conditionals"], sentence: "Were it not for your help, I would never finish on time.",
        answers: ["Were it not for your help, I would never finish on time", "Were it not for your help, I would never have finished on time", "If it weren't for your help, I would never finish on time"],
        feedback: fb("이 문장은 이미 맞습니다.", "Were it not for your help, I would never finish on time.", "Were it not for = ~이 없다면.", "Had it not been for you, I'd have failed.", "네가 없었다면 나는 실패했을 거야."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:inverted-conditionals"], prompt: "Where would 'Had I known, I would have come.' sound MOST natural?",
        options: [
          { text: "In a formal speech or novel", why: "정답. 격식·문어체." },
          { text: "In a quick text to a close friend", why: "친구에게는 If I'd known이 자연스럽습니다." },
          { text: "In a shopping list", why: "쇼핑 목록에는 완전한 문장도 잘 쓰지 않습니다. if를 생략한 도치는 연설이나 소설의 격식체입니다." },
        ],
        answer: 0,
        feedback: fb("도치 = 격식.", "Had I known, I would have come. (연설·소설)", "대화: If I'd known, …", "If I'd known, I'd have come!", "알았으면 왔지!"),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:inverted-conditionals"], instruction: "Rewrite without 'if', starting with 'Were'.", source: "If I were in your position, I would accept the offer.",
        answers: ["Were I in your position, I would accept the offer", "Were I in your position, I'd accept the offer"],
        feedback: fb("If I were → Were I.", "Were I in your position, I would accept the offer.", "2형식 도치.", "Were I you, I'd wait.", "내가 너라면 기다리겠어."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:inverted-conditionals"], ko: "버스를 놓치지 않았더라면 그녀를 만나지 못했을 것이다.",
        words: ["Had", "I", "not", "missed", "the", "bus,", "I", "would", "never", "have", "met", "her."], answers: ["Had I not missed the bus, I would never have met her."],
        feedback: fb("Had I not + p.p.", "Had I not missed the bus, I would never have met her.", "not은 주어 뒤.", "Had it not rained, we'd have gone.", "비가 오지 않았다면 갔을 텐데."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:inverted-conditionals"], source: "정부가 더 빨리 행동했더라면 많은 생명을 구할 수 있었을 것이다. (도치)",
        answers: ["Had the government acted sooner, many lives could have been saved", "Had the government acted earlier, many lives could have been saved", "Had the government acted sooner, it could have saved many lives", "Had the government acted earlier, it could have saved many lives", "Had the government acted more quickly, many lives could have been saved", "Had the government acted sooner, many lives might have been saved", "Had the government acted faster, many lives could have been saved", "Had the government acted sooner, they could have saved many lives"],
        feedback: fb("Had + 주어 + p.p. (도치).", "Had the government acted sooner, many lives could have been saved.", "could have been + p.p.", "Had they known, they would have acted.", "그들이 알았더라면 행동했을 것이다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 9 exam", titleKo: "9단원 시험",
    objective: "B2 9단원의 인생 선택·진로 어휘, 혼합 가정법, if 없는 조건문, 도치 가정법, 긴 조건문 리듬, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:mixed-conditionals"], sentence: "If I had saved more money, I ___ (not / be) in debt now.",
        answers: ["wouldn't be", "would not be"], traps: { "wouldn't have been": "now → would + 원형.", "won't be": "가정법 → wouldn't." },
        feedback: fb("과거 조건 → 현재 결과.", "If I had saved more money, I wouldn't be in debt now.", "now 확인.", "If I'd listened, I'd know the answer now.", "들었다면 지금 답을 알 텐데."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:conditionals-without-if"], prompt: "I'll lend you the money ___ you pay me back next month.",
        options: [
          { text: "provided that", why: "정답." },
          { text: "unless", why: "unless는 '~하지 않으면'이라 '갚지 않으면 빌려주겠다'는 이상한 말이 됩니다." },
          { text: "even though", why: "even though는 이미 사실인 일을 인정하는 양보입니다. 조건을 걸 때는 provided that입니다." },
        ],
        answer: 0,
        feedback: fb("provided that = ~라는 조건으로.", "I'll lend you the money provided that you pay me back.", "+ 현재시제.", "As long as you're careful, it's fine.", "조심하기만 하면 괜찮아."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:mixed-conditionals"], sentence: "If I would have known, I would be there now.",
        answers: ["If I had known, I would be there now", "If I'd known, I would be there now", "If I'd known, I'd be there now", "If I had known, I'd be there now"],
        feedback: fb("if절에 would ✗.", "If I had known, I would be there now.", "had + p.p.", "If I'd known, I'd have called.", "알았다면 전화했을 텐데."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:qualification"], sentence: "She left school at sixteen with no formal ___.",
        answers: ["qualifications", "qualification"], traps: { qualified: "명사가 필요합니다.", qualities: "qualities는 자질입니다." },
        feedback: fb("formal qualifications.", "She left school with no formal qualifications.", "보통 복수.", "What qualifications do you need?", "어떤 자격이 필요한가요?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:inverted-conditionals"], prompt: "Which is the correct negative inversion?",
        options: [
          { text: "Hadn't I seen it, …", why: "도치 가정문에서는 Hadn't로 줄이지 않습니다. Had + 주어 + not 순서로 풀어 씁니다." },
          { text: "Had I not seen it, …", why: "정답." },
          { text: "Had not I seen it, …", why: "not은 Had 바로 뒤가 아니라 주어 뒤에 옵니다: Had I not seen it." },
        ],
        answer: 1,
        feedback: fb("Had + 주어 + not + p.p.", "Had I not seen it, I wouldn't have believed it.", "축약하지 않음.", "Were it not for you, …", "네가 없다면 …"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:conditionals-without-if"], instruction: "Rewrite using 'in case'.", source: "Take some cash. The card machine might not work.",
        answers: ["Take some cash in case the card machine doesn't work", "Take some cash in case the card machine does not work", "Take some cash in case the card machine isn't working", "Take some cash, in case the card machine doesn't work"],
        feedback: fb("in case = 대비해서.", "Take some cash in case the card machine doesn't work.", "+ 현재시제.", "Bring a coat in case it's cold.", "추울 경우에 대비해 코트를 가져와."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:long-conditional-rhythm"],
        audio: "If I'd left earlier, I'd be there by now.", options: ["If I had left earlier, I would be there by now.", "If I would leave earlier, I had been there by now."], answers: ["If I had left earlier, I would be there by now."],
        feedback: fb("I'd + p.p. = had / I'd + 원형 = would.", "if I'd LEFT EARlier ↗ | I'd be THERE by NOW ↘", "축약 구별.", "I'd be home by now.", "지금쯤 집에 있을 텐데."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: DOORS, question: "What does the writer suggest is the most useful question?",
        options: [
          { text: "'What now?'", why: "정답." },
          { text: "'What if?'", why: "그보다 더 유용한 질문이 있다고 말합니다." },
          { text: "'Who is to blame?'", why: "누구 탓인지는 묻지 않았습니다. 마지막 문장의 not … but … 구조에서 but 뒤가 답입니다." },
        ],
        answer: 0,
        feedback: fb("not A but B.", "Perhaps the most useful question is not 'What if?' but 'What now?'", "결론.", "Not why, but how.", "왜가 아니라 어떻게."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:long-conditional-rhythm", "speaking"],
        target: "If I hadn't moved to Seoul, I wouldn't be doing this job now.",
        feedback: fb("↗ | ↘ + 부정어 강세.", "if I HADN'T MOVED to SeOUL ↗ | I WOULDN'T be DOing this JOB NOW ↘", "두 덩어리.", "If I hadn't come, I wouldn't know.", "오지 않았다면 몰랐을 거야."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:mixed-conditionals"], source: "내가 이렇게 수줍음이 많지 않다면 파티에서 그녀에게 말을 걸었을 텐데.",
        answers: ["If I weren't so shy, I would have talked to her at the party", "If I weren't so shy, I would have spoken to her at the party", "If I wasn't so shy, I would have talked to her at the party", "If I wasn't so shy, I would have spoken to her at the party", "If I weren't so shy, I'd have talked to her at the party", "If I weren't so shy, I'd have spoken to her at the party", "If I were not so shy, I would have spoken to her at the party", "If I weren't so shy, I would have started talking to her at the party", "If I weren't so shy, I would have gone up to her at the party", "If I wasn't so shy, I'd have spoken to her at the party", "If I wasn't so shy, I'd have talked to her at the party"],
        feedback: fb("현재 성격 → 과거 결과.", "If I weren't so shy, I would have spoken to her at the party.", "weren't + would have p.p.", "If I were braver, I'd have asked.", "내가 더 용감하다면 물어봤을 텐데."),
      },
    ],
  },
];
