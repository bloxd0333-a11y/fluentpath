import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u7";

const CLUB =
  "Meet our club members!\nDaniel (34): \"I love cooking Thai food, and I'm interested in photography. I don't like running, but I go swimming twice a week.\"\nHyejin (19): \"My hobby is playing the guitar. I practise every evening. I also enjoy watching horror movies with my friends.\"\nMr. Oh (67): \"I'm retired, so I have a lot of free time. I usually go hiking on Mondays. I hate crowded places, so I never hike on weekends.\"";

export const a1Unit7: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Hobbies", titleKo: "취미 어휘",
    objective: "취미와 여가를 말하는 단어를 익히고, play/go/do 중 알맞은 동사와 interested in 같은 짝을 함께 외웁니다.",
    vocabIds: ["hobby", "enjoy", "free-time", "sport", "hate", "interested"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:sport"], prompt: "Which is correct?",
        options: [
          { text: "I go soccer on Saturdays.", why: "공을 쓰는 경기는 play: play soccer." },
          { text: "I play swimming on Saturdays.", why: "-ing 활동은 go: go swimming." },
          { text: "I do yoga on Saturdays.", why: "정답. 요가·태권도·운동(exercise)은 do." },
        ],
        answer: 2,
        feedback: fb("공을 쓰는 경기 = play, -ing 활동 = go, 요가·무술 = do.", "play soccer / go swimming / do yoga", "동사를 활동과 묶어 한 덩어리로 외우세요.", "We play badminton and go hiking.", "우리는 배드민턴을 치고 등산을 간다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:interested"], sentence: "I'm interested ___ Korean history.",
        answers: ["in"], traps: { about: "interested 뒤에는 in을 씁니다.", on: "interested on은 쓰지 않습니다." },
        feedback: fb("'~에 관심 있다'는 be interested in입니다.", "be interested in + 명사/-ing", "interested in 뒤 동사는 -ing: interested in learning.", "Are you interested in joining our club?", "우리 동아리 가입에 관심 있어요?"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:interested"], sentence: "I'm very interesting in art.",
        answers: ["I'm very interested in art", "I am very interested in art"],
        feedback: fb("관심을 느끼는 사람은 interested, 관심을 끄는 대상은 interesting입니다.", "I'm interested. / It's interesting.", "'I'm interesting'은 '나는 흥미로운 사람이다'라는 뜻이 됩니다.", "This book is interesting.", "이 책은 흥미롭다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:free-time"], sentence: "What do you do ___ your free time?",
        answers: ["in"], traps: { on: "free time 앞에는 in을 씁니다.", at: "at your free time은 쓰지 않습니다." },
        feedback: fb("in my/your free time이 고정된 짝입니다.", "in your free time", "spare time도 같은 전치사: in my spare time.", "I read in my free time.", "나는 여가 시간에 책을 읽는다."),
      },
      {
        id: `${U}-l1-e5`, type: "correct", tags: ["vocab:enjoy"], sentence: "I enjoy to travel.",
        answers: ["I enjoy traveling", "I enjoy travelling"],
        feedback: fb("enjoy 뒤에는 -ing만 씁니다.", "enjoy + -ing", "enjoy, finish, mind는 -ing만 받는 동사입니다.", "She enjoys taking photos.", "그녀는 사진 찍는 걸 즐긴다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:hobby"], ko: "내 취미는 오래된 우표를 모으는 거야.",
        words: ["My", "hobby", "is", "collecting", "old", "stamps"], answers: ["My hobby is collecting old stamps"],
        feedback: fb("My hobby is 뒤에는 명사나 -ing가 옵니다.", "My hobby is + -ing", "My hobby is collect ✗ — 동사원형을 바로 쓰지 않습니다.", "My hobby is baking bread.", "내 취미는 빵 굽기다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:hate"], source: "나는 일찍 일어나는 걸 정말 싫어해.",
        answers: ["I hate getting up early", "I really hate getting up early", "I hate waking up early", "I really hate waking up early"],
        feedback: fb("hate + -ing. 'get up early' 전체가 -ing 덩어리가 됩니다.", "hate + getting up early", "부드럽게 말하려면 I don't really like getting up early.", "I hate doing homework.", "숙제하는 게 정말 싫어."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "like / love / hate + -ing", titleKo: "좋아함·싫어함 + -ing",
    objective: "love > like > don't mind > don't like > hate 순서로 취향의 강도를 표현하고, 뒤에 동사-ing를 정확히 붙입니다.",
    grammarTopicId: "like-ing",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "correct", tags: ["grammar:like-ing"], sentence: "I like swim in the sea.",
        answers: ["I like swimming in the sea", "I like to swim in the sea"],
        feedback: fb("like 뒤 동사는 -ing 또는 to + 원형입니다. 동사원형을 바로 쓰지 않습니다.", "like + -ing / to 동사", "swim → swimming (m 겹침).", "I like walking in the rain.", "나는 빗속을 걷는 걸 좋아한다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:like-ing", "grammar:3rd-person-s"], sentence: "My brother ___ (love) playing video games.",
        answers: ["loves"], traps: { love: "My brother는 3인칭 단수라 -s가 필요합니다.", loving: "문장에 동사가 필요합니다." },
        feedback: fb("like/love도 일반동사라 3인칭 단수에는 -s를 붙입니다.", "He loves + -ing", "-s를 love에 붙이고, 뒤의 playing은 그대로입니다.", "She hates cleaning.", "그녀는 청소를 정말 싫어한다."),
      },
      {
        id: `${U}-l2-e3`, type: "mcq", tags: ["grammar:like-ing"], prompt: "Put them in order from MOST positive to MOST negative.",
        options: [
          { text: "love → like → don't mind → don't like → hate", why: "정답." },
          { text: "like → love → don't like → don't mind → hate", why: "love가 like보다 강하고, don't mind(괜찮다)는 don't like보다 긍정적입니다." },
          { text: "love → don't mind → like → hate → don't like", why: "don't mind는 like보다 약한 긍정입니다." },
        ],
        answer: 0,
        feedback: fb("don't mind는 '싫지 않다, 괜찮다'라는 중간 정도의 표현입니다.", "love > like > don't mind > don't like > hate", "상황에 맞는 강도를 골라 쓰면 훨씬 자연스럽습니다.", "I don't mind waiting.", "기다리는 건 괜찮아."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:like-ing", "grammar:do-does"], instruction: "부정문으로 바꾸세요.",
        source: "She likes dancing.", answers: ["She doesn't like dancing", "She does not like dancing"],
        feedback: fb("부정은 doesn't + like(원형). -ing 부분은 그대로 둡니다.", "doesn't like + -ing", "doesn't likes ✗ — -s는 does가 가져갑니다.", "He doesn't like flying.", "그는 비행기 타는 걸 싫어한다."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:like-ing"], prompt: "At a café: \"___\"",
        options: [
          { text: "I like a hot chocolate, please.", why: "I like는 평소 취향이라 주문 표현이 아닙니다." },
          { text: "I'd like a hot chocolate, please.", why: "정답. I'd like = 정중하게 원하는 것(주문)." },
          { text: "I liking a hot chocolate, please.", why: "문법적으로 틀린 문장입니다." },
        ],
        answer: 1,
        feedback: fb("I'd like(= I would like)는 지금 원하는 것을 정중하게 말할 때, I like는 평소 취향을 말할 때 씁니다.", "I'd like … (주문) / I like … (취향)", "'d 소리가 작아서 들을 때도 주의해야 합니다.", "I'd like to sit by the window.", "창가에 앉고 싶어요."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:like-ing"], ko: "쉬는 시간에 뭐 하는 걸 좋아해?",
        words: ["What", "do", "you", "like", "doing", "in", "your", "free", "time"], answers: ["What do you like doing in your free time"],
        feedback: fb("취미를 묻는 대표 질문입니다. like doing = '하는 것을 좋아하다'.", "What do you like doing …?", "What do you like to do…?도 같은 뜻입니다.", "What does she like doing on weekends?", "그녀는 주말에 뭐 하는 걸 좋아해?"),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:like-ing"], source: "설거지하는 건 괜찮지만, 다림질하는 건 싫어.",
        answers: ["I don't mind doing the dishes, but I hate ironing", "I don't mind washing the dishes, but I hate ironing", "I don't mind doing the dishes, but I don't like ironing", "I don't mind washing the dishes, but I don't like ironing"],
        feedback: fb("don't mind + -ing(괜찮다), hate/don't like + -ing(싫다).", "don't mind -ing / hate -ing", "집안일을 말할 때 자주 쓰는 대조 문장입니다.", "I don't mind cooking, but I hate cleaning up.", "요리는 괜찮은데 치우는 건 싫어."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: word stress in two-syllable words", titleKo: "발음: 2음절 단어 강세",
    objective: "MU-sic처럼 앞에, gui-TAR처럼 뒤에 오는 강세를 구별하고, 외래어로 익숙한 단어를 영어 강세로 발음합니다.",
    pronunciationId: "word-stress-2",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:word-stress"], prompt: "Where is the stress in 'guitar'?",
        options: [
          { text: "GUI-tar", why: "한국어 '기타'처럼 앞을 세게 말하는 실수입니다." },
          { text: "gui-TAR", why: "정답. 뒤 음절에 강세, 앞 음절은 약한 [거]에 가깝습니다." },
        ],
        answer: 1,
        feedback: fb("guitar는 두 번째 음절에 강세가 옵니다: /ɡɪˈtɑːr/.", "gui-TAR", "외래어로 익숙한 단어일수록 영어 강세를 따로 확인하세요.", "She plays the guitar.", "그녀는 기타를 친다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:word-stress"], prompt: "Which word has stress on the FIRST syllable?",
        options: [
          { text: "hotel", why: "ho-TEL, 뒤 음절입니다." },
          { text: "enjoy", why: "en-JOY, 뒤 음절입니다." },
          { text: "concert", why: "정답. CON-cert." },
        ],
        answer: 2,
        feedback: fb("2음절 명사는 대부분 앞 음절(CON-cert, MU-sic), 동사는 뒤 음절(en-JOY)에 강세가 옵니다. hotel은 예외입니다.", "명사: Oo / 동사: oO", "규칙에 예외가 있으니 자주 쓰는 단어는 하나씩 확인하세요.", "We went to a CON-cert.", "우리는 콘서트에 갔다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:word-stress", "listening"],
        audio: "I really enjoy music.", options: ["en-JOY, MU-sic", "EN-joy, mu-SIC"], answers: ["en-JOY, MU-sic"],
        feedback: fb("enjoy는 뒤, music은 앞 음절에 강세가 있습니다. 강세 음절이 더 길고 높게 들립니다.", "en-JOY · MU-sic", "강세 음절에서 손뼉을 치며 따라 해 보세요.", "I en-JOY MO-vies.", "나는 영화를 즐긴다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:word-stress", "listening"],
        audio: "We stayed at a small hotel.", options: ["HO-tel", "ho-TEL"], answers: ["ho-TEL"],
        feedback: fb("hotel은 뒤 음절 TEL이 길고 높게 들립니다. 한국어 '호텔'과 강세 위치가 다릅니다.", "ho-TEL /hoʊˈtel/", "첫 음절 ho는 [호우]로 짧고 가볍게.", "The ho-TEL is near the beach.", "호텔은 해변 근처에 있다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:word-stress", "speaking"],
        target: "I enjoy playing the guitar.",
        feedback: fb("en-JOY, PLAY-ing, gui-TAR: 강세 음절만 길고 높게, 나머지는 짧고 약하게.", "en-JOY · PLAY-ing · gui-TAR", "the는 [더]로 아주 약하게 붙입니다.", "I love dancing.", "나는 춤추는 걸 아주 좋아해."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:word-stress", "speaking"],
        target: "My favourite hobby is watching movies.",
        feedback: fb("FA-vourite, HOB-by, WATCH-ing, MO-vies 모두 앞 음절 강세입니다.", "Oo 패턴 반복", "강세 음절을 연결하면 영어 특유의 리듬이 생깁니다.", "My sister loves camping.", "우리 언니는 캠핑을 정말 좋아한다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Talk about hobbies", titleKo: "말하기: 나의 취미",
    objective: "자신의 취미와 취향을 like/love/enjoy + -ing로 말하고, 빈도와 이유를 덧붙여 대화를 이어 갑니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:like-ing"],
        target: "In my free time, I love reading and baking.",
        feedback: fb("In my free time으로 시작하면 취미 이야기를 자연스럽게 열 수 있습니다.", "In my free time, I love + -ing", "and로 두 가지를 나열할 때 둘 다 -ing로 맞추세요.", "In my free time, I enjoy drawing.", "여가 시간에 그림 그리는 걸 즐겨요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:like-ing"],
        target: "What do you like doing in your free time?", promptKo: "좋아하는 활동 두 가지를 like/love/enjoy + -ing로 말하세요.",
        requirements: [
          { pattern: "\\b(like|love|enjoy|likes|loves|enjoys)\\s+\\w+ing\\b", label: "like/love/enjoy + -ing" },
        ],
        feedback: fb("취향 동사 + -ing가 핵심입니다. 빈도(often, on weekends)를 덧붙이면 더 좋습니다.", "I love …ing and …ing.", "I like swim ✗ — -ing를 꼭 붙이세요.", "I like hiking and I often go camping.", "등산을 좋아하고 캠핑도 자주 가요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:like-ing"],
        target: "Is there anything you don't like doing?", promptKo: "싫어하는 일을 don't like / hate + -ing로 말하고 이유를 because로 덧붙이세요.",
        requirements: [
          { pattern: "\\b(don't like|do not like|hate|don't really like)\\s+\\w+ing\\b", label: "don't like / hate + -ing" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("싫어하는 것을 말할 때는 이유를 함께 말하면 덜 퉁명스럽게 들립니다.", "I don't like …ing because …", "hate보다 don't really like가 부드럽습니다.", "I don't really like shopping because it's tiring.", "쇼핑은 피곤해서 별로 안 좋아해."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:interested"],
        target: "What are you interested in?", promptKo: "관심 있는 것을 I'm interested in + 명사/-ing로 말하세요.",
        requirements: [
          { pattern: "\\b(i'm|i am) (really |very )?interested in\\b", label: "I'm interested in …" },
        ],
        feedback: fb("be interested in + 명사 또는 -ing.", "I'm interested in …", "interesting이 아니라 interested를 써야 합니다.", "I'm interested in learning Japanese.", "일본어 배우는 데 관심 있어요."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:frequency-adverbs"],
        target: "How often do you do your hobby?", promptKo: "취미를 얼마나 자주 하는지 빈도 표현으로 말하세요. 예: I go swimming twice a week.",
        requirements: [
          { pattern: "\\b(always|usually|often|sometimes|every|once|twice|three times|on (mondays|tuesdays|wednesdays|thursdays|fridays|saturdays|sundays|weekends))\\b", label: "빈도 표현" },
        ],
        feedback: fb("빈도는 빈도부사(often) 또는 횟수 표현(twice a week)으로 말합니다.", "once / twice / three times + a week", "횟수 표현은 문장 끝에 둡니다.", "I play tennis once a week.", "일주일에 한 번 테니스를 친다."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:like-ing"],
        audio: "I don't mind running, but I really love swimming.", options: ["The speaker hates running.", "The speaker loves swimming most.", "The speaker loves running."], answers: ["The speaker loves swimming most."],
        feedback: fb("don't mind(괜찮다)와 really love(정말 좋아하다)의 강도 차이를 들어야 합니다.", "don't mind < really love", "but 뒤가 화자가 더 강조하는 내용입니다.", "I don't mind tea, but I prefer coffee.", "차도 괜찮지만 커피가 더 좋아."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Music and films", titleKo: "음악과 영화",
    objective: "음악·영화·공연 관련 단어를 익히고, favourite과 what kind of로 취향을 묻고 답합니다.",
    vocabIds: ["music", "song", "movie", "concert", "actor", "favourite"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "correct", tags: ["vocab:favourite"], sentence: "This is my most favourite song.",
        answers: ["This is my favourite song", "This is my favorite song"],
        feedback: fb("favourite에는 이미 '가장'이라는 뜻이 들어 있어 most를 쓰지 않습니다.", "my favourite + 명사", "미국 철자는 favorite입니다.", "Blue is my favourite colour.", "파란색이 내가 제일 좋아하는 색이야."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:music"], prompt: "Which is correct?",
        options: [
          { text: "I listen to many musics.", why: "music은 셀 수 없는 명사입니다." },
          { text: "I listen to a lot of music.", why: "정답." },
          { text: "I listen a lot of music.", why: "listen 뒤 to가 빠졌습니다." },
        ],
        answer: 1,
        feedback: fb("music은 셀 수 없어 a lot of music. 곡 하나는 a song.", "a lot of music / many songs", "listen to를 잊지 마세요.", "I downloaded ten songs.", "노래 열 곡을 내려받았다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:movie"], sentence: "What kind of ___ do you like? — Action and comedy.",
        answers: ["movies", "films", "movie", "film"], traps: { music: "Action and comedy는 영화 장르입니다." },
        feedback: fb("What kind of + 명사? = 어떤 종류의 ~?", "What kind of movies …?", "음악 장르: pop, rock, jazz, K-pop / 영화 장르: action, comedy, horror.", "What kind of books do you read?", "어떤 책 읽어?"),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:actor"], prompt: "Choose the correct article: \"He's ___ actor.\"",
        options: [
          { text: "a", why: "actor는 모음 소리로 시작하므로 an입니다." },
          { text: "an", why: "정답." },
          { text: "the", why: "처음 소개하는 직업에는 a/an을 씁니다." },
        ],
        answer: 1,
        feedback: fb("모음 소리로 시작하는 직업 앞에는 an: an actor, an artist, an engineer.", "an + 모음 소리", "직업 앞 관사는 생략하지 마세요.", "She's an artist.", "그녀는 예술가다."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:song"], sentence: "Can you ___ a song for us?",
        answers: ["sing"], traps: { call: "노래를 '부르다'는 sing입니다.", play: "play는 노래를 '틀다, 연주하다'입니다." },
        feedback: fb("노래를 부르다 = sing a song.", "sing a song", "play a song은 음악을 틀거나 악기로 연주하는 것입니다.", "Let's sing together.", "같이 노래하자."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:concert"], ko: "우리 토요일에 콘서트 보러 가.",
        words: ["We're", "going", "to", "a", "concert", "on", "Saturday"], answers: ["We're going to a concert on Saturday"],
        feedback: fb("정해진 가까운 계획은 현재진행형으로 말할 수 있습니다. 요일 앞 전치사는 on.", "go to a concert", "콘서트 '에서'는 at a concert.", "We're going to the movies tonight.", "우리 오늘 밤 영화 보러 가."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:favourite", "vocab:actor"], source: "제일 좋아하는 배우가 누구예요?",
        answers: ["Who is your favourite actor?", "Who's your favourite actor?", "Who is your favorite actor?", "Who's your favorite actor?"],
        feedback: fb("사람을 물으니 Who, '제일 좋아하는'은 favourite.", "Who's your favourite …?", "사물은 What's your favourite …?", "What's your favourite movie?", "제일 좋아하는 영화가 뭐예요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Frequency adverbs", titleKo: "빈도부사 자리",
    objective: "always·usually·often·sometimes·rarely·never를 일반동사 앞, be동사 뒤에 정확히 두고, 횟수 표현(twice a week)과 함께 씁니다.",
    grammarTopicId: "present-simple",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "order", tags: ["grammar:frequency-adverbs"], ko: "나는 주말에 자주 영화를 본다.",
        words: ["I", "often", "watch", "movies", "on", "weekends"], answers: ["I often watch movies on weekends"],
        feedback: fb("빈도부사는 일반동사 앞에 옵니다.", "주어 + often + 동사", "시간 표현(on weekends)은 문장 끝.", "We often eat out on Fridays.", "우리는 금요일에 자주 외식한다."),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:frequency-adverbs"], sentence: "She usually is busy on Mondays.",
        answers: ["She is usually busy on Mondays", "She's usually busy on Mondays"],
        feedback: fb("be동사 문장에서는 빈도부사가 be 뒤에 옵니다.", "be + 빈도부사", "'BE 뒤, 동사 앞'.", "I'm always tired after work.", "나는 퇴근 후 항상 피곤하다."),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:frequency-adverbs"], prompt: "\"How often do you go swimming?\" — \"___\"",
        options: [
          { text: "Twice a week.", why: "정답. 횟수 + a week로 빈도를 답합니다." },
          { text: "For two hours.", why: "기간(How long)에 대한 대답입니다." },
          { text: "At the sports center.", why: "장소(Where)에 대한 대답입니다." },
        ],
        answer: 0,
        feedback: fb("How often에는 빈도부사나 'once/twice/three times + a week/month'로 답합니다.", "once / twice / three times a week", "'두 번'은 two times보다 twice가 자연스럽습니다.", "I visit my parents once a month.", "한 달에 한 번 부모님을 찾아뵌다."),
      },
      {
        id: `${U}-l6-e4`, type: "fill", tags: ["grammar:frequency-adverbs"], sentence: "I ___ eat fast food. It's not healthy. (거의 안 먹는다)",
        answers: ["rarely", "seldom", "hardly ever"], traps: { never: "never는 '전혀 안 먹는다(0%)'입니다. '거의 안'은 rarely.", sometimes: "sometimes는 '가끔 먹는다'라는 뜻입니다." },
        feedback: fb("rarely, seldom, hardly ever = 거의 ~하지 않는다(약 10%).", "rarely ≈ 10%", "이미 부정의 뜻이라 don't와 함께 쓰지 않습니다.", "He rarely calls me.", "그는 나에게 거의 전화하지 않는다."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:frequency-adverbs"], sentence: "I go never to the gym.",
        answers: ["I never go to the gym"],
        feedback: fb("never도 다른 빈도부사처럼 일반동사 앞에 둡니다.", "never + 동사", "I don't never go ✗ — never만으로 부정입니다.", "She never drinks coffee at night.", "그녀는 밤에 절대 커피를 마시지 않는다."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:frequency-adverbs"], instruction: "빈도부사 usually를 알맞은 자리에 넣어 다시 쓰세요.",
        source: "My dad cooks on Sundays.", answers: ["My dad usually cooks on Sundays"],
        feedback: fb("일반동사(cooks) 앞에 usually를 넣습니다. 3인칭 -s는 동사에 그대로.", "주어 + usually + 동사-s", "빈도부사가 들어가도 동사 형태는 바뀌지 않습니다.", "My mom usually drives to work.", "엄마는 보통 차로 출근하신다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:frequency-adverbs", "grammar:like-ing"], source: "그는 항상 샤워하면서 노래를 불러.",
        answers: ["He always sings in the shower", "He always sings while he showers", "He always sings while taking a shower", "He always sings when he takes a shower"],
        feedback: fb("always는 일반동사 sings 앞. '샤워하면서'는 in the shower가 가장 자연스럽습니다.", "He always sings in the shower.", "3인칭 단수 -s(sings)를 잊지 마세요.", "She always reads before bed.", "그녀는 항상 자기 전에 책을 읽는다."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: club members", titleKo: "읽기: 동아리 회원 소개",
    objective: "세 사람의 자기소개를 읽고 각자의 취미·빈도·좋아하지 않는 것을 정확히 연결합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:like-ing"], passage: CLUB, question: "What does Daniel NOT like?",
        options: [
          { text: "Cooking", why: "Daniel은 태국 요리하는 걸 정말 좋아합니다(love cooking)." },
          { text: "Running", why: "정답: 'I don't like running.'" },
          { text: "Swimming", why: "일주일에 두 번 수영하러 갑니다." },
        ],
        answer: 1,
        feedback: fb("don't like + -ing가 싫어하는 것을 알려 줍니다.", "I don't like running.", "NOT 질문에서는 부정어 문장을 먼저 찾으세요.", "I don't like cooking, but I love eating.", "요리는 싫지만 먹는 건 좋아."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:frequency-adverbs"], passage: CLUB, question: "How often does Hyejin practise the guitar?",
        options: [
          { text: "Twice a week", why: "twice a week는 Daniel의 수영 횟수입니다." },
          { text: "Every evening", why: "정답: 'I practise every evening.'" },
          { text: "On Mondays", why: "월요일은 Mr. Oh의 등산 요일입니다." },
        ],
        answer: 1,
        feedback: fb("every evening = 매일 저녁. 사람마다 빈도 정보가 다르니 이름과 짝지어 읽으세요.", "every evening", "practise(영국) / practice(미국) 철자 차이도 있습니다.", "I practise the piano every day.", "나는 매일 피아노를 연습한다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: CLUB, question: "Why doesn't Mr. Oh hike on weekends?",
        options: [
          { text: "Because he works on weekends.", why: "그는 은퇴했습니다(retired)." },
          { text: "Because he hates crowded places.", why: "정답: 'I hate crowded places, so I never hike on weekends.'" },
          { text: "Because he goes swimming.", why: "수영은 Daniel의 이야기입니다." },
        ],
        answer: 1,
        feedback: fb("원인(hate crowded places) + so + 결과(never hike on weekends).", "A, so B", "so 앞이 이유입니다.", "It was raining, so we stayed home.", "비가 와서 집에 있었다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:interested"], passage: CLUB, question: "Who is interested in photography?",
        options: [
          { text: "Daniel", why: "정답: 'I'm interested in photography.'" },
          { text: "Hyejin", why: "Hyejin의 관심사는 기타와 공포 영화입니다." },
          { text: "Mr. Oh", why: "Mr. Oh는 등산을 합니다." },
        ],
        answer: 0,
        feedback: fb("be interested in + 명사 = ~에 관심이 있다.", "interested in photography", "photography(사진 촬영)와 photo(사진 한 장)를 구별하세요.", "I'm interested in design.", "디자인에 관심이 있어요."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading"], source: "I'm retired, so I have a lot of free time.",
        answers: ["나는 은퇴해서 여가 시간이 많다", "저는 은퇴해서 시간이 많아요", "나는 은퇴했기 때문에 자유 시간이 많다", "은퇴해서 여가 시간이 많아요"],
        feedback: fb("retired = 은퇴한. so가 결과를 이어 줍니다.", "retired, so …", "'~해서 ~하다'로 자연스럽게 번역하세요.", "I'm on holiday, so I have time.", "휴가 중이라 시간이 있어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: weekend fun", titleKo: "듣기: 주말에 하는 일",
    objective: "주말 취미에 관한 짧은 대화를 듣고 누가 무엇을 얼마나 자주 하는지, 좋아하는지 싫어하는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:like-ing"],
        audio: "What do you like doing on weekends?", answers: ["What do you like doing on weekends?", "What do you like doing on weekends"],
        feedback: fb("What do you는 [와루유]처럼 빠르게 이어집니다.", "What do you like doing …?", "on weekends(미국) = at weekends(영국).", "What do you like doing after work?", "퇴근 후에 뭐 하는 걸 좋아해?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:like-ing"],
        audio: "I love going to the market and trying new food.", options: ["The speaker likes cooking at home.", "The speaker loves visiting markets and tasting new food.", "The speaker works at a market."], answers: ["The speaker loves visiting markets and tasting new food."],
        feedback: fb("love going … and trying … : love 뒤 두 동사 모두 -ing.", "love + -ing and -ing", "try new food = 새로운 음식을 먹어 보다.", "I love walking and taking photos.", "걷고 사진 찍는 걸 좋아한다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:frequency-adverbs"],
        audio: "I go climbing about three times a month.", options: ["3 times a week", "3 times a month", "Every day"], answers: ["3 times a month"],
        feedback: fb("three times a month = 한 달에 세 번. week와 month를 구별해 들으세요.", "… times a month", "about은 '대략'입니다.", "I go to the cinema twice a month.", "한 달에 두 번 영화관에 간다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:like-ing"],
        audio: "She doesn't like watching sports.", answers: ["She doesn't like watching sports", "She does not like watching sports"],
        feedback: fb("doesn't like는 [더즌라익]처럼 t가 거의 들리지 않습니다.", "doesn't like + -ing", "부정을 놓치면 뜻이 반대가 됩니다.", "He doesn't like dancing.", "그는 춤추는 걸 싫어한다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "Do you want to come hiking with us on Sunday? Sure, I'd love to!", options: ["The second speaker says no.", "The second speaker accepts the invitation.", "They are hiking now."], answers: ["The second speaker accepts the invitation."],
        feedback: fb("I'd love to! = 정말 좋아(초대 수락). 'I love to'와 달리 지금의 바람을 말합니다.", "I'd love to! = 수락", "거절은 'I'd love to, but I can't.'", "Would you like to join us? — I'd love to.", "같이 갈래? — 좋지."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "type", tags: ["listening", "vocab:hobby"],
        audio: "My new hobby is learning the drums.", answers: ["My new hobby is learning the drums"],
        feedback: fb("My hobby is + -ing. 악기 앞에는 the를 씁니다: the drums, the piano.", "learn / play the + 악기", "drums는 복수로 씁니다.", "My hobby is playing the violin.", "내 취미는 바이올린 연주다."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: a message to a pen pal", titleKo: "쓰기: 펜팔에게",
    objective: "처음 연락하는 펜팔에게 자기소개와 취미·취향을 담은 짧은 메시지를 쓰고, 질문으로 마무리합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:like-ing"], sentence: "I enjoy to listen K-pop.",
        answers: ["I enjoy listening to K-pop"],
        feedback: fb("실수가 두 개: enjoy 뒤는 -ing, listen 뒤에는 to.", "enjoy listening to …", "고칠 때 동사 형태와 전치사를 각각 점검하세요.", "I enjoy listening to podcasts.", "팟캐스트 듣는 걸 즐긴다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:like-ing"], ko: "너는 쉬는 시간에 뭐 하는 걸 좋아하니?",
        words: ["What", "do", "you", "enjoy", "doing", "in", "your", "free", "time"], answers: ["What do you enjoy doing in your free time"],
        feedback: fb("메시지 끝에 상대에게 질문을 하면 답장을 받기 쉽습니다.", "What do you enjoy doing …?", "like 대신 enjoy를 쓰면 표현이 다양해집니다.", "What kind of music do you like?", "어떤 음악 좋아해?"),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:like-ing", "grammar:frequency-adverbs"],
        prompt: "Write a first message to a new pen pal (5–7 sentences).",
        promptKo: "새 펜팔에게 첫 메시지를 5~7문장으로 쓰세요. 인사와 자기소개, 좋아하는 것 2가지(-ing), 싫어하는 것 1가지, 빈도 표현, 상대에게 하는 질문 1개를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "^\\s*(hi|hello|hey|dear)\\b", label: "인사로 시작" },
          { pattern: "\\b(like|love|enjoy)\\s+\\w+ing\\b", label: "like/love/enjoy + -ing" },
          { pattern: "\\b(don't like|do not like|hate|don't really like)\\s+\\w+ing\\b", label: "싫어하는 것 (don't like + -ing)" },
          { pattern: "\\b(always|usually|often|sometimes|rarely|never|once a|twice a|every)\\b", label: "빈도 표현" },
          { pattern: "\\?", label: "상대에게 하는 질문" },
        ],
        sample: "Hi Emma! My name is Minseo, and I'm a student in Daegu. I love listening to music, especially K-pop. I also enjoy drawing cartoons. I usually draw in the evening after school. I don't like doing sports, but I sometimes go for a walk with my dog. What do you like doing in your free time?",
        feedback: fb("첫 메시지는 인사 → 소개 → 취향(-ing) → 빈도 → 질문 순서로 쓰면 읽기 좋고 답장하기도 쉽습니다.", "Hi! I'm … I love …ing. I don't like …ing. What do you …?", "like/enjoy 뒤 -ing, 빈도부사 위치를 마지막에 확인하세요.", "I often go to concerts with my friends.", "나는 친구들과 자주 콘서트에 간다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 7 exam", titleKo: "7단원 시험",
    objective: "취미·음악·영화 어휘, like/love/hate + -ing, 빈도부사, 2음절 강세를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:like-ing"], sentence: "Do you enjoy ___ (dance)?",
        answers: ["dancing"], traps: { dance: "enjoy 뒤에는 -ing가 필요합니다.", danceing: "묵음 e는 빼고 -ing." },
        feedback: fb("enjoy + -ing, dance → dancing(e 빼기).", "enjoy dancing", "-ing 철자 규칙은 진행형과 같습니다.", "Do you like singing?", "노래하는 거 좋아해?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:frequency-adverbs"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I am often tired on Fridays.", why: "정답. be동사 뒤에 often." },
          { text: "I often am tired on Fridays.", why: "be동사 문장에서는 빈도부사가 be 뒤입니다." },
          { text: "I am tired often on Fridays.", why: "빈도부사 위치가 어색합니다." },
        ],
        answer: 0,
        feedback: fb("be동사 뒤, 일반동사 앞.", "be + often", "주문처럼: 'BE 뒤, 동사 앞'.", "She's never late.", "그녀는 절대 늦지 않는다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:interested"], sentence: "He is interested about science.",
        answers: ["He is interested in science", "He's interested in science"],
        feedback: fb("interested 뒤 전치사는 in.", "interested in", "about, on과 헷갈리지 마세요.", "I'm interested in history.", "나는 역사에 관심이 있다."),
      },
      {
        id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:sport"], prompt: "Which verb goes with 'taekwondo'?",
        options: [
          { text: "play", why: "play는 공을 쓰는 경기입니다." },
          { text: "go", why: "go는 -ing 활동(go swimming)입니다." },
          { text: "do", why: "정답. 무술과 요가는 do." },
        ],
        answer: 2,
        feedback: fb("무술·요가·운동 일반은 do: do taekwondo, do yoga, do exercise.", "do taekwondo", "play / go / do 삼총사를 정리해 두세요.", "I do Pilates twice a week.", "일주일에 두 번 필라테스를 한다."),
      },
      {
        id: `${U}-ex-e5`, type: "fill", tags: ["grammar:like-ing", "grammar:3rd-person-s"], sentence: "My mother ___ (hate) driving at night.",
        answers: ["hates"], traps: { hate: "3인칭 단수 주어에는 hates." },
        feedback: fb("3인칭 단수 → hates, 뒤는 driving.", "She hates + -ing", "-s는 앞 동사에, -ing는 뒤 동사에.", "He loves cooking.", "그는 요리를 정말 좋아한다."),
      },
      {
        id: `${U}-ex-e6`, type: "mcq", tags: ["grammar:like-ing"], prompt: "You are at a restaurant. What do you say?",
        options: [
          { text: "I like the steak.", why: "평소에 스테이크를 좋아한다는 취향 표현입니다." },
          { text: "I'd like the steak, please.", why: "정답. 주문은 I'd like." },
          { text: "I like to the steak.", why: "like to 뒤에는 동사가 와야 합니다. 주문할 때는 I'd like + 음식입니다." },
        ],
        answer: 1,
        feedback: fb("주문할 때는 I'd like, 취향은 I like.", "I'd like … (주문)", "'d를 빼먹으면 주문이 안 됩니다.", "I'd like a table for two.", "두 명 자리 부탁해요."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["pron:word-stress", "listening"],
        audio: "Let's relax at the hotel.", options: ["RE-lax, HO-tel", "re-LAX, ho-TEL"], answers: ["re-LAX, ho-TEL"],
        feedback: fb("relax와 hotel은 둘 다 뒤 음절에 강세가 옵니다.", "re-LAX · ho-TEL", "강세 음절이 더 길고 높게 들립니다.", "I want to re-LAX.", "쉬고 싶어."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: CLUB, question: "What does Hyejin enjoy doing with her friends?",
        options: [
          { text: "Playing the guitar", why: "기타는 혼자 매일 저녁 연습합니다." },
          { text: "Watching horror movies", why: "정답: 'I also enjoy watching horror movies with my friends.'" },
          { text: "Going hiking", why: "등산은 Mr. Oh의 취미입니다." },
        ],
        answer: 1,
        feedback: fb("with my friends가 함께하는 활동을 알려 줍니다.", "enjoy watching … with my friends", "질문의 핵심어(with her friends)를 본문에서 찾으세요.", "I enjoy cooking with my dad.", "아빠와 요리하는 걸 즐긴다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:word-stress"],
        target: "I really enjoy going to concerts.",
        feedback: fb("en-JOY(뒤), GO-ing(앞), CON-certs(앞) 강세를 지키세요.", "en-JOY · GO-ing · CON-certs", "강세 없는 음절은 짧게 줄여 리듬을 만드세요.", "I love watching movies.", "영화 보는 걸 정말 좋아해."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:like-ing", "grammar:frequency-adverbs"], source: "나는 수영하는 걸 좋아해서 일주일에 두 번 수영장에 가.",
        answers: ["I like swimming, so I go to the pool twice a week", "I love swimming, so I go to the pool twice a week", "I like swimming so I go to the swimming pool twice a week", "I like swimming, so I go to the swimming pool twice a week", "I enjoy swimming, so I go to the pool twice a week"],
        feedback: fb("like + -ing, 결과는 so, 빈도는 twice a week(문장 끝).", "like swimming, so … twice a week", "'두 번'은 twice가 자연스럽습니다.", "I love reading, so I go to the library every week.", "책 읽는 걸 좋아해서 매주 도서관에 간다."),
      },
    ],
  },
];
