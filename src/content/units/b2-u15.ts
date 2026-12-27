import type { UnitContent } from "../extra";
import { fb } from "../lessons/helpers";

const U = "b2-u15";

const REVIEW =
  "(연습용 가상 리뷰) Spirited Away: still magical after all these years\nI have seen a lot of animated films, but I have never seen anything quite like Spirited Away. Written and directed by Hayao Miyazaki and released by Studio Ghibli in 2001, it tells the story of Chihiro, a sulky ten-year-old girl who is moving to a new town with her parents. When they take a wrong turn and wander into an abandoned theme park, her parents are turned into pigs, and Chihiro has to work in a bathhouse for spirits, run by a witch called Yubaba, in order to save them.\nThe animation is absolutely stunning. Every frame is so full of detail that you could pause the film anywhere and hang the picture on your wall. The characters are just as memorable: the silent, lonely No-Face is such a strange creation that he is both frightening and deeply sad. What I love most, though, is Chihiro herself. She does not have magic powers. She is scared, she cries, and she makes mistakes, but she does grow braver, and by the end you really do believe in her.\nI was not the only one to fall in love with it. Spirited Away won the Golden Bear at the Berlin Film Festival in 2002 and the Academy Award for Best Animated Feature in 2003, and it remained the highest-grossing film in Japanese history until 2020. Some viewers find the second half slow, and young children may be frightened by a few scenes. Even so, I would highly recommend it to anyone, of any age. If you have not seen it yet, you really must.";

export const b2u15: UnitContent = {
  lessons: [
    {
      id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Intensifiers", titleKo: "강조 부사",
      objective: "감정과 평가를 강하게 만드는 강조 부사(absolutely, utterly, incredibly, highly, deeply, bitterly)와 자주 함께 쓰는 짝(highly recommended, bitterly disappointed)을 익힙니다.",
      vocabIds: ["absolutely", "utterly", "incredibly", "highly", "deeply", "bitterly"],
      exercises: [
        {
          id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:absolutely"], prompt: "The view from the top of the mountain was ___ amazing.",
          options: [
            { text: "absolutely", why: "정답. amazing 같은 극단 형용사에는 absolutely." },
            { text: "very", why: "very는 극단 형용사(amazing)와 잘 쓰지 않습니다." },
            { text: "highly", why: "highly는 recommended, unlikely 등과 어울립니다." },
          ],
          answer: 0,
          feedback: fb("absolutely + 극단 형용사.", "The view was absolutely amazing.", "very + 일반 형용사(good), absolutely + 극단 형용사(amazing).", "The food was absolutely delicious.", "음식이 정말 맛있었다."),
        },
        {
          id: `${U}-l1-e2`, type: "fill", tags: ["vocab:highly"], sentence: "This restaurant is ___ recommended by everyone who has eaten there.",
          answers: ["highly"], traps: { high: "형용사 high가 아니라 부사 highly.", very: "very recommended는 어색합니다. highly recommended가 고정 연어." },
          feedback: fb("highly recommended.", "It is highly recommended.", "highly + recommended / unlikely / successful.", "It's highly unlikely.", "그럴 가능성은 매우 낮다."),
        },
        {
          id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:bitterly"], prompt: "The fans were ___ disappointed when their team lost the final.",
          options: [
            { text: "bitterly", why: "정답. bitterly disappointed는 고정 연어." },
            { text: "deeply", why: "deeply disappointed도 가능하지만 이 문장의 가장 대표적 짝은 bitterly입니다. 여기서는 bitterly를 고르세요." },
            { text: "highly", why: "highly disappointed는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("bitterly disappointed / bitterly cold.", "They were bitterly disappointed.", "bitter = 쓴, 쓰라린.", "It was bitterly cold.", "살을 에는 듯이 추웠다."),
        },
        {
          id: `${U}-l1-e4`, type: "correct", tags: ["vocab:deeply"], sentence: "I was deep moved by her speech.",
          answers: ["I was deeply moved by her speech", "I was deeply touched by her speech"],
          feedback: fb("형용사 moved를 꾸미는 건 부사 deeply.", "I was deeply moved by her speech.", "deeply + 감정(moved, grateful, concerned).", "We are deeply grateful.", "깊이 감사드립니다."),
        },
        {
          id: `${U}-l1-e5`, type: "fill", tags: ["vocab:utterly"], sentence: "Spending £500 on a phone case is ___ ridiculous.",
          answers: ["utterly", "absolutely", "completely", "totally"], traps: { very: "ridiculous는 극단 형용사라 very보다 utterly/absolutely가 자연스럽습니다.", utter: "utter는 명사 앞 형용사(utter nonsense)." },
          feedback: fb("utterly + 부정적 극단 형용사.", "It's utterly ridiculous.", "utterly는 주로 부정적인 말과.", "I was utterly exhausted.", "완전히 지쳤다."),
        },
        {
          id: `${U}-l1-e6`, type: "order", tags: ["vocab:incredibly"], ko: "우리는 그 사고에서 살아남다니 믿을 수 없을 만큼 운이 좋았다.",
          words: ["We", "were", "incredibly", "lucky", "to", "survive", "the", "accident"], answers: ["We were incredibly lucky to survive the accident"],
          feedback: fb("incredibly + 형용사.", "We were incredibly lucky to survive the accident.", "incredibly는 일반·극단 형용사 모두와.", "It was incredibly hot.", "엄청나게 더웠다."),
        },
        {
          id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:highly", "vocab:deeply"], source: "이 책을 강력히 추천합니다. 저는 깊이 감동받았어요.",
          answers: ["I highly recommend this book. I was deeply moved", "I highly recommend this book. I was deeply moved.", "I would highly recommend this book. I was deeply moved", "I highly recommend this book. I was deeply touched", "This book is highly recommended. I was deeply moved", "I strongly recommend this book. I was deeply moved"],
          feedback: fb("highly recommend / deeply moved.", "I highly recommend this book. I was deeply moved.", "부사 위치: 동사 앞.", "I'd highly recommend it.", "강력 추천해요."),
        },
      ],
    },
    {
      id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Emphatic do", titleKo: "강조의 do",
      objective: "긍정문 동사 앞에 do/does/did를 넣어 '정말로, 분명히'를 강조하고, 상대의 의심이나 오해를 반박하는 데 씁니다.",
      grammarTopicId: "emphatic-do",
      exercises: [
        {
          id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:emphatic-do"], prompt: "'You never listen to me!' 'That's not true. I ___ listen to you.'",
          options: [
            { text: "do", why: "정답. 반박할 때 do + 원형." },
            { text: "am", why: "am listen은 문법에 맞지 않습니다." },
            { text: "did", why: "현재의 습관에 대한 반박이므로 do." },
          ],
          answer: 0,
          feedback: fb("do + 동사원형 = 정말로 ~한다.", "I do listen to you.", "do에 강세.", "I DO care.", "나 정말 신경 써."),
        },
        {
          id: `${U}-l2-e2`, type: "fill", tags: ["grammar:emphatic-do"], sentence: "She ___ look tired today. Is she OK? (강조, 현재)",
          answers: ["does"], traps: { do: "주어가 she이므로 does.", is: "be동사 뒤에 look(원형)이 올 수 없습니다." },
          feedback: fb("3인칭 단수 → does + 원형.", "She does look tired today.", "does 뒤 looks ✗.", "He does seem happy.", "그는 정말 행복해 보여."),
        },
        {
          id: `${U}-l2-e3`, type: "correct", tags: ["grammar:emphatic-do"], sentence: "I did locked the door, I promise!",
          answers: ["I did lock the door, I promise!", "I did lock the door, I promise", "I did lock the door I promise"],
          feedback: fb("did 뒤에는 동사원형.", "I did lock the door.", "과거 강조 = did + 원형.", "I did tell you!", "내가 분명히 말했잖아!"),
        },
        {
          id: `${U}-l2-e4`, type: "transform", tags: ["grammar:emphatic-do"], instruction: "Add emphasis with do/does/did.", source: "He finished the report on time.",
          answers: ["He did finish the report on time", "He did finish the report on time."],
          feedback: fb("finished → did finish.", "He did finish the report on time.", "과거형은 did + 원형으로.", "They did win.", "그들은 정말 이겼어."),
        },
        {
          id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:emphatic-do"], prompt: "Which sentence uses emphatic 'do' to make a polite invitation warmer?",
          options: [
            { text: "Do come in and sit down.", why: "정답. 명령문 앞 do = 꼭 ~하세요." },
            { text: "Did come in and sit down.", why: "명령문에는 did를 쓰지 않습니다." },
            { text: "Come do in and sit down.", why: "강조의 do는 동사 바로 앞에 둡니다: Do come in." },
          ],
          answer: 0,
          feedback: fb("Do + 명령문 = 따뜻한 권유.", "Do come in.", "격식 있고 친절한 말투.", "Do help yourself.", "마음껏 드세요."),
        },
        {
          id: `${U}-l2-e6`, type: "order", tags: ["grammar:emphatic-do"], ko: "나는 운동을 많이 하지는 않지만 걷는 건 매일 정말 해.",
          words: ["I", "don't", "exercise", "much,", "but", "I", "do", "walk", "every", "day"], answers: ["I don't exercise much, but I do walk every day"],
          feedback: fb("대조 + 강조 do.", "I don't exercise much, but I do walk every day.", "but 뒤의 do가 대조를 강조.", "I don't cook, but I do bake.", "요리는 안 하지만 빵은 정말 구워."),
        },
        {
          id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:emphatic-do"], source: "나 너한테 분명히 이메일 보냈어. 스팸함을 확인해 봐.",
          answers: ["I did send you an email. Check your spam folder", "I did send you an email. Check your spam folder.", "I did send you an email. Check your spam", "I did email you. Check your spam folder", "I did send you the email. Check your spam folder", "I did send an email to you. Check your spam folder"],
          feedback: fb("did + 원형으로 반박.", "I did send you an email.", "did에 강세.", "I did call you!", "내가 전화했다니까!"),
        },
      ],
    },
    {
      id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 5, passAccuracy: 0.6,
      title: "Pronunciation: emphatic stress", titleKo: "발음: 강조 강세",
      objective: "강조의 do/does/did와 강조 부사, 극단 형용사에 강세를 두어 감정과 반박의 의미를 전달합니다.",
      pronunciationId: "emphatic-do-stress",
      exercises: [
        {
          id: `${U}-l3-e1`, type: "mcq", tags: ["pron:emphatic-do-stress"], prompt: "In 'I DID tell you', which word is stressed, and why?",
          options: [
            { text: "DID, to contradict the listener", why: "정답. 강조 do는 항상 강세를 받습니다." },
            { text: "tell, because it is the main verb", why: "보통은 그렇지만 강조 do가 있으면 do에 강세가 갑니다." },
            { text: "you, to show who", why: "대상을 강조하는 문장이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("강조 do = 강하게, 길게.", "I DID tell you.", "평소의 약한 do /də/와 달리 /duː/, /dɪd/를 또렷하게.", "She DOES care.", "그녀는 정말 신경 써."),
        },
        {
          id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:emphatic-do-stress", "listening"],
          audio: "I do like your new haircut.",
          options: ["I do like your new haircut.", "I'd like your new haircut.", "I don't like your new haircut."], answers: ["I do like your new haircut."],
          feedback: fb("do를 또렷하게 들으세요.", "i DO LIKE your NEW HAIRcut", "I'd like와 혼동 주의.", "I do love it.", "정말 좋아."),
        },
        {
          id: `${U}-l3-e3`, type: "speak", mode: "repeat", tags: ["pron:emphatic-do-stress", "speaking"],
          target: "I do understand how you feel.",
          feedback: fb("DO에 강세, 문장 끝은 내림.", "i DO underSTAND how you FEEL", "공감을 강조.", "I do appreciate it.", "정말 고마워요."),
        },
        {
          id: `${U}-l3-e4`, type: "mcq", tags: ["pron:emphatic-do-stress"], prompt: "Which word gets the strongest stress? 'It was absolutely freezing.'",
          options: [
            { text: "ABsolutely (first syllable) and FREEzing", why: "정답. 강조 부사와 극단 형용사 모두 강하게." },
            { text: "was", why: "be동사는 보통 약하게 발음합니다." },
            { text: "It", why: "대명사 it은 약합니다." },
          ],
          answer: 0,
          feedback: fb("absolutely /ˈæbsəluːtli/ 또는 /ˌæbsəˈluːtli/.", "it was ABsolutely FREEzing", "감정을 실어 길게.", "It was REALLY good.", "정말 좋았어."),
        },
        {
          id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:emphatic-do-stress", "speaking"],
          target: "The film was so good that I watched it twice.",
          feedback: fb("so에 강세와 높은 음.", "the FILM was SO GOOD that i WATCHED it TWICE", "so를 길게 늘이면 감정 강조.", "It was so funny!", "너무 웃겼어!"),
        },
        {
          id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:emphatic-do-stress", "listening"],
          audio: "She does work hard, even if nobody notices.",
          answers: ["She does work hard, even if nobody notices.", "She does work hard, even if nobody notices", "She does work hard even if nobody notices"],
          feedback: fb("does work = 정말 일한다.", "she DOES WORK HARD", "does 뒤 원형 work.", "He does try.", "그는 정말 노력해."),
        },
      ],
    },
    {
      id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 5, passAccuracy: 0.6,
      title: "Express strong feelings", titleKo: "말하기: 강한 감정 표현",
      objective: "강조 부사, 극단 형용사, 강조 do, so/such를 사용해 기쁨·실망·놀라움 같은 강한 감정을 자연스럽게 표현합니다.",
      exercises: [
        {
          id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:so-such"],
          target: "It was such a wonderful day that I didn't want it to end.",
          feedback: fb("such a + 형용사 + 명사 + that.", "it was SUCH a WONderful DAY that i DIDn't WANT it to END", "such에 강세.", "It was such fun.", "정말 재미있었어."),
        },
        {
          id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:absolutely"],
          target: "Friend: How was the concert last night?", promptKo: "공연이 정말 좋았다고 absolutely / incredibly / utterly + 형용사로 강하게 말하세요.",
          requirements: [
            { pattern: "\\b(absolutely|incredibly|utterly|really|totally|completely|so) [a-z]+\\b", label: "강조 부사 + 형용사" },
          ],
          feedback: fb("강조 부사 + 극단 형용사.", "It was absolutely brilliant! The singer was incredibly talented.", "absolutely + brilliant/amazing.", "It was absolutely fantastic.", "정말 환상적이었어."),
        },
        {
          id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:emphatic-do"],
          target: "Friend: You don't really care about my problems, do you?", promptKo: "상대의 오해를 강조 do로 반박하세요. (I do care …)",
          requirements: [
            { pattern: "\\b(i|we) (do|did) [a-z]+\\b", label: "강조 do + 원형" },
          ],
          feedback: fb("I do + 원형으로 반박.", "Of course I do care! I'm just really busy this week.", "Of course로 시작하면 더 자연스러움.", "I do listen to you.", "나 네 말 정말 들어."),
        },
        {
          id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:furious"],
          target: "Friend: What happened when your flight was cancelled?", promptKo: "강한 감정을 극단 형용사(furious, exhausted, starving 등)로 표현하세요.",
          requirements: [
            { pattern: "\\b(furious|exhausted|starving|terrified|astonished|devastated|livid|shattered|horrified)\\b", label: "극단 형용사" },
          ],
          feedback: fb("극단 형용사 + absolutely.", "I was absolutely furious! We waited for eight hours and I was starving.", "furious = very angry.", "I was exhausted.", "완전히 지쳤어."),
        },
        {
          id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:so-such"],
          target: "Friend: Why did you leave the party so early?", promptKo: "so … that 또는 such … that으로 이유를 강조해 말하세요.",
          requirements: [
            { pattern: "\\b(so|such)\\b[^.!?]*\\bthat\\b", label: "so/such … that" },
          ],
          feedback: fb("so + 형용사 / such + 명사구 + that.", "The music was so loud that I couldn't hear anyone.", "that은 생략 가능하지만 연습에서는 넣기.", "I was so tired that I fell asleep.", "너무 피곤해서 잠들었어."),
        },
      ],
    },
    {
      id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 4, passAccuracy: 0.6,
      title: "Extreme adjectives", titleKo: "극단 형용사",
      objective: "very angry → furious처럼 강한 의미의 극단 형용사(furious, terrified, astonished, filthy, starving, hilarious)를 익히고, very가 아닌 absolutely와 함께 씁니다.",
      vocabIds: ["furious", "terrified", "astonished", "filthy", "starving", "hilarious"],
      exercises: [
        {
          id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:furious"], prompt: "Which extreme adjective means 'very angry'?",
          options: [
            { text: "furious", why: "정답." },
            { text: "terrified", why: "very scared입니다." },
            { text: "astonished", why: "very surprised입니다." },
          ],
          answer: 0,
          feedback: fb("angry → furious.", "My dad was furious when I crashed his car.", "furious with sb / about sth.", "She was furious with me.", "그녀는 나한테 몹시 화가 났다."),
        },
        {
          id: `${U}-l5-e2`, type: "fill", tags: ["vocab:starving"], sentence: "I haven't eaten since breakfast. I'm absolutely ___!",
          answers: ["starving", "starved", "famished"], traps: { hungry: "absolutely와는 극단 형용사 starving.", starve: "형용사 starving." },
          feedback: fb("hungry → starving.", "I'm absolutely starving!", "구어에서 과장 표현.", "What's for dinner? I'm starving.", "저녁 뭐야? 배고파 죽겠어."),
        },
        {
          id: `${U}-l5-e3`, type: "correct", tags: ["vocab:hilarious"], sentence: "The comedian was very hilarious.",
          answers: ["The comedian was absolutely hilarious", "The comedian was really hilarious", "The comedian was very funny", "The comedian was hilarious"],
          feedback: fb("극단 형용사 앞에 very ✗.", "The comedian was absolutely hilarious.", "really는 둘 다 가능.", "It was really hilarious.", "진짜 웃겼어."),
        },
        {
          id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:filthy"], prompt: "After the football match, the players' kits were ___. They were covered in mud.",
          options: [
            { text: "filthy", why: "정답. very dirty." },
            { text: "spotless", why: "spotless는 아주 깨끗한입니다." },
            { text: "tiny", why: "크기를 말하는 단어입니다." },
          ],
          answer: 0,
          feedback: fb("dirty → filthy.", "Their kits were filthy.", "filthy rich (구어) = 엄청 부자.", "The kitchen was filthy.", "부엌이 엄청 더러웠다."),
        },
        {
          id: `${U}-l5-e5`, type: "fill", tags: ["vocab:terrified"], sentence: "My little brother is ___ of spiders. He screams whenever he sees one.",
          answers: ["terrified", "scared", "afraid"], traps: { terrifying: "-ing는 대상(무서운 것), -ed는 사람의 감정.", terrify: "형용사 terrified." },
          feedback: fb("terrified of = 몹시 무서워하는.", "He is terrified of spiders.", "-ed(감정) vs -ing(원인).", "Spiders are terrifying.", "거미는 무섭다."),
        },
        {
          id: `${U}-l5-e6`, type: "order", tags: ["vocab:astonished"], ko: "우리는 그 가격을 보고 깜짝 놀랐다.",
          words: ["We", "were", "astonished", "at", "the", "price"], answers: ["We were astonished at the price"],
          feedback: fb("astonished at/by.", "We were astonished at the price.", "astonishing = 놀라운.", "an astonishing result", "놀라운 결과"),
        },
        {
          id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:furious", "vocab:starving"], source: "나는 배고파 죽겠고 너무 화가 났어.",
          answers: ["I was starving and absolutely furious", "I'm starving and absolutely furious", "I was starving and furious", "I'm starving and furious", "I was starving and really furious", "I'm absolutely starving and furious"],
          feedback: fb("starving / furious.", "I was starving and absolutely furious.", "very 대신 absolutely.", "I'm absolutely exhausted.", "완전히 지쳤어."),
        },
      ],
    },
    {
      id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "so vs such", titleKo: "so와 such",
      objective: "so + 형용사·부사, such (a) + (형용사) + 명사를 구별하고, so/such … that으로 결과를 말합니다.",
      grammarTopicId: "so-such",
      exercises: [
        {
          id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:so-such"], prompt: "It was ___ a long journey that we stopped twice.",
          options: [
            { text: "such", why: "정답. such a + 형용사 + 명사." },
            { text: "so", why: "so 뒤에는 명사 없이 형용사가 옵니다(so long)." },
            { text: "very", why: "very a는 쓰지 않으며 that 결과절과도 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("such a + adj + noun.", "It was such a long journey.", "명사가 있으면 such.", "She's such a kind person.", "그녀는 정말 친절한 사람이야."),
        },
        {
          id: `${U}-l6-e2`, type: "fill", tags: ["grammar:so-such"], sentence: "The coffee was ___ hot that I burned my tongue.",
          answers: ["so"], traps: { such: "형용사만 있으면 so.", very: "very는 that 결과절과 함께 쓰지 않습니다." },
          feedback: fb("so + 형용사 + that.", "The coffee was so hot that I burned my tongue.", "결과 = that절.", "I was so tired.", "너무 피곤했어."),
        },
        {
          id: `${U}-l6-e3`, type: "correct", tags: ["grammar:so-such"], sentence: "They are so nice people.",
          answers: ["They are such nice people", "They're such nice people"],
          feedback: fb("복수 명사 앞 such (a 없음).", "They are such nice people.", "불가산·복수 → such + adj + noun.", "such good weather", "정말 좋은 날씨"),
        },
        {
          id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:so-such"], prompt: "There were ___ many people that we couldn't get in.",
          options: [
            { text: "so", why: "정답. so many / so much / so few / so little." },
            { text: "such", why: "many/much 앞에는 so." },
            { text: "such a", why: "many 앞에 such a는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("so many + 복수명사.", "There were so many people.", "예외: such a lot of.", "There was such a lot of noise.", "소음이 정말 많았다."),
        },
        {
          id: `${U}-l6-e5`, type: "transform", tags: ["grammar:so-such"], instruction: "Rewrite with 'such'.", source: "The film was so boring that I fell asleep.",
          answers: ["It was such a boring film that I fell asleep", "It was such a boring film that I fell asleep.", "The film was such a boring one that I fell asleep"],
          feedback: fb("so + adj → such a + adj + noun.", "It was such a boring film that I fell asleep.", "주어를 It으로 바꾸기.", "It was such a nice day.", "정말 좋은 날이었어."),
        },
        {
          id: `${U}-l6-e6`, type: "order", tags: ["grammar:so-such"], ko: "그녀는 정말 빨리 말해서 나는 아무것도 이해할 수 없었다.",
          words: ["She", "spoke", "so", "quickly", "that", "I", "couldn't", "understand", "anything"], answers: ["She spoke so quickly that I couldn't understand anything"],
          feedback: fb("so + 부사 + that.", "She spoke so quickly that I couldn't understand anything.", "부사도 so.", "He drove so fast.", "그는 정말 빨리 운전했다."),
        },
        {
          id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:so-such"], source: "날씨가 정말 좋아서 우리는 해변에 갔다.",
          answers: ["The weather was so nice that we went to the beach", "It was such nice weather that we went to the beach", "The weather was so good that we went to the beach", "It was such good weather that we went to the beach", "The weather was so lovely that we went to the beach", "The weather was so nice we went to the beach", "It was such lovely weather that we went to the beach"],
          feedback: fb("weather는 불가산 → such nice weather (a ✗).", "It was such nice weather that we went to the beach.", "such a nice weather ✗.", "such bad luck", "정말 운이 나쁨"),
        },
      ],
    },
    {
      id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 5, passAccuracy: 0.6,
      title: "Reading: an enthusiastic review", titleKo: "읽기: 열정적인 리뷰",
      objective: "미야자키 하야오의 〈센과 치히로의 행방불명〉에 대한 연습용 가상 리뷰를 읽고, 사실 정보와 리뷰어의 의견, 강조 표현을 구별합니다.",
      exercises: [
        {
          id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: REVIEW, question: "Why does Chihiro have to work in the bathhouse?",
          options: [
            { text: "To save her parents, who have been turned into pigs", why: "정답." },
            { text: "Because she wants to become a witch", why: "마녀는 목욕탕 주인 Yubaba입니다. in order to save them의 them은 부모입니다." },
            { text: "To earn money for her new house", why: "이사는 가는 길이었을 뿐 돈 이야기는 없습니다. in order to 뒤가 목적입니다." },
          ],
          answer: 0,
          feedback: fb("in order to save them = 부모를 구하기 위해.", "Chihiro has to work in a bathhouse … in order to save them.", "in order to = 목적.", "She works hard in order to succeed.", "그녀는 성공하기 위해 열심히 일한다."),
        },
        {
          id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:so-such"], passage: REVIEW, question: "What does the reviewer say about the animation?",
          options: [
            { text: "It is so detailed that any frame could be a picture on your wall.", why: "정답. so … that 구문." },
            { text: "It is old-fashioned.", why: "구식이라는 평가와 반대로 absolutely stunning이라고 극찬했습니다." },
            { text: "It is too dark for children.", why: "어두움에 대한 언급은 일부 장면이 무섭다는 것뿐입니다." },
          ],
          answer: 0,
          feedback: fb("so full of detail that …", "Every frame is so full of detail that you could pause the film anywhere.", "결과절 찾기.", "It was so beautiful that I cried.", "너무 아름다워서 울었다."),
        },
        {
          id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:emphatic-do"], passage: REVIEW, question: "In 'she does grow braver', what does 'does' show?",
          options: [
            { text: "The reviewer is emphasising that Chihiro really changes.", why: "정답. 강조 do." },
            { text: "It is a question.", why: "의문문이라면 Does she grow …?처럼 주어 앞에 옵니다. 주어 뒤의 does는 동사를 강조합니다." },
            { text: "It is a mistake.", why: "문법적으로 옳은 강조 표현입니다." },
          ],
          answer: 0,
          feedback: fb("does + 원형 = 정말로.", "she does grow braver", "앞의 부정적 내용(scared, cries)과 대조.", "He does try hard.", "그는 정말 열심히 노력한다."),
        },
        {
          id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: REVIEW, question: "Which of these is a fact, not the reviewer's opinion?",
          options: [
            { text: "The film won the Academy Award for Best Animated Feature in 2003.", why: "정답. 확인 가능한 사실." },
            { text: "The animation is absolutely stunning.", why: "stunning은 평가하는 말이라 의견입니다. 사실은 수상 기록처럼 확인할 수 있는 내용입니다." },
            { text: "No-Face is both frightening and deeply sad.", why: "frightening과 sad는 느낌이라 의견입니다. 사실은 수상 기록처럼 확인할 수 있는 내용입니다." },
          ],
          answer: 0,
          feedback: fb("사실 vs 의견.", "Spirited Away won … the Academy Award for Best Animated Feature in 2003.", "평가 형용사(stunning)는 의견의 신호.", "In my opinion, it's stunning.", "내 생각에는 정말 멋지다."),
        },
        {
          id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: REVIEW, question: "What criticism does the reviewer mention?",
          options: [
            { text: "Some people think the second half is slow.", why: "정답." },
            { text: "The characters are boring.", why: "인물은 memorable(기억에 남는)이라고 칭찬했습니다. 비판은 Some viewers find 뒤에 있습니다." },
            { text: "The film is too short.", why: "짧다는 말은 없습니다. Some viewers find the second half slow가 비판입니다." },
          ],
          answer: 0,
          feedback: fb("균형 잡힌 리뷰의 단점.", "Some viewers find the second half slow.", "Even so = 그렇다 하더라도.", "Even so, I loved it.", "그래도 정말 좋았다."),
        },
        {
          id: `${U}-l7-e6`, type: "read", tags: ["reading", "vocab:highly"], passage: REVIEW, question: "Who does the reviewer recommend the film to?",
          options: [
            { text: "Anyone, of any age", why: "정답. highly recommend it to anyone." },
            { text: "Only children", why: "어린아이는 몇 장면을 무서워할 수 있다고 했습니다. 추천 대상은 anyone, of any age입니다." },
            { text: "Only fans of Japanese films", why: "일본 영화 팬으로 한정하지 않았습니다. to anyone 뒤를 읽으세요." },
          ],
          answer: 0,
          feedback: fb("결론 문단 확인.", "I would highly recommend it to anyone, of any age.", "recommend sth to sb.", "I'd recommend it to everyone.", "모두에게 추천해요."),
        },
      ],
    },
    {
      id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 5, passAccuracy: 0.6,
      title: "Listening: a motivational talk", titleKo: "듣기: 동기 부여 강연",
      objective: "연습용 가상 강연자의 짧은 동기 부여 강연을 듣고, 강조 do, so/such, 강조 부사가 어떻게 메시지를 강하게 만드는지 이해합니다.",
      exercises: [
        {
          id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:emphatic-do"],
          audio: "I know you're tired, but you do have the strength to finish.",
          answers: ["I know you're tired, but you do have the strength to finish.", "I know you're tired, but you do have the strength to finish", "I know you're tired but you do have the strength to finish", "I know you are tired, but you do have the strength to finish"],
          feedback: fb("do have = 정말 가지고 있다.", "you DO have the strength to finish", "격려의 강조.", "You do have talent.", "너는 정말 재능이 있어."),
        },
        {
          id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:so-such"],
          audio: "When I started running, I was so unfit that I couldn't run to the end of my street.",
          options: ["The speaker was very unfit at the beginning.", "The speaker lived on a very long street.", "The speaker never ran."], answers: ["The speaker was very unfit at the beginning."],
          feedback: fb("so unfit that = 너무 체력이 없어서.", "I was so unfit that I couldn't run to the end of my street.", "unfit = 몸이 건강하지 않은.", "I'm so unfit!", "체력이 너무 약해!"),
        },
        {
          id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:utterly"],
          audio: "My first marathon was an utterly exhausting experience, but crossing the finish line was the best moment of my life.",
          options: ["It was very tiring but also very rewarding.", "It was easy and boring.", "The speaker didn't finish."], answers: ["It was very tiring but also very rewarding."],
          feedback: fb("utterly exhausting + but + best moment.", "an utterly exhausting experience, but … the best moment of my life", "대조 but 뒤가 핵심.", "It was hard, but worth it.", "힘들었지만 그만한 가치가 있었어."),
        },
        {
          id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:so-such"],
          audio: "Failure is such an important teacher.",
          answers: ["Failure is such an important teacher.", "Failure is such an important teacher"],
          feedback: fb("such an + 모음 형용사 + 명사.", "Failure is such an important teacher.", "an important.", "It's such an honour.", "정말 영광입니다."),
        },
        {
          id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
          audio: "So here's my advice: don't wait until you feel ready. Nobody ever feels completely ready. Do start today, even if it's only five minutes.",
          options: ["Start now, even with a small amount.", "Wait until you feel completely ready.", "Train for five hours every day."], answers: ["Start now, even with a small amount."],
          feedback: fb("Do start today = 꼭 오늘 시작하세요.", "Do start today, even if it's only five minutes.", "명령문 앞 Do = 강한 권유.", "Do try it.", "꼭 해 보세요."),
        },
        {
          id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:emphatic-do"],
          target: "Speaker: What is one thing you really do want to achieve this year?", promptKo: "강조 do를 사용해 올해 꼭 이루고 싶은 목표를 말하세요. (I do want to …)",
          requirements: [
            { pattern: "\\b(i|we) (do|really do) (want|hope|plan|need|intend)\\b", label: "I do want / hope …" },
          ],
          feedback: fb("I do want to + 원형.", "I do want to run a half marathon this year, so I've started training.", "목표 + 계획.", "I do hope so.", "정말 그러길 바라요."),
        },
      ],
    },
    {
      id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 5, passAccuracy: 0.5,
      title: "Writing: a recommendation", titleKo: "쓰기: 추천글",
      objective: "책·영화·장소 중 하나를 친구나 독자에게 추천하는 글을 씁니다. 강조 부사, so/such … that, 강조 do, 극단 형용사로 열정을 전달하되 단점도 한 가지 언급해 균형을 잡습니다.",
      exercises: [
        {
          id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "vocab:highly"], prompt: "Which is the most natural way to end a recommendation?",
          options: [
            { text: "I would highly recommend it to anyone who loves history.", why: "정답. highly recommend + to + 대상." },
            { text: "I recommend you to it.", why: "recommend 뒤에는 추천하는 것이 오고 사람은 to 뒤에 옵니다: recommend it to you." },
            { text: "It is very recommended.", why: "very recommended는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("recommend sth to sb.", "I would highly recommend it to anyone who loves history.", "대상을 구체적으로.", "I'd recommend it to families.", "가족에게 추천해요."),
        },
        {
          id: `${U}-l9-e2`, type: "transform", tags: ["writing", "grammar:so-such"], instruction: "Combine the sentences using 'so … that'.", source: "The museum was interesting. We stayed for five hours.",
          answers: ["The museum was so interesting that we stayed for five hours", "The museum was so interesting that we stayed there for five hours", "The museum was so interesting we stayed for five hours"],
          feedback: fb("두 문장을 결과로 연결.", "The museum was so interesting that we stayed for five hours.", "글을 더 생생하게.", "It was so good that I went back.", "너무 좋아서 다시 갔어요."),
        },
        {
          id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:so-such", "grammar:emphatic-do", "vocab:absolutely"],
          prompt: "Write a recommendation (90–130 words) of a book, film or place you love.",
          promptKo: "좋아하는 책·영화·장소를 추천하는 글을 90~130단어로 쓰세요. 강조 부사(absolutely, incredibly, highly 등), so 또는 such … that, 강조 do(does/did)를 각각 한 번 이상 쓰고, 단점 한 가지(although / however / even so)를 넣은 뒤 recommend로 마무리하세요.",
          minWords: 90,
          requirements: [
            { pattern: "\\b(absolutely|incredibly|utterly|highly|deeply|truly|really)\\b", label: "강조 부사" },
            { pattern: "\\b(so|such)\\b[^.!?]*\\bthat\\b", label: "so/such … that" },
            { pattern: "\\b(do|does|did) (love|have|feel|make|recommend|get|need|want|take|seem|look|find|enjoy|grow|believe|work|help|become|tell|show|change|stay|end|keep|give|leave|come|go)\\b", label: "강조 do + 원형" },
            { pattern: "\\b(although|though|however|even so|but)\\b", label: "단점 언급" },
            { pattern: "\\brecommend\\b", label: "recommend" },
          ],
          sample: "If you are looking for a weekend trip, I would highly recommend Gyeongju. It was the capital of the Silla kingdom for almost a thousand years, and it is such a beautiful city that I have been there three times. The tombs in the centre of the city are absolutely enormous, and walking around them at sunset is incredibly peaceful. Bulguksa Temple and Seokguram Grotto are both on the UNESCO World Heritage List, and they really are worth the trip. Although the main sights can get very crowded at weekends, the town does feel calm in the early morning, so try to start early. If you love history, you will not be disappointed. I recommend staying at least two nights.",
          feedback: fb("추천 → 이유(강조) → 단점 → 결론.", "it is such a beautiful city that I have been there three times", "단점은 Although로 부드럽게.", "Although it's busy, it's worth it.", "붐비지만 가 볼 만해요."),
        },
      ],
    },
    {
      id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 5, passAccuracy: 0.7,
      title: "Fronting for emphasis", titleKo: "앞으로 보내 강조하기",
      objective: "목적어, 보어, 장소 부사구를 문장 앞으로 보내(fronting) 강조나 대조를 만들고, 'Strange as it may seem' 같은 양보 구문과 'Here comes the bus' 같은 어순을 이해합니다.",
      grammarTopicId: "fronting",
      exercises: [
        {
          id: `${U}-l10-e1`, type: "mcq", tags: ["grammar:fronting"], prompt: "'I can forgive the lateness. ___ I can't forgive.' Choose the best fronted sentence.",
          options: [
            { text: "The lying", why: "정답. 목적어를 앞으로 보내 대조." },
            { text: "Can't the lying", why: "목적어만 앞으로 옮기고 can't는 뒤에 그대로 둡니다: The lying I can't forgive." },
            { text: "The lying it", why: "목적어를 반복하지 않습니다." },
          ],
          answer: 0,
          feedback: fb("목적어 fronting → 대조 강조.", "The lying I can't forgive.", "도치 없이 주어+동사 그대로.", "This I can't accept.", "이건 받아들일 수 없어."),
        },
        {
          id: `${U}-l10-e2`, type: "fill", tags: ["grammar:fronting"], sentence: "Strange ___ it may seem, I've never seen the sea.",
          answers: ["as", "though"], traps: { although: "형용사 + as + 주어 + 동사 구문입니다.", like: "이 구문은 as를 씁니다." },
          feedback: fb("Adj + as + S + V = 비록 ~하지만.", "Strange as it may seem, I've never seen the sea.", "= Although it may seem strange.", "Tired as I was, I kept going.", "피곤했지만 계속 갔다."),
        },
        {
          id: `${U}-l10-e3`, type: "correct", tags: ["grammar:fronting"], sentence: "Here the bus comes.",
          answers: ["Here comes the bus", "Here comes the bus!"],
          feedback: fb("Here/There + 동사 + 명사 주어.", "Here comes the bus.", "대명사 주어면 Here it comes.", "There goes my money!", "내 돈이 날아가네!"),
        },
        {
          id: `${U}-l10-e4`, type: "mcq", tags: ["grammar:fronting"], prompt: "Which is correct when the subject is a pronoun?",
          options: [
            { text: "Here she comes.", why: "정답. 대명사 주어는 도치하지 않습니다." },
            { text: "Here comes she.", why: "대명사는 동사 앞에 둡니다." },
            { text: "Comes she here.", why: "Here를 앞에 두고, 주어가 대명사이면 도치하지 않습니다: Here she comes." },
          ],
          answer: 0,
          feedback: fb("명사: Here comes Tom. 대명사: Here he comes.", "Here she comes.", "규칙 구별.", "Off they went.", "그들은 떠나갔다."),
        },
        {
          id: `${U}-l10-e5`, type: "transform", tags: ["grammar:fronting"], instruction: "Rewrite starting with the adjective: 'Tired as …'.", source: "Although I was tired, I finished the essay.",
          answers: ["Tired as I was, I finished the essay", "Tired as I was, I finished the essay.", "Tired though I was, I finished the essay"],
          feedback: fb("Although + S + be + adj → Adj + as + S + be.", "Tired as I was, I finished the essay.", "격식 있는 문어체.", "Cold as it was, we swam.", "추웠지만 우리는 수영했다."),
        },
        {
          id: `${U}-l10-e6`, type: "order", tags: ["grammar:fronting"], ko: "그 영화의 첫 부분은 좋았다. 결말은 정말 싫었다.",
          words: ["I", "liked", "the", "start", "of", "the", "film.", "The", "ending", "I", "really", "hated"], answers: ["I liked the start of the film. The ending I really hated"],
          feedback: fb("대조되는 목적어를 앞으로.", "The ending I really hated.", "구어에서 대조를 강하게.", "Coffee I love; tea I can't stand.", "커피는 좋아하지만 차는 못 참겠어."),
        },
        {
          id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:fronting"], source: "이상하게 들릴지 모르지만, 나는 비 오는 날이 좋아.",
          answers: ["Strange as it may sound, I like rainy days", "Strange as it may seem, I like rainy days", "Strange as it may sound, I love rainy days", "Strange as it sounds, I like rainy days", "Strange as it may seem, I love rainy days", "Strange though it may sound, I like rainy days"],
          feedback: fb("Strange as it may sound/seem.", "Strange as it may sound, I like rainy days.", "고정 표현처럼 익히기.", "Odd as it sounds, it works.", "이상하게 들리지만 효과가 있다."),
        },
      ],
    },
    {
      id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 5, passAccuracy: 0.75,
      title: "Unit 15 exam", titleKo: "15단원 시험",
      objective: "B2 15단원의 강조 부사·극단 형용사, 강조 do, so/such, fronting, 강조 강세, 읽기·듣기를 종합 평가합니다. 75% 이상이면 통과합니다.",
      exercises: [
        {
          id: `${U}-ex-e1`, type: "mcq", tags: ["grammar:emphatic-do"], prompt: "'Why didn't you phone me?' 'I ___ phone you! Twice!'",
          options: [
            { text: "did", why: "정답. 과거 반박 = did + 원형." },
            { text: "do", why: "과거의 일이므로 did." },
            { text: "was", why: "was phone은 틀립니다." },
          ],
          answer: 0,
          feedback: fb("did + 원형.", "I did phone you!", "did에 강세.", "I did tell her.", "그녀에게 분명히 말했어."),
        },
        {
          id: `${U}-ex-e2`, type: "fill", tags: ["grammar:so-such"], sentence: "We had ___ a good time that we booked again for next year.",
          answers: ["such"], traps: { so: "a good time(명사구) 앞에는 such.", very: "very a ✗." },
          feedback: fb("such a + adj + noun.", "We had such a good time.", "명사 있으면 such.", "such a shame", "정말 안타까운 일"),
        },
        {
          id: `${U}-ex-e3`, type: "correct", tags: ["vocab:furious"], sentence: "My boss was very furious about the mistake.",
          answers: ["My boss was absolutely furious about the mistake", "My boss was really furious about the mistake", "My boss was furious about the mistake", "My boss was very angry about the mistake"],
          feedback: fb("극단 형용사 앞 very ✗.", "My boss was absolutely furious.", "absolutely / really.", "I was absolutely livid.", "엄청 화가 났어."),
        },
        {
          id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:bitterly", "vocab:highly"], prompt: "Choose the natural collocations: 'It's ___ unlikely' and 'It was ___ cold'.",
          options: [
            { text: "highly / bitterly", why: "정답." },
            { text: "bitterly / highly", why: "unlikely는 highly, cold는 bitterly와 함께 씁니다. 짝이 서로 바뀌었습니다." },
            { text: "deeply / highly", why: "deeply unlikely, highly cold는 쓰지 않습니다." },
          ],
          answer: 0,
          feedback: fb("highly unlikely / bitterly cold.", "It's highly unlikely. It was bitterly cold.", "연어는 덩어리로 외우기.", "deeply grateful", "깊이 감사하는"),
        },
        {
          id: `${U}-ex-e5`, type: "fill", tags: ["grammar:fronting"], sentence: "Here ___ the train! Quick, get your bag.",
          answers: ["comes"], traps: { come: "주어 the train은 단수 → comes.", is: "Here comes + 명사." },
          feedback: fb("Here + V + 명사 주어.", "Here comes the train!", "대명사면 Here it comes.", "There goes the bell.", "종이 울리네."),
        },
        {
          id: `${U}-ex-e6`, type: "transform", tags: ["grammar:so-such"], instruction: "Rewrite with 'so … that'.", source: "It was such an easy test that everyone passed.",
          answers: ["The test was so easy that everyone passed", "The test was so easy that everybody passed"],
          feedback: fb("such a/an + adj + noun → so + adj.", "The test was so easy that everyone passed.", "주어를 명사로.", "The room was so small.", "방이 너무 작았다."),
        },
        {
          id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:emphatic-do-stress"],
          audio: "You do look happy today!",
          options: ["You do look happy today!", "Do you look happy today?", "You don't look happy today!"], answers: ["You do look happy today!"],
          feedback: fb("평서문 + 강조 do.", "you DO LOOK HAPpy toDAY", "의문문과 어순·억양 구별.", "You do look well.", "정말 좋아 보이네요."),
        },
        {
          id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: REVIEW, question: "Until when was Spirited Away the highest-grossing film in Japan?",
          options: [
            { text: "Until 2020", why: "정답." },
            { text: "Until 2003", why: "2003은 아카데미상 수상 연도입니다." },
            { text: "It still is.", why: "until 2020은 2020년에 기록이 깨졌다는 뜻입니다. 지금도 1위라는 말이 아닙니다." },
          ],
          answer: 0,
          feedback: fb("숫자 정보 찾기.", "it remained the highest-grossing film in Japanese history until 2020", "remain = 계속 ~이다.", "It remained a secret.", "그것은 비밀로 남았다."),
        },
        {
          id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:emphatic-do-stress", "speaking"],
          target: "It was such an incredible experience that I'll never forget it.",
          feedback: fb("such, inCREDible, NEver에 강세.", "it was SUCH an inCREDible exPERience that i'll NEver forGET it", "such an 연결.", "It was such an honour.", "정말 영광이었어요."),
        },
        {
          id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:emphatic-do", "vocab:deeply"], source: "저는 당신의 도움에 정말 깊이 감사드립니다.",
          answers: ["I do appreciate your help", "I'm deeply grateful for your help", "I am deeply grateful for your help", "I do deeply appreciate your help", "I deeply appreciate your help", "I really do appreciate your help", "I'm deeply grateful for your help."],
          feedback: fb("I do appreciate / deeply grateful.", "I do appreciate your help.", "격식 있는 감사.", "We are deeply grateful.", "깊이 감사드립니다."),
        },
      ],
    },
  ],
  grammar: [
    {
      id: "emphatic-do",
      level: "B2",
      title: "Emphatic do, does, did",
      titleKo: "강조의 do (do / does / did + 동사원형)",
      concept:
        "긍정문에서 동사 앞에 do, does, did를 넣으면 '정말로, 분명히'라는 강조가 생깁니다. 상대가 의심하거나 반대로 말할 때 반박하거나, 앞에서 말한 부정적인 내용과 대조할 때 자주 씁니다: 'I didn't win, but I did enjoy it.' 명령문 앞에 Do를 붙이면 '꼭 ~하세요'라는 따뜻하고 공손한 권유가 됩니다.",
      structure: {
        formulas: [
          "I / you / we / they + do + 동사원형 → 현재 강조",
          "he / she / it + does + 동사원형 → 현재 강조 (3인칭 단수)",
          "주어 + did + 동사원형 → 과거 강조",
          "Do + 명령문 → 꼭 ~하세요 (공손한 권유)",
        ],
        parts: [
          { label: "do / does / did", ko: "강조 조동사, 항상 강세를 받음" },
          { label: "동사원형", ko: "강조 do 뒤에는 반드시 원형 (does goes ✗)" },
          { label: "but", ko: "부정 내용과 대조할 때 자주 함께 씀" },
          { label: "Do + 명령", ko: "Do come in. / Do sit down." },
        ],
        wordOrder: "강조 do는 주어와 본동사 사이에 옵니다. 빈도 부사나 really는 do 앞에 둘 수 있습니다: 'I really do like it.' be동사 문장에는 do를 쓰지 않고 be동사 자체에 강세를 둡니다: 'I AM listening!' 이미 조동사(can, will, have)가 있는 문장도 그 조동사에 강세를 둡니다: 'I CAN swim.'",
      },
      explanation: [
        {
          heading: "언제 쓰나: 반박과 대조",
          body:
            "강조의 do는 상대가 사실과 다르게 생각하고 있을 때 가장 많이 씁니다. 'You never help me!'라는 말에 'That's not fair. I do help you. I cooked dinner yesterday.'라고 하면 '나 분명히 도와'라는 반박이 됩니다. 또 앞에서 부정적인 이야기를 하고 그 반대 측면을 강조할 때도 씁니다: 'I don't eat much meat, but I do eat a lot of fish.' 이때 do가 없어도 문장은 맞지만, 대조의 느낌이 훨씬 약해집니다. 사과나 감사를 진심으로 강조할 때도 씁니다: 'I do apologise for the delay.'(지연에 대해 진심으로 사과드립니다), 'We do appreciate your patience.' 이런 표현은 비즈니스 이메일과 고객 응대에서 매우 자주 볼 수 있습니다.",
        },
        {
          heading: "형태: 시제는 do가 담당",
          body:
            "강조 do를 쓰면 시제와 인칭 변화는 모두 do가 맡고 본동사는 원형이 됩니다. 현재 3인칭 단수는 'She does look tired.'(looks ✗), 과거는 'I did lock the door.'(locked ✗)입니다. 한국어 화자가 가장 많이 하는 실수가 'did locked', 'does looks'처럼 시제를 두 번 표시하는 것입니다. 의문문이나 부정문을 만들 때 do를 쓰는 것과 같은 원리이므로, '조동사 do 뒤에는 원형'이라는 규칙 하나로 기억하면 됩니다. 말할 때는 do/does/did를 반드시 강하게 발음해야 합니다. 약하게 발음하면 강조의 의미가 전달되지 않고, 오히려 어색하게 들립니다.",
        },
        {
          heading: "Do + 명령문과 다른 강조 방법",
          body:
            "명령문 앞에 Do를 붙이면 '꼭 ~하세요'라는 친절하고 적극적인 권유가 됩니다: 'Do come in and have a seat.', 'Do let me know if you need anything.' 영국 영어에서 특히 자주 들리며, 격식 있지만 따뜻한 느낌을 줍니다. 강조 do를 쓸 수 없는 경우도 알아 두세요. be동사 문장에서는 be동사에 강세를 둡니다: 'It IS important.' can, will, should 같은 조동사가 있으면 그 조동사에 강세를 둡니다: 'I WILL finish it.' 완료형은 have에 강세를 둡니다: 'I HAVE read it!' 즉 강조 do는 다른 조동사가 없는 긍정 평서문과 명령문에서만 쓰는 장치입니다.",
        },
      ],
      examples: [
        { en: "I do like your new jacket.", ko: "네 새 재킷 정말 마음에 들어.", note: "현재 강조" },
        { en: "She does work hard, even if she doesn't show it.", ko: "그녀는 티를 안 내도 정말 열심히 일해.", note: "3인칭 단수 does" },
        { en: "I did send the email. Check your inbox.", ko: "이메일 분명히 보냈어. 받은편지함 확인해 봐.", note: "과거 반박" },
        { en: "I don't like coffee, but I do like tea.", ko: "커피는 안 좋아하지만 차는 정말 좋아해.", note: "대조" },
        { en: "Do come and visit us next summer.", ko: "내년 여름에 꼭 놀러 오세요.", note: "Do + 명령 (권유)" },
        { en: "We do apologise for any inconvenience.", ko: "불편을 드린 점 진심으로 사과드립니다.", note: "격식 있는 사과" },
      ],
      mistakes: [
        { wrong: "I did told you!", right: "I did tell you!", why: "did 뒤에는 동사원형." },
        { wrong: "He does looks tired.", right: "He does look tired.", why: "does 뒤에도 원형." },
        { wrong: "I do am listening!", right: "I AM listening!", why: "be동사 문장에는 do를 쓰지 않고 be동사에 강세." },
        { wrong: "I do can swim.", right: "I CAN swim.", why: "조동사가 있으면 그 조동사에 강세." },
      ],
      comparison: {
        title: "일반 문장 vs 강조 do",
        headers: ["일반", "강조 do"],
        rows: [
          { a: "I like it.", b: "I DO like it. (정말 좋아해)" },
          { a: "She works hard.", b: "She DOES work hard. (정말 열심히 해)" },
          { a: "I told you.", b: "I DID tell you. (분명히 말했어)" },
          { a: "Come in.", b: "Do come in. (꼭 들어오세요)" },
        ],
        summary: "긍정문에서 do/does/did + 원형으로 반박·대조·진심을 강조하고, 반드시 do에 강세를 둡니다.",
      },
    },
    {
      id: "so-such",
      level: "B2",
      title: "so vs such",
      titleKo: "so와 such (+ that 결과절)",
      concept:
        "so와 such는 모두 '정말, 그렇게'라는 강조를 나타내지만 뒤에 오는 말이 다릅니다. so는 형용사나 부사 앞에(so tired, so quickly), such는 명사구 앞에(such a nice day, such good friends) 씁니다. 둘 다 that절과 함께 '너무 ~해서 …하다'라는 결과를 말할 수 있습니다.",
      structure: {
        formulas: [
          "so + 형용사 / 부사 (+ that …)",
          "such a / an + (형용사) + 단수 가산 명사 (+ that …)",
          "such + (형용사) + 복수 명사 / 불가산 명사 (+ that …)",
          "so + many / much / few / little + 명사",
        ],
        parts: [
          { label: "so", ko: "형용사·부사 강조" },
          { label: "such", ko: "명사구 강조" },
          { label: "that", ko: "결과절, 구어에서 생략 가능" },
          { label: "such a lot of", ko: "예외: a lot of 앞에는 such" },
        ],
        wordOrder: "such와 a의 순서에 주의하세요: such a nice day(○), a such nice day(✗). 불가산 명사(weather, advice, fun)와 복수 명사 앞에는 a를 쓰지 않습니다: such nice weather, such kind people. many, much, few, little 앞에는 so를 씁니다: so many people, so much money. 다만 a lot of 앞에서는 such를 씁니다: such a lot of work.",
      },
      explanation: [
        {
          heading: "기본 구별: 뒤에 명사가 있는가",
          body:
            "가장 쉬운 판단 기준은 '강조하는 말 뒤에 명사가 있는가'입니다. 명사가 없으면 so, 있으면 such입니다. 'The film was so good.'에서 good 뒤에 명사가 없으므로 so, 'It was such a good film.'은 film이라는 명사가 있으므로 such입니다. 같은 내용을 두 방식으로 바꿀 수 있어서 시험에도 자주 나옵니다. very와 비교하면, so와 such는 말하는 사람의 감정이 더 많이 담겨 있고 대화에서 아주 자주 씁니다. 'She's so kind!', 'You're such a good friend!'처럼 감탄할 때 쓰며, 이때 so와 such에 강세를 두어 길게 말하면 감정이 더 잘 전달됩니다.",
        },
        {
          heading: "a, 불가산, 복수 명사",
          body:
            "such 뒤에 단수 가산 명사가 오면 반드시 a/an을 넣고, 순서는 such a/an입니다: such an interesting idea. 그런데 weather, advice, information, fun, news 같은 불가산 명사에는 a를 넣지 않습니다: such nice weather(○), such a nice weather(✗). 한국어 화자가 가장 많이 틀리는 부분이 바로 이것입니다. 복수 명사에도 a가 없습니다: such beautiful flowers. 수량 표현은 따로 기억하세요. many, much, few, little 앞에는 so를 써서 so many cars, so little time이라고 합니다. 반면 a lot of는 명사구처럼 취급해 such a lot of people이라고 합니다. 이런 예외는 규칙보다 덩어리로 외우는 것이 효과적입니다.",
        },
        {
          heading: "결과의 that절과 very와의 차이",
          body:
            "so/such 뒤에 that절을 붙이면 '너무 ~해서 …했다'는 원인과 결과를 한 문장으로 말할 수 있습니다: 'It was so cold that the lake froze.', 'It was such a cold night that the lake froze.' 대화에서는 that을 자주 생략합니다: 'I was so tired I fell asleep on the bus.' 반면 very는 that 결과절과 함께 쓰지 않습니다: 'It was very cold that …'(✗). 결과를 말하고 싶다면 반드시 so나 such를 써야 합니다. 또 too와도 구별하세요. too는 '지나치게 ~해서 할 수 없다'는 부정적 결과를 to부정사로 말합니다: 'It was too cold to swim.' so … that은 긍정·부정 결과 모두에 쓸 수 있습니다.",
        },
      ],
      examples: [
        { en: "The test was so easy that everyone passed.", ko: "시험이 너무 쉬워서 모두 합격했다.", note: "so + 형용사 + that" },
        { en: "It was such an easy test that everyone passed.", ko: "너무 쉬운 시험이라 모두 합격했다.", note: "such an + adj + noun" },
        { en: "We had such good weather on holiday.", ko: "휴가 때 날씨가 정말 좋았다.", note: "불가산 명사 (a 없음)" },
        { en: "There were so many people that we left.", ko: "사람이 너무 많아서 우리는 나왔다.", note: "so many" },
        { en: "She speaks so quickly that I can't follow her.", ko: "그녀는 너무 빨리 말해서 따라갈 수 없다.", note: "so + 부사" },
        { en: "I've got such a lot of homework tonight.", ko: "오늘 밤 숙제가 정말 많아.", note: "such a lot of" },
      ],
      mistakes: [
        { wrong: "It was so a nice day.", right: "It was such a nice day.", why: "명사구 앞에는 such a." },
        { wrong: "We had such a terrible weather.", right: "We had such terrible weather.", why: "weather는 불가산 → a 없음." },
        { wrong: "There were such many people.", right: "There were so many people.", why: "many 앞에는 so." },
        { wrong: "It was very cold that we stayed in.", right: "It was so cold that we stayed in.", why: "결과의 that절은 so/such와 함께." },
      ],
      comparison: {
        title: "so vs such",
        headers: ["so", "such"],
        rows: [
          { a: "so + 형용사: so kind", b: "such a + 형용사 + 명사: such a kind man" },
          { a: "so + 부사: so quickly", b: "such + 복수: such kind people" },
          { a: "so many / much / few / little", b: "such + 불가산: such good advice" },
          { a: "so tired that …", b: "such a lot of …" },
        ],
        summary: "명사가 없으면 so, 명사구가 있으면 such(단수 가산은 such a). 결과는 that절로.",
      },
    },
    {
      id: "fronting",
      level: "B2",
      title: "Fronting for emphasis",
      titleKo: "앞으로 보내 강조하기 (fronting)",
      concept:
        "영어는 보통 주어 + 동사 + 목적어 순서지만, 강조하거나 대조하고 싶은 말을 문장 맨 앞으로 보낼 수 있습니다. 이를 fronting이라고 합니다. 목적어를 앞으로 보내면 대조가 강해지고('The money I don't care about. It's the time I miss.'), 형용사를 앞으로 보내 'Strange as it may seem'처럼 양보를 나타낼 수 있으며, here/there나 장소 부사로 시작하면 동사와 명사 주어의 순서가 바뀌기도 합니다('Here comes the bus.').",
      structure: {
        formulas: [
          "목적어 + 주어 + 동사 → The ending I hated. (대조)",
          "형용사 + as / though + 주어 + 동사, … → Tired as I was, …",
          "Here / There + 동사 + 명사 주어 → Here comes the bus.",
          "Here / There + 대명사 주어 + 동사 → Here it comes.",
          "장소 부사구 + 동사 + 명사 주어 → Into the room walked a tall man.",
        ],
        parts: [
          { label: "fronted object", ko: "대조되는 목적어를 앞으로, 어순은 그대로" },
          { label: "Adj + as", ko: "although와 같은 양보, 격식·문어" },
          { label: "Here comes …", ko: "명사 주어일 때만 도치" },
          { label: "장소 부사 + V + S", ko: "이야기체에서 장면 묘사" },
        ],
        wordOrder: "목적어를 앞으로 보낼 때는 주어와 동사의 순서를 바꾸지 않습니다: 'This I can't accept.'(○), 'This can't I accept.'(✗). Here/There와 장소 부사로 시작할 때는 주어가 명사일 때만 동사가 먼저 오고, 대명사면 원래 순서를 유지합니다: 'Here comes Jenny.' / 'Here she comes.' 'Never have I …' 같은 부정어 도치는 C1에서 따로 배웁니다.",
      },
      explanation: [
        {
          heading: "목적어·보어 fronting: 대조와 화제",
          body:
            "말하는 사람이 두 가지를 비교하거나, 이미 언급된 것을 화제로 다시 꺼낼 때 목적어를 문장 앞으로 보냅니다. 'I can handle the long hours. The stress I find difficult.'에서 the stress를 앞으로 보내 long hours와 대조합니다. 이때 어순은 '목적어 + 주어 + 동사'이고 주어와 동사는 도치되지 않습니다. 이 구조는 구어에서 감정을 실어 말할 때 자주 쓰이며, 앞으로 보낸 말에 강한 강세를 둡니다. 한국어의 '~는' 화제 표지와 비슷한 역할을 한다고 생각하면 이해하기 쉽습니다: '돈은 상관없어. 시간이 아까운 거지.' 다만 영어에서는 모든 문장에 쓰지 않고 대조가 분명할 때만 써야 자연스럽습니다.",
        },
        {
          heading: "Adj + as + 주어 + 동사: 양보",
          body:
            "'Strange as it may seem, …', 'Tired as I was, …'처럼 형용사를 앞에 두고 as(또는 though)를 쓰면 although와 같은 '비록 ~하지만'의 뜻이 됩니다. 'Tired as I was, I finished the essay.'는 'Although I was tired, I finished the essay.'와 같은 뜻이지만 더 격식 있고 형용사가 강조됩니다. 부사나 명사로도 가능하지만 B2에서는 형용사 패턴을 먼저 익히세요: 'Hard as she tried, she couldn't open the door.'(그녀가 아무리 애써도) 주의할 점은 as 앞에 a/an이나 so를 넣지 않는다는 것입니다: 'As tired as I was'는 미국 영어 구어에서 들리기도 하지만, 시험과 격식 있는 글에서는 'Tired as I was'가 표준입니다.",
        },
        {
          heading: "Here comes …와 장소 부사 도치",
          body:
            "Here나 There로 시작해 무언가가 다가오거나 떠나는 것을 생생하게 말할 때는 '동사 + 명사 주어' 순서가 됩니다: 'Here comes the bus!', 'There goes my money!' 주어가 대명사이면 도치하지 않습니다: 'Here it comes!', 'There she goes.' 이야기나 묘사문에서는 장소·방향 부사구를 앞으로 보내 장면을 극적으로 만들기도 합니다: 'Down came the rain.', 'Into the room walked a tall man in a black coat.' 이런 문장은 소설이나 동화에서 자주 보이며, 독자의 시선을 먼저 장소로 이끈 다음 새로운 인물이나 사물을 소개하는 효과가 있습니다. 일상 대화에서는 Here comes / There goes 형태를 가장 많이 씁니다.",
        },
      ],
      examples: [
        { en: "The money I don't mind. It's the time I miss.", ko: "돈은 괜찮아. 아까운 건 시간이야.", note: "목적어 대조" },
        { en: "This I can't accept.", ko: "이건 받아들일 수 없어.", note: "목적어 강조" },
        { en: "Strange as it may seem, I've never been abroad.", ko: "이상하게 보이겠지만 나는 외국에 가 본 적이 없다.", note: "Adj + as" },
        { en: "Tired as she was, she kept running.", ko: "그녀는 지쳤지만 계속 달렸다.", note: "양보" },
        { en: "Here comes the bus!", ko: "버스 온다!", note: "Here + V + 명사" },
        { en: "Here it comes.", ko: "온다.", note: "대명사는 도치 ✗" },
        { en: "Down came the rain, and everyone ran for cover.", ko: "비가 쏟아졌고 모두 비를 피해 달려갔다.", note: "장소 부사 도치" },
      ],
      mistakes: [
        { wrong: "This can't I accept.", right: "This I can't accept.", why: "목적어 fronting에서는 주어-동사 도치 ✗." },
        { wrong: "Here comes she.", right: "Here she comes.", why: "대명사 주어는 도치하지 않습니다." },
        { wrong: "Although tired as I was, I finished.", right: "Tired as I was, I finished.", why: "although와 as 구문을 겹쳐 쓰지 않습니다." },
        { wrong: "Here the taxi comes.", right: "Here comes the taxi.", why: "명사 주어는 동사 뒤로." },
      ],
      comparison: {
        title: "일반 어순 vs fronting",
        headers: ["일반 어순", "fronting"],
        rows: [
          { a: "I really hated the ending.", b: "The ending I really hated. (대조)" },
          { a: "Although I was tired, I …", b: "Tired as I was, I … (격식 양보)" },
          { a: "The bus is coming.", b: "Here comes the bus! (생생함)" },
          { a: "The rain came down.", b: "Down came the rain. (이야기체)" },
        ],
        summary: "강조·대조할 말을 앞으로. 목적어 fronting은 어순 유지, Here/장소 부사 + 명사 주어는 동사가 먼저.",
      },
    },
  ],
  pron: [
    {
      id: "emphatic-do-stress",
      level: "B2",
      title: "Emphatic stress: do, so, such and intensifiers",
      titleKo: "강조 강세: do·so·such·강조 부사",
      sounds: [
        { symbol: "/duː/ · /dʌz/ · /dɪd/", label: "강조 do는 약형 /də/가 아닌 강형으로" },
        { symbol: "/səʊ/ (영) · /soʊ/ (미)", label: "감탄의 so는 길게 늘임" },
        { symbol: "/sʌtʃ/", label: "such의 /ʌ/와 /tʃ/" },
        { symbol: "/ˈæbsəluːtli/", label: "absolutely 첫 음절 강세 (강조 시 끝 음절 /ˈluːt/도)" },
      ],
      mouth:
        "강조 do를 말할 때는 입술을 둥글게 내밀어 /uː/를 길게 냅니다. does는 /dʌz/로 입을 '어'와 '아' 중간으로 벌리고, did는 /dɪd/로 짧고 또렷하게 냅니다. 감탄의 so는 입술을 오므리며 /əʊ/를 길게 늘이고, such는 /ʌ/ 다음 혀를 윗잇몸 뒤에 대고 /tʃ/로 강하게 터뜨립니다.",
      voicing:
        "강조할 단어는 소리가 크고, 길고, 음높이가 높아집니다. 그 단어 앞에서 아주 짧게 멈추면 강조가 더 커집니다: 'It was … SO good.' 반대로 강조되지 않는 단어(was, it, the)는 약하고 빠르게 말해야 대비가 생깁니다.",
      koreanDifficulty:
        "한국어는 강조할 때 주로 '진짜, 완전' 같은 단어를 추가하지만, 영어는 같은 단어라도 강세와 음높이로 의미를 바꿉니다. 한국어 화자는 모든 단어를 비슷한 세기로 읽어 'I do like it'의 do가 들리지 않거나, 오히려 like에 강세를 두어 강조의 뜻이 사라지는 경우가 많습니다. 또 absolutely를 [앱솔루틀리]처럼 음절마다 똑같이 발음하는 경향이 있습니다.",
      stress:
        "강조 do는 문장에서 가장 강한 강세를 받습니다: 'I DID call you.' 감탄문에서는 so/such와 형용사 모두 강세를 받습니다: 'It was SO GOOD!', 'She's SUCH a NICE person.' 강조 부사는 첫 음절에 강세를 두거나, 감정을 더 넣을 때는 'abso-LUTE-ly'처럼 뒤쪽에 둘 수도 있습니다.",
      linking:
        "such_a → [서처], so_amazing → [소우어메이징], did_it → [디딧], does_it → [더짓], really_do → [리얼리두]처럼 이어서 말합니다.",
      intonation:
        "반박하는 강조 do는 높은 음에서 시작해 확실히 내려갑니다(I DID ↘ tell you). 감탄의 so/such는 높게 올라갔다가 형용사에서 크게 내려갑니다(It was SO ↗ GOOD ↘). Do + 명령문은 부드럽게 내려 친절함을 줍니다(Do come in ↘).",
      examples: [
        { word: "I do like it.", ipa: "/aɪ ˈduː ˈlaɪk ɪt/", ko: "정말 좋아해." },
        { word: "She does care.", ipa: "/ʃi ˈdʌz ˈkeə/", ko: "그녀는 정말 신경 써." },
        { word: "I did tell you.", ipa: "/aɪ ˈdɪd ˈtel ju/", ko: "분명히 말했잖아." },
        { word: "Do come in.", ipa: "/ˈduː kʌm ˈɪn/", ko: "어서 들어오세요." },
        { word: "It was so good!", ipa: "/ɪt wəz ˈsəʊ ˈɡʊd/", ko: "정말 좋았어!" },
        { word: "such a nice day", ipa: "/ˈsʌtʃ ə ˈnaɪs ˈdeɪ/", ko: "정말 좋은 날" },
        { word: "absolutely", ipa: "/ˈæbsəluːtli/", ko: "완전히, 정말로" },
        { word: "incredibly", ipa: "/ɪnˈkredəbli/", ko: "믿을 수 없을 만큼" },
        { word: "utterly", ipa: "/ˈʌtəli/", ko: "완전히" },
        { word: "furious", ipa: "/ˈfjʊəriəs/", ko: "몹시 화난" },
        { word: "hilarious", ipa: "/hɪˈleəriəs/", ko: "아주 웃긴" },
      ],
    },
  ],
  vocab: [
    {
      id: "absolutely", word: "absolutely", ko: "완전히, 정말로; (대답) 물론이지", ipa: "/ˈæbsəluːtli/", pos: "adverb", level: "B2",
      examples: [
        { en: "The food was absolutely delicious.", ko: "음식이 정말 맛있었다." },
        { en: "'Can I come too?' 'Absolutely!'", ko: "'나도 가도 돼?' '물론이지!'" },
      ],
      synonyms: ["completely", "totally", "utterly"], antonyms: ["partly", "slightly"], collocations: ["absolutely amazing", "absolutely right", "absolutely nothing", "absolutely not"],
      mistake: "극단 형용사(amazing, furious)와 쓰고, 일반 형용사(good, angry)와는 잘 쓰지 않습니다.",
      usage: "극단 형용사를 강조하거나 강한 동의를 나타낼 때.",
    },
    {
      id: "utterly", word: "utterly", ko: "완전히, 전적으로", ipa: "/ˈʌtəli/", pos: "adverb", level: "B2",
      examples: [
        { en: "The plan was utterly ridiculous.", ko: "그 계획은 완전히 터무니없었다." },
        { en: "After the trip, we were utterly exhausted.", ko: "여행 후 우리는 완전히 녹초가 됐다." },
      ],
      synonyms: ["completely", "totally"], antonyms: ["partially"], collocations: ["utterly ridiculous", "utterly exhausted", "utterly different", "utterly convinced"],
      mistake: "주로 부정적이거나 극단적인 말과 함께 씁니다. 형용사형은 utter (utter nonsense).",
      usage: "주로 부정적 상태를 '완전히'로 강조.",
    },
    {
      id: "incredibly", word: "incredibly", ko: "믿을 수 없을 만큼, 엄청나게", ipa: "/ɪnˈkredəbli/", pos: "adverb", level: "B2",
      examples: [
        { en: "She's incredibly talented.", ko: "그녀는 엄청나게 재능이 있다." },
        { en: "Incredibly, nobody was hurt in the crash.", ko: "믿기 어렵게도, 그 충돌 사고에서 아무도 다치지 않았다." },
      ],
      synonyms: ["extremely", "remarkably", "amazingly"], antonyms: ["slightly"], collocations: ["incredibly difficult", "incredibly lucky", "incredibly fast"],
      mistake: "일반 형용사와 극단 형용사 모두에 쓸 수 있습니다.",
      usage: "놀라울 정도로 강조할 때. 문장 앞에서는 '믿기 어렵게도'.",
    },
    {
      id: "highly", word: "highly", ko: "매우, 높이", ipa: "/ˈhaɪli/", pos: "adverb", level: "B2",
      examples: [
        { en: "The hotel was highly recommended by our friends.", ko: "그 호텔은 친구들이 강력히 추천했다." },
        { en: "It's highly unlikely that it will snow tomorrow.", ko: "내일 눈이 올 가능성은 매우 낮다." },
      ],
      synonyms: ["very", "extremely"], antonyms: ["slightly"], collocations: ["highly recommended", "highly unlikely", "highly successful", "highly qualified", "think highly of"],
      mistake: "high(높게, 물리적 높이)와 구별: jump high / highly recommended.",
      usage: "평가·가능성·능력을 나타내는 형용사와 연어로 사용.",
    },
    {
      id: "deeply", word: "deeply", ko: "깊이, 매우", ipa: "/ˈdiːpli/", pos: "adverb", level: "B2",
      examples: [
        { en: "I was deeply moved by the film.", ko: "나는 그 영화에 깊이 감동받았다." },
        { en: "We are deeply concerned about the situation.", ko: "우리는 그 상황을 매우 우려하고 있다." },
      ],
      synonyms: ["profoundly", "greatly"], antonyms: ["slightly", "superficially"], collocations: ["deeply moved", "deeply grateful", "deeply concerned", "deeply regret"],
      mistake: "물리적 깊이는 deep (dig deep), 감정은 deeply.",
      usage: "감정·신념을 강조할 때.",
    },
    {
      id: "bitterly", word: "bitterly", ko: "몹시, 쓰라리게", ipa: "/ˈbɪtəli/", pos: "adverb", level: "B2",
      examples: [
        { en: "She was bitterly disappointed not to get the job.", ko: "그녀는 그 일자리를 얻지 못해 몹시 실망했다." },
        { en: "It was bitterly cold on the mountain.", ko: "산 위는 살을 에는 듯이 추웠다." },
      ],
      synonyms: ["intensely", "deeply"], antonyms: ["mildly"], collocations: ["bitterly disappointed", "bitterly cold", "bitterly complain", "bitterly regret"],
      mistake: "아무 형용사와 쓰지 않고 disappointed, cold 등 특정 연어로 씁니다.",
      usage: "실망·추위·후회 등 부정적인 감정을 강하게.",
    },
    {
      id: "furious", word: "furious", ko: "몹시 화난, 격노한", ipa: "/ˈfjʊəriəs/", pos: "adjective", level: "B2",
      examples: [
        { en: "My dad was furious when he saw the damage.", ko: "아빠는 손상을 보고 몹시 화가 나셨다." },
        { en: "She's furious with me for forgetting her birthday.", ko: "그녀는 내가 생일을 잊어서 나한테 몹시 화가 나 있다." },
      ],
      synonyms: ["livid", "very angry"], antonyms: ["calm", "pleased"], collocations: ["absolutely furious", "furious with sb", "furious about sth"],
      mistake: "very furious ✗ → absolutely furious.",
      usage: "very angry의 극단 형용사.",
    },
    {
      id: "terrified", word: "terrified", ko: "몹시 무서워하는", ipa: "/ˈterɪfaɪd/", pos: "adjective", level: "B2",
      examples: [
        { en: "I'm terrified of flying.", ko: "나는 비행기 타는 게 너무 무섭다." },
        { en: "The children were terrified by the thunder.", ko: "아이들은 천둥에 겁에 질렸다." },
      ],
      synonyms: ["petrified", "very scared"], antonyms: ["calm", "fearless"], collocations: ["terrified of", "absolutely terrified", "terrified that"],
      mistake: "사람의 감정은 terrified, 원인은 terrifying.",
      usage: "very scared의 극단 형용사.",
    },
    {
      id: "astonished", word: "astonished", ko: "깜짝 놀란", ipa: "/əˈstɒnɪʃt/", pos: "adjective", level: "B2",
      examples: [
        { en: "We were astonished at how cheap the flights were.", ko: "우리는 항공권이 그렇게 싸서 깜짝 놀랐다." },
        { en: "She looked astonished when she heard the news.", ko: "그녀는 그 소식을 듣고 깜짝 놀란 표정이었다." },
      ],
      synonyms: ["amazed", "astounded", "very surprised"], antonyms: ["unsurprised"], collocations: ["astonished at / by", "astonished to hear", "an astonishing result"],
      mistake: "-ed(감정) / -ing(원인) 구별: an astonishing story.",
      usage: "very surprised의 극단 형용사.",
    },
    {
      id: "filthy", word: "filthy", ko: "아주 더러운", ipa: "/ˈfɪlθi/", pos: "adjective", level: "B2",
      examples: [
        { en: "The kitchen was filthy after the party.", ko: "파티가 끝난 후 부엌은 엉망으로 더러웠다." },
        { en: "Take off your filthy boots before you come in.", ko: "들어오기 전에 그 더러운 부츠 좀 벗어." },
      ],
      synonyms: ["very dirty", "grimy"], antonyms: ["spotless", "clean"], collocations: ["absolutely filthy", "filthy hands", "filthy rich (구어: 엄청 부자인)"],
      mistake: "th /θ/ 발음 [필씨].",
      usage: "very dirty의 극단 형용사.",
    },
    {
      id: "starving", word: "starving", ko: "배고파 죽을 것 같은", ipa: "/ˈstɑːvɪŋ/", pos: "adjective", level: "B2",
      examples: [
        { en: "I'm starving! When's dinner?", ko: "배고파 죽겠어! 저녁 언제야?" },
        { en: "We were starving after the long hike.", ko: "긴 산행 후 우리는 몹시 배가 고팠다." },
      ],
      synonyms: ["famished", "very hungry"], antonyms: ["full"], collocations: ["absolutely starving", "starving hungry (영 구어)"],
      mistake: "일상 대화에서는 과장 표현입니다. 실제 굶주림은 starving people, starvation.",
      usage: "very hungry의 극단 형용사(구어).", register: "구어",
    },
    {
      id: "hilarious", word: "hilarious", ko: "아주 웃긴", ipa: "/hɪˈleəriəs/", pos: "adjective", level: "B2",
      examples: [
        { en: "The film was absolutely hilarious.", ko: "그 영화는 정말 웃겼다." },
        { en: "He told a hilarious story about his first job.", ko: "그는 첫 직장에 관한 아주 웃긴 이야기를 했다." },
      ],
      synonyms: ["very funny", "hysterical"], antonyms: ["serious", "unfunny"], collocations: ["absolutely hilarious", "find sth hilarious"],
      mistake: "very hilarious ✗. 강세 hi-LAR-i-ous.",
      usage: "very funny의 극단 형용사.",
    },
  ],
};
