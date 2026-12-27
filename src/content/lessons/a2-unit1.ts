import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u1";

const POSTCARD =
  "Dear Grandma,\nGreetings from Jeju! We arrived on Saturday morning. The flight was short, only an hour. On the first day, we rented a car and drove along the coast. The view was amazing. Yesterday we climbed Seongsan Ilchulbong early in the morning and saw the sunrise. I was tired, but it was worth it. In the afternoon, Dad bought tangerines at a market, and I found a souvenir for you. We didn't go to the beach because it rained. We fly home on Tuesday.\nLove,\nSeoyeon";

export const a2Unit1: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Travel memories", titleKo: "여행 추억 어휘",
    objective: "지난 여행을 말할 때 쓰는 핵심 단어를 자연스러운 짝(take a trip, stay at, a view of)과 함께 익힙니다.",
    vocabIds: ["trip", "visit", "stay", "beach", "view", "amazing"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:trip"], prompt: "Which sentence is correct?",
        options: [
          { text: "We went to trip to Busan.", why: "trip 앞에 to를 쓰지 않습니다. go on a trip이 맞습니다." },
          { text: "We went on a trip to Busan.", why: "정답. go on a trip to + 장소." },
          { text: "We traveled a trip to Busan.", why: "travel은 '여행하다'라는 동사라서 trip을 목적어로 받지 않습니다." },
        ],
        answer: 1,
        feedback: fb("trip은 명사라서 go on a trip 또는 take a trip으로 씁니다.", "go on / take a trip (to + 장소)", "동사로 말하고 싶으면 travel: We traveled to Busan.", "They took a day trip to Suwon.", "그들은 수원으로 당일치기 여행을 다녀왔다."),
      },
      {
        id: `${U}-l1-e2`, type: "correct", tags: ["vocab:visit"], sentence: "Last year I visited to Vietnam.",
        answers: ["Last year I visited Vietnam", "I visited Vietnam last year"],
        feedback: fb("동사 visit은 목적어(장소·사람)를 바로 받습니다. to가 필요 없습니다.", "visit + 장소 (전치사 없음)", "명사로 쓸 때만 to: my visit to Vietnam.", "We visited the National Museum.", "우리는 국립박물관을 방문했다."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:stay"], sentence: "We stayed ___ a guesthouse in Jeonju.",
        answers: ["at", "in"], traps: { with: "with는 사람과 함께 머물 때 씁니다: stay with friends.", on: "숙소 앞에는 on을 쓰지 않습니다." },
        feedback: fb("숙소에 묵는다는 말은 stay at(또는 in) + 숙소입니다. at이 가장 흔합니다.", "stay at a hotel / stay with a friend", "숙소는 at, 사람은 with로 짝지어 외우세요.", "I stayed with my cousin in Toronto.", "나는 토론토에서 사촌 집에 머물렀다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:amazing"], prompt: "\"How was the concert?\" — \"I was ___! The singer was ___!\"",
        options: [
          { text: "amazed / amazing", why: "정답. 감정을 느낀 사람은 -ed, 감정을 일으킨 대상은 -ing." },
          { text: "amazing / amazed", why: "순서가 반대입니다. 나는 놀란(amazed) 사람, 가수는 놀라운(amazing) 대상." },
          { text: "amazing / amazing", why: "'I was amazing'은 '나는 대단한 사람이었다'라는 뜻이 됩니다." },
        ],
        answer: 0,
        feedback: fb("-ed 형용사는 사람이 느낀 감정, -ing 형용사는 감정을 일으키는 원인을 묘사합니다.", "I was amazed. / It was amazing.", "같은 짝: bored/boring, tired/tiring, interested/interesting.", "The trip was tiring, so I was tired.", "여행이 피곤해서 나는 지쳤다."),
      },
      {
        id: `${U}-l1-e5`, type: "order", tags: ["vocab:view"], ko: "우리 호텔은 산 전망이 좋았다.",
        words: ["Our", "hotel", "had", "a", "great", "view", "of", "the", "mountains"], answers: ["Our hotel had a great view of the mountains"],
        feedback: fb("'~이 보이는 전망'은 a view of + 대상입니다. '전망이 있다'는 have a view로 씁니다.", "have a view of + 장소", "'전망이 좋다'를 good view보다 great/beautiful view로 말하면 더 자연스럽습니다.", "The café has a lovely view of the river.", "그 카페는 강 전망이 아름답다."),
      },
      {
        id: `${U}-l1-e6`, type: "fill", tags: ["vocab:beach"], sentence: "We lay ___ the beach all afternoon.",
        answers: ["on"], traps: { in: "해변은 평평한 표면이라 '위에' 눕는다는 뜻으로 on을 씁니다.", at: "at the beach는 '해변에(장소)'라는 뜻이라 lie와 어울리면 덜 자연스럽습니다." },
        feedback: fb("lie, sit, walk처럼 해변 '위에서' 하는 동작에는 on the beach를 씁니다.", "lie on the beach / be at the beach", "lie의 과거형은 lay입니다(lie–lay–lain).", "The kids played on the beach.", "아이들은 해변에서 놀았다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:trip"], source: "여행 어땠어?",
        answers: ["How was your trip?", "How was the trip?", "How was your trip"],
        feedback: fb("끝난 일의 소감을 묻는 질문은 'How was + 명사?'입니다.", "How was your trip?", "대답: It was great / amazing / a bit tiring.", "How was the movie? — It was really funny.", "영화 어땠어? — 진짜 웃겼어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Irregular past verbs", titleKo: "불규칙동사 과거형",
    objective: "자주 쓰는 불규칙동사의 과거형을 묶음으로 익히고, did를 써서 부정문·의문문을 만듭니다.",
    grammarTopicId: "past-simple-irregular",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:past-simple-irregular"], sentence: "We ___ (go) to Gangneung last weekend.",
        answers: ["went"], traps: { goed: "go는 불규칙동사라 -ed를 붙이지 않습니다. 과거형은 went입니다.", gone: "gone은 과거분사로 have와 함께 씁니다(have gone)." },
        feedback: fb("go의 과거형은 완전히 다른 형태인 went입니다.", "go → went → gone", "last weekend처럼 끝난 시점이 있으면 과거형을 씁니다.", "She went home early yesterday.", "그녀는 어제 일찍 집에 갔다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:past-simple-irregular"], sentence: "I ___ (buy) a scarf at the market.",
        answers: ["bought"], traps: { buyed: "buy는 불규칙동사입니다. 과거형은 bought.", brought: "brought는 bring(가져오다)의 과거형입니다." },
        feedback: fb("buy → bought. -ought로 끝나는 묶음(think–thought, bring–brought)으로 함께 외우세요.", "buy → bought /bɔːt/", "bought(샀다)와 brought(가져왔다)는 r 하나 차이로 뜻이 다릅니다.", "He brought his camera.", "그는 카메라를 가져왔다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:past-simple-irregular", "grammar:did"], sentence: "I didn't saw the fireworks.",
        answers: ["I didn't see the fireworks", "I did not see the fireworks"],
        feedback: fb("didn't가 이미 과거를 표시했으므로 동사는 원형 see로 돌아갑니다.", "didn't + 동사원형", "과거 표시는 한 문장에 한 번만 붙습니다.", "We didn't eat breakfast.", "우리는 아침을 먹지 않았다."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:past-simple-irregular", "grammar:did"], instruction: "의문문으로 바꾸세요.",
        source: "You took a lot of photos.", answers: ["Did you take a lot of photos?"],
        feedback: fb("과거 의문문은 Did + 주어 + 동사원형입니다. took은 원형 take로 돌아갑니다.", "Did + 주어 + 동사원형?", "의문문을 만들 때 동사를 원형으로 바꿨는지 꼭 확인하세요.", "Did she leave a message?", "그녀가 메시지 남겼어?"),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:past-simple-irregular"], prompt: "Which past form is correct?",
        options: [
          { text: "write → writed", why: "write는 불규칙동사입니다." },
          { text: "write → wrote", why: "정답. i 소리가 o로 바뀌는 묶음입니다(drive–drove, ride–rode)." },
          { text: "write → written", why: "written은 과거분사입니다(have written)." },
        ],
        answer: 1,
        feedback: fb("write, drive, ride는 모음이 /aɪ/에서 /oʊ/로 바뀌는 같은 묶음입니다.", "write → wrote → written", "과거형(2단)과 과거분사(3단)를 함께 소리 내어 외우세요.", "I wrote a postcard to my friend.", "나는 친구에게 엽서를 썼다."),
      },
      {
        id: `${U}-l2-e6`, type: "mcq", tags: ["grammar:past-simple-irregular", "grammar:did"], prompt: "\"Did you have a good time?\" — \"Yes, ___.\"",
        options: [
          { text: "I did", why: "정답. Did로 물으면 did로 짧게 답합니다." },
          { text: "I had", why: "짧은 대답에서는 본동사를 반복하지 않고 did를 씁니다." },
          { text: "I was", why: "be동사 질문(Were you…?)에 대한 대답입니다." },
        ],
        answer: 0,
        feedback: fb("Did로 시작한 질문에는 주어와 상관없이 did / didn't로 답합니다.", "Yes, I did. / No, I didn't.", "Were you…?에는 was/wasn't로 답하는 것과 구별하세요.", "Did they enjoy the food? — Yes, they did.", "그들이 음식을 맛있게 먹었어? — 응."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-simple-irregular"], source: "우리는 바다에서 수영하고 해산물을 먹었다.",
        answers: ["We swam in the sea and ate seafood", "We swam in the ocean and ate seafood", "We swam in the sea and had seafood"],
        feedback: fb("swim → swam, eat → ate. 두 동사 모두 과거형으로 맞춰 씁니다.", "swim–swam / eat–ate", "and로 연결된 동사는 시제를 똑같이 맞춥니다.", "We sat on the sand and drank juice.", "우리는 모래 위에 앉아 주스를 마셨다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: past forms with vowel changes", titleKo: "발음: 과거형 모음 변화",
    objective: "sit–sat, write–wrote, meet–met처럼 모음만 바뀌는 과거형을 듣고 구별하며, bought·read·said를 정확히 발음합니다.",
    pronunciationId: "past-vowels",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:past-vowels", "listening"],
        audio: "sat", options: ["sit", "sat"], answers: ["sat"],
        feedback: fb("sat의 /æ/는 턱을 크게 내리고 내는 소리로, sit의 짧은 /ɪ/와 확실히 다릅니다.", "sit /ɪ/ → sat /æ/", "/æ/를 낼 때 입이 '애'보다 훨씬 크게 벌어지는지 거울로 확인하세요.", "She sat next to me.", "그녀는 내 옆에 앉았다."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:past-vowels", "listening"],
        audio: "I read that book last month.", options: ["read /riːd/ (present)", "read /red/ (past)"], answers: ["read /red/ (past)"],
        feedback: fb("last month가 과거 시점이고, 실제 소리도 /red/(레드)입니다. 철자는 같아도 발음이 다릅니다.", "read: /riːd/ (현재) → /red/ (과거)", "시간 표현과 소리를 함께 단서로 쓰세요.", "I read the news this morning.", "오늘 아침에 뉴스를 읽었다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:past-vowels", "listening"],
        audio: "We met at the station.", options: ["meet", "met"], answers: ["met"],
        feedback: fb("met은 짧은 /e/로 끝이 빠르게 닫히고, meet은 긴 /iː/입니다.", "meet /iː/ → met /e/", "모음 길이가 시제를 바꿉니다. 짧게 끊기면 과거형입니다.", "I felt better after the trip.", "여행 후 기분이 나아졌다."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:past-vowels"], prompt: "Which word does NOT end with the same sound as 'bought'?",
        options: [
          { text: "thought", why: "thought /θɔːt/는 bought와 같은 /ɔːt/로 끝납니다." },
          { text: "taught", why: "taught /tɔːt/도 같은 소리입니다. 철자만 aught로 다릅니다." },
          { text: "wrote", why: "정답. wrote는 /oʊt/로 끝나 다른 소리입니다." },
        ],
        answer: 2,
        feedback: fb("-ought와 -aught는 철자는 달라도 모두 /ɔːt/로 발음합니다. gh는 소리가 나지 않습니다.", "-ought / -aught = /ɔːt/", "철자가 아니라 발음 기호로 묶어서 외우세요.", "She caught the last bus.", "그녀는 마지막 버스를 탔다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:past-vowels", "speaking"],
        target: "I wrote a postcard and drove home.",
        feedback: fb("wrote와 drove의 /oʊ/를 '오우'처럼 끝까지 미끄러지듯 발음하세요. '롯', '드롭'으로 짧게 끊으면 다른 단어처럼 들립니다.", "/oʊ/ = 오→우", "drove의 v는 윗니를 아랫입술에 대고 떨리게 냅니다.", "We rode our bikes to the lake.", "우리는 자전거를 타고 호수에 갔다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:past-vowels", "speaking"],
        target: "She said she bought it.",
        feedback: fb("said는 /sed/(세드), bought는 /bɔːt/입니다. 철자대로 [세이드], [보우트]라고 읽지 않도록 주의하세요.", "said /sed/ · bought /bɔːt/", "자주 틀리는 과거형은 따로 목록을 만들어 소리 내어 반복하세요.", "He said he thought so.", "그는 그렇게 생각했다고 말했다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Tell a travel story", titleKo: "말하기: 여행 이야기",
    objective: "지난 여행을 언제·어디·누구와·무엇을 순서로 과거시제를 써서 말하고, 여행에 관한 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:past-simple-irregular"],
        target: "Last summer, I went to Jeju with my family.",
        feedback: fb("이야기의 첫 문장에서는 언제(Last summer), 어디(Jeju), 누구와(with my family)를 한 번에 말합니다.", "When + went to + where + with whom", "Last summer 뒤에 짧게 쉬면 듣는 사람이 이야기의 배경을 잡기 쉽습니다.", "Two years ago, I went to Vietnam with a friend.", "2년 전에 친구와 베트남에 갔다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-irregular"],
        target: "Where did you go on your last trip?", promptKo: "마지막 여행지를 과거시제로 말하세요. 예: I went to Gyeongju last spring.",
        requirements: [
          { pattern: "\\b(went|visited|traveled|travelled|flew|drove)\\b", label: "과거형 동사 (went / visited…)" },
          { pattern: "\\b(last|ago|in 20\\d\\d|yesterday)\\b", label: "과거 시간 표현 (last…, …ago)" },
        ],
        feedback: fb("Where did you go?라는 질문에는 did가 빠지고 동사가 과거형 went로 바뀝니다.", "Where did you go? → I went to…", "질문의 did + go가 대답에서는 went 하나로 합쳐집니다.", "I visited my grandparents in Andong last month.", "지난달에 안동에 계신 조부모님을 찾아뵀다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-irregular"],
        target: "What did you do there?", promptKo: "그곳에서 한 일을 두 가지 이상 말해 보세요. 예: I ate seafood and saw the sunrise.",
        requirements: [
          { pattern: "\\b(ate|saw|took|bought|swam|went|had|visited|walked|climbed|stayed|met)\\b", label: "과거형 동사" },
          { pattern: "\\band\\b", label: "and로 두 가지 이상 연결" },
        ],
        feedback: fb("한 일을 나열할 때는 and로 연결하고 모든 동사를 과거형으로 맞춥니다.", "I + 과거형 + and + 과거형", "동사 세 개 이상이면 A, B, and C 형태로 말하세요.", "We walked around the old town, ate street food, and took a lot of photos.", "구시가지를 걸어 다니고, 길거리 음식을 먹고, 사진을 많이 찍었다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:amazing"],
        target: "How was it?", promptKo: "여행의 소감을 형용사로 말하고 이유를 덧붙이세요. 예: It was amazing because the view was beautiful.",
        requirements: [
          { pattern: "\\b(it was|the trip was)\\b", label: "It was …" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("소감은 'It was + 형용사', 이유는 because로 덧붙이면 대화가 이어집니다.", "It was + 형용사 + because …", "great만 반복하지 말고 amazing, relaxing, tiring, unforgettable도 써 보세요.", "It was relaxing because we didn't have a schedule.", "일정이 없어서 편안했다."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:did"],
        target: "Did you buy any souvenirs?", promptKo: "Yes, I did / No, I didn't로 시작하고 한 문장을 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? i did|no,? i didn't|no,? i did not)\\b", label: "Yes, I did / No, I didn't" },
        ],
        feedback: fb("Did 질문에는 did로 짧게 답한 뒤, 구체적인 정보를 덧붙입니다.", "Yes, I did. I bought …", "No라고 답할 때도 이유를 덧붙이면 자연스럽습니다: No, I didn't. They were too expensive.", "Yes, I did. I bought a keyring for my sister.", "응, 샀어. 여동생 줄 열쇠고리를 샀어."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:past-simple-irregular"],
        audio: "We didn't have much time, but we saw the main sights.",
        answers: ["We didn't have much time, but we saw the main sights", "We did not have much time but we saw the main sights"],
        feedback: fb("didn't have의 t는 거의 들리지 않아 [디든해브]처럼 들립니다. 대조 접속사 but 뒤가 핵심 정보입니다.", "didn't + 원형 / 긍정은 과거형(saw)", "but이 들리면 앞뒤 내용이 반대라는 신호입니다.", "It rained, but we had fun.", "비가 왔지만 우리는 즐거웠다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Holiday activities", titleKo: "휴가 활동 어휘",
    objective: "짐 싸기부터 관광·기념품까지 여행 과정의 핵심 어휘를 바른 동사 짝(go sightseeing, rent a car, catch a flight)과 익힙니다.",
    vocabIds: ["sightseeing", "souvenir", "pack", "flight", "tourist", "rent"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "correct", tags: ["vocab:sightseeing"], sentence: "We went to sightseeing in Gyeongju.",
        answers: ["We went sightseeing in Gyeongju"],
        feedback: fb("'go + -ing 활동' 표현에는 to를 쓰지 않습니다.", "go sightseeing / go shopping / go hiking", "to는 장소 앞에만: go to Gyeongju, go sightseeing.", "We went hiking on Hallasan.", "우리는 한라산에 등산을 갔다."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:rent"], prompt: "You paid money to use a car for three days. You ___ a car.",
        options: [
          { text: "borrowed", why: "borrow는 보통 무료로 빌리는 것입니다." },
          { text: "rented", why: "정답. 돈을 내고 빌리는 것은 rent입니다." },
          { text: "lent", why: "lend는 '빌려주다'로 방향이 반대입니다." },
        ],
        answer: 1,
        feedback: fb("돈을 내고 일정 기간 쓰는 것은 rent, 무료로 빌리는 것은 borrow, 남에게 빌려주는 것은 lend입니다.", "rent (유료) / borrow (무료) / lend (빌려주다)", "렌터카(rental car)라는 말에서 rent를 떠올리세요.", "Can I borrow your pen?", "펜 좀 빌려도 돼?"),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:flight"], sentence: "Hurry up! We don't want to ___ our flight.",
        answers: ["miss"], traps: { lose: "비행기·버스를 놓치는 것은 lose가 아니라 miss입니다.", late: "be late for our flight라면 가능하지만 여기서는 동사 자리입니다." },
        feedback: fb("교통편을 '놓치다'는 miss, '제때 타다'는 catch입니다.", "miss / catch a flight", "lose는 물건을 잃어버릴 때 씁니다: lose my passport.", "We caught the last train.", "우리는 마지막 기차를 탔다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:souvenir"], sentence: "This key ring is a ___ from Paris.",
        answers: ["souvenir"], traps: { present: "present도 선물이지만, '~에서 사 온 기념품'은 souvenir가 정확합니다.", tourist: "tourist는 관광객(사람)입니다." },
        feedback: fb("여행지에서 기억하려고 사 온 물건은 souvenir, '~에서 온'은 from + 장소입니다.", "a souvenir from + 장소", "강세는 마지막: sou-ve-NIR.", "I bought souvenirs for my team.", "팀원들에게 줄 기념품을 샀다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:pack"], prompt: "What do you do the night before a trip?",
        options: [
          { text: "I pack my bag.", why: "정답. 짐을 싸다 = pack (my bag)." },
          { text: "I make my baggage.", why: "make baggage라는 표현은 쓰지 않습니다." },
          { text: "I unpack my bag.", why: "unpack은 여행에서 돌아와 짐을 푸는 것입니다." },
        ],
        answer: 0,
        feedback: fb("짐을 싸는 것은 pack, 짐을 푸는 것은 unpack입니다.", "pack ↔ unpack", "pack light = 짐을 가볍게 싸다.", "I always pack light.", "나는 항상 짐을 가볍게 싼다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:tourist"], ko: "그 시장은 관광객으로 가득했다.",
        words: ["The", "market", "was", "full", "of", "tourists"], answers: ["The market was full of tourists"],
        feedback: fb("'~으로 가득하다'는 be full of + 명사(복수)입니다.", "be full of + 명사", "tourist는 사람, tour는 여행·투어입니다.", "The train was full of students.", "기차는 학생들로 가득했다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:rent", "grammar:past-simple-irregular"], source: "우리는 자전거를 빌려서 호수 주변을 달렸다.",
        answers: ["We rented bikes and rode around the lake", "We rented bicycles and rode around the lake", "We rented bikes and cycled around the lake"],
        feedback: fb("rent는 규칙동사(rented), ride는 불규칙동사(rode)입니다.", "rent → rented / ride → rode", "'~ 주변을'은 around + 장소.", "We rented a boat for an hour.", "우리는 한 시간 동안 보트를 빌렸다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "Past simple questions with wh-", titleKo: "의문사 + 과거 의문문",
    objective: "Where/When/What/Who/How long 같은 의문사로 과거의 일을 묻고, 주어를 묻는 질문(Who took…?)과 구별합니다.",
    grammarTopicId: "past-simple-irregular",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "order", tags: ["grammar:did", "grammar:wh-questions"], ko: "어제 어디 갔었어?",
        words: ["Where", "did", "you", "go", "yesterday"], answers: ["Where did you go yesterday"],
        feedback: fb("의문사 과거 의문문은 '의문사 + did + 주어 + 동사원형'입니다.", "Where + did + you + go?", "Where did you went? ✗ — did 뒤에는 원형입니다.", "When did you arrive?", "언제 도착했어?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:did", "grammar:wh-questions"], sentence: "What ___ you eat for dinner?",
        answers: ["did"], traps: { do: "과거의 저녁 식사를 묻고 있으므로 did입니다.", were: "eat은 일반동사이므로 be동사가 아니라 did가 필요합니다." },
        feedback: fb("과거 일반동사 질문에는 주어와 관계없이 did를 씁니다.", "What + did + 주어 + 동사원형?", "did는 주어에 따라 바뀌지 않습니다: did you / did she / did they.", "What did she say?", "그녀가 뭐라고 했어?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:wh-questions", "grammar:subject-questions"], prompt: "You want to know the person who took the photo. Which question is correct?",
        options: [
          { text: "Who did take this photo?", why: "강조하는 특별한 경우가 아니면 주어를 묻는 질문에 did를 넣지 않습니다." },
          { text: "Who took this photo?", why: "정답. Who가 주어이므로 did 없이 과거형 took을 씁니다." },
          { text: "Who did took this photo?", why: "did와 과거형을 함께 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("의문사가 문장의 주어(누가)일 때는 평서문처럼 '의문사 + 과거형 동사' 순서이고 did가 필요 없습니다.", "Who + 과거형? (주어 질문)", "Who did you meet?(누구를 만났어? = 목적어)와 구별하세요.", "What happened at the airport?", "공항에서 무슨 일이 있었어?"),
      },
      {
        id: `${U}-l6-e4`, type: "transform", tags: ["grammar:did", "grammar:wh-questions"], instruction: "밑줄 친 부분(at a hostel)을 묻는 Where 의문문으로 바꾸세요.",
        source: "They stayed at a hostel.", answers: ["Where did they stay?"],
        feedback: fb("장소를 묻는 말은 Where, 과거 일반동사이므로 did, 동사는 원형 stay.", "Where did they stay?", "답이 될 부분을 지우고 의문사로 바꾼 뒤 did를 넣는 순서로 만드세요.", "How did you get there? — By train.", "거기 어떻게 갔어? — 기차로."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:wh-questions"], prompt: "\"___ did you stay in London?\" — \"For two weeks.\"",
        options: [
          { text: "How long", why: "정답. 기간(for two weeks)을 묻는 의문사입니다." },
          { text: "When", why: "When은 시점(in May, last year)을 묻습니다." },
          { text: "How much", why: "How much는 양이나 가격을 묻습니다." },
        ],
        answer: 0,
        feedback: fb("기간을 물을 때는 How long, 시점을 물을 때는 When입니다.", "How long → for + 기간", "대답에 for가 있으면 How long, in/on/at/ago가 있으면 When.", "When did you come back? — Three days ago.", "언제 돌아왔어? — 3일 전에."),
      },
      {
        id: `${U}-l6-e6`, type: "correct", tags: ["grammar:did", "grammar:wh-questions"], sentence: "How you did get to the airport?",
        answers: ["How did you get to the airport"],
        feedback: fb("의문문에서는 did가 주어 앞에 옵니다.", "How + did + you + 동사원형?", "'의문사 → did → 주어 → 동사' 순서를 손가락으로 짚으며 확인해 보세요.", "Why did you leave early?", "왜 일찍 떠났어?"),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:did", "grammar:wh-questions"], source: "거기서 누구를 만났어?",
        answers: ["Who did you meet there?", "Who did you meet there", "Whom did you meet there?"],
        feedback: fb("'누구를'은 목적어를 묻는 질문이므로 did가 필요합니다. 주어를 묻는 Who met you?와 다릅니다.", "Who did you meet? (목적어 질문)", "Whom은 격식체라 일상 대화에서는 Who를 씁니다.", "What did you buy there?", "거기서 뭐 샀어?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a postcard", titleKo: "읽기: 엽서",
    objective: "여행지에서 보낸 엽서를 읽고 일어난 일의 순서와 이유를 파악하며, 글 속 불규칙 과거형을 찾아냅니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: POSTCARD, question: "How did the family travel around Jeju?",
        options: [
          { text: "By bus", why: "버스는 나오지 않습니다. we rented a car and drove가 단서입니다." },
          { text: "By rented car", why: "정답: 'we rented a car and drove along the coast.'" },
          { text: "By bike", why: "자전거는 나오지 않습니다. rented a car를 확인하세요." },
        ],
        answer: 1,
        feedback: fb("rented a car와 drove가 함께 나와 차를 빌려 다녔다는 것을 알 수 있습니다.", "rent → rented / drive → drove", "교통수단은 동사(drove, flew, rode)에서도 단서를 찾을 수 있습니다.", "We rode the bus to the market.", "우리는 시장까지 버스를 탔다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: POSTCARD, question: "Why didn't they go to the beach?",
        options: [
          { text: "Because it rained.", why: "정답: 'We didn't go to the beach because it rained.'" },
          { text: "Because Seoyeon was tired.", why: "피곤했던 것은 일출을 보러 간 날의 이야기입니다." },
          { text: "Because they flew home.", why: "집에 가는 것은 화요일, 앞으로의 일정입니다." },
        ],
        answer: 0,
        feedback: fb("이유는 because 뒤에 나옵니다. 부정문 didn't go를 잘 읽어야 질문과 연결됩니다.", "didn't + 원형 … because …", "Why 질문을 보면 본문에서 because, so를 먼저 찾으세요.", "We stayed inside because it was cold.", "추워서 우리는 안에 있었다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: POSTCARD, question: "What did Seoyeon do yesterday morning?",
        options: [
          { text: "She bought tangerines.", why: "귤을 산 사람은 아빠(Dad)이고, 오후의 일입니다." },
          { text: "She watched the sunrise from a mountain.", why: "정답: 'Yesterday we climbed Seongsan Ilchulbong… and saw the sunrise.'" },
          { text: "She wrote a postcard.", why: "엽서를 쓰는 것은 지금 하고 있는 일이지, 어제 아침의 일이 아닙니다." },
        ],
        answer: 1,
        feedback: fb("climbed(규칙)와 saw(불규칙) 두 과거형이 어제 아침의 일을 알려 줍니다.", "see → saw", "시간 표현(yesterday, in the afternoon)으로 단락을 나누어 읽으면 순서가 분명해집니다.", "We saw a rainbow after the rain.", "비가 그친 뒤 무지개를 봤다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:souvenir"], passage: POSTCARD, question: "What is true about the souvenir?",
        options: [
          { text: "Seoyeon found it for her grandmother.", why: "정답: 'I found a souvenir for you.' 엽서는 할머니(Grandma)에게 쓰는 것입니다." },
          { text: "Dad bought it at the airport.", why: "아빠가 산 것은 귤이고, 시장에서 샀습니다." },
          { text: "It was a box of tangerines.", why: "귤은 아빠가 산 것으로, 기념품과 다른 문장에 나옵니다." },
        ],
        answer: 0,
        feedback: fb("편지 속 you는 받는 사람(Grandma)을 가리킵니다. find의 과거형은 found입니다.", "find → found", "편지글에서는 I(쓴 사람)와 you(받는 사람)가 누구인지 먼저 정하세요.", "I found my keys in my bag.", "가방에서 열쇠를 찾았다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading"], source: "I was tired, but it was worth it.",
        answers: ["피곤했지만 그럴 가치가 있었다", "나는 피곤했지만 그만한 가치가 있었다", "피곤했지만 보람이 있었다", "피곤했지만 그럴 만한 가치가 있었다"],
        feedback: fb("be worth it은 '(수고할) 가치가 있다, 보람이 있다'라는 뜻의 자주 쓰는 표현입니다.", "It was worth it. = 그럴 만한 가치가 있었다.", "힘든 일 뒤의 만족감을 말할 때 꼭 써 보세요.", "The hike was hard, but the view was worth it.", "등산은 힘들었지만 경치가 그만한 가치가 있었다."),
      },
      {
        id: `${U}-l7-e6`, type: "mcq", tags: ["reading", "grammar:past-simple-irregular"], prompt: "Which verb in the postcard is a REGULAR past form?",
        options: [
          { text: "bought", why: "buy → bought, 불규칙입니다." },
          { text: "drove", why: "drive → drove, 불규칙입니다." },
          { text: "climbed", why: "정답. climb + ed, 규칙동사입니다(b는 묵음)." },
          { text: "saw", why: "see → saw, 불규칙입니다." },
        ],
        answer: 2,
        feedback: fb("규칙동사는 -ed로 끝나고(arrived, rented, climbed, rained), 불규칙동사는 형태가 바뀝니다(drove, saw, bought, found).", "규칙: -ed / 불규칙: 형태 변화", "읽은 글에서 과거형을 모두 찾아 두 그룹으로 나누는 연습이 효과적입니다.", "We arrived late and went straight to bed.", "늦게 도착해서 바로 잤다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: my best trip", titleKo: "듣기: 최고의 여행",
    objective: "최고의 여행에 대한 짧은 이야기를 듣고 장소·기간·활동을 파악하며, 과거형 동사를 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:past-simple-irregular"],
        audio: "My best trip was to Vietnam three years ago.",
        answers: ["My best trip was to Vietnam three years ago"],
        feedback: fb("three years ago처럼 '숫자 + 기간 + ago'는 지금부터 거꾸로 센 과거 시점입니다.", "기간 + ago = ~ 전에", "ago는 항상 기간 뒤에 옵니다: ago three years ✗.", "I moved here five years ago.", "5년 전에 이곳으로 이사 왔다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "We spent ten days there, mostly in Hoi An.", options: ["Two days", "Ten days", "Twelve days"], answers: ["Ten days"],
        feedback: fb("spend + 기간 = (시간을) 보내다. spent는 spend의 과거형입니다.", "spend → spent + 기간", "숫자를 들을 때 단위(days, weeks)까지 함께 잡으세요.", "We spent the whole day at the museum.", "우리는 박물관에서 하루를 다 보냈다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "grammar:past-simple-irregular"],
        audio: "We took a cooking class and made spring rolls.",
        answers: ["We took a cooking class and made spring rolls"],
        feedback: fb("took(take), made(make) 모두 불규칙 과거형입니다. take a class는 '수업을 듣다'라는 연어입니다.", "take a class / make food", "받아 적을 때 동사가 과거형인지 다시 확인하세요.", "I took a yoga class in Bali.", "발리에서 요가 수업을 들었다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "The food was great, but the weather was too hot for me.", options: ["The speaker didn't like the food.", "The speaker found the weather too hot.", "The weather was perfect."], answers: ["The speaker found the weather too hot."],
        feedback: fb("but 뒤 내용이 화자의 불만입니다: too hot for me.", "too + 형용사 = 지나치게 ~한 (부정적)", "too는 '너무 ~해서 좋지 않다'는 부정적 느낌이라는 점을 기억하세요.", "The room was too small for four people.", "그 방은 네 명이 쓰기엔 너무 작았다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:did"],
        audio: "I didn't want to come home.", answers: ["I didn't want to come home", "I did not want to come home"],
        feedback: fb("didn't want to는 빠르게 [디든원투]처럼 들립니다. 'come home'에는 to를 쓰지 않습니다.", "didn't want to + 원형 / come home (to 없음)", "home 앞에는 to를 쓰지 않습니다: go home, come home.", "We didn't want to leave the beach.", "우리는 해변을 떠나고 싶지 않았다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-simple-irregular"],
        target: "What was your best trip?", promptKo: "가장 좋았던 여행을 2문장 이상으로 말하세요: 어디, 언제, 무엇을 했는지.",
        requirements: [
          { pattern: "\\b(was|went|visited)\\b", label: "과거형 (was / went…)" },
          { pattern: "\\b(ago|last|in 20\\d\\d|when i was)\\b", label: "과거 시점" },
        ],
        feedback: fb("'My best trip was to + 장소'로 시작하고 시점과 활동을 과거형으로 덧붙이면 완성된 답이 됩니다.", "My best trip was to … + 과거 시점", "들은 이야기의 구조(장소→기간→활동→소감)를 그대로 빌려 쓰세요.", "My best trip was to Japan when I was in college.", "가장 좋았던 여행은 대학생 때 간 일본이었다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a holiday email", titleKo: "쓰기: 휴가 이메일",
    objective: "친구에게 지난 휴가를 이야기하는 짧은 이메일을 인사·과거 이야기·소감·마무리 순서로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which is the best opening for an email to a friend?",
        options: [
          { text: "Dear Sir or Madam,", why: "누구인지 모르는 상대에게 쓰는 격식체 인사입니다." },
          { text: "Hi Jisoo, how are you?", why: "정답. 친구에게 쓰는 자연스러운 비격식 인사입니다." },
          { text: "To whom it may concern,", why: "공식 문서에 쓰는 아주 딱딱한 표현입니다." },
        ],
        answer: 1,
        feedback: fb("친구에게는 Hi / Hey + 이름으로 시작하고, 안부를 한 줄 묻는 것이 자연스럽습니다.", "Hi + 이름, (안부)", "마무리는 See you soon, / Take care, / Love, 등을 씁니다.", "Hey Minho, long time no see!", "민호야, 오랜만이야!"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:past-simple-irregular"], sentence: "Last week I go to Busan and eat a lot of seafood.",
        answers: ["Last week I went to Busan and ate a lot of seafood"],
        feedback: fb("Last week가 있으므로 두 동사 모두 과거형(went, ate)이어야 합니다.", "과거 시점 → 모든 동사 과거형", "글을 다 쓴 뒤 동사에만 표시를 하며 시제를 점검하세요.", "Yesterday I cleaned my room and did the laundry.", "어제 방을 청소하고 빨래를 했다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:past-simple-irregular"],
        prompt: "Write an email (5–7 sentences) to a friend about your last holiday.",
        promptKo: "친구에게 지난 휴가를 이야기하는 이메일을 5~7문장으로 쓰세요. 인사, 어디·언제, 한 일 두 가지 이상, 소감, 마무리 인사를 넣으세요.",
        minWords: 40,
        requirements: [
          { pattern: "^\\s*(hi|hey|hello|dear)\\b", label: "인사로 시작 (Hi …)" },
          { pattern: "\\b(went|visited|stayed|traveled|travelled)\\b", label: "어디에 갔는지 (went / visited…)" },
          { pattern: "\\b(ate|saw|took|bought|swam|had|met|made|found|drove|rode)\\b", label: "불규칙 과거형 1개 이상" },
          { pattern: "\\b(last|ago|yesterday)\\b", label: "과거 시점 (last…, …ago)" },
          { pattern: "\\b(see you|take care|love|bye|talk soon|best)\\b", label: "마무리 인사" },
        ],
        sample: "Hi Jisoo, how are you? Last month I went to Gyeongju with my sister. We stayed at a traditional hanok guesthouse. We rented bikes and rode to Bulguksa Temple. In the evening, we ate delicious bread and saw the lights at Donggung Palace. It was amazing! See you soon, Mina",
        feedback: fb("이메일은 인사 → 무엇을 했는지(과거형) → 소감 → 마무리 순서로 쓰면 읽기 편합니다.", "인사 + 과거 이야기 + 소감 + 마무리", "불규칙동사 과거형을 쓸 때 철자(bought, saw, ate)를 한 번 더 확인하세요.", "We had a great time. I'll show you the photos!", "정말 즐거웠어. 사진 보여 줄게!"),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 1 exam", titleKo: "1단원 시험",
    objective: "A2 1단원의 어휘, 불규칙 과거형, 과거 의문문, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:past-simple-irregular"], sentence: "She ___ (think) the hotel was too expensive.",
        answers: ["thought"], traps: { thinked: "think는 불규칙동사입니다. 과거형은 thought.", taught: "taught는 teach(가르치다)의 과거형입니다." },
        feedback: fb("think → thought. -ought 묶음(buy–bought, bring–brought)입니다.", "think → thought", "thought(생각했다)와 taught(가르쳤다)는 철자가 비슷하니 뜻으로 구별하세요.", "I thought you were in Busan.", "네가 부산에 있는 줄 알았어."),
      },
      {
        id: `${U}-ex-e2`, type: "correct", tags: ["grammar:did"], sentence: "Did they enjoyed the festival?",
        answers: ["Did they enjoy the festival"],
        feedback: fb("Did 의문문의 동사는 원형입니다.", "Did + 주어 + 동사원형?", "규칙동사도 마찬가지로 -ed를 빼야 합니다.", "Did you call your mom?", "엄마한테 전화했어?"),
      },
      {
        id: `${U}-ex-e3`, type: "mcq", tags: ["grammar:wh-questions", "grammar:subject-questions"], prompt: "Choose the correct question.",
        options: [
          { text: "What did happen at the beach?", why: "What이 주어이므로 did 없이 happened를 씁니다." },
          { text: "What happened at the beach?", why: "정답. 주어를 묻는 질문은 의문사 + 과거형 동사." },
          { text: "What happen at the beach?", why: "과거의 일을 묻고 있으므로 happened가 맞습니다." },
        ],
        answer: 1,
        feedback: fb("'무슨 일이 일어났어?'에서 What은 주어입니다. 주어 질문에는 did를 쓰지 않습니다.", "What happened?", "Who called? / What broke? 도 같은 구조입니다.", "Who won the game?", "누가 경기에서 이겼어?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:stay"], sentence: "We stayed ___ my uncle for a week.",
        answers: ["with"], traps: { at: "at은 숙소(at a hotel)에 씁니다. 사람과 함께 지내는 것은 with.", in: "사람 앞에는 in을 쓰지 않습니다." },
        feedback: fb("사람의 집에서 지내는 것은 stay with + 사람입니다.", "stay with + 사람 / stay at + 숙소", "at my uncle's (house)라고 하면 at도 가능합니다.", "I stayed at my uncle's place.", "나는 삼촌 집에서 지냈다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:amazing"], prompt: "The fireworks were ___. Everyone was ___.",
        options: [
          { text: "amazed / amazing", why: "불꽃놀이는 놀라움을 주는 대상(amazing), 사람들은 놀란 상태(amazed)입니다." },
          { text: "amazing / amazed", why: "정답." },
          { text: "amazing / amazing", why: "Everyone was amazing은 '모두 대단한 사람이었다'라는 뜻이 됩니다." },
        ],
        answer: 1,
        feedback: fb("대상은 -ing, 사람의 감정은 -ed입니다.", "It was amazing. / I was amazed.", "bored/boring, excited/exciting에도 똑같이 적용됩니다.", "The movie was boring, so I was bored.", "영화가 지루해서 나는 지루했다."),
      },
      {
        id: `${U}-ex-e6`, type: "translate", direction: "ko-en", tags: ["grammar:past-simple-irregular", "vocab:flight"], source: "우리 비행기가 늦어서 공항에서 세 시간 기다렸다.",
        answers: ["Our flight was late, so we waited at the airport for three hours", "Our flight was delayed, so we waited at the airport for three hours", "Our flight was late so we waited three hours at the airport", "Our flight was delayed so we waited three hours at the airport"],
        feedback: fb("항공편은 flight, 늦다는 was late / was delayed, 결과는 so로 연결합니다.", "flight was delayed, so …", "기간은 for + 기간: for three hours.", "The train was late, so I took a taxi.", "기차가 늦어서 택시를 탔다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:past-simple-irregular"],
        audio: "I lost my passport, but a tourist found it.", answers: ["I lost my passport, but a tourist found it", "I lost my passport but a tourist found it"],
        feedback: fb("lose → lost, find → found. 두 불규칙 과거형이 대조(but)로 이어집니다.", "lose–lost / find–found", "lost의 /st/, found의 /nd/처럼 끝 자음이 겹치는 소리를 끝까지 들으세요.", "I lost my umbrella on the bus.", "버스에 우산을 두고 내렸다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: POSTCARD, question: "When does the family go home?",
        options: [
          { text: "On Saturday", why: "토요일은 도착한 날입니다." },
          { text: "On Tuesday", why: "정답: 'We fly home on Tuesday.'" },
          { text: "Yesterday", why: "어제는 일출을 본 날입니다." },
        ],
        answer: 1,
        feedback: fb("'We fly home on Tuesday'는 현재시제지만 정해진 일정(미래)을 말합니다.", "현재시제 = 확정된 일정", "엽서 속 과거 이야기와 앞으로의 일정을 구별하세요.", "Our train leaves at 9 tomorrow.", "우리 기차는 내일 9시에 출발한다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:past-vowels", "speaking"],
        target: "We swam, ate, and slept.",
        feedback: fb("swam /æ/, ate /eɪ/, slept /e/ 세 가지 모음을 구별하며 나열 억양(↗ ↗ ↘)으로 말하세요.", "swam /swæm/ · ate /eɪt/ · slept /slept/", "나열할 때 마지막 항목에서만 억양을 내립니다.", "We walked, talked, and laughed.", "우리는 걷고, 이야기하고, 웃었다."),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:did"],
        prompt: "Write 3 questions you can ask a friend about their trip.",
        promptKo: "친구의 여행에 대해 물어볼 과거 의문문 3개를 쓰세요. 의문사 질문을 2개 이상 넣으세요.",
        minWords: 12,
        requirements: [
          { pattern: "\\b(where|when|what|who|how|why) did\\b", label: "의문사 + did 질문" },
          { pattern: "\\bdid \\w+ \\w+", label: "Did + 주어 + 동사원형" },
          { pattern: "\\?", label: "물음표" },
        ],
        sample: "Where did you go? What did you eat there? Did you take a lot of photos?",
        feedback: fb("과거 의문문은 '(의문사) + did + 주어 + 동사원형?' 하나의 틀로 만들 수 있습니다.", "(Wh-) + did + 주어 + 원형?", "did 뒤 동사가 원형인지 꼭 다시 보세요.", "How long did you stay?", "얼마나 머물렀어?"),
      },
    ],
  },
];
