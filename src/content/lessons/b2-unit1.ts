import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u1";

const STORY =
  "The Last Train (an extract)\nIt was nearly midnight, and the platform was almost empty. Hana was sitting on a cold metal bench, staring at the departure board. She had been waiting for forty minutes, and the last train to Gangneung still hadn't arrived.\nShe glanced at her phone. The battery was almost dead. Earlier that evening she had promised her grandmother that she would be home by eleven. Now she wondered whether she should have stayed in Seoul after all.\nSuddenly, a voice behind her said, 'Excuse me, is this the train to Gangneung?' Hana turned around. An old man in a long grey coat was standing there, holding a small suitcase. There was something familiar about his face, but she couldn't remember where she had seen him before.\n'Yes,' she said. 'But it's very late.'\nThe man smiled. 'It always is,' he said quietly. 'I've been taking this train for fifty years.'\nAt that moment, the lights of the train appeared in the tunnel. Hana stood up and picked up her bag. When she turned back to say goodbye, the bench was empty. The old man had disappeared, and the only thing left behind was an old black-and-white photograph. In the photograph, a young couple was smiling on this very platform. Hana's heart stopped. The young woman was her grandmother.";

export const b2Unit1: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Storytelling vocabulary", titleKo: "서사 어휘",
    objective: "이야기를 말하고 평가할 때 쓰는 단어(anecdote, plot, twist, gripping, flashback, unexpectedly)를 익힙니다.",
    vocabIds: ["anecdote", "plot", "twist", "gripping", "flashback", "unexpectedly"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:twist"], prompt: "I didn't see it coming! The film has an incredible ___ at the end.",
        options: [
          { text: "twist", why: "정답. 예상치 못한 반전." },
          { text: "plot", why: "plot은 줄거리 전체입니다." },
          { text: "anecdote", why: "anecdote는 짧은 실화 일화입니다." },
        ],
        answer: 0,
        feedback: fb("twist = 이야기의 반전.", "an incredible twist at the end", "plot twist도 자주 씀.", "What a twist!", "대단한 반전이다!"),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:gripping"], sentence: "The novel was so ___ that I stayed up until 3 a.m. to finish it.",
        answers: ["gripping", "exciting", "thrilling"], traps: { gripped: "책을 묘사하는 형용사는 -ing (gripping).", boring: "새벽까지 읽었다는 내용과 맞지 않습니다." },
        feedback: fb("gripping = 몰입하게 만드는.", "The novel was so gripping.", "-ing = 대상의 성질.", "It's a real page-turner.", "손에서 놓을 수 없는 책이다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:anecdote"], sentence: "At dinner, my uncle told a funny ___ about getting lost in Tokyo.",
        answers: ["anecdote", "story"], traps: { antidote: "antidote는 해독제입니다.", plot: "개인의 짧은 실화는 anecdote." },
        feedback: fb("anecdote = 짧은 실화 일화.", "He told a funny anecdote.", "[애닉도트].", "She shared an anecdote from her trip.", "그녀는 여행에서 있었던 일화를 들려주었다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:flashback"], sentence: "The second chapter is a flashback of the war.",
        answers: ["The second chapter is a flashback to the war"],
        feedback: fb("a flashback to + 시점.", "a flashback to the war", "of ✗.", "The scene is a flashback to 1990.", "그 장면은 1990년으로의 회상이다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:unexpectedly"], prompt: "'My old friend called me unexpectedly.' Which phrase means the same?",
        options: [
          { text: "out of the blue", why: "정답. 아무 예고 없이." },
          { text: "on purpose", why: "on purpose는 '일부러'입니다. unexpectedly(뜻밖에)와 같은 말은 out of the blue입니다." },
          { text: "as usual", why: "평소처럼이라는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("unexpectedly = out of the blue.", "He called me out of the blue.", "구어 표현.", "The job offer came out of the blue.", "그 일자리 제안은 갑자기 들어왔다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:plot"], ko: "줄거리가 너무 복잡해서 따라갈 수가 없었다.",
        words: ["The", "plot", "was", "too", "complicated", "to", "follow"], answers: ["The plot was too complicated to follow"],
        feedback: fb("too + 형용사 + to 부정사.", "The plot was too complicated to follow.", "follow a plot = 줄거리를 따라가다.", "The plot is simple but clever.", "줄거리는 단순하지만 영리하다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:twist", "vocab:gripping"], source: "그 드라마는 몰입감이 대단하고 반전도 많아.",
        answers: ["The drama is really gripping and has a lot of twists", "The drama is really gripping and it has a lot of twists", "The series is really gripping and has lots of twists", "The drama is very gripping and has a lot of twists", "That drama is really gripping and has a lot of twists", "The show is really gripping and has lots of twists", "The drama is really gripping and has many twists"],
        feedback: fb("gripping + twists.", "The drama is really gripping and has a lot of twists.", "twist는 셀 수 있는 명사.", "There are so many twists!", "반전이 정말 많아!"),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Past perfect", titleKo: "과거완료",
    objective: "had + 과거분사로 과거의 두 사건 중 먼저 일어난 일을 표현하고, when 문장에서 과거형과 과거완료의 의미 차이를 구별합니다.",
    grammarTopicId: "past-perfect",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:past-perfect"], prompt: "When we got to the station, the train ___. We had to wait an hour for the next one.",
        options: [
          { text: "left", why: "'우리가 도착하자 떠났다'라는 뜻이 됩니다. 이미 떠난 뒤였으므로 과거완료." },
          { text: "had left", why: "정답. 도착하기 전에 이미 떠났다." },
          { text: "has left", why: "과거 이야기에 현재완료는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("먼저 일어난 일 = had + p.p.", "When we got to the station, the train had left.", "순서가 의미를 바꿉니다.", "When I called, she had already gone to bed.", "전화했을 때 그녀는 이미 잠자리에 든 뒤였다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:past-perfect"], sentence: "I was nervous on the plane because I had never ___ (fly) before.",
        answers: ["flown"], traps: { flew: "had + 과거분사 flown.", flied: "fly – flew – flown." },
        feedback: fb("had never + p.p. before.", "I had never flown before.", "fly – flew – flown.", "She had never seen the sea before.", "그녀는 그전에 바다를 본 적이 없었다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:past-perfect"], sentence: "By the time the police arrived, the thieves had already went.",
        answers: ["By the time the police arrived, the thieves had already gone", "By the time the police arrived, the thieves had already left", "By the time the police arrived the thieves had already gone"],
        feedback: fb("had + 과거분사 gone.", "the thieves had already gone", "went ✗.", "By the time I woke up, everyone had gone.", "내가 깼을 때는 모두 가 버린 뒤였다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:past-perfect"], sentence: "I had visited Jeju last summer with my family.",
        answers: ["I visited Jeju last summer with my family", "Last summer I visited Jeju with my family"],
        feedback: fb("기준 시점 없이 과거 한 시점 → 과거형.", "I visited Jeju last summer.", "과거완료는 '더 이전'이 필요할 때만.", "We went to Busan last year.", "작년에 부산에 갔다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:past-perfect"], instruction: "Join the sentences with 'because' and use the past perfect.", source: "I couldn't get into my flat. I lost my keys earlier.",
        answers: ["I couldn't get into my flat because I had lost my keys", "I couldn't get into my flat because I'd lost my keys", "I could not get into my flat because I had lost my keys"],
        feedback: fb("원인(먼저) = 과거완료.", "I couldn't get into my flat because I had lost my keys.", "because 뒤에 이전 사건.", "She was upset because she had failed the test.", "그녀는 시험에 떨어져서 속상했다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:past-perfect"], ko: "파티 전에 지수를 만난 적 있었어?",
        words: ["Had", "you", "met", "Jisu", "before", "the", "party"], answers: ["Had you met Jisu before the party"],
        feedback: fb("Had + 주어 + p.p.?", "Had you met Jisu before the party?", "대답: Yes, I had. / No, I hadn't.", "Had you heard of him?", "그 사람에 대해 들어 본 적 있었어?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-perfect"], source: "내가 집에 왔을 때 룸메이트가 피자를 다 먹어 버린 뒤였다.",
        answers: ["When I got home, my flatmate had eaten all the pizza", "When I came home, my flatmate had eaten all the pizza", "When I got home, my roommate had eaten all the pizza", "When I came home, my roommate had eaten all the pizza", "When I got home my flatmate had eaten all the pizza", "When I got home, my flatmate had already eaten all the pizza", "When I got home, my roommate had already eaten all the pizza"],
        feedback: fb("나중 사건(과거형) + 먼저 사건(과거완료).", "When I got home, my flatmate had eaten all the pizza.", "had eaten = 이미 먹은 뒤.", "When I arrived, the shop had closed.", "도착했을 때 가게는 문을 닫은 뒤였다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: contracted had", titleKo: "발음: had 축약",
    objective: "I'd, she'd, they'd의 약한 'd를 듣고 말하며, 뒤에 오는 동사 형태로 had와 would를 구별합니다.",
    pronunciationId: "contracted-had",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:contracted-had"], prompt: "In 'She'd already left', what does 'd mean?",
        options: [
          { text: "would", why: "would 뒤에는 동사원형이 옵니다." },
          { text: "had", why: "정답. 뒤에 과거분사 left." },
          { text: "did", why: "'d는 did의 축약이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("'d + 과거분사 = had.", "She'd (= had) already left.", "'d + 원형 = would.", "She'd leave. (= would)", "그녀라면 떠날 거야."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:contracted-had"], prompt: "Which 'd means WOULD?",
        options: [
          { text: "I'd seen it before.", why: "seen = 과거분사 → had." },
          { text: "I'd love to come.", why: "정답. love = 동사원형 → would." },
          { text: "We'd been there.", why: "been = 과거분사 → had." },
        ],
        answer: 1,
        feedback: fb("동사 형태로 구별.", "I'd love to (= would) / I'd seen (= had)", "듣기에서 핵심.", "I'd rather stay.", "그냥 있을래. (would)"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:contracted-had", "listening"],
        audio: "We'd never met before that night.",
        answers: ["We'd never met before that night.", "We had never met before that night.", "We'd never met before that night"],
        feedback: fb("we'd_never [위네버r]: d가 거의 안 들림.", "we'd NEver MET before that NIGHT", "never가 단서.", "I'd never been abroad.", "외국에 가 본 적이 없었다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:contracted-had", "listening"],
        audio: "By the time I arrived, they'd finished dinner.", options: ["By the time I arrived, they'd finished dinner.", "By the time I arrived, they finished dinner."], answers: ["By the time I arrived, they'd finished dinner."],
        feedback: fb("they'd [데이드] + finished.", "they'd FINished DINner", "'d를 놓치면 순서가 바뀝니다.", "They'd left early.", "그들은 일찍 떠난 뒤였다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:contracted-had", "speaking"],
        target: "I couldn't call you because I'd forgotten my phone.",
        feedback: fb("I'd forgotten [아이드퍼r가튼].", "i COULDn't CALL you because i'd forGOTten my PHONE", "'d는 짧게.", "I'd forgotten his name.", "그의 이름을 잊어버렸었다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:contracted-had", "speaking"],
        target: "She'd been waiting for an hour, and she hadn't eaten anything.",
        feedback: fb("she'd been [쉬드빈] + HADN'T 강세.", "she'd been WAITing for an HOUR, and she HADN'T EATen ANything", "부정은 강하게.", "He hadn't slept at all.", "그는 한숨도 못 잤었다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 4, passAccuracy: 0.6,
    title: "Tell an anecdote", titleKo: "말하기: 일화 말하기",
    objective: "과거진행형으로 배경을 만들고, 과거형으로 사건을 전개하며, 과거완료로 이전 상황을 설명하는 짧은 일화를 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:narrative-tenses"],
        target: "I was walking home late one night when I realised that someone had been following me.",
        feedback: fb("배경(진행) → 사건(과거) → 이전(과거완료진행).", "i was WALKing home LATE one NIGHT when i REALised that someone had been FOLlowing me", "when으로 장면 전환.", "I was cooking when the doorbell rang.", "요리하고 있는데 초인종이 울렸다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:narrative-tenses"],
        target: "Friend: Something funny happened to you last week? Go on, set the scene!", promptKo: "과거진행형(was / were + -ing)으로 장면을 설정하세요: 어디서 무엇을 하고 있었는지.",
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형 배경" },
        ],
        feedback: fb("배경 = 과거진행형.", "I was sitting in a café, and I was working on my laptop.", "It was raining … 같은 날씨도 좋아요.", "It was a sunny afternoon, and I was waiting for a bus.", "화창한 오후였고, 나는 버스를 기다리고 있었다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:narrative-tenses"],
        target: "Friend: And then what happened?", promptKo: "suddenly / all of a sudden / when과 과거형으로 갑자기 일어난 사건을 말하세요.",
        requirements: [
          { pattern: "\\b(suddenly|all of a sudden|when|just then|at that moment)\\b", label: "전환 표현" },
          { pattern: "\\b\\w+ed\\b|\\b(came|ran|fell|saw|heard|knocked|spilled|spilt|broke|went|took|got|began|started)\\b", label: "과거형 사건" },
        ],
        feedback: fb("전환어 + 과거형 사건.", "Suddenly, a man knocked my coffee all over my laptop.", "이야기를 앞으로 진행.", "All of a sudden, the lights went out.", "갑자기 불이 나갔다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-perfect"],
        target: "Friend: Oh no! Why was that such a disaster?", promptKo: "had + 과거분사로 그 전에 있었던 일을 설명하세요 (예: 저장하지 않았었다).",
        requirements: [
          { pattern: "\\b(had|'d|hadn't|had not) (just |already |never |not )?\\w+(ed|en|t|wn|ne|ght)\\b|\\b(had|'d|hadn't) (just |already |never )?(saved|spent|written|done|made|lost|forgotten|been|left|sent|bought|finished)\\b", label: "과거완료" },
        ],
        feedback: fb("이전 상황 = 과거완료.", "Because I hadn't saved my essay, and I'd been writing it for six hours!", "hadn't + p.p.", "I had just bought it the day before.", "바로 전날 산 거였어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:eventually"],
        target: "Friend: What a story! So how did it end?", promptKo: "In the end / Eventually / Luckily 등으로 결말을 말하고, 마지막에 느낀 점을 한 문장 덧붙이세요.",
        requirements: [
          { pattern: "\\b(in the end|eventually|luckily|fortunately|finally|in the end)\\b", label: "결말 표현" },
        ],
        feedback: fb("결말 + 감정.", "In the end, the man paid to fix my laptop, and we actually became friends!", "결말은 과거형.", "Eventually, everything was fine.", "결국 모든 게 괜찮았다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Dramatic verbs", titleKo: "극적인 동사",
    objective: "이야기를 생생하게 만드는 동사(grab, rush, stare, scream, glance, collapse)를 익히고 평범한 동사와 바꿔 씁니다.",
    vocabIds: ["grab", "rush", "stare", "scream", "glance", "collapse"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:glance", "vocab:stare"], prompt: "She ___ at her watch for a second and then left.",
        options: [
          { text: "glanced", why: "정답. 짧게 흘끗 봄." },
          { text: "stared", why: "stare는 오래 빤히 보는 것이라 for a second와 맞지 않습니다." },
          { text: "screamed", why: "비명을 질렀다는 뜻입니다." },
        ],
        answer: 0,
        feedback: fb("glance (짧게) ↔ stare (오래).", "She glanced at her watch.", "둘 다 at과 함께.", "He stared at the screen for hours.", "그는 몇 시간 동안 화면을 응시했다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:grab"], sentence: "A man on a bike ___ my bag and disappeared into the crowd.",
        answers: ["grabbed", "snatched"], traps: { grabed: "b를 두 번 써서 grabbed.", took: "틀리진 않지만 이야기를 더 생생하게 만드는 grabbed를 연습해 봅시다." },
        feedback: fb("grab = 낚아채다 (grabbed).", "A man grabbed my bag.", "자음 반복 + ed.", "She grabbed my arm.", "그녀가 내 팔을 붙잡았다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:rush"], sentence: "When he heard the baby crying, he ___ upstairs.",
        answers: ["rushed", "ran", "hurried", "dashed"], traps: { rush: "과거 이야기 → rushed.", walked: "급한 상황이라 rushed가 자연스럽습니다." },
        feedback: fb("rush = 급히 가다.", "He rushed upstairs.", "rush to / into.", "She rushed into the room.", "그녀는 방으로 급히 들어갔다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:stare"], sentence: "Why are you staring to me like that?",
        answers: ["Why are you staring at me like that"],
        feedback: fb("stare at + 대상.", "Why are you staring at me?", "to ✗.", "Stop staring at people!", "사람들 빤히 쳐다보지 마!"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:collapse"], prompt: "'After running 40 km, he collapsed.' What happened?",
        options: [
          { text: "He fell down because he was exhausted.", why: "정답." },
          { text: "He started running faster.", why: "collapse는 쓰러지다입니다. 더 빨리 달렸다는 말과 반대되는 상황입니다." },
          { text: "He shouted loudly.", why: "그것은 scream / shout." },
        ],
        answer: 0,
        feedback: fb("collapse = (지쳐서) 쓰러지다.", "He collapsed with exhaustion.", "건물이 무너지다도 collapse.", "The roof collapsed.", "지붕이 무너졌다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:scream"], ko: "그녀는 거미를 보고 비명을 질렀다.",
        words: ["She", "screamed", "when", "she", "saw", "the", "spider"], answers: ["She screamed when she saw the spider", "When she saw the spider she screamed"],
        feedback: fb("scream = 비명을 지르다.", "She screamed when she saw the spider.", "shout보다 공포·놀람.", "Someone screamed for help.", "누군가 도와 달라고 비명을 질렀다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:grab", "vocab:rush"], source: "그는 열쇠를 움켜쥐고 문밖으로 급히 뛰어나갔다.",
        answers: ["He grabbed his keys and rushed out of the door", "He grabbed his keys and rushed out the door", "He grabbed the keys and rushed out of the door", "He grabbed his keys and rushed out", "He grabbed his keys and ran out of the door", "He grabbed his keys and dashed out of the door"],
        feedback: fb("grab + rush out.", "He grabbed his keys and rushed out of the door.", "out of the door = 문밖으로.", "She grabbed her coat and left.", "그녀는 코트를 집어 들고 나갔다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Past perfect continuous", titleKo: "과거완료진행형",
    objective: "had been + -ing로 과거의 한 시점까지 계속된 활동과 그 기간을 표현하고, 과거완료와 상태 동사의 차이를 구별합니다.",
    grammarTopicId: "past-perfect-continuous",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:past-perfect-continuous"], prompt: "The ground was wet because it ___ all night.",
        options: [
          { text: "had been raining", why: "정답. 밤새 계속된 비가 젖은 땅의 원인." },
          { text: "has been raining", why: "과거 이야기이므로 had." },
          { text: "was rained", why: "rain은 수동태로 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("과거의 결과 + 계속된 원인.", "It had been raining all night.", "all night = 기간.", "His eyes were red. He had been crying.", "그의 눈이 빨갰다. 울고 있었던 것이다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:past-perfect-continuous"], sentence: "We had been ___ (wait) for two hours when the flight was cancelled.",
        answers: ["waiting"], traps: { waited: "had been + -ing.", wait: "had been + -ing." },
        feedback: fb("had been + -ing + for 기간.", "We had been waiting for two hours.", "기간 강조.", "I had been working there for a year.", "나는 거기서 1년째 일하고 있었다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:past-perfect-continuous"], sentence: "I had been knowing him for ten years before we became business partners.",
        answers: ["I had known him for ten years before we became business partners", "I'd known him for ten years before we became business partners"],
        feedback: fb("know = 상태 동사 → 진행형 ✗.", "I had known him for ten years.", "believe, own, like도 마찬가지.", "We had known each other since school.", "우리는 학창 시절부터 알고 지냈었다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:past-perfect-continuous", "grammar:past-perfect"], prompt: "By lunchtime, she ___ five reports.",
        options: [
          { text: "had been writing", why: "다섯 개라는 완료된 수량에는 과거완료를 씁니다." },
          { text: "had written", why: "정답. 결과와 횟수." },
          { text: "was writing", why: "by lunchtime(그때까지 완료)와 맞지 않습니다." },
        ],
        answer: 1,
        feedback: fb("횟수·결과 = had + p.p.", "She had written five reports.", "진행형은 과정·기간.", "She had been writing reports all morning.", "그녀는 오전 내내 보고서를 쓰고 있었다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:past-perfect-continuous"], instruction: "Explain why with 'because' + past perfect continuous.", source: "He was out of breath. (run)",
        answers: ["He was out of breath because he had been running", "He was out of breath because he'd been running"],
        feedback: fb("결과 + because + had been -ing.", "He was out of breath because he had been running.", "out of breath = 숨이 찬.", "She was tired because she had been studying.", "공부를 하고 있어서 그녀는 피곤했다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:past-perfect-continuous"], ko: "그들은 이사하기 전에 부산에 얼마나 살았었어?",
        words: ["How", "long", "had", "they", "been", "living", "in", "Busan", "before", "they", "moved"], answers: ["How long had they been living in Busan before they moved"],
        feedback: fb("How long + had + 주어 + been + -ing?", "How long had they been living in Busan?", "기간을 묻는 질문.", "How long had you been waiting?", "얼마나 기다렸었어?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-perfect-continuous"], source: "그녀는 하루 종일 아기를 돌봐서 지쳐 있었다.",
        answers: ["She was exhausted because she had been looking after the baby all day", "She was exhausted because she'd been looking after the baby all day", "She was tired because she had been looking after the baby all day", "She was exhausted because she had been taking care of the baby all day", "She had been looking after the baby all day, so she was exhausted", "She was exhausted because she had been caring for the baby all day"],
        feedback: fb("결과(과거) + 원인(had been -ing).", "She was exhausted because she had been looking after the baby all day.", "all day = 기간.", "I was hungry because I hadn't been eating well.", "잘 먹지 않고 있어서 배가 고팠다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: a short story extract", titleKo: "읽기: 단편소설 발췌",
    objective: "단편소설의 한 장면을 읽고 서사 시제(과거진행·과거완료·과거완료진행)가 만드는 배경, 순서, 반전을 이해합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:past-perfect-continuous"], passage: STORY, question: "How long had Hana been waiting when the story begins?",
        options: [
          { text: "About ten minutes", why: "10분은 나오지 않습니다. She had been waiting for forty minutes가 기다린 시간입니다." },
          { text: "Forty minutes", why: "정답: 'She had been waiting for forty minutes.'" },
          { text: "Fifty years", why: "50년은 노인이 기차를 탄 기간입니다." },
        ],
        answer: 1,
        feedback: fb("had been waiting for = 그때까지 계속 기다림.", "She had been waiting for forty minutes.", "장면 이전의 계속된 활동.", "I had been waiting for ages.", "한참을 기다리고 있었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:past-perfect"], passage: STORY, question: "What had Hana promised her grandmother?",
        options: [
          { text: "To call her from the station", why: "전화하겠다고 하지 않았습니다. had promised … that 뒤의 home by eleven이 약속입니다." },
          { text: "To be home by eleven", why: "정답: 'she had promised her grandmother that she would be home by eleven.'" },
          { text: "To stay in Seoul", why: "집에 가겠다고 약속했으니 서울에 남는 것은 반대입니다. 서울은 뒤늦은 고민에서 나옵니다." },
        ],
        answer: 1,
        feedback: fb("Earlier that evening + 과거완료 = 플래시백.", "Earlier that evening she had promised …", "would = 과거 시점에서의 미래.", "I had promised to help.", "돕겠다고 약속했었다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "vocab:glance", "vocab:stare"], passage: STORY, question: "Which pair of verbs describes how Hana looked at things?",
        options: [
          { text: "She stared at the board and glanced at her phone.", why: "정답." },
          { text: "She glanced at the board and stared at the old man.", why: "동사가 서로 바뀌었습니다. 안내판은 staring(오래 바라봄), 휴대폰은 glanced(힐끗 봄)입니다." },
          { text: "She screamed and rushed away.", why: "소리치거나 뛰어가지 않았습니다. 본문의 동사 staring at과 glanced at을 찾으세요." },
        ],
        answer: 0,
        feedback: fb("stare (오래) / glance (짧게).", "staring at the departure board … She glanced at her phone.", "동사가 분위기를 만듭니다.", "He glanced around nervously.", "그는 불안하게 주위를 흘끗 둘러보았다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:past-perfect"], passage: STORY, question: "What did Hana discover when she turned back?",
        options: [
          { text: "The man had got on the train before her.", why: "기차는 아직 도착 중이었습니다." },
          { text: "The man had disappeared and left a photograph.", why: "정답: 'The old man had disappeared, and the only thing left behind was an old … photograph.'" },
          { text: "The man was her grandfather's friend.", why: "할아버지의 친구라는 말은 어디에도 없습니다. 확실히 나온 사실은 사라진 노인과 남겨진 사진입니다." },
        ],
        answer: 1,
        feedback: fb("돌아보기 전에 이미 사라짐 = had disappeared.", "The old man had disappeared.", "순서를 분명히 하는 과거완료.", "When I looked again, it had gone.", "다시 봤을 때 그것은 사라지고 없었다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:twist"], passage: STORY, question: "What is the twist at the end of the extract?",
        options: [
          { text: "The train was cancelled.", why: "기차의 불빛이 나타났으므로 취소되지 않았습니다. 반전은 마지막 문장의 grandmother입니다." },
          { text: "The young woman in the photo was Hana's grandmother.", why: "정답." },
          { text: "Hana's phone died.", why: "배터리가 거의 없었을 뿐입니다." },
        ],
        answer: 1,
        feedback: fb("twist = 반전.", "The young woman was her grandmother.", "마지막 문장이 반전.", "The twist surprised everyone.", "그 반전은 모두를 놀라게 했다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:past-perfect"], source: "She couldn't remember where she had seen him before.",
        answers: ["그녀는 전에 그를 어디서 봤는지 기억할 수 없었다", "그녀는 그를 전에 어디서 봤었는지 기억나지 않았다", "그녀는 예전에 그를 어디서 봤는지 기억이 나지 않았다", "그녀는 전에 그를 어디에서 보았는지 기억하지 못했다", "그녀는 그를 어디서 본 적이 있는지 기억할 수 없었다", "전에 그를 어디서 봤는지 그녀는 기억이 안 났다"],
        feedback: fb("had seen = 그 시점 이전에 본 것.", "where she had seen him before", "간접 의문문 + 과거완료.", "I couldn't remember where I had put it.", "그걸 어디 뒀었는지 기억이 안 났다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: a travel mishap", titleKo: "듣기: 여행 중 사고",
    objective: "여행 중 일어난 사고 이야기를 듣고 사건의 순서, 원인(과거완료), 해결 과정을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:narrative-tenses"],
        audio: "We were driving through the mountains in Scotland when the car suddenly stopped.",
        answers: ["We were driving through the mountains in Scotland when the car suddenly stopped", "We were driving through the mountains in Scotland, when the car suddenly stopped"],
        feedback: fb("배경(진행) + when + 사건(과거).", "We were driving … when the car suddenly stopped.", "이야기의 시작.", "We were having lunch when it started to rain.", "점심을 먹고 있는데 비가 오기 시작했다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-perfect"],
        audio: "It turned out that my husband had forgotten to fill up the tank at the last town.", options: ["They had run out of petrol.", "The engine was broken.", "They had a flat tyre."], answers: ["They had run out of petrol."],
        feedback: fb("had forgotten = 그 전에 잊었던 일.", "my husband had forgotten to fill up the tank", "It turned out that = 알고 보니.", "It turned out he had lied.", "알고 보니 그가 거짓말을 했었다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-perfect-continuous"],
        audio: "We'd been walking for nearly two hours, and it was getting dark, when we saw a light in a farmhouse.", options: ["They walked for a long time before finding help.", "They found help immediately.", "They walked during the morning."], answers: ["They walked for a long time before finding help."],
        feedback: fb("we'd been walking for = 그때까지 계속 걸음.", "We'd been walking for nearly two hours", "'d been [드빈].", "We'd been driving all day.", "우리는 하루 종일 운전하고 있었다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:unexpectedly"],
        audio: "Unexpectedly, the farmer invited us in and gave us hot soup.",
        answers: ["Unexpectedly, the farmer invited us in and gave us hot soup", "Unexpectedly the farmer invited us in and gave us hot soup"],
        feedback: fb("unexpectedly = 뜻밖에.", "Unexpectedly, the farmer invited us in.", "invite sb in = 안으로 들이다.", "She invited us in for tea.", "그녀는 차 한잔하라며 우리를 들였다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:narrative-tenses"],
        audio: "Looking back, it was the best night of the whole trip. We still send him a card every Christmas.", options: ["The bad experience became a good memory.", "They never spoke to the farmer again.", "They were angry about the trip."], answers: ["The bad experience became a good memory."],
        feedback: fb("Looking back = 돌이켜 보면 (결말).", "Looking back, it was the best night of the whole trip.", "이야기의 마무리.", "Looking back, it was a great experience.", "돌이켜 보면 좋은 경험이었다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:narrative-tenses", "grammar:past-perfect"],
        target: "Your friend asks: 'Has anything ever gone wrong for you on a trip? Tell me what happened.'", promptKo: "과거진행형으로 배경, 과거형으로 사건, 과거완료(had + p.p.)로 원인이나 이전 상황을 넣어 짧게 말하세요.",
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형 배경" },
          { pattern: "\\b(had|'d|hadn't) (just |already |never |not )?(been|gone|left|lost|forgotten|booked|taken|missed|packed|checked|made|bought|told|closed|seen|done|eaten|run|put|got|given)\\b", label: "과거완료" },
        ],
        feedback: fb("배경 + 사건 + 이전 상황.", "We were checking in at the airport when I realised I had left my passport at home.", "realise + that + 과거완료.", "I was boarding the plane when I noticed I'd lost my ticket.", "비행기에 타려는데 표를 잃어버린 걸 알았다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a narrative essay", titleKo: "쓰기: 서사 에세이",
    objective: "배경 → 사건 → 플래시백 → 절정 → 결말 구조로, 서사 시제와 극적인 동사를 활용해 짧은 이야기를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:narrative-tenses"], prompt: "Which is the best opening sentence for a story?",
        options: [
          { text: "I went to the beach. It was good.", why: "배경이 없고 평범합니다." },
          { text: "It was a stormy night, and the waves were crashing against the rocks.", why: "정답. 과거진행형으로 장면을 생생하게 설정합니다." },
          { text: "I had gone to the beach and I had seen the sea.", why: "과거완료를 불필요하게 씁니다." },
        ],
        answer: 1,
        feedback: fb("시작 = 배경(과거진행형) + 묘사.", "It was a stormy night, and the waves were crashing …", "감각적인 묘사로 독자를 끌어들이세요.", "The sun was setting as we arrived.", "우리가 도착했을 때 해가 지고 있었다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:past-perfect"], sentence: "When I opened the door, I realised that someone broke into the house.",
        answers: ["When I opened the door, I realised that someone had broken into the house", "When I opened the door, I realized that someone had broken into the house", "When I opened the door, I realised someone had broken into the house", "When I opened the door I realised that someone had broken into the house"],
        feedback: fb("문을 열기 전의 일 → had broken.", "I realised that someone had broken into the house.", "break – broke – broken.", "I saw that the window had been smashed.", "창문이 깨져 있는 것을 보았다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:narrative-tenses", "grammar:past-perfect", "grammar:past-perfect-continuous"],
        prompt: "Write a short story that ends with the words: '… and I never saw him again.' (10–12 sentences)",
        promptKo: "'… and I never saw him again.'으로 끝나는 짧은 이야기를 10~12문장으로 쓰세요. 과거진행형 배경 한 번, 과거완료(had + p.p.) 한 번, 과거완료진행형(had been -ing) 한 번, 극적인 동사(grab, rush, stare, glance, scream, collapse 중 하나 이상), 전환어(suddenly / at that moment / eventually)를 넣고, 마지막 문장은 주어진 문장으로 끝내세요.",
        minWords: 110,
        requirements: [
          { pattern: "\\b(was|were) \\w+ing\\b", label: "과거진행형 배경" },
          { pattern: "\\b(had|'d|hadn't) (just |already |never |not )?(\\w+ed|been|gone|left|lost|forgotten|seen|met|taken|written|known|given|done|made|told|found|spoken)\\b(?! \\w+ing)", label: "과거완료" },
          { pattern: "\\b(had|'d) been \\w+ing\\b", label: "과거완료진행형" },
          { pattern: "\\b(grab|grabbed|rush|rushed|stare|stared|staring|glance|glanced|scream|screamed|collapse|collapsed)\\b", label: "극적인 동사" },
          { pattern: "\\b(suddenly|at that moment|all of a sudden|eventually|just then)\\b", label: "전환어" },
          { pattern: "and I never saw him again\\.?\\s*$", label: "주어진 마지막 문장" },
        ],
        sample: "It was a freezing evening in December, and snow was falling heavily on the streets of Seoul. I was hurrying home from work when I noticed an old man sitting alone at the bus stop. He had been waiting there for a long time, because his hat and shoulders were completely white. I asked him if he needed help. He glanced at me and smiled, but he didn't say a word. Then he took a small wooden box out of his pocket and put it in my hand. I had never seen anything so beautiful. Suddenly, a bus rushed past and covered us both in snow. When I looked up again, the old man was standing, waving goodbye. I opened my mouth to thank him, but he had already turned the corner. I still keep the box on my desk, and I never saw him again.",
        feedback: fb("배경 → 사건 → 플래시백 → 반전 → 결말.", "It was … I was hurrying … He had been waiting … Suddenly … and I never saw him again.", "시제의 역할을 구별하세요.", "In the end, it all made sense.", "결국 모든 것이 이해되었다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Choosing narrative tenses", titleKo: "서사 시제 선택",
    objective: "이야기 속에서 과거형(사건), 과거진행형(배경), 과거완료(이전 사건), 과거완료진행형(그때까지의 과정)을 역할에 맞게 고릅니다.",
    grammarTopicId: "narrative-tenses",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:narrative-tenses"], prompt: "I ___ along the river when I heard someone calling my name.",
        options: [
          { text: "walked", why: "끼어든 사건의 배경 동작은 진행형이 자연스럽습니다." },
          { text: "was walking", why: "정답. 배경 = 과거진행형." },
          { text: "had walked", why: "걷기를 다 끝낸 것이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("배경(진행) + when + 사건(과거).", "I was walking along the river when I heard …", "긴 동작 vs 짧은 사건.", "I was reading when the phone rang.", "책을 읽고 있는데 전화가 울렸다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:narrative-tenses"], sentence: "While we ___ (have) dinner, all the lights went out.",
        answers: ["were having"], traps: { had: "while + 진행형 (배경).", "had had": "불이 나가는 동안 진행 중이던 동작입니다." },
        feedback: fb("while + 과거진행형.", "While we were having dinner, the lights went out.", "have dinner는 진행형 가능.", "While I was sleeping, it snowed.", "내가 자는 동안 눈이 왔다."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:narrative-tenses"], sentence: "I had woken up, I had had a shower, and then I had left for work.",
        answers: ["I woke up, had a shower, and then left for work", "I woke up, had a shower and then left for work", "I woke up, I had a shower, and then I left for work", "I woke up, had a shower, and then I left for work"],
        feedback: fb("순서대로 말하는 사건 = 과거형.", "I woke up, had a shower and then left.", "과거완료 남용 ✗.", "I got up, got dressed and went out.", "일어나서 옷을 입고 나갔다."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:narrative-tenses"], prompt: "It was Minho, my old friend. We ___ for ten years.",
        options: [
          { text: "didn't speak", why: "그 시점 이전 10년간의 일이므로 과거완료가 필요합니다." },
          { text: "hadn't spoken", why: "정답. 플래시백." },
          { text: "weren't speaking", why: "10년 동안의 기간을 표현하지 못합니다." },
        ],
        answer: 1,
        feedback: fb("플래시백 = 과거완료.", "We hadn't spoken for ten years.", "for + 기간.", "We hadn't met since school.", "학교 졸업 후로 만난 적이 없었다."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:narrative-tenses"], instruction: "Combine with 'when'. Use the past continuous for the background.", source: "I cross the road. A car nearly hits me.",
        answers: ["I was crossing the road when a car nearly hit me", "When I was crossing the road, a car nearly hit me", "When I was crossing the road a car nearly hit me"],
        feedback: fb("배경(진행) + when + 사건(과거).", "I was crossing the road when a car nearly hit me.", "hit – hit – hit.", "I was leaving when she arrived.", "내가 나가려는데 그녀가 도착했다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:narrative-tenses"], ko: "문을 열었을 때 나는 누군가 내 방에 들어왔었다는 걸 알았다.",
        words: ["When", "I", "opened", "the", "door", "I", "knew", "someone", "had", "been", "in", "my", "room"], answers: ["When I opened the door I knew someone had been in my room", "When I opened the door, I knew someone had been in my room"],
        feedback: fb("나중 사건(과거) + 이전 사건(과거완료).", "When I opened the door, I knew someone had been in my room.", "had been = 와 있었다.", "I knew he had lied.", "그가 거짓말을 했다는 걸 알았다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:narrative-tenses"], source: "비가 내리고 있었고, 우리는 한 시간째 버스를 기다리고 있었다.",
        answers: ["It was raining, and we had been waiting for the bus for an hour", "It was raining and we had been waiting for the bus for an hour", "It was raining, and we'd been waiting for the bus for an hour", "It was raining, and we had been waiting for an hour for the bus", "It was raining and we'd been waiting for the bus for an hour"],
        feedback: fb("배경(과거진행) + 그때까지의 기간(과거완료진행).", "It was raining, and we had been waiting for the bus for an hour.", "두 시제를 함께.", "It was late, and I had been working for hours.", "늦은 시간이었고, 나는 몇 시간째 일하고 있었다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 1 exam", titleKo: "1단원 시험",
    objective: "B2 1단원의 서사 어휘, 극적인 동사, 과거완료, 과거완료진행형, 서사 시제 선택, had 축약, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:past-perfect"], sentence: "By the time I got to the party, most people ___ (go) home.",
        answers: ["had gone", "had left"], traps: { went: "도착 전에 이미 간 것 → had gone.", "have gone": "과거 기준 → had gone." },
        feedback: fb("by the time + 과거, 주절 = 과거완료.", "Most people had gone home.", "go – went – gone.", "By the time we arrived, the show had started.", "우리가 도착했을 때 공연은 이미 시작했다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:past-perfect-continuous"], prompt: "Her hands were covered in paint. She ___ the fence.",
        options: [
          { text: "had been painting", why: "정답. 결과(페인트)의 원인이 된 계속된 활동." },
          { text: "has painted", why: "기준 시점이 과거(were covered)이므로 has가 아니라 had를 써야 합니다." },
          { text: "was painted", why: "was painted는 그녀가 페인트칠을 '당했다'는 수동태가 됩니다. 칠한 사람이므로 능동이어야 합니다." },
        ],
        answer: 0,
        feedback: fb("과거의 흔적 + had been -ing.", "She had been painting the fence.", "증거 → 원인.", "He was sweating. He had been running.", "그는 땀을 흘리고 있었다. 달리고 있었던 것이다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:narrative-tenses"], sentence: "While I walked home, I was seeing an accident.",
        answers: ["While I was walking home, I saw an accident", "While I was walking home I saw an accident", "I saw an accident while I was walking home"],
        feedback: fb("while + 진행형, 짧은 사건 = 과거형.", "While I was walking home, I saw an accident.", "see는 진행형 ✗.", "While I was waiting, I saw a friend.", "기다리는 동안 친구를 보았다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:stare"], sentence: "Everyone ___ at him when he walked in wearing a gorilla costume.",
        answers: ["stared", "looked"], traps: { glanced: "모두가 놀라서 계속 본 상황이므로 stared.", stares: "과거 이야기 → stared." },
        feedback: fb("stare at = 빤히 쳐다보다.", "Everyone stared at him.", "stare in disbelief = 믿기지 않아 쳐다보다.", "She stared at me in shock.", "그녀는 충격받은 얼굴로 나를 쳐다봤다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:anecdote"], prompt: "Which is an ANECDOTE?",
        options: [
          { text: "A short, interesting story about something that really happened", why: "정답." },
          { text: "A long novel with many characters", why: "긴 소설이 아니라 실제로 있었던 짧은 이야기가 anecdote(일화)입니다." },
          { text: "A medicine for poison", why: "그것은 antidote." },
        ],
        answer: 0,
        feedback: fb("anecdote = 짧은 실화.", "tell an anecdote", "antidote와 혼동 주의.", "He's full of funny anecdotes.", "그는 재미있는 일화를 많이 안다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:past-perfect"], instruction: "Join with 'because' and use the past perfect.", source: "She didn't recognise me. I cut my hair very short.",
        answers: ["She didn't recognise me because I had cut my hair very short", "She didn't recognize me because I had cut my hair very short", "She didn't recognise me because I'd cut my hair very short", "She didn't recognize me because I'd cut my hair very short"],
        feedback: fb("원인(먼저) = had cut.", "She didn't recognise me because I had cut my hair.", "cut – cut – cut.", "He didn't know me because I had grown a beard.", "내가 턱수염을 길러서 그는 나를 몰라봤다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:contracted-had"],
        audio: "When I called her, she'd gone to bed.", options: ["When I called her, she'd gone to bed.", "When I called her, she'd go to bed."], answers: ["When I called her, she'd gone to bed."],
        feedback: fb("'d + gone = had.", "she'd GONE to BED", "'d + go = would.", "She'd already gone.", "그녀는 이미 가 버린 뒤였다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: STORY, question: "What does the old man say about the train?",
        options: [
          { text: "He has been taking it for fifty years.", why: "정답: 'I've been taking this train for fifty years.'" },
          { text: "He has never taken it before.", why: "I've been taking this train for fifty years라고 했으니 처음 탄다는 말과 반대입니다." },
          { text: "It is always on time.", why: "'It always is (late)'라고 했습니다." },
        ],
        answer: 0,
        feedback: fb("대화 속 현재완료진행 (지금까지 계속).", "I've been taking this train for fifty years.", "대화는 말한 그대로의 시제.", "I've been coming here for years.", "나는 몇 년째 여기 오고 있다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:contracted-had", "speaking"],
        target: "By the time we'd found a taxi, the concert had already started.",
        feedback: fb("we'd found + had already started.", "by the TIME we'd FOUND a TAXi, the CONcert had alREADy STARTed", "'d는 짧고 약하게.", "We'd missed the start.", "우리는 시작을 놓친 뒤였다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:past-perfect-continuous", "grammar:narrative-tenses"], source: "구급차가 도착했을 때 우리는 30분째 기다리고 있었다.",
        answers: ["When the ambulance arrived, we had been waiting for thirty minutes", "When the ambulance arrived, we had been waiting for 30 minutes", "When the ambulance arrived, we'd been waiting for thirty minutes", "We had been waiting for thirty minutes when the ambulance arrived", "We had been waiting for half an hour when the ambulance arrived", "When the ambulance arrived, we had been waiting for half an hour", "By the time the ambulance arrived, we had been waiting for thirty minutes"],
        feedback: fb("나중 사건(과거) + 그때까지의 기간(had been -ing).", "When the ambulance arrived, we had been waiting for thirty minutes.", "for + 기간.", "We had been driving for hours when we found a hotel.", "몇 시간째 운전하다가 호텔을 찾았다."),
      },
    ],
  },
];
