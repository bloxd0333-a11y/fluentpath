import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u12";

const JEJU =
  "Jeju: an island shaped by fire\nRising out of the sea about 80 kilometres south of the Korean peninsula, Jeju is an island created by volcanic eruptions. At its centre stands Hallasan, which, at 1,950 metres, is the highest mountain in South Korea. Covered in snow in winter and wrapped in mist for much of the year, the mountain can be seen from almost everywhere on the island.\nFormed by an underwater eruption thousands of years ago, Seongsan Ilchulbong, or 'Sunrise Peak', rises steeply from the sea on the island's eastern coast. Having climbed the steps to the top before dawn, visitors watch the sun come up over the ocean. In 2007, the peak, Hallasan and a system of lava tubes were added to UNESCO's World Heritage List.\nJeju is not only famous for its landscape. Walking along the rocky shore, you may see the haenyeo, women who dive into the cold sea without oxygen tanks to collect shellfish and seaweed. Their tradition, passed down from mothers to daughters, was recognised by UNESCO as part of the world's intangible cultural heritage in 2016. Today, however, most haenyeo are over sixty, and fewer young women are choosing this difficult job.\nFor travellers wanting to see more than the beaches, the island has a network of long-distance walking paths called the Olle trails. Following the coast and passing through small villages, they offer a slower way to experience the island.";

export const b2u12: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Description and setting", titleKo: "묘사와 배경 어휘",
      objective: "장소와 분위기를 생생하게 묘사하는 형용사(vivid, bustling, tranquil, picturesque, dazzling, breathtaking)를 익힙니다.",
      vocabIds: ["vivid", "bustling", "tranquil", "picturesque", "dazzling", "breathtaking"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:bustling"], prompt: "The market was ___ with shoppers, sellers and street musicians.",
          options: [
            { text: "bustling", why: "정답. bustling with = ~로 북적이는." },
            { text: "tranquil", why: "tranquil은 고요한입니다." },
            { text: "vivid", why: "vivid는 생생한입니다." },
          ],
          answer: 0,
          feedback: fb("bustling with = ~로 북적거리는.", "The market was bustling with shoppers.", "a bustling city.", "Seoul is a bustling city.", "서울은 분주한 도시다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:tranquil"], sentence: "After the noisy city, the small temple felt calm and ___.",
          answers: ["tranquil", "peaceful", "quiet"], traps: { tranquility: "형용사 tranquil이 필요합니다.", tranquilly: "feel + 형용사." },
          feedback: fb("tranquil = 고요하고 평화로운.", "The temple felt calm and tranquil.", "명사 tranquillity.", "a tranquil lake", "고요한 호수"),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:vivid"], prompt: "She still has ___ memories of her first trip abroad.",
          options: [
            { text: "vivid", why: "정답. 생생한 기억." },
            { text: "bustling", why: "기억을 꾸미지 않습니다." },
            { text: "breathtaking", why: "memories와 어울리지 않습니다." },
          ],
          answer: 0,
          feedback: fb("vivid memories = 생생한 기억.", "She has vivid memories of her first trip.", "vivid colours / description.", "a vivid description", "생생한 묘사"),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:breathtaking"], sentence: "The view from the top was breath-taken.",
          answers: ["The view from the top was breathtaking", "The view from the top was breath-taking"],
          feedback: fb("breathtaking = 숨 막힐 듯 아름다운.", "The view from the top was breathtaking.", "-ing 형용사.", "a breathtaking view", "숨 막히는 경치"),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:picturesque"], sentence: "We stayed in a ___ village with stone houses and flowers everywhere.",
          answers: ["picturesque", "pretty", "charming", "beautiful"], traps: { picturesk: "철자 picturesque.", pictured: "그림 같은 = picturesque." },
          feedback: fb("picturesque = 그림 같은.", "a picturesque village", "-esque 발음 /esk/.", "a picturesque harbour", "그림 같은 항구"),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:dazzling"], ko: "눈부신 햇빛이 바다 위에서 반짝였다.",
          words: ["Dazzling", "sunlight", "sparkled", "on", "the", "sea"], answers: ["Dazzling sunlight sparkled on the sea"],
          feedback: fb("dazzling = 눈부신.", "Dazzling sunlight sparkled on the sea.", "a dazzling smile도 가능.", "a dazzling performance", "눈부신 공연"),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:tranquil", "vocab:bustling"], source: "그 섬은 분주한 도시와 완전히 달리 고요했다.",
          answers: ["The island was tranquil, completely unlike the bustling city", "The island was completely different from the bustling city because it was tranquil", "Unlike the bustling city, the island was completely tranquil", "The island was tranquil, totally unlike the bustling city", "Unlike the bustling city, the island was very tranquil", "The island was peaceful, completely unlike the bustling city", "Unlike the busy city, the island was completely tranquil"],
          feedback: fb("unlike = ~와 달리.", "Unlike the bustling city, the island was tranquil.", "대조 묘사.", "Unlike Seoul, it's quiet.", "서울과 달리 조용하다."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Present participle clauses", titleKo: "현재분사구문",
      objective: "접속사와 주어를 생략하고 -ing로 시작하는 분사구문으로 동시 동작, 연속 동작, 이유를 간결하게 표현합니다.",
      grammarTopicId: "present-participle-clauses",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:present-participle-clauses"], prompt: "___ along the beach, we saw a group of dolphins.",
          options: [
            { text: "Walking", why: "정답. While we were walking의 축약." },
            { text: "Walked", why: "우리가 걷는 능동 동작이므로 -ing." },
            { text: "To walk", why: "목적의 뜻이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("동시 동작 → -ing.", "Walking along the beach, we saw dolphins.", "주어는 주절과 같아야 합니다.", "Smiling, she opened the door.", "그녀는 웃으며 문을 열었다."),
        },
        {
          id: `${U}-l2-e2`, type: "transform", tags: ["grammar:present-participle-clauses"], instruction: "Rewrite with a participle clause at the start.", source: "Because I didn't know the way, I asked a police officer.",
          answers: ["Not knowing the way, I asked a police officer", "Not knowing the way I asked a police officer"],
          feedback: fb("이유 + 부정 → Not + -ing.", "Not knowing the way, I asked a police officer.", "not은 -ing 앞.", "Not having a car, we took the bus.", "차가 없어서 버스를 탔다."),
        },
        {
          id: `${U}-l2-e3`, type: "fill", tags: ["grammar:present-participle-clauses"], sentence: "She sat by the window, ___ (watch) the rain.",
          answers: ["watching"], traps: { watched: "그녀가 보는 능동 → watching.", "to watch": "동시 동작은 -ing." },
          feedback: fb("주절 뒤 -ing = 동시 동작.", "She sat by the window, watching the rain.", "쉼표 + -ing.", "He left, slamming the door.", "그는 문을 쾅 닫으며 나갔다."),
        },
        {
          id: `${U}-l2-e4`, type: "correct", tags: ["grammar:present-participle-clauses"], sentence: "Opened the letter, she began to cry.",
          answers: ["Opening the letter, she began to cry", "On opening the letter, she began to cry", "Having opened the letter, she began to cry"],
          feedback: fb("그녀가 연 것(능동) → Opening.", "Opening the letter, she began to cry.", "수동일 때만 p.p.", "Reading the news, he frowned.", "뉴스를 읽으며 그는 얼굴을 찡그렸다."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:present-participle-clauses"], prompt: "'Feeling tired, I went to bed early.' What does the participle clause show?",
          options: [
            { text: "the reason", why: "정답. Because I felt tired." },
            { text: "a condition", why: "조건(if)이 아닙니다." },
            { text: "a contrast", why: "대조(although)가 아닙니다." },
          ],
          answer: 0,
          feedback: fb("분사구문의 뜻은 문맥으로.", "Feeling tired = Because I felt tired", "이유·시간·동시 동작.", "Being shy, he said nothing.", "수줍음이 많아서 그는 아무 말도 하지 않았다."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:present-participle-clauses"], ko: "역에 도착하자마자 그는 택시를 불렀다.",
          words: ["Arriving", "at", "the", "station,", "he", "called", "a", "taxi"], answers: ["Arriving at the station, he called a taxi"],
          feedback: fb("시간 순서 → -ing.", "Arriving at the station, he called a taxi.", "바로 이어진 동작.", "Getting home, I made tea.", "집에 와서 차를 끓였다."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:present-participle-clauses"], source: "음악을 들으며 그녀는 공원을 달렸다.",
          answers: ["Listening to music, she ran in the park", "Listening to music, she ran through the park", "She ran in the park, listening to music", "She ran through the park, listening to music", "Listening to music, she went running in the park", "Listening to music, she jogged in the park", "She jogged in the park, listening to music", "Listening to music, she ran around the park"],
          feedback: fb("~하며 = -ing.", "Listening to music, she ran in the park.", "앞이나 뒤 모두 가능.", "She cooked, singing loudly.", "그녀는 크게 노래하며 요리했다."),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: pausing for participle clauses", titleKo: "발음: 분사구문 끊어 읽기",
      objective: "분사구문과 주절 사이(쉼표 자리)에서 짧게 쉬고, 분사구문 끝을 살짝 올려 문장이 이어진다는 것을 알리는 리듬을 익힙니다.",
      pronunciationId: "participle-pausing",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:participle-pausing"], prompt: "Where is the natural pause? 'Walking along the beach we saw dolphins.'",
          options: [
            { text: "Walking along the beach | we saw dolphins.", why: "정답. 분사구문 뒤(쉼표 자리)." },
            { text: "Walking | along the beach we saw dolphins.", why: "분사구문 중간을 끊었습니다." },
            { text: "Walking along the beach we saw | dolphins.", why: "주절 중간을 끊었습니다." },
          ],
          answer: 0,
          feedback: fb("쉼표 자리 = 쉼.", "WALKing along the BEACH ↗ | we saw DOLphins ↘", "분사구문 끝은 살짝 올림.", "Feeling tired ↗ | I went home ↘", "피곤해서 집에 갔다."),
        },
        {
          id: `${U}-l3-e2`, type: "mcq", tags: ["pron:participle-pausing"], prompt: "How should the voice go at the end of 'Feeling tired,' in 'Feeling tired, I went home'?",
          options: [
            { text: "slightly up or level", why: "정답. 아직 문장이 끝나지 않았다는 신호." },
            { text: "sharply down", why: "문장이 끝난 것처럼 들립니다." },
            { text: "no change, no pause", why: "의미 단위가 흐려집니다." },
          ],
          answer: 0,
          feedback: fb("미완성 덩어리 → ↗ 또는 →.", "FEELing TIRED ↗ | I went HOME ↘", "마지막만 확실히 내림.", "Having eaten ↗ | we left ↘", "식사를 마치고 우리는 떠났다."),
        },
        {
          id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:participle-pausing", "speaking"],
          target: "Looking out of the window, she saw the mountains.",
          feedback: fb("분사구문 | 주절.", "LOOKing out of the WINdow ↗ | she SAW the MOUNtains ↘", "out_of_the → [아우러브더].", "Looking up, he smiled.", "올려다보며 그는 웃었다."),
        },
        {
          id: `${U}-l3-e4`, type: "speak", mode: "repeat", tags: ["pron:participle-pausing", "speaking"],
          target: "Built in the sixteenth century, the castle is now a museum.",
          feedback: fb("과거분사구문도 같은 리듬.", "BUILT in the sixTEENTH CENtury ↗ | the CAStle is NOW a muSEum ↘", "sixteenth는 뒤 강세.", "Built in 1990, it's quite new.", "1990년에 지어져 꽤 새것이다."),
        },
        {
          id: `${U}-l3-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:participle-pausing"],
          audio: "Having finished the report, she went home.",
          options: ["She finished the report and then went home.", "She went home and then finished the report.", "She didn't finish the report."], answers: ["She finished the report and then went home."],
          feedback: fb("Having + p.p. = 먼저 한 일.", "HAVing FINished the rePORT ↗ | she went HOME ↘", "having은 약하게 시작.", "Having said that, …", "그렇긴 하지만, …"),
        },
        {
          id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:participle-pausing", "speaking"],
          target: "She left the room, closing the door quietly.",
          feedback: fb("주절 뒤 분사구문 앞에서 짧은 쉼.", "she LEFT the ROOM → | CLOSing the DOOR QUIetly ↘", "끝에서 확실히 내림.", "He waved, smiling.", "그는 웃으며 손을 흔들었다."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Describe a scene", titleKo: "말하기: 장면 묘사",
      objective: "사진이나 기억 속 장면을 분사구문과 묘사 형용사를 사용해 생생하게 설명합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:present-participle-clauses"],
          target: "In the foreground, a man is sitting on a bench, reading a newspaper.",
          feedback: fb("위치 + 인물 + 분사구문.", "in the FOREground ↗ | a MAN is SITting on a BENCH → | READing a NEWSpaper ↘", "foreground / background.", "In the background, there's a lake.", "배경에 호수가 있다."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:bustling"],
          target: "Friend: Describe a busy place you know well. What's happening there?", promptKo: "북적이는 장소를 묘사하세요. bustling / crowded 같은 형용사와 -ing 분사구문(people …ing)을 쓰세요.",
          requirements: [
            { pattern: "\\b(bustling|crowded|busy|lively|packed|noisy)\\b", label: "묘사 형용사" },
            { pattern: "\\b[a-z]+ing\\b[^.]*\\b[a-z]+ing\\b|,\\s*[a-z]+ing\\b", label: "-ing 묘사" },
          ],
          feedback: fb("장소 + 사람들이 하는 일.", "Myeongdong is always bustling. Tourists are walking around, carrying shopping bags, and street sellers are shouting, trying to attract customers.", "-ing로 동시 동작 나열.", "Kids were running around, laughing.", "아이들이 웃으며 뛰어다녔다."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:tranquil"],
          target: "Friend: Now describe the most peaceful place you've ever been to.", promptKo: "가장 평화로웠던 장소를 tranquil / peaceful / calm 등과 감각 묘사(could hear / could see)로 설명하세요.",
          requirements: [
            { pattern: "\\b(tranquil|peaceful|calm|quiet|still|serene)\\b", label: "고요함 형용사" },
            { pattern: "\\b(hear|heard|see|saw|smell|smelled|smelt|feel|felt)\\b", label: "감각 동사" },
          ],
          feedback: fb("형용사 + 감각.", "The most tranquil place I've been to was a small temple in the mountains. All I could hear was the wind and birds singing.", "All I could hear was … 강조 구조.", "All I could see was snow.", "보이는 건 눈뿐이었다."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:present-participle-clauses"],
          target: "Friend: What did you do when you first arrived there?", promptKo: "도착했을 때 한 일을 분사구문으로 시작하세요(Arriving …, / Having arrived …,).",
          requirements: [
            { pattern: "^\\W*(arriving|having|getting|walking|reaching|entering|stepping|feeling|seeing|looking)\\b", label: "분사구문으로 시작" },
          ],
          feedback: fb("분사구문 + 주절.", "Arriving late in the afternoon, I sat down by the pond and just listened to the silence.", "주어 일치.", "Having arrived, we unpacked.", "도착해서 우리는 짐을 풀었다."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:vivid"],
          target: "Friend: Why do you think you remember that place so clearly?", promptKo: "그 장소를 생생하게 기억하는 이유를 vivid / memory / because로 말하세요.",
          requirements: [
            { pattern: "\\b(vivid|vividly|clearly|memory|memories|remember)\\b", label: "기억 표현" },
            { pattern: "\\b(because|since|as)\\b", label: "이유" },
          ],
          feedback: fb("이유 설명.", "I have such vivid memories of it because it was the first time I'd travelled on my own.", "such + 형용사 + 명사.", "It's a vivid memory.", "그건 생생한 기억이야."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Nature and landscape", titleKo: "자연과 풍경 어휘",
      objective: "자연 풍경을 묘사하는 단어(landscape, rugged, cliff, valley, meadow, glacier)를 익힙니다.",
      vocabIds: ["landscape", "rugged", "cliff", "valley", "meadow", "glacier"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:landscape"], prompt: "The ___ of Iceland is famous for its volcanoes and waterfalls.",
          options: [
            { text: "landscape", why: "정답. 넓은 지역의 풍경." },
            { text: "scene", why: "scene은 특정 장면입니다." },
            { text: "view", why: "view는 한 지점에서 보이는 경치입니다." },
          ],
          answer: 0,
          feedback: fb("landscape = 지형적 풍경.", "The landscape of Iceland is famous.", "view = 보이는 경치.", "a dramatic landscape", "극적인 풍경"),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:rugged"], sentence: "The coast is wild and ___, with sharp rocks and steep hills.",
          answers: ["rugged", "rocky"], traps: { rough: "지형에는 rugged가 더 자연스럽습니다.", ragged: "ragged는 해진 옷 등에 씁니다." },
          feedback: fb("rugged = 바위가 많고 험한.", "The coast is wild and rugged.", "rugged mountains.", "rugged terrain", "험한 지형"),
        },
        {
          id: `${U}-l5-e3`, type: "fill", tags: ["vocab:valley"], sentence: "A river runs through the ___ between the two mountains.",
          answers: ["valley"], traps: { vally: "철자 valley.", volley: "volley는 배구·테니스 용어입니다." },
          feedback: fb("valley = 계곡, 골짜기.", "A river runs through the valley.", "복수 valleys.", "a green valley", "푸른 계곡"),
        },
        {
          id: `${U}-l5-e4`, type: "correct", tags: ["vocab:cliff"], sentence: "The house stands on the edge of a clif above the sea.",
          answers: ["The house stands on the edge of a cliff above the sea", "The house stands at the edge of a cliff above the sea"],
          feedback: fb("철자 cliff.", "The house stands on the edge of a cliff.", "the edge of a cliff.", "white cliffs", "하얀 절벽"),
        },
        {
          id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:glacier"], prompt: "A ___ is a huge, slowly moving mass of ice.",
          options: [
            { text: "glacier", why: "정답. 빙하." },
            { text: "meadow", why: "meadow는 풀밭입니다." },
            { text: "valley", why: "valley는 계곡입니다." },
          ],
          answer: 0,
          feedback: fb("glacier = 빙하.", "A glacier is a huge mass of ice.", "영 /ˈɡlæsiə/, 미 /ˈɡleɪʃər/.", "The glacier is melting.", "빙하가 녹고 있다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:meadow"], ko: "소들이 들꽃이 가득한 초원에서 풀을 뜯고 있었다.",
          words: ["Cows", "were", "grazing", "in", "a", "meadow", "full", "of", "wild", "flowers"], answers: ["Cows were grazing in a meadow full of wild flowers"],
          feedback: fb("meadow = 풀밭, 초원.", "Cows were grazing in a meadow.", "full of = ~로 가득한.", "a flower meadow", "꽃밭"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:landscape", "vocab:glacier"], source: "빙하가 수천 년에 걸쳐 이 풍경을 만들었다.",
          answers: ["Glaciers shaped this landscape over thousands of years", "Glaciers created this landscape over thousands of years", "Glaciers formed this landscape over thousands of years", "A glacier shaped this landscape over thousands of years", "This landscape was shaped by glaciers over thousands of years", "This landscape was formed by glaciers over thousands of years", "Glaciers made this landscape over thousands of years"],
          feedback: fb("over + 기간 = ~에 걸쳐.", "Glaciers shaped this landscape over thousands of years.", "shape = 형성하다.", "Wind shaped the rocks.", "바람이 바위를 깎았다."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Past and perfect participle clauses", titleKo: "과거·완료 분사구문",
      objective: "수동의 뜻을 가진 과거분사구문(Built in 1900, …)과 먼저 일어난 일을 나타내는 완료 분사구문(Having finished …, …)을 씁니다.",
      grammarTopicId: "past-perfect-participle-clauses",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:past-perfect-participle-clauses"], prompt: "___ in 1890, the bridge is still in use today.",
          options: [
            { text: "Built", why: "정답. 다리는 지어진 것(수동)." },
            { text: "Building", why: "다리가 짓는 것이 아닙니다." },
            { text: "Having building", why: "Having 뒤에는 과거분사가 와야 하고, 다리는 지어지는 대상이므로 수동의 Built가 맞습니다." },
          ],
          answer: 0,
          feedback: fb("수동 → 과거분사.", "Built in 1890, the bridge is still in use.", "= The bridge, which was built in 1890, …", "Written in 1960, the book …", "1960년에 쓰인 그 책은 …"),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:past-perfect-participle-clauses"], sentence: "___ (finish) her homework, she went out to play.",
          answers: ["Having finished", "Finishing"], traps: { Finished: "그녀가 끝낸 능동 + 먼저 → Having finished.", "Had finished": "분사구문은 Having + p.p." },
          feedback: fb("먼저 끝난 일 → Having + p.p.", "Having finished her homework, she went out.", "순서를 분명히.", "Having eaten, we left.", "식사 후 우리는 떠났다."),
        },
        {
          id: `${U}-l6-e3`, type: "transform", tags: ["grammar:past-perfect-participle-clauses"], instruction: "Rewrite with 'Having …'.", source: "After he had lived in Japan for ten years, he spoke Japanese fluently.",
          answers: ["Having lived in Japan for ten years, he spoke Japanese fluently", "Having lived in Japan for 10 years, he spoke Japanese fluently"],
          feedback: fb("After + 과거완료 → Having + p.p.", "Having lived in Japan for ten years, he spoke Japanese fluently.", "주어 일치.", "Having worked there, I know the area.", "거기서 일해 봐서 그 지역을 안다."),
        },
        {
          id: `${U}-l6-e4`, type: "correct", tags: ["grammar:past-perfect-participle-clauses"], sentence: "Surrounding by mountains, the village is very peaceful.",
          answers: ["Surrounded by mountains, the village is very peaceful", "Surrounded by mountains the village is very peaceful"],
          feedback: fb("마을이 둘러싸인 것(수동) → Surrounded.", "Surrounded by mountains, the village is very peaceful.", "by가 있으면 대개 수동.", "Covered in snow, the hills looked white.", "눈에 덮여 언덕이 하얗게 보였다."),
        },
        {
          id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:past-perfect-participle-clauses"], prompt: "Which sentence means 'They were told about the danger, so they left'?",
          options: [
            { text: "Having been told about the danger, they left.", why: "정답. 완료 수동 분사구문." },
            { text: "Having told about the danger, they left.", why: "그들이 말해 준 것이 됩니다." },
            { text: "Telling about the danger, they left.", why: "능동이고 뜻이 다릅니다." },
          ],
          answer: 0,
          feedback: fb("Having been + p.p. = 먼저 + 수동.", "Having been told about the danger, they left.", "완료 수동.", "Having been warned, we were careful.", "경고를 받아서 우리는 조심했다."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:past-perfect-participle-clauses"], ko: "1950년대에 처음 출판된 그 소설은 여전히 인기가 있다.",
          words: ["First", "published", "in", "the", "1950s,", "the", "novel", "is", "still", "popular"], answers: ["First published in the 1950s, the novel is still popular"],
          feedback: fb("부사 + 과거분사.", "First published in the 1950s, the novel is still popular.", "first, originally 등을 앞에.", "Originally designed for kids, …", "원래 아이들을 위해 만들어진 …"),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:past-perfect-participle-clauses"], source: "그 이메일을 읽고 나서 그는 회의를 취소했다.",
          answers: ["Having read the email, he cancelled the meeting", "Having read the email, he canceled the meeting", "After reading the email, he cancelled the meeting", "After reading the email, he canceled the meeting", "After he had read the email, he cancelled the meeting", "After he read the email, he cancelled the meeting", "After he read the email, he canceled the meeting", "Having read the e-mail, he cancelled the meeting"],
          feedback: fb("먼저 일어난 일 → Having + p.p.", "Having read the email, he cancelled the meeting.", "After -ing도 가능.", "Having seen it, I agree.", "그걸 봤으니 동의해."),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: a travel feature", titleKo: "읽기: 여행 특집",
      objective: "제주도의 화산 지형과 해녀 문화를 소개하는 여행 특집 기사를 읽고, 분사구문이 무엇을 꾸미는지 파악하며 세부 정보를 정확하게 찾습니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: JEJU, question: "How was Jeju created?",
          options: [
            { text: "By volcanic eruptions", why: "정답." },
            { text: "By glaciers", why: "빙하는 나오지 않습니다. created by 뒤의 volcanic eruptions가 답입니다." },
            { text: "By people building land in the sea", why: "사람이 만든 땅이라는 말은 없습니다. created by 뒤의 volcanic eruptions가 답입니다." },
          ],
          answer: 0,
          feedback: fb("첫 문장의 주요 정보.", "Jeju is an island created by volcanic eruptions.", "created by = ~에 의해 만들어진.", "a lake created by a dam", "댐으로 만들어진 호수"),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: JEJU, question: "How high is Hallasan?",
          options: [
            { text: "1,950 metres", why: "정답." },
            { text: "80 kilometres", why: "한반도에서의 거리입니다." },
            { text: "2,007 metres", why: "2007은 연도입니다." },
          ],
          answer: 0,
          feedback: fb("숫자 정보 구별.", "at 1,950 metres, is the highest mountain in South Korea", "at + 높이.", "At 8,849 metres, Everest is the highest.", "8,849미터로 에베레스트가 가장 높다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:past-perfect-participle-clauses"], passage: JEJU, question: "'Formed by an underwater eruption thousands of years ago, Seongsan Ilchulbong rises steeply from the sea.' What was formed by an eruption?",
          options: [
            { text: "Seongsan Ilchulbong", why: "정답. 분사구문의 주어는 주절의 주어." },
            { text: "The sea", why: "주절의 주어가 아닙니다." },
            { text: "Hallasan", why: "다른 문장의 주어입니다." },
          ],
          answer: 0,
          feedback: fb("분사구문의 의미상 주어 = 주절 주어.", "Formed by an underwater eruption …, Seongsan Ilchulbong rises …", "수동 과거분사.", "Made in Korea, the car …", "한국에서 만들어진 그 차는 …"),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: JEJU, question: "Who are the haenyeo?",
          options: [
            { text: "Women who dive without oxygen tanks to collect seafood", why: "정답." },
            { text: "Guides who lead tourists up Hallasan", why: "한라산 안내원이 아닙니다. 쉼표 뒤의 women who dive into the cold sea가 해녀의 설명입니다." },
            { text: "Fishermen who use large boats", why: "배를 타고 고기를 잡지 않습니다. 산소통 없이 잠수해 조개와 해초를 캡니다." },
          ],
          answer: 0,
          feedback: fb("관계대명사절로 정의.", "women who dive into the cold sea without oxygen tanks", "without + 명사.", "She dives without equipment.", "그녀는 장비 없이 잠수한다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: JEJU, question: "What problem does the text mention about the haenyeo?",
          options: [
            { text: "Most are over sixty and fewer young women are joining.", why: "정답." },
            { text: "UNESCO stopped recognising them.", why: "2016년에 인정받았습니다." },
            { text: "The sea is too warm for diving.", why: "바다는 오히려 차갑다(cold sea)고 했습니다. Today, however 뒤에 나이와 후계자 문제가 나옵니다." },
          ],
          answer: 0,
          feedback: fb("however 뒤의 정보.", "most haenyeo are over sixty, and fewer young women are choosing this difficult job", "fewer + 복수 명사.", "Fewer people smoke now.", "요즘 흡연자가 줄었다."),
        },
        {
          id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:present-participle-clauses"], source: "Following the coast, the trails pass through small villages.",
          answers: ["해안을 따라 그 길들은 작은 마을들을 지나간다", "해안을 따라가며 그 길은 작은 마을들을 지난다", "해안을 따라 이어지는 그 길들은 작은 마을을 통과한다", "해안을 따라서 그 산책로들은 작은 마을들을 지나간다", "해안을 따라 그 길은 작은 마을들을 지나간다", "해안을 따라가면서 그 길들은 작은 마을들을 통과한다"],
          feedback: fb("Following = ~을 따라가며.", "Following the coast, the trails pass through small villages.", "동시 진행 분사구문.", "Following the river, we walked.", "강을 따라 우리는 걸었다."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: an audio guide", titleKo: "듣기: 오디오 가이드",
      objective: "연습용 가상 미술관 오디오 가이드를 듣고, 분사구문으로 전달되는 작품 정보(언제, 누가, 어떻게)를 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:past-perfect-participle-clauses"],
          audio: "Painted in the eighteenth century, this portrait shows a young merchant.",
          answers: ["Painted in the eighteenth century, this portrait shows a young merchant.", "Painted in the eighteenth century, this portrait shows a young merchant", "Painted in the 18th century, this portrait shows a young merchant"],
          feedback: fb("과거분사구문 = 수동.", "Painted in the eighteenth century, this portrait shows a young merchant.", "portrait = 초상화.", "Painted by Kim, it …", "김 화가가 그린 그것은 …"),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:present-participle-clauses"],
          audio: "Look closely at the woman on the left, holding a small bird in her hands.",
          options: ["The woman on the left is holding a bird.", "The woman on the right is holding a bird.", "A bird is sitting on the woman's head."], answers: ["The woman on the left is holding a bird."],
          feedback: fb("명사 뒤 -ing = ~하고 있는.", "the woman on the left, holding a small bird", "위치 표현.", "the man standing by the door", "문 옆에 서 있는 남자"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-perfect-participle-clauses"],
          audio: "Having been hidden in a farmhouse for over a hundred years, the painting was rediscovered in 1998.",
          options: ["The painting was hidden first and found later.", "The painting was found and then hidden.", "The painting was painted in 1998."], answers: ["The painting was hidden first and found later."],
          feedback: fb("Having been + p.p. = 먼저 + 수동.", "Having been hidden … the painting was rediscovered in 1998.", "rediscover = 재발견하다.", "Having been lost, it was found.", "분실되었다가 발견되었다."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:vivid"],
          audio: "Notice the vivid colours of the sky at sunset.",
          answers: ["Notice the vivid colours of the sky at sunset.", "Notice the vivid colours of the sky at sunset", "Notice the vivid colors of the sky at sunset"],
          feedback: fb("vivid colours.", "Notice the vivid colours of the sky at sunset.", "colour (영) / color (미).", "vivid red", "선명한 빨강"),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "When you're ready, walk through the door on your right, passing the gift shop, and you'll find the next room.",
          options: ["Go through the door on the right and past the gift shop.", "Go into the gift shop and wait.", "Go back to the entrance."], answers: ["Go through the door on the right and past the gift shop."],
          feedback: fb("길 안내의 분사구문.", "walk through the door on your right, passing the gift shop", "passing = ~을 지나며.", "Turn left, passing the bank.", "은행을 지나 왼쪽으로 도세요."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:past-perfect-participle-clauses"],
          target: "Guide: Imagine you're the guide. Describe a famous building or painting you know.", promptKo: "알고 있는 건물이나 그림을 Built in … / Painted by … 같은 과거분사구문으로 시작해 소개하세요.",
          requirements: [
            { pattern: "\\b(built|painted|designed|made|created|completed|constructed|written|located|known|founded|opened)\\b", label: "과거분사" },
          ],
          feedback: fb("과거분사구문 + 주절.", "Built in 1395, Gyeongbokgung was the main royal palace of the Joseon dynasty.", "사실 정보는 정확하게.", "Designed by Gaudí, the church …", "가우디가 설계한 그 성당은 …"),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a descriptive paragraph", titleKo: "쓰기: 묘사 문단",
      objective: "기억에 남는 장소를 묘사하는 문단을 씁니다. 분사구문, 묘사 형용사, 감각 표현으로 독자가 장면을 떠올릴 수 있게 합니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:present-participle-clauses"], prompt: "Which sentence is the most vivid?",
          options: [
            { text: "Waves crashed against the rocks, throwing white spray into the air.", why: "정답. 구체적 동사 + 분사구문." },
            { text: "The sea was nice.", why: "nice로는 모습이 그려지지 않습니다. 생생하려면 crashed 같은 구체적인 동사가 필요합니다." },
            { text: "There was a sea and there were rocks.", why: "있다는 사실만 나열했습니다. 움직임을 보여 주는 동사와 분사구를 쓰면 생생해집니다." },
          ],
          answer: 0,
          feedback: fb("구체적 동사 + 결과 분사구문.", "Waves crashed against the rocks, throwing white spray into the air.", "nice, good 대신 구체적으로.", "Leaves fell, covering the path.", "낙엽이 떨어져 길을 덮었다."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:present-participle-clauses"], instruction: "Combine into one sentence with a participle clause.", source: "The old man sat on the bench. He fed the pigeons.",
          answers: ["The old man sat on the bench, feeding the pigeons", "Sitting on the bench, the old man fed the pigeons"],
          feedback: fb("두 문장 → 분사구문.", "The old man sat on the bench, feeding the pigeons.", "문장을 연결해 흐름을 부드럽게.", "She stood there, waiting.", "그녀는 기다리며 거기 서 있었다."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:present-participle-clauses", "grammar:past-perfect-participle-clauses"],
          prompt: "Describe a place that is special to you (80–120 words).",
          promptKo: "자신에게 특별한 장소를 80~120단어로 묘사하세요. 분사구문(-ing 또는 과거분사)을 두 번 이상, 이번 단원의 묘사 형용사(vivid, bustling, tranquil, picturesque, breathtaking, rugged …) 하나 이상, 감각 동사(see, hear, smell, feel) 하나 이상을 쓰세요.",
          minWords: 80,
          requirements: [
            { pattern: "(^|[.!?]\\s+|,\\s*)(\\w+ing|having \\w+|\\w+ed|built|surrounded|covered|hidden|known|made|set)\\b[^.]*,", label: "분사구문 (문장 앞)" },
            { pattern: ",\\s*\\w+ing\\b", label: "분사구문 (, -ing)" },
            { pattern: "\\b(vivid|bustling|tranquil|picturesque|breathtaking|rugged|dazzling|peaceful)\\b", label: "묘사 형용사" },
            { pattern: "\\b(see|saw|hear|heard|smell|smelled|smelt|feel|felt|taste)\\b", label: "감각 동사" },
          ],
          sample: "Hidden at the end of a narrow street in my grandmother's town, there is a small tea house that I love. Built over a hundred years ago, it has a wooden floor that creaks when you walk across it. Sitting by the window, you can see a tranquil garden full of maple trees, their leaves glowing red in autumn. Inside, you can hear the soft sound of water boiling, and you can smell roasted barley tea. The owner, an elderly woman, moves slowly around the room, smiling at every customer. Whenever I feel stressed, I imagine myself there, holding a warm cup in my hands.",
          feedback: fb("장소 소개 → 시각 → 청각·후각 → 감정.", "Sitting by the window, you can see a tranquil garden …", "주어 일치를 확인하세요.", "Looking out, you can see the sea.", "밖을 보면 바다가 보인다."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Dangling participles", titleKo: "현수 분사 오류",
      objective: "분사구문의 의미상 주어와 주절의 주어가 다를 때 생기는 '현수 분사' 오류를 찾아 고칩니다.",
      grammarTopicId: "dangling-participles",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:dangling-participles"], prompt: "Which sentence is correct?",
          options: [
            { text: "Walking into the room, I noticed a strange smell.", why: "정답. 걷는 사람 = I." },
            { text: "Walking into the room, a strange smell hit me.", why: "냄새가 방에 걸어 들어간 것이 됩니다." },
            { text: "Walking into the room, the smell was strange.", why: "냄새가 걸어 들어간 것이 됩니다." },
          ],
          answer: 0,
          feedback: fb("분사구문의 주어 = 주절의 주어.", "Walking into the room, I noticed a strange smell.", "주절 주어를 확인.", "Opening the box, she found a letter.", "상자를 열자 그녀는 편지를 발견했다."),
        },
        {
          id: `${U}-l10-e2`, type: "correct", tags: ["grammar:dangling-participles"], sentence: "Having finished dinner, the dishes were washed.",
          answers: ["Having finished dinner, we washed the dishes", "Having finished dinner, I washed the dishes", "Having finished dinner, they washed the dishes", "After we had finished dinner, the dishes were washed", "Having finished dinner, he washed the dishes", "Having finished dinner, she washed the dishes"],
          feedback: fb("저녁을 먹은 사람을 주어로.", "Having finished dinner, we washed the dishes.", "접시가 저녁을 먹지 않았습니다.", "Having arrived, we checked in.", "도착해서 우리는 체크인했다."),
        },
        {
          id: `${U}-l10-e3`, type: "mcq", tags: ["grammar:dangling-participles"], prompt: "'Driving to work, a deer ran across the road.' What's the problem?",
          options: [
            { text: "It says the deer was driving.", why: "정답. 현수 분사." },
            { text: "The tense is wrong.", why: "시제는 과거로 맞습니다. 문제는 Driving의 주어가 a deer로 읽힌다는 점입니다." },
            { text: "'Driving' should be 'Drove'.", why: "분사구문 형태는 맞습니다." },
          ],
          answer: 0,
          feedback: fb("주절 주어가 분사의 주어로 읽힘.", "As I was driving to work, a deer ran across the road.", "접속사 + 주어로 고치기.", "While I was cooking, the phone rang.", "요리하는 중에 전화가 울렸다."),
        },
        {
          id: `${U}-l10-e4`, type: "transform", tags: ["grammar:dangling-participles"], instruction: "Fix it by starting with 'While I was …'.", source: "Waiting for the bus, it started to rain.",
          answers: ["While I was waiting for the bus, it started to rain", "While I was waiting for the bus it started to rain", "While I was waiting for the bus, it began to rain"],
          feedback: fb("주어가 다르면 접속사 + 주어.", "While I was waiting for the bus, it started to rain.", "it(날씨)은 기다릴 수 없음.", "While we were eating, it snowed.", "우리가 먹는 동안 눈이 왔다."),
        },
        {
          id: `${U}-l10-e5`, type: "fill", tags: ["grammar:dangling-participles"], sentence: "Covered in mud, ___ dog ran into the kitchen.",
          answers: ["the", "our", "my", "a", "his", "her", "their"], traps: { we: "진흙투성이는 개입니다.", I: "진흙투성이인 것은 개입니다." },
          feedback: fb("Covered in mud = 개.", "Covered in mud, the dog ran into the kitchen.", "분사 바로 뒤에 그 주어.", "Tired and hungry, the children went home.", "지치고 배고픈 아이들은 집에 갔다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:dangling-participles"], ko: "언덕 꼭대기에 서서 우리는 도시 전체를 볼 수 있었다.",
          words: ["Standing", "on", "top", "of", "the", "hill,", "we", "could", "see", "the", "whole", "city"], answers: ["Standing on top of the hill, we could see the whole city"],
          feedback: fb("서 있는 사람 = we.", "Standing on top of the hill, we could see the whole city.", "the whole city was seen ✗.", "Looking down, I saw the river.", "아래를 보니 강이 보였다."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:dangling-participles"], source: "공원을 걷다가 나는 옛 친구를 만났다.",
          answers: ["Walking in the park, I met an old friend", "Walking through the park, I met an old friend", "While I was walking in the park, I met an old friend", "While walking in the park, I met an old friend", "Walking in the park, I ran into an old friend", "While I was walking in the park, I ran into an old friend", "Walking in the park, I bumped into an old friend"],
          feedback: fb("주어 I를 주절에.", "Walking in the park, I met an old friend.", "an old friend met me ✗ 구조 피하기.", "Walking home, I saw her.", "집에 걸어가다가 그녀를 봤다."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 12 exam", titleKo: "12단원 시험",
      objective: "B2 12단원의 묘사·자연 어휘, 현재·과거·완료 분사구문, 현수 분사, 분사구문 끊어 읽기, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:present-participle-clauses"], prompt: "___ the door, she heard a strange noise.",
          options: [
            { text: "Opening", why: "정답. 그녀가 여는 능동." },
            { text: "Opened", why: "Opened로 시작하면 그녀가 '열린' 것이 됩니다. 여는 쪽이므로 -ing를 씁니다." },
            { text: "To have opened", why: "To have opened는 이 자리에서 '~하면서'라는 뜻을 만들지 못합니다. Opening을 씁니다." },
          ],
          answer: 0,
          feedback: fb("능동 동시 동작 → -ing.", "Opening the door, she heard a strange noise.", "주어 일치.", "Turning round, he saw her.", "돌아서자 그는 그녀를 보았다."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:past-perfect-participle-clauses"], sentence: "___ (write) in simple English, the book is easy to read.",
          answers: ["Written"], traps: { Writing: "책은 쓰인 것(수동).", "Having written": "책이 쓴 것이 됩니다." },
          feedback: fb("수동 → 과거분사.", "Written in simple English, the book is easy to read.", "write – wrote – written.", "Made of glass, it's fragile.", "유리로 만들어져 깨지기 쉽다."),
        },
        {
          id: `${U}-ex-e3`, type: "transform", tags: ["grammar:past-perfect-participle-clauses"], instruction: "Rewrite with 'Having …'.", source: "After she had saved enough money, she bought a car.",
          answers: ["Having saved enough money, she bought a car"],
          feedback: fb("Having + p.p.", "Having saved enough money, she bought a car.", "먼저 일어난 일.", "Having passed the test, he celebrated.", "시험에 합격하고 그는 축하했다."),
        },
        {
          id: `${U}-ex-e4`, type: "correct", tags: ["grammar:dangling-participles"], sentence: "Looking out of the window, the mountains were beautiful.",
          answers: ["Looking out of the window, I saw that the mountains were beautiful", "Looking out of the window, we could see the beautiful mountains", "Looking out of the window, I could see the beautiful mountains", "When I looked out of the window, the mountains were beautiful", "Looking out of the window, I saw the beautiful mountains", "Looking out of the window, we saw the beautiful mountains"],
          feedback: fb("산이 창밖을 볼 수 없음.", "Looking out of the window, I could see the beautiful mountains.", "보는 사람을 주어로.", "Looking up, I saw stars.", "올려다보니 별이 보였다."),
        },
        {
          id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:bustling", "vocab:tranquil"], prompt: "The city centre was ___, but the park nearby was surprisingly ___.",
          options: [
            { text: "bustling / tranquil", why: "정답. 대조." },
            { text: "tranquil / bustling", why: "but의 대조가 반대가 됩니다." },
            { text: "vivid / rugged", why: "vivid는 '생생한', rugged는 '바위투성이의'입니다. 붐빔과 고요함의 대조는 bustling과 tranquil입니다." },
          ],
          answer: 0,
          feedback: fb("but = 대조.", "The city centre was bustling, but the park was tranquil.", "반의 관계.", "busy ↔ quiet", "분주한 ↔ 조용한"),
        },
        {
          id: `${U}-ex-e6`, type: "fill", tags: ["vocab:glacier", "vocab:valley"], sentence: "The ___ slowly moved down the mountain, carving out a deep valley.",
          answers: ["glacier"], traps: { meadow: "얼음이 움직이는 것은 glacier.", cliff: "절벽은 움직이지 않습니다." },
          feedback: fb("glacier = 빙하.", "The glacier carved out a deep valley.", "carve out = 깎아 만들다.", "Ice carved the valley.", "얼음이 계곡을 깎았다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "grammar:past-perfect-participle-clauses"],
          audio: "Having lost his map, the hiker asked a farmer for directions.",
          options: ["The hiker lost his map before asking for directions.", "The farmer lost his map.", "The hiker found a map."], answers: ["The hiker lost his map before asking for directions."],
          feedback: fb("Having + p.p. = 먼저.", "Having lost his map, the hiker asked a farmer for directions.", "주어 = the hiker.", "Having lost my key, I called home.", "열쇠를 잃어버려서 집에 전화했다."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: JEJU, question: "What happened in 2007?",
          options: [
            { text: "Hallasan, Seongsan Ilchulbong and lava tubes were added to UNESCO's World Heritage List.", why: "정답." },
            { text: "The haenyeo tradition was recognised by UNESCO.", why: "그것은 2016년입니다." },
            { text: "The Olle trails were closed.", why: "올레길이 닫혔다는 말은 없습니다. In 2007로 시작하는 문장에 UNESCO 등재가 나옵니다." },
          ],
          answer: 0,
          feedback: fb("연도와 사건을 정확히 연결.", "In 2007, the peak, Hallasan and a system of lava tubes were added to UNESCO's World Heritage List.", "be added to = ~에 추가되다.", "It was added to the list.", "그것은 목록에 추가되었다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:participle-pausing", "speaking"],
          target: "Covered in snow, the mountain looked magical.",
          feedback: fb("분사구문 ↗ | 주절 ↘.", "COVered in SNOW ↗ | the MOUNtain looked MAgical ↘", "쉼표 자리에서 쉼.", "Tired, I sat down.", "지쳐서 나는 앉았다."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:present-participle-clauses", "vocab:breathtaking"], source: "산 정상에 도착해서 우리는 숨 막히는 경치를 즐겼다.",
          answers: ["Reaching the top of the mountain, we enjoyed the breathtaking view", "Having reached the top of the mountain, we enjoyed the breathtaking view", "Arriving at the top of the mountain, we enjoyed the breathtaking view", "Having arrived at the top of the mountain, we enjoyed the breathtaking view", "When we reached the top of the mountain, we enjoyed the breathtaking view", "Reaching the summit, we enjoyed the breathtaking view", "Having reached the summit, we enjoyed the breathtaking view", "After reaching the top of the mountain, we enjoyed the breathtaking view"],
          feedback: fb("도착 후 → Having reached / Reaching.", "Having reached the top of the mountain, we enjoyed the breathtaking view.", "reach + 장소 (to ✗).", "Reaching home, I slept.", "집에 도착해 잠들었다."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "present-participle-clauses",
      level: "B2",
      title: "Present participle clauses",
      titleKo: "현재분사구문 (-ing로 시작하는 구문)",
      concept:
        "분사구문은 '접속사 + 주어 + 동사'로 된 부사절을 -ing 하나로 줄여 쓰는 방법입니다. 'While I was walking home, I saw an accident.'를 'Walking home, I saw an accident.'로 줄이는 식입니다. 문장을 짧고 세련되게 만들어 주기 때문에 이야기, 묘사, 기사 같은 글에서 자주 쓰입니다. 단, 분사구문의 주어는 반드시 주절의 주어와 같아야 합니다.",
      structure: {
        formulas: [
          "-ing …, 주어 + 동사 → 동시 동작·시간·이유",
          "주어 + 동사 …, -ing … → 동시 동작·결과",
          "Not + -ing …, 주어 + 동사 → 부정",
          "접속사 + -ing (While / After / Before / Since …) → 뜻을 분명히",
        ],
        parts: [
          { label: "-ing", ko: "주절 주어가 하는 능동의 동작" },
          { label: "쉼표", ko: "분사구문과 주절 사이" },
          { label: "Not -ing", ko: "부정은 분사 앞에 not" },
          { label: "while / after + -ing", ko: "접속사를 남겨 뜻을 명확히" },
        ],
        wordOrder: "분사구문은 주절 앞, 뒤, 또는 주어 바로 뒤(쉼표로 감싸서)에 둘 수 있습니다: 'Walking home, I saw …' / 'I saw an accident, walking home.' / 'The man, smiling, waved.' 앞에 두면 배경이나 이유를, 뒤에 두면 동시에 일어나는 동작이나 결과를 나타내는 경우가 많습니다.",
      },
      explanation: [
        {
          heading: "부사절을 분사구문으로 바꾸는 세 단계",
          body:
            "분사구문을 만들려면 먼저 부사절과 주절의 주어가 같은지 확인합니다. 'When she opened the box, she found a letter.'에서는 두 절의 주어가 모두 she입니다. 둘째, 부사절의 접속사(when)와 주어(she)를 지웁니다. 셋째, 동사를 -ing 형태로 바꿉니다(opened → opening). 결과는 'Opening the box, she found a letter.'입니다. 부사절이 진행형(was walking)이라면 be동사를 지우고 -ing만 남깁니다: 'While I was walking home' → 'Walking home'. 부사절이 be동사 + 형용사라면 Being을 쓰거나 생략할 수 있습니다: 'Because he was tired' → '(Being) tired'. 부정이라면 not을 분사 앞에 둡니다: 'Because I didn't know' → 'Not knowing'.",
        },
        {
          heading: "분사구문이 나타내는 여러 의미",
          body:
            "분사구문은 접속사가 없기 때문에 그 뜻을 문맥으로 이해해야 합니다. 가장 흔한 것은 동시 동작으로, 'She sat by the window, watching the rain.'은 창가에 앉아 비를 바라보는 두 동작이 동시에 일어나는 것을 말합니다. 연속 동작은 'Arriving at the hotel, we checked in.'처럼 앞의 동작이 끝나고 바로 뒤의 동작이 일어나는 경우입니다. 이유는 'Feeling ill, he stayed at home.'처럼 because의 뜻입니다. 결과는 주절 뒤에 와서 'The storm hit the town, destroying hundreds of homes.'처럼 앞 사건의 결과를 덧붙입니다. 뜻이 헷갈릴 수 있을 때는 'After finishing'이나 'While waiting'처럼 접속사를 남겨 두면 의미가 분명해집니다.",
        },
        {
          heading: "글과 말에서의 사용과 주의점",
          body:
            "분사구문은 격식 있는 글, 소설, 기사, 여행 안내문 등에서 특히 많이 쓰이고, 일상 대화에서는 'Walking home, I saw …'보다 'I was walking home and I saw …'처럼 말하는 경우가 더 많습니다. 그러므로 말하기에서는 너무 많이 쓰지 않고, 글쓰기에서 문장을 연결하고 변화를 줄 때 활용하면 좋습니다. 가장 중요한 규칙은 분사의 의미상 주어가 주절의 주어와 같아야 한다는 것입니다. 'Walking home, the rain started.'라고 쓰면 비가 집으로 걸어간 것이 되어 버립니다. 주어가 다를 때는 접속사와 주어를 그대로 살려 'While I was walking home, the rain started.'라고 씁니다. 또 분사구문 뒤에는 쉼표를 찍는 것이 일반적입니다.",
        },
      ],
      examples: [
        { en: "Walking along the river, we talked about our plans.", ko: "강을 따라 걸으며 우리는 계획에 대해 이야기했다.", note: "동시 동작" },
        { en: "Opening the fridge, she realised it was empty.", ko: "냉장고를 열자 그녀는 그것이 비어 있다는 걸 깨달았다.", note: "연속 동작" },
        { en: "Not wanting to wake the baby, he whispered.", ko: "아기를 깨우고 싶지 않아서 그는 속삭였다.", note: "부정 + 이유" },
        { en: "The earthquake struck at night, killing dozens of people.", ko: "지진은 밤에 발생해 수십 명이 사망했다.", note: "결과" },
        { en: "After finishing the meeting, she went for lunch.", ko: "회의를 마친 후 그녀는 점심을 먹으러 갔다.", note: "접속사 + -ing" },
        { en: "Being a doctor, he knew what to do.", ko: "의사였기 때문에 그는 무엇을 해야 할지 알았다.", note: "be동사의 분사 = 이유" },
      ],
      mistakes: [
        { wrong: "Walking home, the rain started.", right: "While I was walking home, the rain started.", why: "분사구문의 주어가 주절 주어와 다르면 접속사 + 주어를 써야 합니다." },
        { wrong: "Knowing not the answer, I kept quiet.", right: "Not knowing the answer, I kept quiet.", why: "not은 분사 앞에 둡니다." },
        { wrong: "Opened the door, he saw a cat.", right: "Opening the door, he saw a cat.", why: "그가 문을 여는 능동 동작이므로 -ing입니다." },
      ],
      comparison: {
        title: "부사절 vs 분사구문",
        headers: ["부사절", "분사구문"],
        rows: [
          { a: "While I was waiting, I read a book.", b: "Waiting, I read a book." },
          { a: "Because she felt tired, she left.", b: "Feeling tired, she left." },
          { a: "As I didn't have money, I walked.", b: "Not having money, I walked." },
          { a: "When he arrived, he called me.", b: "Arriving, he called me." },
        ],
        summary: "주어가 같을 때만 접속사·주어를 지우고 동사를 -ing로. 부정은 Not -ing.",
      },
    },
    {
      id: "past-perfect-participle-clauses",
      level: "B2",
      title: "Past and perfect participle clauses",
      titleKo: "과거분사구문과 완료 분사구문 (Built …, / Having done …,)",
      concept:
        "분사구문의 주어가 동작을 '당하는' 경우에는 과거분사를 씁니다: 'Built in 1890, the bridge is still used.'(1890년에 지어진 그 다리는 …). 한편 분사구문의 동작이 주절보다 먼저 끝났다는 것을 분명히 하고 싶을 때는 Having + 과거분사(완료 분사구문)를 씁니다: 'Having finished work, she went home.' 두 가지를 합친 Having been + 과거분사는 '먼저 일어난 수동'을 나타냅니다.",
      structure: {
        formulas: [
          "과거분사 …, 주어 + 동사 → 수동 (which was …)",
          "Having + p.p. …, 주어 + 동사 → 먼저 끝난 능동 동작",
          "Having been + p.p. …, 주어 + 동사 → 먼저 일어난 수동",
          "Not having + p.p. …, → 부정",
        ],
        parts: [
          { label: "과거분사 (Built, Written)", ko: "주어가 당한 일" },
          { label: "Having + p.p.", ko: "주절보다 앞선 일" },
          { label: "Having been + p.p.", ko: "앞선 수동" },
          { label: "Not having + p.p.", ko: "하지 않았기 때문에" },
        ],
        wordOrder: "과거분사구문 앞에는 first, originally, recently 같은 부사를 둘 수 있습니다: 'Originally built as a school, …'. 완료 분사구문은 주로 문장 앞에 오며, 주절 뒤에는 잘 오지 않습니다. 부정은 'Not having seen the film, I can't comment.'처럼 not을 맨 앞에 둡니다.",
      },
      explanation: [
        {
          heading: "능동인가 수동인가: -ing와 과거분사 고르기",
          body:
            "분사구문에서 -ing를 쓸지 과거분사를 쓸지는 주절의 주어와 분사의 관계로 정합니다. 주어가 그 동작을 '하면' -ing, '당하면' 과거분사입니다. 'Surrounded by mountains, the village is very quiet.'에서 마을은 산에 둘러싸인 것이므로 surrounded를 씁니다. 반대로 'Surrounding the village, the mountains protect it from the wind.'에서는 산이 마을을 둘러싸는 것이므로 surrounding입니다. 과거분사구문은 사실상 'which was built …' 같은 관계사절이나 수동태 부사절을 줄인 것입니다: 'Because it was written in simple English, the book is easy.' → 'Written in simple English, the book is easy.' 뒤에 by + 행위자가 오면 대부분 수동이라는 신호입니다.",
        },
        {
          heading: "Having + 과거분사: 먼저 일어난 일",
          body:
            "보통의 분사구문(-ing)은 주절과 거의 같은 시간에 일어나는 일을 나타냅니다. 그런데 어떤 일이 완전히 끝난 뒤에 다른 일이 일어났다는 순서를 강조하고 싶을 때는 Having + 과거분사를 씁니다. 'Having finished my homework, I went out.'은 '숙제를 다 끝낸 뒤에 나갔다'는 뜻입니다. 특히 앞의 동작이 오래 걸렸거나 결과가 중요할 때 자연스럽습니다: 'Having lived in Japan for ten years, he speaks fluent Japanese.' 짧고 바로 이어지는 동작이라면 'Opening the door, she …'처럼 -ing만 써도 충분합니다. 수동의 의미까지 더하면 Having been + 과거분사가 됩니다: 'Having been warned about the storm, we stayed inside.'",
        },
        {
          heading: "문체와 활용",
          body:
            "과거분사구문은 안내문, 박물관 설명, 여행 기사, 뉴스에서 아주 자주 쓰입니다. 'Painted in 1889, The Starry Night is one of Van Gogh's most famous works.'처럼 짧은 문장 안에 많은 정보를 담을 수 있기 때문입니다. 완료 분사구문은 이야기나 보고서에서 사건의 순서를 정리할 때 유용합니다. 다만 이 구조 역시 주어가 같아야 한다는 규칙을 지켜야 합니다. 'Having eaten dinner, the dishes were washed.'는 접시가 저녁을 먹은 것이 되므로 틀립니다. 또 Having + 과거분사는 '먼저'라는 순서가 이미 들어 있으므로 After와 함께 쓸 필요가 없습니다(After having finished도 가능하지만 After finishing이 더 간결합니다).",
        },
      ],
      examples: [
        { en: "Built in 1890, the bridge is still in use.", ko: "1890년에 지어진 그 다리는 아직 사용되고 있다.", note: "수동 과거분사구문" },
        { en: "Surrounded by fans, the singer smiled.", ko: "팬들에게 둘러싸인 가수는 미소 지었다.", note: "by + 행위자" },
        { en: "Having finished the exam, the students left the room.", ko: "시험을 마친 학생들은 교실을 떠났다.", note: "먼저 끝난 능동" },
        { en: "Having been warned about the traffic, we left early.", ko: "교통 체증에 대해 경고를 받아서 우리는 일찍 출발했다.", note: "먼저 일어난 수동" },
        { en: "Not having seen the film, I can't say whether it's good.", ko: "그 영화를 보지 않아서 좋은지 말할 수 없다.", note: "부정 완료" },
        { en: "Originally designed for children, the game became popular with adults.", ko: "원래 아이들을 위해 만들어진 그 게임은 어른들에게도 인기를 얻었다.", note: "부사 + 과거분사" },
      ],
      mistakes: [
        { wrong: "Surrounding by trees, the house is cool.", right: "Surrounded by trees, the house is cool.", why: "집이 둘러싸인 것이므로 과거분사입니다." },
        { wrong: "Had finished work, she went home.", right: "Having finished work, she went home.", why: "분사구문은 Having + 과거분사입니다." },
        { wrong: "Having eaten lunch, the bill was paid.", right: "Having eaten lunch, we paid the bill.", why: "점심을 먹은 사람이 주어가 되어야 합니다." },
      ],
      comparison: {
        title: "-ing / 과거분사 / Having + p.p.",
        headers: ["형태", "의미"],
        rows: [
          { a: "Opening the box, …", b: "주어가 하는 동작, 거의 동시" },
          { a: "Opened in 2020, the museum …", b: "주어가 당한 일 (수동)" },
          { a: "Having opened the box, …", b: "주어가 먼저 끝낸 동작" },
          { a: "Having been opened, the box …", b: "먼저 일어난 수동" },
        ],
        summary: "하면 -ing, 당하면 과거분사, 먼저 끝났으면 Having + p.p.",
      },
    },
    {
      id: "dangling-participles",
      level: "B2",
      title: "Dangling participles",
      titleKo: "현수 분사 (주어가 어긋난 분사구문)",
      concept:
        "'현수 분사(dangling participle)'는 분사구문의 의미상 주어가 주절의 주어와 맞지 않아 이상한 뜻이 되어 버리는 오류입니다. 'Walking into the room, the smell was terrible.'은 냄새가 방으로 걸어 들어간 것처럼 읽힙니다. 영어 독자는 분사구문 바로 뒤에 오는 명사를 그 분사의 주어로 이해하기 때문에, 이 오류는 원어민도 자주 웃음거리로 삼는 실수입니다.",
      structure: {
        formulas: [
          "✗ -ing …, 다른 주어 + 동사",
          "✓ -ing …, 분사의 주어 + 동사",
          "✓ 접속사 + 주어 + 동사 …, 다른 주어 + 동사",
        ],
        parts: [
          { label: "의미상 주어", ko: "분사 동작을 하는 사람·사물" },
          { label: "주절 주어", ko: "분사구문 바로 뒤의 명사" },
          { label: "고치는 법 1", ko: "주절 주어를 분사의 주어로 바꾸기" },
          { label: "고치는 법 2", ko: "분사구문을 접속사 + 주어 절로 되돌리기" },
        ],
        wordOrder: "분사구문이 문장 앞에 오면 쉼표 바로 뒤의 명사가 그 주어로 읽힙니다. 그래서 고칠 때는 쉼표 뒤에 분사의 진짜 주어를 두거나(Walking into the room, I …), 분사구문을 'When I walked into the room,'처럼 완전한 절로 바꿉니다.",
      },
      explanation: [
        {
          heading: "왜 현수 분사가 문제인가",
          body:
            "분사구문에는 주어가 보이지 않기 때문에 독자는 자연스럽게 주절의 주어를 분사의 주어로 연결합니다. 'Having finished dinner, the dishes were washed.'를 읽으면 '저녁을 다 먹은 접시들이 씻겼다'는 엉뚱한 의미가 됩니다. 한국어에서는 '저녁을 먹고 나서 설거지를 했다'처럼 주어를 생략해도 문맥으로 이해되기 때문에 한국어 화자가 이런 실수를 자주 합니다. 특히 주절을 수동태로 쓰거나(the dishes were washed), it, there로 시작하거나(it started to rain), 사물을 주어로 쓸 때(the view was amazing) 현수 분사가 생기기 쉽습니다. 문장을 쓴 뒤에는 '분사의 동작을 하는 것이 쉼표 뒤의 명사인가?'를 꼭 확인하세요.",
        },
        {
          heading: "고치는 두 가지 방법",
          body:
            "첫 번째 방법은 주절의 주어를 분사 동작을 하는 사람으로 바꾸는 것입니다. 'Walking into the room, the smell hit me.'를 'Walking into the room, I noticed a terrible smell.'로 바꾸면 걷는 사람과 주어가 일치합니다. 수동태 주절은 능동으로 바꾸면 해결되는 경우가 많습니다: 'Having finished dinner, we washed the dishes.' 두 번째 방법은 분사구문을 원래의 부사절로 되돌려 주어를 밝히는 것입니다: 'While I was driving to work, a deer ran across the road.' 날씨의 it이나 there 구문처럼 사람을 주어로 만들기 어려운 경우에는 이 두 번째 방법이 가장 자연스럽습니다. 어느 방법이든 핵심은 누가 그 동작을 했는지 독자가 바로 알 수 있게 하는 것입니다.",
        },
        {
          heading: "허용되는 예외",
          body:
            "일부 분사는 너무 자주 쓰여서 주어와 관계없이 하나의 표현처럼 굳어졌습니다. 'Generally speaking'(일반적으로 말해서), 'Judging by'(~로 판단하건대), 'Considering'(~을 고려하면), 'Given'(~을 감안하면), 'Assuming'(~라고 가정하면), 'Talking of'(~ 얘기가 나와서 말인데) 등은 주절 주어와 일치하지 않아도 올바른 표현입니다: 'Judging by the clouds, it's going to rain.' 'Considering his age, he's very fit.' 이런 표현은 화자의 관점을 나타내는 일종의 부사처럼 쓰입니다. 그러나 이 목록에 없는 일반 동사의 분사구문은 반드시 주어를 일치시켜야 하며, 시험의 오류 찾기 문제에서 자주 출제됩니다.",
        },
      ],
      examples: [
        { en: "Walking into the room, I noticed a strange smell.", ko: "방에 들어가며 나는 이상한 냄새를 알아챘다.", note: "주어 일치 (I)" },
        { en: "While I was driving to work, a deer ran across the road.", ko: "출근길에 운전하고 있는데 사슴 한 마리가 길을 가로질렀다.", note: "주어가 달라서 절로" },
        { en: "Having finished dinner, we washed the dishes.", ko: "저녁을 다 먹고 우리는 설거지를 했다.", note: "수동 → 능동으로 수정" },
        { en: "Covered in mud, the dog ran into the kitchen.", ko: "진흙투성이가 된 개가 부엌으로 뛰어들었다.", note: "과거분사 주어 = 개" },
        { en: "Judging by her accent, she's from Busan.", ko: "억양으로 보아 그녀는 부산 출신이다.", note: "허용되는 관용 분사" },
        { en: "Generally speaking, prices are higher in the city.", ko: "일반적으로 말해서 도시의 물가가 더 높다.", note: "관용 분사" },
      ],
      mistakes: [
        { wrong: "Running for the bus, my bag fell open.", right: "Running for the bus, I dropped my bag and it fell open.", why: "가방이 버스를 향해 뛴 것이 됩니다." },
        { wrong: "Waiting for the train, it started to snow.", right: "While we were waiting for the train, it started to snow.", why: "날씨의 it은 기다릴 수 없으므로 절로 씁니다." },
        { wrong: "Being a rainy day, we stayed in.", right: "It being a rainy day, we stayed in. / As it was a rainy day, we stayed in.", why: "우리가 비 오는 날인 것이 아닙니다." },
      ],
      comparison: {
        title: "현수 분사 vs 올바른 문장",
        headers: ["✗ 현수 분사", "✓ 올바른 문장"],
        rows: [
          { a: "Looking out, the sea was calm.", b: "Looking out, I saw that the sea was calm." },
          { a: "Having arrived late, the film had started.", b: "When we arrived late, the film had started." },
          { a: "Tired, the bed looked inviting.", b: "Tired, I found the bed very inviting." },
        ],
        summary: "쉼표 뒤의 명사 = 분사의 주어. 다르면 주절 주어를 바꾸거나 접속사 + 주어 절로.",
      },
    },
  ],
  pron: [
    {
      id: "participle-pausing",
      level: "B2",
      title: "Pausing for participle clauses",
      titleKo: "분사구문 끊어 읽기",
      sounds: [
        { symbol: "/ | /", label: "분사구문과 주절 사이의 짧은 쉼" },
        { symbol: "/↗/ 또는 /→/", label: "분사구문 끝: 살짝 올리거나 평평하게" },
        { symbol: "/↘/", label: "문장 끝: 확실하게 내림" },
        { symbol: "/ˈ/", label: "분사와 핵심 내용어에 강세" },
      ],
      mouth:
        "분사구문을 읽을 때는 분사(Walking, Built, Having finished)를 분명하게 시작하고, 쉼표 자리에서 아주 짧게(0.2~0.3초 정도) 숨을 멈춥니다. -ing의 /ŋ/은 혀 뒤쪽을 여린입천장에 붙인 채 콧소리로 끝내며 /g/를 따로 내지 않습니다. 과거분사의 -ed는 앞 소리에 따라 /t/, /d/, /ɪd/로 발음합니다(walked /wɔːkt/, covered /ˈkʌvəd/, painted /ˈpeɪntɪd/).",
      voicing:
        "having의 h는 문장 첫머리에서는 분명히 발음하지만, been은 /bɪn/으로 약하게 줄어듭니다: Having been told → /ˈhævɪŋ bɪn ˈtəʊld/. built의 /lt/, covered의 /vd/처럼 자음이 겹치는 끝소리는 생략하지 말고 짧게 터뜨리거나 닫아 줍니다.",
      koreanDifficulty:
        "한국어 화자는 긴 영어 문장을 읽을 때 숨이 찰 때마다 아무 곳에서나 끊거나, 반대로 쉬지 않고 끝까지 읽어 분사구문과 주절의 경계가 들리지 않게 하는 경우가 많습니다. 또 쉼표 앞에서 억양을 확 내려 문장이 끝난 것처럼 들리게 합니다. 분사구문은 '배경 정보'이므로 살짝 올리거나 평평하게 두고, 주절에서 핵심 정보를 말한 뒤 끝을 내린다고 생각하세요.",
      stress:
        "분사와 그 구문의 핵심어에 강세를 둡니다: 'WALKing along the BEACH.' 'BUILT in the sixTEENTH CENtury.' 'HAVing FINished the rePORT.' 주절에서는 새 정보에 가장 강한 강세(핵강세)를 둡니다: 'we SAW DOLphins ↘.'",
      linking:
        "분사구문 안에서는 단어를 이어 읽습니다: Looking_out_of → [루킹아우러브], Having_eaten → [해빙이튼]. 하지만 쉼표 자리에서는 연음하지 않고 끊어 주어야 구조가 들립니다.",
      intonation:
        "문장 앞의 분사구문: 끝을 살짝 올림(↗) 또는 평평하게(→), 그다음 주절은 끝을 내림(↘). 문장 뒤의 분사구문: 주절 끝을 평평하게 두고 짧게 쉰 뒤, 분사구문 끝에서 내립니다: 'She left the room → | closing the door ↘.'",
      examples: [
        { word: "Walking along the beach, …", ipa: "/ˈwɔːkɪŋ əˌlɒŋ ðə ˈbiːtʃ ↗/", ko: "해변을 따라 걸으며, …" },
        { word: "Feeling tired, …", ipa: "/ˈfiːlɪŋ ˈtaɪəd ↗/", ko: "피곤해서, …" },
        { word: "Built in 1890, …", ipa: "/ˈbɪlt ɪn ˌeɪtiːn ˈnaɪnti ↗/", ko: "1890년에 지어진, …" },
        { word: "Having finished, …", ipa: "/ˈhævɪŋ ˈfɪnɪʃt ↗/", ko: "끝낸 뒤에, …" },
        { word: "Having been told, …", ipa: "/ˈhævɪŋ bɪn ˈtəʊld ↗/", ko: "들은 후에, …" },
        { word: "Not knowing the way, …", ipa: "/ˈnɒt ˈnəʊɪŋ ðə ˈweɪ ↗/", ko: "길을 몰라서, …" },
        { word: "Covered in snow, …", ipa: "/ˈkʌvəd ɪn ˈsnəʊ ↗/", ko: "눈에 덮여, …" },
        { word: "…, closing the door.", ipa: "/→ | ˈkləʊzɪŋ ðə ˈdɔː ↘/", ko: "…, 문을 닫으며." },
        { word: "Surrounded by mountains, …", ipa: "/səˈraʊndɪd baɪ ˈmaʊntɪnz ↗/", ko: "산에 둘러싸인, …" },
        { word: "Looking out of the window, …", ipa: "/ˈlʊkɪŋ ˈaʊt əv ðə ˈwɪndəʊ ↗/", ko: "창밖을 보며, …" },
        { word: "Judging by the clouds, …", ipa: "/ˈdʒʌdʒɪŋ baɪ ðə ˈklaʊdz ↗/", ko: "구름으로 판단하건대, …" },
      ],
    },
  ],
  vocab: [
    {
      id: "vivid", word: "vivid", ko: "생생한, 선명한", ipa: "/ˈvɪvɪd/", pos: "adjective", level: "B2",
      examples: [
        { en: "I have vivid memories of my first day at school.", ko: "나는 학교 첫날을 생생하게 기억한다." },
        { en: "The painting uses vivid reds and yellows.", ko: "그 그림은 선명한 빨강과 노랑을 사용한다." },
      ],
      synonyms: ["clear", "bright", "lively"], antonyms: ["dull", "vague", "faded"], collocations: ["vivid memory", "vivid colours", "a vivid description", "a vivid imagination"],
      mistake: "v-i-v-i-d 두 번의 v 발음을 모두 분명히.",
      usage: "기억·색·묘사·상상력이 아주 선명할 때.",
    },
    {
      id: "bustling", word: "bustling", ko: "분주한, 북적거리는", ipa: "/ˈbʌslɪŋ/", pos: "adjective", level: "B2",
      examples: [
        { en: "We stayed near a bustling night market.", ko: "우리는 북적이는 야시장 근처에 묵었다." },
        { en: "The station was bustling with commuters.", ko: "역은 통근자들로 북적거렸다." },
      ],
      synonyms: ["busy", "lively", "crowded"], antonyms: ["quiet", "deserted"], collocations: ["a bustling city", "bustling streets", "bustling with"],
      mistake: "t는 묵음: /ˈbʌslɪŋ/.",
      usage: "사람과 활동으로 활기차게 붐비는 장소.",
    },
    {
      id: "tranquil", word: "tranquil", ko: "고요한, 평온한", ipa: "/ˈtræŋkwɪl/", pos: "adjective", level: "B2",
      examples: [
        { en: "The hotel has a tranquil garden with a small pond.", ko: "그 호텔에는 작은 연못이 있는 고요한 정원이 있다." },
        { en: "Life in the village was slow and tranquil.", ko: "마을의 삶은 느리고 평온했다." },
      ],
      synonyms: ["peaceful", "calm", "serene"], antonyms: ["noisy", "hectic", "bustling"], collocations: ["a tranquil setting", "a tranquil lake", "tranquil atmosphere"],
      mistake: "명사 tranquillity (영) / tranquility (미).",
      usage: "장소·분위기가 조용하고 평화로울 때. 약간 문어적.", register: "문어적",
    },
    {
      id: "picturesque", word: "picturesque", ko: "그림 같은", ipa: "/ˌpɪktʃəˈresk/", pos: "adjective", level: "B2",
      examples: [
        { en: "They got married in a picturesque village by the lake.", ko: "그들은 호숫가의 그림 같은 마을에서 결혼했다." },
        { en: "The old town is very picturesque.", ko: "구시가지는 정말 그림 같다." },
      ],
      synonyms: ["charming", "pretty", "scenic"], antonyms: ["ugly", "unattractive"], collocations: ["a picturesque village", "picturesque scenery", "a picturesque harbour"],
      mistake: "-esque는 /esk/. 강세는 RESK.",
      usage: "마을·풍경이 그림처럼 아름다울 때. 여행 글에 자주.",
    },
    {
      id: "dazzling", word: "dazzling", ko: "눈부신", ipa: "/ˈdæzlɪŋ/", pos: "adjective", level: "B2",
      examples: [
        { en: "The snow was dazzling in the morning sun.", ko: "아침 햇살에 눈이 눈부셨다." },
        { en: "She gave a dazzling performance.", ko: "그녀는 눈부신 공연을 펼쳤다." },
      ],
      synonyms: ["brilliant", "blinding", "impressive"], antonyms: ["dull", "dim"], collocations: ["dazzling sunlight", "a dazzling smile", "a dazzling performance"],
      mistake: "z 두 개: dazzling.",
      usage: "빛이 너무 밝을 때, 또는 비유적으로 아주 인상적일 때.",
    },
    {
      id: "breathtaking", word: "breathtaking", ko: "숨 막힐 듯 아름다운", ipa: "/ˈbreθteɪkɪŋ/", pos: "adjective", level: "B2",
      examples: [
        { en: "The view from the summit was breathtaking.", ko: "정상에서의 경치는 숨이 막힐 듯 아름다웠다." },
        { en: "The film has some breathtaking scenes.", ko: "그 영화에는 숨 막히는 장면이 몇 개 있다." },
      ],
      synonyms: ["stunning", "spectacular", "amazing"], antonyms: ["ordinary", "unremarkable"], collocations: ["a breathtaking view", "breathtaking scenery", "breathtaking beauty"],
      mistake: "한 단어 breathtaking (breath-taken ✗).",
      usage: "경치나 장면이 아주 놀랍고 아름다울 때.",
    },
    {
      id: "landscape", word: "landscape", ko: "풍경, 지형", ipa: "/ˈlændskeɪp/", pos: "noun", level: "B2",
      examples: [
        { en: "The landscape changes as you travel north.", ko: "북쪽으로 갈수록 풍경이 바뀐다." },
        { en: "Smartphones have changed the media landscape.", ko: "스마트폰은 미디어 지형을 바꾸어 놓았다." },
      ],
      synonyms: ["scenery", "terrain", "countryside"], antonyms: [], collocations: ["a rural landscape", "a dramatic landscape", "the political landscape"],
      mistake: "scenery는 불가산, landscape는 가산 (a landscape).",
      usage: "넓은 지역의 자연적 모습. 비유적으로 분야의 '판도'.",
    },
    {
      id: "rugged", word: "rugged", ko: "바위투성이의, 험준한", ipa: "/ˈrʌɡɪd/", pos: "adjective", level: "B2",
      examples: [
        { en: "The island has a rugged coastline.", ko: "그 섬은 바위가 많은 험한 해안선을 가지고 있다." },
        { en: "We drove through rugged mountains.", ko: "우리는 험준한 산을 지나 운전했다." },
      ],
      synonyms: ["rocky", "rough", "craggy"], antonyms: ["smooth", "flat", "gentle"], collocations: ["rugged terrain", "a rugged coastline", "rugged mountains"],
      mistake: "발음 /ˈrʌɡɪd/ (두 음절).",
      usage: "지형이 거칠고 바위가 많을 때. 사람에게 쓰면 '강인하고 남성적인'.",
    },
    {
      id: "cliff", word: "cliff", ko: "절벽", ipa: "/klɪf/", pos: "noun", level: "B2",
      examples: [
        { en: "The lighthouse stands on top of a cliff.", ko: "등대는 절벽 꼭대기에 서 있다." },
        { en: "Don't walk too close to the edge of the cliff.", ko: "절벽 가장자리에 너무 가까이 걷지 마." },
      ],
      synonyms: ["rock face", "bluff"], antonyms: [], collocations: ["the edge of a cliff", "steep cliffs", "a cliff path"],
      mistake: "f 두 개: cliff.",
      usage: "주로 바닷가의 높고 가파른 바위.",
    },
    {
      id: "valley", word: "valley", ko: "계곡, 골짜기", ipa: "/ˈvæli/", pos: "noun", level: "B2",
      examples: [
        { en: "The village lies in a deep valley.", ko: "그 마을은 깊은 계곡에 자리 잡고 있다." },
        { en: "A river flows through the valley.", ko: "강이 계곡을 따라 흐른다." },
      ],
      synonyms: ["dale (literary)", "gorge"], antonyms: ["peak", "ridge"], collocations: ["a river valley", "a green valley", "down in the valley"],
      mistake: "철자 valley, 복수 valleys.",
      usage: "산이나 언덕 사이의 낮은 땅.",
    },
    {
      id: "meadow", word: "meadow", ko: "풀밭, 초원", ipa: "/ˈmedəʊ/", pos: "noun", level: "B2",
      examples: [
        { en: "We had a picnic in a meadow full of flowers.", ko: "우리는 꽃이 가득한 풀밭에서 소풍을 했다." },
        { en: "Sheep were grazing in the meadow.", ko: "양들이 초원에서 풀을 뜯고 있었다." },
      ],
      synonyms: ["field", "grassland", "pasture"], antonyms: [], collocations: ["a flower meadow", "an alpine meadow"],
      mistake: "발음 /ˈmedəʊ/ (미도 ✗).",
      usage: "풀과 들꽃이 자라는 들판.",
    },
    {
      id: "glacier", word: "glacier", ko: "빙하", ipa: "/ˈɡlæsiə/", pos: "noun", level: "B2",
      examples: [
        { en: "Many glaciers are shrinking because of climate change.", ko: "기후 변화 때문에 많은 빙하가 줄어들고 있다." },
        { en: "The valley was carved by a glacier.", ko: "그 계곡은 빙하에 의해 깎여 만들어졌다." },
      ],
      synonyms: ["ice sheet"], antonyms: [], collocations: ["a melting glacier", "glacier retreat", "a glacier lake"],
      mistake: "영 /ˈɡlæsiə/, 미 /ˈɡleɪʃər/.",
      usage: "산이나 극지방에서 천천히 움직이는 거대한 얼음덩어리.",
    },
  ],
};
