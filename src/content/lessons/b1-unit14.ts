import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "b1-u14";

const OFFERS =
  "Ask Mina: my advice column\nDear Mina,\nI'm 27 and I've just received two job offers, and I can't decide which one to accept.\nThe first is at a large bank in central Seoul. The salary is high, and the company pays for training courses. However, the hours are long, and I would have to commute for over an hour each way.\nThe second is at a small design start-up in Suwon, ten minutes from my flat. The salary is about 15% lower, but I could work from home two days a week. The team is young and friendly, and I would have more chances to lead projects.\nBoth jobs are interesting, and neither of them is perfect. My parents would rather I chose the bank because it's safer. Personally, I prefer creative work to working with numbers. What would you do?\nJihoon\n\nDear Jihoon,\nThis is a common choice: security or satisfaction. Before you decide, make a list of the pros and cons of each option. Ask yourself what you'll want in five years, not just next month. If money is your main worry, ask the start-up if they can offer a bonus or a pay rise after a year. In my experience, people are happier when they spend less time travelling and more time doing work they enjoy. But in the end, it's your life, not your parents'. Choose the job that suits you.\nMina";

export const b1Unit14: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Preferences", titleKo: "선호와 선택 어휘",
    objective: "선택하고 비교할 때 쓰는 단어(preference, option, alternative, compromise, suit, choice)를 익힙니다.",
    vocabIds: ["preference", "option", "alternative", "compromise", "suit", "choice"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:compromise"], prompt: "He wanted the beach and I wanted the mountains, so we reached a ___: Gangneung has both.",
        options: [
          { text: "compromise", why: "정답. 서로 양보해서 찾은 중간 지점." },
          { text: "preference", why: "preference는 개인의 선호입니다." },
          { text: "complaint", why: "complaint는 '불만'입니다. 양쪽이 조금씩 양보한 합의는 compromise이고 reach와 함께 씁니다." },
        ],
        answer: 0,
        feedback: fb("reach a compromise = 타협점을 찾다.", "We reached a compromise.", "앞 강세 [캄프러마이즈].", "Let's find a compromise.", "타협점을 찾아보자."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:suit"], sentence: "Does 10 o'clock ___ you, or is it too early?",
        answers: ["suit"], traps: { fit: "fit은 크기가 맞는 것. 시간이 편한지는 suit.", match: "match는 어울리다/일치하다입니다." },
        feedback: fb("suit + 사람 = ~에게 편하다.", "Does 10 o'clock suit you?", "전치사 없이 suit you.", "Whatever suits you.", "편한 대로 하세요."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:alternative"], sentence: "If the bridge is closed, is there an ___ route?",
        answers: ["alternative", "other"], traps: { alternate: "영국 영어에서는 alternative route가 일반적입니다.", option: "option은 명사라 route 앞에 형용사처럼 쓰지 않습니다." },
        feedback: fb("alternative = 대안(의).", "an alternative route", "an alternative to + 명사.", "Is there an alternative to the bus?", "버스 말고 다른 방법이 있나요?"),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:choice"], sentence: "It's hard to do a choice between two good jobs.",
        answers: ["It's hard to make a choice between two good jobs", "It is hard to make a choice between two good jobs", "It's hard to choose between two good jobs"],
        feedback: fb("make a choice (do ✗).", "make a choice between A and B", "choose = 고르다.", "I had to make a quick choice.", "빨리 선택해야 했다."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:option"], prompt: "'We had no option but to wait.' What does it mean?",
        options: [
          { text: "We decided not to wait.", why: "no option but to는 '~할 수밖에 없다'입니다. 기다리지 않았다는 말과 반대입니다." },
          { text: "We had to wait. There was no other choice.", why: "정답." },
          { text: "We waited because we wanted to.", why: "원해서가 아니라 어쩔 수 없이 기다렸습니다." },
        ],
        answer: 1,
        feedback: fb("have no option but to = ~할 수밖에 없다.", "We had no option but to wait.", "but to + 동사원형.", "I had no option but to cancel.", "취소할 수밖에 없었다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:preference"], ko: "창가 자리와 통로 자리 중 선호하는 게 있으세요?",
        words: ["Do", "you", "have", "a", "preference", "for", "a", "window", "or", "aisle", "seat"], answers: ["Do you have a preference for a window or aisle seat"],
        feedback: fb("have a preference for = ~을 선호하다.", "Do you have a preference?", "No preference = 아무거나요.", "I have no preference.", "특별히 선호하는 건 없어요."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:option", "vocab:suit"], source: "선택지가 두 개 있어. 너한테 맞는 걸 골라.",
        answers: ["There are two options. Choose the one that suits you", "We have two options. Choose the one that suits you", "You have two options. Choose the one that suits you", "There are two options. Pick the one that suits you", "You have two options. Pick the one that suits you", "There are two options. Choose the one that suits you best"],
        feedback: fb("options + the one that suits you.", "You have two options. Choose the one that suits you.", "the one = 그것(앞의 명사 대신).", "Pick whichever suits you.", "편한 걸로 골라."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "both, either, neither", titleKo: "both / either / neither",
    objective: "두 가지를 비교할 때 both(둘 다), either(둘 중 아무거나, 부정문에서 둘 다 아닌), neither(둘 다 아닌)를 정확히 씁니다.",
    grammarTopicId: "both-either-neither",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:both-either-neither"], prompt: "I visited two flats. ___ of them had a balcony, so I was disappointed.",
        options: [
          { text: "Both", why: "실망했다는 내용과 맞지 않습니다." },
          { text: "Neither", why: "정답. 두 집 모두 발코니가 없었다." },
          { text: "Either", why: "긍정문의 either는 '둘 중 아무거나'입니다." },
        ],
        answer: 1,
        feedback: fb("neither = 둘 다 아닌.", "Neither of them had a balcony.", "neither는 not과 함께 쓰지 않습니다.", "Neither answer is right.", "두 답 모두 틀렸다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:both-either-neither"], sentence: "'Tea or coffee?' '___ is fine. I don't mind.'",
        answers: ["Either"], traps: { Both: "둘 다 마시겠다는 뜻이 됩니다.", Neither: "둘 다 싫다는 뜻이 됩니다." },
        feedback: fb("Either is fine = 아무거나 괜찮아요.", "Either is fine.", "I don't mind와 함께 자주.", "Either day is OK.", "어느 날이든 괜찮아."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:both-either-neither"], sentence: "Neither of my brothers don't live in Seoul.",
        answers: ["Neither of my brothers lives in Seoul", "Neither of my brothers live in Seoul", "None of my brothers live in Seoul"],
        feedback: fb("neither + not ✗ (이중 부정).", "Neither of my brothers lives in Seoul.", "격식체에서는 단수 동사.", "Neither of us is ready.", "우리 둘 다 준비가 안 됐다."),
      },
      {
        id: `${U}-l2-e4`, type: "correct", tags: ["grammar:both-either-neither"], sentence: "You can sit in either chairs.",
        answers: ["You can sit in either chair", "You can sit in either of the chairs"],
        feedback: fb("either + 단수 명사 / either of the + 복수.", "You can sit in either chair.", "either chairs ✗.", "Either room is fine.", "어느 방이든 좋아."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:both-either-neither"], instruction: "Rewrite with 'Neither …'.", source: "The bus doesn't go there, and the train doesn't go there.",
        answers: ["Neither the bus nor the train goes there", "Neither the bus nor the train go there"],
        feedback: fb("neither A nor B.", "Neither the bus nor the train goes there.", "동사는 B에 맞춥니다.", "Neither Tom nor Anna is coming.", "톰도 애나도 오지 않는다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:both-either-neither"], ko: "우리 둘 다 재택근무를 해.",
        words: ["Both", "of", "us", "work", "from", "home"], answers: ["Both of us work from home", "We both work from home"],
        feedback: fb("both of + 대명사.", "Both of us work from home.", "We both work …도 가능.", "They both like jazz.", "그들 둘 다 재즈를 좋아한다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:both-either-neither"], source: "둘 다 마음에 안 들어.",
        answers: ["I don't like either of them", "I like neither of them", "I don't like either", "I don't like either one", "I don't like either of them.", "I like neither"],
        feedback: fb("not … either = neither.", "I don't like either of them.", "both ✗ (부분 부정이 됨).", "I don't want either.", "둘 다 원하지 않아."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 3, passAccuracy: 0.6,
    title: "Pronunciation: either and neither", titleKo: "발음: either / neither",
    objective: "either, neither, rather의 유성 th /ð/와 both의 무성 th /θ/를 구별하고, So do I ↘ / Neither do I ↘를 자연스럽게 말합니다.",
    pronunciationId: "either-neither",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:either-neither"], prompt: "Which pronunciation of 'either' is correct?",
        options: [
          { text: "Only /ˈiːðər/", why: "영국식 /ˈaɪðə/도 표준입니다." },
          { text: "Only /ˈaɪðə/", why: "미국식 /ˈiːðər/도 표준입니다." },
          { text: "Both /ˈiːðər/ and /ˈaɪðə/", why: "정답. 둘 다 표준 발음입니다." },
        ],
        answer: 2,
        feedback: fb("either / neither는 두 발음 모두 표준.", "[이더r] / [아이더]", "하나를 골라 일관되게.", "Neither is wrong.", "둘 다 틀리지 않아."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:either-neither"], prompt: "Which word has a voiceless th /θ/ (no vibration in the throat)?",
        options: [
          { text: "rather", why: "rather는 유성 /ð/." },
          { text: "both", why: "정답. 끝의 th는 무성 /θ/." },
          { text: "other", why: "other는 유성 /ð/." },
        ],
        answer: 1,
        feedback: fb("both /θ/ vs either /ð/.", "BOTH /θ/, EIther /ð/", "목에 손을 대고 떨림을 확인.", "both of them", "그 둘 다"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:either-neither", "listening"],
        audio: "Neither of them has a garden.",
        answers: ["Neither of them has a garden.", "Neither of them has a garden"],
        feedback: fb("neither_of → [니더러브].", "NEIther of them has a GARden", "of는 약하게.", "Either of them is fine.", "둘 중 아무거나 괜찮아."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:either-neither", "listening"],
        audio: "I'd rather walk.", options: ["I'd rather walk.", "I'd rather work."], answers: ["I'd rather walk."],
        feedback: fb("rather의 /ð/ + walk [워크].", "i'd RAther WALK", "walk [워크] vs work [워r크].", "I'd rather stay in.", "그냥 집에 있을래."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:either-neither", "speaking"],
        target: "Neither do I. I'd rather live somewhere quiet.",
        feedback: fb("NEIther do I ↘ + RAther.", "NEIther do I ↘. i'd RAther live SOMEwhere QUIet", "/ð/에서 목이 울려야 합니다.", "So would I.", "나도 그래."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:either-neither", "speaking"],
        target: "Both flats are nice, but I don't like either of the kitchens.",
        feedback: fb("both /θ/ + either /ð/.", "BOTH flats are NICE, but i DON'T like EIther of the KITchens", "대조되는 단어에 강세.", "Both are expensive.", "둘 다 비싸."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Choose together", titleKo: "말하기: 함께 고르기",
    objective: "친구와 두 가지 선택지를 비교하면서 both / neither로 공통점을 말하고, So do I / Neither do I로 동의하며, I'd rather로 선택합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:prefer-would-rather"],
        target: "Both places look good, but I'd rather go somewhere near the sea.",
        feedback: fb("공통점(both) → 선택(I'd rather).", "BOTH places look GOOD, but i'd RAther go somewhere near the SEA", "'d rather [드래더].", "I'd rather go by train.", "기차로 가는 게 낫겠어."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:so-neither-do-i"],
        target: "Friend: I don't really like crowded places.", promptKo: "동의하는 짧은 대답(Neither do I / Me neither)을 하고, 이유를 한 가지 덧붙이세요.",
        requirements: [
          { pattern: "\\b(neither do I|nor do I|me neither)\\b", label: "Neither do I" },
        ],
        feedback: fb("부정문에 동의 = Neither do I.", "Neither do I. They're too noisy.", "So do I ✗.", "Me neither. I hate queues.", "나도. 줄 서는 거 싫어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:both-either-neither"],
        target: "Friend: So, Jeju or Busan for our trip? What do you think of the two options?", promptKo: "both나 neither를 써서 두 곳의 공통점을 하나 말하세요.",
        requirements: [
          { pattern: "\\b(both|neither|either)\\b", label: "both / neither / either" },
        ],
        feedback: fb("두 선택지의 공통점.", "Both have great beaches, but neither is cheap in August.", "neither + 단수 동사.", "Both are easy to get to.", "둘 다 가기 쉬워."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:prefer-would-rather"],
        target: "Friend: Which would you prefer?", promptKo: "I'd rather … than … 또는 I'd prefer to …로 하나를 고르세요.",
        requirements: [
          { pattern: "\\b(I'd rather|I would rather|I'd prefer|I would prefer|I prefer)\\b", label: "I'd rather / I'd prefer" },
        ],
        feedback: fb("would rather + 원형 / would prefer to + 원형.", "I'd rather go to Busan than fly to Jeju.", "rather to ✗.", "I'd prefer to take the KTX.", "KTX를 타는 게 좋겠어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:compromise"],
        target: "Friend: Hmm, I'd prefer Jeju. Can we find a compromise?", promptKo: "타협안을 제안하세요 (How about / What if / Why don't we …).",
        requirements: [
          { pattern: "\\b(how about|what about|what if|why don't we|we could|let's|maybe we)\\b", label: "제안 표현" },
        ],
        feedback: fb("타협안 제안.", "How about going to Jeju this time and Busan next year?", "How about + -ing.", "Why don't we stay two nights in each place?", "각각 이틀씩 묵는 건 어때?"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 3, passAccuracy: 0.6,
    title: "Housing", titleKo: "집 구하기 어휘",
    objective: "집을 구할 때 쓰는 단어(landlord, tenant, deposit, furnished, spacious, cramped)를 익힙니다.",
    vocabIds: ["landlord", "tenant", "deposit", "furnished", "spacious", "cramped", "rent"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:landlord"], prompt: "The heating is broken. I need to call the ___.",
        options: [
          { text: "tenant", why: "tenant는 세입자, 즉 나 자신입니다." },
          { text: "landlord", why: "정답. 집주인." },
          { text: "client", why: "client는 서비스를 받는 고객입니다. 집의 난방 수리는 집주인(landlord)에게 말합니다." },
        ],
        answer: 1,
        feedback: fb("landlord = 집주인, tenant = 세입자.", "call the landlord", "landlord ↔ tenant.", "Our landlord is very kind.", "우리 집주인은 아주 친절하다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:deposit"], sentence: "When we moved out, we got our ___ back because the flat was clean.",
        answers: ["deposit"], traps: { rent: "월세는 돌려받지 않습니다. 돌려받는 것은 deposit.", receipt: "영수증입니다." },
        feedback: fb("get your deposit back = 보증금을 돌려받다.", "We got our deposit back.", "[디파짓].", "The deposit is two months' rent.", "보증금은 월세 두 달 치다."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:cramped"], sentence: "Four people in one small room? That sounds really ___.",
        answers: ["cramped", "crowded"], traps: { spacious: "반대말입니다.", narrow: "narrow는 폭이 좁은 것. 공간이 답답하면 cramped." },
        feedback: fb("cramped = 비좁은.", "That sounds really cramped.", "spacious ↔ cramped.", "The kitchen is a bit cramped.", "부엌이 좀 좁다."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:furnished"], sentence: "The flat is fully furnitured, so we don't need to buy a bed.",
        answers: ["The flat is fully furnished, so we don't need to buy a bed", "The flat is fully furnished so we don't need to buy a bed"],
        feedback: fb("가구가 갖춰진 = furnished.", "The flat is fully furnished.", "furniture는 명사.", "Is it furnished?", "가구 있는 집이에요?"),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:spacious"], prompt: "Which word would an estate agent use to describe a big, open living room?",
        options: [
          { text: "spacious", why: "정답. 넓고 여유 있는." },
          { text: "cramped", why: "비좁다는 부정적인 단어입니다." },
          { text: "wide", why: "wide는 폭이 넓은 것(도로, 강)에 주로 씁니다." },
        ],
        answer: 0,
        feedback: fb("spacious = 공간이 넓은.", "a bright and spacious living room", "[스페이셔스].", "The bedroom is spacious.", "침실이 넓다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:tenant"], ko: "이전 세입자가 냉장고를 두고 갔다.",
        words: ["The", "previous", "tenant", "left", "the", "fridge"], answers: ["The previous tenant left the fridge", "The previous tenant left the fridge behind"],
        feedback: fb("previous = 이전의.", "The previous tenant left the fridge.", "tenant [테넌트].", "The new tenants move in on Monday.", "새 세입자가 월요일에 들어온다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:rent", "vocab:deposit"], source: "월세는 싸지만 보증금이 너무 비싸.",
        answers: ["The rent is cheap, but the deposit is too expensive", "The rent is cheap but the deposit is too expensive", "The rent is low, but the deposit is too high", "The rent is cheap, but the deposit is too high", "The rent is low but the deposit is too high", "The rent is cheap, but the deposit is very expensive"],
        feedback: fb("rent / deposit + but.", "The rent is cheap, but the deposit is too high.", "금액은 high / low가 자연스럽습니다.", "The rent is quite high.", "월세가 꽤 비싸다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "So do I / Neither do I", titleKo: "So do I / Neither do I",
    objective: "상대 문장의 조동사와 시제에 맞춰 So + 조동사 + 주어, Neither + 조동사 + 주어로 동의하고, 주어 + 조동사로 반대 의견을 말합니다.",
    grammarTopicId: "so-neither-do-i",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "mcq", tags: ["grammar:so-neither-do-i"], prompt: "A: I'm really tired today. B: ___",
        options: [
          { text: "So do I.", why: "be동사 문장에는 am으로 대답합니다." },
          { text: "So am I.", why: "정답." },
          { text: "Neither am I.", why: "Neither는 부정문에 맞장구칠 때 씁니다. I'm tired는 긍정문이므로 So am I입니다." },
        ],
        answer: 1,
        feedback: fb("be동사 → So am I.", "I'm tired. – So am I.", "상대의 동사를 확인.", "I'm hungry. – So am I.", "배고파. – 나도."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:so-neither-do-i"], sentence: "A: I didn't sleep well last night. B: Neither ___ I.",
        answers: ["did"], traps: { do: "과거 문장이므로 did.", "didn't": "Neither 뒤에는 긍정형 did." },
        feedback: fb("과거 부정 → Neither did I.", "Neither did I.", "시제를 맞추세요.", "I didn't go. – Neither did I.", "난 안 갔어. – 나도."),
      },
      {
        id: `${U}-l6-e3`, type: "correct", tags: ["grammar:so-neither-do-i"], sentence: "A: I can't drive. B: Neither can't I.",
        answers: ["Neither can I", "Nor can I", "Me neither"],
        feedback: fb("Neither + 긍정 조동사.", "Neither can I.", "can't ✗.", "I can't swim. – Neither can I.", "난 수영 못 해. – 나도."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:so-neither-do-i"], sentence: "A: My sister lives in Busan. B: So do my brother.",
        answers: ["So does my brother"],
        feedback: fb("주어가 3인칭 단수 → does.", "So does my brother.", "주어에 맞추세요.", "Anna likes jazz. – So does Tom.", "애나는 재즈를 좋아해. – 톰도."),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:so-neither-do-i"], prompt: "A: I love living in the city. You disagree. B: ___",
        options: [
          { text: "Really? I don't.", why: "정답. 반대 의견 = 주어 + 조동사." },
          { text: "Neither do I.", why: "Neither는 부정문에 동의할 때." },
          { text: "So do I.", why: "So do I는 '나도 그래'라는 동의입니다. 반대할 때는 Really? I don't처럼 말합니다." },
        ],
        answer: 0,
        feedback: fb("반대 = 주어 + 조동사 (강세).", "Really? I DON'T.", "이유를 덧붙이면 더 자연스럽습니다.", "I can't stand it. – Oh, I can.", "난 못 참겠어. – 난 괜찮아."),
      },
      {
        id: `${U}-l6-e6`, type: "order", tags: ["grammar:so-neither-do-i"], ko: "A: 그 영화 본 적 없어. B: 나도 없어.",
        words: ["Neither", "have", "I"], answers: ["Neither have I"],
        feedback: fb("현재완료 부정 → Neither have I.", "I haven't seen it. – Neither have I.", "have를 그대로.", "I've been there. – So have I.", "거기 가 봤어. – 나도."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:so-neither-do-i"], source: "A: 난 조용한 동네가 더 좋아. B: 나도.",
        answers: ["I prefer quiet neighbourhoods. So do I", "I prefer quiet neighborhoods. So do I", "I prefer quiet areas. So do I", "I prefer a quiet neighbourhood. So do I", "I prefer a quiet neighborhood. So do I", "I prefer quiet neighbourhoods. Me too"],
        feedback: fb("일반동사 현재 → So do I.", "I prefer quiet neighbourhoods. – So do I.", "Me too도 가능(구어).", "I like it here. – So do I.", "여기 좋다. – 나도."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 4, passAccuracy: 0.6,
    title: "Reading: two job offers", titleKo: "읽기: 두 개의 입사 제안",
    objective: "고민 상담 칼럼을 읽고 두 일자리의 장단점, 글쓴이와 부모님의 선호, 조언의 핵심을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:option"], passage: OFFERS, question: "What is one disadvantage of the bank job?",
        options: [
          { text: "The salary is low.", why: "은행은 급여가 높습니다." },
          { text: "The long hours and the long commute", why: "정답: 'the hours are long, and I would have to commute for over an hour.'" },
          { text: "There is no training.", why: "회사가 교육비를 지원합니다." },
        ],
        answer: 1,
        feedback: fb("However = 단점 신호.", "However, the hours are long …", "commute = 통근하다.", "I commute by subway.", "나는 지하철로 통근한다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: OFFERS, question: "Which is true about the start-up job?",
        options: [
          { text: "It pays more than the bank.", why: "15% 정도 적습니다." },
          { text: "It is close to his flat, and he could work from home sometimes.", why: "정답." },
          { text: "It is in central Seoul.", why: "서울 중심부는 은행 일자리입니다. 스타트업은 수원에 있고 집에서 10분 거리입니다." },
        ],
        answer: 1,
        feedback: fb("ten minutes from my flat + work from home two days a week.", "ten minutes from my flat … I could work from home two days a week", "could = 가능성.", "I could work from home on Fridays.", "금요일에는 재택근무를 할 수 있을 거야."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:both-either-neither"], passage: OFFERS, question: "What does 'neither of them is perfect' mean?",
        options: [
          { text: "Both jobs have some problems.", why: "정답. 둘 다 완벽하지 않다." },
          { text: "One job is perfect.", why: "neither는 둘 다 아님." },
          { text: "He doesn't like either job.", why: "둘 다 흥미롭다고 했습니다." },
        ],
        answer: 0,
        feedback: fb("neither = 둘 다 아닌.", "Both jobs are interesting, and neither of them is perfect.", "both와 neither의 대조.", "Neither plan is perfect.", "두 계획 모두 완벽하지 않다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "grammar:prefer-would-rather"], passage: OFFERS, question: "What does Jihoon prefer?",
        options: [
          { text: "Working with numbers", why: "prefer A to B에서 좋아하는 쪽은 A입니다. 숫자 일은 to 뒤에 있어 덜 좋아하는 쪽입니다." },
          { text: "Creative work", why: "정답: 'I prefer creative work to working with numbers.'" },
          { text: "A safe job at a bank", why: "그것은 부모님의 선호입니다." },
        ],
        answer: 1,
        feedback: fb("prefer A to B = B보다 A를 좋아한다.", "I prefer creative work to working with numbers.", "to를 기억하세요.", "I prefer cities to villages.", "나는 시골보다 도시가 좋다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "vocab:suit"], passage: OFFERS, question: "What is Mina's main advice?",
        options: [
          { text: "Always choose the job with the higher salary.", why: "그렇게 말하지 않았습니다." },
          { text: "Do what your parents say.", why: "'it's your life, not your parents''라고 했습니다." },
          { text: "Think about the long term and choose the job that suits you.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("조언의 핵심 = 장기적으로, 나에게 맞는 선택.", "Ask yourself what you'll want in five years … Choose the job that suits you.", "pros and cons = 장단점.", "List the pros and cons.", "장단점을 적어 봐."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:prefer-would-rather"], source: "My parents would rather I chose the bank because it's safer.",
        answers: ["부모님은 더 안전하니까 내가 은행을 선택했으면 하신다", "우리 부모님은 은행이 더 안전하기 때문에 내가 은행을 택하길 바라신다", "부모님은 은행이 더 안정적이라서 내가 은행을 고르길 원하신다", "부모님은 더 안전하다는 이유로 내가 은행을 선택하기를 바라신다", "부모님은 은행이 더 안전하니까 내가 은행을 골랐으면 하신다", "우리 부모님은 은행이 더 안전해서 내가 은행을 선택하는 걸 더 좋아하신다"],
        feedback: fb("would rather + 주어 + 과거 = (다른 사람이) ~했으면 좋겠다.", "My parents would rather I chose the bank.", "chose는 과거형이지만 현재/미래의 바람.", "I'd rather you stayed.", "네가 있어 줬으면 좋겠어."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 4, passAccuracy: 0.6,
    title: "Listening: choosing a flat", titleKo: "듣기: 집 고르기",
    objective: "두 집을 보고 온 커플의 대화를 듣고 각 집의 장단점, 두 사람의 동의와 반대, 최종 선택을 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:both-either-neither"],
        audio: "Both flats are near the subway, but neither of them has a parking space.",
        answers: ["Both flats are near the subway, but neither of them has a parking space", "Both flats are near the subway but neither of them has a parking space"],
        feedback: fb("both … but neither ….", "Both flats are near the subway, but neither of them has a parking space.", "parking space = 주차 공간.", "Neither of them has a lift.", "둘 다 엘리베이터가 없다."),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:spacious", "vocab:cramped"],
        audio: "The first one is really spacious, but the kitchen in the second one is a bit cramped.", options: ["The first flat is bigger; the second has a small kitchen.", "Both kitchens are small.", "The second flat is bigger."], answers: ["The first flat is bigger; the second has a small kitchen."],
        feedback: fb("spacious ↔ cramped.", "The first one is really spacious … the kitchen in the second one is a bit cramped.", "a bit = 조금.", "The bathroom is a bit small.", "욕실이 좀 작다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:so-neither-do-i"],
        audio: "I don't really like the area around the first one. – Neither do I. It's too noisy.", options: ["They agree: they both dislike the first area.", "They disagree about the first area.", "They both like the first area."], answers: ["They agree: they both dislike the first area."],
        feedback: fb("Neither do I = 동의 (나도 싫어).", "I don't really like the area. – Neither do I.", "부정문 + Neither.", "I don't like it. – Neither do I.", "마음에 안 들어. – 나도."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:prefer-would-rather"],
        audio: "I'd rather pay a bit more and live somewhere quiet.",
        answers: ["I'd rather pay a bit more and live somewhere quiet", "I would rather pay a bit more and live somewhere quiet"],
        feedback: fb("'d rather + 동사원형.", "I'd rather pay a bit more …", "[아이드래더].", "I'd rather walk than wait.", "기다리느니 걷겠어."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:deposit", "vocab:compromise"],
        audio: "OK, let's take the second one, but ask the landlord if we can pay a smaller deposit.", options: ["They choose the second flat and want to negotiate the deposit.", "They choose the first flat.", "They decide not to move."], answers: ["They choose the second flat and want to negotiate the deposit."],
        feedback: fb("let's take = 이걸로 하자.", "let's take the second one, but ask the landlord if …", "ask if = ~인지 물어보다.", "Let's take the cheaper one.", "싼 걸로 하자."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:prefer-would-rather", "grammar:both-either-neither"],
        target: "Your friend asks: 'A big flat far from work, or a small flat near work. Which would you choose?'", promptKo: "both / neither / either 중 하나와 I'd rather / I'd prefer / I prefer 중 하나를 써서 선택과 이유를 말하세요.",
        requirements: [
          { pattern: "\\b(both|neither|either)\\b", label: "both / neither / either" },
          { pattern: "\\b(I'd rather|I would rather|I'd prefer|I would prefer|I prefer)\\b", label: "선호 표현" },
        ],
        feedback: fb("비교 + 선택 + 이유.", "Both have advantages, but I'd rather live near work. I hate long commutes.", "이유는 because / so로.", "Neither is perfect, but I'd prefer the small one.", "둘 다 완벽하진 않지만 작은 집이 낫겠어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 4, passAccuracy: 0.5,
    title: "Writing: pros and cons", titleKo: "쓰기: 장단점 글",
    objective: "두 선택지(도시 vs 시골, 두 집, 두 일자리 등)의 장단점을 비교하는 글을 서론 → 장점 → 단점 → 결론 순서로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing"], prompt: "Which linking word introduces a disadvantage after an advantage?",
        options: [
          { text: "However,", why: "정답. 앞 내용과 대조되는 내용을 이끕니다." },
          { text: "Also,", why: "같은 방향의 내용을 추가합니다." },
          { text: "For example,", why: "For example은 앞말의 예를 들 때 씁니다. 장점 뒤에 단점을 꺼낼 때는 However입니다." },
        ],
        answer: 0,
        feedback: fb("However = 대조 (단점으로 전환).", "The rent is low. However, it's far from the city.", "However 뒤에 쉼표.", "On the other hand, …", "반면에, …"),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:prefer-would-rather"], sentence: "In conclusion, I prefer living in a small town than living in a big city.",
        answers: ["In conclusion, I prefer living in a small town to living in a big city", "In conclusion I prefer living in a small town to living in a big city", "In conclusion, I would rather live in a small town than in a big city", "In conclusion, I'd rather live in a small town than live in a big city", "In conclusion, I'd rather live in a small town than in a big city"],
        feedback: fb("prefer A to B (than ✗).", "I prefer living in a small town to living in a big city.", "rather … than은 가능.", "I prefer the sea to the mountains.", "나는 산보다 바다가 좋다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:both-either-neither", "grammar:prefer-would-rather"],
        prompt: "Write about the pros and cons of living in a city or in the countryside (8–10 sentences).",
        promptKo: "도시와 시골 생활의 장단점을 비교하는 글을 8~10문장으로 쓰세요. both / neither / either 한 번, 장점을 말하는 표현(One advantage / The main advantage) 한 번, 단점 표현(disadvantage / However / On the other hand) 한 번, 결론(In conclusion / Overall), prefer … to 또는 would rather를 넣으세요.",
        minWords: 80,
        requirements: [
          { pattern: "\\b(both|neither|either)\\b", label: "both / neither / either" },
          { pattern: "\\b(advantage|benefit|pro)s?\\b", label: "장점 표현" },
          { pattern: "\\b(disadvantage|drawback|however|on the other hand)\\b", label: "단점 / 대조" },
          { pattern: "\\b(in conclusion|overall|all in all|to sum up)\\b", label: "결론" },
          { pattern: "\\b(prefer|would rather|'d rather)\\b", label: "prefer / would rather" },
        ],
        sample: "Many people have to choose between living in a city and living in the countryside. Both options have advantages and disadvantages. One advantage of city life is that there are lots of jobs, and public transport is convenient. There are also more cafés, cinemas and hospitals. However, cities are often noisy and crowded, and the rent is usually high. On the other hand, the countryside is quiet and the air is clean. Houses are cheaper and more spacious. The main disadvantage is that you often need a car, and there are fewer jobs. In conclusion, neither option is perfect, but I would rather live in a small town near a city, so I can enjoy both.",
        feedback: fb("서론 → 장점 → 단점(However) → 결론.", "Both options have … One advantage … However … In conclusion …", "연결어로 흐름을 만드세요.", "On the other hand, it's expensive.", "반면에 비싸다."),
      },
    ],
  },
  {
    id: `${U}-l10`, unitId: U, kind: "grammar", difficulty: 4, passAccuracy: 0.7,
    title: "prefer and would rather", titleKo: "prefer / would rather",
    objective: "평소 취향은 prefer A to B, 지금의 선택은 would prefer to / would rather + 동사원형 (than …)으로 구별해 말합니다.",
    grammarTopicId: "prefer-would-rather",
    exercises: [
      {
        id: `${U}-l10-e1`, type: "fill", tags: ["grammar:prefer-would-rather"], sentence: "I prefer cycling ___ driving. It's healthier.",
        answers: ["to"], traps: { than: "prefer A to B. than은 would rather와 짝입니다.", from: "prefer … to." },
        feedback: fb("prefer A to B.", "I prefer cycling to driving.", "양쪽 모두 -ing.", "She prefers tea to coffee.", "그녀는 커피보다 차를 좋아한다."),
      },
      {
        id: `${U}-l10-e2`, type: "mcq", tags: ["grammar:prefer-would-rather"], prompt: "'Shall we go out tonight?' 'I'd rather ___ in. I'm tired.'",
        options: [
          { text: "to stay", why: "would rather 뒤에는 to 없이 동사원형." },
          { text: "stay", why: "정답." },
          { text: "staying", why: "-ing는 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("would rather + 동사원형.", "I'd rather stay in.", "stay in = 집에 있다.", "I'd rather go home.", "그냥 집에 갈래."),
      },
      {
        id: `${U}-l10-e3`, type: "correct", tags: ["grammar:prefer-would-rather"], sentence: "I'd prefer go by train.",
        answers: ["I'd prefer to go by train", "I would prefer to go by train", "I'd rather go by train", "I would rather go by train"],
        feedback: fb("would prefer + to 부정사.", "I'd prefer to go by train.", "to를 빠뜨리지 마세요.", "I'd prefer to sit here.", "여기 앉는 게 좋겠어요."),
      },
      {
        id: `${U}-l10-e4`, type: "correct", tags: ["grammar:prefer-would-rather"], sentence: "I wouldn't rather talk about it.",
        answers: ["I'd rather not talk about it", "I would rather not talk about it", "I'd prefer not to talk about it", "I would prefer not to talk about it"],
        feedback: fb("부정 = would rather not.", "I'd rather not talk about it.", "정중한 거절에 유용.", "I'd rather not say.", "말하지 않는 게 좋겠어요."),
      },
      {
        id: `${U}-l10-e5`, type: "transform", tags: ["grammar:prefer-would-rather"], instruction: "Rewrite with 'would rather … than'.", source: "I want to walk. I don't want to wait for the bus.",
        answers: ["I'd rather walk than wait for the bus", "I would rather walk than wait for the bus"],
        feedback: fb("would rather A than B (둘 다 원형).", "I'd rather walk than wait for the bus.", "than 뒤도 원형.", "I'd rather cook than eat out.", "외식하느니 요리하겠어."),
      },
      {
        id: `${U}-l10-e6`, type: "order", tags: ["grammar:prefer-would-rather"], ko: "넌 정원이 있는 게 좋아, 발코니가 있는 게 좋아?",
        words: ["Would", "you", "rather", "have", "a", "garden", "or", "a", "balcony"], answers: ["Would you rather have a garden or a balcony"],
        feedback: fb("Would you rather A or B?", "Would you rather have a garden or a balcony?", "선택 질문의 억양: ↗ … ↘.", "Would you rather walk or drive?", "걸을래, 운전할래?"),
      },
      {
        id: `${U}-l10-e7`, type: "translate", direction: "ko-en", tags: ["grammar:prefer-would-rather"], source: "지금은 집을 사느니 차라리 세를 살겠어.",
        answers: ["I'd rather rent than buy right now", "I would rather rent than buy right now", "Right now I'd rather rent than buy", "I'd rather rent than buy a house right now", "I'd rather rent than buy now", "For now I'd rather rent than buy", "I'd prefer to rent rather than buy right now"],
        feedback: fb("would rather A than B.", "I'd rather rent than buy right now.", "rent = 세를 살다.", "I'd rather save than spend.", "쓰느니 모으겠어."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 4, passAccuracy: 0.75,
    title: "Unit 14 exam", titleKo: "14단원 시험",
    objective: "B1 14단원의 선택·주거 어휘, both / either / neither, So do I / Neither do I, prefer / would rather, th 발음, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:prefer-would-rather"], sentence: "I'd rather ___ (eat) at home tonight.",
        answers: ["eat"], traps: { "to eat": "would rather + 동사원형.", eating: "would rather + 동사원형." },
        feedback: fb("would rather + 원형.", "I'd rather eat at home.", "to ✗.", "I'd rather take a taxi.", "택시 타는 게 낫겠어."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:so-neither-do-i"], prompt: "A: I haven't finished my report. B: ___",
        options: [
          { text: "Neither have I.", why: "정답." },
          { text: "So have I.", why: "부정문에는 Neither." },
          { text: "Neither do I.", why: "현재완료이므로 have." },
        ],
        answer: 0,
        feedback: fb("현재완료 부정 → Neither have I.", "I haven't finished. – Neither have I.", "조동사와 시제를 그대로.", "I haven't eaten. – Neither have I.", "아직 안 먹었어. – 나도."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:both-either-neither"], sentence: "Neither flat aren't big enough.",
        answers: ["Neither flat is big enough"],
        feedback: fb("neither + 단수 명사 + 단수 동사, not ✗.", "Neither flat is big enough.", "이중 부정 금지.", "Neither car is new.", "두 차 모두 새것이 아니다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:landlord"], sentence: "The ___ said we can paint the walls if we want.",
        answers: ["landlord", "landlady", "owner"], traps: { tenant: "세입자는 우리 자신입니다. 허락하는 사람은 landlord.", client: "고객입니다." },
        feedback: fb("landlord = 집주인.", "The landlord said we can …", "tenant = 세입자.", "Ask the landlord first.", "먼저 집주인에게 물어봐."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:furnished"], prompt: "'Unfurnished' means the flat has ___.",
        options: [
          { text: "no furniture", why: "정답." },
          { text: "old furniture", why: "un-은 '없는'이라는 뜻입니다. 낡은 가구가 있는 것이 아니라 가구가 아예 없습니다." },
          { text: "a lot of furniture", why: "furnished라면 가구가 있는 집입니다. un-이 붙어 반대로 가구가 없습니다." },
        ],
        answer: 0,
        feedback: fb("unfurnished = 가구 없는.", "an unfurnished flat", "fully furnished ↔ unfurnished.", "It comes unfurnished.", "가구 없이 나온 집이다."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:prefer-would-rather"], instruction: "Rewrite with 'prefer … to'.", source: "I like summer more than winter.",
        answers: ["I prefer summer to winter"],
        feedback: fb("like A more than B = prefer A to B.", "I prefer summer to winter.", "than ✗.", "I prefer books to films.", "나는 영화보다 책이 좋다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:either-neither"],
        audio: "Either day is fine for me.", options: ["Either day is fine for me.", "Neither day is fine for me."], answers: ["Either day is fine for me."],
        feedback: fb("either [이더] vs neither [니더].", "EIther day is FINE for me", "n 소리 유무를 들으세요.", "Neither day works for me.", "둘 다 안 돼."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: OFFERS, question: "What does Mina suggest Jihoon ask the start-up?",
        options: [
          { text: "If he can work from home every day", why: "재택근무는 이미 주 2일 가능합니다. ask the start-up if 뒤의 a bonus or a pay rise가 답입니다." },
          { text: "If they can offer a bonus or a pay rise after a year", why: "정답." },
          { text: "If his parents can visit the office", why: "부모님의 방문은 나오지 않습니다. 돈이 걱정이면 보너스나 급여 인상을 물어보라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("ask + 사람 + if … = ~인지 물어보다.", "ask the start-up if they can offer a bonus or a pay rise", "pay rise = 급여 인상.", "Ask them if they can help.", "도와줄 수 있는지 물어봐."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:either-neither", "speaking"],
        target: "I'd rather rent than buy, and neither of us wants a big mortgage.",
        feedback: fb("rather / neither의 /ð/.", "i'd RAther RENT than BUY, and NEIther of us wants a big MORTgage", "mortgage의 t는 묵음 [모r기지].", "I'd rather rent.", "차라리 세를 살래."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:both-either-neither", "vocab:spacious"], source: "두 집 모두 넓지만, 둘 다 역에서 가깝지는 않다.",
        answers: ["Both flats are spacious, but neither of them is close to the station", "Both flats are spacious, but neither of them is near the station", "Both flats are spacious, but neither is near the station", "Both flats are spacious, but neither is close to the station", "Both houses are spacious, but neither of them is near the station", "Both flats are spacious but neither of them is near the station", "Both apartments are spacious, but neither of them is near the station"],
        feedback: fb("both … but neither ….", "Both flats are spacious, but neither of them is near the station.", "neither + 단수 동사.", "Both are nice, but neither is cheap.", "둘 다 좋지만 둘 다 싸지는 않다."),
      },
    ],
  },
];
