import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b2-u2";

const HISTORY =
  "Near misses: two moments that changed history\nThe mould that saved millions\nIn the summer of 1928, the Scottish scientist Alexander Fleming went on holiday and left a pile of dishes of bacteria on a bench in his laboratory. When he came back in September, he noticed that a mould had grown on one of the dishes, and the bacteria around it had died. Fleming realised that the mould was producing a substance that killed bacteria. He called it penicillin. If Fleming had cleaned his laboratory before his holiday, he might never have made the discovery. Years later, other scientists developed penicillin into a medicine, and it has since saved millions of lives.\nThe man who didn't press the button\nOn 26 September 1983, Stanislav Petrov was on duty at a Soviet early-warning centre near Moscow. Shortly after midnight, the computer system reported that the United States had launched missiles. Petrov's job was to report the attack to his commanders. However, he felt that something was wrong: a real attack would probably have involved hundreds of missiles, not just five. He decided to report it as a false alarm. He was right – the system had made a mistake. Many historians believe that if Petrov had followed the rules, the consequences could have been catastrophic.\nBoth stories show how much can depend on a single decision – or a single forgotten dish.";

export const b2Unit2: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Turning points", titleKo: "전환점 어휘",
    objective: "인생의 중요한 순간과 선택을 말하는 단어(decision, consequence, crossroads, life-changing, hindsight, reconsider)를 익힙니다.",
    vocabIds: ["decision", "consequence", "crossroads", "life-changing", "hindsight", "reconsider", "turning-point"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:hindsight"], prompt: "With ___, I can see that leaving university was a mistake.",
        options: [
          { text: "hindsight", why: "정답. 지나고 보니." },
          { text: "consequence", why: "consequence는 결과입니다." },
          { text: "decision", why: "With decision은 성립하지 않는 표현입니다." },
        ],
        answer: 0,
        feedback: fb("with / in hindsight = 지나고 보니.", "With hindsight, I can see it was a mistake.", "foresight = 선견지명.", "In hindsight, we should have waited.", "지나고 보니 기다렸어야 했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:decision"], sentence: "It took me weeks to ___ a decision about the job offer.",
        answers: ["make", "reach"], traps: { do: "make a decision (do ✗).", take: "영국 영어에서도 쓰이지만 make a decision이 가장 일반적입니다." },
        feedback: fb("make a decision.", "It took me weeks to make a decision.", "a snap decision = 즉흥적인 결정.", "I made a quick decision.", "빠르게 결정했다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:crossroads"], sentence: "After ten years in banking, I was at a ___: stay safe or start my own business.",
        answers: ["crossroads", "turning point"], traps: { crossroad: "단수도 crossroads.", coincidence: "우연의 일치라는 뜻입니다." },
        feedback: fb("at a crossroads = 기로에 서다.", "I was at a crossroads.", "a crossroads (단수에도 -s).", "Our relationship was at a crossroads.", "우리 관계는 기로에 있었다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:consequence"], sentence: "He didn't think about the consequence of quitting so suddenly, and now he has no income.",
        answers: ["He didn't think about the consequences of quitting so suddenly, and now he has no income", "He did not think about the consequences of quitting so suddenly, and now he has no income"],
        feedback: fb("the consequences of + 명사/-ing (보통 복수).", "the consequences of quitting", "face the consequences = 대가를 치르다.", "Actions have consequences.", "행동에는 결과가 따른다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:reconsider"], prompt: "'We'd ask you to reconsider.' What does the speaker want?",
        options: [
          { text: "To think again about a decision", why: "정답." },
          { text: "To remember something", why: "remember와 다릅니다." },
          { text: "To agree immediately", why: "다시 생각해 달라는 것입니다." },
        ],
        answer: 0,
        feedback: fb("reconsider = 재고하다.", "Please reconsider your decision.", "re- = 다시.", "She reconsidered and stayed.", "그녀는 다시 생각해 보고 남았다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:life-changing"], ko: "그 여행은 인생을 바꾼 경험이었다.",
        words: ["The", "trip", "was", "a", "life-changing", "experience"], answers: ["The trip was a life-changing experience"],
        feedback: fb("life-changing + 명사.", "The trip was a life-changing experience.", "하이픈 주의.", "It was a life-changing moment.", "인생을 바꾼 순간이었다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:turning-point", "vocab:decision"], source: "그 결정이 내 인생의 전환점이었다.",
        answers: ["That decision was the turning point in my life", "That decision was a turning point in my life", "That decision was the turning point of my life", "That decision was a turning point of my life", "The decision was a turning point in my life", "The decision was the turning point in my life"],
        feedback: fb("a turning point in my life.", "That decision was a turning point in my life.", "in / of 둘 다 가능.", "University was a turning point for me.", "대학이 나에게 전환점이었다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "Third conditional", titleKo: "3차 조건문",
    objective: "If + had p.p., would / could / might have p.p.로 과거 사실의 반대를 상상하고, 실제로 일어난 일을 파악합니다.",
    grammarTopicId: "third-conditional",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:third-conditional"], prompt: "If I had left five minutes earlier, I ___ the train.",
        options: [
          { text: "would catch", why: "과거의 가정이므로 would have + p.p." },
          { text: "would have caught", why: "정답." },
          { text: "had caught", why: "주절에는 would have." },
        ],
        answer: 1,
        feedback: fb("If + had p.p., would have p.p.", "I would have caught the train.", "실제: 기차를 놓쳤다.", "If I'd known, I would have come.", "알았더라면 왔을 텐데."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:third-conditional"], sentence: "If you ___ (tell) me about the problem, I would have helped you.",
        answers: ["had told"], traps: { "would have told": "if절에는 would를 쓰지 않습니다.", told: "과거의 가정 → had told." },
        feedback: fb("if절 = had + p.p.", "If you had told me …", "축약 If you'd told me.", "If she had asked, I'd have said yes.", "그녀가 물었다면 그러겠다고 했을 텐데."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:third-conditional"], sentence: "If I would have known about the party, I would have gone.",
        answers: ["If I had known about the party, I would have gone", "If I'd known about the party, I would have gone", "If I had known about the party, I'd have gone", "If I'd known about the party, I'd have gone"],
        feedback: fb("if절에 would have ✗.", "If I had known about the party, I would have gone.", "가장 흔한 실수.", "If I had seen you, I would have said hello.", "너를 봤다면 인사했을 텐데."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:third-conditional"], prompt: "'If it hadn't rained, we would have gone to the beach.' What actually happened?",
        options: [
          { text: "It didn't rain, and they went to the beach.", why: "실제와 반대로 해석했습니다." },
          { text: "It rained, and they didn't go to the beach.", why: "정답. 3차 조건문은 실제와 반대." },
          { text: "It rained, but they went to the beach.", why: "그렇게 말하지 않았습니다." },
        ],
        answer: 1,
        feedback: fb("부정 ↔ 긍정을 뒤집으면 현실.", "hadn't rained → It rained.", "독해의 핵심.", "If he had studied, he would have passed. → He didn't study.", "공부했다면 합격했을 텐데 → 공부하지 않았다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:third-conditional"], instruction: "Write one third conditional sentence.", source: "I didn't set an alarm, so I missed the interview.",
        answers: ["If I had set an alarm, I wouldn't have missed the interview", "If I'd set an alarm, I wouldn't have missed the interview", "If I had set an alarm, I would not have missed the interview", "I wouldn't have missed the interview if I had set an alarm", "If I had set an alarm I wouldn't have missed the interview"],
        feedback: fb("didn't → had, missed → wouldn't have missed.", "If I had set an alarm, I wouldn't have missed the interview.", "set – set – set.", "If I had checked, I wouldn't have got lost.", "확인했다면 길을 잃지 않았을 텐데."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:third-conditional"], ko: "우리가 더 일찍 물어봤다면 그들이 허락했을지도 모른다.",
        words: ["If", "we", "had", "asked", "earlier", "they", "might", "have", "said", "yes"], answers: ["If we had asked earlier they might have said yes", "If we had asked earlier, they might have said yes"],
        feedback: fb("might have = 어쩌면 ~했을지도.", "If we had asked earlier, they might have said yes.", "확신의 정도: would > could > might.", "It might have worked.", "잘 됐을지도 몰라."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:third-conditional"], source: "그녀가 그 버스를 놓치지 않았다면 남편을 만나지 못했을 것이다.",
        answers: ["If she hadn't missed the bus, she wouldn't have met her husband", "If she had not missed the bus, she would not have met her husband", "If she hadn't missed that bus, she wouldn't have met her husband", "She wouldn't have met her husband if she hadn't missed the bus", "If she hadn't missed the bus she wouldn't have met her husband"],
        feedback: fb("부정 + 부정 = 실제는 둘 다 일어남.", "If she hadn't missed the bus, she wouldn't have met her husband.", "실제: 버스를 놓쳤고 남편을 만났다.", "If I hadn't moved, I wouldn't have met you.", "이사 오지 않았다면 너를 못 만났을 거야."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 4, passAccuracy: 0.6,
    title: "Pronunciation: would have", titleKo: "발음: would have 약형",
    objective: "would have, should have, could have를 [우더브], [슈더브], [쿠더브]로 약하게 말하고, 듣기에서 과거분사로 have를 알아차립니다.",
    pronunciationId: "would-have-weak",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:would-have-weak"], prompt: "How is 'should have' usually pronounced in natural speech?",
        options: [
          { text: "[슈드 해브]", why: "또박또박 말하면 부자연스럽습니다." },
          { text: "[슈더브]", why: "정답. /ˈʃʊdəv/." },
          { text: "[슈드]", why: "have가 완전히 사라지지는 않습니다." },
        ],
        answer: 1,
        feedback: fb("should have → should've /ˈʃʊdəv/.", "you SHOULD've TOLD me", "h 탈락 + 약모음.", "I could've helped.", "도와줄 수도 있었는데."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:would-have-weak"], prompt: "A friend writes: 'You should of told me!' What is wrong?",
        options: [
          { text: "Nothing. It's correct.", why: "of는 have의 약형 발음을 잘못 적은 것입니다." },
          { text: "It should be 'should have'.", why: "정답." },
          { text: "It should be 'should had'.", why: "조동사 뒤에는 have." },
        ],
        answer: 1,
        feedback: fb("should of ✗ → should have / should've.", "You should have told me!", "원어민도 하는 철자 실수.", "I would have come.", "왔을 텐데."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:would-have-weak", "listening"],
        audio: "I would've helped if you'd asked.",
        answers: ["I would've helped if you'd asked.", "I would have helped if you had asked.", "I would have helped if you'd asked.", "I would've helped if you had asked"],
        feedback: fb("would've [우더브] + you'd [유드].", "i WOULD've HELPED if you'd ASKED", "과거분사가 단서.", "I'd have gone with you.", "너랑 같이 갔을 텐데."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:would-have-weak", "listening"],
        audio: "We could've won the match.", options: ["We could've won the match.", "We could win the match."], answers: ["We could've won the match."],
        feedback: fb("could've won (과거) vs could win (현재·미래).", "we COULD've WON the MATCH", "won [원] = 과거분사.", "We could've been champions.", "우리가 챔피언이 될 수도 있었는데."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:would-have-weak", "speaking"],
        target: "If I'd known it was your birthday, I would've bought you a present.",
        feedback: fb("If I'd [이파이드] + would've [우더브].", "if i'd KNOWN it was your BIRTHday, i would've BOUGHT you a PRESent", "과거분사에 강세.", "If I'd known, I would've come.", "알았더라면 왔을 텐데."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:would-have-weak", "speaking"],
        target: "You shouldn't have driven so fast. You could've been killed!",
        feedback: fb("SHOULDn't have [슈든어브] + could've [쿠더브].", "you SHOULDn't have DRIVen so FAST. you could've been KILLED ↗↘!", "놀람·비판 억양.", "You could've hurt yourself!", "다칠 수도 있었어!"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 4, passAccuracy: 0.6,
    title: "Discuss a turning point", titleKo: "말하기: 인생의 전환점",
    objective: "인생의 전환점을 설명하고, 3차 조건문으로 다른 선택을 했다면 어땠을지 상상하며, should have로 돌아보는 의견을 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:third-conditional"],
        target: "If I hadn't taken that job in Busan, I would never have met my wife.",
        feedback: fb("hadn't + p.p. → would never have + p.p.", "if i HADN'T TAKen that JOB in BUsan, i would NEVer have MET my WIFE", "부정 강세.", "If I hadn't gone, I wouldn't have known.", "가지 않았다면 몰랐을 거야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:turning-point"],
        target: "Interviewer: Can you think of a turning point in your life?", promptKo: "a turning point / a life-changing moment / at a crossroads 중 하나를 써서 전환점이 무엇이었는지 과거형으로 설명하세요.",
        requirements: [
          { pattern: "\\b(turning point|life-changing|crossroads|changed my life)\\b", label: "전환점 표현" },
        ],
        feedback: fb("전환점 + 무슨 일이 있었는지.", "The biggest turning point was when I decided to study in Australia.", "when + 과거형.", "Moving to Seoul changed my life.", "서울로 이사한 것이 내 인생을 바꿨다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:third-conditional"],
        target: "Interviewer: How would your life be different if that hadn't happened?", promptKo: "If I hadn't … / If I had …, I would (not) have …로 3차 조건문을 만드세요.",
        requirements: [
          { pattern: "\\bif (I|we|you|he|she|they|my \\w+) (had|'d|hadn't|had not) \\w+", label: "If + had p.p." },
          { pattern: "\\b(would|could|might|wouldn't|couldn't)( not)?('ve| have)\\b|\\b(would|could|might)n't have\\b", label: "would / could / might have" },
        ],
        feedback: fb("If + had p.p., would have p.p.", "If I hadn't gone to Australia, I wouldn't have learned to be independent.", "현실과 반대로.", "If I had stayed, I might have been unhappy.", "남았다면 불행했을지도 몰라."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:should-could-have"],
        target: "Interviewer: Is there anything you think you should have done differently?", promptKo: "I should have / I shouldn't have + 과거분사로 다르게 했어야 할 일을 말하세요.",
        requirements: [
          { pattern: "\\b(should|shouldn't|should not)('ve| have) \\w+", label: "should have + p.p." },
        ],
        feedback: fb("should have = 했어야 했는데.", "I should have saved more money before I left.", "자기 판단.", "I shouldn't have worried so much.", "그렇게 걱정하지 말았어야 했는데."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:hindsight"],
        target: "Interviewer: So, looking back, do you have any regrets?", promptKo: "With hindsight / Looking back / I don't regret / I regret 등으로 최종 생각을 말하세요.",
        requirements: [
          { pattern: "\\b(with hindsight|in hindsight|looking back|I (don't |do not )?regret|no regrets)\\b", label: "돌아보는 표현" },
        ],
        feedback: fb("돌아보며 정리.", "Looking back, I don't regret it at all. It was the best decision I've ever made.", "best decision I've ever made.", "With hindsight, it was worth it.", "지나고 보니 그럴 가치가 있었다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
    title: "Luck and chance", titleKo: "운과 우연",
    objective: "운과 우연을 말하는 단어(luck, fate, coincidence, fortunate, narrowly, by chance)를 익힙니다.",
    vocabIds: ["luck", "fate", "coincidence", "fortunate", "narrowly", "by-chance"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:coincidence"], prompt: "You meet your neighbour on holiday in Rome. You say: 'What a ___!'",
        options: [
          { text: "coincidence", why: "정답. 우연의 일치." },
          { text: "consequence", why: "consequence는 '결과'입니다. 우연한 만남에 놀랄 때는 What a coincidence!라고 합니다." },
          { text: "fortune", why: "What a fortune은 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("What a coincidence! = 이런 우연이!", "What a coincidence!", "co-IN-ci-dence.", "It was pure coincidence.", "순전히 우연이었다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:narrowly"], sentence: "The cyclist ___ avoided the bus. It was only centimetres away.",
        answers: ["narrowly", "just", "barely"], traps: { narrow: "동사를 꾸미므로 부사 narrowly.", nearly: "nearly avoided는 '거의 피했다(못 피함)'라는 반대 뜻입니다." },
        feedback: fb("narrowly avoid = 간신히 피하다.", "He narrowly avoided the bus.", "nearly와 다름.", "We narrowly escaped the fire.", "우리는 간신히 화재를 피했다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:by-chance"], sentence: "I wasn't looking for it. I found this café completely by ___.",
        answers: ["chance", "accident"], traps: { luck: "by chance (by luck은 드뭅니다).", coincidence: "가능하지만 '우연히 발견'에는 by chance가 가장 자연스럽습니다." },
        feedback: fb("by chance = 우연히.", "I found it by chance.", "by a chance ✗.", "We met by chance.", "우리는 우연히 만났다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:luck"], sentence: "It was a pure luck that nobody was hurt.",
        answers: ["It was pure luck that nobody was hurt", "It was just luck that nobody was hurt"],
        feedback: fb("luck은 셀 수 없음 (a ✗).", "It was pure luck.", "a stroke of luck은 가능.", "What a stroke of luck!", "정말 운이 좋았다!"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:fate"], prompt: "'It must have been fate.' The speaker believes ___.",
        options: [
          { text: "it was planned by a person", why: "fate는 사람이 계획한 것이 아닙니다." },
          { text: "it was meant to happen", why: "정답. 운명이었다." },
          { text: "it was a mistake", why: "fate는 '운명'입니다. 실수였다는 뜻은 들어 있지 않습니다." },
        ],
        answer: 1,
        feedback: fb("fate = 운명.", "It must have been fate.", "a twist of fate = 운명의 장난.", "Don't tempt fate.", "괜히 화를 부르지 마."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:fortunate"], ko: "우리는 운 좋게도 마지막 표를 구했다.",
        words: ["We", "were", "fortunate", "to", "get", "the", "last", "tickets"], answers: ["We were fortunate to get the last tickets", "We were fortunate enough to get the last tickets"],
        feedback: fb("be fortunate to + 동사원형.", "We were fortunate to get the last tickets.", "lucky보다 격식.", "Fortunately, it stopped raining.", "다행히 비가 그쳤다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:by-chance", "vocab:coincidence"], source: "우리는 공항에서 우연히 만났다. 정말 신기한 우연이었다.",
        answers: ["We met by chance at the airport. It was an amazing coincidence", "We met by chance at the airport. It was a strange coincidence", "We met by chance at the airport. It was such a coincidence", "We met at the airport by chance. It was an amazing coincidence", "We met by chance at the airport. What a coincidence", "We bumped into each other at the airport. It was an amazing coincidence", "We met by chance at the airport. It was a real coincidence"],
        feedback: fb("by chance + coincidence.", "We met by chance at the airport. It was an amazing coincidence.", "bump into = 우연히 마주치다.", "I bumped into an old friend.", "옛 친구와 우연히 마주쳤다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "should have / could have", titleKo: "should have / could have",
    objective: "should (not) have + p.p.로 과거의 잘못을, could have + p.p.로 놓친 가능성과 피한 위험을, couldn't have로 불가능을 표현합니다.",
    grammarTopicId: "should-could-have",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:should-could-have"], prompt: "We got lost. We ___ a map.",
        options: [
          { text: "should have brought", why: "정답. 가져왔어야 했는데." },
          { text: "should bring", why: "should bring은 앞으로 하라는 조언입니다. 이미 지난 일의 후회는 should have brought입니다." },
          { text: "must have brought", why: "must have는 추측(가져왔음에 틀림없다)." },
        ],
        answer: 0,
        feedback: fb("should have + p.p. = 했어야 했는데.", "We should have brought a map.", "bring – brought – brought.", "I should have listened.", "들었어야 했는데."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:should-could-have"], sentence: "Why didn't you call me? I could ___ (give) you a lift.",
        answers: ["have given"], traps: { give: "과거 가능성 → could have given.", gave: "could have + 과거분사." },
        feedback: fb("could have + p.p. = ~할 수도 있었는데.", "I could have given you a lift.", "give a lift = 태워 주다.", "We could have taken a taxi.", "택시를 탈 수도 있었는데."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:should-could-have"], sentence: "I should have went to the doctor earlier.",
        answers: ["I should have gone to the doctor earlier", "I should've gone to the doctor earlier"],
        feedback: fb("have + 과거분사 gone.", "I should have gone to the doctor earlier.", "went ✗.", "You should have seen it!", "너도 그걸 봤어야 했는데!"),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:should-could-have"], sentence: "You shouldn't have tell him the secret.",
        answers: ["You shouldn't have told him the secret", "You should not have told him the secret"],
        feedback: fb("shouldn't have + p.p.", "You shouldn't have told him.", "tell – told – told.", "I shouldn't have said that.", "그 말 하지 말았어야 했는데."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:should-could-have"], instruction: "Express regret with 'should have'.", source: "I didn't book a table, and now the restaurant is full.",
        answers: ["I should have booked a table", "I should've booked a table", "I should have booked a table, and now the restaurant is full", "I should have booked a table earlier"],
        feedback: fb("didn't + 동사 → should have + p.p.", "I should have booked a table.", "후회 표현.", "We should have left earlier.", "더 일찍 출발했어야 했는데."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:should-could-have"], ko: "너 없이는 해낼 수 없었을 거야.",
        words: ["I", "couldn't", "have", "done", "it", "without", "you"], answers: ["I couldn't have done it without you"],
        feedback: fb("couldn't have + p.p. = 불가능했을 것이다.", "I couldn't have done it without you.", "감사 표현의 단골.", "We couldn't have won without him.", "그가 없었다면 이길 수 없었을 거야."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:should-could-have"], source: "조심해! 사다리에서 떨어질 수도 있었어.",
        answers: ["Be careful! You could have fallen off the ladder", "Be careful! You could've fallen off the ladder", "Careful! You could have fallen off the ladder", "Be careful! You could have fallen from the ladder", "Be careful, you could have fallen off the ladder"],
        feedback: fb("피한 위험 = could have + p.p.", "You could have fallen off the ladder.", "fall – fell – fallen.", "You could have been hurt!", "다칠 수도 있었어!"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
    title: "Reading: near misses in history", titleKo: "읽기: 역사 속 아슬아슬한 순간",
    objective: "역사를 바꾼 두 순간(페니실린 발견, 1983년 핵 경보 오작동)을 읽고 3차 조건문으로 표현된 '만약'과 실제 사실을 구별합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:past-perfect"], passage: HISTORY, question: "What did Fleming notice when he came back from holiday?",
        options: [
          { text: "Someone had cleaned his laboratory.", why: "청소하지 않았기 때문에 발견할 수 있었습니다." },
          { text: "A mould had grown, and the bacteria near it had died.", why: "정답." },
          { text: "All his bacteria had grown bigger.", why: "곰팡이 주변의 세균은 죽었습니다." },
        ],
        answer: 1,
        feedback: fb("had grown / had died = 돌아오기 전에 일어난 일.", "a mould had grown … and the bacteria around it had died", "과거완료로 순서 표현.", "The milk had gone off.", "우유가 상해 있었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:third-conditional"], passage: HISTORY, question: "'If Fleming had cleaned his laboratory before his holiday, he might never have made the discovery.' What does this tell us?",
        options: [
          { text: "Fleming cleaned his laboratory.", why: "3차 조건문은 실제와 반대입니다." },
          { text: "Fleming didn't clean his laboratory, and this helped him make the discovery.", why: "정답." },
          { text: "Fleming never made the discovery.", why: "실제로는 발견했습니다." },
        ],
        answer: 1,
        feedback: fb("3차 조건문 → 실제는 반대.", "If Fleming had cleaned … he might never have made the discovery.", "might have = 어쩌면.", "If I'd been there, I might have helped.", "내가 거기 있었다면 도왔을지도 몰라."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: HISTORY, question: "Why did Petrov think the alarm was false?",
        options: [
          { text: "The computer told him it was a test.", why: "컴퓨터는 공격이라고 보고했습니다. 미사일이 다섯 발뿐인 점을 수상하게 여겼습니다." },
          { text: "A real attack would probably have involved many more missiles.", why: "정답: 'a real attack would probably have involved hundreds of missiles, not just five.'" },
          { text: "His commanders told him to ignore it.", why: "그는 상관에게 보고하지 않았습니다." },
        ],
        answer: 1,
        feedback: fb("would have involved = 가정된 과거.", "a real attack would probably have involved hundreds of missiles", "not just = ~뿐만이 아닌.", "It would have taken hours.", "몇 시간은 걸렸을 것이다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:decision"], passage: HISTORY, question: "What decision did Petrov make?",
        options: [
          { text: "He reported the attack to his commanders.", why: "그것은 규칙이었지만 그는 하지 않았습니다." },
          { text: "He reported it as a false alarm.", why: "정답." },
          { text: "He left the centre.", why: "자리를 떠나지 않았습니다. He decided to 뒤의 report it as a false alarm이 결정입니다." },
        ],
        answer: 1,
        feedback: fb("decide to + 동사원형.", "He decided to report it as a false alarm.", "false alarm = 잘못된 경보.", "It was just a false alarm.", "그냥 오경보였다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:consequence"], passage: HISTORY, question: "What do many historians believe?",
        options: [
          { text: "Petrov should have followed the rules.", why: "규칙대로 했다면 재앙이 될 수 있었다고 했습니다. 따랐어야 한다는 말과 반대입니다." },
          { text: "If he had followed the rules, the results could have been terrible.", why: "정답: 'the consequences could have been catastrophic.'" },
          { text: "The computer system never made mistakes.", why: "시스템이 실수했습니다." },
        ],
        answer: 1,
        feedback: fb("could have been = 그렇게 될 수도 있었다.", "the consequences could have been catastrophic", "catastrophic = 재앙적인.", "It could have been much worse.", "훨씬 더 나쁠 수도 있었다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:decision"], source: "Both stories show how much can depend on a single decision.",
        answers: ["두 이야기는 단 하나의 결정에 얼마나 많은 것이 달려 있을 수 있는지 보여 준다", "두 이야기 모두 하나의 결정에 얼마나 많은 것이 좌우될 수 있는지 보여 준다", "두 이야기는 한 번의 결정에 얼마나 많은 것이 달려 있는지를 보여 준다", "두 이야기 모두 단 한 번의 결정에 얼마나 많은 것이 걸려 있을 수 있는지 보여 준다", "이 두 이야기는 하나의 결정이 얼마나 많은 것을 좌우할 수 있는지 보여 준다", "두 이야기는 단 하나의 결정에 많은 것이 달려 있을 수 있음을 보여 준다"],
        feedback: fb("depend on = ~에 달려 있다.", "how much can depend on a single decision", "how much = 얼마나 많은 것이.", "Everything depends on the weather.", "모든 것이 날씨에 달려 있다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
    title: "Listening: if only I'd known", titleKo: "듣기: 알았더라면",
    objective: "놓친 기회에 대한 이야기를 듣고 후회 표현(if only, should have, wish)과 3차 조건문으로 표현된 실제 상황을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:past-regret-expressions"],
        audio: "If only I'd known how much that flat would be worth today!",
        answers: ["If only I'd known how much that flat would be worth today!", "If only I had known how much that flat would be worth today!", "If only I'd known how much that flat would be worth today"],
        feedback: fb("If only I'd known = 알았더라면!", "If only I'd known …", "worth = ~의 가치가 있는.", "If only I'd bought it!", "그걸 샀더라면!"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:third-conditional"],
        audio: "In 2005, I could have bought it for a hundred million won. If I had bought it, I would have made a fortune.", options: ["She didn't buy the flat.", "She bought the flat and got rich.", "She sold the flat in 2005."], answers: ["She didn't buy the flat."],
        feedback: fb("could have / If I had → 실제로는 안 샀다.", "If I had bought it, I would have made a fortune.", "make a fortune = 큰돈을 벌다.", "He made a fortune in property.", "그는 부동산으로 큰돈을 벌었다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:should-could-have"],
        audio: "My dad told me I should have taken out a loan, but I was too scared of debt.", options: ["Her father thinks she made a mistake.", "Her father gave her a loan.", "She took out a big loan."], answers: ["Her father thinks she made a mistake."],
        feedback: fb("should have taken = 받았어야 했다 (안 받음).", "I should have taken out a loan", "take out a loan = 대출을 받다.", "We took out a loan.", "우리는 대출을 받았다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:hindsight"],
        audio: "But hindsight is a wonderful thing. Nobody knew prices would go up so much.",
        answers: ["But hindsight is a wonderful thing. Nobody knew prices would go up so much", "But hindsight is a wonderful thing, nobody knew prices would go up so much"],
        feedback: fb("Hindsight is a wonderful thing = 지나고 나서야 보이는 법.", "hindsight is a wonderful thing", "go up = 오르다.", "Prices went up again.", "가격이 또 올랐다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:fortunate"],
        audio: "Anyway, I'm fortunate. I've got a job I love and a family I adore, so I really can't complain.", options: ["She feels lucky with her life now.", "She is unhappy with her job.", "She regrets having a family."], answers: ["She feels lucky with her life now."],
        feedback: fb("fortunate = 운이 좋은.", "I'm fortunate … I really can't complain.", "can't complain = 불평할 게 없다.", "I can't complain.", "그럭저럭 괜찮아."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:third-conditional", "grammar:past-regret-expressions"],
        target: "Your friend asks: 'Have you ever missed a great opportunity?'", promptKo: "If only / I wish / should have 중 하나로 후회를 말하고, 3차 조건문(If I had …, I would have …)으로 결과를 상상하세요.",
        requirements: [
          { pattern: "\\b(if only|I wish|should('ve| have)|I regret)\\b", label: "후회 표현" },
          { pattern: "\\bif (I|we|you|he|she|they) (had|'d|hadn't) \\w+[\\s\\S]*\\b(would|could|might)('ve| have|n't have)\\b|\\b(would|could|might)('ve| have|n't have) [\\s\\S]*\\bif (I|we|you|he|she|they) (had|'d|hadn't)\\b", label: "3차 조건문" },
        ],
        feedback: fb("후회 + 3차 조건문.", "Yes. I wish I had accepted a scholarship to study in Canada. If I had gone, I would have learned English much faster.", "결과까지 말하기.", "If only I'd applied! I might have got the job.", "지원했더라면! 그 일을 얻었을지도 몰라."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
    title: "Writing: a reflective paragraph", titleKo: "쓰기: 성찰 문단",
    objective: "과거의 중요한 결정을 돌아보는 성찰 문단을 주제문 → 상황 → 다른 선택의 가정(3차 조건문) → 후회 또는 만족 → 배운 점 순서로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best topic sentence for a reflective paragraph?",
        options: [
          { text: "I went to Canada in 2015.", why: "사실만 있고 성찰의 방향이 없습니다." },
          { text: "Looking back, deciding to study abroad was the most important turning point in my life.", why: "정답. 돌아보는 관점과 주제가 분명합니다." },
          { text: "Canada is a big country.", why: "주제와 관련이 없습니다." },
        ],
        answer: 1,
        feedback: fb("주제문 = 관점 + 주제.", "Looking back, … was the most important turning point in my life.", "Looking back으로 성찰의 시작.", "With hindsight, it was the right choice.", "지나고 보니 옳은 선택이었다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:third-conditional"], sentence: "If I didn't move to Seoul, I would never have found this job.",
        answers: ["If I hadn't moved to Seoul, I would never have found this job", "If I had not moved to Seoul, I would never have found this job", "If I hadn't moved to Seoul, I'd never have found this job"],
        feedback: fb("과거 가정 → hadn't moved.", "If I hadn't moved to Seoul, I would never have found this job.", "시제를 맞추세요.", "If I hadn't met her, I'd never have started painting.", "그녀를 만나지 않았다면 그림을 시작하지 않았을 거야."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:third-conditional", "grammar:should-could-have", "grammar:past-regret-expressions"],
        prompt: "Write a reflective paragraph about an important decision you made (9–11 sentences).",
        promptKo: "당신이 내린 중요한 결정을 돌아보는 성찰 문단을 9~11문장으로 쓰세요. Looking back / With hindsight로 시작하는 주제문, 3차 조건문(If I had / hadn't …, I would / wouldn't have …) 한 번 이상, should have 또는 could have 한 번, 후회 표현(I wish / If only / I regret / I don't regret) 한 번, 결론(Overall / All in all / In the end)을 넣으세요.",
        minWords: 110,
        requirements: [
          { pattern: "\\b(looking back|with hindsight|in hindsight)\\b", label: "돌아보는 주제문" },
          { pattern: "\\bif (I|we) (had|'d|hadn't|had not) \\w+[^.]*\\b(would|could|might)('ve| have|n't have| not have| never have)\\b", label: "3차 조건문" },
          { pattern: "\\b(should|could|shouldn't|couldn't)('ve| have) \\w+", label: "should / could have" },
          { pattern: "\\b(I wish|if only|I regret|I don't regret|I do not regret|no regrets)\\b", label: "후회 표현" },
          { pattern: "\\b(overall|all in all|in the end|to sum up)\\b", label: "결론" },
        ],
        sample: "Looking back, choosing to leave my safe office job and become a nurse was the most important decision of my life. At the time, many people told me I was making a mistake. My parents were worried because I had already spent four years building a career in marketing. If I hadn't listened to my heart, I would have stayed in a job that made me unhappy. I should have made the change earlier, because I wasted two years feeling bored at my desk. Of course, the first year of retraining was very hard, and I could have given up many times. However, if I had quit, I would never have discovered how much I enjoy helping people. I sometimes wish I had saved more money before I started, but I don't regret the decision itself. All in all, this experience taught me that it is never too late to change direction.",
        feedback: fb("주제문 → 상황 → 가정 → 후회/만족 → 결론.", "Looking back … If I hadn't … I should have … I don't regret … All in all …", "다양한 후회 표현을 섞어 쓰세요.", "It taught me to trust myself.", "그것은 나 자신을 믿는 법을 가르쳐 주었다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
    title: "Regret with wish + past perfect", titleKo: "과거 후회 표현",
    objective: "wish / if only + 과거완료, regret + (not) -ing, should have, It's a pity로 과거의 후회를 다양한 강도와 격식으로 표현합니다.",
    grammarTopicId: "past-regret-expressions",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:past-regret-expressions"], prompt: "I regret ___ harder at school.",
        options: [
          { text: "not to study", why: "regret 뒤에는 -ing." },
          { text: "not studying", why: "정답. regret not + -ing." },
          { text: "didn't study", why: "regret 바로 뒤에 과거형 동사는 오지 않습니다." },
        ],
        answer: 1,
        feedback: fb("regret (not) + -ing.", "I regret not studying harder.", "that절도 가능: I regret that I didn't study.", "I regret saying that.", "그 말을 한 걸 후회한다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:past-regret-expressions"], sentence: "If only I ___ (not / sell) my old guitar! It's worth a fortune now.",
        answers: ["hadn't sold", "had not sold"], traps: { "didn't sell": "과거 후회 → 과거완료 hadn't sold.", "wouldn't sell": "자기 자신의 과거 행동 → hadn't sold." },
        feedback: fb("If only + hadn't + p.p.", "If only I hadn't sold my guitar!", "sell – sold – sold.", "If only we hadn't moved!", "이사하지 않았더라면!"),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:past-regret-expressions"], sentence: "I wish I would have taken more photos on our trip.",
        answers: ["I wish I had taken more photos on our trip", "I wish I'd taken more photos on our trip"],
        feedback: fb("wish + had p.p. (would have ✗).", "I wish I had taken more photos.", "take – took – taken.", "I wish I'd brought my camera.", "카메라를 가져올걸."),
      },
      {
        id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:past-regret-expressions"], prompt: "Which sentence sounds most like a JUDGEMENT (the speaker thinks it was the wrong choice)?",
        options: [
          { text: "I wish I had saved more.", why: "감정(아쉬움)에 초점이 있습니다." },
          { text: "I should have saved more.", why: "정답. 판단·자기 비판." },
          { text: "It's a pity I didn't save more.", why: "상황에 대한 유감입니다." },
        ],
        answer: 1,
        feedback: fb("should have = 판단 / wish = 감정.", "I should have saved more.", "상대에게 쓰면 비판이 될 수 있음.", "You should have asked.", "물어봤어야지."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:past-regret-expressions"], instruction: "Rewrite with 'I regret'.", source: "I wish I hadn't shouted at my brother.",
        answers: ["I regret shouting at my brother", "I regret that I shouted at my brother", "I regret having shouted at my brother"],
        feedback: fb("wish I hadn't + p.p. → regret + -ing.", "I regret shouting at my brother.", "having + p.p.도 가능(격식).", "I regret losing my temper.", "화를 낸 걸 후회한다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:past-regret-expressions"], ko: "우리가 연락을 이어 가지 못한 게 아쉽다.",
        words: ["It's", "a", "shame", "we", "didn't", "keep", "in", "touch"], answers: ["It's a shame we didn't keep in touch"],
        feedback: fb("It's a shame / pity (that) + 과거형.", "It's a shame we didn't keep in touch.", "keep in touch = 연락하고 지내다.", "It's a pity you missed it.", "네가 그걸 놓쳐서 아쉽다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-regret-expressions"], source: "할아버지와 더 많은 시간을 보냈더라면 좋았을 텐데.",
        answers: ["I wish I had spent more time with my grandfather", "I wish I'd spent more time with my grandfather", "If only I had spent more time with my grandfather", "If only I'd spent more time with my grandfather", "I regret not spending more time with my grandfather", "I should have spent more time with my grandfather"],
        feedback: fb("wish + had + p.p.", "I wish I had spent more time with my grandfather.", "spend – spent – spent.", "I wish I'd called him more often.", "그에게 더 자주 전화할걸."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
    title: "Unit 2 exam", titleKo: "2단원 시험",
    objective: "B2 2단원의 전환점·운 어휘, 3차 조건문, should / could have, 과거 후회 표현, would have 약형, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:third-conditional"], sentence: "If we had played better, we ___ (win) the final.",
        answers: ["would have won", "could have won", "might have won"], traps: { "would win": "과거 가정 → would have won.", "had won": "주절은 would have + p.p." },
        feedback: fb("주절 = would have + p.p.", "we would have won the final", "win – won – won.", "We could have won.", "이길 수도 있었는데."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:should-could-have"], prompt: "You drove through a red light! You ___ an accident.",
        options: [
          { text: "could have caused", why: "정답. 다행히 피한 위험." },
          { text: "should have caused", why: "사고를 냈어야 했다는 이상한 뜻이 됩니다." },
          { text: "could cause", why: "이미 지나간 일입니다." },
        ],
        answer: 0,
        feedback: fb("피한 위험 = could have + p.p.", "You could have caused an accident.", "should have와 구별.", "You could have been injured.", "다칠 수도 있었어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:third-conditional"], sentence: "If she would have asked me, I would have helped her.",
        answers: ["If she had asked me, I would have helped her", "If she'd asked me, I would have helped her", "If she had asked me, I'd have helped her"],
        feedback: fb("if절 = had + p.p.", "If she had asked me, I would have helped her.", "if절에 would ✗.", "If they'd called, we'd have waited.", "그들이 전화했다면 기다렸을 텐데."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:coincidence"], sentence: "It's no ___ that the best students are also the ones who ask the most questions.",
        answers: ["coincidence", "accident"], traps: { consequence: "It's no coincidence that = ~은 우연이 아니다.", chance: "It's no coincidence가 고정 표현입니다." },
        feedback: fb("It's no coincidence that … = 우연이 아니다.", "It's no coincidence that …", "co-IN-ci-dence.", "What a coincidence!", "이런 우연이!"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:narrowly"], prompt: "'Our team narrowly lost.' What happened?",
        options: [
          { text: "We lost by a very small margin.", why: "정답. 아깝게 졌다." },
          { text: "We lost very badly.", why: "narrowly는 '아슬아슬하게'입니다. 크게 졌다는 말과 반대입니다." },
          { text: "We almost lost but won.", why: "lost이므로 졌습니다." },
        ],
        answer: 0,
        feedback: fb("narrowly = 아슬아슬하게.", "We narrowly lost the final.", "narrowly win = 간신히 이기다.", "She narrowly missed the bus.", "그녀는 아슬아슬하게 버스를 놓쳤다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:third-conditional"], instruction: "Write one third conditional sentence.", source: "He didn't wear a helmet, so he was badly hurt.",
        answers: ["If he had worn a helmet, he wouldn't have been badly hurt", "If he'd worn a helmet, he wouldn't have been badly hurt", "If he had worn a helmet, he wouldn't have been so badly hurt", "If he had worn a helmet, he would not have been badly hurt", "He wouldn't have been badly hurt if he had worn a helmet"],
        feedback: fb("didn't wear → had worn, was hurt → wouldn't have been hurt.", "If he had worn a helmet, he wouldn't have been badly hurt.", "wear – wore – worn.", "If I'd worn a coat, I wouldn't have been cold.", "코트를 입었다면 춥지 않았을 텐데."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:would-have-weak"],
        audio: "I would've called, but my phone died.", options: ["I would've called, but my phone died.", "I would call, but my phone died."], answers: ["I would've called, but my phone died."],
        feedback: fb("would've called [우더브콜드].", "i WOULD've CALLED", "과거분사 called가 단서.", "I would've come.", "왔을 텐데."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: HISTORY, question: "What happened to penicillin after Fleming's discovery?",
        options: [
          { text: "It was forgotten.", why: "잊힌 것이 아니라 다른 과학자들이 약으로 개발해 수백만 명을 살렸습니다." },
          { text: "Other scientists developed it into a medicine that has saved millions.", why: "정답." },
          { text: "Fleming sold it to the Soviet Union.", why: "소련은 다음 이야기(Petrov)에 나옵니다. Fleming이 팔았다는 말은 없습니다." },
        ],
        answer: 1,
        feedback: fb("develop A into B = A를 B로 발전시키다.", "other scientists developed penicillin into a medicine", "has since saved = 그 이후로 구해 왔다.", "It has saved many lives.", "그것은 많은 생명을 구했다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:would-have-weak", "speaking"],
        target: "With hindsight, I should've reconsidered, but I couldn't have known.",
        feedback: fb("should've [슈더브] + COULDn't have [쿠든어브].", "with HINDsight, i should've reconSIDered, but i COULDn't have KNOWN", "부정 강세.", "I couldn't have known.", "알 수가 없었어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:third-conditional", "vocab:by-chance"], source: "그날 우연히 그 카페에 가지 않았다면 우리는 절대 만나지 못했을 거야.",
        answers: ["If I hadn't gone to that café by chance that day, we would never have met", "If I hadn't gone to that cafe by chance that day, we would never have met", "If I had not gone to that café by chance that day, we would never have met", "If I hadn't gone to that café by chance that day, we'd never have met", "We would never have met if I hadn't gone to that café by chance that day", "If I hadn't happened to go to that café that day, we would never have met", "If I hadn't gone to that café by chance that day, we never would have met"],
        feedback: fb("hadn't + p.p. → would never have + p.p.", "If I hadn't gone to that café by chance, we would never have met.", "never의 위치: would never have.", "If I hadn't come, we'd never have met.", "내가 오지 않았다면 우리는 절대 못 만났을 거야."),
      },
    ],
  },
];
