import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u12";

const FABLE =
  "The rabbit and the river\nOnce upon a time, a proud rabbit lived near a wide river. Every morning, he told the other animals, \"I'm the fastest and the smartest animal in the forest!\"\nOne day, the rabbit decided to cross the river. He jumped onto a log, but the log was old and it started to sink. The rabbit was scared because he couldn't swim. \"Help!\" he shouted.\nA small turtle heard him. Before the rabbit fell into the water, the turtle swam under the log and pushed it to the other side. When they arrived, the rabbit was very relieved. He felt embarrassed, too, because he often laughed at the turtle for being slow.\nAfter that day, the rabbit never said he was the best again. In the end, the rabbit and the turtle became good friends.\nThe lesson: Everyone is good at something different.";

export const a2Unit12: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Story words", titleKo: "이야기 어휘",
    objective: "이야기를 들려줄 때 쓰는 단어(character, happen, decide, realize, eventually, in the end)를 익힙니다.",
    vocabIds: ["character", "happen", "decide", "realize", "eventually", "in-the-end"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "correct", tags: ["vocab:happen"], sentence: "What was happened next?",
        answers: ["What happened next?", "What happened next"],
        feedback: fb("happen은 수동태로 쓰지 않습니다.", "What happened?", "occur, take place도 수동태 불가.", "What happened to your phone?", "네 폰 어떻게 된 거야?"),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:decide"], sentence: "It was raining, so we decided ___ at home.",
        answers: ["to stay"], traps: { staying: "decide 뒤에는 to + 동사원형입니다.", stay: "decide 뒤에는 to가 필요합니다." },
        feedback: fb("decide to + 동사원형 = ~하기로 결정하다.", "decide to + 동사원형", "명사: make a decision.", "She decided to study abroad.", "그녀는 유학 가기로 했다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:realize"], prompt: "I got to the station. Then I ___ that I didn't have my wallet.",
        options: [
          { text: "realized", why: "정답. 갑자기 알아차린 순간입니다." },
          { text: "decided", why: "decide는 '결정하다'라서 뜻이 맞지 않습니다." },
          { text: "happened", why: "happen은 사람을 주어로 이런 문장을 만들지 않습니다." },
        ],
        answer: 0,
        feedback: fb("realize = (갑자기) 깨닫다, 알아차리다.", "Then I realized (that) …", "이야기의 반전 순간에 자주 씁니다.", "I realized I was on the wrong bus.", "버스를 잘못 탔다는 걸 깨달았다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:in-the-end"], sentence: "We looked everywhere for the cat. ___ the end, we found it under the bed.",
        answers: ["In"], traps: { At: "at the end는 뒤에 of + 명사가 옵니다. '결국'은 in the end.", On: "on the end라는 표현은 없습니다." },
        feedback: fb("'결국'은 In the end입니다.", "In the end, …", "at the end of the film (시점).", "In the end, everything was OK.", "결국 모든 게 괜찮았다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:character"], prompt: "The main character of a story is…",
        options: [
          { text: "the most important person in the story.", why: "정답. 주인공입니다." },
          { text: "the person who wrote the story.", why: "그것은 writer / author입니다." },
          { text: "the place where the story happens.", why: "그것은 setting(배경)입니다." },
        ],
        answer: 0,
        feedback: fb("main character = 주인공.", "the main character", "character는 [캐릭터], 첫 음절 강세.", "The main character is a little girl.", "주인공은 어린 소녀다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:eventually"], ko: "몇 시간 동안 기다렸는데 마침내 비행기가 이륙했다.",
        words: ["We", "waited", "for", "hours", "and", "eventually", "the", "plane", "took", "off"], answers: ["We waited for hours and eventually the plane took off", "We waited for hours, and eventually the plane took off"],
        feedback: fb("eventually는 오랜 기다림 끝의 결과입니다.", "… and eventually …", "take off = 이륙하다 (과거 took off).", "Eventually, she said yes.", "마침내 그녀가 승낙했다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:happen"], source: "어제 이상한 일이 있었어.",
        answers: ["Something strange happened yesterday", "A strange thing happened yesterday", "Something weird happened yesterday", "Yesterday something strange happened", "Something strange happened to me yesterday"],
        feedback: fb("'일이 있었다/생겼다'는 happened입니다.", "Something + 형용사 + happened.", "something 뒤에 형용사가 옵니다: something strange.", "Something funny happened at work.", "회사에서 웃긴 일이 있었어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Sequencers in stories", titleKo: "이야기의 순서 표현",
    objective: "One day / Then / After that / Later / In the end로 과거 이야기의 순서를 연결하고, in the end와 at the end를 구별합니다.",
    grammarTopicId: "story-sequencers",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:story-sequencers"], prompt: "Which phrase is best to START a story?",
        options: [
          { text: "In the end,", why: "In the end는 '결국'으로 이야기를 마무리하는 말입니다. 시작은 One day입니다." },
          { text: "One day,", why: "정답. 이야기의 시작입니다." },
          { text: "After that,", why: "중간 사건을 잇는 표현입니다." },
        ],
        answer: 1,
        feedback: fb("이야기는 One day, Last summer, When I was … 같은 시간 배경으로 시작합니다.", "One day, …", "동화는 Once upon a time, …", "One day, a letter arrived.", "어느 날 편지 한 통이 도착했다."),
      },
      {
        id: `${U}-l2-e2`, type: "correct", tags: ["grammar:story-sequencers"], sentence: "After, we went to a café.",
        answers: ["After that, we went to a café", "After that we went to a café", "Afterwards, we went to a café", "Afterward, we went to a café", "After that, we went to a cafe"],
        feedback: fb("'그 후에'는 After that 또는 Afterwards입니다.", "After that, …", "after 혼자는 뒤에 명사나 절이 필요합니다.", "After that, we took a taxi.", "그 후에 택시를 탔다."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:story-sequencers"], sentence: "We missed the last train. ___ the end, we took a taxi home.",
        answers: ["In"], traps: { At: "'결국'은 in the end입니다." },
        feedback: fb("여러 일 끝의 결과는 In the end입니다.", "In the end, …", "at the end of + 명사와 구별하세요.", "In the end, we had a great time.", "결국 우리는 즐거운 시간을 보냈다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:story-sequencers"], prompt: "'We waited and waited. ___, the bus came!' Which word shows the long wait is over?",
        options: [
          { text: "Finally", why: "정답. 기다리던 일이 드디어 일어날 때 씁니다." },
          { text: "First", why: "첫 단계를 나타냅니다." },
          { text: "Then", why: "단순한 다음 사건입니다." },
        ],
        answer: 0,
        feedback: fb("기다리던 일이 '드디어' 일어나면 Finally입니다.", "Finally, …!", "Eventually도 가능합니다.", "Finally, the rain stopped.", "드디어 비가 그쳤다."),
      },
      {
        id: `${U}-l2-e5`, type: "fill", tags: ["grammar:story-sequencers"], sentence: "I sent him a message at 9. Two hours ___, he called me back.",
        answers: ["later"], traps: { after: "시간 + later = ~ 후에.", ago: "ago는 지금을 기준으로 '~ 전에'입니다." },
        feedback: fb("이야기 속 시점을 기준으로 '~ 후에'는 시간 + later입니다.", "two hours later / a week later", "ago는 지금 기준: two hours ago.", "A week later, I got the job.", "일주일 후에 합격했다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:story-sequencers"], ko: "영화가 끝날 때 모두가 울었다.",
        words: ["At", "the", "end", "of", "the", "movie", "everyone", "cried"], answers: ["At the end of the movie everyone cried", "At the end of the movie, everyone cried"],
        feedback: fb("시점을 말하는 at the end of + 명사입니다.", "at the end of the movie", "'결국'은 in the end.", "At the end of the day, I was tired.", "하루가 끝날 무렵 나는 피곤했다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:story-sequencers"], source: "어느 날, 나는 길에서 지갑을 주웠다. 그다음 경찰서에 갔다.",
        answers: ["One day, I found a wallet on the street. Then I went to the police station", "One day, I found a wallet in the street. Then I went to the police station", "One day I found a wallet on the street. Then I went to the police station", "One day, I picked up a wallet on the street. Then I went to the police station", "One day, I found a wallet on the street. After that, I went to the police station", "One day, I found a wallet on the road. Then I went to the police station"],
        feedback: fb("One day로 시작하고 Then으로 다음 사건을 잇습니다.", "One day, … Then …", "Then 뒤에는 보통 쉼표를 찍지 않습니다.", "One day, I met an old friend. Then we had coffee.", "어느 날 옛 친구를 만났다. 그다음 커피를 마셨다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: storytelling rhythm", titleKo: "발음: 이야기의 리듬",
    objective: "이야기를 의미 단위로 묶어 말하고, 이어질 때는 끝을 살짝 올리며, 중요한 순간 앞에서 쉬어 긴장감을 만듭니다.",
    pronunciationId: "storytelling-rhythm",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:storytelling-rhythm"], prompt: "Where is the best place for a short pause? 'One day I was walking home when I saw a dog.'",
        options: [
          { text: "One day / I was walking home / when I saw a dog.", why: "정답. 의미 단위 사이에서 쉽니다." },
          { text: "One / day I was / walking home when / I saw a dog.", why: "의미 단위를 끊어서 이해하기 어렵습니다." },
          { text: "No pauses at all.", why: "쉬지 않으면 듣는 사람이 따라가기 어렵습니다." },
        ],
        answer: 0,
        feedback: fb("의미 단위(시간 / 배경 / 사건) 사이에서 짧게 쉽니다.", "One DAY / I was walking HOME / when I saw a DOG.", "단위 안의 단어는 이어서 말하세요.", "Last week / I went to Busan / with my family.", "지난주에 / 부산에 갔다 / 가족과 함께."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:storytelling-rhythm"], prompt: "How should your voice move at the end of 'When I got home…' (the story continues)?",
        options: [
          { text: "Go up a little ↗", why: "정답. 이야기가 이어진다는 신호입니다." },
          { text: "Go down a lot ↘↘", why: "크게 내리면 이야기가 끝난 것처럼 들립니다." },
          { text: "Stop speaking", why: "문장이 끝나지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("이어지는 부분은 끝을 살짝 올리고, 문장이 끝날 때 내립니다.", "When I got home ↗ / the door was open ↘", "모든 문장 끝을 똑같이 내리면 단조롭습니다.", "After lunch ↗ / we went shopping ↘.", "점심 후에 / 쇼핑을 갔다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:storytelling-rhythm", "listening"],
        audio: "Suddenly, the lights went out.",
        answers: ["Suddenly, the lights went out", "Suddenly the lights went out"],
        feedback: fb("Suddenly 뒤의 쉼이 긴장감을 만듭니다.", "SUDdenly // the LIGHTS went OUT", "went_out은 [웬타웃]으로 이어집니다.", "Suddenly, someone screamed.", "갑자기 누군가 비명을 질렀다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:storytelling-rhythm", "listening"],
        audio: "In the end, we all laughed.", options: ["The story is continuing.", "The story is ending."], answers: ["The story is ending."],
        feedback: fb("In the end와 크게 내려가는 억양은 이야기의 끝을 알립니다.", "In the END ↗ / we all LAUGHED ↘↘", "결말 문장은 더 천천히, 낮게 말합니다.", "And that's how I met my wife.", "그렇게 아내를 만났어요."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:storytelling-rhythm", "speaking"],
        target: "One day, I was walking home when I saw a little dog.",
        feedback: fb("One DAY / I was walking HOME / when I saw a little DOG — 세 단위로 나누세요.", "One DAY ↗ / I was walking HOME ↗ / when I saw a little DOG ↘", "단위 끝 단어를 조금 길게.", "Last night, I was reading when the phone rang.", "어젯밤 책을 읽고 있는데 전화가 울렸다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:storytelling-rhythm", "speaking"],
        target: "After that, we went home. In the end, it was a great day.",
        feedback: fb("After THAT ↗ / we went HOME ↘. In the END ↗ / it was a GREAT DAY ↘↘.", "After that_ / … In the end_ / …", "마지막 문장은 천천히 내려 마무리하세요.", "In the end, everything was fine.", "결국 다 괜찮았어."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Retell a story", titleKo: "말하기: 이야기 다시 들려주기",
    objective: "기억에 남는 일을 순서 표현과 과거시제로 들려주고, 감정을 형용사로 표현합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:story-sequencers"],
        target: "You won't believe what happened to me yesterday!",
        feedback: fb("이야기를 시작하기 전에 관심을 끄는 표현입니다.", "You won't believe what happened …!", "BELIEVE와 HAPPENED에 강세.", "Guess what happened today!", "오늘 무슨 일 있었는지 맞혀 봐!"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:story-sequencers"],
        target: "Really? What happened?", promptKo: "One day / Yesterday / Last week 같은 시간 표현으로 시작해서 첫 사건을 과거시제로 말하세요.",
        requirements: [
          { pattern: "\\b(one day|yesterday|last (week|night|month|year|summer|weekend)|this morning|a few (days|weeks) ago)\\b", label: "시간 표현으로 시작" },
          { pattern: "\\b\\w+ed\\b|\\b(was|were|went|saw|met|lost|found|got|had|took|came|made|left|fell|ran|told|heard|bought)\\b", label: "과거시제 동사" },
        ],
        feedback: fb("이야기는 시간 표현 + 과거시제로 시작합니다.", "Yesterday, I …ed …", "배경은 과거진행형으로: I was waiting for the bus.", "Yesterday, I lost my phone on the bus.", "어제 버스에서 폰을 잃어버렸어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:story-sequencers"],
        target: "Oh no! And then what did you do?", promptKo: "Then / After that으로 다음에 한 일을 말하세요.",
        requirements: [
          { pattern: "\\b(then|after that|afterwards|later|next)\\b", label: "Then / After that" },
        ],
        feedback: fb("Then, After that으로 사건을 이어 갑니다.", "Then I … After that, I …", "같은 표현을 반복하지 마세요.", "Then I called the bus company. After that, I went home.", "그다음 버스 회사에 전화했어. 그 후에 집에 갔어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:relieved"],
        target: "How did you feel?", promptKo: "감정 형용사(scared, surprised, relieved, embarrassed, disappointed …)로 기분을 말하세요.",
        requirements: [
          { pattern: "\\b(scared|surprised|relieved|embarrassed|disappointed|proud|worried|nervous|happy|angry|shocked|sad|excited)\\b", label: "감정 형용사" },
        ],
        feedback: fb("이야기 속 감정은 I was / I felt + 형용사로 말합니다.", "I was so … / I felt …", "-ed(느끼는 사람) / -ing(원인) 구별.", "I was so worried, but then I felt relieved.", "너무 걱정됐는데 그다음엔 안심했어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:story-sequencers"],
        target: "So how did it end?", promptKo: "In the end / Eventually / Finally로 결말을 말하세요.",
        requirements: [
          { pattern: "\\b(in the end|eventually|finally)\\b", label: "In the end / Eventually / Finally" },
        ],
        feedback: fb("결말은 In the end, …로 정리합니다.", "In the end, …", "결말 문장은 천천히 내려 말하세요.", "In the end, a kind man found my phone.", "결국 친절한 남자가 내 폰을 찾아 줬어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:story-sequencers"],
        audio: "Two days later, the police called me.",
        answers: ["Two days later, the police called me", "Two days later the police called me", "2 days later, the police called me"],
        feedback: fb("시간 + later = (그때로부터) ~ 후에.", "Two days later, …", "police는 복수 취급이지만 과거형 called는 형태가 같습니다.", "A week later, I got a letter.", "일주일 후에 편지를 받았다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Feelings in stories", titleKo: "이야기 속 감정 어휘",
    objective: "이야기에서 감정을 표현하는 형용사(scared, surprised, embarrassed, proud, relieved, disappointed)와 전치사 짝을 익힙니다.",
    vocabIds: ["scared", "surprised", "embarrassed", "proud", "relieved", "disappointed"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:proud"], sentence: "You passed the exam! I'm so proud ___ you.",
        answers: ["of"], traps: { for: "proud 뒤에는 of를 씁니다.", with: "proud of가 고정 표현입니다." },
        feedback: fb("be proud of + 사람/일 = ~가 자랑스럽다.", "proud of …", "scared of, afraid of도 of.", "Her parents are proud of her.", "부모님은 그녀를 자랑스러워한다."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:embarrassed"], prompt: "You call your teacher 'Mom' in front of the class. How do you feel?",
        options: [
          { text: "relieved", why: "relieved는 걱정이 사라졌을 때입니다." },
          { text: "embarrassed", why: "정답. 남들 앞에서 창피한 감정입니다." },
          { text: "proud", why: "proud는 자랑스러울 때입니다." },
        ],
        answer: 1,
        feedback: fb("남 앞에서 창피하거나 민망할 때는 embarrassed입니다.", "I was so embarrassed.", "상황은 embarrassing: an embarrassing moment.", "I felt embarrassed when I fell.", "넘어졌을 때 창피했다."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:scared"], sentence: "It was a very scared movie, so I was scary.",
        answers: ["It was a very scary movie, so I was scared"],
        feedback: fb("무서운 대상은 scary, 무서움을 느끼는 사람은 scared입니다.", "a scary movie / I was scared", "-ed는 느끼는 사람, -ing/-y는 원인.", "The dog was scary, and I was scared.", "개가 무서웠고 나는 겁먹었다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:relieved"], sentence: "I lost my passport, but then I found it in my bag. I was so ___!",
        answers: ["relieved"], traps: { relaxed: "relaxed는 편안한 상태입니다. 걱정이 사라진 순간은 relieved.", disappointed: "찾았으니 실망이 아닙니다." },
        feedback: fb("걱정하던 일이 해결된 순간의 감정은 relieved입니다.", "I was so relieved.", "What a relief!(휴, 다행이다!)", "We were relieved to hear the news.", "그 소식을 듣고 안심했다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:disappointed"], prompt: "Which sentence is correct?",
        options: [
          { text: "The ending was disappointed.", why: "결말(원인)은 disappointing입니다." },
          { text: "I was disappointed with the ending.", why: "정답. 실망을 느끼는 사람은 disappointed." },
          { text: "I was disappointing with the ending.", why: "그러면 '내가 실망스러운 사람'이 됩니다." },
        ],
        answer: 1,
        feedback: fb("느끼는 사람은 -ed, 원인은 -ing입니다.", "I was disappointed. / It was disappointing.", "bored / boring, surprised / surprising도 같습니다.", "The food was disappointing.", "음식이 실망스러웠다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:surprised"], ko: "나는 거기서 그를 보고 놀랐다.",
        words: ["I", "was", "surprised", "to", "see", "him", "there"], answers: ["I was surprised to see him there"],
        feedback: fb("be surprised to + 동사원형 = ~해서 놀라다.", "surprised to see / hear …", "glad to, sad to도 같은 구조.", "I was happy to hear that.", "그 말을 들으니 기뻤어."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:scared"], source: "그녀는 어둠을 무서워한다.",
        answers: ["She's scared of the dark", "She is scared of the dark", "She's afraid of the dark", "She is afraid of the dark", "She's frightened of the dark"],
        feedback: fb("'~을 무서워하다'는 be scared of / afraid of입니다.", "be scared of + 명사", "the dark = 어둠.", "My son is scared of dogs.", "아들은 개를 무서워한다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "before, after, when + clause", titleKo: "before / after / when + 절",
    objective: "before, after, when 뒤에 주어 + 동사를 붙여 두 사건을 한 문장으로 연결하고, 시간 절에 will을 쓰지 않습니다.",
    grammarTopicId: "time-clauses-past",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:time-clauses-past"], prompt: "'After I had dinner, I watched TV.' What happened FIRST?",
        options: [
          { text: "I had dinner.", why: "정답. after 뒤의 일이 먼저입니다." },
          { text: "I watched TV.", why: "TV는 저녁 식사 후입니다." },
          { text: "Both at the same time.", why: "after는 순서를 나타냅니다." },
        ],
        answer: 0,
        feedback: fb("after 뒤의 사건이 먼저, before 뒤의 사건이 나중입니다.", "After A, B. = A → B", "Before B, A.도 같은 순서.", "After I woke up, I checked my phone.", "일어난 후에 폰을 확인했다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:time-clauses-past"], sentence: "___ I left the house, I locked the door.",
        answers: ["Before", "When"], traps: { After: "문을 잠그는 것은 집을 나서기 전입니다.", During: "during 뒤에는 명사가 옵니다." },
        feedback: fb("나가기 전에 잠갔다 = Before I left, I locked ….", "Before + 주어 + 과거형, …", "Before leaving, …으로 줄일 수 있습니다.", "Before I went to bed, I turned off the lights.", "자기 전에 불을 껐다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:time-clauses-past"], sentence: "After I will finish this, I'll call you.",
        answers: ["After I finish this, I'll call you", "After I finish this I'll call you", "After I finish this, I will call you"],
        feedback: fb("시간 절 안에는 will을 쓰지 않고 현재형을 씁니다.", "After I finish …, I'll …", "when, before, until도 같은 규칙.", "When I get home, I'll text you.", "집에 도착하면 문자할게."),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:time-clauses-past"], instruction: "Join with 'When'.", source: "I opened the door. The cat ran out.",
        answers: ["When I opened the door, the cat ran out", "When I opened the door the cat ran out", "The cat ran out when I opened the door"],
        feedback: fb("두 사건이 바로 이어지면 When + 과거형, 과거형입니다.", "When I …ed, …", "When 절이 앞이면 쉼표.", "When she saw me, she smiled.", "그녀는 나를 보자 웃었다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:time-clauses-past"], instruction: "Make it shorter with 'Before' + -ing.", source: "Before I went to bed, I set an alarm.",
        answers: ["Before going to bed, I set an alarm", "Before going to bed I set an alarm"],
        feedback: fb("주어가 같으면 before + -ing로 줄일 수 있습니다.", "Before going …, I …", "주어가 다르면 줄일 수 없습니다.", "After eating, we went for a walk.", "식사 후에 산책했다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:time-clauses-past"], ko: "대학을 졸업한 후에 그녀는 서울로 이사했다.",
        words: ["After", "she", "graduated", "from", "university", "she", "moved", "to", "Seoul"], answers: ["After she graduated from university she moved to Seoul", "After she graduated from university, she moved to Seoul"],
        feedback: fb("After + 주어 + 과거형, 주어 + 과거형.", "After she graduated, she moved …", "graduate from + 학교.", "After I moved, I got a new job.", "이사한 후에 새 직장을 구했다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:time-clauses-past"], source: "그 소식을 듣자 나는 엄마에게 전화했다.",
        answers: ["When I heard the news, I called my mom", "When I heard the news, I called my mother", "When I heard the news I called my mom", "I called my mom when I heard the news", "When I heard the news, I called my mum", "As soon as I heard the news, I called my mom"],
        feedback: fb("'~하자'는 When + 과거형으로 옮깁니다.", "When I heard …, I called …", "as soon as(~하자마자)도 가능합니다.", "When I saw the price, I was shocked.", "가격을 보자 깜짝 놀랐다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a short fable", titleKo: "읽기: 짧은 우화",
    objective: "자랑하던 토끼와 거북이의 짧은 우화를 읽고 사건의 순서, 인물의 감정, 교훈을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:proud"], passage: FABLE, question: "What did the rabbit say every morning?",
        options: [
          { text: "That he was the fastest and smartest animal", why: "정답: 'I'm the fastest and the smartest animal in the forest!'" },
          { text: "That he wanted to learn to swim", why: "수영을 배우고 싶다는 말은 없습니다. 매일 아침 가장 빠르고 똑똑하다고 자랑했습니다." },
          { text: "That the turtle was his best friend", why: "그것은 이야기의 끝에 일어난 일입니다." },
        ],
        answer: 0,
        feedback: fb("proud rabbit의 성격이 매일 아침 하는 말로 드러납니다.", "a proud rabbit … 'I'm the fastest …'", "인물 소개 부분에서 성격을 찾으세요.", "He always said he was the best.", "그는 늘 자기가 최고라고 말했다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:scared"], passage: FABLE, question: "Why was the rabbit scared?",
        options: [
          { text: "Because a turtle attacked him", why: "거북이는 토끼를 도왔습니다." },
          { text: "Because the log was sinking and he couldn't swim", why: "정답: 'the log … started to sink. The rabbit was scared because he couldn't swim.'" },
          { text: "Because it was dark", why: "어둡다는 말은 없습니다. 통나무가 가라앉고 수영을 못 하는 것이 이유입니다." },
        ],
        answer: 1,
        feedback: fb("because 뒤가 감정의 이유입니다.", "He was scared because …", "sink = 가라앉다.", "I was nervous because it was my first day.", "첫날이라 긴장했다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:time-clauses-past"], passage: FABLE, question: "What did the turtle do before the rabbit fell into the water?",
        options: [
          { text: "Swam under the log and pushed it to the other side", why: "정답: 'Before the rabbit fell into the water, the turtle swam under the log and pushed it …'" },
          { text: "Called the other animals", why: "다른 동물을 부르지 않았습니다. 거북이가 직접 통나무 밑으로 헤엄쳐 밀어 주었습니다." },
          { text: "Laughed at the rabbit", why: "거북이는 웃지 않았습니다." },
        ],
        answer: 0,
        feedback: fb("Before 절 다음의 주절이 먼저 일어난 행동입니다.", "Before A happened, B …", "before 뒤 사건이 나중입니다.", "Before the rain started, we got home.", "비가 오기 전에 집에 도착했다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:embarrassed"], passage: FABLE, question: "Why did the rabbit feel embarrassed?",
        options: [
          { text: "Because he often laughed at the turtle for being slow", why: "정답: 'He felt embarrassed, too, because he often laughed at the turtle for being slow.'" },
          { text: "Because he fell into the water", why: "물에 빠지기 전에 거북이가 도왔습니다." },
          { text: "Because the other animals saw him", why: "다른 동물들이 보았다는 말은 없습니다. 느리다고 거북이를 비웃었던 일이 부끄러웠던 것입니다." },
        ],
        answer: 0,
        feedback: fb("두 가지 감정(relieved, embarrassed)이 함께 나옵니다. too가 신호입니다.", "He was relieved. He felt embarrassed, too.", "laugh at = 비웃다.", "I felt bad because I laughed at him.", "그를 비웃어서 미안했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:story-sequencers"], passage: FABLE, question: "How does the story end?",
        options: [
          { text: "The rabbit leaves the forest.", why: "숲을 떠났다는 말은 없습니다. In the end 뒤를 보면 둘은 친구가 됩니다." },
          { text: "The rabbit and the turtle become good friends.", why: "정답: 'In the end, the rabbit and the turtle became good friends.'" },
          { text: "The turtle becomes proud.", why: "거만했던 쪽은 거북이가 아니라 처음의 토끼입니다. 결말에서 둘은 친구가 됩니다." },
        ],
        answer: 1,
        feedback: fb("In the end가 결말을 알려 줍니다.", "In the end, …", "이야기 질문의 답은 결말 표현 뒤에 있는 경우가 많습니다.", "In the end, they became friends.", "결국 그들은 친구가 됐다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading"], source: "Everyone is good at something different.",
        answers: ["누구나 잘하는 것이 다르다", "모두가 잘하는 것이 다르다", "사람마다 잘하는 것이 다르다", "누구나 각자 잘하는 것이 있다", "모든 사람은 서로 다른 것을 잘한다"],
        feedback: fb("be good at + 명사 = ~을 잘하다.", "be good at something", "우화의 교훈(lesson / moral)입니다.", "She's good at math.", "그녀는 수학을 잘한다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a funny story", titleKo: "듣기: 웃긴 이야기",
    objective: "친구가 들려주는 웃긴 실수담을 듣고 사건의 순서와 감정 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:story-sequencers"],
        audio: "Last Monday, I had a big job interview.",
        answers: ["Last Monday, I had a big job interview", "Last Monday I had a big job interview"],
        feedback: fb("시간 표현(Last Monday)으로 이야기가 시작됩니다.", "Last Monday, I had …", "had a job interview = 면접이 있었다.", "Last Friday, I had an exam.", "지난 금요일에 시험이 있었어."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:time-clauses-past"],
        audio: "Before I left home, I put on my best suit and checked the address twice.", options: ["He was late and forgot the address.", "He prepared carefully before leaving.", "He didn't wear a suit."], answers: ["He prepared carefully before leaving."],
        feedback: fb("Before I left home 다음이 나가기 전에 한 준비입니다.", "Before I left, I …", "checked twice = 두 번 확인했다.", "Before I left, I checked the weather.", "나가기 전에 날씨를 확인했다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:realize"],
        audio: "When I got to the office, I realized I was wearing two different shoes!", options: ["He was wearing the wrong suit.", "His shoes didn't match.", "He went to the wrong office."], answers: ["His shoes didn't match."],
        feedback: fb("realized 뒤가 그가 알아차린 웃긴 사실입니다.", "I realized (that) …", "two different shoes = 짝짝이 신발.", "I realized I was on the wrong train.", "기차를 잘못 탔다는 걸 깨달았다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:embarrassed"],
        audio: "I was so embarrassed, but the interviewer just laughed.",
        answers: ["I was so embarrassed, but the interviewer just laughed", "I was so embarrassed but the interviewer just laughed"],
        feedback: fb("embarrassed(창피한)와 laughed(웃었다)로 감정이 바뀝니다.", "I was so embarrassed, but …", "laughed의 -ed는 /t/: [래프트].", "I was nervous, but she smiled.", "긴장했지만 그녀가 웃어 줬다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:story-sequencers"],
        audio: "In the end, I got the job. My boss still talks about my shoes!", options: ["He didn't get the job.", "He got the job.", "He is still waiting for an answer."], answers: ["He got the job."],
        feedback: fb("In the end 뒤가 결말입니다.", "In the end, I got the job.", "still = 아직도.", "In the end, she passed the test.", "결국 그녀는 시험에 붙었다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "vocab:embarrassed"],
        target: "That's so funny! Have you ever had an embarrassing moment like that?", promptKo: "창피했던 순간을 When + 과거형과 감정 형용사로 짧게 말하세요.",
        requirements: [
          { pattern: "\\b(when|after|before)\\b", label: "when / after / before" },
          { pattern: "\\b(embarrassed|surprised|scared|shocked|nervous|relieved)\\b", label: "감정 형용사" },
        ],
        feedback: fb("When + 과거형으로 상황을 말하고, 감정 형용사로 기분을 말합니다.", "When I …ed, I was so embarrassed.", "마지막에 결말(In the end)을 덧붙이면 좋습니다.", "Yes! When I called my teacher 'Mom', I was so embarrassed.", "응! 선생님을 '엄마'라고 불렀을 때 정말 창피했어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a short story", titleKo: "쓰기: 짧은 이야기",
    objective: "나의 경험이나 지어낸 이야기를 시작(시간 배경) → 사건(순서 표현) → 감정 → 결말(In the end)의 구조로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:story-sequencers"], prompt: "Put the story in the best order: (a) In the end, we laughed about it. (b) One day, I went camping with my friends. (c) Then a big storm came.",
        options: [
          { text: "b → c → a", why: "정답. 시작(One day) → 사건(Then) → 결말(In the end)." },
          { text: "a → b → c", why: "(a)의 In the end는 결말을 여는 말이라 맨 앞에 올 수 없습니다. One day로 시작하세요." },
          { text: "c → a → b", why: "순서 표현의 역할과 맞지 않습니다." },
        ],
        answer: 0,
        feedback: fb("순서 표현이 문장의 자리를 알려 줍니다.", "One day → Then → In the end", "글을 쓴 뒤 순서 표현만 따로 읽어 보세요.", "One day … Then … After that … In the end …", "어느 날 … 그다음 … 그 후에 … 결국 …"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:story-sequencers"], sentence: "At the end, everyone was happy.",
        answers: ["In the end, everyone was happy", "In the end everyone was happy"],
        feedback: fb("이야기의 결말은 In the end입니다.", "In the end, …", "at the end of + 명사.", "In the end, it was a good day.", "결국 좋은 하루였다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:story-sequencers", "grammar:time-clauses-past"],
        prompt: "Write a short story (6–9 sentences) about something that happened to you or a story you make up.",
        promptKo: "나에게 일어난 일이나 지어낸 이야기를 6~9문장으로 쓰세요. 시간 표현으로 시작하고, 순서 표현(Then / After that), before / after / when 절, 감정 형용사, 결말(In the end / Eventually)을 넣으세요.",
        minWords: 60,
        requirements: [
          { pattern: "\\b(one day|last (week|month|year|summer|winter|weekend|night)|when i was|a few (years|months|days) ago|once upon a time)\\b", label: "시작하는 시간 표현" },
          { pattern: "\\b(then|after that|afterwards|later)\\b", label: "Then / After that" },
          { pattern: "\\b(before|after|when) (i|we|he|she|they|my|the)\\b", label: "before / after / when + 절" },
          { pattern: "\\b(scared|surprised|embarrassed|proud|relieved|disappointed|worried|nervous|excited|happy|sad|shocked)\\b", label: "감정 형용사" },
          { pattern: "\\b(in the end|eventually|finally)\\b", label: "결말 표현" },
        ],
        sample: "Last summer, I went to Jeju Island with my best friend. One day, we decided to climb Hallasan. Before we left the hotel, we checked the weather, and it was sunny. After we walked for three hours, a big cloud suddenly covered the mountain. We couldn't see anything, and I was really scared. Then we met an old man who knew the path well. He walked down the mountain with us. When we got to the bottom, we were so relieved. In the end, we bought him dinner to say thank you.",
        feedback: fb("시간 표현으로 시작하고, 순서 표현과 시간 절로 사건을 잇고, 감정과 결말로 마무리하면 완성도 높은 이야기가 됩니다.", "Last summer, … Before we …, … Then … When we …, we were so … In the end, …", "글을 소리 내어 읽으며 의미 단위로 쉬어 보세요.", "In the end, it was the best trip ever.", "결국 최고의 여행이었다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 12 exam", titleKo: "12단원 시험",
    objective: "A2 12단원의 이야기·감정 어휘, 순서 표현, before / after / when 절, 이야기의 리듬, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:story-sequencers"], sentence: "We tried three times. ___, we found the right answer.",
        answers: ["Eventually", "Finally", "In the end"], traps: { First: "여러 번 시도한 끝의 결과라 Eventually / Finally입니다.", "At the end": "'결국'은 In the end입니다." },
        feedback: fb("여러 시도 끝의 결과는 Eventually / Finally / In the end입니다.", "Eventually, …", "오랜 노력 끝에는 eventually가 잘 어울립니다.", "Eventually, I understood.", "마침내 이해했다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:time-clauses-past"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Before I will leave, I'll call you.", why: "시간 절에는 will을 쓰지 않습니다." },
          { text: "Before I leave, I'll call you.", why: "정답." },
          { text: "Before leave, I'll call you.", why: "before 뒤에는 절이나 -ing가 옵니다." },
        ],
        answer: 1,
        feedback: fb("시간 절 안에서는 미래라도 현재형을 씁니다.", "Before I leave, I'll …", "Before leaving, …도 가능.", "After I arrive, I'll text you.", "도착하면 문자할게."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:disappointed"], sentence: "The movie was very disappointed.",
        answers: ["The movie was very disappointing"],
        feedback: fb("실망을 주는 원인(영화)은 disappointing입니다.", "It was disappointing. / I was disappointed.", "-ing = 원인, -ed = 느끼는 사람.", "The game was boring.", "그 경기는 지루했다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:happen"], sentence: "What ___ to your car? It has a big scratch.",
        answers: ["happened"], traps: { "was happened": "happen은 수동태로 쓰지 않습니다.", happen: "이미 일어난 일이라 과거형입니다." },
        feedback: fb("'~에 무슨 일이 있었어?'는 What happened to …?입니다.", "What happened to …?", "happen은 항상 능동태.", "What happened to your hand?", "손 왜 그래?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:relieved"], prompt: "Your exam results were late, but you passed. How do you feel?",
        options: [
          { text: "relieved", why: "정답. 걱정이 끝난 안도감입니다." },
          { text: "embarrassed", why: "창피한 상황이 아닙니다." },
          { text: "scared", why: "결과가 나왔으니 무섭지 않습니다." },
        ],
        answer: 0,
        feedback: fb("걱정 끝의 안도는 relieved입니다.", "I was so relieved.", "proud(뿌듯한)도 함께 느낄 수 있습니다.", "I was relieved and proud.", "안심되고 뿌듯했다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:time-clauses-past"], instruction: "Join with 'After'.", source: "I finished work. I went to the gym.",
        answers: ["After I finished work, I went to the gym", "After I finished work I went to the gym", "I went to the gym after I finished work", "After finishing work, I went to the gym"],
        feedback: fb("먼저 일어난 일 앞에 After를 붙입니다.", "After I …ed, I …", "After finishing work, …도 가능.", "After I ate, I took a nap.", "먹고 나서 낮잠을 잤다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "pron:storytelling-rhythm"],
        audio: "When I opened the box, I couldn't believe my eyes.",
        answers: ["When I opened the box, I couldn't believe my eyes", "When I opened the box I couldn't believe my eyes", "When I opened the box, I could not believe my eyes"],
        feedback: fb("When 절 끝에서 살짝 올리고 쉼 뒤 주절이 이어집니다.", "When I opened the BOX ↗ / I couldn't beLIEVE my EYES ↘", "couldn't believe my eyes = 눈을 의심했다.", "When I saw the price, I couldn't believe it.", "가격을 보고 믿을 수가 없었다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: FABLE, question: "What did the rabbit jump onto to cross the river?",
        options: [
          { text: "He jumped onto an old log.", why: "정답: 'He jumped onto a log, but the log was old …'" },
          { text: "He used a boat.", why: "배는 나오지 않습니다. jumped onto a log에서 log는 통나무입니다." },
          { text: "He swam across.", why: "토끼는 수영을 못 했습니다." },
        ],
        answer: 0,
        feedback: fb("but 뒤에 문제가 시작됩니다.", "He jumped onto a log, but …", "jump onto = ~ 위로 뛰어오르다.", "I got on the bus, but it was the wrong one.", "버스를 탔는데 잘못 탔다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:storytelling-rhythm", "speaking"],
        target: "Suddenly, we heard a strange noise. In the end, it was just the wind.",
        feedback: fb("SUDdenly 뒤에서 쉬고, In the END 뒤에서도 짧게 쉰 뒤 마지막을 낮게 내리세요.", "SUDdenly // we heard a STRANGE NOISE ↘. In the END ↗ / it was just the WIND ↘↘", "반전과 결말 앞의 쉼이 이야기를 살립니다.", "Suddenly, the door opened.", "갑자기 문이 열렸다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:story-sequencers", "grammar:time-clauses-past"], source: "집에 도착한 후에 나는 열쇠가 없다는 걸 깨달았다.",
        answers: ["After I got home, I realized I didn't have my keys", "After I arrived home, I realized I didn't have my keys", "After I got home, I realized that I didn't have my keys", "When I got home, I realized I didn't have my keys", "After I got home, I realized I didn't have my key", "After getting home, I realized I didn't have my keys", "After I got home, I realised I didn't have my keys"],
        feedback: fb("After + 절, realized + that절입니다.", "After I got home, I realized (that) …", "get home: home 앞에 to를 쓰지 않습니다.", "When I got to work, I realized I forgot my lunch.", "회사에 도착해서 점심을 깜빡한 걸 알았다."),
      },
    ],
  },
];
