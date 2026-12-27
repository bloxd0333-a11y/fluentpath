import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u6";

const SEOUL80 =
  "Seoul in the 1980s\nIf you walk through Gangnam today, it is hard to imagine that much of it used to be rice fields. In the early 1980s, Seoul was changing faster than almost any city in the world. New apartment buildings went up every month, and the subway, which only had a few lines, grew quickly.\nLife was very different. Most families didn't use to have a car, so people would take crowded buses everywhere. Children would play in the street after school, and nobody worried about traffic. There used to be small shops on every corner, where you could buy snacks for 100 won.\nThere were no smartphones, of course. If you wanted to meet a friend, you would agree on a time and place and simply wait. Many people still remember waiting for hours in front of a bookshop in Jongno.\nThe 1988 Olympics were a turning point. The city was cleaned up, new roads were built, and the world saw a modern Seoul for the first time. Older Seoulites say they had to get used to a completely new city in just ten years.";

export const b1Unit6: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Childhood", titleKo: "어린 시절 어휘",
    objective: "어린 시절을 이야기할 때 필요한 단어(childhood, naughty, strict, tease, grow up, memory)를 익힙니다.",
    vocabIds: ["childhood", "naughty", "strict", "tease", "grow-up", "memory"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:strict"], prompt: "My parents never let me stay up late. They were very ___.",
        options: [
          { text: "naughty", why: "naughty는 아이가 말썽을 부린다는 뜻입니다." },
          { text: "strict", why: "정답. 규칙을 엄하게 지키게 하는 부모." },
          { text: "traditional", why: "전통적인 것과 늦게 못 자게 하는 것은 관계가 약합니다." },
        ],
        answer: 1,
        feedback: fb("strict = 엄격한.", "My parents were very strict.", "strict with 사람 / strict about 일.", "Our teacher was strict about homework.", "우리 선생님은 숙제에 엄격하셨다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:grow-up"], sentence: "I grew ___ in a small village near Jeonju.",
        answers: ["up"], traps: { in: "grow up in + 장소. 빈칸에는 up이 필요합니다.", out: "'자라다'는 grow up." },
        feedback: fb("grow up = 자라다.", "I grew up in …", "grow - grew - grown.", "Where did you grow up?", "어디서 자랐어?"),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:tease"], sentence: "The other kids used to ___ me about my curly hair.",
        answers: ["tease"], traps: { teased: "used to 뒤에는 동사원형.", bully: "bully도 가능하지만 about과 함께 '놀리다'는 tease가 자연스럽습니다." },
        feedback: fb("tease someone about … = ~을 가지고 놀리다.", "tease me about my hair", "심한 괴롭힘은 bully.", "Stop teasing him!", "그 애 그만 놀려!"),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:memory"], sentence: "This song brings back many memory.",
        answers: ["This song brings back many memories", "This song brings back a lot of memories"],
        feedback: fb("many + 복수명사: memories.", "brings back many memories", "y → ies.", "That photo brings back happy memories.", "그 사진은 행복한 추억을 떠올리게 한다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:naughty"], prompt: "Which sentence uses 'naughty' naturally?",
        options: [
          { text: "My boss is naughty because he's always late.", why: "어른에게는 보통 쓰지 않습니다." },
          { text: "The naughty boy drew on the wall.", why: "정답. 말썽 부리는 아이." },
          { text: "It was a naughty day with rain.", why: "날씨에는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("naughty = (아이가) 말썽꾸러기인.", "a naughty boy", "반대말: well-behaved.", "Were you naughty as a child?", "어렸을 때 말썽꾸러기였어?"),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:childhood"], ko: "나는 아주 행복한 어린 시절을 보냈다.",
        words: ["I", "had", "a", "very", "happy", "childhood"], answers: ["I had a very happy childhood"],
        feedback: fb("어린 시절을 '보내다'는 have(had).", "had a happy childhood", "spend my childhood도 가능.", "She had a difficult childhood.", "그녀는 힘든 어린 시절을 보냈다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:memory", "vocab:childhood"], source: "가장 어릴 적 기억이 뭐야?",
        answers: ["What is your earliest memory", "What's your earliest memory", "What is your first memory", "What's your first memory", "What is your earliest childhood memory", "What's your earliest childhood memory"],
        feedback: fb("earliest memory = 가장 어릴 적 기억.", "What's your earliest memory?", "early - earlier - earliest.", "My earliest memory is of the sea.", "가장 어릴 적 기억은 바다다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "used to", titleKo: "used to (예전에는 ~했다)",
    objective: "used to + 동사원형으로 지금은 하지 않는 과거의 습관과 상태를 말하고, 부정문·의문문에서 use to를 씁니다.",
    grammarTopicId: "used-to",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:used-to"], sentence: "I ___ to have long hair, but now it's short.",
        answers: ["used"], traps: { use: "긍정문은 used (-d).", was: "used to 앞에 be동사를 쓰면 '익숙하다'가 됩니다." },
        feedback: fb("used to + 동사원형 = 예전엔 ~했다.", "I used to have long hair.", "지금은 아님을 암시.", "She used to be a nurse.", "그녀는 예전에 간호사였다."),
      },
      {
        id: `${U}-l2-e2`, type: "mcq", tags: ["grammar:used-to"], prompt: "___ you use to walk to school?",
        options: [
          { text: "Were", why: "used to의 의문문은 Did로 만듭니다." },
          { text: "Did", why: "정답. Did + 주어 + use to." },
          { text: "Used", why: "Used you to …는 매우 오래된 영국식이라 지금은 거의 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("의문문: Did + 주어 + use to + 동사원형?", "Did you use to walk to school?", "did 뒤에는 use.", "Did she use to live here?", "그녀가 예전에 여기 살았어?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:used-to"], sentence: "I didn't used to like vegetables.",
        answers: ["I didn't use to like vegetables", "I did not use to like vegetables", "I never used to like vegetables"],
        feedback: fb("did가 과거를 나타내므로 use.", "I didn't use to like …", "never used to도 가능.", "We didn't use to have a TV.", "우리 집엔 예전에 TV가 없었다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:used-to"], sentence: "There use to be a cinema on this street.",
        answers: ["There used to be a cinema on this street"],
        feedback: fb("긍정문은 used to.", "There used to be …", "There used to be = 예전엔 ~이 있었다.", "There used to be a park here.", "여기에 예전엔 공원이 있었다."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:used-to"], instruction: "Rewrite with 'used to'.", source: "I played the piano when I was a child, but I don't play now.",
        answers: ["I used to play the piano", "I used to play the piano when I was a child", "I used to play the piano, but I don't now", "I used to play the piano but I don't now"],
        feedback: fb("'과거엔 했지만 지금은 아님' = used to.", "I used to play the piano.", "but … now는 생략 가능.", "I used to swim every day.", "예전엔 매일 수영했다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:used-to"], prompt: "Which sentence is NOT correct?",
        options: [
          { text: "I used to live in Busan.", why: "맞습니다: 과거의 상태." },
          { text: "I used to go to Japan in 2019.", why: "정답. 한 번의 사건에는 과거시제: I went to Japan in 2019." },
          { text: "We used to eat dinner together every night.", why: "맞습니다: 과거의 습관." },
        ],
        answer: 1,
        feedback: fb("used to는 반복·지속에만. 한 번은 과거시제.", "I went to Japan in 2019.", "정확한 날짜·횟수 = 과거시제.", "I visited my aunt twice last year.", "작년에 이모 댁에 두 번 갔다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:used-to"], source: "우리 아빠는 예전에 담배를 피우셨는데, 지금은 안 피우신다.",
        answers: ["My dad used to smoke, but he doesn't now", "My dad used to smoke but he doesn't now", "My father used to smoke, but he doesn't now", "My father used to smoke but he doesn't now", "My dad used to smoke, but he doesn't anymore", "My dad used to smoke but he doesn't anymore", "My father used to smoke, but he doesn't anymore", "My dad used to smoke, but he doesn't any more", "My dad used to smoke, but now he doesn't", "My father used to smoke, but now he doesn't"],
        feedback: fb("used to + but … now로 대비.", "My dad used to smoke, but he doesn't now.", "any more도 자연스럽습니다.", "I used to drink cola, but I don't any more.", "예전엔 콜라를 마셨지만 이젠 안 마신다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: used to", titleKo: "발음: used to [유스터]",
    objective: "used to를 [유스터]처럼 한 덩어리로 약하게 발음하고, '사용된'의 used /juːzd/와 구별하며, I'd / we'd의 짧은 /d/를 듣고 말합니다.",
    pronunciationId: "used-to-weak",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:used-to-weak"], prompt: "How is 'used to' pronounced in 'I used to live here'?",
        options: [
          { text: "/juːzd tuː/ [유즈드 투]", why: "철자대로 읽은 것으로, 원어민은 이렇게 말하지 않습니다." },
          { text: "/ˈjuːstə/ [유스터]", why: "정답. s는 /s/, d와 t는 하나로, to는 약하게." },
          { text: "/juːz tuː/ [유즈 투]", why: "s가 /z/가 아니라 /s/입니다." },
        ],
        answer: 1,
        feedback: fb("used to = /ˈjuːstə/.", "i YOOS-tə LIV here", "한 단어처럼 붙여 말하기.", "We used to be friends.", "우리는 예전엔 친구였다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:used-to-weak"], prompt: "In which sentence is 'used' pronounced /juːzd/ (with a z sound)?",
        options: [
          { text: "I used to play tennis.", why: "used to(예전엔)는 /s/." },
          { text: "This room was used for meetings.", why: "정답. '사용되었다'의 used는 /z/ + /d/." },
          { text: "I'm used to the cold.", why: "be used to(익숙하다)도 /s/." },
        ],
        answer: 1,
        feedback: fb("use(사용하다)의 과거분사는 /juːzd/.", "was USED /juːzd/ for MEETings", "의미가 다르면 발음도 다릅니다.", "This box is used for toys.", "이 상자는 장난감 넣는 데 쓰인다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:used-to-weak", "listening"],
        audio: "There used to be a park here.",
        answers: ["There used to be a park here.", "There used to be a park here"],
        feedback: fb("[데어 유스터 비 어 파크 히어]: used to와 be가 약하게 이어집니다.", "there YOOS-tə bi a PARK HERE", "내용어 PARK, HERE에 강세.", "There used to be a bank here.", "여기에 예전엔 은행이 있었다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:used-to-weak", "listening"],
        audio: "We'd go fishing every Sunday.", options: ["We'd go fishing every Sunday.", "We go fishing every Sunday."], answers: ["We'd go fishing every Sunday."],
        feedback: fb("We'd의 짧은 /d/가 과거 습관을 알려줍니다.", "WEED go FISHing every SUNday", "/d/ 다음 g가 바로 이어져 거의 들리지 않으니 집중하세요.", "I'd read comics all day.", "하루 종일 만화책을 읽곤 했다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:used-to-weak", "speaking"],
        target: "I used to live near the sea.",
        feedback: fb("used to를 [유스터]로 붙여서.", "i YOOS-tə LIV near the SEA", "live와 sea에 강세.", "I used to walk to school.", "예전엔 학교에 걸어 다녔다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:used-to-weak", "speaking"],
        target: "Did you use to wear glasses?",
        feedback: fb("Did you → [디쥬], use to도 [유스터].", "DIJ-ə YOOS-tə WEAR GLASSes ↗", "Yes/No 질문은 끝을 올립니다.", "Did you use to play soccer?", "예전에 축구했어?"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "How life has changed", titleKo: "말하기: 변화된 삶",
    objective: "used to, didn't use to, but now …로 예전과 지금의 나, 동네, 생활 습관이 어떻게 달라졌는지 말합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:used-to"],
        target: "I used to be really shy, but now I love meeting new people.",
        feedback: fb("used to + but now = 변화의 대비.", "i YOOS-tə be REALly SHY, but NOW i LOVE …", "now에 강세를 두어 대비를 살리세요.", "I used to hate coffee, but now I drink it every day.", "예전엔 커피를 싫어했지만 지금은 매일 마신다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:used-to"],
        target: "What did you use to do after school when you were a child?", promptKo: "어렸을 때 방과 후에 하던 일을 used to로 말하세요.",
        requirements: [
          { pattern: "\\bused to \\w+", label: "used to + 동사원형" },
        ],
        feedback: fb("used to + 동사원형으로 과거 습관.", "I used to play soccer with my friends after school.", "would도 이어서 쓸 수 있습니다.", "I used to go to a hagwon every day.", "매일 학원에 다녔다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:used-to"],
        target: "Tell me about something you didn't use to like, but like now.", promptKo: "didn't use to (또는 never used to)와 but now를 넣어 예전엔 싫어했지만 지금은 좋아하는 것을 말하세요.",
        requirements: [
          { pattern: "\\b(didn't|did not|never) use(d)? to\\b", label: "didn't use to / never used to" },
          { pattern: "\\bnow\\b", label: "now (현재와 대비)" },
        ],
        feedback: fb("부정 used to + but now.", "I didn't use to like coffee, but now I drink it every day.", "did 뒤에는 use.", "I never used to read, but now I love books.", "예전엔 책을 안 읽었는데 지금은 책을 아주 좋아한다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:used-to", "vocab:neighborhood"],
        target: "How has your neighborhood changed? What used to be there?", promptKo: "There used to be …로 동네에 예전에 있던 것을 말하세요.",
        requirements: [
          { pattern: "\\bthere used to be\\b", label: "There used to be" },
        ],
        feedback: fb("There used to be + 명사 = 예전엔 ~이 있었다.", "There used to be a small market, but now there's a big supermarket.", "지금은 there is / there are.", "There used to be a lot of trees here.", "여기에 예전엔 나무가 많았다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:used-to"],
        target: "Did you use to have a hobby that you don't do any more?", promptKo: "더 이상 하지 않는 예전 취미를 used to와 any more(또는 no longer)로 말하세요.",
        requirements: [
          { pattern: "\\bused to \\w+", label: "used to + 동사원형" },
          { pattern: "\\b(any ?more|no longer)\\b", label: "any more / no longer" },
        ],
        feedback: fb("used to + not … any more로 변화 표현.", "I used to collect stickers, but I don't do it any more.", "no longer = not … any more.", "I no longer play the guitar.", "나는 더 이상 기타를 치지 않는다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Then and now", titleKo: "과거와 현재 비교 어휘",
    objective: "과거와 현재를 비교하는 단어(nowadays, traditional, generation, no longer, playground, neighborhood)를 익힙니다.",
    vocabIds: ["nowadays", "traditional", "generation", "no-longer", "playground", "neighborhood"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:nowadays"], prompt: "People used to send letters. ___, they send messages.",
        options: [
          { text: "Nowadays", why: "정답. 과거와 대비되는 현재." },
          { text: "In those days", why: "In those days는 '그 시절에는'으로 과거를 가리킵니다. 뒤 문장은 현재시제이므로 Nowadays입니다." },
          { text: "Once", why: "'한때'라는 과거 의미입니다." },
        ],
        answer: 0,
        feedback: fb("nowadays = 요즘에는.", "Nowadays, they send messages.", "현재시제와 함께.", "Nowadays, many people work from home.", "요즘에는 많은 사람이 재택근무를 한다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:no-longer"], sentence: "The old cinema is no ___ open. It closed last year.",
        answers: ["longer"], traps: { more: "no more open은 어색합니다. no longer.", long: "비교급 longer." },
        feedback: fb("no longer = 더 이상 ~않다.", "is no longer open", "be동사 뒤에 위치.", "He no longer works here.", "그는 더 이상 여기서 일하지 않는다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:generation"], sentence: "My grandparents' ___ didn't have smartphones.",
        answers: ["generation"], traps: { general: "'세대'는 generation.", age: "grandparents' age도 가능하지만 '세대'를 나타내는 단어는 generation입니다." },
        feedback: fb("generation = 세대.", "my grandparents' generation", "the younger / older generation.", "The younger generation loves short videos.", "젊은 세대는 짧은 영상을 좋아한다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:no-longer"], sentence: "I don't no longer live with my parents.",
        answers: ["I no longer live with my parents", "I don't live with my parents any more", "I don't live with my parents anymore"],
        feedback: fb("no longer에는 이미 부정의 뜻이 있습니다.", "I no longer live …", "이중 부정 ✗.", "She no longer eats meat.", "그녀는 더 이상 고기를 먹지 않는다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:traditional"], prompt: "Which word is the OPPOSITE of 'traditional'?",
        options: [
          { text: "old-fashioned", why: "old-fashioned(구식의)는 traditional과 비슷한 쪽입니다. 반대말은 modern입니다." },
          { text: "modern", why: "정답." },
          { text: "historic", why: "역사적인 = 비슷한 방향입니다." },
        ],
        answer: 1,
        feedback: fb("traditional ↔ modern.", "a traditional house vs a modern apartment", "강세: tra-DI-tion-al.", "We had a traditional wedding.", "우리는 전통 혼례를 올렸다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:neighborhood", "vocab:playground"], ko: "우리 동네 아이들은 모두 놀이터에서 놀았다.",
        words: ["All", "the", "kids", "in", "my", "neighborhood", "played", "in", "the", "playground"], answers: ["All the kids in my neighborhood played in the playground"],
        feedback: fb("in my neighborhood = 우리 동네의.", "the kids in my neighborhood", "neighbor = 이웃 사람.", "There's a nice café in my neighborhood.", "우리 동네에 괜찮은 카페가 있다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:nowadays", "vocab:traditional"], source: "요즘에는 전통 시장에 가는 사람이 많지 않다.",
        answers: ["Nowadays, not many people go to traditional markets", "Nowadays not many people go to traditional markets", "Not many people go to traditional markets nowadays", "Nowadays, few people go to traditional markets", "Few people go to traditional markets nowadays", "These days, not many people go to traditional markets", "Not many people go to traditional markets these days"],
        feedback: fb("not many people = ~하는 사람이 많지 않다.", "Nowadays, not many people go to …", "few people도 가능.", "Not many people write letters nowadays.", "요즘엔 편지 쓰는 사람이 많지 않다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "would for past habits", titleKo: "과거 습관의 would",
    objective: "would + 동사원형으로 과거에 반복된 행동을 이야기처럼 묘사하고, 상태 동사에는 used to를 씁니다.",
    grammarTopicId: "would-past-habits",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:would-past-habits"], prompt: "Which sentence is NOT correct?",
        options: [
          { text: "Every summer, we would visit our grandparents.", why: "맞습니다: 반복된 행동." },
          { text: "I would have a dog when I was young.", why: "정답. have(소유)는 상태라 used to: I used to have a dog." },
          { text: "After dinner, my dad would read the newspaper.", why: "맞습니다: 반복된 행동." },
        ],
        answer: 1,
        feedback: fb("상태 동사(have, be, live, like)에는 would ✗.", "I used to have a dog.", "반복된 행동만 would.", "She used to be very quiet.", "그녀는 예전엔 아주 조용했다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:would-past-habits"], sentence: "On Sundays, my grandma ___ make dumplings for the whole family.",
        answers: ["would", "used to"], traps: { will: "과거 이야기이므로 would.", "was used to": "be used to = 익숙하다. 반복된 과거 행동은 would / used to." },
        feedback: fb("과거 반복 행동 = would / used to.", "my grandma would make dumplings", "would 뒤에는 원형.", "My mum would sing us to sleep.", "엄마는 노래를 불러 우리를 재우곤 하셨다."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:would-past-habits"], sentence: "We would live in a small flat near the station.",
        answers: ["We used to live in a small flat near the station", "We lived in a small flat near the station"],
        feedback: fb("live는 상태 동사 → used to.", "We used to live in …", "would live는 '살 텐데'(가정)로 들립니다.", "They used to live in Japan.", "그들은 예전에 일본에 살았다."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:would-past-habits"], sentence: "After school, I would went to the PC room.",
        answers: ["After school, I would go to the PC room", "After school I would go to the PC room", "After school, I'd go to the PC room"],
        feedback: fb("would + 동사원형.", "I would go …", "조동사 뒤는 항상 원형.", "I'd go swimming every morning.", "매일 아침 수영하러 가곤 했다."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:would-past-habits"], prompt: "Choose the best word: 'My grandfather ___ a fisherman.'",
        options: [
          { text: "would be", why: "be는 상태라 would ✗ ('어부일 텐데'처럼 들림)." },
          { text: "used to be", why: "정답. 과거의 상태(직업)." },
          { text: "would being", why: "would 뒤에는 원형." },
        ],
        answer: 1,
        feedback: fb("직업·성격·거주 = 상태 → used to.", "He used to be a fisherman.", "would는 행동 반복에만.", "She used to be a teacher.", "그녀는 예전에 교사였다."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:would-past-habits"], ko: "할아버지는 밤에 우리에게 무서운 이야기를 해주시곤 했다.",
        words: ["My", "grandpa", "would", "tell", "us", "scary", "stories", "at", "night"], answers: ["My grandpa would tell us scary stories at night"],
        feedback: fb("would + 동사원형 + 간접목적어 + 직접목적어.", "would tell us scary stories", "추억 이야기에 자연스럽습니다.", "She would bake us cookies.", "그녀는 우리에게 쿠키를 구워주곤 했다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:would-past-habits"], source: "여름마다 우리는 강에서 수영하곤 했다.",
        answers: ["Every summer, we would swim in the river", "Every summer we would swim in the river", "Every summer, we used to swim in the river", "Every summer we used to swim in the river", "We would swim in the river every summer", "We used to swim in the river every summer", "Every summer, we'd swim in the river", "In summer, we would swim in the river", "In the summer, we would swim in the river"],
        feedback: fb("반복 행동 = would / used to.", "Every summer, we would swim in the river.", "시간 틀을 먼저 주면 would가 자연스럽습니다.", "Every winter, we would go skiing.", "겨울마다 스키를 타러 가곤 했다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: Seoul in the 1980s", titleKo: "읽기: 1980년대 서울",
    objective: "1980년대 서울에 관한 글을 읽고 used to, would, get used to로 표현된 과거의 생활과 변화를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:used-to"], passage: SEOUL80, question: "What used to be in much of Gangnam?",
        options: [
          { text: "Apartment buildings", why: "아파트는 1980년대에 새로 지어졌습니다." },
          { text: "Rice fields", why: "정답: 'much of it used to be rice fields.'" },
          { text: "Small shops", why: "작은 가게는 모퉁이마다 있었다고 했지 강남에 대한 설명이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("used to be = 예전엔 ~이었다.", "much of it used to be rice fields", "지금은 아니라는 뜻.", "This area used to be a farm.", "이 지역은 예전에 농장이었다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:would-past-habits"], passage: SEOUL80, question: "How did most people get around?",
        options: [
          { text: "By car", why: "'Most families didn't use to have a car.'" },
          { text: "By crowded bus", why: "정답: 'people would take crowded buses everywhere.'" },
          { text: "By subway only", why: "지하철은 노선이 몇 개뿐이었습니다." },
        ],
        answer: 1,
        feedback: fb("would take = 타곤 했다 (반복).", "people would take crowded buses", "didn't use to have = 예전엔 없었다.", "We would take the bus to school.", "우리는 버스를 타고 학교에 가곤 했다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:used-to"], passage: SEOUL80, question: "What could you buy at the corner shops for 100 won?",
        options: [
          { text: "Snacks", why: "정답: 'where you could buy snacks for 100 won.'" },
          { text: "Bus tickets", why: "버스는 붐볐다는 이야기로만 나옵니다. 100원으로 산 것은 snacks입니다." },
          { text: "Books", why: "서점은 종로의 약속 장소로 나옵니다." },
        ],
        answer: 0,
        feedback: fb("There used to be small shops … where you could buy …", "snacks for 100 won", "where = 장소 관계부사.", "There used to be a shop where we bought ice cream.", "예전엔 아이스크림을 사던 가게가 있었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: SEOUL80, question: "How did people meet friends without phones?",
        options: [
          { text: "They sent letters every day.", why: "편지는 나오지 않습니다. 시간과 장소를 정하고 그냥 기다렸다고 했습니다." },
          { text: "They agreed on a time and place and waited.", why: "정답: 'you would agree on a time and place and simply wait.'" },
          { text: "They called from the bookshop.", why: "서점 앞에서 기다렸다는 내용입니다." },
        ],
        answer: 1,
        feedback: fb("agree on a time and place = 시간과 장소를 정하다.", "would agree on … and simply wait", "simply = 그냥, 단순히.", "We agreed on a time to meet.", "우리는 만날 시간을 정했다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:be-used-to"], passage: SEOUL80, question: "What do older Seoulites say about the changes?",
        options: [
          { text: "They never liked the Olympics.", why: "올림픽을 싫어했다는 말은 없습니다. had to get used to a completely new city가 답입니다." },
          { text: "They had to get used to a new city very quickly.", why: "정답: 'they had to get used to a completely new city in just ten years.'" },
          { text: "They used to live in Gangnam.", why: "used to live(살았었다)와 get used to(익숙해지다)를 혼동하지 마세요. 새 도시에 적응해야 했다는 말입니다." },
        ],
        answer: 1,
        feedback: fb("get used to + 명사 = ~에 익숙해지다.", "had to get used to a completely new city", "used to(예전엔)와 구별.", "It took me a year to get used to London.", "런던에 익숙해지는 데 1년 걸렸다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:would-past-habits"], source: "Children would play in the street after school.",
        answers: ["아이들은 방과 후에 길에서 놀곤 했다", "아이들은 방과 후에 거리에서 놀곤 했다", "아이들은 학교가 끝나면 길에서 놀곤 했다", "아이들은 방과 후 길에서 놀곤 했다", "아이들은 방과 후에 골목에서 놀곤 했다", "아이들은 학교가 끝난 후 거리에서 놀곤 했다", "아이들은 방과후에 길거리에서 놀곤 했다"],
        feedback: fb("would + 동사원형 = ~하곤 했다.", "would play = 놀곤 했다", "가정의 would(~할 텐데)와 구별하세요.", "We would watch cartoons on Saturday mornings.", "우리는 토요일 아침마다 만화를 보곤 했다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: grandparents' stories", titleKo: "듣기: 조부모님 이야기",
    objective: "할머니가 어린 시절을 이야기하는 내용을 듣고 used to, would, didn't use to로 표현된 과거의 습관과 상태를 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:used-to"],
        audio: "When I was a girl, we used to live in a small village by the sea.",
        answers: ["When I was a girl, we used to live in a small village by the sea", "When I was a girl we used to live in a small village by the sea"],
        feedback: fb("used to live = 예전에 살았다 (상태).", "we used to live in a small village", "by the sea = 바닷가에.", "We used to live by a river.", "우리는 예전에 강가에 살았다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:would-past-habits"],
        audio: "Every morning, my father would go out on his boat before sunrise.", options: ["Her father was a fisherman who left early.", "Her father bought a boat once.", "Her father hated the sea."], answers: ["Her father was a fisherman who left early."],
        feedback: fb("would go out = 나가곤 했다 (매일 반복).", "would go out on his boat before sunrise", "sunrise = 해돋이.", "He would leave before dawn.", "그는 새벽 전에 나가곤 했다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:used-to"],
        audio: "We didn't use to have electricity, so we'd read by candlelight.", options: ["They had no electricity.", "They had a lot of lamps.", "They never read books."], answers: ["They had no electricity."],
        feedback: fb("didn't use to have = 예전엔 없었다.", "didn't use to have electricity", "we'd read = 읽곤 했다.", "We didn't use to have a fridge.", "우리 집엔 예전에 냉장고가 없었다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:strict"],
        audio: "My mother was very strict, but she would always tell us stories at night.",
        answers: ["My mother was very strict, but she would always tell us stories at night", "My mother was very strict but she would always tell us stories at night"],
        feedback: fb("상태는 was, 반복 행동은 would always.", "was very strict, but she would always tell us stories", "빈도부사는 would 뒤.", "He would always help us.", "그는 늘 우리를 도와주곤 했다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:be-used-to"],
        audio: "When we moved to Seoul, it took me years to get used to the noise.", options: ["The city noise was hard to get used to.", "She liked the noise from the start.", "She used to be noisy."], answers: ["The city noise was hard to get used to."],
        feedback: fb("get used to + 명사 = ~에 익숙해지다.", "took me years to get used to the noise", "used to(예전엔)와 다른 표현.", "I can't get used to this heat.", "이 더위에 적응이 안 된다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:would-past-habits"],
        target: "Now tell me about one of your own grandparents, or an older person you know. What would they do when you visited?", promptKo: "조부모님(또는 아는 어르신)이 방문할 때마다 하시던 일을 would / used to로 두 가지 이상 말하세요.",
        requirements: [
          { pattern: "\\b(would|'d|used to)\\b", label: "would / used to" },
          { pattern: "\\b(would|'d|used to)\\b[\\s\\S]*\\b(would|'d|used to)\\b", label: "과거 습관 두 번 이상" },
        ],
        feedback: fb("used to로 틀을 만들고 would로 이어가세요.", "My grandma used to live in Jeonju. She would cook for us, and she would give us pocket money.", "상태는 used to, 행동은 would.", "My grandpa would take us to the market.", "할아버지는 우리를 시장에 데려가곤 하셨다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: when I was a child", titleKo: "쓰기: 어렸을 때",
    objective: "어린 시절을 회상하는 글을 used to로 틀을 만들고 would로 장면을 묘사한 뒤, 지금과 대비하는 문장으로 마무리합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:would-past-habits"], prompt: "Which is the best FIRST sentence for a story about your childhood?",
        options: [
          { text: "I would play with my brother.", why: "첫 문장부터 would를 쓰면 가정('놀 텐데')으로 들릴 수 있습니다." },
          { text: "When I was a child, I used to live in a small town near Gwangju.", why: "정답. 시간 틀과 used to로 장면을 먼저 설정합니다." },
          { text: "I play with my brother every day.", why: "현재시제라 어린 시절 이야기가 아닙니다." },
        ],
        answer: 1,
        feedback: fb("시간 틀 + used to로 시작 → 이후 would.", "When I was a child, I used to live …", "도입에서 시대와 장소를 밝히세요.", "When I was little, we used to live by the sea.", "어렸을 때 우리는 바닷가에 살았다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:would-past-habits"], sentence: "My grandmother would be very kind to everyone.",
        answers: ["My grandmother used to be very kind to everyone", "My grandmother was very kind to everyone"],
        feedback: fb("be(성격)는 상태 → used to / was.", "My grandmother used to be very kind.", "would be는 '친절할 텐데'로 들립니다.", "He used to be very funny.", "그는 예전에 아주 웃겼다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:used-to", "grammar:would-past-habits"],
        prompt: "Write about your childhood (7–9 sentences).",
        promptKo: "어린 시절에 관한 글을 7~9문장으로 쓰세요. When I was …로 시작하고, used to 두 번 이상(상태 하나 포함), would 두 번 이상, didn't use to 또는 never used to 한 번, 마지막에 지금과 대비하는 문장(now / nowadays)을 넣으세요.",
        minWords: 75,
        requirements: [
          { pattern: "\\bwhen I was\\b", label: "When I was …" },
          { pattern: "\\bused to \\w+[\\s\\S]*\\bused to \\w+", label: "used to 두 번 이상" },
          { pattern: "\\b(would|'d) \\w+[\\s\\S]*\\b(would|'d) \\w+", label: "would 두 번 이상" },
          { pattern: "\\b(didn't|did not|never) use(d)? to\\b", label: "didn't use to / never used to" },
          { pattern: "\\b(now|nowadays|these days)\\b", label: "현재와 대비 (now / nowadays)" },
        ],
        sample: "When I was a child, I used to live in a small apartment in Incheon with my parents and my little sister. There used to be a big playground behind our building, and it was the center of my world. After school, I would run outside and play with the neighborhood kids until dinner. We would play hide-and-seek and ride our bikes for hours. My mother was quite strict, so I would always rush home at six. I didn't use to like vegetables, and I would hide them under my rice. Nowadays, the playground is gone and there is a parking lot instead. I miss those simple days, but now I love vegetables!",
        feedback: fb("도입(used to) → 장면(would) → 부정(didn't use to) → 현재와 대비.", "When I was … I used to … We would … I didn't use to … Nowadays …", "상태에는 would를 쓰지 마세요.", "Now I live in Seoul, but I still visit my old neighborhood.", "지금은 서울에 살지만 여전히 옛 동네에 간다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "be used to vs used to", titleKo: "be used to와 used to",
    objective: "be used to / get used to + 명사·-ing로 익숙함과 적응을 말하고, used to + 동사원형(예전 습관)과 구별합니다.",
    grammarTopicId: "be-used-to",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:be-used-to"], prompt: "I've lived in Seoul for years, so I'm used to ___ on the subway.",
        options: [
          { text: "travel", why: "be used to의 to는 전치사 → -ing." },
          { text: "traveling", why: "정답." },
          { text: "traveled", why: "전치사 뒤에는 동명사." },
        ],
        answer: 1,
        feedback: fb("be used to + -ing = ~에 익숙하다.", "I'm used to traveling …", "to가 전치사인 표현.", "I'm used to working at night.", "나는 밤에 일하는 데 익숙하다."),
      },
      {
        id: `${U}-l10-e2`, type: "fill", tags: ["grammar:be-used-to"], sentence: "Don't worry about the new job. You'll soon get used to ___.",
        answers: ["it"], traps: { them: "가리키는 것이 the new job(단수)이므로 it.", "do it": "to 뒤에 동사원형 ✗. 명사·대명사가 필요합니다." },
        feedback: fb("get used to + 대명사 = ~에 익숙해지다.", "You'll get used to it.", "위로할 때 자주 쓰는 말.", "You'll get used to the weather.", "날씨에 곧 익숙해질 거야."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:be-used-to"], sentence: "I'm not used to drive on the left.",
        answers: ["I'm not used to driving on the left", "I am not used to driving on the left"],
        feedback: fb("be used to + -ing.", "I'm not used to driving …", "to 뒤 동사원형 ✗.", "She isn't used to eating alone.", "그녀는 혼자 밥 먹는 데 익숙하지 않다."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:be-used-to", "grammar:used-to"], sentence: "I used to getting up early now because of my new job.",
        answers: ["I'm used to getting up early now because of my new job", "I am used to getting up early now because of my new job"],
        feedback: fb("현재의 익숙함 = am used to + -ing.", "I'm used to getting up early now.", "used to(예전엔)와 혼동하지 마세요.", "I'm used to it now.", "이제 익숙해." ),
      },
      {
        id: `${U}-l10-e5`, type: "mcq", tags: ["grammar:be-used-to", "grammar:used-to"], prompt: "What does 'I used to live alone' mean?",
        options: [
          { text: "I am comfortable living alone.", why: "그것은 I'm used to living alone." },
          { text: "I lived alone in the past, but not now.", why: "정답. used to + 동사원형 = 예전 습관·상태." },
          { text: "I'm learning to live alone.", why: "그것은 I'm getting used to living alone." },
        ],
        answer: 1,
        feedback: fb("used to + 원형 = 예전 / be used to + -ing = 익숙함.", "I used to live alone. ≠ I'm used to living alone.", "be동사 유무를 확인하세요.", "I used to work nights, so I'm used to staying up late.", "예전에 야간 근무를 해서 늦게까지 깨어 있는 데 익숙하다."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:be-used-to"], ko: "나는 아직 새 안경에 익숙해지는 중이다.",
        words: ["I'm", "still", "getting", "used", "to", "my", "new", "glasses"], answers: ["I'm still getting used to my new glasses"],
        feedback: fb("get used to의 진행형 = 적응 중.", "I'm still getting used to …", "still = 아직.", "I'm getting used to my new phone.", "새 폰에 익숙해지는 중이다."),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:be-used-to"], source: "처음에는 매운 음식에 익숙하지 않았지만, 지금은 익숙하다.",
        answers: ["At first, I wasn't used to spicy food, but now I am", "At first I wasn't used to spicy food, but now I am", "At first, I wasn't used to spicy food but now I am", "At first I wasn't used to spicy food but now I am", "At first, I was not used to spicy food, but now I am", "At first, I wasn't used to spicy food, but now I'm used to it", "At first I wasn't used to spicy food but now I'm used to it"],
        feedback: fb("be used to는 과거·현재 모두 가능.", "At first, I wasn't used to spicy food, but now I am.", "but now I am으로 짧게 받기.", "At first I wasn't used to the noise.", "처음엔 소음에 익숙하지 않았다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 6 exam", titleKo: "6단원 시험",
    objective: "B1 6단원의 어린 시절·과거와 현재 어휘, used to, 과거 습관의 would, be / get used to, used to 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:used-to"], sentence: "Did you ___ to play any sports at school?",
        answers: ["use"], traps: { used: "did 뒤에는 use." },
        feedback: fb("Did + 주어 + use to?", "Did you use to play …?", "의문·부정은 use.", "Did he use to live here?", "그가 예전에 여기 살았어?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:would-past-habits"], prompt: "Which sentence is correct?",
        options: [
          { text: "We would have a big garden.", why: "have(소유)는 상태 → used to." },
          { text: "We would plant tomatoes every spring.", why: "정답. 반복된 행동." },
          { text: "We would be very happy there.", why: "be는 상태 → used to / were." },
        ],
        answer: 1,
        feedback: fb("would = 반복된 행동만.", "We would plant tomatoes every spring.", "상태는 used to.", "We would go camping every autumn.", "가을마다 캠핑을 가곤 했다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:be-used-to"], sentence: "It took me months to get used to speak English at work.",
        answers: ["It took me months to get used to speaking English at work"],
        feedback: fb("get used to + -ing.", "get used to speaking English", "전치사 to.", "I'm getting used to cooking.", "요리에 익숙해지는 중이다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:grow-up"], sentence: "Where did you grow ___?",
        answers: ["up"], traps: { in: "Where가 장소이므로 grow up 뒤에 in을 쓰지 않습니다." },
        feedback: fb("grow up = 자라다.", "Where did you grow up?", "grow up in + 장소.", "I grew up in Ulsan.", "나는 울산에서 자랐다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:no-longer"], prompt: "'The shop is no longer open' means …",
        options: [
          { text: "The shop is open for a long time.", why: "no longer = 더 이상 ~아니다." },
          { text: "The shop used to be open, but it isn't now.", why: "정답." },
          { text: "The shop will open soon.", why: "no longer는 '더 이상 ~ 않다'입니다. 곧 연다는 미래의 뜻은 들어 있지 않습니다." },
        ],
        answer: 1,
        feedback: fb("no longer = not … any more.", "The shop is no longer open.", "be동사 뒤 위치.", "I no longer drink coffee.", "나는 더 이상 커피를 마시지 않는다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:used-to"], instruction: "Rewrite with 'There used to be'.", source: "There was a cinema here in the past, but it isn't here now.",
        answers: ["There used to be a cinema here"],
        feedback: fb("There used to be = 예전엔 ~이 있었다.", "There used to be a cinema here.", "지금은 없다는 의미가 포함됩니다.", "There used to be a lake here.", "여기에 예전엔 호수가 있었다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:used-to-weak"],
        audio: "I'm used to it.", options: ["I'm used to it.", "I used to do it."], answers: ["I'm used to it."],
        feedback: fb("I'm의 /m/과 짧은 문장 길이를 들으세요.", "aim YOOS-tə it", "be used to = 익숙하다.", "Don't worry, I'm used to it.", "걱정 마, 익숙해."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: SEOUL80, question: "What was a turning point for Seoul?",
        options: [
          { text: "The new subway lines", why: "변화의 일부지만 전환점으로 언급된 것은 아닙니다." },
          { text: "The 1988 Olympics", why: "정답: 'The 1988 Olympics were a turning point.'" },
          { text: "The corner shops", why: "본문 내용과 다릅니다." },
        ],
        answer: 1,
        feedback: fb("turning point = 전환점.", "The 1988 Olympics were a turning point.", "Olympics는 복수 취급.", "Moving abroad was a turning point for me.", "해외 이주는 내게 전환점이었다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:used-to-weak", "speaking"],
        target: "We used to live in Daegu, and we'd go hiking every weekend.",
        feedback: fb("used to [유스터], we'd [위드].", "we YOOS-tə LIV in DAEgu, and weed go HIKing every WEEKend", "상태는 used to, 행동은 would.", "We used to live in Busan.", "우리는 예전에 부산에 살았다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:used-to", "vocab:childhood"], source: "어렸을 때 나는 아주 말썽꾸러기였다.",
        answers: ["When I was a child, I used to be very naughty", "When I was a child I used to be very naughty", "When I was a child, I was very naughty", "When I was a child I was very naughty", "When I was little, I was very naughty", "When I was little, I used to be very naughty", "When I was young, I was very naughty", "When I was young, I used to be very naughty", "I used to be very naughty when I was a child", "I was very naughty when I was a child", "As a child, I was very naughty"],
        feedback: fb("과거의 성격 = used to be / was.", "When I was a child, I used to be very naughty.", "would be ✗.", "When I was little, I used to be very shy.", "어렸을 때 나는 아주 수줍음이 많았다."),
      },
    ],
  },
];
